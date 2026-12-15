import 'package:flutter_tts/flutter_tts.dart';

/// Speaks Korean words with the phone's built-in text-to-speech voice.
/// Failures (no voice installed, unsupported platform) are ignored on purpose,
/// and a failing setting never stops the word from being spoken.
class Speaker {
  static final FlutterTts _tts = FlutterTts();
  static bool _ready = false;

  static Future<void> _try(Future<dynamic> Function() f) async {
    try {
      await f();
    } catch (_) {}
  }

  static Future<void> speak(String text) async {
    if (!_ready) {
      _ready = true;
      await _try(() => _tts.setLanguage('ko-KR'));
      await _try(() => _tts.setSpeechRate(0.4)); // slow and clear for beginners
      await _try(() => _tts.setPitch(1.1));
    }
    await _try(() => _tts.stop());
    await _try(() => _tts.speak(text));
  }
}
