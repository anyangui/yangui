import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'services/sfx.dart';

class HQ {
  static const mint = Color(0xFF7ED9C3);
  static const coral = Color(0xFFFF8A80);
  static const yellow = Color(0xFFFFD166);
  static const cream = Color(0xFFFFF8E7);
  static const lavender = Color(0xFFC9B6F2);
  static const ink = Color(0xFF4A3F57);
  static const radius = 24.0;

  static const bgGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [Color(0xFFE6F8F3), cream, Color(0xFFEFE7FB)],
  );

  static ThemeData theme() {
    final base = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(seedColor: mint, surface: cream),
      scaffoldBackgroundColor: cream,
    );
    return base.copyWith(
      // Baloo 2 for English; Pretendard fills in the Hangul glyphs.
      textTheme: GoogleFonts.baloo2TextTheme(base.textTheme).apply(
          bodyColor: ink, displayColor: ink, fontFamilyFallback: const ['Pretendard']),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: coral,
          foregroundColor: Colors.white,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(radius)),
          textStyle: GoogleFonts.baloo2(fontSize: 20, fontWeight: FontWeight.w700),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: ink,
          backgroundColor: Colors.white.withValues(alpha: 0.75),
          side: BorderSide(color: ink.withValues(alpha: 0.22), width: 2),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(radius)),
          textStyle: GoogleFonts.baloo2(fontSize: 17, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }

  /// Soft paper-cut shadow.
  static List<BoxShadow> shadow([Color c = ink]) => [
        BoxShadow(color: c.withValues(alpha: 0.14), offset: const Offset(0, 8), blurRadius: 18),
        BoxShadow(color: c.withValues(alpha: 0.08), offset: const Offset(0, 3), blurRadius: 0),
      ];
}

/// Rounded, thick-outlined card used everywhere.
class HQCard extends StatelessWidget {
  final Widget child;
  final Color color;
  final EdgeInsets padding;
  const HQCard({super.key, required this.child, this.color = Colors.white, this.padding = const EdgeInsets.all(16)});

  @override
  Widget build(BuildContext context) => Container(
        padding: padding,
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(HQ.radius),
          border: Border.all(color: HQ.ink.withValues(alpha: 0.12), width: 2),
          boxShadow: HQ.shadow(),
        ),
        child: child,
      );
}


/// Chunky 3D game button: gradient face, solid bottom edge, squishes when pressed.
class GameButton extends StatefulWidget {
  final String label;
  final VoidCallback? onPressed;
  final Color color;
  const GameButton({super.key, required this.label, required this.onPressed, this.color = HQ.coral});

  @override
  State<GameButton> createState() => _GameButtonState();
}

class _GameButtonState extends State<GameButton> {
  bool _down = false;

  static Color _hsl(Color c, double dl) {
    final h = HSLColor.fromColor(c);
    return h
        .withLightness((h.lightness + dl).clamp(0.0, 1.0))
        .withSaturation(dl < 0 ? h.saturation * 0.7 : h.saturation)
        .toColor();
  }

  @override
  Widget build(BuildContext context) {
    final c = widget.color;
    final depth = _down ? 2.0 : 7.0;
    return GestureDetector(
      onTapDown: (_) => setState(() => _down = true),
      onTapCancel: () => setState(() => _down = false),
      onTapUp: (_) => setState(() => _down = false),
      onTap: () {
        Sfx.play('tap');
        widget.onPressed?.call();
      },
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 70),
        margin: EdgeInsets.only(top: 7 - depth),
        padding: const EdgeInsets.symmetric(vertical: 15),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(HQ.radius),
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [_hsl(c, 0.1), c],
          ),
          border: Border.all(color: Colors.white.withValues(alpha: 0.55), width: 1.5),
          boxShadow: [
            BoxShadow(color: _hsl(c, -0.2), offset: Offset(0, depth)),
            BoxShadow(
                color: HQ.ink.withValues(alpha: 0.18),
                offset: Offset(0, depth + 6),
                blurRadius: 14),
          ],
        ),
        child: Text(
          widget.label,
          style: const TextStyle(
            color: Colors.white,
            fontSize: 22,
            fontWeight: FontWeight.w900,
            letterSpacing: 0.5,
            shadows: [Shadow(color: Color(0x33000000), offset: Offset(0, 2))],
          ),
        ),
      ),
    );
  }
}
