import 'package:flutter/widgets.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import 'responsive.dart';

class SectionHeader extends StatelessWidget {
  const SectionHeader({super.key, required this.title, this.dark = false});

  final String title;
  final bool dark;

  @override
  Widget build(BuildContext context) {
    return ContentWidth(
      vertical: AppSpacing.xl,
      child: Align(
        alignment: Alignment.centerLeft,
        child: Text(
          title,
          style: AppText.heading(
            color: dark ? AppColors.white : AppColors.navy,
          ),
        ),
      ),
    );
  }
}
