import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../services/sfx.dart';
import '../services/speaker.dart';
import '../state/game_state.dart';
import '../theme.dart';
import '../widgets/game_fx.dart';
import '../widgets/monster.dart';

class ResultScreen extends StatefulWidget {
  final SessionResult result;
  const ResultScreen({super.key, required this.result});

  @override
  State<ResultScreen> createState() => _ResultScreenState();
}

class _ResultScreenState extends State<ResultScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _stars =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 1500))
        ..forward();

  @override
  void dispose() {
    _stars.dispose();
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    Sfx.play(widget.result.correct == 0 ? 'wrong' : 'win');
    // Save once when the screen opens.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<GameState>().recordSession(widget.result, DateTime.now());
    });
  }

  @override
  Widget build(BuildContext context) {
    final r = widget.result;
    final t = Theme.of(context).textTheme;
    final pct = (r.accuracy * 100).round();
    return Scaffold(
      body: StageBackground(
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(children: [
              const Spacer(),
              TweenAnimationBuilder<double>(
                tween: Tween(begin: 0, end: 1),
                duration: const Duration(milliseconds: 700),
                curve: Curves.elasticOut,
                builder: (_, v, child) => Transform.scale(scale: v, child: child),
                child: Monster(
                  jamo: 'ㅎ',
                  color: r.correct == 0 ? HQ.lavender : HQ.mint,
                  mood: r.correct == 0 ? Mood.sleepy : Mood.smile,
                  size: 120),
              ),
              Text(r.correct == r.total ? 'Perfect!' : r.correct == 0 ? 'Try again!' : 'Nice job!',
                  style: t.displaySmall?.copyWith(fontWeight: FontWeight.w800)),
              AnimatedBuilder(
                animation: _stars,
                builder: (_, __) => Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                  for (var i = 0; i < 3; i++)
                    Transform.scale(
                      scale: Curves.elasticOut.transform(
                          Interval(i * 0.25, i * 0.25 + 0.4).transform(_stars.value)),
                      child: Icon(Icons.star_rounded,
                          size: i == 1 ? 72 : 56,
                          color: i < r.correct ? HQ.yellow : HQ.ink.withValues(alpha: 0.15)),
                    ),
                ]),
              ),
              const SizedBox(height: 12),
              HQCard(
                child: Column(children: [
                  Row(mainAxisAlignment: MainAxisAlignment.spaceEvenly, children: [
                    _Stat(label: 'Accuracy', value: '$pct%'),
                    AnimatedBuilder(
                      animation: _stars,
                      builder: (_, __) => _Stat(
                          label: 'Coins', value: '+${(r.coins * _stars.value).round()}'),
                    ),
                    _Stat(label: 'Best combo', value: 'x${r.bestCombo}'),
                  ]),
                  const Divider(height: 28),
                  Text('New words', style: t.titleMedium?.copyWith(fontWeight: FontWeight.w800)),
                  const SizedBox(height: 6),
                  if (r.learned.isEmpty)
                    const Text('No new words this time.')
                  else
                    for (final w in r.learned)
                      InkWell(
                        borderRadius: BorderRadius.circular(12),
                        onTap: () => Speaker.speak(w.korean),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(vertical: 3, horizontal: 8),
                          child: Row(mainAxisSize: MainAxisSize.min, children: [
                            Text('${w.emoji}  ${w.korean} (${w.roman}) = ${w.english}',
                                style: t.titleMedium),
                            const SizedBox(width: 6),
                            const Icon(Icons.volume_up_rounded, size: 20, color: HQ.coral),
                          ]),
                        ),
                      ),
                ]),
              ),
              const Spacer(),
              OutlinedButton.icon(
                onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
                    // Real push notifications get connected later.
                    const SnackBar(content: Text("Reminder for tomorrow: coming soon!"))),
                icon: const Icon(Icons.notifications_rounded),
                label: const Text('Remind me tomorrow'),
              ),
              const SizedBox(height: 10),
              GameButton(label: 'HOME', onPressed: () => Navigator.pop(context)),
            ]),
          ),
        ),
      ),
    );
  }
}

class _Stat extends StatelessWidget {
  final String label, value;
  const _Stat({required this.label, required this.value});

  @override
  Widget build(BuildContext context) => Column(children: [
        Text(value,
            style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800)),
        Text(label, style: Theme.of(context).textTheme.bodySmall),
      ]);
}
