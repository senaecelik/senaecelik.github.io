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

class Stat {
  const Stat(this.value, this.label);
  final String value;
  final String label;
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
    required this.otherLanguage,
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
    required this.heroSubtext,
    required this.downloadCv,
    required this.getInTouch,
    required this.photoAlt,
    required this.photoNote,
    required this.stats,
    required this.aboutParagraphs,
    required this.journey,
    required this.skills,
    required this.work,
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
  final String otherLanguage;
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
  final String heroSubtext;
  final String downloadCv;
  final String getInTouch;
  final String photoAlt;
  final String photoNote;
  final List<Stat> stats;
  final List<String> aboutParagraphs;
  final List<JourneyEntry> journey;
  final List<Skill> skills;
  final List<WorkItem> work;
  final String writingHeading;
  final List<WritingItem> writing;
  final String writingNext;
  final String communityHeading;
  final List<CommunityItem> community;
  final String contactHeadline;
  final String footer;

  static const en = Strings(
    pageTitle: 'Sena Çelik · Flutter Developer',
    navAbout: 'About',
    navJourney: 'Journey',
    navWork: 'Work',
    navWriting: 'Writing',
    navContact: 'Contact',
    navResume: 'Resume',
    menuOpen: 'Menu',
    menuClose: 'Close',
    otherLanguage: 'Türkçe',
    switchToDark: 'Dark',
    switchToLight: 'Light',
    aboutTitle: 'About',
    journeyTitle: 'Journey',
    whatIDoTitle: 'What I do',
    workTitle: 'Work',
    writingTitle: 'Writing and community',
    contactTitle: 'Contact',
    heroEyebrow: 'Sena Çelik · Flutter Developer',
    heroHeadline:
        'I build Flutter apps that doctors, nurses and patients use every day.',
    heroSubtext: 'Mathematician by training, building with Flutter since 2022. These days I write rules for AI before I let it write code.',
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    photoAlt: 'Portrait of Sena Çelik',
    photoNote: '',
    stats: [
      Stat('Since 2022', 'building with Flutter'),
      Stat('200,000+ downloads', 'healthcare apps I worked on'),
      Stat('BSc Mathematics', 'MSc Software Engineering (in progress)'),
    ],
    aboutParagraphs: [
      'I didn’t like math until one teacher changed that. I went on to study it at Hacettepe University and fell for problem solving. At university I found software, which is problem solving you can ship.',
      'Since 2022 I’ve been building mobile apps with Flutter. Along the way I volunteered as a mentor for women starting out in tech at UpSchool, and I kept learning: I’m doing a master’s in Software Engineering at Hacettepe University.',
      'I like work that is clear before it is clever: written rules, small steps, code that the next person can read.',
    ],
    journey: [
      JourneyEntry(
        '2026–now',
        'MSc Software Engineering, Hacettepe University',
        'Graduate School of Informatics.',
      ),
      JourneyEntry(
        '2025–now',
        'Flutter Developer, Sosmart Teknoloji',
        'New features, performance work and refactors in production Flutter apps.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Developer, MİA Teknoloji',
        'Mobile apps for doctors, nurses and patients: appointments, video calls, and a move to Clean Architecture and MVVM.',
      ),
      JourneyEntry(
        '2023',
        'Volunteer mentor, UpSchool',
        'Helped women joining a tech program with onboarding, motivation and career guidance.',
      ),
      JourneyEntry(
        '2023',
        'Teaching assistant, Academy Club',
        'Supported teams with Agile/Scrum, sprint planning and project coordination.',
      ),
      JourneyEntry(
        '2022',
        'Google Game and App Academy, UpSchool Android program',
        'Flutter with the Google Game and App Academy, Android with Kotlin at UpSchool.',
      ),
      JourneyEntry(
        '2015–2020',
        'BSc Mathematics, Hacettepe University',
        'Where problem solving started.',
      ),
    ],
    skills: [
      Skill(
        'Mobile apps with Flutter.',
        'Production apps in Flutter and Dart for iOS and Android, through App Store and Google Play releases.',
      ),
      Skill(
        'Architecture.',
        'Clean Architecture, MVVM and DDD for modular, testable code, with state managed in BLoC and Cubit.',
      ),
      Skill(
        'White-label apps.',
        'One codebase, several brands, built with Flutter flavors.',
      ),
      Skill(
        'APIs and real-time.',
        'RESTful APIs, real-time communication, and moving legacy projects to modern architecture.',
      ),
      Skill(
        'AI-assisted development.',
        'Cursor, Codex and Claude, guided by written architecture rules and contracts, so the output stays reviewable.',
      ),
      Skill(
        'Computer vision basics.',
        'YOLO-based object detection in Python, from my master’s coursework.',
      ),
    ],
    work: [
      WorkItem(
        year: '',
        kind: 'Work',
        title: 'API migration, rules first',
        description: 'Moved healthcare apps from an old API to a new one by writing architecture rules and contracts before letting AI write code.',
        tech: 'Flutter, Cursor, Codex, Claude',
        linkLabel: 'Read the article',
        linkUrl: Links.articleApi,
      ),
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
        kind: 'Personal',
        title: 'Movie app',
        description: 'Browse and search films from TMDB.',
        tech: 'Flutter, TMDB API',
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
        description: '',
        linkLabel: 'Read',
        linkUrl: Links.articleTests,
      ),
      WritingItem(
        title: 'Clean Architecture & Flutter',
        meta: 'Turkish, Medium',
        description: '',
        linkLabel: 'Read',
        linkUrl: Links.articleClean,
      ),
      WritingItem(
        title: 'Flutter Projeleri için Klasör Yapısı',
        meta: 'Turkish, Medium',
        description: '',
        linkLabel: 'Read',
        linkUrl: Links.articleFolders,
      ),
      WritingItem(
        title: 'Flutter State Management',
        meta: 'Turkish, Medium',
        description: '',
        linkLabel: 'Read',
        linkUrl: Links.articleState,
      ),
      WritingItem(
        title: 'Feedback mi? Feedforward ile Geleceği Keşfet',
        meta: 'Turkish, Medium',
        description: '',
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
    pageTitle: 'Sena Çelik · Flutter Geliştirici',
    navAbout: 'Biraz benden',
    navJourney: 'Yolculuk',
    navWork: 'İşler',
    navWriting: 'Yazılar',
    navContact: 'İletişim',
    navResume: 'Özgeçmiş',
    menuOpen: 'Menü',
    menuClose: 'Kapat',
    otherLanguage: 'English',
    switchToDark: 'Koyu',
    switchToLight: 'Açık',
    aboutTitle: 'Biraz benden',
    journeyTitle: 'Yolculuk',
    whatIDoTitle: 'Neler yapıyorum',
    workTitle: 'İşler',
    writingTitle: 'Yazılar ve topluluk',
    contactTitle: 'İletişim',
    heroEyebrow: 'Sena Çelik · Flutter Geliştirici',
    heroHeadline: 'Doktorların, hemşirelerin ve hastaların her gün kullandığı Flutter uygulamaları geliştiriyorum.',
    heroSubtext: 'Matematik okudum, 2022’den beri Flutter ile uygulama geliştiriyorum. Bugünlerde yapay zekâya kod yazdırmadan önce ona kurallar yazıyorum.',
    downloadCv: 'CV indir',
    getInTouch: 'İletişime geç',
    photoAlt: 'Sena Çelik’in portre fotoğrafı',
    photoNote: '',
    stats: [
      Stat('2022’den beri', 'Flutter ile geliştirme'),
      Stat(
        '200.000+ indirme',
        'geliştirmesinde yer aldığım sağlık uygulamaları',
      ),
      Stat(
        'Matematik lisansı',
        'Yazılım Mühendisliği yüksek lisansı (devam ediyor)',
      ),
    ],
    aboutParagraphs: [
      'Matematiği, bir öğretmen sevdirene kadar sevmezdim. Sonra Hacettepe Üniversitesi’nde matematik okudum ve problem çözmeye âşık oldum. Üniversitede yazılımı keşfettim: yazılım, çözümünü yayına alabildiğin problem çözmedir.',
      '2022’den beri Flutter ile mobil uygulama geliştiriyorum. Bu sürede UpSchool’da teknolojiye yeni başlayan kadınlara gönüllü mentorluk yaptım, öğrenmeye de ara vermedim: Hacettepe Üniversitesi’nde Yazılım Mühendisliği yüksek lisansı yapıyorum.',
      'Zekice olmadan önce anlaşılır olan işi severim: yazılı kurallar, küçük adımlar, bir sonraki kişinin rahatça okuyabileceği kod.',
    ],
    journey: [
      JourneyEntry(
        '2026–günümüz',
        'Yazılım Mühendisliği yüksek lisansı, Hacettepe Üniversitesi',
        'Bilişim Enstitüsü.',
      ),
      JourneyEntry(
        '2025–günümüz',
        'Flutter Geliştirici, Sosmart Teknoloji',
        'Canlıdaki Flutter uygulamalarında yeni özellik, performans iyileştirme ve refactor çalışmaları.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Geliştirici, MİA Teknoloji',
        'Doktor, hemşire ve hastalar için mobil uygulamalar: randevu, görüntülü görüşme ve Clean Architecture ile MVVM’e geçiş.',
      ),
      JourneyEntry(
        '2023',
        'Gönüllü mentor, UpSchool',
        'Teknolojiye yeni başlayan kadınlara uyum, motivasyon ve kariyer konusunda destek.',
      ),
      JourneyEntry(
        '2023',
        'Eğitim asistanı, Academy Club',
        'Ekiplere Agile/Scrum, sprint planlama ve proje koordinasyonunda destek.',
      ),
      JourneyEntry(
        '2022',
        'Google Oyun ve Uygulama Akademisi, UpSchool Android programı',
        'Flutter eğitimi Google Oyun ve Uygulama Akademisi’nde, Kotlin ile Android UpSchool’da.',
      ),
      JourneyEntry(
        '2015–2020',
        'Matematik lisansı, Hacettepe Üniversitesi',
        'Problem çözmenin başladığı yer.',
      ),
    ],
    skills: [
      Skill(
        'Flutter ile mobil uygulama.',
        'Flutter ve Dart ile iOS ve Android için yazdığım uygulamalar App Store ve Google Play’de yayında.',
      ),
      Skill(
        'Mimari.',
        'Modüler ve test edilebilir kod için Clean Architecture, MVVM ve DDD kullanıyorum; durum yönetimini BLoC ve Cubit ile yapıyorum.',
      ),
      Skill(
        'White-label uygulamalar.',
        'Flutter flavor’larıyla tek kod tabanından birden çok marka yayınlıyorum.',
      ),
      Skill(
        'API ve gerçek zamanlı iletişim.',
        'RESTful API, gerçek zamanlı iletişim ve eski projeleri modern mimariye taşıma.',
      ),
      Skill(
        'Yapay zekâ destekli geliştirme.',
        'Cursor, Codex ve Claude’u yazılı mimari kurallar ve sözleşmelerle yönlendiriyorum; böylece çıktı gözden geçirilebilir kalıyor.',
      ),
      Skill(
        'Bilgisayarlı görü temelleri.',
        'Yüksek lisans derslerimde Python ile YOLO tabanlı nesne tespiti yaptım.',
      ),
    ],
    work: [
      WorkItem(
        year: '',
        kind: 'İş',
        title: 'API geçişi, önce kurallar',
        description: 'Sağlık uygulamalarını eski API’den yenisine taşıdım. Yapay zekâya kod yazdırmadan önce mimari kurallar ve sözleşmeler yazdım.',
        tech: 'Flutter, Cursor, Codex, Claude',
        linkLabel: 'Yazıyı oku',
        linkUrl: Links.articleApi,
      ),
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
        kind: 'Kişisel',
        title: 'Film uygulaması',
        description: 'TMDB üzerinden film listeleme ve arama.',
        tech: 'Flutter, TMDB API',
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
        description: '',
        linkLabel: 'Oku',
        linkUrl: Links.articleTests,
      ),
      WritingItem(
        title: 'Clean Architecture & Flutter',
        meta: 'Türkçe, Medium',
        description: '',
        linkLabel: 'Oku',
        linkUrl: Links.articleClean,
      ),
      WritingItem(
        title: 'Flutter Projeleri için Klasör Yapısı',
        meta: 'Türkçe, Medium',
        description: '',
        linkLabel: 'Oku',
        linkUrl: Links.articleFolders,
      ),
      WritingItem(
        title: 'Flutter State Management',
        meta: 'Türkçe, Medium',
        description: '',
        linkLabel: 'Oku',
        linkUrl: Links.articleState,
      ),
      WritingItem(
        title: 'Feedback mi? Feedforward ile Geleceği Keşfet',
        meta: 'Türkçe, Medium',
        description: '',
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
