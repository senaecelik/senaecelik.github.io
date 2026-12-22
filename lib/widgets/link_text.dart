import 'package:flutter/widgets.dart';
import 'package:url_launcher/url_launcher.dart';

import '../theme/app_settings.dart';
import '../theme/colors.dart';
import '../theme/typography.dart';

Future<void> openUrl(String url, {bool sameTab = false}) async {
  if (url.startsWith('[')) return;
  final uri = Uri.base.resolve(url);
  await launchUrl(uri, webOnlyWindowName: sameTab ? '_self' : '_blank');
}

class _Pressable extends StatefulWidget {
  const _Pressable({
    required this.onTap,
    required this.builder,
    required this.focusColor,
  });

  final VoidCallback onTap;
  final Widget Function(bool hovered, bool focused) builder;
  final Color focusColor;

  @override
  State<_Pressable> createState() => _PressableState();
}

class _PressableState extends State<_Pressable> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      child: FocusableActionDetector(
        mouseCursor: SystemMouseCursors.click,
        onShowHoverHighlight: (v) => setState(() => _hovered = v),
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {
          ActivateIntent: CallbackAction<ActivateIntent>(
            onInvoke: (_) {
              widget.onTap();
              return null;
            },
          ),
        },
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.onTap,
          child: DecoratedBox(
            decoration: BoxDecoration(
              border: Border.all(
                color: _focused ? widget.focusColor : const Color(0x00000000),
                width: 2,
              ),
            ),
            child: widget.builder(_hovered, _focused),
          ),
        ),
      ),
    );
  }
}

class LinkText extends StatelessWidget {
  const LinkText({
    super.key,
    required this.text,
    required this.onTap,
    this.onDark = false,
    this.style,
  });

  final String text;
  final VoidCallback onTap;
  final bool onDark;
  final TextStyle? style;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final color = onDark ? AppColors.white : p.text;
    return _Pressable(
      onTap: onTap,
      focusColor: onDark ? AppColors.accent : p.text,
      builder: (hovered, _) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
        child: Text(
          text,
          style: (style ?? AppText.body(color: color)).copyWith(
            decoration: hovered
                ? TextDecoration.underline
                : TextDecoration.none,
            decorationColor: onDark ? AppColors.accent : p.text,
          ),
        ),
      ),
    );
  }
}

class AppButton extends StatelessWidget {
  const AppButton({
    super.key,
    required this.label,
    required this.onTap,
    this.filled = false,
    this.onDark = false,
  });

  final String label;
  final VoidCallback onTap;
  final bool filled;
  final bool onDark;

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    final fg = filled ? AppColors.navy : (onDark ? AppColors.white : p.text);
    final border = onDark ? AppColors.white : p.text;
    return _Pressable(
      onTap: onTap,
      focusColor: onDark ? AppColors.white : p.text,
      builder: (hovered, _) => Container(
        margin: const EdgeInsets.all(2),
        padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
        decoration: BoxDecoration(
          color: filled
              ? (hovered ? AppColors.white : AppColors.accent)
              : const Color(0x00000000),
          border: Border.all(
            color: filled
                ? (hovered ? AppColors.white : AppColors.accent)
                : (hovered && onDark ? AppColors.accent : border),
          ),
          borderRadius: BorderRadius.circular(4),
        ),
        child: Text(label, style: AppText.body(color: fg, bold: true)),
      ),
    );
  }
}
