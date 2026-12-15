import 'package:flutter/material.dart';

import '../theme.dart';

/// Jamo tile that squishes slightly while pressed.
class JamoTileView extends StatefulWidget {
  final String jamo;
  final VoidCallback? onTap;
  final bool used;
  final bool glow;
  final Color color;
  final double size;
  const JamoTileView({
    super.key,
    required this.jamo,
    this.onTap,
    this.used = false,
    this.glow = false,
    this.color = HQ.yellow,
    this.size = 60,
  });

  @override
  State<JamoTileView> createState() => _JamoTileViewState();
}

class _JamoTileViewState extends State<JamoTileView> {
  bool _down = false;

  @override
  Widget build(BuildContext context) {
    final enabled = widget.onTap != null && !widget.used;
    return GestureDetector(
      onTapDown: enabled ? (_) => setState(() => _down = true) : null,
      onTapCancel: () => setState(() => _down = false),
      onTapUp: (_) => setState(() => _down = false),
      onTap: enabled ? widget.onTap : null,
      child: AnimatedScale(
        scale: _down ? 0.88 : 1,
        duration: const Duration(milliseconds: 90),
        curve: Curves.easeOut,
        child: AnimatedOpacity(
          opacity: widget.used ? 0.25 : 1,
          duration: const Duration(milliseconds: 150),
          child: Container(
            width: widget.size,
            height: widget.size,
            alignment: Alignment.center,
            margin: EdgeInsets.only(top: _down ? 4 : 0, bottom: _down ? 0 : 4),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: widget.glow
                    ? [const Color(0xFFFFB2AB), HQ.coral]
                    : [const Color(0xFFFFE8A8), widget.color],
              ),
              borderRadius: BorderRadius.circular(HQ.radius),
              border: Border.all(color: Colors.white.withValues(alpha: 0.7), width: 1.5),
              boxShadow: widget.used
                  ? null
                  : [
                      BoxShadow(
                          color: widget.glow ? const Color(0xFFD65F55) : const Color(0xFFE0A93B),
                          offset: Offset(0, _down ? 1 : 5)),
                      BoxShadow(
                          color: HQ.ink.withValues(alpha: 0.15),
                          offset: Offset(0, _down ? 3 : 9),
                          blurRadius: 10),
                    ],
            ),
            child: Text(widget.jamo,
                style: TextStyle(
                    fontSize: widget.size * 0.5,
                    fontWeight: FontWeight.w800,
                    color: HQ.ink)),
          ),
        ),
      ),
    );
  }
}
