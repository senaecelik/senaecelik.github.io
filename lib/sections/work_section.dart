import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class WorkSection extends StatelessWidget {
  const WorkSection({super.key});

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
            SectionHeader(number: Content.workNumber, title: t.workTitle),
            const SizedBox(height: AppSpacing.lg),
            for (final group in t.projects) ...[
              Padding(
                padding: const EdgeInsets.only(
                  top: AppSpacing.md,
                  bottom: AppSpacing.xs,
                ),
                child: Text(group.title, style: AppText.mono(color: p.muted)),
              ),
              Container(height: 1, color: p.line),
              for (final item in group.items) _WorkRow(item: item),
            ],
          ],
        ),
      ),
    );
  }
}

class _WorkRow extends StatelessWidget {
  const _WorkRow({required this.item});

  final WorkItem item;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final wide = isDesktop(context);

    final metaText = [
      item.year,
      item.kind,
    ].where((e) => e.isNotEmpty).join(' · ');
    final meta = Text(
      metaText,
      style: AppText.mono(color: context.palette.muted, size: 14),
    );
    final main = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(item.title, style: AppText.heading().copyWith(fontSize: 22)),
        if (item.description.isNotEmpty) ...[
          const SizedBox(height: AppSpacing.xs),
          ConstrainedBox(
            constraints: const BoxConstraints(
              maxWidth: AppSpacing.maxTextWidth,
            ),
            child: Text(item.description, style: AppText.body()),
          ),
        ],
      ],
    );
    final side = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          item.tech,
          style: AppText.mono(color: context.palette.muted, size: 14),
        ),
        if (!item.linkUrl.startsWith('[')) ...[
          const SizedBox(height: AppSpacing.xs),
          LinkText(
            text: '→ ${item.linkLabel}',
            onTap: () => openUrl(item.linkUrl),
            style: AppText.body(bold: true),
          ),
        ],
      ],
    );

    return DecoratedBox(
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: p.line)),
      ),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: AppSpacing.lg),
        child: wide
            ? Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (metaText.isNotEmpty) SizedBox(width: 290, child: meta),
                  Expanded(child: main),
                  const SizedBox(width: AppSpacing.lg),
                  SizedBox(width: 280, child: side),
                ],
              )
            : Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (metaText.isNotEmpty) ...[
                    meta,
                    const SizedBox(height: AppSpacing.xs),
                  ],
                  main,
                  const SizedBox(height: AppSpacing.sm),
                  side,
                ],
              ),
      ),
    );
  }
}
