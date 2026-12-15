class Word {
  final String korean;
  final String english;
  final String emoji;
  const Word(this.korean, this.english, this.emoji);
}

const List<Word> allWords = [
  Word('물', 'water', '💧'),
  Word('밥', 'rice', '🍚'),
  Word('집', 'house', '🏠'),
  Word('책', 'book', '📖'),
  Word('개', 'dog', '🐶'),
  Word('고양이', 'cat', '🐱'),
  Word('사과', 'apple', '🍎'),
  Word('커피', 'coffee', '☕'),
  Word('학교', 'school', '🏫'),
  Word('친구', 'friend', '👫'),
];

/// Pool the distractor tiles are drawn from.
const List<String> distractorPool = [
  'ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ',
  'ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ','ㅑ','ㅕ','ㅛ','ㅠ','ㅐ','ㅔ',
];
