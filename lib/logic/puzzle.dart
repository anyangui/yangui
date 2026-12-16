import 'dart:math';

import '../data/words.dart';
import 'hangul.dart';

class JamoTile {
  final int id;
  final String jamo;
  const JamoTile(this.id, this.jamo);
}

enum SubmitResult { incomplete, correct, wrong }

/// One word puzzle: tiles, the player's selection, lives and hints.
class Puzzle {
  static const maxLives = 5;
  static const hintAfterWrong = 3;

  final Word word;
  final List<String> answer;
  final List<JamoTile> tiles;
  final List<int> selected = []; // tile ids in the order tapped
  int lives = maxLives;
  int wrongCount = 0;
  bool hintUsed = false;

  Puzzle._(this.word, this.answer, this.tiles);

  factory Puzzle.create(Word word, {Random? random}) {
    final rnd = random ?? Random();
    final answer = Hangul.decompose(word.korean);
    // 3-6 distractors; board is 6-9 tiles (10 for the 7-jamo word 고양이).
    final minD = max(3, 6 - answer.length);
    final maxD = min(6, 10 - answer.length);
    final dCount = minD + rnd.nextInt(max(0, maxD - minD) + 1);
    final pool = distractorPool.toList()..shuffle(rnd);
    final distractors = pool.take(dCount).toList();
    final jamos = [...answer, ...distractors]..shuffle(rnd);
    final tiles = [for (var i = 0; i < jamos.length; i++) JamoTile(i, jamos[i])];
    return Puzzle._(word, answer, tiles);
  }

  /// Test helper: build with an explicit tile order.
  factory Puzzle.withTiles(Word word, List<String> tileJamo) => Puzzle._(
        word,
        Hangul.decompose(word.korean),
        [for (var i = 0; i < tileJamo.length; i++) JamoTile(i, tileJamo[i])],
      );

  bool get isDead => lives <= 0;
  bool get hintAvailable => wrongCount >= hintAfterWrong && !hintUsed;
  bool isSelected(int id) => selected.contains(id);
  String jamoOf(int id) => tiles.firstWhere((t) => t.id == id).jamo;
  List<String> get selectedJamo => [for (final id in selected) jamoOf(id)];
  String get preview => Hangul.compose(selectedJamo);

  /// Tap a tile on the board. Returns true if it was added.
  bool select(int id) {
    if (isSelected(id) || selected.length >= answer.length || isDead) return false;
    selected.add(id);
    return true;
  }

  void removeAt(int slot) {
    if (slot >= 0 && slot < selected.length) selected.removeAt(slot);
  }

  void clear() => selected.clear();

  /// Check once every slot is filled. A wrong answer clears the selection
  /// and costs one life.
  SubmitResult submit() {
    if (selected.length < answer.length) return SubmitResult.incomplete;
    final ok = _equals(selectedJamo, answer);
    if (ok) return SubmitResult.correct;
    selected.clear();
    wrongCount++;
    lives--;
    return SubmitResult.wrong;
  }

  /// Hint shown right after a wrong answer: the next jamo to pick.
  String get nextJamo => answer[min(selected.length, answer.length - 1)];

  /// Button hint (unlocked after 3 wrong tries): puts the next correct tile
  /// into the selection. Returns the tile id or null.
  int? useHint() {
    if (!hintAvailable) return null;
    // Keep only the correct prefix of the current selection.
    var keep = 0;
    while (keep < selected.length && jamoOf(selected[keep]) == answer[keep]) {
      keep++;
    }
    selected.removeRange(keep, selected.length);
    final tile = tiles.firstWhere(
      (t) => !isSelected(t.id) && t.jamo == answer[keep],
    );
    selected.add(tile.id);
    hintUsed = true;
    return tile.id;
  }

  static bool _equals(List<String> a, List<String> b) {
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (a[i] != b[i]) return false;
    }
    return true;
  }
}
