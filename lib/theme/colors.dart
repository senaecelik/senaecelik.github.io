import 'package:flutter/painting.dart';

abstract final class AppColors {
  static const navy = Color(0xFF0E1B2E);
  static const white = Color(0xFFFFFFFF);
  static const muted = Color(0xFF55657A);
  static const line = Color(0xFFD9E1EA);
  static const accent = Color(0xFF3DDC97);

  static const darkBg = Color(0xFF09111D);
  static const darkMuted = Color(0xFF9AABC0);
  static const darkLine = Color(0xFF22324A);
}

class AppPalette {
  const AppPalette({
    required this.bg,
    required this.text,
    required this.muted,
    required this.line,
  });

  final Color bg;
  final Color text;
  final Color muted;
  final Color line;

  static const light = AppPalette(
    bg: AppColors.white,
    text: AppColors.navy,
    muted: AppColors.muted,
    line: AppColors.line,
  );

  static const dark = AppPalette(
    bg: AppColors.darkBg,
    text: AppColors.white,
    muted: AppColors.darkMuted,
    line: AppColors.darkLine,
  );
}
