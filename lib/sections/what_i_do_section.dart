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

    return ColoredBox(
      color: p.bg,
      child: ContentWidth(
        vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(number: Content.whatIDoNumber, title: t.whatIDoTitle),
            const SizedBox(height: AppSpacing.lg),
            Container(height: 1, color: p.line),
            for (final skill in t.skills)
              DecoratedBox(
                decoration: BoxDecoration(
                  border: Border(bottom: BorderSide(color: p.line)),
                ),
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: AppSpacing.sm),
                  child: phone
                      ? Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              skill.title.replaceAll(RegExp(r'\.$'), ''),
                              style: AppText.body(bold: true),
                            ),
                            Text(skill.text, style: AppText.body()),
                          ],
                        )
                      : Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            SizedBox(
                              width: 300,
                              child: Text(
                                skill.title.replaceAll(RegExp(r'\.$'), ''),
                                style: AppText.body(bold: true),
                              ),
                            ),
                            Expanded(
                              child: Text(skill.text, style: AppText.body()),
                            ),
                          ],
                        ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
