import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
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
    final t = context.t;
    final phone = isPhone(context);

    return ColoredBox(
      color: AppColors.navy,
      child: ContentWidth(
        vertical: phone ? AppSpacing.sectionPhone : AppSpacing.xxl,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(
              number: Content.contactNumber,
              title: t.contactTitle,
              dark: true,
            ),
            const SizedBox(height: AppSpacing.lg),
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 900),
              child: Text(
                t.contactHeadline,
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
              '© ${DateTime.now().year} ${t.footer}',
              style: AppText.body(color: AppColors.white.withValues(alpha: 0.7))
                  .copyWith(fontSize: 14),
            ),
          ],
        ),
      ),
    );
  }
}
