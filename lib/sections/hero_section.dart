import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../theme/browser_state.dart';
import '../widgets/intro.dart';
import '../widgets/link_text.dart';
import '../widgets/magic.dart';
import '../widgets/responsive.dart';

class HeroSection extends StatefulWidget {
  const HeroSection({super.key, required this.onContact});

  final VoidCallback onContact;

  @override
  State<HeroSection> createState() => _HeroSectionState();
}

class _HeroSectionState extends State<HeroSection> {
  bool _intro = false;
  bool _revealed = true;
  bool _introDone = false;
  bool _decided = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_decided) return;
    _decided = true;
    if (!MediaQuery.disableAnimationsOf(context) && shouldPlayIntro()) {
      _intro = true;
      _revealed = false;
    }
  }

  @override
  Widget build(BuildContext context) {
    final onContact = widget.onContact;
    final t = context.t;
    final phone = isPhone(context);

    final text = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        FadeUp(
          play: _revealed,
          delay: Duration.zero,
          child: Text(
            t.heroEyebrow,
            style: AppText.mono(color: AppColors.accent),
          ),
        ),
        const SizedBox(height: AppSpacing.md),
        InkHeadline(
          key: ValueKey(t.heroHeadline),
          play: _revealed,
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
        FadeUp(
          play: _revealed,
          delay: const Duration(milliseconds: 900),
          child: Wrap(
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

    final stats = FadeUp(
      play: _revealed,
      delay: const Duration(milliseconds: 1100),
      child: Wrap(
        spacing: AppSpacing.xl,
        runSpacing: AppSpacing.md,
        children: [
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 560),
            child: infoBlock(t.educationLabel, t.education),
          ),
        ],
      ),
    );

    return ColoredBox(
      color: AppColors.navy,
      child: MagicSparks(
        child: Stack(
          children: [
            Opacity(
              opacity: _revealed || !_intro ? 1 : 0,
              child: ContentWidth(
                vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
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
            if (_intro && !_introDone)
              Positioned.fill(
                child: NameIntro(
                  text: Content.siteName,
                  onReveal: () => setState(() => _revealed = true),
                  onDone: () => setState(() => _introDone = true),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
