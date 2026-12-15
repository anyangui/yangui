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
        return Transform.translate(
          offset: Offset(0, -bounce * widget.size * 0.08),
          child: SizedBox(
            width: widget.size,
            height: widget.size,
            child: CustomPaint(
              painter: _MonsterPainter(widget.jamo, widget.color, widget.mood, blink),
            ),
          ),
        );
      },
    );
  }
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
    final fill = Paint()..color = color;

    // soft shadow
    canvas.drawOval(
      Rect.fromCenter(center: Offset(w / 2, w * 0.95), width: w * 0.6, height: w * 0.08),
      Paint()..color = HQ.ink.withValues(alpha: 0.12),
    );

    // arms
    for (final dx in [-1, 1]) {
      final arm = Rect.fromCenter(
          center: Offset(w / 2 + dx * w * 0.42, w * 0.6), width: w * 0.2, height: w * 0.16);
      canvas.drawOval(arm, fill);
      canvas.drawOval(arm, outline);
    }

    // body
    final body = RRect.fromRectAndRadius(
      Rect.fromLTWH(w * 0.1, w * 0.1, w * 0.8, w * 0.8),
      Radius.circular(w * 0.38),
    );
    canvas.drawRRect(body, fill);
    canvas.drawRRect(body, outline);

    // belly jamo
    final tp = TextPainter(
      text: TextSpan(
          text: jamo,
          style: TextStyle(
              fontFamily: 'Pretendard',
              fontSize: w * 0.26, fontWeight: FontWeight.w800, color: Colors.white)),
      textDirection: TextDirection.ltr,
    )..layout();
    tp.paint(canvas, Offset(w / 2 - tp.width / 2, w * 0.66 - tp.height / 2));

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
