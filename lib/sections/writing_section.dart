import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WritingSection extends StatelessWidget {
  const WritingSection({super.key});

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: AppColors.white,
      child: const ContentWidth(
        vertical: AppSpacing.xl,
        child: Align(
          alignment: Alignment.centerLeft,
          child: SectionHeader(
            number: Content.writingNumber,
            title: Content.writingTitle,
            dark: false,
          ),
        ),
      ),
    );
  }
}
