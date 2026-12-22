import 'dart:ui' show Brightness, PlatformDispatcher;

import 'package:flutter/widgets.dart';

import '../data/content.dart';
import 'colors.dart';

enum Lang { en, tr }

class AppSettings extends ChangeNotifier {
  AppSettings()
    : _lang = PlatformDispatcher.instance.locale.languageCode == 'tr'
          ? Lang.tr
          : Lang.en,
      _dark = PlatformDispatcher.instance.platformBrightness == Brightness.dark;

  Lang _lang;
  bool _dark;

  Lang get lang => _lang;
  bool get dark => _dark;

  void toggleLang() {
    _lang = _lang == Lang.en ? Lang.tr : Lang.en;
    notifyListeners();
  }

  void toggleDark() {
    _dark = !_dark;
    notifyListeners();
  }
}

class AppScope extends InheritedNotifier<AppSettings> {
  const AppScope({
    super.key,
    required AppSettings settings,
    required super.child,
  }) : super(notifier: settings);

  static AppSettings of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<AppScope>()!.notifier!;
}

extension AppContext on BuildContext {
  AppSettings get settings => AppScope.of(this);
  Strings get t => settings.lang == Lang.tr ? Strings.tr : Strings.en;
  AppPalette get palette => settings.dark ? AppPalette.dark : AppPalette.light;
}
