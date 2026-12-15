import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/characters.dart';
import '../state/game_state.dart';
import '../theme.dart';
import '../widgets/monster.dart';

/// Collection of monster friends with friendship level and unlocks.
class FriendsScreen extends StatelessWidget {
  const FriendsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final g = context.watch<GameState>();
    final t = Theme.of(context).textTheme;
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        title: Text('Friends', style: t.headlineSmall?.copyWith(fontWeight: FontWeight.w800)),
      ),
      body: Container(
        decoration: const BoxDecoration(gradient: HQ.bgGradient),
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            for (final c in characters)
              Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: _FriendCard(c: c, bond: g.friendshipOf(c.id)),
              ),
          ],
        ),
      ),
    );
  }
}

class _FriendCard extends StatelessWidget {
  final Character c;
  final int bond;
  const _FriendCard({required this.c, required this.bond});

  @override
  Widget build(BuildContext context) {
    final t = Theme.of(context).textTheme;
    return HQCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Monster(
              jamo: c.jamo,
              variant: c.id,
              color: bond >= 5 ? c.skin : c.color,
              size: 80,
              mood: bond == 0 ? Mood.sleepy : Mood.smile),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('${c.name} · ${c.role}',
                  style: t.titleLarge?.copyWith(fontWeight: FontWeight.w800)),
              Text('Friendship: $bond ♥', style: t.titleMedium),
              Text(c.chapter, style: t.bodySmall),
            ]),
          ),
        ]),
        const Divider(height: 20),
        for (final e in friendshipMilestones.entries)
          Row(children: [
            Icon(bond >= e.key ? Icons.check_circle_rounded : Icons.lock_rounded,
                size: 18, color: bond >= e.key ? HQ.mint : HQ.ink.withValues(alpha: 0.4)),
            const SizedBox(width: 6),
            Expanded(
              child: Text('${e.key} ♥  ${e.value}',
                  style: t.bodyMedium?.copyWith(
                      color: bond >= e.key ? HQ.ink : HQ.ink.withValues(alpha: 0.45))),
            ),
          ]),
        if (bond >= 20) ...[
          const SizedBox(height: 8),
          Text('“${c.episode}”', style: t.bodyMedium?.copyWith(fontStyle: FontStyle.italic)),
        ],
      ]),
    );
  }
}
