// Side IDE: shows the (illustrative) Flutter source of whichever screen is open on the phone.
const q = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\$/g, '\\$');
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

const FILES = {
  lock: 'lock_screen', home: 'home_screen', profile: 'profile_screen', projects: 'github_screen', writing: 'medium_screen',
  contact: 'contact_screen', games: 'games_screen', game: 'bug_run_game', match: 'memory_game', settings: 'settings_screen',
};

function build(id, D) {
  const n = D.names;
  const repos = (D.repos || []).slice(0, 5).map((r) => `      Repo('${q(cut(r.name, 32))}'),`).join('\n') || "      Repo('…'),";
  const posts = (D.posts || []).slice(0, 4).map((p) => `      Post('${q(cut(p.title, 40))}'),`).join('\n') || "      Post('…'),";
  const T = {
    lock: `class LockScreen extends StatelessWidget {
  const LockScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onVerticalDragEnd: (_) => context.unlock(),
      onTap: context.unlock,
      child: const Column(children: [
        ClockWidget(),
        LatestPostCard(),
      ]),
    );
  }
}`,
    home: `class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(children: [
        const LatestPostCard(),
        const GameWidget(),
        GridView.count(crossAxisCount: 4, children: [
          AppIcon('${q(n.profile)}', route: '/profile'),
          AppIcon('${q(n.projects)}', route: '/github'),
          AppIcon('${q(n.writing)}', route: '/medium'),
          AppIcon('LinkedIn', url: linkedinUrl),
        ]),
      ]),
      bottomNavigationBar: Dock(apps: [
        '${q(n.contact)}', '${q(n.games)}', '${q(n.settings)}',
      ]),
    );
  }
}`,
    profile: `class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: ${D.tabs.length},
      child: Scaffold(
        appBar: AppBar(
          title: const Text('${q(D.name)}'),
          subtitle: const Text('${q(D.role)}'),
          bottom: const TabBar(tabs: [
${D.tabs.map((t) => `            Tab(text: '${q(t)}'),`).join('\n')}
          ]),
        ),
        body: const TabBarView(children: [
          ExperienceTab(),
          EducationTab(),
          SkillsTab(), // chips
        ]),
      ),
    );
  }
}`,
    projects: `class GithubScreen extends StatelessWidget {
  const GithubScreen({super.key});

  // fetched from the GitHub API at build time
  static const repos = [
${repos}
      // ... ${(D.repos || []).length} repos
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(children: [
      for (final r in repos)
        ListTile(title: Text(r.name), onTap: () => launchUrl(r.url)),
    ]);
  }
}`,
    writing: `class MediumScreen extends StatelessWidget {
  const MediumScreen({super.key});

  // parsed from the Medium RSS feed at build time
  static const posts = [
${posts}
      // ... ${(D.posts || []).length} posts
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(children: [
      for (final p in posts)
        PostCard(p, onTap: () => launchUrl(p.url)),
    ]);
  }
}`,
    contact: `class ContactScreen extends StatelessWidget {
  const ContactScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('${q(n.contact)}')),
      body: ListTile(
        title: const Text('${q(D.email)}'),
        trailing: const Icon(Icons.copy),
        onTap: () => Clipboard.setData(const ClipboardData(text: '${q(D.email)}')),
      ),
    );
  }
}`,
    games: `class GamesScreen extends StatelessWidget {
  const GamesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(children: [
      GameCard('${q(n.game)}', onPlay: () => push(const BugRunGame())),
      GameCard('${q(n.match)}', onPlay: () => push(const MemoryGame())),
    ]);
  }
}`,
    game: `class BugRunGame extends StatefulWidget {
  const BugRunGame({super.key});
  @override
  State<BugRunGame> createState() => _BugRunState();
}

class _BugRunState extends State<BugRunGame> {
  static const gravity = 0.6, jumpVelocity = -9.5;
  double y = 0, vy = 0;
  int score = 0, best = prefs.getInt('bugbest') ?? 0;

  void jump() { if (y == 0) vy = jumpVelocity; }

  void tick() {
    vy += gravity;
    y = math.min(0, y + vy);
    if (hitsBug()) gameOver();
  }
}`,
    match: `class MemoryGame extends StatefulWidget {
  const MemoryGame({super.key});
  @override
  State<MemoryGame> createState() => _MemoryState();
}

class _MemoryState extends State<MemoryGame> {
  static const pairs = [
${D.cards.map((x) => `    '${q(x)}',`).join('\n')}
  ];
  int moves = 0, matched = 0;

  void flip(int i) {
    // two cards match -> show a fact from the CV
  }
}`,
    settings: `class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(children: [
      SwitchListTile(title: const Text('Dark'), value: isDark, onChanged: setTheme),
      ListTile(title: const Text('Language'), trailing: LangPicker()),
    ]);
  }
}`,
  };
  const body = T[id] || T.home;
  return `// lib/screens/${FILES[id] || FILES.home}.dart\n\n` + body;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function hl(line) {
  return esc(line).replace(/(\/\/.*)|('(?:\\.|[^'\\])*')|(\b(?:class|extends|const|return|super|true|false|void|final|static|for|in|new)\b)|(@override)|(\b[A-Z]\w*\b)|(\b\d+(?:\.\d+)?\b)/g,
    (m, c, st, k, a, t, nm) => `<span class="${c ? 'c' : st ? 's' : k || a ? 'k' : t ? 't' : 'n'}">${m}</span>`);
}
const lines = (src) => src.split('\n').map((l, i) => `<span class="ln">${i + 1}</span>${hl(l)}`).join('\n');

