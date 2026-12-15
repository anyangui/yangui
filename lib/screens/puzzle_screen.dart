import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';

import 'package:provider/provider.dart';

import '../data/characters.dart';
import '../data/words.dart';
import '../logic/puzzle.dart';
import '../state/game_state.dart';
import '../theme.dart';
import '../widgets/confetti.dart';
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
      AnimationController(vsync: this, duration: const Duration(milliseconds: 450))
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
    setState(() {
      _hintTileId = null;
      _message = null;
      if (_puzzle.select(id)) _check();
    });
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
        _attack.forward(from: 0); // star flies, then hit + confetti + shake
        Future.delayed(const Duration(milliseconds: 1900), _next);
      case SubmitResult.wrong:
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
      body: Container(
        decoration: const BoxDecoration(gradient: HQ.bgGradient),
        child: Stack(children: [
          SafeArea(child: shakeX),
          Positioned.fill(child: ConfettiBurst(burstKey: _burst)),
          Positioned.fill(
            child: IgnorePointer(
              child: AnimatedBuilder(
                animation: _attack,
                builder: (_, __) => _attack.isAnimating
                    ? Align(
                        alignment: Alignment(
                            sin(_attack.value * pi * 2) * 0.3,
                            0.8 - 1.5 * Curves.easeIn.transform(_attack.value)),
                        child: Transform.rotate(
                          angle: _attack.value * pi * 4,
                          child: const Icon(Icons.star_rounded, size: 56, color: HQ.yellow),
                        ),
                      )
                    : const SizedBox.shrink(),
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
          Text(_combo > 1 ? 'Combo x$_combo 🔥' : '', style: t.titleMedium),
        ]),
        const SizedBox(height: 8),
        // Friend monster + speech bubble
        Row(mainAxisAlignment: MainAxisAlignment.center, children: [
          AnimatedBuilder(
            animation: _hit,
            builder: (_, child) => Transform.scale(
                scale: 1 + 0.12 * sin(_hit.value * pi), child: child),
            child: Monster(
              jamo: _friend.jamo,
              color: _bond >= 5 ? _friend.skin : _friend.color,
              size: 96,
              mood: _won
                  ? Mood.surprised
                  : (_bond >= 3 && p.lives <= 2)
                      ? Mood.angry
                      : (_bond >= 3 && _timeLeft <= 5)
                          ? Mood.sleepy
                          : Mood.smile,
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: HQCard(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Text(_speech,
                  style: t.bodyMedium?.copyWith(fontWeight: FontWeight.w700)),
            ),
          ),
        ]),
        const SizedBox(height: 8),
        HQCard(
          child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
            Text(_word.emoji, style: const TextStyle(fontSize: 44)),
            const SizedBox(width: 12),
            Text(_word.english,
                style: t.headlineMedium?.copyWith(fontWeight: FontWeight.w800)),
          ]),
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
                  border: Border.all(color: HQ.ink, width: 2.5),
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
              _message ?? (_won ? '${p.word.korean}  ✨ +${context.read<GameState>().coinsFor(p.word)} coins' : p.preview),
              textAlign: TextAlign.center,
              style: (_won || _message != null ? t.titleMedium : t.headlineMedium)
                  ?.copyWith(fontWeight: FontWeight.w800),
            ),
          ),
        ),
        const Spacer(),
        Wrap(spacing: 10, runSpacing: 10, alignment: WrapAlignment.center, children: [
          for (final tile in p.tiles)
            JamoTileView(
              jamo: tile.jamo,
              used: p.isSelected(tile.id),
              glow: _hintTileId == tile.id && p.isSelected(tile.id) == false,
              onTap: () => _tapTile(tile.id),
            ),
        ]),
        const Spacer(),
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
}
