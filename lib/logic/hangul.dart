/// Hangul syllable <-> jamo helpers.
///
/// Compound vowels (ㅘ) and compound final consonants (ㄳ) are split into
/// their basic jamo so the puzzle tiles stay simple. Double consonants
/// (ㄲ, ㄸ ...) stay as one tile.
class Hangul {
  static const _cho = [
    'ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
  ];
  static const _jung = [
    'ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'
  ];
  static const _jong = [
    '','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
  ];

  static const _compoundVowel = {
    'ㅘ': ['ㅗ', 'ㅏ'], 'ㅙ': ['ㅗ', 'ㅐ'], 'ㅚ': ['ㅗ', 'ㅣ'],
    'ㅝ': ['ㅜ', 'ㅓ'], 'ㅞ': ['ㅜ', 'ㅔ'], 'ㅟ': ['ㅜ', 'ㅣ'], 'ㅢ': ['ㅡ', 'ㅣ'],
  };
  static const _compoundFinal = {
    'ㄳ': ['ㄱ', 'ㅅ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['ㄴ', 'ㅎ'], 'ㄺ': ['ㄹ', 'ㄱ'],
    'ㄻ': ['ㄹ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ'], 'ㄽ': ['ㄹ', 'ㅅ'], 'ㄾ': ['ㄹ', 'ㅌ'],
    'ㄿ': ['ㄹ', 'ㅍ'], 'ㅀ': ['ㄹ', 'ㅎ'], 'ㅄ': ['ㅂ', 'ㅅ'],
  };

  static final _vowelPair = {
    for (final e in _compoundVowel.entries) '${e.value[0]}${e.value[1]}': e.key
  };


  static bool isVowel(String j) => _jung.contains(j);
  static bool isConsonant(String j) => _cho.contains(j);
  static bool _canBeFinal(String j) => _jong.contains(j) && j.isNotEmpty;

  static bool isSyllable(String ch) {
    if (ch.isEmpty) return false;
    final c = ch.codeUnitAt(0);
    return c >= 0xAC00 && c <= 0xD7A3;
  }

  /// "물" -> [ㅁ, ㅜ, ㄹ]
  static List<String> decompose(String text) {
    final out = <String>[];
    for (final rune in text.runes) {
      final ch = String.fromCharCode(rune);
      if (!isSyllable(ch)) {
        out.add(ch);
        continue;
      }
      final idx = rune - 0xAC00;
      out.add(_cho[idx ~/ 588]);
      final v = _jung[(idx % 588) ~/ 28];
      out.addAll(_compoundVowel[v] ?? [v]);
      final f = _jong[idx % 28];
      if (f.isNotEmpty) out.addAll(_compoundFinal[f] ?? [f]);
    }
    return out;
  }

  /// [ㅁ, ㅜ, ㄹ] -> "물". Jamo that cannot form a syllable are kept as is.
  static String compose(List<String> jamo) {
    final sb = StringBuffer();
    var i = 0;
    final n = jamo.length;
    while (i < n) {
      if (!(isConsonant(jamo[i]) && i + 1 < n && isVowel(jamo[i + 1]))) {
        sb.write(jamo[i]);
        i++;
        continue;
      }
      final cho = _cho.indexOf(jamo[i]);
      var vowel = jamo[i + 1];
      i += 2;
      if (i < n) {
        final merged = _vowelPair['$vowel${jamo[i]}'];
        if (merged != null) {
          vowel = merged;
          i++;
        }
      }
      var jong = 0;
      if (i < n && _canBeFinal(jamo[i]) && !(i + 1 < n && isVowel(jamo[i + 1]))) {
        jong = _jong.indexOf(jamo[i]);
        i++;
      }
      sb.writeCharCode(0xAC00 + (cho * 21 + _jung.indexOf(vowel)) * 28 + jong);
    }
    return sb.toString();
  }
}
