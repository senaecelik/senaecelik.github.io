import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/typography.dart';

class NavBar extends StatelessWidget {
  const NavBar({super.key});

  @override
  Widget build(BuildContext context) {
    return const ColoredBox(
      color: AppColors.white,
      child: Padding(
        padding: EdgeInsets.all(24),
        child: Align(
          alignment: Alignment.centerLeft,
          child: Text(
            Content.siteName,
            style: TextStyle(fontFamily: AppFonts.body, color: AppColors.navy),
          ),
        ),
      ),
    );
  }
}
