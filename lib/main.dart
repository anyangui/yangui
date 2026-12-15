import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'screens/home_screen.dart';
import 'state/game_state.dart';
import 'theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final state = await GameState.load();
  runApp(ChangeNotifierProvider.value(value: state, child: const HangulQuestApp()));
}

class HangulQuestApp extends StatelessWidget {
  const HangulQuestApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Hangul Quest',
        debugShowCheckedModeBanner: false,
        theme: HQ.theme(),
        home: const HomeScreen(),
      );
}
