import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'screens/home_screen.dart';
import 'services/sfx.dart';
import 'state/game_state.dart';
import 'theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final state = await GameState.load();
  Sfx.enabled = state.soundOn;
  Sfx.startBgm(); // browsers wait for the first tap (see HomeScreen)
  runApp(ChangeNotifierProvider.value(value: state, child: const HangulQuestApp()));
}

class HangulQuestApp extends StatefulWidget {
  const HangulQuestApp({super.key});

  @override
  State<HangulQuestApp> createState() => _HangulQuestAppState();
}

class _HangulQuestAppState extends State<HangulQuestApp> with WidgetsBindingObserver {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  // Quiet the music while the app is in the background.
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) {
      Sfx.resumeBgm();
    } else if (state == AppLifecycleState.paused) {
      Sfx.pauseBgm();
    }
  }

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Hangul Quest',
        debugShowCheckedModeBanner: false,
        theme: HQ.theme(),
        home: const HomeScreen(),
      );
}
