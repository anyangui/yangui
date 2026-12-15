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
            decoration: BoxDecoration(
              color: widget.glow ? HQ.coral : widget.color,
              borderRadius: BorderRadius.circular(HQ.radius),
              border: Border.all(color: HQ.ink, width: 2.5),
              boxShadow: widget.used ? null : HQ.shadow(),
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
