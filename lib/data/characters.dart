import 'package:flutter/material.dart';

import '../theme.dart';
import 'words.dart';

/// A friendly jamo monster. Lines are English (the app UI is English).
class Character {
  final String id;
  final String jamo;
  final String name;
  final String role;
  final String chapter;
  final Color color;
  final Color skin; // unlocked at friendship 5
  final List<String> intro;
  final List<String> correct;
  final List<String> wrong;
  final String combo;
  final String episode; // unlocked at friendship 20
  final String skill; // unlocked at friendship 10
  const Character({
    required this.id,
    required this.jamo,
    required this.name,
    required this.role,
    required this.chapter,
    required this.color,
    required this.skin,
    required this.intro,
    required this.correct,
    required this.wrong,
    required this.combo,
    required this.episode,
    required this.skill,
  });
}

/// Friendship milestones.
const friendshipMilestones = <int, String>{
  1: 'Basic lines',
  3: 'New expressions (angry & sleepy)',
  5: 'Skin color',
  10: 'Special skill: +5 bonus coins',
  20: 'Story episode',
};

const characters = <Character>[
  Character(
    id: 'g', jamo: 'ㄱ', name: 'ㄱmon', role: 'Guide', chapter: 'Chapter 1: Meet ㄱmon',
    color: HQ.mint, skin: Color(0xFF5BC0DE),
    intro: ["Beginnings are the hardest. I'll help you!", 'Can you think of a word starting with ㄱ?'],
    correct: ['Correct! You have real talent.'],
    wrong: ["It's okay. Let's try again."],
    combo: 'Slow and steady wins the race!',
    episode: 'ㄱmon dreams of planting a flag on top of the tallest word.',
    skill: 'Guide’s luck: +5 coins per word',
  ),
  Character(
    id: 'm', jamo: 'ㅁ', name: 'ㅁmon', role: 'Cook', chapter: "Chapter 2: ㅁmon's Kitchen",
    color: HQ.coral, skin: Color(0xFFFF6F91),
    intro: ['Have you eaten? Studying works better with rice!', 'ㅁ is a square mouth. Like this!'],
    correct: ["Delicious word! Let's make more."],
    wrong: ["I'm hungry... but let's try once more."],
    combo: "Let's cook up a combo!",
    episode: 'ㅁmon is writing a secret cookbook made only of Korean words.',
    skill: 'Second helping: +5 coins per word',
  ),
  Character(
    id: 'ng', jamo: 'ㅇ', name: 'ㅇmon', role: 'Cheerleader', chapter: 'Chapter 3: Sing with ㅇmon',
    color: HQ.yellow, skin: Color(0xFFFFB347),
    intro: ['ㅇ is a circle! Just like me!', "Let's go go go!"],
    correct: ["Wow! Perfect! You're the best!"],
    wrong: ["It's okay! You'll get it next time!"],
    combo: 'Combo time! One, two, three!',
    episode: 'ㅇmon wrote a song where every line ends in a round sound.',
    skill: 'Cheer power: +5 coins per word',
  ),
  Character(
    id: 's', jamo: 'ㅅ', name: 'ㅅmon', role: 'Trickster', chapter: "Chapter 4: ㅅmon's Prank",
    color: Color(0xFFC7B9FF), skin: Color(0xFFA78BFA),
    intro: ['ㅅ is pointy! Dangerous like me?', 'Easy peasy, right?'],
    correct: ['Too easy for you, huh?'],
    wrong: ['Oh? Wrong. Want me to peek?'],
    combo: "Ooh, you're on fire!",
    episode: 'ㅅmon hid the word 사과 in the apple tree. It was a prank!',
    skill: 'Sneaky trick: +5 coins per word',
  ),
  Character(
    id: 'b', jamo: 'ㄹ', name: 'Batchim-mon', role: 'Shy helper', chapter: 'Chapter 5: Batchim-mon helps out',
    color: HQ.cream, skin: Color(0xFFFFE0A3),
    intro: ["Um... I'm down here. Can you see me?", 'With a final consonant, the sound changes.'],
    correct: ["Together we're strong..."],
    wrong: ['I want to make words too...'],
    combo: "We're a good team...!",
    episode: 'Batchim-mon finally said hello out loud. Everyone cheered.',
    skill: 'Quiet support: +5 coins per word',
  ),
];

Character characterById(String id) => characters.firstWhere((c) => c.id == id);

/// Which friend looks after which word.
const _owner = {
  '개': 'g', '고양이': 'g',
  '물': 'm', '밥': 'm', '커피': 'm',
  '집': 'ng', '책': 'ng',
  '사과': 's',
  '학교': 'b', '친구': 'b',
};

Character ownerOf(Word w) => characterById(_owner[w.korean]!);

/// Words in story order (chapters 1-5).
List<Word> get storyOrder {
  final out = <Word>[];
  for (final c in characters) {
    out.addAll(allWords.where((w) => _owner[w.korean] == c.id));
  }
  return out;
}
