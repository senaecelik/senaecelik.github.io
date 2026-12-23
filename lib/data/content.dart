class JourneyEntry {
  const JourneyEntry(this.year, this.title, this.line);
  final String year;
  final String title;
  final String line;
}

class Skill {
  const Skill(this.title, this.text);
  final String title;
  final String text;
}

class WorkItem {
  const WorkItem({
    required this.year,
    required this.kind,
    required this.title,
    required this.description,
    required this.tech,
    required this.linkLabel,
    required this.linkUrl,
  });
  final String year;
  final String kind;
  final String title;
  final String description;
  final String tech;
  final String linkLabel;
  final String linkUrl;
}

class WritingItem {
  const WritingItem({
    required this.title,
    required this.meta,
    required this.description,
    required this.linkLabel,
    required this.linkUrl,
  });
  final String title;
  final String meta;
  final String description;
  final String linkLabel;
  final String linkUrl;
}

class CommunityItem {
  const CommunityItem(this.text, this.linkLabel, this.linkUrl);
  final String text;
  final String linkLabel;
  final String linkUrl;
}

class ProjectGroup {
  const ProjectGroup(this.title, this.items);
  final String title;
  final List<WorkItem> items;
}

class ContactLink {
  const ContactLink(this.label, this.url);
  final String label;
  final String url;
}

abstract final class Links {
  static const linkedin = 'https://www.linkedin.com/in/senaecelik';
  static const github = 'https://github.com/senaecelik';
  static const medium = 'https://medium.com/@senaecelik';
  static const articleApi =
      'https://medium.com/@senaecelik/yapay-zek%C3%A2ya-kod-de%C4%9Fil-kural-yazd%C4%B1m-3-mobil-uygulamada-716-endpointlik-api-ge%C3%A7i%C5%9Fi-da01f9d5b28d';
  static const articleFlavor =
      'https://medium.com/@senaecelik/flutter-flavor-ile-white-label-deneyimim-tek-kod-taban%C4%B1ndan-%C3%A7oklu-marka-y%C3%B6netimi-7d1908211826';
  static const articleTests =
      'https://medium.com/@senaecelik/test-piramidi-ve-flutterda-test-yazmak-unit-test-widget-test-integration-test-c91e538beb58';
  static const articleFeedforward =
      'https://medium.com/@senaecelik/feedback-mi-feedforward-ile-gelece%C4%9Fi-ke%C5%9Ffet-36a57710db56';
  static const articleFolders =
      'https://medium.com/@senaecelik/flutter-projeleri-i%C3%A7in-klas%C3%B6r-yap%C4%B1s%C4%B1-bf60b92253a3';
  static const articleYga =
      'https://medium.com/@senaecelik/yga-zirvesi-2024-con-science-d0dc2d416f16';
  static const articleClean =
      'https://medium.com/@senaecelik/clean-architecture-flutter-3f87115578fe';
  static const articleState =
      'https://medium.com/@senaecelik/flutter-state-management-d9aabe15dcca';
  static const storyUpSchool =
      'https://medium.com/@senaecelik/up-school-ser%C3%BCveni-41f6388d285f';
  static const storyAcademy =
      'https://medium.com/oyun-ve-uygulama-akademisi/oyun-ve-uygulama-akademisi-ser%C3%BCveni-8a7637df1b2a';
  static const guideGit =
      'https://medium.com/oyun-ve-uygulama-akademisi/versiyon-kontrolleri-git-github-kullan%C4%B1m%C4%B1-98ea82271199';
}

abstract final class Content {
  static const siteName = 'Sena Çelik';
  static const cvPath = 'assets/assets/cv/Sena_Celik_CV.pdf';
  static const photoPath = 'assets/images/photo.jpg';
  static const photoArrow = '↑';
  static const email = 'senaecelik@gmail.com';

  static const aboutNumber = '§1';
  static const journeyNumber = '§2';
  static const whatIDoNumber = '§3';
  static const workNumber = '§4';
  static const writingNumber = '§5';
  static const contactNumber = '§6';

