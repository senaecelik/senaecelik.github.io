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
      title: '${Content.siteName} · Flutter Developer',
      color: AppColors.navy,
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(settings, builder) =>
          PageRouteBuilder<T>(settings: settings, pageBuilder: (c, _, _) => builder(c)),
      home: const SelectionArea(
        child: ColoredBox(
          color: AppColors.white,
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                NavBar(),
                HeroSection(),
                AboutSection(),
                JourneySection(),
                WhatIDoSection(),
                WorkSection(),
                WritingSection(),
                ContactSection(),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
