import 'dart:math';

import 'package:flutter/material.dart';

import '../theme.dart';

/// One-shot confetti burst. Rebuild with a new [burstKey] to fire again.
class ConfettiBurst extends StatefulWidget {
  final int burstKey;
  const ConfettiBurst({super.key, required this.burstKey});

  @override
  State<ConfettiBurst> createState() => _ConfettiBurstState();
}

class _ConfettiBurstState extends State<ConfettiBurst> with SingleTickerProviderStateMixin {
  late final AnimationController _c =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 900));
  late List<_P> _ps = [];

  @override
  void didUpdateWidget(ConfettiBurst old) {
    super.didUpdateWidget(old);
    if (old.burstKey != widget.burstKey && widget.burstKey > 0) {
      final r = Random();
      const colors = [HQ.mint, HQ.coral, HQ.yellow, HQ.lavender];
      _ps = List.generate(
          36,
          (_) => _P(r.nextDouble() * 2 * pi, 120 + r.nextDouble() * 200,
              colors[r.nextInt(4)], 5 + r.nextDouble() * 6));
      _c.forward(from: 0);
    }
  }

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => IgnorePointer(
        child: AnimatedBuilder(
          animation: _c,
          builder: (_, __) => CustomPaint(
            size: Size.infinite,
            painter: _ConfettiPainter(_ps, _c.value),
          ),
        ),
      );
}

class _P {
  final double angle, speed, size;
  final Color color;
  _P(this.angle, this.speed, this.color, this.size);
}

class _ConfettiPainter extends CustomPainter {
  final List<_P> ps;
  final double t;
  _ConfettiPainter(this.ps, this.t);

  @override
  void paint(Canvas canvas, Size s) {
    if (t == 0 || t == 1) return;
    final origin = Offset(s.width / 2, s.height * 0.3);
    for (final p in ps) {
      final d = p.speed * Curves.easeOut.transform(t);
      final pos = origin + Offset(cos(p.angle) * d, sin(p.angle) * d + 160 * t * t);
      canvas.drawCircle(pos, p.size * (1 - t * 0.5),
          Paint()..color = p.color.withValues(alpha: 1 - t));
    }
  }

  @override
  bool shouldRepaint(_ConfettiPainter o) => o.t != t;
}
