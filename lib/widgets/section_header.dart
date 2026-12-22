import 'package:flutter/widgets.dart';

import '../theme/colors.dart';
import '../theme/typography.dart';

class SectionHeader extends StatelessWidget {
  const SectionHeader({
    super.key,
    required this.number,
    required this.title,
    this.dark = false,
  });

  final String number;
  final String title;
  final bool dark;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.baseline,
      textBaseline: TextBaseline.alphabetic,
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(
          number,
          style: AppText.mono(color: dark ? AppColors.accent : AppColors.muted),
        ),
        const SizedBox(width: 12),
        Flexible(
          child: Text(
            title,
            style: AppText.heading(
              color: dark ? AppColors.white : AppColors.navy,
            ),
          ),
        ),
      ],
    );
  }
}
