import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WritingSection extends StatelessWidget {
  const WritingSection({super.key});

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final p = context.palette;
    final phone = isPhone(context);

    final writing = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _SubHeading(t.writingHeading),
        for (final w in t.writing)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.md),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(w.title, style: AppText.body(bold: true)),
                Text(
                  w.meta,
                  style: AppText.mono(color: context.palette.muted, size: 14),
                ),
                const SizedBox(height: 4),
                if (w.description.isNotEmpty)
                  Text(w.description, style: AppText.body()),
                if (!w.linkUrl.startsWith('['))
                  LinkText(
                    text: '→ ${w.linkLabel}',
                    onTap: () => openUrl(w.linkUrl),
                    style: AppText.body(bold: true),
                  ),
              ],
            ),
          ),
        if (t.writingNext.isNotEmpty)
          Text(t.writingNext, style: AppText.body(color: p.muted)),
      ],
    );

    final community = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _SubHeading(t.communityHeading),
        for (final c in t.community)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.md),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(c.text, style: AppText.body()),
                LinkText(
                  text: '→ ${c.linkLabel}',
                  onTap: () => openUrl(c.linkUrl),
                  style: AppText.body(bold: true),
                ),
              ],
            ),
          ),
      ],
    );

    return ColoredBox(
      color: p.bg,
      child: ContentWidth(
        vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(number: Content.writingNumber, title: t.writingTitle),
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
    final p = context.palette;
    return Padding(
      padding: const EdgeInsets.only(bottom: AppSpacing.md),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.only(bottom: AppSpacing.xs),
        decoration: BoxDecoration(
          border: Border(bottom: BorderSide(color: p.line)),
        ),
        child: Text(text, style: AppText.mono(color: context.palette.muted)),
      ),
    );
  }
}
