import 'dart:math';

import 'package:flutter/material.dart';

import '../theme.dart';

enum Mood { smile, surprised, angry, sleepy, joy }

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
        // squash on landing, stretch at the top of the hop
        final sy = 0.93 + 0.09 * bounce;
        final sx = 1.07 - 0.07 * bounce;
        return Transform.translate(
          offset: Offset(0, -bounce * widget.size * (widget.variant == 'b' ? 0.04 : 0.09)),
          child: Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0012)
              ..rotateY(tilt)
              ..rotateX(-0.06),
            child: Transform.scale(
              scaleX: sx,
              scaleY: sy,
              alignment: Alignment.bottomCenter,
              child: SizedBox(
                width: widget.size,
                height: widget.size,
                child: CustomPaint(
                  painter: _MonsterPainter(
                      widget.jamo, widget.color, widget.mood, blink, widget.variant, t),
                ),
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

  static const _eyeDark = Color(0xFF3B2F4A);

  @override
  void paint(Canvas canvas, Size s) {
    final w = s.width;
    final v = variant;
    final ink = Paint()
      ..color = _eyeDark
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.03
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    // ---- silhouette per friend ----
    Rect rect;
    double radius;
    double jamoSize = 0.27;
    double eyeF = 0.42, cheekF = 0.58, mouthF = 0.62, jamoF = 0.84;
    switch (v) {
      case 'g':
        rect = Rect.fromLTWH(w * 0.1, w * 0.2, w * 0.8, w * 0.68);
        radius = w * 0.26;
      case 'm':
        rect = Rect.fromLTWH(w * 0.1, w * 0.22, w * 0.8, w * 0.66);
        radius = w * 0.24;
      case 'ng':
        rect = Rect.fromLTWH(w * 0.08, w * 0.13, w * 0.84, w * 0.75);
        radius = w * 0.42;
      case 's':
        rect = Rect.fromLTWH(w * 0.12, w * 0.2, w * 0.76, w * 0.68);
        radius = w * 0.3;
      case 'b':
        rect = Rect.fromLTWH(w * 0.04, w * 0.46, w * 0.92, w * 0.42);
        radius = w * 0.2;
        eyeF = 0.38;
        cheekF = 0.62;
        mouthF = 0.68;
        jamoF = 0.9;
        jamoSize = 0.0; // too small: shown on the face-less belly patch instead
      default:
        rect = Rect.fromLTWH(w * 0.1, w * 0.12, w * 0.8, w * 0.76);
        radius = w * 0.4;
    }
    final body = RRect.fromRectAndRadius(rect, Radius.circular(radius));
    double fy(double f) => rect.top + rect.height * f;
    final light = _shade(color, 0.22);
    final deep = _shade(color, -0.16);
    final edge = _shade(color, -0.26).withValues(alpha: 0.55);

    // ---- soft contact shadow ----
    canvas.drawOval(
      Rect.fromCenter(
          center: Offset(w / 2, rect.bottom + w * 0.045),
          width: rect.width * 0.8,
          height: w * 0.1),
      Paint()
        ..color = const Color(0xFF3B2F4A).withValues(alpha: 0.25)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.035),
    );

    Paint sphere(Rect r, {Color? base}) {
      final c = base ?? color;
      return Paint()
        ..shader = RadialGradient(
          center: const Alignment(-0.45, -0.6),
          radius: 1.15,
          colors: [_shade(c, 0.26), _shade(c, 0.05), c, _shade(c, -0.14)],
          stops: const [0.0, 0.35, 0.7, 1.0],
        ).createShader(r);
    }

    final softEdge = Paint()
      ..color = edge
      ..style = PaintingStyle.stroke
      ..strokeWidth = w * 0.014
      ..strokeJoin = StrokeJoin.round;

    // ---- wings (ㅅmon), behind ----
    if (v == 's') {
      final flap = sin(t * 2 * pi * 2) * 0.25;
      for (final dx in [-1, 1]) {
        canvas.save();
        canvas.translate(w / 2 + dx * w * 0.43, fy(0.4));
        canvas.rotate(dx * (0.7 + flap));
        final wing = Rect.fromCenter(center: Offset.zero, width: w * 0.21, height: w * 0.12);
        canvas.drawOval(wing, Paint()..color = Colors.white.withValues(alpha: 0.95));
        canvas.drawOval(wing, softEdge);
        canvas.restore();
      }
    }

    // ---- feet ----
    if (v != 'b') {
      for (final dx in [-1, 1]) {
        final foot = Rect.fromCenter(
            center: Offset(w / 2 + dx * rect.width * 0.24, rect.bottom - w * 0.005),
            width: w * 0.2,
            height: w * 0.1);
        canvas.drawOval(foot, sphere(foot, base: _shade(color, -0.04)));
        canvas.drawOval(foot, softEdge);
      }
    }

    // ---- arms ----
    for (final dx in [-1, 1]) {
      final small = v == 'b';
      final arm = Rect.fromCenter(
          center: Offset(w / 2 + dx * (rect.width * 0.53), fy(0.66)),
          width: w * (small ? 0.14 : 0.19),
          height: w * (small ? 0.12 : 0.17));
      canvas.drawOval(arm, sphere(arm));
      canvas.drawOval(arm, softEdge);
      if (v == 'ng') {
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

    // ---- spikes (ㅅmon) ----
    if (v == 's') {
      final spikes = Path();
      for (final cx in [0.3, 0.5, 0.7]) {
        final peak = cx == 0.5 ? 0.0 : 0.06;
        spikes
          ..moveTo(w * (cx - 0.09), rect.top + w * 0.05)
          ..quadraticBezierTo(w * (cx - 0.02), w * peak + w * 0.05, w * cx, w * peak + w * 0.01)
          ..quadraticBezierTo(w * (cx + 0.02), w * peak + w * 0.05, w * (cx + 0.09), rect.top + w * 0.05)
          ..close();
      }
      canvas.drawPath(spikes, Paint()..color = _shade(color, 0.04));
      canvas.drawPath(spikes, softEdge);
    }

    // ---- body ----
    canvas.drawRRect(body, sphere(rect));
    // ambient occlusion toward the bottom
    canvas.save();
    canvas.clipRRect(body);
    canvas.drawRect(
      rect,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Colors.transparent, Colors.transparent, deep.withValues(alpha: 0.45)],
          stops: const [0.0, 0.6, 1.0],
        ).createShader(rect),
    );
    // warm bounce light from the ground
    canvas.drawOval(
      Rect.fromLTWH(rect.left + rect.width * 0.2, rect.bottom - rect.height * 0.2,
          rect.width * 0.6, rect.height * 0.2),
      Paint()
        ..color = light.withValues(alpha: 0.35)
        ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.03),
    );
    canvas.restore();
    // rim light on the lower-right edge
    canvas.drawRRect(
      body.deflate(w * 0.008),
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = w * 0.022
        ..shader = LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Colors.transparent, Colors.transparent, Colors.white.withValues(alpha: 0.6)],
          stops: const [0.0, 0.55, 1.0],
        ).createShader(rect),
    );
    canvas.drawRRect(body, softEdge);
    // gloss
    canvas.save();
    canvas.translate(rect.left + rect.width * 0.2, rect.top + rect.height * 0.13);
    canvas.rotate(-0.55);
    canvas.drawOval(Rect.fromLTWH(0, 0, rect.width * 0.28, rect.height * 0.12),
        Paint()..color = Colors.white.withValues(alpha: 0.6));
    canvas.restore();
    canvas.drawCircle(Offset(rect.left + rect.width * 0.14, rect.top + rect.height * 0.3),
        w * 0.014, Paint()..color = Colors.white.withValues(alpha: 0.7));

    // ---- accessories ----
    if (v == 'g') {
      canvas.drawLine(Offset(w * 0.5, rect.top + w * 0.03), Offset(w * 0.5, w * 0.03),
          ink..strokeWidth = w * 0.028);
      final flag = Path()
        ..moveTo(w * 0.5, w * 0.03)
        ..quadraticBezierTo(w * 0.62, w * 0.0, w * 0.75, w * 0.07)
        ..quadraticBezierTo(w * 0.62, w * 0.1, w * 0.5, w * 0.13)
        ..close();
      canvas.drawPath(flag, Paint()..color = HQ.coral);
      canvas.drawPath(flag, softEdge);
      ink.strokeWidth = w * 0.03;
    }
    if (v == 'm') {
      final puff = Paint()..color = Colors.white;
      final puffEdge = softEdge..color = HQ.ink.withValues(alpha: 0.25);
      for (final p in [const Offset(0.37, 0.13), const Offset(0.5, 0.08), const Offset(0.63, 0.13)]) {
        canvas.drawCircle(Offset(w * p.dx, w * p.dy), w * 0.095, puff);
        canvas.drawCircle(Offset(w * p.dx, w * p.dy), w * 0.095, puffEdge);
      }
      final band = RRect.fromRectAndRadius(
          Rect.fromLTRB(w * 0.34, w * 0.14, w * 0.66, rect.top + w * 0.04), Radius.circular(w * 0.03));
      canvas.drawRRect(band, puff);
      canvas.drawRRect(band, puffEdge);
      softEdge.color = edge;
      final bib = RRect.fromRectAndRadius(
          Rect.fromLTRB(w * 0.3, fy(0.66), w * 0.7, rect.bottom - w * 0.012), Radius.circular(w * 0.07));
      canvas.drawRRect(bib, Paint()..color = HQ.cream);
      canvas.drawRRect(bib, softEdge);
    }

    // ---- belly patch + jamo ----
    if (v == 'b') {
      // tiny batchim-mon: the jamo sits like a badge on its tummy
      final badge = Rect.fromCenter(
          center: Offset(w / 2, fy(0.88)), width: w * 0.2, height: w * 0.12);
      canvas.drawOval(badge, Paint()..color = Colors.white.withValues(alpha: 0.7));
      _text(canvas, jamo, Offset(w / 2, fy(0.88)), w * 0.1, _shade(color, -0.35));
    } else if (v == 'm') {
      _text(canvas, jamo, Offset(w / 2, fy(0.84)), w * jamoSize, _shade(color, -0.12));
    } else {
      final patch = Rect.fromCenter(
          center: Offset(w / 2, fy(jamoF)), width: w * 0.36, height: w * 0.2);
      canvas.drawOval(patch, Paint()..color = _shade(color, -0.14).withValues(alpha: 0.5));
      final at = Offset(w / 2, fy(jamoF));
      _text(canvas, jamo, at.translate(0, w * 0.014), w * jamoSize, _shade(color, -0.32));
      _text(canvas, jamo, at, w * jamoSize, Colors.white);
    }

    // ---- face ----
    final eyeY = fy(eyeF);
    final eyeDx = v == 'b' ? 0.2 : 0.2;
    for (final dx in [-1, 1]) {
      final c = Offset(w / 2 + dx * w * eyeDx, eyeY);
      if (mood == Mood.joy) {
        // happy closed eyes: ^ ^
        canvas.drawArc(
            Rect.fromCenter(center: c.translate(0, w * 0.02), width: w * 0.17, height: w * 0.12),
            pi, pi, false, ink);
      } else if (mood == Mood.sleepy || blink) {
        canvas.drawArc(Rect.fromCenter(center: c, width: w * 0.17, height: w * 0.1), 0, pi, false, ink);
      } else {
        final r = w * (mood == Mood.surprised ? 0.125 : 0.11) * (v == 'b' ? 0.9 : 1);
        final look = v == 's'
            ? Offset(r * 0.3, 0)
            : v == 'b'
                ? Offset(0, r * 0.25)
                : Offset.zero;
        final pc = c + look;
        final irisRect = Rect.fromCircle(center: pc, radius: r);
        canvas.drawCircle(
            pc,
            r,
            Paint()
              ..shader = const RadialGradient(
                center: Alignment(0, 0.5),
                radius: 1,
                colors: [Color(0xFF6B5A86), _eyeDark],
              ).createShader(irisRect));
        canvas.drawCircle(pc.translate(-r * 0.3, -r * 0.36), r * 0.4, Paint()..color = Colors.white);
        canvas.drawCircle(pc.translate(r * 0.38, r * 0.4), r * 0.17,
            Paint()..color = Colors.white.withValues(alpha: 0.85));
        if (mood == Mood.angry) {
          final brow = Path()
            ..moveTo(c.dx + dx * w * 0.11, c.dy - w * 0.17)
            ..lineTo(c.dx - dx * w * 0.07, c.dy - w * 0.11);
          canvas.drawPath(brow, ink);
        } else if (v == 's' && mood == Mood.smile && dx > 0) {
          final brow = Path()
            ..moveTo(c.dx - w * 0.07, c.dy - w * 0.15)
            ..lineTo(c.dx + w * 0.08, c.dy - w * 0.19);
          canvas.drawPath(brow, ink);
        }
      }
      // blushing cheeks (soft)
      canvas.drawCircle(
          Offset(w / 2 + dx * rect.width * 0.36, fy(cheekF)),
          w * (v == 'b' ? 0.065 : 0.06),
          Paint()
            ..color = const Color(0xFFFF8FA3).withValues(alpha: 0.55)
            ..maskFilter = MaskFilter.blur(BlurStyle.normal, w * 0.015));
    }

    final m = Offset(w / 2, fy(mouthF));
    switch (mood) {
      case Mood.smile:
        if (v == 'ng') {
          final mouth = Rect.fromCenter(center: m, width: w * 0.2, height: w * 0.13);
          final p = Path()
            ..moveTo(mouth.left, mouth.top)
            ..quadraticBezierTo(mouth.center.dx, mouth.top + w * 0.02, mouth.right, mouth.top)
            ..arcToPoint(Offset(mouth.left, mouth.top),
                radius: Radius.elliptical(mouth.width / 2, mouth.height), clockwise: true);
          canvas.drawPath(p, Paint()..color = _eyeDark);
          canvas.drawOval(
              Rect.fromCenter(center: mouth.bottomCenter.translate(0, -w * 0.028), width: w * 0.09, height: w * 0.045),
              Paint()..color = const Color(0xFFFF8FA3));
        } else if (v == 's') {
          final p = Path()
            ..moveTo(m.dx - w * 0.06, m.dy)
            ..quadraticBezierTo(m.dx + w * 0.02, m.dy + w * 0.05, m.dx + w * 0.07, m.dy - w * 0.02);
          canvas.drawPath(p, ink);
        } else {
          // tiny "w" smile: cuter than a wide arc
          final p = Path()
            ..moveTo(m.dx - w * 0.05, m.dy)
            ..quadraticBezierTo(m.dx - w * 0.025, m.dy + w * 0.04, m.dx, m.dy)
            ..quadraticBezierTo(m.dx + w * 0.025, m.dy + w * 0.04, m.dx + w * 0.05, m.dy);
          canvas.drawPath(p, ink);
        }
      case Mood.joy:
        final mouth = Rect.fromCenter(center: m, width: w * 0.2, height: w * 0.13);
        final jp = Path()
          ..moveTo(mouth.left, mouth.top)
          ..quadraticBezierTo(mouth.center.dx, mouth.top + w * 0.02, mouth.right, mouth.top)
          ..arcToPoint(Offset(mouth.left, mouth.top),
              radius: Radius.elliptical(mouth.width / 2, mouth.height), clockwise: true);
        canvas.drawPath(jp, Paint()..color = _eyeDark);
        canvas.drawOval(
            Rect.fromCenter(
                center: mouth.bottomCenter.translate(0, -w * 0.028), width: w * 0.09, height: w * 0.045),
            Paint()..color = const Color(0xFFFF8FA3));
      case Mood.surprised:
        canvas.drawOval(Rect.fromCenter(center: m.translate(0, w * 0.015), width: w * 0.06, height: w * 0.08),
            Paint()..color = _eyeDark);
      case Mood.angry:
        canvas.drawArc(Rect.fromCenter(center: m.translate(0, w * 0.03), width: w * 0.12, height: w * 0.07),
            pi, pi, false, ink);
      case Mood.sleepy:
        canvas.drawLine(m.translate(-w * 0.035, 0), m.translate(w * 0.035, 0), ink);
    }
  }

  void _text(Canvas canvas, String text, Offset center, double size, Color c) {
    final tp = TextPainter(
      text: TextSpan(
          text: text,
          style: TextStyle(
              fontFamily: 'Pretendard', fontSize: size, fontWeight: FontWeight.w800, color: c)),
      textDirection: TextDirection.ltr,
    )..layout();
    tp.paint(canvas, center - Offset(tp.width / 2, tp.height / 2));
  }

  @override
  bool shouldRepaint(_MonsterPainter o) => true; // animated accessories
}
