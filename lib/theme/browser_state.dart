import 'dart:js_interop';

@JS('localStorage')
external _Storage get _localStorage;

@JS('sessionStorage')
external _Storage get _sessionStorage;

@JS('location')
external _Location get _location;

@JS('document')
external _Document get _document;

extension type _Storage._(JSObject _) implements JSObject {
  external String? getItem(String key);
  external void setItem(String key, String value);
}

extension type _Location._(JSObject _) implements JSObject {
  external String get search;
  external String get hash;
}

extension type _Element._(JSObject _) implements JSObject {
  external set lang(String value);
  external void setAttribute(String name, String value);
}

extension type _Document._(JSObject _) implements JSObject {
  external set title(String value);
  external _Element get documentElement;
  external _Element? querySelector(String selector);
}

String? readSetting(String key) {
  try {
    return _localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

void writeSetting(String key, String value) {
  try {
    _localStorage.setItem(key, value);
  } catch (_) {}
}

void applyDocumentLanguage({
  required String lang,
  required String title,
  required String description,
}) {
  _document.documentElement.lang = lang;
  _document.title = title;
  _document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
  _document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', title);
  _document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
}

bool shouldPlayIntro() {
  try {
    if (_location.hash.isNotEmpty) return false;
    final replay = RegExp(r'[?&]intro\b').hasMatch(_location.search);
    if (!replay && _sessionStorage.getItem('intro') != null) return false;
    _sessionStorage.setItem('intro', '1');
    return true;
  } catch (_) {
    return false;
  }
}