  static const contactLinks = [
    ContactLink('LinkedIn', Links.linkedin),
    ContactLink('GitHub', Links.github),
    ContactLink('Medium', Links.medium),
  ];
}

class Strings {
  const Strings({
    required this.pageTitle,
    required this.navAbout,
    required this.navJourney,
    required this.navWork,
    required this.navWriting,
    required this.navContact,
    required this.navResume,
    required this.menuOpen,
    required this.menuClose,
    required this.metaDescription,
    required this.switchToDark,
    required this.switchToLight,
    required this.aboutTitle,
    required this.journeyTitle,
    required this.whatIDoTitle,
    required this.workTitle,
    required this.writingTitle,
    required this.contactTitle,
    required this.heroEyebrow,
    required this.heroHeadline,
    required this.heroParagraphs,
    required this.downloadCv,
    required this.getInTouch,
    required this.photoAlt,
    required this.photoNote,
    required this.expertiseLabel,
    required this.expertise,
    required this.educationLabel,
    required this.education,
    required this.aboutParagraphs,
    required this.journey,
    required this.skills,
    required this.projects,
    required this.writingHeading,
    required this.writing,
    required this.writingNext,
    required this.communityHeading,
    required this.community,
    required this.contactHeadline,
    required this.footer,
  });

  final String pageTitle;
  final String navAbout;
  final String navJourney;
  final String navWork;
  final String navWriting;
  final String navContact;
  final String navResume;
  final String menuOpen;
  final String menuClose;
  final String metaDescription;
  final String switchToDark;
  final String switchToLight;
  final String aboutTitle;
  final String journeyTitle;
  final String whatIDoTitle;
  final String workTitle;
  final String writingTitle;
  final String contactTitle;
  final String heroEyebrow;
  final String heroHeadline;
  final List<String> heroParagraphs;
  final String downloadCv;
  final String getInTouch;
  final String photoAlt;
  final String photoNote;
  final String expertiseLabel;
  final String expertise;
  final String educationLabel;
  final List<String> education;
  final List<String> aboutParagraphs;
  final List<JourneyEntry> journey;
  final List<Skill> skills;
  final List<ProjectGroup> projects;
  final String writingHeading;
  final List<WritingItem> writing;
  final String writingNext;
  final String communityHeading;
  final List<CommunityItem> community;
  final String contactHeadline;
  final String footer;

