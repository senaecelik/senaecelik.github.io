import 'package:flutter/widgets.dart';

import '../theme/colors.dart';
import '../theme/typography.dart';

class SectionHeader extends StatelessWidget {
  const SectionHeader({super.key, required this.title, this.dark = false});

  final String title;
  final bool dark;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 48, horizontal: 24),
      child: Align(
        alignment: Alignment.centerLeft,
        child: Text(
          title,
          style: TextStyle(
            fontFamily: AppFonts.heading,
            fontSize: 34,
            color: dark ? AppColors.white : AppColors.navy,
          ),
        ),
      ),
    );
  }
}