const keyEl = (k) => document.querySelector(`.key[data-k="${CSS.escape(k)}"]`);
export function press(k) {
  const el = keyEl(k);
  if (!el) return;
  el.classList.add('dn');
  setTimeout(() => el.classList.remove('dn'), 110);
}
const LETTERS = 'qwertyuıopğüasdfghjklşizxcvbnmöç'.split('');
document.addEventListener('keydown', (e) => {
  let k = e.key;
  if (k.length === 1) k = k.toLocaleLowerCase('tr');
  if (k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') k = 'ArrowLeft';
  press(k);
});

export function createIde(D, reduce) {
  const code = document.getElementById('ide-code');
  const tabname = document.getElementById('ide-tabname');
  const path = document.getElementById('ide-path');
  if (!code) return { show() {}, pane() {} };
  let timer = 0;
  let cur = '';
  function render(src, name, full) {
    code.innerHTML = lines(src);
    tabname.textContent = name;
    path.textContent = full;
    document.querySelectorAll('.ide .tf').forEach((b) => b.classList.toggle('on', b.dataset.file === cur));
  }
  function show(id) {
    const key = id === 'readme' ? 'readme' : FILES[id] ? id : 'home';
    if (key === cur && !show.force) return;
    show.force = false;
    cur = key;
    clearInterval(timer);
    const name = key === 'readme' ? 'README.md' : `${FILES[key]}.dart`;
    const full = key === 'readme' ? 'README.md' : `lib/screens/${name}`;
    const src = key === 'readme' ? D.readme.map((l) => (l ? '// ' + l : '//')).join('\n') : build(key, D);
    if (reduce) { render(src, name, full); return; }
    let n = 0;
    timer = setInterval(() => {
      n += 14;
      press(LETTERS[Math.floor(Math.random() * LETTERS.length)]);
      if (n % 56 === 0) press(' ');
      render(src.slice(0, n), name, full);
      code.scrollTop = code.scrollHeight;
      if (n >= src.length) { clearInterval(timer); render(src, name, full); code.scrollTop = 0; }
    }, 16);
  }
  function pane(name) {
    document.querySelectorAll('.ide .bt button').forEach((b) => b.classList.toggle('on', b.dataset.pane === name));
    document.getElementById('pane-con').hidden = name !== 'con';
    document.getElementById('pane-det').hidden = name !== 'det';
  }
  document.querySelectorAll('.ide .bt button').forEach((b) => b.addEventListener('click', () => pane(b.dataset.pane)));
  return { show, pane, reload() { show.force = true; show(cur || 'home'); } };
}
