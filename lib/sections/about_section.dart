import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class AboutSection extends StatelessWidget {
  const AboutSection({super.key});

  @override
  Widget build(BuildContext context) {
    final phone = isPhone(context);
    const header = SectionHeader(
      number: Content.aboutNumber,
      title: Content.aboutTitle,
    );
    final paragraphs = ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: AppSpacing.maxTextWidth),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (final p in Content.aboutParagraphs)
            Padding(
              padding: const EdgeInsets.only(bottom: AppSpacing.sm),
              child: Text(p, style: AppText.body()),
            ),
        ],
      ),
    );

    return ColoredBox(
      color: AppColors.white,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: phone
            ? Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  header,
                  const SizedBox(height: AppSpacing.md),
                  paragraphs,
                ],
              )
            : Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Expanded(flex: 4, child: header),
                  Expanded(flex: 8, child: paragraphs),
                ],
              ),
      ),
    );
  }
}
