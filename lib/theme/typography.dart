import 'package:flutter/painting.dart';

import 'colors.dart';

abstract final class AppFonts {
  static const heading = 'Fraunces';
  static const body = 'Inter';
  static const mono = 'JetBrainsMono';
  static const hand = 'Caveat';
}

abstract final class AppText {
  static TextStyle display({required bool phone, Color color = AppColors.navy}) =>
      TextStyle(
        fontFamily: AppFonts.heading,
        fontSize: phone ? 34 : 52,
        height: 1.05,
        fontWeight: FontWeight.w500,
        fontVariations: const [FontVariation('wght', 500)],
        color: color,
      );

  static TextStyle heading({Color color = AppColors.navy}) => TextStyle(
        fontFamily: AppFonts.heading,
        fontSize: 28,
        height: 1.15,
        fontWeight: FontWeight.w500,
        fontVariations: const [FontVariation('wght', 500)],
        color: color,
      );

  static TextStyle body({Color color = AppColors.navy, bool bold = false}) =>
      TextStyle(
        fontFamily: AppFonts.body,
        fontSize: 17,
        height: 1.6,
        fontWeight: bold ? FontWeight.w600 : FontWeight.w400,
        fontVariations: [FontVariation('wght', bold ? 600 : 400)],
        color: color,
      );

  static TextStyle mono({Color color = AppColors.muted, double size = 15}) =>
      TextStyle(
        fontFamily: AppFonts.mono,
        fontSize: size,
        height: 1.4,
        fontWeight: FontWeight.w400,
        fontVariations: const [FontVariation('wght', 400)],
        color: color,
      );

  static TextStyle hand({Color color = AppColors.white}) => TextStyle(
        fontFamily: AppFonts.hand,
        fontSize: 24,
        height: 1.2,
        color: color,
      );
}
