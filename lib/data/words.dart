class Word {
  final String korean;
  final String english;
  final String emoji;
  final String roman; // romanization, shown after the word is learned
  const Word(this.korean, this.english, this.emoji, this.roman);
}

const List<Word> allWords = [
  Word('물', 'water', '💧', 'mul'),
  Word('밥', 'rice', '🍚', 'bap'),
  Word('집', 'house', '🏠', 'jip'),
  Word('책', 'book', '📖', 'chaek'),
  Word('개', 'dog', '🐶', 'gae'),
  Word('고양이', 'cat', '🐱', 'goyangi'),
  Word('사과', 'apple', '🍎', 'sagwa'),
  Word('커피', 'coffee', '☕', 'keopi'),
  Word('학교', 'school', '🏫', 'hakgyo'),
  Word('친구', 'friend', '👫', 'chingu'),
];

/// Pool the distractor tiles are drawn from.
const List<String> distractorPool = [
  'ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ',
  'ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ','ㅑ','ㅕ','ㅛ','ㅠ','ㅐ','ㅔ',
];
