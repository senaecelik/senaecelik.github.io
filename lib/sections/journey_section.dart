import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class JourneySection extends StatelessWidget {
  const JourneySection({super.key});

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final p = context.palette;
    final phone = isPhone(context);
    final entries = t.journey;

    return ColoredBox(
      color: p.bg,
      child: ContentWidth(
        vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(number: Content.journeyNumber, title: t.journeyTitle),
            const SizedBox(height: AppSpacing.lg),
            for (var i = 0; i < entries.length; i++)
              _TimelineRow(
                entry: entries[i],
                isLast: i == entries.length - 1,
                phone: phone,
              ),
          ],
        ),
      ),
    );
  }
}

class _TimelineRow extends StatelessWidget {
  const _TimelineRow({
    required this.entry,
    required this.isLast,
    required this.phone,
  });

  final JourneyEntry entry;
  final bool isLast;
  final bool phone;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return IntrinsicHeight(
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            width: phone ? 108 : 140,
            child: Padding(
              padding: const EdgeInsets.only(top: 3),
              child: Text(
                entry.year,
                style: AppText.mono(
                  color: context.palette.muted,
                  size: phone ? 13 : 15,
                ),
              ),
            ),
          ),
          SizedBox(
            width: 28,
            child: Column(
              children: [
                const SizedBox(height: 8),
                Container(
                  width: 10,
                  height: 10,
                  decoration: const BoxDecoration(
                    color: AppColors.accent,
                    shape: BoxShape.circle,
                  ),
                ),
                if (!isLast)
                  Expanded(child: Container(width: 1, color: p.line)),
              ],
            ),
          ),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.only(bottom: AppSpacing.lg),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(entry.title, style: AppText.body(bold: true)),
                  Text(entry.line, style: AppText.body(color: p.muted)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
