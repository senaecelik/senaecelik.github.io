import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class ContactSection extends StatelessWidget {
  const ContactSection({super.key});

  void _mail() {
    if (Content.email.startsWith('[')) return;
    openUrl('mailto:${Content.email}', sameTab: true);
  }

  @override
  Widget build(BuildContext context) {
    final phone = isPhone(context);

    return ColoredBox(
      color: AppColors.navy,
      child: ContentWidth(
        vertical: phone ? AppSpacing.xl : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SectionHeader(
              number: Content.contactNumber,
              title: Content.contactTitle,
              dark: true,
            ),
            const SizedBox(height: AppSpacing.lg),
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 900),
              child: Text(
                Content.contactHeadline,
                style: AppText.display(phone: phone, color: AppColors.white),
              ),
            ),
            const SizedBox(height: AppSpacing.lg),
            LinkText(
              text: Content.email,
              onDark: true,
              onTap: _mail,
              style: AppText.mono(color: AppColors.accent, size: 20),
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
              ],
            ),
            const SizedBox(height: AppSpacing.xxl),
            Text(
              Content.footer,
              style: AppText.body(color: AppColors.white.withValues(alpha: 0.7))
                  .copyWith(fontSize: 14),
            ),
          ],
        ),
      ),
    );
  }
}
