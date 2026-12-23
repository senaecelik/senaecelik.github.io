import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';

class HeroSection extends StatelessWidget {
  const HeroSection({super.key, required this.onContact});

  final VoidCallback onContact;

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final phone = isPhone(context);

    final text = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(t.heroEyebrow, style: AppText.mono(color: AppColors.accent)),
        const SizedBox(height: AppSpacing.md),
        Text(
          t.heroHeadline,
          style: AppText.display(phone: phone, color: AppColors.white),
        ),
        const SizedBox(height: AppSpacing.md),
        for (final para in t.heroParagraphs)
          Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.sm),
            child: ConstrainedBox(
              constraints: const BoxConstraints(
                maxWidth: AppSpacing.maxTextWidth,
              ),
              child: Text(para, style: AppText.body(color: AppColors.white)),
            ),
          ),
        const SizedBox(height: AppSpacing.lg),
        Wrap(
          spacing: AppSpacing.sm,
          runSpacing: AppSpacing.sm,
          children: [
            AppButton(
              label: t.downloadCv,
              filled: true,
              onDark: true,
              onTap: () => openUrl(Content.cvPath),
            ),
            AppButton(label: t.getInTouch, onDark: true, onTap: onContact),
          ],
        ),
        const SizedBox(height: AppSpacing.md),
        Wrap(
          spacing: AppSpacing.md,
          children: [
            for (final l in Content.contactLinks)
              LinkText(
                text: l.label,
                onDark: true,
                onTap: () => openUrl(l.url),
                style: AppText.body(color: AppColors.white, bold: true),
              ),
            LinkText(
              text: Content.email,
              onDark: true,
              onTap: () => openUrl('mailto:${Content.email}', sameTab: true),
              style: AppText.body(color: AppColors.white, bold: true),
            ),
          ],
        ),
      ],
    );

    final photo = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: AspectRatio(
            aspectRatio: 4 / 5,
            child: Semantics(
              image: true,
              label: t.photoAlt,
              child: Image.asset(
                Content.photoPath,
                fit: BoxFit.cover,
                errorBuilder: (_, _, _) =>
                    const ColoredBox(color: AppColors.muted),
              ),
            ),
          ),
        ),
        if (t.photoNote.isNotEmpty) ...[
          const SizedBox(height: AppSpacing.xs),
          Text(
            Content.photoArrow,
            style: AppText.body(color: AppColors.accent),
          ),
          Text(t.photoNote, style: AppText.hand()),
        ],
      ],
    );

    Widget infoBlock(String label, List<String> lines) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(label, style: AppText.mono(color: AppColors.accent)),
        const SizedBox(height: AppSpacing.xs),
        for (final line in lines)
          Text(
            line,
            style: AppText.body(color: AppColors.white).copyWith(fontSize: 15),
          ),
      ],
    );

    final stats = Wrap(
      spacing: AppSpacing.xl,
      runSpacing: AppSpacing.md,
      children: [
        ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 560),
          child: infoBlock(t.expertiseLabel, [t.expertise]),
        ),
        ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 560),
          child: infoBlock(t.educationLabel, t.education),
        ),
      ],
    );

    return ColoredBox(
      color: AppColors.navy,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (phone) ...[
              text,
              const SizedBox(height: AppSpacing.lg),
              SizedBox(width: 240, child: photo),
            ] else
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(flex: 7, child: text),
                  const SizedBox(width: AppSpacing.xl),
                  Expanded(flex: 3, child: photo),
                ],
              ),
            const SizedBox(height: AppSpacing.xl),
            Container(height: 1, color: AppColors.muted),
            const SizedBox(height: AppSpacing.lg),
            stats,
          ],
        ),
      ),
    );
  }
}
