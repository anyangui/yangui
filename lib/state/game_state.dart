import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/characters.dart';
import '../data/words.dart';

class SessionResult {
  final int total;
  final int correct;
  final int coins;
  final int bestCombo;
  final List<Word> learned;
  const SessionResult({
    required this.total,
    required this.correct,
    required this.coins,
    required this.bestCombo,
    required this.learned,
  });
  double get accuracy => total == 0 ? 0 : correct / total;
}

/// Coins, level and streak, persisted with shared_preferences.
class GameState extends ChangeNotifier {
  static const coinsPerWord = 10;
  static const wordsPerLevel = 5;

  final SharedPreferences _prefs;
  int coins;
  int totalCorrect;
  int streak;
  String? lastPlayDate;
  final Set<String> learnedWords;
  int storyCursor;
  bool soundOn;
  final Map<String, int> friendship;

  GameState(this._prefs)
      : coins = _prefs.getInt('coins') ?? 0,
        totalCorrect = _prefs.getInt('totalCorrect') ?? 0,
        streak = _prefs.getInt('streak') ?? 0,
        lastPlayDate = _prefs.getString('lastPlayDate'),
        learnedWords = (_prefs.getStringList('learned') ?? []).toSet(),
        storyCursor = _prefs.getInt('storyCursor') ?? 0,
        soundOn = _prefs.getBool('soundOn') ?? true,
        friendship = Map<String, int>.from(
            jsonDecode(_prefs.getString('friendship') ?? '{}') as Map);

  static Future<GameState> load() async =>
      GameState(await SharedPreferences.getInstance());

  int get level => 1 + totalCorrect ~/ wordsPerLevel;
  double get levelProgress => (totalCorrect % wordsPerLevel) / wordsPerLevel;

  static String dateKey(DateTime d) =>
      '${d.year}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  /// Streak shown on the home screen (0 if a day was missed).
  int streakFor(DateTime now) {
    if (lastPlayDate == null) return 0;
    final today = dateKey(now);
    final yesterday = dateKey(now.subtract(const Duration(days: 1)));
    return (lastPlayDate == today || lastPlayDate == yesterday) ? streak : 0;
  }

  bool playedToday(DateTime now) => lastPlayDate == dateKey(now);

  Future<void> toggleSound() async {
    soundOn = !soundOn;
    await _prefs.setBool('soundOn', soundOn);
    notifyListeners();
  }

  int friendshipOf(String id) => friendship[id] ?? 0;

  /// Coins for one correct word; a friend at 10+ adds a bonus.
  int coinsFor(Word w) =>
      coinsPerWord + (friendshipOf(ownerOf(w).id) >= 10 ? 5 : 0);

  /// The next 3 puzzles, following the story order (chapters 1-5, then loop).
  List<Word> todaysWords() {
    final order = storyOrder;
    return [for (var i = 0; i < 3; i++) order[(storyCursor + i) % order.length]];
  }

  Future<void> recordSession(SessionResult r, DateTime now) async {
    coins += r.coins;
    totalCorrect += r.correct;
    for (final w in r.learned) {
      learnedWords.add(w.korean);
      final id = ownerOf(w).id;
      friendship[id] = friendshipOf(id) + 1;
    }
    storyCursor = (storyCursor + 3) % storyOrder.length;
    final today = dateKey(now);
    if (lastPlayDate != today) {
      streak = streakFor(now) + 1;
      lastPlayDate = today;
    }
    await _prefs.setInt('coins', coins);
    await _prefs.setInt('totalCorrect', totalCorrect);
    await _prefs.setInt('streak', streak);
    await _prefs.setString('lastPlayDate', lastPlayDate!);
    await _prefs.setStringList('learned', learnedWords.toList());
    await _prefs.setInt('storyCursor', storyCursor);
    await _prefs.setString('friendship', jsonEncode(friendship));
    notifyListeners();
  }
}
