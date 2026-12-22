import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WritingSection extends StatelessWidget {
  const WritingSection({super.key});

  @override
  Widget build(BuildContext context) {
    final phone = isPhone(context);

    final writing = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const _SubHeading(Content.writingHeading),
        for (final w in Content.writing)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.md),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(w.title, style: AppText.body(bold: true)),
                Text(w.meta, style: AppText.mono(size: 14)),
                const SizedBox(height: 4),
                Text(w.description, style: AppText.body()),
                LinkText(
                  text: '→ ${w.linkLabel}',
                  onTap: () => openUrl(w.linkUrl),
                  style: AppText.body(bold: true),
                ),
              ],
            ),
          ),
        Text(Content.writingNext, style: AppText.body(color: AppColors.muted)),
      ],
    );

    final community = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const _SubHeading(Content.communityHeading),
        for (final line in Content.community)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.sm),
            child: Text(line, style: AppText.body()),
          ),
      ],
    );

    return ColoredBox(
      color: AppColors.white,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SectionHeader(
              number: Content.writingNumber,
              title: Content.writingTitle,
            ),
            const SizedBox(height: AppSpacing.lg),
            if (phone) ...[
              writing,
              const SizedBox(height: AppSpacing.lg),
              community,
            ] else
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(flex: 7, child: writing),
                  const SizedBox(width: AppSpacing.xl),
                  Expanded(flex: 5, child: community),
                ],
              ),
          ],
        ),
      ),
    );
  }
}

class _SubHeading extends StatelessWidget {
  const _SubHeading(this.text);

  final String text;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: AppSpacing.md),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.only(bottom: AppSpacing.xs),
        decoration: const BoxDecoration(
          border: Border(bottom: BorderSide(color: AppColors.line)),
        ),
        child: Text(text, style: AppText.mono()),
      ),
    );
  }
}
