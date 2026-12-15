import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/characters.dart';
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

    return Scaffold(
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
                Text('Hangul Quest', style: t.displayMedium?.copyWith(fontWeight: FontWeight.w800)),
                Text('Build words. Beat monsters!', style: t.titleMedium),
                const SizedBox(height: 16),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    for (final c in characters)
                      Monster(
                          jamo: c.jamo,
                          variant: c.id,
                          color: c.color,
                          size: MediaQuery.sizeOf(context).width / 5.4),
                  ],
                ),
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
                  child: SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () => Navigator.push(
                        context, MaterialPageRoute(builder: (_) => PuzzleScreen(words: words))),
                    child: Text(g.playedToday(now) ? 'PLAY AGAIN!' : 'START!'),
                  ),
                ),
                ),
                const SizedBox(height: 10),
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
    );
  }

  void _soon(BuildContext context, String what) =>
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$what: coming soon!')));
}

class _Chip extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String text;
  const _Chip({required this.icon, required this.color, required this.text});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(HQ.radius),
          border: Border.all(color: HQ.ink, width: 2.5),
        ),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(icon, size: 20, color: HQ.ink),
          const SizedBox(width: 4),
          Text(text, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
        ]),
      );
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
