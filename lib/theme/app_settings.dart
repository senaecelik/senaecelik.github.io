import 'dart:ui' show Brightness, PlatformDispatcher;

import 'package:flutter/widgets.dart';

import '../data/content.dart';
import 'browser_state.dart';
import 'colors.dart';

enum Lang { tr, en }

class AppSettings extends ChangeNotifier {
  AppSettings()
    : _lang = readSetting('lang') == 'en' ? Lang.en : Lang.tr,
      _dark = switch (readSetting('theme')) {
        'dark' => true,
        'light' => false,
        _ => PlatformDispatcher.instance.platformBrightness == Brightness.dark,
      } {
    _applyDocument();
  }

  Lang _lang;
  bool _dark;

  Lang get lang => _lang;
  bool get dark => _dark;

  Strings get strings => _lang == Lang.tr ? Strings.tr : Strings.en;

  void setLang(Lang lang) {
    if (lang == _lang) return;
    _lang = lang;
    writeSetting('lang', lang.name);
    _applyDocument();
    notifyListeners();
  }

  void toggleDark() {
    _dark = !_dark;
    writeSetting('theme', _dark ? 'dark' : 'light');
    notifyListeners();
  }

  void reapplyDocument() => _applyDocument();

  void _applyDocument() {
    applyDocumentLanguage(
      lang: _lang.name,
      title: strings.pageTitle,
      description: strings.metaDescription,
    );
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
  Strings get t => settings.strings;
  AppPalette get palette => settings.dark ? AppPalette.dark : AppPalette.light;
}
