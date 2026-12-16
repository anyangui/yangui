import 'dart:math';

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/characters.dart';
import '../services/sfx.dart';
import '../state/game_state.dart';
import '../theme.dart';
import '../widgets/game_fx.dart';
import '../widgets/monster.dart';
import 'friends_screen.dart';
import 'puzzle_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final g = context.watch<GameState>();
    final now = DateTime.now();
    final words = g.todaysWords();
    final t = Theme.of(context).textTheme;

    return Listener(
      onPointerDown: (_) => Sfx.startBgm(), // web: music may start only after a tap
      child: Scaffold(
      body: StageBackground(
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: LayoutBuilder(
              builder: (context, box) => SingleChildScrollView(
                child: ConstrainedBox(
                  constraints: BoxConstraints(minHeight: box.maxHeight),
                  child: IntrinsicHeight(
                    child: Column(
              children: [
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  alignment: WrapAlignment.spaceBetween,
                  children: [
                    _Chip(icon: Icons.star_rounded, color: HQ.lavender, text: 'Lv ${g.level}'),
                    _Chip(
                        icon: Icons.local_fire_department_rounded,
                        color: HQ.coral,
                        text: '${g.streakFor(now)} day${g.streakFor(now) == 1 ? '' : 's'}'),
                    _Chip(icon: Icons.monetization_on_rounded, color: HQ.yellow, text: '${g.coins}'),
                    _Chip(
                        icon: g.soundOn ? Icons.volume_up_rounded : Icons.volume_off_rounded,
                        color: Colors.white,
                        text: g.soundOn ? 'On' : 'Off',
                        onTap: () async {
                          final gs = context.read<GameState>();
                          await gs.toggleSound();
                          Sfx.setEnabled(gs.soundOn);
                        }),
                  ],
                ),
                const SizedBox(height: 8),
                ClipRRect(
                  borderRadius: BorderRadius.circular(12),
                  child: LinearProgressIndicator(
                    value: g.levelProgress,
                    minHeight: 10,
                    color: HQ.mint,
                    backgroundColor: Colors.white,
                  ),
                ),
                const Spacer(),
                const _Logo(),
                const SizedBox(height: 10),
                _Hero(host: ownerOf(words.first), bond: g.friendshipOf(ownerOf(words.first).id)),
                const Spacer(),
                HQCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(ownerOf(words.first).chapter,
                          style: t.titleLarge?.copyWith(fontWeight: FontWeight.w800)),
                      const SizedBox(height: 8),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                        children: [
                          for (final w in words)
                            Column(children: [
                              Text(w.emoji, style: const TextStyle(fontSize: 34)),
                              Text(w.english, style: t.bodyMedium),
                            ]),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                Pulse(
                  child: GameButton(
                    label: g.playedToday(now) ? 'PLAY AGAIN!' : 'START!',
                    onPressed: () => Navigator.push(
                        context, MaterialPageRoute(builder: (_) => PuzzleScreen(words: words))),
                  ),
                ),
                const SizedBox(height: 20),
                // Placeholders: real ad / purchase SDKs get connected later.
                Row(
                  children: [
                    _MiniButton(
                        icon: Icons.play_circle_rounded,
                        label: 'Ad 2x',
                        onTap: () => _soon(context, 'Rewarded ads')),
                    const SizedBox(width: 10),
                    _MiniButton(
                        icon: Icons.shopping_bag_rounded,
                        label: 'Shop',
                        onTap: () => _soon(context, 'In-app purchases')),
                    const SizedBox(width: 10),
                    _MiniButton(
                        icon: Icons.favorite_rounded,
                        label: 'Friends',
                        onTap: () => Navigator.push(context,
                            MaterialPageRoute(builder: (_) => const FriendsScreen()))),
                  ],
                ),
              ],
            ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ));
  }

  void _soon(BuildContext context, String what) =>
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$what: coming soon!')));
}

class _Chip extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String text;
  final VoidCallback? onTap;
  const _Chip({required this.icon, required this.color, required this.text, this.onTap});

  @override
  Widget build(BuildContext context) => GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(HQ.radius),
          border: Border.all(color: Colors.white.withValues(alpha: 0.8), width: 2),
          boxShadow: HQ.shadow(),
        ),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(icon, size: 20, color: HQ.ink),
          const SizedBox(width: 4),
          Text(text, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
        ]),
      ));
}

class _MiniButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  const _MiniButton({required this.icon, required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) => Expanded(
        child: OutlinedButton(
          onPressed: onTap,
          style: OutlinedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 10)),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Icon(icon, size: 26),
            FittedBox(fit: BoxFit.scaleDown, child: Text(label)),
          ]),
        ),
      );
}

/// Outlined sticker-style game logo.
class _Logo extends StatelessWidget {
  const _Logo();

  @override
  Widget build(BuildContext context) => Column(children: [
        Text(
          'Hangul Quest',
          style: TextStyle(
            fontSize: 46,
            fontWeight: FontWeight.w900,
            color: Colors.white,
            height: 1.05,
            shadows: [
              for (final o in const [Offset(0, 4), Offset(3, 0), Offset(-3, 0), Offset(0, -3), Offset(2, 3), Offset(-2, 3)])
                Shadow(color: HQ.ink, offset: o),
              const Shadow(color: Color(0x55000000), offset: Offset(0, 9), blurRadius: 10),
            ],
          ),
        ),
        const SizedBox(height: 4),
        Text('Build words with your monster friends!',
            style: Theme.of(context).textTheme.titleSmall?.copyWith(fontWeight: FontWeight.w700)),
      ]);
}

/// Today's host monster, big, with a greeting bubble; the other friends cheer from behind.
class _Hero extends StatelessWidget {
  final Character host;
  final int bond;
  const _Hero({required this.host, required this.bond});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.sizeOf(context).width;
    final big = (width * 0.5).clamp(140.0, 200.0);
    final small = big * 0.34;
    final others = characters.where((c) => c.id != host.id).toList();
    Widget friend(Character c) => Monster(
        jamo: c.jamo,
        variant: c.id,
        color: c.color,
        size: small);
    return Column(children: [
      HQCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        child: Text(host.intro.first,
            textAlign: TextAlign.center,
            style: Theme.of(context)
                .textTheme
                .bodyMedium
                ?.copyWith(fontWeight: FontWeight.w700)),
      ),
      // little tail for the bubble
      Transform.rotate(
        angle: pi / 4,
        child: Container(width: 12, height: 12, margin: const EdgeInsets.only(top: 0), color: Colors.white),
      ),
      SizedBox(
        width: double.infinity,
        height: big + 12,
        child: Stack(alignment: Alignment.bottomCenter, children: [
          Positioned(left: 0, bottom: 4, child: Row(children: [friend(others[0]), friend(others[1])])),
          Positioned(right: 0, bottom: 4, child: Row(children: [friend(others[2]), friend(others[3])])),
          Monster(
              jamo: host.jamo,
              variant: host.id,
              color: bond >= 5 ? host.skin : host.color,
              size: big),
        ]),
      ),
    ]);
  }
}
