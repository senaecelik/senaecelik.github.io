import 'package:flutter/widgets.dart';
// ignore: deprecated_member_use
import 'package:flutter/material.dart' show SelectionArea;

import 'data/content.dart';
import 'sections/about_section.dart';
import 'sections/contact_section.dart';
import 'sections/hero_section.dart';
import 'sections/journey_section.dart';
import 'sections/nav_bar.dart';
import 'sections/what_i_do_section.dart';
import 'sections/work_section.dart';
import 'sections/writing_section.dart';
import 'theme/colors.dart';

class PortfolioApp extends StatelessWidget {
  const PortfolioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return WidgetsApp(
      title: '${Content.siteName} · ${Content.role}',
      color: AppColors.navy,
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(
        settings: settings,
        pageBuilder: (c, _, _) => builder(c),
      ),
      home: const _Home(),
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
    return ColoredBox(
      color: AppColors.white,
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
    );
  }
}
