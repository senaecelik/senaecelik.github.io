import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../widgets/section_header.dart';

class JourneySection extends StatelessWidget {
  const JourneySection({super.key});

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: AppColors.white,
      child: const SectionHeader(title: Content.journeyTitle, dark: false),
    );
  }
}
