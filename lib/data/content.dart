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

abstract final class Content {
  static const siteName = 'Sena Çelik';
  static const role = 'Flutter Developer';

  // Navigation
  static const navAbout = 'About';
  static const navJourney = 'Journey';
  static const navWork = 'Work';
  static const navWriting = 'Writing';
  static const navContact = 'Contact';
  static const navResume = 'Resume';
  static const menuOpen = 'Menu';
  static const menuClose = 'Close';

  // Section numbers
  static const aboutNumber = '§1';
  static const journeyNumber = '§2';
  static const whatIDoNumber = '§3';
  static const workNumber = '§4';
  static const writingNumber = '§5';
  static const contactNumber = '§6';

  // Section titles
  static const heroTitle = 'Hero';
  static const aboutTitle = 'About';
  static const journeyTitle = 'Journey';
  static const whatIDoTitle = 'What I do';
  static const workTitle = 'Work';
  static const writingTitle = 'Writing and community';
  static const contactTitle = 'Contact';

  // Hero
  static const heroEyebrow = 'Sena Çelik · Flutter Developer';
  static const heroHeadline =
      'I build Flutter apps that patients, kiosks and healthcare staff use every day.';
  static const heroSubtext =
      'Mathematician by training, four years into Flutter. These days I write rules for AI before I let it write code.';
  static const downloadCv = 'Download CV';
  static const getInTouch = 'Get in touch';
  static const photoAlt = '[fotoğrafın açıklama metni]';
  static const photoNote = '[kısa notun, örn. hi, that’s me]';
  static const cvPath = 'assets/assets/cv/Sena_Celik_CV.pdf';
  static const photoPath = 'assets/images/photo.jpg';
  static const photoArrow = '↑';

  static const stats = [
    Stat('4 years', 'building with Flutter'),
    Stat('3 healthcare apps', 'in production'),
    Stat('BSc Mathematics', 'MSc Software Engineering (in progress)'),
  ];

  // About
  static const aboutParagraphs = [
    'I didn’t like math until one teacher changed that. I went on to study it at Hacettepe University and fell for problem solving. At university I found software, which is problem solving you can ship.',
    'Since then I’ve spent four years building mobile apps with Flutter, mentored women starting out in tech at UpSchool, and kept learning: a master’s in Software Engineering at Hacettepe University and a degree in Business at Anadolu University.',
    'I like work that is clear before it is clever: written rules, small steps, code that the next person can read.',
  ];

  // Journey (newest first)
  static const journey = [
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
      '[yıl]',
      'Career-path mentor, UpSchool',
      'Mentoring women moving into tech.',
    ),
    JourneyEntry(
      '[yıl]',
      'Android and Flutter bootcamps',
      'UpSchool Android bootcamp and a Flutter bootcamp.',
    ),
    JourneyEntry(
      '2015–2020',
      'BSc Mathematics, Hacettepe University',
      'Where problem solving started.',
    ),
  ];

  // What I do
  static const skills = [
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
  ];

  // Work
  static const work = [
    WorkItem(
      year: '[yıl]',
      kind: 'Work',
      title: 'API migration, rules first',
      description: 'Moved three healthcare apps (patient, kiosk and staff) from an old API to a new one in 15 days, [kesin sayı] endpoints, by writing architecture rules and contracts before letting AI write code.',
      tech: 'Flutter, Cursor, Codex, Claude',
      linkLabel: 'Read the article',
      linkUrl: '[Medium bağlantısı]',
    ),
    WorkItem(
      year: '2026',
      kind: 'Master’s team project',
      title: 'RoadScan',
      description:
          'Road damage detection from images. [Senin katkın, tek cümle].',
      tech: 'Python, YOLOv8s',
      linkLabel: 'GitHub',
      linkUrl: '[GitHub bağlantısı]',
    ),
    WorkItem(
      year: '[yıl]',
      kind: 'UpSchool capstone',
      title: 'Course marketplace app',
      description: 'An app for selling online courses.',
      tech: 'Kotlin, MVVM, Room, Retrofit, Navigation',
      linkLabel: 'GitHub',
      linkUrl: '[GitHub bağlantısı]',
    ),
    WorkItem(
      year: '[yıl]',
      kind: 'Personal',
      title: 'Movie app',
      description: 'Browse and search films from TMDB.',
      tech: 'Flutter, TMDB API',
      linkLabel: 'GitHub',
      linkUrl: '[GitHub bağlantısı]',
    ),
    WorkItem(
      year: '[yıl]',
      kind: 'Flutter bootcamp',
      title: 'Why Not 143',
      description: '[Tek satır açıklama].',
      tech: 'Flutter',
      linkLabel: 'GitHub',
      linkUrl: '[GitHub bağlantısı]',
    ),
  ];

  // Writing and community
  static const writingHeading = 'Writing';
  static const writing = [
    WritingItem(
      title: 'Yapay Zekâya Kod Değil, Kural Yazdım',
      meta: 'Turkish, Medium',
      description:
          'How I used written rules to migrate three apps with AI tools.',
      linkLabel: 'Read',
      linkUrl: '[Medium bağlantısı]',
    ),
    WritingItem(
      title: 'Flutter Flavor ile White-Label Deneyimim: Tek Kod Tabanından Çoklu Marka Yönetimi',
      meta: 'Turkish',
      description:
          'Managing several brands from one Flutter codebase with flavors.',
      linkLabel: 'Read',
      linkUrl: '[yazının bağlantısı]',
    ),
  ];
  static const writingNext = '[Sonraki yazılar buraya eklenir]';

  static const communityHeading = 'Community';
  static const community = [
    'Career-path mentor at UpSchool, for women entering tech.',
    '2026: YGA Summit, DevFest İstanbul.',
  ];

  // Contact
  static const contactHeadline =
      'Hiring for a Flutter role? I’d like to hear about it.';
  static const email = '[e-posta adresin]';
  static const contactLinks = [
    ContactLink('LinkedIn', 'https://www.linkedin.com/in/senaecelik'),
    ContactLink('GitHub', '[GitHub bağlantısı]'),
    ContactLink('Medium', '[Medium bağlantısı]'),
  ];
  static const footer = '© 2027 Sena Çelik · Built with Flutter';
}
