import 'package:flutter_test/flutter_test.dart';
import 'package:hangul_quest/data/words.dart';
import 'package:hangul_quest/state/game_state.dart';
import 'package:shared_preferences/shared_preferences.dart';

SessionResult res(int c) => SessionResult(
    total: 3, correct: c, coins: c * 10, bestCombo: c, learned: allWords.take(c).toList());

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('saves coins, level and persists across loads', () async {
    final g = await GameState.load();
    await g.recordSession(res(3), DateTime(2026, 1, 1));
    await g.recordSession(res(3), DateTime(2026, 1, 1));
    expect(g.coins, 60);
    expect(g.level, 2);
    final g2 = await GameState.load();
    expect(g2.coins, 60);
    expect(g2.learnedWords.length, 3);
  });

  test('streak grows on consecutive days and resets after a gap', () async {
    final g = await GameState.load();
    await g.recordSession(res(1), DateTime(2026, 1, 1));
    await g.recordSession(res(1), DateTime(2026, 1, 2));
    expect(g.streakFor(DateTime(2026, 1, 2)), 2);
    expect(g.streakFor(DateTime(2026, 1, 4)), 0);
  });

  test("today's words are 3 per day", () async {
    final g = await GameState.load();
    expect(g.todaysWords(DateTime(2026, 5, 5)).length, 3);
  });
}
