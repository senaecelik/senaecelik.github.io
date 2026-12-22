import 'package:flutter/widgets.dart';

import '../theme/spacing.dart';

enum ScreenSize { phone, tablet, desktop }

ScreenSize screenSizeOf(BuildContext context) {
  final width = MediaQuery.sizeOf(context).width;
  if (width < AppSpacing.phoneBreakpoint) return ScreenSize.phone;
  if (width < AppSpacing.desktopBreakpoint) return ScreenSize.tablet;
  return ScreenSize.desktop;
}

bool isPhone(BuildContext context) => screenSizeOf(context) == ScreenSize.phone;

bool isDesktop(BuildContext context) =>
    screenSizeOf(context) == ScreenSize.desktop;

class ContentWidth extends StatelessWidget {
  const ContentWidth({super.key, required this.child, this.vertical = 0});

  final Widget child;
  final double vertical;

  @override
  Widget build(BuildContext context) {
    final side = isPhone(context)
        ? AppSpacing.pagePaddingPhone
        : AppSpacing.pagePadding;
    return Align(
      alignment: Alignment.topCenter,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: AppSpacing.maxContentWidth),
        child: SizedBox(
          width: double.infinity,
          child: Padding(
            padding: EdgeInsets.symmetric(horizontal: side, vertical: vertical),
            child: child,
          ),
        ),
      ),
    );
  }
}
