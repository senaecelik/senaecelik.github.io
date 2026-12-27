import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/magic.dart';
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
        InkHeadline(
          key: ValueKey(t.heroHeadline),
          text: t.heroHeadline,
          style: AppText.display(phone: phone),
          color: AppColors.white,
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
            if (Content.showCv)
              AppButton(
                label: t.downloadCv,
                filled: true,
                onDark: true,
                onTap: () => openUrl(Content.cvPath),
              ),
            AppButton(
              label: t.getInTouch,
              filled: !Content.showCv,
              onDark: true,
              onTap: onContact,
            ),
          ],
        ),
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
          child: infoBlock(t.educationLabel, t.education),
        ),
      ],
    );

    return ColoredBox(
      color: AppColors.navy,
      child: MagicSparks(
        child: ContentWidth(
          vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 900),
                child: text,
              ),
              const SizedBox(height: AppSpacing.xl),
              Container(height: 1, color: AppColors.muted),
              const SizedBox(height: AppSpacing.lg),
              stats,
            ],
          ),
        ),
      ),
    );
  }
}
