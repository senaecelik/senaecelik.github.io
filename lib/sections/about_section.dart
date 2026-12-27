import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class AboutSection extends StatelessWidget {
  const AboutSection({super.key});

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final p = context.palette;
    final phone = isPhone(context);
    final header = SectionHeader(
      number: Content.aboutNumber,
      title: t.aboutTitle,
    );
    final paragraphs = ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: AppSpacing.maxTextWidth),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (final para in t.aboutParagraphs)
            Padding(
              padding: const EdgeInsets.only(bottom: AppSpacing.sm),
              child: Text(para, style: AppText.body()),
            ),
        ],
      ),
    );

    return ColoredBox(
      color: p.bg,
      child: ContentWidth(
        vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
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
                  Expanded(flex: 4, child: header),
                  Expanded(flex: 8, child: paragraphs),
                ],
              ),
      ),
    );
  }
}
