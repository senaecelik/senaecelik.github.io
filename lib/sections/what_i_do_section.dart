import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WhatIDoSection extends StatelessWidget {
  const WhatIDoSection({super.key});

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final p = context.palette;
    final phone = isPhone(context);
    const gap = AppSpacing.xl;

    return ColoredBox(
      color: p.bg,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(number: Content.whatIDoNumber, title: t.whatIDoTitle),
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
                    for (final s in t.skills)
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
