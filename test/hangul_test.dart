import 'package:flutter_test/flutter_test.dart';
import 'package:hangul_quest/data/words.dart';
import 'package:hangul_quest/logic/hangul.dart';

void main() {
  test('decompose simple syllable', () {
    expect(Hangul.decompose('물'), ['ㅁ', 'ㅜ', 'ㄹ']);
  });
  test('decompose compound vowel', () {
    expect(Hangul.decompose('사과'), ['ㅅ', 'ㅏ', 'ㄱ', 'ㅗ', 'ㅏ']);
  });
  test('decompose keeps double consonant tile only when native', () {
    expect(Hangul.decompose('학교'), ['ㅎ', 'ㅏ', 'ㄱ', 'ㄱ', 'ㅛ']);
  });
  test('compose simple', () {
    expect(Hangul.compose(['ㅁ', 'ㅜ', 'ㄹ']), '물');
  });
  test('compose compound vowel', () {
    expect(Hangul.compose(['ㄱ', 'ㅗ', 'ㅏ']), '과');
  });
  test('compose partial input keeps raw jamo', () {
    expect(Hangul.compose(['ㅁ']), 'ㅁ');
    expect(Hangul.compose(['ㅁ', 'ㅜ', 'ㄹ', 'ㄱ']), '물ㄱ');
  });
  test('round trip for all words', () {
    for (final w in allWords) {
      expect(Hangul.compose(Hangul.decompose(w.korean)), w.korean);
    }
  });
}
