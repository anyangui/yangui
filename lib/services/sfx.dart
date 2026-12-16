import 'package:audioplayers/audioplayers.dart';

/// Sound effects and looping background music. Every call is fail-safe:
/// a missing audio device or plugin never breaks the game.
class Sfx {
  static bool enabled = true;
  static final Map<String, AudioPlayer> _players = {};
  static AudioPlayer? _bgm;
  static bool _bgmWanted = false;

  static Future<void> play(String name, {double volume = 0.8}) async {
    if (!enabled) return;
    try {
      final p = _players.putIfAbsent(name, () {
        final player = AudioPlayer();
        player.setPlayerMode(PlayerMode.lowLatency);
        return player;
      });
      await p.stop();
      await p.play(AssetSource('audio/$name.wav'), volume: volume);
    } catch (_) {}
  }

  /// Start the music (safe to call many times; browsers need a user tap first).
  static Future<void> startBgm() async {
    _bgmWanted = true;
    if (!enabled) return;
    try {
      _bgm ??= AudioPlayer()..setReleaseMode(ReleaseMode.loop);
      if (_bgm!.state != PlayerState.playing) {
        await _bgm!.play(AssetSource('audio/bgm.mp3'), volume: 0.22);
      }
    } catch (_) {}
  }

  static Future<void> pauseBgm() async {
    try {
      await _bgm?.pause();
    } catch (_) {}
  }

  static Future<void> resumeBgm() async {
    if (_bgmWanted && enabled) await startBgm();
  }

  static Future<void> setEnabled(bool on) async {
    enabled = on;
    if (on) {
      await startBgm();
    } else {
      await pauseBgm();
    }
  }
}
