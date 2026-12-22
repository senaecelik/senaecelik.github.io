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
  static const flavorArticle = '[yazının bağlantısı]';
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

const _y = '[yıl]';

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
  final List<String> community;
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
    heroHeadline: 'I build Flutter apps that patients, kiosks and healthcare staff use every day.',
    heroSubtext: 'Mathematician by training, four years into Flutter. These days I write rules for AI before I let it write code.',
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    photoAlt: 'Portrait of Sena Çelik',
    photoNote: '[kısa notun, örn. hi, that’s me]',
    stats: [
      Stat('4 years', 'building with Flutter'),
      Stat('3 healthcare apps', 'in production'),
      Stat('BSc Mathematics', 'MSc Software Engineering (in progress)'),
    ],
    aboutParagraphs: [
      'I didn’t like math until one teacher changed that. I went on to study it at Hacettepe University and fell for problem solving. At university I found software, which is problem solving you can ship.',
      'Since then I’ve spent four years building mobile apps with Flutter, mentored women starting out in tech at UpSchool, and kept learning: a master’s in Software Engineering at Hacettepe University and a degree in Business at Anadolu University.',
      'I like work that is clear before it is clever: written rules, small steps, code that the next person can read.',
    ],
    journey: [
      JourneyEntry(
        '2026–now',
        'MSc Software Engineering, Hacettepe University',
        'Non-thesis program, focus on AI and mobile architecture.',
      ),
      JourneyEntry(
        '2025–now',
        'Flutter Developer, SoSmart Teknoloji',
        'Production mobile apps with Flutter and Dart.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Developer, MİA Teknoloji',
        'Development and architecture of three actively used mobile apps.',
      ),
      JourneyEntry(
        '[yıl]–now',
        'Business, Anadolu University',
        'Open education, alongside work.',
      ),
      JourneyEntry(
        '2023',
        'Teaching assistant, Academy Club',
        'Mentored Game and App Academy scholars during their bootcamp.',
      ),
      JourneyEntry(
        _y,
        'Career-path mentor, UpSchool',
        'Mentoring women moving into tech.',
      ),
      JourneyEntry(
        _y,
        'Android and Flutter bootcamps',
        'UpSchool Android bootcamp and a Flutter bootcamp.',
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
        'Production apps in Flutter and Dart, through App Store and Google Play releases.',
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
        year: _y,
        kind: 'Work',
        title: 'API migration, rules first',
        description: 'Moved three healthcare apps (patient, kiosk and staff) from an old API to a new one in 15 days, [kesin sayı] endpoints, by writing architecture rules and contracts before letting AI write code.',
        tech: 'Flutter, Cursor, Codex, Claude',
        linkLabel: 'Read the article',
        linkUrl: Links.medium,
      ),
      WorkItem(
        year: '2026',
        kind: 'Master’s team project',
        title: 'RoadScan',
        description:
            'Road damage detection from images. [Senin katkın, tek cümle].',
        tech: 'Python, YOLOv8s',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'UpSchool capstone',
        title: 'Course marketplace app',
        description: 'An app for selling online courses.',
        tech: 'Kotlin, MVVM, Room, Retrofit, Navigation',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'Personal',
        title: 'Movie app',
        description: 'Browse and search films from TMDB.',
        tech: 'Flutter, TMDB API',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'Flutter bootcamp',
        title: 'Why Not 143',
        description: '[Tek satır açıklama].',
        tech: 'Flutter',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
    ],
    writingHeading: 'Writing',
    writing: [
      WritingItem(
        title: 'Yapay Zekâya Kod Değil, Kural Yazdım',
        meta: 'Turkish, Medium',
        description:
            'How I used written rules to migrate three apps with AI tools.',
        linkLabel: 'Read',
        linkUrl: Links.medium,
      ),
      WritingItem(
        title: 'Flutter Flavor ile White-Label Deneyimim: Tek Kod Tabanından Çoklu Marka Yönetimi',
        meta: 'Turkish',
        description:
            'Managing several brands from one Flutter codebase with flavors.',
        linkLabel: 'Read',
        linkUrl: Links.flavorArticle,
      ),
    ],
    writingNext: '[Sonraki yazılar buraya eklenir]',
    communityHeading: 'Community',
    community: [
      'Career-path mentor at UpSchool, for women entering tech.',
      '2026: YGA Summit, DevFest İstanbul.',
    ],
    contactHeadline: 'Hiring for a Flutter role? I’d like to hear about it.',
    footer: '© 2027 Sena Çelik · Built with Flutter',
  );

  static const tr = Strings(
    pageTitle: 'Sena Çelik · Flutter Geliştirici',
    navAbout: 'Hakkımda',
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
    aboutTitle: 'Hakkımda',
    journeyTitle: 'Yolculuk',
    whatIDoTitle: 'Neler yapıyorum',
    workTitle: 'İşler',
    writingTitle: 'Yazılar ve topluluk',
    contactTitle: 'İletişim',
    heroEyebrow: 'Sena Çelik · Flutter Geliştirici',
    heroHeadline: 'Hastaların, kiosk kullanıcılarının ve sağlık çalışanlarının her gün kullandığı Flutter uygulamaları geliştiriyorum.',
    heroSubtext: 'Eğitimle matematikçiyim, dört yıldır Flutter yazıyorum. Bugünlerde yapay zekâya kod yazdırmadan önce ona kurallar yazıyorum.',
    downloadCv: 'CV indir',
    getInTouch: 'İletişime geç',
    photoAlt: 'Sena Çelik’in portre fotoğrafı',
    photoNote: '[kısa notun, örn. merhaba, bu benim]',
    stats: [
      Stat('4 yıl', 'Flutter ile geliştirme'),
      Stat('3 sağlık uygulaması', 'canlıda'),
      Stat(
        'Matematik lisansı',
        'Yazılım Mühendisliği yüksek lisansı (devam ediyor)',
      ),
    ],
    aboutParagraphs: [
      'Bir öğretmen sevdirene kadar matematiği sevmezdim. Sonra Hacettepe Üniversitesi’nde okudum ve problem çözmeye âşık oldum. Üniversitede yazılımı keşfettim; yazılım, yayına alabildiğin problem çözmedir.',
      'O günden beri dört yıldır Flutter ile mobil uygulamalar geliştiriyorum, UpSchool’da teknolojiye yeni başlayan kadınlara mentorluk yaptım ve öğrenmeye devam ettim: Hacettepe Üniversitesi’nde Yazılım Mühendisliği yüksek lisansı, Anadolu Üniversitesi’nde İşletme.',
      'Zekice olmadan önce net olan işleri severim: yazılı kurallar, küçük adımlar, bir sonraki kişinin okuyabileceği kod.',
    ],
    journey: [
      JourneyEntry(
        '2026–günümüz',
        'Yazılım Mühendisliği yüksek lisansı, Hacettepe Üniversitesi',
        'Tezsiz program, yapay zekâ ve mobil mimari odaklı.',
      ),
      JourneyEntry(
        '2025–günümüz',
        'Flutter Geliştirici, SoSmart Teknoloji',
        'Flutter ve Dart ile canlıda çalışan mobil uygulamalar.',
      ),
      JourneyEntry(
        '2022–2025',
        'Flutter Geliştirici, MİA Teknoloji',
        'Aktif kullanılan üç mobil uygulamanın geliştirilmesi ve mimarisi.',
      ),
      JourneyEntry(
        '[yıl]–günümüz',
        'İşletme, Anadolu Üniversitesi',
        'Açıköğretim, çalışırken.',
      ),
      JourneyEntry(
        '2023',
        'Eğitim asistanı, Academy Club',
        'Game and App Academy bursiyerlerine bootcamp boyunca mentorluk.',
      ),
      JourneyEntry(
        _y,
        'Kariyer yolu mentoru, UpSchool',
        'Teknolojiye geçen kadınlara mentorluk.',
      ),
      JourneyEntry(
        _y,
        'Android ve Flutter bootcamp’leri',
        'UpSchool Android bootcamp’i ve bir Flutter bootcamp’i.',
      ),
      JourneyEntry(
        '2015–2020',
        'Matematik lisansı, Hacettepe Üniversitesi',
        'Problem çözmenin başladığı yer.',
      ),
    ],
    skills: [
      Skill(
        'Flutter ile mobil uygulamalar.',
        'Flutter ve Dart ile App Store ve Google Play yayınlarına kadar canlı uygulamalar.',
      ),
      Skill(
        'Mimari.',
        'Modüler ve test edilebilir kod için Clean Architecture, MVVM ve DDD; durum yönetimi BLoC ve Cubit ile.',
      ),
      Skill(
        'White-label uygulamalar.',
        'Tek kod tabanı, birden çok marka; Flutter flavor’larıyla.',
      ),
      Skill(
        'API’ler ve gerçek zamanlı iletişim.',
        'RESTful API’ler, gerçek zamanlı iletişim ve eski projelerin modern mimariye taşınması.',
      ),
      Skill(
        'Yapay zekâ destekli geliştirme.',
        'Cursor, Codex ve Claude; yazılı mimari kurallar ve sözleşmelerle yönlendirilir, böylece çıktı gözden geçirilebilir kalır.',
      ),
      Skill(
        'Bilgisayarlı görü temelleri.',
        'Yüksek lisans derslerimden, Python ile YOLO tabanlı nesne tespiti.',
      ),
    ],
    work: [
      WorkItem(
        year: _y,
        kind: 'İş',
        title: 'API geçişi, önce kurallar',
        description: 'Üç sağlık uygulamasını (hasta, kiosk ve personel) eski API’den yenisine 15 günde taşıdım, [kesin sayı] endpoint; yapay zekâya kod yazdırmadan önce mimari kurallar ve sözleşmeler yazarak.',
        tech: 'Flutter, Cursor, Codex, Claude',
        linkLabel: 'Yazıyı oku',
        linkUrl: Links.medium,
      ),
      WorkItem(
        year: '2026',
        kind: 'Yüksek lisans ekip projesi',
        title: 'RoadScan',
        description:
            'Görüntülerden yol hasarı tespiti. [Senin katkın, tek cümle].',
        tech: 'Python, YOLOv8s',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'UpSchool bitirme projesi',
        title: 'Kurs pazaryeri uygulaması',
        description: 'Online kurs satışı için bir uygulama.',
        tech: 'Kotlin, MVVM, Room, Retrofit, Navigation',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'Kişisel',
        title: 'Film uygulaması',
        description: 'TMDB’den filmlere göz at ve ara.',
        tech: 'Flutter, TMDB API',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
      WorkItem(
        year: _y,
        kind: 'Flutter bootcamp',
        title: 'Why Not 143',
        description: '[Tek satır açıklama].',
        tech: 'Flutter',
        linkLabel: 'GitHub',
        linkUrl: Links.github,
      ),
    ],
    writingHeading: 'Yazılar',
    writing: [
      WritingItem(
        title: 'Yapay Zekâya Kod Değil, Kural Yazdım',
        meta: 'Türkçe, Medium',
        description: 'Üç uygulamayı yapay zekâ araçlarıyla taşırken yazılı kuralları nasıl kullandım.',
        linkLabel: 'Oku',
        linkUrl: Links.medium,
      ),
      WritingItem(
        title: 'Flutter Flavor ile White-Label Deneyimim: Tek Kod Tabanından Çoklu Marka Yönetimi',
        meta: 'Türkçe',
        description: 'Birden çok markayı tek Flutter kod tabanından flavor’larla yönetmek.',
        linkLabel: 'Oku',
        linkUrl: Links.flavorArticle,
      ),
    ],
    writingNext: '[Sonraki yazılar buraya eklenir]',
    communityHeading: 'Topluluk',
    community: [
      'UpSchool’da teknolojiye geçen kadınlar için kariyer yolu mentoru.',
      '2026: YGA Zirvesi, DevFest İstanbul.',
    ],
    contactHeadline: 'Flutter pozisyonu için mi arıyorsun? Duymak isterim.',
    footer: '© 2027 Sena Çelik · Flutter ile yapıldı',
  );
}
