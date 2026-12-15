import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:hangul_quest/data/words.dart';
import 'package:hangul_quest/logic/puzzle.dart';

Puzzle water() => Puzzle.withTiles(allWords[0], ['ㅜ', 'ㅅ', 'ㄹ', 'ㅁ', 'ㅏ', 'ㄴ']);

void main() {
  test('1. tiles contain every answer jamo', () {
    for (final w in allWords) {
      final p = Puzzle.create(w, random: Random(1));
      final pool = p.tiles.map((t) => t.jamo).toList();
      for (final j in p.answer) {
        expect(pool.remove(j), isTrue, reason: '${w.korean} missing $j');
      }
    }
  });
  test('2. board has 6-10 tiles and 3-6 distractors', () {
    for (final w in allWords) {
      for (var s = 0; s < 20; s++) {
        final p = Puzzle.create(w, random: Random(s));
        expect(p.tiles.length, inInclusiveRange(6, 10));
        final d = p.tiles.length - p.answer.length;
        expect(d, inInclusiveRange(3, 6));
      }
    }
  });
  test('3. tile ids are unique', () {
    final p = Puzzle.create(allWords[5], random: Random(2));
    expect(p.tiles.map((t) => t.id).toSet().length, p.tiles.length);
  });
  test('4. tiles are shuffled (not always answer order)', () {
    final orders = {
      for (var s = 0; s < 10; s++)
        Puzzle.create(allWords[5], random: Random(s)).tiles.map((t) => t.jamo).join()
    };
    expect(orders.length, greaterThan(1));
  });
  test('5. correct order succeeds', () {
    final p = water();
    p.select(3); // ㅁ
    p.select(0); // ㅜ
    p.select(2); // ㄹ
    expect(p.preview, '물');
    expect(p.submit(), SubmitResult.correct);
    expect(p.lives, Puzzle.maxLives);
  });
  test('6. wrong order clears selection and costs a life', () {
    final p = water();
    p.select(0);
    p.select(3);
    p.select(2);
    expect(p.submit(), SubmitResult.wrong);
    expect(p.selected, isEmpty);
    expect(p.lives, Puzzle.maxLives - 1);
  });
  test('7. incomplete selection is not judged', () {
    final p = water();
    p.select(3);
    expect(p.submit(), SubmitResult.incomplete);
    expect(p.lives, Puzzle.maxLives);
  });
  test('8. cannot select more tiles than answer length or same tile twice', () {
    final p = water();
    expect(p.select(3), isTrue);
    expect(p.select(3), isFalse);
    p.select(0);
    p.select(2);
    expect(p.select(1), isFalse);
  });
  test('9. hint locked until 3 wrong answers', () {
    final p = water();
    for (var i = 0; i < 2; i++) {
      p.select(0); p.select(3); p.select(2);
      p.submit();
    }
    expect(p.hintAvailable, isFalse);
    expect(p.useHint(), isNull);
    p.select(0); p.select(3); p.select(2);
    p.submit();
    expect(p.hintAvailable, isTrue);
  });
  test('10. hint places next correct tile once', () {
    final p = water();
    for (var i = 0; i < 3; i++) {
      p.select(0); p.select(3); p.select(2);
      p.submit();
    }
    final id = p.useHint();
    expect(p.jamoOf(id!), 'ㅁ');
    expect(p.hintAvailable, isFalse);
  });
  test('11. removeAt undoes a pick; puzzle dies at 0 lives', () {
    final p = water();
    p.select(3);
    p.removeAt(0);
    expect(p.selected, isEmpty);
    for (var i = 0; i < Puzzle.maxLives; i++) {
      p.select(0); p.select(3); p.select(2);
      p.submit();
    }
    expect(p.isDead, isTrue);
    expect(p.select(3), isFalse);
  });
}
