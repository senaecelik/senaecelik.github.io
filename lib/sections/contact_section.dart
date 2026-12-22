import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../widgets/responsive.dart';
import '../widgets/section_header.dart';

class ContactSection extends StatelessWidget {
  const ContactSection({super.key});

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: AppColors.navy,
      child: const ContentWidth(
        vertical: AppSpacing.xl,
        child: Align(
          alignment: Alignment.centerLeft,
          child: SectionHeader(
            number: Content.contactNumber,
            title: Content.contactTitle,
            dark: true,
          ),
        ),
      ),
    );
  }
}
