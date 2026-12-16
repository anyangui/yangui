import 'dart:math';

import 'package:flutter/material.dart';

import '../theme.dart';

/// Pastel sky with drifting clouds and rolling hills: the "stage".
class StageBackground extends StatefulWidget {
  final Widget child;
  const StageBackground({super.key, required this.child});

  @override
  State<StageBackground> createState() => _StageBackgroundState();
}

class _StageBackgroundState extends State<StageBackground>
    with SingleTickerProviderStateMixin {
  late final AnimationController _c =
      AnimationController(vsync: this, duration: const Duration(seconds: 40))..repeat();

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Stack(children: [
        Positioned.fill(
          child: AnimatedBuilder(
            animation: _c,
            builder: (_, __) => CustomPaint(painter: _StagePainter(_c.value)),
          ),
        ),
        widget.child,
      ]);
}

class _StagePainter extends CustomPainter {
  final double t;
  _StagePainter(this.t);

  @override
  void paint(Canvas canvas, Size s) {
    canvas.drawRect(
      Offset.zero & s,
      Paint()
        ..shader = const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFBDEBFF), Color(0xFFE6F8F3), HQ.cream],
        ).createShader(Offset.zero & s),
    );
    // clouds
    final cloud = Paint()..color = Colors.white.withValues(alpha: 0.85);
    for (var i = 0; i < 4; i++) {
      final speed = 1 + i * 0.5;
      final x = ((i * 0.27 + t * speed) % 1.3 - 0.15) * s.width;
      final y = s.height * (0.07 + i * 0.07);
      final r = 18.0 + i * 5;
      canvas.drawCircle(Offset(x, y), r, cloud);
      canvas.drawCircle(Offset(x + r, y + 4), r * 0.8, cloud);
      canvas.drawCircle(Offset(x - r, y + 6), r * 0.7, cloud);
    }
    // hills
    final h = s.height;
    Path hill(double base, double amp, double phase) {
      final p = Path()..moveTo(0, h);
      for (var x = 0.0; x <= s.width; x += 8) {
        p.lineTo(x, h * base + sin(x / s.width * 2 * pi + phase) * amp);
      }
      return p..lineTo(s.width, h)..close();
    }

    canvas.drawPath(hill(0.9, 14, 0), Paint()..color = HQ.mint.withValues(alpha: 0.45));
    canvas.drawPath(hill(0.94, 12, 2), Paint()..color = HQ.mint.withValues(alpha: 0.7));
  }

  @override
  bool shouldRepaint(_StagePainter o) => o.t != t;
}

/// Text that pops, floats up and fades out (e.g. "+10", "COMBO x3!").
class FloatingText extends StatelessWidget {
  final String text;
  final Color color;
  final double size;
  const FloatingText(this.text, {super.key, this.color = HQ.coral, this.size = 36});

  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
        tween: Tween(begin: 0, end: 1),
        duration: const Duration(milliseconds: 1000),
        builder: (_, v, __) => Opacity(
          opacity: (1 - v * v).clamp(0, 1),
          child: Transform.translate(
            offset: Offset(0, -70 * Curves.easeOut.transform(v)),
            child: Transform.scale(
              scale: 0.6 + 0.6 * Curves.elasticOut.transform(min(1, v * 2)),
              child: Text(
                text,
                style: TextStyle(
                  fontSize: size,
                  fontWeight: FontWeight.w900,
                  color: color,
                  shadows: const [
                    Shadow(color: HQ.ink, offset: Offset(0, 3)),
                    Shadow(color: HQ.ink, offset: Offset(2, 0)),
                    Shadow(color: HQ.ink, offset: Offset(-2, 0)),
                    Shadow(color: HQ.ink, offset: Offset(0, -2)),
                  ],
                ),
              ),
            ),
          ),
        ),
      );
}

/// Big centered banner ("READY?", "GO!") that bounces in.
class Banner3D extends StatelessWidget {
  final String text;
  const Banner3D(this.text, {super.key});

  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
        key: ValueKey(text),
        tween: Tween(begin: 0, end: 1),
        duration: const Duration(milliseconds: 500),
        curve: Curves.elasticOut,
        builder: (_, v, child) => Transform.scale(scale: v, child: child),
        child: Text(
          text,
          style: const TextStyle(
            fontSize: 64,
            fontWeight: FontWeight.w900,
            color: HQ.yellow,
            shadows: [
              Shadow(color: HQ.ink, offset: Offset(0, 6)),
              Shadow(color: HQ.ink, offset: Offset(3, 0)),
              Shadow(color: HQ.ink, offset: Offset(-3, 0)),
              Shadow(color: HQ.ink, offset: Offset(0, -3)),
            ],
          ),
        ),
      );
}

/// Gently pulsing wrapper, used for the main call to action.
class Pulse extends StatefulWidget {
  final Widget child;
  const Pulse({super.key, required this.child});

  @override
  State<Pulse> createState() => _PulseState();
}

class _PulseState extends State<Pulse> with SingleTickerProviderStateMixin {
  late final AnimationController _c = AnimationController(
      vsync: this, duration: const Duration(milliseconds: 900))
    ..repeat(reverse: true);

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ScaleTransition(
        scale: Tween(begin: 0.97, end: 1.04)
            .animate(CurvedAnimation(parent: _c, curve: Curves.easeInOut)),
        child: widget.child,
      );
}
