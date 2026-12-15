import 'dart:math';

import 'package:flutter/material.dart';

import '../theme.dart';

enum Mood { smile, surprised, angry, sleepy }

/// A round jamo monster: big eyes, rosy cheeks, stubby arms, jamo on the belly.
class Monster extends StatefulWidget {
  final String jamo;
  final Color color;
  final Mood mood;
  final double size;
  const Monster({
    super.key,
    required this.jamo,
    this.color = HQ.mint,
    this.mood = Mood.smile,
    this.size = 120,
  });

  @override
  State<Monster> createState() => _MonsterState();
}

class _MonsterState extends State<Monster> with SingleTickerProviderStateMixin {
  late final AnimationController _c =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 1400))
        ..repeat();

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _c,
      builder: (_, __) {
        final t = _c.value;
        final bounce = sin(t * 2 * pi).abs(); // bouncy hop
        final blink = (t > 0.92 && t < 0.98);
        final tilt = sin(t * 2 * pi) * 0.22; // gentle turntable sway
        return Transform.translate(
          offset: Offset(0, -bounce * widget.size * 0.08),
          child: Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0012)
              ..rotateY(tilt)
              ..rotateX(-0.06),
            child: SizedBox(
            width: widget.size,
            height: widget.size,
            child: CustomPaint(
              painter: _MonsterPainter(widget.jamo, widget.color, widget.mood, blink),
            ),
          ),
          ),
        );
      },
    );
  }
}

Color _shade(Color c, double amount) {
  final h = HSLColor.fromColor(c);
  final l = (h.lightness + amount).clamp(0.0, 1.0);
  // keep pastel hues from turning neon when shaded darker
  return h
      .withLightness(l)
      .withSaturation(amount < 0 ? h.saturation * 0.75 : h.saturation)
      .toColor();
}

class _MonsterPainter extends CustomPainter {
  final String jamo;
  final Color color;
  final Mood mood;
  final bool blink;
  _MonsterPainter(this.jamo, this.color, this.mood, this.blink);

  @override
  void paint(Canvas canvas, Size s) {
    final w = s.width;
    final outline = Paint()
      ..color = HQ.ink
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.035
      ..strokeCap = StrokeCap.round;

    // blurred ground shadow
    canvas.drawOval(
      Rect.fromCenter(center: Offset(w / 2, w * 0.94), width: w * 0.62, height: w * 0.1),
      Paint()
        ..color = HQ.ink.withValues(alpha: 0.22)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.03),
    );

    final edge = _shade(color, -0.28); // soft clay edge instead of a hard outline
    Paint ball(Rect r) => Paint()
      ..shader = RadialGradient(
        center: const Alignment(-0.4, -0.5),
        radius: 1.0,
        colors: [_shade(color, 0.22), color, _shade(color, -0.2)],
        stops: const [0.0, 0.55, 1.0],
      ).createShader(r);
    final rim = Paint()
      ..color = edge
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.02;

    // arms (little spheres)
    for (final dx in [-1, 1]) {
      final arm = Rect.fromCenter(
          center: Offset(w / 2 + dx * w * 0.42, w * 0.6), width: w * 0.2, height: w * 0.17);
      canvas.drawOval(arm, ball(arm));
      canvas.drawOval(arm, rim);
    }

    // body
    final bodyRect = Rect.fromLTWH(w * 0.1, w * 0.1, w * 0.8, w * 0.8);
    final body = RRect.fromRectAndRadius(bodyRect, Radius.circular(w * 0.38));
    canvas.drawRRect(body, ball(bodyRect));
    canvas.drawRRect(body, rim);
    // bottom bounce light
    canvas.drawOval(
      Rect.fromLTWH(w * 0.28, w * 0.76, w * 0.44, w * 0.1),
      Paint()
        ..color = _shade(color, 0.3).withValues(alpha: 0.35)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.02),
    );
    // glossy highlight
    canvas.save();
    canvas.translate(w * 0.3, w * 0.2);
    canvas.rotate(-0.6);
    canvas.drawOval(
      Rect.fromLTWH(0, 0, w * 0.2, w * 0.09),
      Paint()..color = Colors.white.withValues(alpha: 0.55),
    );
    canvas.restore();

    // belly jamo
    final tp = TextPainter(
      text: TextSpan(
          text: jamo,
          style: TextStyle(
              fontFamily: 'Pretendard',
              fontSize: w * 0.26, fontWeight: FontWeight.w800, color: Colors.white)),
      textDirection: TextDirection.ltr,
    )..layout();
    final pos = Offset(w / 2 - tp.width / 2, w * 0.66 - tp.height / 2);
    final shadowTp = TextPainter(
      text: TextSpan(
          text: jamo,
          style: TextStyle(
              fontFamily: 'Pretendard',
              fontSize: w * 0.26,
              fontWeight: FontWeight.w800,
              color: _shade(color, -0.3))),
      textDirection: TextDirection.ltr,
    )..layout();
    shadowTp.paint(canvas, pos.translate(0, w * 0.012));
    tp.paint(canvas, pos);

    // eyes
    final eyeY = w * 0.38;
    for (final dx in [-1, 1]) {
      final c = Offset(w / 2 + dx * w * 0.17, eyeY);
      if (mood == Mood.sleepy || blink) {
        canvas.drawArc(Rect.fromCenter(center: c, width: w * 0.16, height: w * 0.1), 0, pi, false, outline);
      } else {
        final r = w * (mood == Mood.surprised ? 0.1 : 0.085);
        canvas.drawCircle(c, r, Paint()..color = HQ.ink);
        canvas.drawCircle(c.translate(-r * 0.3, -r * 0.35), r * 0.38, Paint()..color = Colors.white);
        canvas.drawCircle(c.translate(r * 0.35, r * 0.4), r * 0.16, Paint()..color = Colors.white.withValues(alpha: 0.8));
        if (mood == Mood.angry) {
          final brow = Path()
            ..moveTo(c.dx - dx * w * 0.09, c.dy - w * 0.15)
            ..lineTo(c.dx + dx * w * 0.07, c.dy - w * 0.09);
          canvas.drawPath(brow, outline);
        }
      }
      // cheeks
      canvas.drawCircle(Offset(w / 2 + dx * w * 0.27, w * 0.5), w * 0.05,
          Paint()..color = HQ.coral.withValues(alpha: 0.55));
    }

    // mouth
    final m = Offset(w / 2, w * 0.5);
    switch (mood) {
      case Mood.smile:
        canvas.drawArc(Rect.fromCenter(center: m, width: w * 0.16, height: w * 0.1), 0, pi, false, outline);
      case Mood.surprised:
        canvas.drawOval(Rect.fromCenter(center: m.translate(0, w * 0.02), width: w * 0.07, height: w * 0.09), Paint()..color = HQ.ink);
      case Mood.angry:
        canvas.drawArc(Rect.fromCenter(center: m.translate(0, w * 0.03), width: w * 0.14, height: w * 0.08), pi, pi, false, outline);
      case Mood.sleepy:
        canvas.drawLine(m.translate(-w * 0.04, 0), m.translate(w * 0.04, 0), outline);
    }
  }

  @override
  bool shouldRepaint(_MonsterPainter o) =>
      o.jamo != jamo || o.color != color || o.mood != mood || o.blink != blink;
}