  static const en = Strings(
    pageTitle: 'Sena Çelik · Flutter Developer | Mobile Software Engineer',
    navAbout: 'About',
    navJourney: 'Experience',
    navWork: 'Projects',
    navWriting: 'Writing',
    navContact: 'Contact',
    navResume: 'Resume',
    menuOpen: 'Menu',
    menuClose: 'Close',
    metaDescription: 'Flutter developer building reliable, maintainable and user-focused mobile apps for iOS and Android, including healthcare apps. Clean Architecture, MVVM and BLoC.',
    switchToDark: 'Dark',
    switchToLight: 'Light',
    aboutTitle: 'About',
    journeyTitle: 'Experience',
    whatIDoTitle: 'Technical skills',
    workTitle: 'Projects',
    writingTitle: 'Writing and community',
    contactTitle: 'Contact',
    heroEyebrow: 'Flutter Developer | Mobile Software Engineer',
    heroHeadline: 'Building reliable, maintainable, and user-focused mobile applications with Flutter.',
    heroParagraphs: [
      'In production apps I work on new features, API integration, performance improvements and architectural change.',
      'I build sustainable software on clean code, sound architectural decisions, testability and technical standards the whole team can understand.',
    ],
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    photoAlt: 'Portrait of Sena Çelik',
    photoNote: '',
    expertiseLabel: 'Expertise',
    expertise: 'Flutter · Dart · Clean Architecture · MVVM · BLoC · Cubit · REST API · White-label Development',
    educationLabel: 'Education',
    education: [
      'Hacettepe University — BSc Mathematics',
      'Hacettepe University — MSc Software Engineering (in progress)',
    ],
    aboutParagraphs: [
      'I’m a Flutter developer focused on building maintainable, scalable and production-ready mobile applications.',
      'I have hands-on experience developing mobile solutions, integrating RESTful APIs, improving existing applications and contributing to the evolution of mobile software architectures.',
      'I value clean code, maintainable architecture and practical engineering solutions. My approach goes beyond implementing features: I aim to understand business requirements, improve development workflows and deliver reliable applications.',
      'Currently, I work on mobile solutions in the healthcare domain, where reliability, usability and integration with complex backend systems are essential.',
    ],
    journey: [
      JourneyEntry(
        '2025–now',
        'Flutter Developer, Sosmart Teknoloji',
        'New features, bug fixing, performance work and refactors in production Flutter apps, built on Clean Architecture.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Developer, MİA Teknoloji',
        'Mobile apps for doctors, nurses, patients and operations teams, integrated with hospital information systems: appointments, video calls, barcode and inventory modules, and a move to Clean Architecture and MVVM.',
      ),
    ],
    skills: [
      Skill(
        'Mobile development.',
        'Flutter, Dart, Kotlin, Swift, Android SDK.',
      ),
      Skill(
        'Architecture and engineering.',
        'Clean Architecture, MVVM, DDD, SOLID, design patterns, maintainable code.',
      ),
      Skill('State management.', 'BLoC, Cubit, Provider, GetX.'),
      Skill(
        'Networking and data.',
        'REST API, Dio, SignalR, JSON serialization, Hive, SQLite, local storage and caching.',
      ),
      Skill(
        'Backend and services.',
        'Firebase (Firestore, Authentication, Cloud Messaging), push notifications.',
      ),
      Skill(
        'Development tools.',
        'Git, Azure DevOps, CI/CD, FVM, Figma, Sentry, App Store and Google Play publishing.',
      ),
      Skill(
        'Software quality.',
        'Unit testing, widget testing, debugging, code quality.',
      ),
      Skill(
        'AI-assisted development.',
        'Cursor, Codex and Claude, guided by written architecture rules and contracts.',
      ),
    ],
    projects: [
      ProjectGroup('Professional', [
        WorkItem(
          year: '',
          kind: '',
          title: 'API migration, rules first',
          description: 'Moved healthcare apps from an old API to a new one by writing architecture rules and contracts before letting AI write code.',
          tech: 'Flutter, Cursor, Codex, Claude',
          linkLabel: 'Read the article',
          linkUrl: Links.articleApi,
        ),
      ]),
      ProjectGroup('Personal', [
        WorkItem(
          year: '',
          kind: '',
          title: 'Movie app',
          description: 'Browse and search films from TMDB.',
          tech: 'Flutter, TMDB API',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
      ]),
      ProjectGroup('Academic', [
        WorkItem(
          year: '2026',
          kind: 'Master’s team project',
          title: 'RoadScan',
          description: 'Road damage detection from images.',
          tech: 'Python, YOLOv8s',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
        WorkItem(
          year: '2022',
          kind: 'UpSchool capstone',
          title: 'Course marketplace app',
          description: 'An app for selling online courses.',
          tech: 'Kotlin, MVVM, Room, Retrofit, Navigation',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
        WorkItem(
          year: '',
          kind: 'Flutter bootcamp',
          title: 'Why Not 143',
          description: '',
          tech: 'Flutter',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
      ]),
    ],
    writingHeading: 'Writing',
    writing: [
      WritingItem(
        title: 'Yapay Zekâya Kod Değil, Kural Yazdım: 3 Mobil Uygulamada 716 Endpoint’lik API Geçişi',
        meta: 'Turkish, Medium',
        description: 'How I used written rules to migrate apps with AI tools.',
        linkLabel: 'Read',
        linkUrl: Links.articleApi,
      ),
      WritingItem(
        title: 'Flutter Flavor ile White-Label Deneyimim: Tek Kod Tabanından Çoklu Marka Yönetimi',
        meta: 'Turkish, Medium',
        description:
            'Managing several brands from one Flutter codebase with flavors.',
        linkLabel: 'Read',
        linkUrl: Links.articleFlavor,
      ),
      WritingItem(
        title: 'Test Piramidi ve Flutter’da Test Yazmak: Unit Test, Widget Test, Integration Test',
        meta: 'Turkish, Medium',
        description: 'Unit, widget and integration tests in Flutter, and the test pyramid.',
        linkLabel: 'Read',
        linkUrl: Links.articleTests,
      ),
      WritingItem(
        title: 'Clean Architecture & Flutter',
        meta: 'Turkish, Medium',
        description: 'Clean Architecture in Flutter projects.',
        linkLabel: 'Read',
        linkUrl: Links.articleClean,
      ),
      WritingItem(
        title: 'Flutter Projeleri için Klasör Yapısı',
        meta: 'Turkish, Medium',
        description: 'Folder structure in Flutter projects.',
        linkLabel: 'Read',
        linkUrl: Links.articleFolders,
      ),
      WritingItem(
        title: 'Flutter State Management',
        meta: 'Turkish, Medium',
        description: 'State management in Flutter.',
        linkLabel: 'Read',
        linkUrl: Links.articleState,
      ),
      WritingItem(
        title: 'Feedback mi? Feedforward ile Geleceği Keşfet',
        meta: 'Turkish, Medium',
        description: 'Looking ahead with feedforward instead of feedback.',
        linkLabel: 'Read',
        linkUrl: Links.articleFeedforward,
      ),
    ],
    writingNext: '',
    communityHeading: 'Community',
    community: [
      CommunityItem(
        'Volunteer mentor at UpSchool, for women entering tech.',
        'My UpSchool story',
        Links.storyUpSchool,
      ),
      CommunityItem('YGA Summit 2024.', 'My notes', Links.articleYga),
      CommunityItem(
        'Google Game and App Academy graduate.',
        'My academy story',
        Links.storyAcademy,
      ),
      CommunityItem('A guide to Git and GitHub.', 'Read', Links.guideGit),
    ],
    contactHeadline: 'Hiring for a Flutter role? I’d like to hear about it.',
    footer: 'Sena Çelik · Built with Flutter',
  );

  static const tr = Strings(
    pageTitle: 'Sena Çelik · Flutter Geliştirici | Mobil Yazılım Mühendisi',
    navAbout: 'Biraz benden',
    navJourney: 'Deneyim',
    navWork: 'Projeler',
    navWriting: 'Yazılar',
    navContact: 'İletişim',
    navResume: 'Özgeçmiş',
    menuOpen: 'Menü',
    menuClose: 'Kapat',
    metaDescription: 'iOS ve Android için güvenilir, sürdürülebilir ve kullanıcı odaklı mobil uygulamalar geliştiren Flutter geliştirici ve mobil yazılım mühendisi. Clean Architecture, MVVM ve BLoC.',
    switchToDark: 'Koyu',
    switchToLight: 'Açık',
    aboutTitle: 'Biraz benden',
    journeyTitle: 'Deneyim',
    whatIDoTitle: 'Teknik yetkinlikler',
    workTitle: 'Projeler',
    writingTitle: 'Yazılar ve topluluk',
    contactTitle: 'İletişim',
    heroEyebrow: 'Flutter Developer | Mobile Software Engineer',
    heroHeadline: 'Flutter ile güvenilir, sürdürülebilir ve kullanıcı odaklı mobil uygulamalar geliştiriyorum.',
    heroParagraphs: [
      'Üretim ortamındaki uygulamalarda yeni özellik geliştirme, API entegrasyonu, performans iyileştirme ve mimari dönüşüm süreçlerinde çalışıyorum.',
      'Sürdürülebilir yazılım geliştirmeyi; temiz kod, doğru mimari kararlar, test edilebilirlik ve ekip içinde anlaşılabilir teknik standartlar üzerine kuruyorum.',
    ],
    downloadCv: 'CV indir',
    getInTouch: 'İletişime geç',
    photoAlt: 'Sena Çelik’in portre fotoğrafı',
    photoNote: '',
    expertiseLabel: 'Uzmanlık alanları',
    expertise: 'Flutter · Dart · Clean Architecture · MVVM · BLoC · Cubit · REST API · White-label Development',
    educationLabel: 'Eğitim',
    education: [
      'Hacettepe Üniversitesi — Matematik Lisans',
      'Hacettepe Üniversitesi — Yazılım Mühendisliği Yüksek Lisans (devam ediyor)',
    ],
    aboutParagraphs: [
      'Flutter ve Dart ekosisteminde, sürdürülebilir ve üretim ortamında kullanılabilecek mobil uygulamalar geliştirmeye odaklanan bir yazılım geliştiricisiyim.',
      'Mobil uygulama geliştirme, REST API entegrasyonları, mevcut uygulamaların iyileştirilmesi ve yazılım mimarisinin geliştirilmesi konularında deneyime sahibim.',
      'Kod kalitesini, temiz mimariyi ve uzun vadede sürdürülebilir yazılım çözümleri üretmeyi önemsiyorum. Geliştirme sürecine yalnızca özellik geliştirme açısından değil, iş gereksinimlerini anlama ve teknik problemleri çözme açısından da yaklaşıyorum.',
      'Sağlık teknolojileri alanında mobil uygulamalar üzerinde çalışıyorum. Bu alanda güvenilirlik, kullanılabilirlik ve karmaşık backend sistemleriyle entegrasyon önemli bir yer tutuyor.',
    ],
    journey: [
      JourneyEntry(
        '2025–günümüz',
        'Flutter Geliştirici, Sosmart Teknoloji',
        'Canlıdaki Flutter uygulamalarında yeni özellik, hata ayıklama, performans iyileştirme ve Clean Architecture’a uygun refactor çalışmaları.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Geliştirici, MİA Teknoloji',
        'Hastane bilgi sistemleriyle entegre; doktor, hemşire, hasta ve operasyon ekipleri için mobil uygulamalar: randevu, görüntülü görüşme, barkod ve envanter modülleri, Clean Architecture ve MVVM’e geçiş.',
      ),
    ],
    skills: [
      Skill('Mobil geliştirme.', 'Flutter, Dart, Kotlin, Swift, Android SDK.'),
      Skill(
        'Mimari ve mühendislik.',
        'Clean Architecture, MVVM, DDD, SOLID, tasarım kalıpları, sürdürülebilir kod.',
      ),
      Skill('State management.', 'BLoC, Cubit, Provider, GetX.'),
      Skill(
        'Ağ ve veri.',
        'REST API, Dio, SignalR, JSON serileştirme, Hive, SQLite, lokal veri saklama ve caching.',
      ),
      Skill(
        'Backend ve servisler.',
        'Firebase (Firestore, Authentication, Cloud Messaging), push bildirimleri.',
      ),
      Skill(
        'Geliştirme araçları.',
        'Git, Azure DevOps, CI/CD, FVM, Figma, Sentry, App Store ve Google Play yayını.',
      ),
      Skill(
        'Yazılım kalitesi.',
        'Unit test, widget test, hata ayıklama, kod kalitesi.',
      ),
      Skill(
        'Yapay zekâ destekli geliştirme.',
        'Cursor, Codex ve Claude; yazılı mimari kurallar ve sözleşmelerle yönlendiriyorum.',
      ),
    ],
    projects: [
      ProjectGroup('Profesyonel', [
        WorkItem(
          year: '',
          kind: '',
          title: 'API geçişi, önce kurallar',
          description: 'Sağlık uygulamalarını eski API’den yenisine taşıdım. Yapay zekâya kod yazdırmadan önce mimari kurallar ve sözleşmeler yazdım.',
          tech: 'Flutter, Cursor, Codex, Claude',
          linkLabel: 'Yazıyı oku',
          linkUrl: Links.articleApi,
        ),
      ]),
      ProjectGroup('Kişisel', [
        WorkItem(
          year: '',
          kind: '',
          title: 'Film uygulaması',
          description: 'TMDB üzerinden film listeleme ve arama.',
          tech: 'Flutter, TMDB API',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
      ]),
      ProjectGroup('Akademik', [
        WorkItem(
          year: '2026',
          kind: 'Yüksek lisans ekip projesi',
          title: 'RoadScan',
          description: 'Görüntülerden yol hasarı tespiti.',
          tech: 'Python, YOLOv8s',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
        WorkItem(
          year: '2022',
          kind: 'UpSchool bitirme projesi',
          title: 'Kurs pazaryeri uygulaması',
          description: 'Online kurs satan bir uygulama.',
          tech: 'Kotlin, MVVM, Room, Retrofit, Navigation',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
        WorkItem(
          year: '',
          kind: 'Flutter bootcamp',
          title: 'Why Not 143',
          description: '',
          tech: 'Flutter',
          linkLabel: 'GitHub',
          linkUrl: Links.github,
        ),
      ]),
    ],
    writingHeading: 'Yazılar',
    writing: [
      WritingItem(
        title: 'Yapay Zekâya Kod Değil, Kural Yazdım: 3 Mobil Uygulamada 716 Endpoint’lik API Geçişi',
        meta: 'Türkçe, Medium',
        description: 'Uygulamaları yapay zekâ araçlarıyla taşırken yazılı kuralları nasıl kullandığımı anlattım.',
        linkLabel: 'Oku',
        linkUrl: Links.articleApi,
      ),
      WritingItem(
        title: 'Flutter Flavor ile White-Label Deneyimim: Tek Kod Tabanından Çoklu Marka Yönetimi',
        meta: 'Türkçe, Medium',
        description: 'Flavor’larla birden çok markayı tek Flutter kod tabanından yönetmek.',
        linkLabel: 'Oku',
        linkUrl: Links.articleFlavor,
      ),
      WritingItem(
        title: 'Test Piramidi ve Flutter’da Test Yazmak: Unit Test, Widget Test, Integration Test',
        meta: 'Türkçe, Medium',
        description:
            'Flutter’da unit, widget ve integration testler ve test piramidi.',
        linkLabel: 'Oku',
        linkUrl: Links.articleTests,
      ),
      WritingItem(
        title: 'Clean Architecture & Flutter',
        meta: 'Türkçe, Medium',
        description: 'Flutter projelerinde Clean Architecture.',
        linkLabel: 'Oku',
        linkUrl: Links.articleClean,
      ),
      WritingItem(
        title: 'Flutter Projeleri için Klasör Yapısı',
        meta: 'Türkçe, Medium',
        description: 'Flutter projelerinde klasör yapısı.',
        linkLabel: 'Oku',
        linkUrl: Links.articleFolders,
      ),
      WritingItem(
        title: 'Flutter State Management',
        meta: 'Türkçe, Medium',
        description: 'Flutter’da state management.',
        linkLabel: 'Oku',
        linkUrl: Links.articleState,
      ),
      WritingItem(
        title: 'Feedback mi? Feedforward ile Geleceği Keşfet',
        meta: 'Türkçe, Medium',
        description: 'Feedback yerine feedforward ile geleceğe bakmak.',
        linkLabel: 'Oku',
        linkUrl: Links.articleFeedforward,
      ),
    ],
    writingNext: '',
    communityHeading: 'Topluluk',
    community: [
      CommunityItem(
        'UpSchool’da teknolojiye yeni başlayan kadınlara gönüllü mentorluk.',
        'UpSchool serüvenim',
        Links.storyUpSchool,
      ),
      CommunityItem('YGA Zirvesi 2024.', 'Notlarım', Links.articleYga),
      CommunityItem(
        'Google Oyun ve Uygulama Akademisi mezunu.',
        'Akademi serüvenim',
        Links.storyAcademy,
      ),
      CommunityItem(
        'Git ve GitHub kullanımı üzerine bir rehber.',
        'Oku',
        Links.guideGit,
      ),
    ],
    contactHeadline: 'Flutter geliştirici arıyorsanız, sizi dinlemek isterim.',
    footer: 'Sena Çelik · Flutter ile yapıldı',
  );
}
