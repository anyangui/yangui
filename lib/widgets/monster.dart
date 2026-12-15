import 'dart:math';

import 'package:flutter/material.dart';

import '../theme.dart';

enum Mood { smile, surprised, angry, sleepy }

/// A round-ish jamo monster: big eyes, rosy cheeks, stubby arms, jamo on the
/// belly. [variant] (a Character id: g, m, ng, s, b) gives each friend its
/// own silhouette and accessories.
class Monster extends StatefulWidget {
  final String jamo;
  final Color color;
  final Mood mood;
  final double size;
  final String? variant;
  const Monster({
    super.key,
    required this.jamo,
    this.color = HQ.mint,
    this.mood = Mood.smile,
    this.size = 120,
    this.variant,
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
          offset: Offset(0, -bounce * widget.size * (widget.variant == 'b' ? 0.04 : 0.08)),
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
                painter: _MonsterPainter(
                    widget.jamo, widget.color, widget.mood, blink, widget.variant, t),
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
      .withSaturation(amount < 0 ? h.saturation * 0.6 : h.saturation)
      .toColor();
}

class _MonsterPainter extends CustomPainter {
  final String jamo;
  final Color color;
  final Mood mood;
  final bool blink;
  final String? variant;
  final double t;
  _MonsterPainter(this.jamo, this.color, this.mood, this.blink, this.variant, this.t);

  @override
  void paint(Canvas canvas, Size s) {
    final w = s.width;
    final v = variant;
    final ink = Paint()
      ..color = HQ.ink
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.035
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    // ---- shape per friend ----
    Rect rect;
    double radius;
    double jamoSize = 0.3;
    double eyeF = 0.35, cheekF = 0.5, mouthF = 0.5, jamoF = 0.7;
    switch (v) {
      case 'g': // squarish head
        rect = Rect.fromLTWH(w * 0.1, w * 0.18, w * 0.8, w * 0.72);
        radius = w * 0.22;
      case 'm': // squarish chef
        rect = Rect.fromLTWH(w * 0.1, w * 0.2, w * 0.8, w * 0.7);
        radius = w * 0.2;
      case 'ng': // perfectly round
        rect = Rect.fromLTWH(w * 0.08, w * 0.1, w * 0.84, w * 0.8);
        radius = w * 0.42;
        mouthF = 0.52;
      case 's': // pointy tuft on top
        rect = Rect.fromLTWH(w * 0.12, w * 0.17, w * 0.76, w * 0.73);
        radius = w * 0.3;
      case 'b': // small and flat
        rect = Rect.fromLTWH(w * 0.04, w * 0.42, w * 0.92, w * 0.48);
        radius = w * 0.22;
        eyeF = 0.3;
        cheekF = 0.58;
        mouthF = 0.6;
        jamoF = 0.86;
        jamoSize = 0.17;
      default:
        rect = Rect.fromLTWH(w * 0.1, w * 0.1, w * 0.8, w * 0.8);
        radius = w * 0.38;
    }
    final body = RRect.fromRectAndRadius(rect, Radius.circular(radius));
    double fy(double f) => rect.top + rect.height * f;

    final edge = _shade(color, -0.2);
    Paint ball(Rect r) => Paint()
      ..shader = RadialGradient(
        center: const Alignment(-0.4, -0.5),
        radius: 1.0,
        colors: [_shade(color, 0.2), color, _shade(color, -0.12)],
        stops: const [0.0, 0.55, 1.0],
      ).createShader(r);
    final rim = Paint()
      ..color = edge
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.02
      ..strokeJoin = StrokeJoin.round;

    // blurred ground shadow
    canvas.drawOval(
      Rect.fromCenter(
          center: Offset(w / 2, rect.bottom + w * 0.04),
          width: rect.width * 0.78,
          height: w * 0.1),
      Paint()
        ..color = HQ.ink.withValues(alpha: 0.22)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.03),
    );

    // ---- behind the body: wings (ㅅmon) ----
    if (v == 's') {
      final flap = sin(t * 2 * pi * 2) * 0.25;
      for (final dx in [-1, 1]) {
        canvas.save();
        canvas.translate(w / 2 + dx * w * 0.42, fy(0.35));
        canvas.rotate(dx * (0.7 + flap));
        final wing = Rect.fromCenter(center: Offset.zero, width: w * 0.2, height: w * 0.11);
        canvas.drawOval(wing, Paint()..color = Colors.white.withValues(alpha: 0.9));
        canvas.drawOval(wing, rim);
        canvas.restore();
      }
    }

    // ---- arms ----
    for (final dx in [-1, 1]) {
      final arm = Rect.fromCenter(
          center: Offset(w / 2 + dx * (rect.width * 0.52), fy(0.65)),
          width: w * (v == 'b' ? 0.14 : 0.2),
          height: w * (v == 'b' ? 0.12 : 0.17));
      canvas.drawOval(arm, ball(arm));
      canvas.drawOval(arm, rim);
      if (v == 'ng') {
        // pom-poms for the cheerleader
        final wave = sin(t * 2 * pi * 2 + (dx > 0 ? 0 : pi)) * w * 0.02;
        final c = arm.center.translate(dx * w * 0.02, -w * 0.12 + wave);
        for (var i = 0; i < 5; i++) {
          final a = -pi / 2 + (i - 2) * 0.55;
          canvas.drawCircle(c + Offset(cos(a), sin(a)) * w * 0.045, w * 0.04,
              Paint()..color = i.isEven ? HQ.coral : Colors.white);
        }
        canvas.drawCircle(c, w * 0.045, Paint()..color = HQ.coral);
      }
    }

    // ---- spikes on top (ㅅmon) ----
    if (v == 's') {
      final spikes = Path();
      for (final cx in [0.3, 0.5, 0.7]) {
        final peak = cx == 0.5 ? 0.0 : 0.05;
        spikes
          ..moveTo(w * (cx - 0.09), rect.top + w * 0.04)
          ..lineTo(w * cx, w * peak + w * 0.02)
          ..lineTo(w * (cx + 0.09), rect.top + w * 0.04)
          ..close();
      }
      canvas.drawPath(spikes, Paint()..color = _shade(color, -0.02));
      canvas.drawPath(spikes, rim);
    }

    // ---- body ----
    canvas.drawRRect(body, ball(rect));
    canvas.drawRRect(body, rim);
    canvas.drawOval(
      Rect.fromLTWH(rect.left + rect.width * 0.25, rect.bottom - rect.height * 0.14,
          rect.width * 0.5, rect.height * 0.12),
      Paint()
        ..color = _shade(color, 0.3).withValues(alpha: 0.35)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.02),
    );
    canvas.save();
    canvas.translate(rect.left + rect.width * 0.22, rect.top + rect.height * 0.14);
    canvas.rotate(-0.6);
    canvas.drawOval(
      Rect.fromLTWH(0, 0, rect.width * 0.25, rect.height * 0.11),
      Paint()..color = Colors.white.withValues(alpha: 0.55),
    );
    canvas.restore();

    // ---- accessories on the body ----
    if (v == 'g') {
      // little flag
      final pole = Path()
        ..moveTo(w * 0.5, rect.top + w * 0.02)
        ..lineTo(w * 0.5, w * 0.02);
      canvas.drawPath(pole, ink);
      final flag = Path()
        ..moveTo(w * 0.5, w * 0.02)
        ..lineTo(w * 0.74, w * 0.075)
        ..lineTo(w * 0.5, w * 0.13)
        ..close();
      canvas.drawPath(flag, Paint()..color = HQ.coral);
      canvas.drawPath(flag, ink..strokeWidth = w * 0.025);
      ink.strokeWidth = w * 0.035;
    }
    if (v == 'm') {
      // chef hat
      final puff = Paint()..color = Colors.white;
      final puffEdge = Paint()
        ..color = HQ.ink.withValues(alpha: 0.5)
        ..style = PaintingStyle.stroke
        ..strokeWidth = w * 0.018;
      for (final p in [const Offset(0.37, 0.11), const Offset(0.5, 0.06), const Offset(0.63, 0.11)]) {
        canvas.drawCircle(Offset(w * p.dx, w * p.dy), w * 0.09, puff);
        canvas.drawCircle(Offset(w * p.dx, w * p.dy), w * 0.09, puffEdge);
      }
      final band = RRect.fromRectAndRadius(
          Rect.fromLTRB(w * 0.34, w * 0.12, w * 0.66, rect.top + w * 0.03), Radius.circular(w * 0.03));
      canvas.drawRRect(band, puff);
      canvas.drawRRect(band, puffEdge);
      // apron bib
      final bib = RRect.fromRectAndRadius(
          Rect.fromLTRB(w * 0.3, fy(0.55), w * 0.7, rect.bottom - w * 0.015), Radius.circular(w * 0.07));
      canvas.drawRRect(bib, Paint()..color = HQ.cream);
      canvas.drawRRect(bib, rim);
    }

    // ---- belly jamo (embossed) ----
    final bellyColor = v == 'm' ? _shade(color, -0.2) : Colors.white;
    TextPainter jp(Color c) => TextPainter(
          text: TextSpan(
              text: jamo,
              style: TextStyle(
                  fontFamily: 'Pretendard',
                  fontSize: w * jamoSize,
                  fontWeight: FontWeight.w800,
                  color: c)),
          textDirection: TextDirection.ltr,
        )..layout();
    final tp = jp(bellyColor);
    final pos = Offset(w / 2 - tp.width / 2, fy(jamoF) - tp.height / 2);
    if (v != 'm') jp(_shade(color, -0.3)).paint(canvas, pos.translate(0, w * 0.012));
    tp.paint(canvas, pos);

    // ---- face ----
    final eyeY = fy(eyeF);
    final eyeDx = v == 'b' ? 0.16 : 0.17;
    for (final dx in [-1, 1]) {
      final c = Offset(w / 2 + dx * w * eyeDx, eyeY);
      if (mood == Mood.sleepy || blink) {
        canvas.drawArc(
            Rect.fromCenter(center: c, width: w * 0.16, height: w * 0.1), 0, pi, false, ink);
      } else {
        final r = w * (mood == Mood.surprised ? 0.1 : 0.085);
        // pupil look direction: ㅅmon glances sideways, batchim-mon looks down shyly
        final look = v == 's'
            ? Offset(r * 0.35, 0)
            : v == 'b'
                ? Offset(0, r * 0.3)
                : Offset.zero;
        canvas.drawCircle(c, r, Paint()..color = Colors.white);
        canvas.drawCircle(c, r, ink..strokeWidth = w * 0.02);
        ink.strokeWidth = w * 0.035;
        final pc = c + look;
        canvas.drawCircle(pc, r * 0.82, Paint()..color = HQ.ink);
        canvas.drawCircle(pc.translate(-r * 0.3, -r * 0.35), r * 0.3, Paint()..color = Colors.white);
        canvas.drawCircle(pc.translate(r * 0.3, r * 0.3), r * 0.13,
            Paint()..color = Colors.white.withValues(alpha: 0.8));
        if (mood == Mood.angry) {
          // outer end high, inner end low = angry
          final brow = Path()
            ..moveTo(c.dx + dx * w * 0.1, c.dy - w * 0.16)
            ..lineTo(c.dx - dx * w * 0.07, c.dy - w * 0.1);
          canvas.drawPath(brow, ink);
        } else if (v == 's' && mood == Mood.smile && dx > 0) {
          // cheeky single raised brow
          final brow = Path()
            ..moveTo(c.dx - w * 0.07, c.dy - w * 0.13)
            ..lineTo(c.dx + w * 0.08, c.dy - w * 0.17);
          canvas.drawPath(brow, ink);
        }
      }
      canvas.drawCircle(Offset(w / 2 + dx * rect.width * 0.34, fy(cheekF)), w * (v == 'b' ? 0.06 : 0.05),
          Paint()..color = HQ.coral.withValues(alpha: v == 'b' ? 0.75 : 0.55));
    }

    // mouth
    final m = Offset(w / 2, fy(mouthF));
    switch (mood) {
      case Mood.smile:
        if (v == 'ng') {
          // big open cheer
          final mouth = Rect.fromCenter(center: m.translate(0, w * 0.01), width: w * 0.22, height: w * 0.15);
          final p = Path()
            ..moveTo(mouth.left, mouth.top)
            ..quadraticBezierTo(mouth.center.dx, mouth.top + w * 0.02, mouth.right, mouth.top)
            ..arcToPoint(Offset(mouth.left, mouth.top),
                radius: Radius.elliptical(mouth.width / 2, mouth.height), clockwise: true);
          canvas.drawPath(p, Paint()..color = HQ.ink);
          canvas.drawOval(
              Rect.fromCenter(center: mouth.bottomCenter.translate(0, -w * 0.03), width: w * 0.1, height: w * 0.05),
              Paint()..color = HQ.coral);
        } else if (v == 's') {
          // smirk
          final p = Path()
            ..moveTo(m.dx - w * 0.07, m.dy)
            ..quadraticBezierTo(m.dx + w * 0.02, m.dy + w * 0.06, m.dx + w * 0.08, m.dy - w * 0.02);
          canvas.drawPath(p, ink);
        } else if (v == 'b') {
          canvas.drawArc(Rect.fromCenter(center: m, width: w * 0.09, height: w * 0.05), 0, pi, false, ink);
        } else {
          canvas.drawArc(Rect.fromCenter(center: m, width: w * 0.16, height: w * 0.1), 0, pi, false, ink);
        }
      case Mood.surprised:
        canvas.drawOval(
            Rect.fromCenter(center: m.translate(0, w * 0.02), width: w * 0.07, height: w * 0.09),
            Paint()..color = HQ.ink);
      case Mood.angry:
        canvas.drawArc(
            Rect.fromCenter(center: m.translate(0, w * 0.03), width: w * 0.14, height: w * 0.08), pi, pi, false, ink);
      case Mood.sleepy:
        canvas.drawLine(m.translate(-w * 0.04, 0), m.translate(w * 0.04, 0), ink);
    }
  }

  @override
  bool shouldRepaint(_MonsterPainter o) => true; // animated accessories
}
