import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'package:provider/provider.dart';

import '../data/characters.dart';
import '../data/words.dart';
import '../logic/puzzle.dart';
import '../services/sfx.dart';
import '../services/speaker.dart';
import '../state/game_state.dart';
import '../theme.dart';
import '../widgets/confetti.dart';
import '../widgets/game_fx.dart';
import '../widgets/monster.dart';
import '../widgets/tile.dart';
import 'result_screen.dart';

class PuzzleScreen extends StatefulWidget {
  final List<Word> words;
  const PuzzleScreen({super.key, required this.words});

  @override
  State<PuzzleScreen> createState() => _PuzzleScreenState();
}

class _PuzzleScreenState extends State<PuzzleScreen> with TickerProviderStateMixin {
  static const timeLimit = 30;

  late final AnimationController _shake =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 400));
  late final AnimationController _hit =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 500));

  late final AnimationController _attack =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 750))
        ..addStatusListener((st) {
          if (st == AnimationStatus.completed && mounted) {
            setState(() => _burst++);
            _shake.forward(from: 0);
            _hit.forward(from: 0);
          }
        });

  int _index = 0;
  late Puzzle _puzzle;
  int _timeLeft = timeLimit;
  Timer? _timer;
  bool _locked = false; // between puzzles
  bool _won = false;
  int _burst = 0;
  int _combo = 0;
  int _bestCombo = 0;
  int _correct = 0;
  int? _hintTileId;
  String? _message;
  final List<Word> _learned = [];
  int _coins = 0;
  String? _banner; // READY? / GO!
  final List<Widget> _pops = [];
  int _popId = 0;

  void _pop(String text, Color color, {double size = 36}) {
    final w = FloatingText(text, key: ValueKey(_popId++), color: color, size: size);
    setState(() => _pops.add(w));
    Future.delayed(const Duration(milliseconds: 1000), () {
      if (mounted) setState(() => _pops.remove(w));
    });
  }
  String _speech = '';
  final _rnd = Random();

  Character get _friend => ownerOf(_word);
  int get _bond => context.read<GameState>().friendshipOf(_friend.id);
  String _pick(List<String> l) => l[_rnd.nextInt(l.length)];

  Word get _word => widget.words[_index];

  @override
  void initState() {
    super.initState();
    _startPuzzle();
    _intro();
  }

  /// READY? -> GO! before the first puzzle; the timer waits for it.
  void _intro() {
    _locked = true;
    _banner = 'READY?';
    Future.delayed(const Duration(milliseconds: 900), () {
      if (!mounted) return;
      HapticFeedback.mediumImpact();
      Sfx.play('go');
      setState(() => _banner = 'GO!');
    });
    Future.delayed(const Duration(milliseconds: 1500), () {
      if (!mounted) return;
      setState(() {
        _banner = null;
        _locked = false;
      });
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _shake.dispose();
    _hit.dispose();
    _attack.dispose();
    super.dispose();
  }

  void _startPuzzle() {
    _puzzle = Puzzle.create(_word);
    _timeLeft = timeLimit;
    _locked = false;
    _won = false;
    _hintTileId = null;
    _message = null;
    _speech = _pick(_friend.intro);
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (_locked) return;
      setState(() => _timeLeft--);
      if (_timeLeft <= 0) _fail("Time's up!");
    });
  }

  void _fail(String msg) {
    _combo = 0;
    _locked = true;
    _timer?.cancel();
    setState(() => _message = '$msg  ${_word.korean} = ${_word.english}');
    Future.delayed(const Duration(milliseconds: 1600), _next);
  }

  void _next() {
    if (!mounted) return;
    if (_index + 1 >= widget.words.length) {
      _finish();
    } else {
      setState(() {
        _index++;
        _startPuzzle();
      });
    }
  }

  void _finish() {
    final result = SessionResult(
      total: widget.words.length,
      correct: _correct,
      coins: _coins,
      bestCombo: _bestCombo,
      learned: _learned,
    );
    Navigator.pushReplacement(
        context, MaterialPageRoute(builder: (_) => ResultScreen(result: result)));
  }

  void _tapTile(int id) {
    if (_locked) return;
    HapticFeedback.selectionClick();
    Sfx.play('tap');
    setState(() {
      _hintTileId = null;
      _message = null;
      if (_puzzle.select(id)) _check();
    });
  }

  /// Say the word out loud (respects the sound setting).
  void _say() {
    if (!context.read<GameState>().soundOn) return;
    // wait for the chime to finish before the word is read out
    Future.delayed(const Duration(milliseconds: 700), () => Speaker.speak(_word.korean));
  }

  void _tapSlot(int slot) {
    if (_locked) return;
    setState(() => _puzzle.removeAt(slot));
  }

  void _check() {
    switch (_puzzle.submit()) {
      case SubmitResult.correct:
        _locked = true;
        _won = true;
        _timer?.cancel();
        _correct++;
        _coins += context.read<GameState>().coinsFor(_word);
        _combo++;
        _speech = _combo >= 2 ? _friend.combo : _pick(_friend.correct);
        _bestCombo = max(_bestCombo, _combo);
        _learned.add(_word);
        HapticFeedback.mediumImpact();
        Sfx.play(_combo >= 2 ? 'combo' : 'correct');
        _say();
        _pop('+${context.read<GameState>().coinsFor(_word)}', HQ.yellow);
        if (_combo >= 2) {
          Future.delayed(const Duration(milliseconds: 350),
              () => mounted ? _pop('COMBO x$_combo!', HQ.coral, size: 30) : null);
        }
        _attack.forward(from: 0); // hearts fly to the friend, then it hops for joy + confetti
        Future.delayed(const Duration(milliseconds: 1900), _next);
      case SubmitResult.wrong:
        HapticFeedback.heavyImpact();
        Sfx.play('wrong');
        _combo = 0;
        _shake.forward(from: 0);
        if (_puzzle.isDead) {
          _fail('Out of hearts!');
        } else {
          _speech = '${_pick(_friend.wrong)}\nHint: next is "${_puzzle.nextJamo}"';
        }
      case SubmitResult.incomplete:
        break;
    }
  }

  void _useHint() {
    setState(() => _hintTileId = _puzzle.useHint());
  }

  @override
  Widget build(BuildContext context) {
    final t = Theme.of(context).textTheme;
    final shakeX = AnimatedBuilder(
      animation: _shake,
      builder: (_, child) => Transform.translate(
        offset: Offset(sin(_shake.value * pi * 6) * 10 * (1 - _shake.value), 0),
        child: child,
      ),
      child: _body(t),
    );
    return Scaffold(
      body: StageBackground(
        child: Stack(children: [
          SafeArea(child: shakeX),
          Positioned.fill(
            child: IgnorePointer(
              child: Align(alignment: const Alignment(0, -0.35), child: Stack(
                alignment: Alignment.center, children: _pops)),
            ),
          ),
          if (_banner != null)
            Positioned.fill(
              child: IgnorePointer(
                child: Container(
                  color: Colors.white.withValues(alpha: 0.35),
                  alignment: Alignment.center,
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Text(_friend.chapter.split(':').first.toUpperCase(),
                        style: const TextStyle(
                            fontSize: 22, fontWeight: FontWeight.w900, color: HQ.ink)),
                    Banner3D(_banner!),
                  ]),
                ),
              ),
            ),
          Positioned.fill(child: ConfettiBurst(burstKey: _burst)),
          // hearts fly from the answer slots up to the friend
          Positioned.fill(
            child: IgnorePointer(
              child: AnimatedBuilder(
                animation: _attack,
                builder: (_, __) => !_attack.isAnimating
                    ? const SizedBox.shrink()
                    : Stack(children: [
                        for (var i = 0; i < 3; i++)
                          Builder(builder: (_) {
                            final v = ((_attack.value - i * 0.12) / 0.6).clamp(0.0, 1.0);
                            if (v == 0) return const SizedBox.shrink();
                            return Align(
                              alignment: Alignment(
                                  (i - 1) * 0.35 * (1 - v) + sin(v * pi * 2 + i) * 0.08,
                                  0.15 - 0.75 * Curves.easeOut.transform(v)),
                              child: Opacity(
                                opacity: (1 - v * v).clamp(0.0, 1.0),
                                child: Transform.scale(
                                  scale: 0.6 + 0.7 * sin(v * pi),
                                  child: const Icon(Icons.favorite_rounded,
                                      size: 40, color: HQ.coral),
                                ),
                              ),
                            );
                          }),
                      ]),
              ),
            ),
          ),
        ]),
      ),
    );
  }

  Widget _body(TextTheme t) {
    final p = _puzzle;
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(children: [
        Row(children: [
          IconButton(
              onPressed: () => Navigator.pop(context),
              icon: const Icon(Icons.close_rounded)),
          Expanded(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: LinearProgressIndicator(
                value: _timeLeft / timeLimit,
                minHeight: 14,
                color: _timeLeft <= 10 ? HQ.coral : HQ.mint,
                backgroundColor: Colors.white,
              ),
            ),
          ),
          const SizedBox(width: 8),
          Text('$_timeLeft', style: t.titleLarge?.copyWith(fontWeight: FontWeight.w800)),
        ]),
        const SizedBox(height: 4),
        Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          Text('${_index + 1} / ${widget.words.length}', style: t.titleMedium),
          Row(children: [
            for (var i = 0; i < Puzzle.maxLives; i++)
              Icon(i < p.lives ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                  color: HQ.coral, size: 22),
          ]),
          Row(children: [
            const Icon(Icons.monetization_on_rounded, color: HQ.yellow, size: 22),
            Text(' $_coins', style: t.titleMedium?.copyWith(fontWeight: FontWeight.w800)),
          ]),
        ]),
        const SizedBox(height: 8),
        // Word card first, then the big stage with the friend
        HQCard(
          child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
            Text(_word.emoji, style: const TextStyle(fontSize: 44)),
            const SizedBox(width: 12),
            Text(_word.english,
                style: t.headlineMedium?.copyWith(fontWeight: FontWeight.w800)),
          ]),
        ),
        Expanded(
          child: LayoutBuilder(builder: (context, box) {
            final size = (box.maxHeight - 62).clamp(70.0, 190.0);
            return Column(mainAxisAlignment: MainAxisAlignment.end, children: [
              HQCard(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                child: Text(_speech,
                    textAlign: TextAlign.center,
                    style: t.bodyMedium?.copyWith(fontWeight: FontWeight.w700)),
              ),
              Transform.rotate(
                angle: pi / 4,
                child: Container(width: 10, height: 10, color: Colors.white),
              ),
              AnimatedBuilder(
                animation: _hit,
                builder: (_, child) {
                  final hop = sin(_hit.value * pi);
                  return Transform.translate(
                    offset: Offset(0, -size * 0.35 * hop),
                    child: Transform.scale(scale: 1 + 0.08 * hop, child: child),
                  );
                },
                child: Monster(
                  jamo: _friend.jamo,
                  variant: _friend.id,
                  color: _bond >= 5 ? _friend.skin : _friend.color,
                  size: size,
                  mood: _won
                      ? Mood.joy
                      : (_bond >= 3 && p.lives <= 2)
                          ? Mood.angry
                          : (_bond >= 3 && _timeLeft <= 5)
                              ? Mood.sleepy
                              : Mood.smile,
                ),
              ),
            ]);
          }),
        ),
        const SizedBox(height: 14),
        // Answer slots
        Wrap(spacing: 8, runSpacing: 8, alignment: WrapAlignment.center, children: [
          for (var i = 0; i < p.answer.length; i++)
            GestureDetector(
              onTap: i < p.selected.length ? () => _tapSlot(i) : null,
              child: Container(
                width: 48,
                height: 56,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: _won ? HQ.mint : Colors.white,
                  borderRadius: BorderRadius.circular(HQ.radius),
                  border: Border.all(color: HQ.ink.withValues(alpha: 0.2), width: 2),
                  boxShadow: HQ.shadow(),
                ),
                child: AnimatedScale(
                  scale: i < p.selected.length ? 1 : 0.3,
                  duration: const Duration(milliseconds: 220),
                  curve: Curves.elasticOut,
                  child: Text(i < p.selected.length ? p.jamoOf(p.selected[i]) : '',
                      style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w800)),
                ),
              ),
            ),
        ]),
        const SizedBox(height: 8),
        SizedBox(
          height: 44,
          child: Center(
            child: Text(
              _message ?? (_won ? '${p.word.korean} (${p.word.roman})  🔊  +${context.read<GameState>().coinsFor(p.word)} coins' : p.preview),
              textAlign: TextAlign.center,
              style: (_won || _message != null ? t.titleMedium : t.headlineMedium)
                  ?.copyWith(fontWeight: FontWeight.w800),
            ),
          ),
        ),
        const SizedBox(height: 4),
        Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
          for (var i = 0; i < p.tiles.length; i++)
            _popIn(
              key: ValueKey('$_index-${p.tiles[i].id}'),
              delayIndex: i,
              child: _tileFor(p, p.tiles[i]),
            ),
        ]),
        const SizedBox(height: 14),
        OutlinedButton.icon(
          onPressed: p.hintAvailable && !_locked ? _useHint : null,
          icon: const Icon(Icons.lightbulb_rounded),
          label: Text(p.hintUsed
              ? 'Hint used'
              : p.hintAvailable
                  ? 'Hint'
                  : 'Hint (${p.wrongCount}/${Puzzle.hintAfterWrong} oops)'),
        ),
      ]),
    );
  }

  Widget _popIn({required Key key, required int delayIndex, required Widget child}) =>
      TweenAnimationBuilder<double>(
        key: key,
        tween: Tween(begin: 0, end: 1),
        duration: Duration(milliseconds: 350 + delayIndex * 70),
        curve: Curves.easeOutBack,
        builder: (_, v, c) => Transform.scale(scale: v.clamp(0.0, 1.3), child: c),
        child: child,
      );

  Widget _tileFor(Puzzle p, JamoTile tile) => JamoTileView(
        jamo: tile.jamo,
        used: p.isSelected(tile.id),
        glow: _hintTileId == tile.id && !p.isSelected(tile.id),
        onTap: () => _tapTile(tile.id),
      );
}
