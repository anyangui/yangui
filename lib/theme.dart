import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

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
          side: const BorderSide(color: ink, width: 2.5),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(radius)),
          textStyle: GoogleFonts.baloo2(fontSize: 17, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }

  /// Soft paper-cut shadow.
  static List<BoxShadow> shadow([Color c = ink]) =>
      [BoxShadow(color: c.withValues(alpha: 0.18), offset: const Offset(0, 4), blurRadius: 0)];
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
          border: Border.all(color: HQ.ink, width: 2.5),
          boxShadow: HQ.shadow(),
        ),
        child: child,
      );
}
