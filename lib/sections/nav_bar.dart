import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/link_text.dart';
import '../widgets/responsive.dart';

enum NavTarget { hero, about, journey, work, writing, contact }

class NavBar extends StatefulWidget {
  const NavBar({super.key, required this.onNavigate});

  final void Function(NavTarget target) onNavigate;

  @override
  State<NavBar> createState() => _NavBarState();
}

class _NavBarState extends State<NavBar> {
  bool _open = false;

  static const _links = [
    (Content.navAbout, NavTarget.about),
    (Content.navJourney, NavTarget.journey),
    (Content.navWork, NavTarget.work),
    (Content.navWriting, NavTarget.writing),
    (Content.navContact, NavTarget.contact),
  ];

  void _go(NavTarget target) {
    setState(() => _open = false);
    widget.onNavigate(target);
  }

  void _resume() => openUrl(Content.cvPath);

  @override
  Widget build(BuildContext context) {
    final phone = isPhone(context);
    final brand = LinkText(
      text: Content.siteName,
      onTap: () => _go(NavTarget.hero),
      style: AppText.heading().copyWith(fontSize: 20),
    );

    return DecoratedBox(
      decoration: const BoxDecoration(
        color: AppColors.white,
        border: Border(bottom: BorderSide(color: AppColors.line)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ContentWidth(
            vertical: AppSpacing.sm,
            child: Row(
              children: [
                brand,
                const Spacer(),
                if (phone)
                  AppButton(
                    label: _open ? Content.menuClose : Content.menuOpen,
                    onTap: () => setState(() => _open = !_open),
                  )
                else ...[
                  for (final (label, target) in _links)
                    Padding(
                      padding: const EdgeInsets.only(left: AppSpacing.sm),
                      child: LinkText(text: label, onTap: () => _go(target)),
                    ),
                  const SizedBox(width: AppSpacing.md),
                  AppButton(label: Content.navResume, onTap: _resume),
                ],
              ],
            ),
          ),
          if (phone && _open)
            ContentWidth(
              vertical: AppSpacing.sm,
              child: SizedBox(
                width: double.infinity,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    for (final (label, target) in _links)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 6),
                        child: LinkText(text: label, onTap: () => _go(target)),
                      ),
                    const SizedBox(height: AppSpacing.xs),
                    AppButton(label: Content.navResume, onTap: _resume),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}
