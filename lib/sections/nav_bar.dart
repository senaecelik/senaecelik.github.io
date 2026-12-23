import 'package:flutter/widgets.dart';

import '../data/content.dart';
import '../theme/app_settings.dart';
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

  void _go(NavTarget target) {
    setState(() => _open = false);
    widget.onNavigate(target);
  }

  void _resume() => openUrl(Content.cvPath);

  @override
  Widget build(BuildContext context) {
    final t = context.t;
    final p = context.palette;
    final settings = context.settings;
    final compact = !isDesktop(context);

    final links = [
      (t.navAbout, NavTarget.about),
      (t.navJourney, NavTarget.journey),
      (t.navWork, NavTarget.work),
      (t.navWriting, NavTarget.writing),
      (t.navContact, NavTarget.contact),
    ];
    final small = AppText.body().copyWith(fontSize: 15);
    Widget langOption(Lang lang, String label) => LinkText(
      text: label,
      onTap: () => settings.setLang(lang),
      style: small.copyWith(
        fontWeight: settings.lang == lang ? FontWeight.w600 : FontWeight.w400,
        fontVariations: [
          FontVariation('wght', settings.lang == lang ? 600 : 400),
        ],
      ),
    );
    final langToggle = Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        langOption(Lang.tr, 'TR'),
        Text('/', style: small.copyWith(color: p.muted)),
        langOption(Lang.en, 'EN'),
      ],
    );
    final themeToggle = LinkText(
      text: settings.dark ? t.switchToLight : t.switchToDark,
      onTap: settings.toggleDark,
      style: small,
    );

    return DecoratedBox(
      decoration: BoxDecoration(
        color: p.bg,
        border: Border(bottom: BorderSide(color: p.line)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ContentWidth(
            vertical: AppSpacing.sm,
            child: Row(
              children: [
                LinkText(
                  text: Content.siteName,
                  onTap: () => _go(NavTarget.hero),
                  style: AppText.heading().copyWith(fontSize: 20),
                ),
                const Spacer(),
                if (compact)
                  AppButton(
                    label: _open ? t.menuClose : t.menuOpen,
                    onTap: () => setState(() => _open = !_open),
                  )
                else ...[
                  for (final (label, target) in links)
                    Padding(
                      padding: const EdgeInsets.only(left: AppSpacing.sm),
                      child: LinkText(text: label, onTap: () => _go(target)),
                    ),
                  const SizedBox(width: AppSpacing.md),
                  langToggle,
                  const SizedBox(width: AppSpacing.xs),
                  themeToggle,
                  if (Content.showCv) ...[
                    const SizedBox(width: AppSpacing.md),
                    AppButton(label: t.navResume, onTap: _resume),
                  ],
                ],
              ],
            ),
          ),
          if (compact && _open)
            ContentWidth(
              vertical: AppSpacing.sm,
              child: SizedBox(
                width: double.infinity,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    for (final (label, target) in links)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 6),
                        child: LinkText(text: label, onTap: () => _go(target)),
                      ),
                    const SizedBox(height: AppSpacing.xs),
                    Row(
                      children: [
                        langToggle,
                        const SizedBox(width: AppSpacing.sm),
                        themeToggle,
                      ],
                    ),
                    if (Content.showCv) ...[
                      const SizedBox(height: AppSpacing.sm),
                      AppButton(label: t.navResume, onTap: _resume),
                    ],
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}
