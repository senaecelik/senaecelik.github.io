import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WhatIDoSection extends StatelessWidget {
  const WhatIDoSection({super.key});

  @override
  Widget build(BuildContext context) {
    final phone = isPhone(context);
    const gap = AppSpacing.xl;

    return ColoredBox(
      color: AppColors.white,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SectionHeader(
              number: Content.whatIDoNumber,
              title: Content.whatIDoTitle,
            ),
            const SizedBox(height: AppSpacing.lg),
            LayoutBuilder(
              builder: (context, constraints) {
                final itemWidth = phone
                    ? constraints.maxWidth
                    : (constraints.maxWidth - gap) / 2;
                return Wrap(
                  spacing: gap,
                  runSpacing: AppSpacing.lg,
                  children: [
                    for (final s in Content.skills)
                      SizedBox(
                        width: itemWidth,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(s.title, style: AppText.body(bold: true)),
                            Text(s.text, style: AppText.body()),
                          ],
                        ),
                      ),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
