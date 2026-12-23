import 'package:flutter/widgets.dart';
// ignore: deprecated_member_use
import 'package:flutter/material.dart' show SelectionArea;

import 'sections/about_section.dart';
import 'sections/contact_section.dart';
import 'sections/hero_section.dart';
import 'sections/journey_section.dart';
import 'sections/nav_bar.dart';
import 'sections/what_i_do_section.dart';
import 'sections/work_section.dart';
import 'sections/writing_section.dart';
import 'theme/app_settings.dart';
import 'theme/colors.dart';

class PortfolioApp extends StatefulWidget {
  const PortfolioApp({super.key});

  @override
  State<PortfolioApp> createState() => _PortfolioAppState();
}

class _PortfolioAppState extends State<PortfolioApp> {
  final _settings = AppSettings();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _settings.reapplyDocument();
      Future<void>.delayed(
        const Duration(milliseconds: 500),
        _settings.reapplyDocument,
      );
    });
  }

  @override
  void dispose() {
    _settings.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AppScope(
      settings: _settings,
      child: WidgetsApp(
        onGenerateTitle: (context) => context.t.pageTitle,
        color: AppColors.navy,
        debugShowCheckedModeBanner: false,
        pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(
          settings: settings,
          pageBuilder: (c, _, _) => builder(c),
        ),
        home: const _Home(),
      ),
    );
  }
}

class _Home extends StatefulWidget {
  const _Home();

  @override
  State<_Home> createState() => _HomeState();
}

class _HomeState extends State<_Home> {
  final _keys = {for (final t in NavTarget.values) t: GlobalKey()};

  void _scrollTo(NavTarget target) {
    final ctx = _keys[target]!.currentContext;
    if (ctx == null) return;
    Scrollable.ensureVisible(ctx, duration: Duration.zero);
  }

  @override
  Widget build(BuildContext context) {
    final p = context.palette;
    return ColoredBox(
      color: p.bg,
      child: DefaultTextStyle(
        style: TextStyle(color: p.text),
        child: Column(
          children: [
            NavBar(onNavigate: _scrollTo),
            Expanded(
              child: SelectionArea(
                child: SingleChildScrollView(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      HeroSection(
                        key: _keys[NavTarget.hero],
                        onContact: () => _scrollTo(NavTarget.contact),
                      ),
                      AboutSection(key: _keys[NavTarget.about]),
                      JourneySection(key: _keys[NavTarget.journey]),
                      const WhatIDoSection(),
                      WorkSection(key: _keys[NavTarget.work]),
                      WritingSection(key: _keys[NavTarget.writing]),
                      ContactSection(key: _keys[NavTarget.contact]),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
