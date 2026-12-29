// Browser window on the monitor: shows a readable page for whatever is open on the phone.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

export function createBrowser(S, D, reduce) {
  const body = document.getElementById('bw-body');
  const urlEl = document.getElementById('bw-url');
  const T = S.bw;
  const fdate = (iso, o) => (iso ? new Intl.DateTimeFormat(D.locale, o).format(new Date(iso)) : '');
  const link = (l) => `<a class="bl" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`;
  const links = `<div class="bls">${S.links.map(link).join('')}</div>`;
  let cur = '', selRepo = null, selPost = null, timer = 0;

  const intro = () => `<h2 class="bh1">${esc(S.name)}</h2><p class="br">${esc(S.role)}</p><p class="bl0">${esc(S.lead)}</p>${S.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${links}`;
  const profile = () => `<h2 class="bh1">${esc(S.name)}</h2><p class="br">${esc(S.role)}</p>
    <h2>${esc(S.tabs[0])}</h2>${S.exp.map((e) => `<div class="bit"><b>${esc(e.title)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join('')}
    <h2>${esc(S.tabs[1])}</h2>${S.edu.map((e) => `<div class="bit"><b>${esc(e[0])}</b><p>${esc(e[1] || '')}</p></div>`).join('')}
    <h2>${esc(S.tabs[2])}</h2>${S.skills.map((k) => `<div class="bit"><b>${esc(k.title)}</b><p>${esc(k.text)}</p></div>`).join('')}${S.men && S.men.length ? `<h2>${esc(S.menTitle)}</h2>` + S.men.map((e) => `<div class="bit"><b>${esc(e.title)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join('') : ''}${S.certs && S.certs.length ? `<h2>${esc(S.certTitle)}</h2>` + S.certs.map((e) => `<div class="bit"><b>${esc(e.title)}</b><p>${esc(e.sub)}</p></div>`).join('') : ''}`;
  const repoDetail = (r) => `<div class="bsel"><h2>${esc(r.name)}</h2><p>${esc(r.desc || '')}</p><dl class="bkv"><dt>${esc(D.gh.lang)}</dt><dd>${esc(r.lang || '—')}</dd><dt>${esc(D.gh.stars)}</dt><dd>${r.stars}</dd><dt>${esc(D.gh.updated)}</dt><dd>${esc(fdate(r.pushed, { day: 'numeric', month: 'long', year: 'numeric' }))}</dd></dl><a class="bl" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(T.openRepo)}</a></div>`;
  const projects = () => {
    const repos = D.repos || [];
    const r = repos.find((x) => x.name === selRepo);
    const by = {};
    repos.forEach((x) => { const k = x.lang || '—'; by[k] = (by[k] || 0) + 1; });
    const list = Object.entries(by).sort((a, b) => b[1] - a[1]);
    const mx = list.length ? list[0][1] : 1;
    return `<h2 class="bh1">GitHub</h2><p class="br">${esc(D.gh.count.replace('{n}', repos.length))}</p>` + (r ? repoDetail(r) : `<p class="bl0">${esc(T.pickGh)}</p>`) +
      `<h2>${esc(D.gh.langs)}</h2>${list.map(([k, n]) => `<div class="bbar"><span>${esc(k)}</span><u style="--w:${(n / mx) * 100}%"></u><em>${n}</em></div>`).join('')}
      <h2>${esc(T.repos)}</h2><div class="blist">${repos.map((x) => `<button type="button" data-r="${esc(x.name)}"${x.name === selRepo ? ' class="on"' : ''}>${esc(x.name)}</button>`).join('')}</div>`;
  };
  const writing = () => {
    const posts = D.posts || [];
    const p = posts.find((x) => x.id === selPost) || null;
    const art = p ? `<article class="bsel"><h2>${esc(p.title)}</h2><p class="bmeta">${esc(fdate(p.date, { day: 'numeric', month: 'long', year: 'numeric' }))} · ${p.min} ${esc(D.md.min)}${p.cats && p.cats.length ? ' · ' + p.cats.slice(0, 4).map(esc).join(', ') : ''}</p><p>${esc(p.text || '')}…</p><a class="bl" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(T.readOn)}</a></article>` : `<p class="bl0">${esc(T.pickMd)}</p>`;
    return `<h2 class="bh1">Medium</h2><p class="br">${esc(D.md.count.replace('{n}', posts.length))}</p>${art}<h2>${esc(T.posts)}</h2><div class="blist bcol">${posts.map((x) => `<button type="button" data-p="${esc(x.id)}"${x.id === selPost ? ' class="on"' : ''}>${esc(x.title)}</button>`).join('')}</div>`;
  };
  const contact = () => `<h2 class="bh1">${esc(S.name)}</h2><p class="br">${esc(S.role)}</p><dl class="bkv"><dt>${esc(T.email)}</dt><dd><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></dd></dl>${links}`;

  const all = () => `<h2 class="bh1">${esc(S.name)}</h2><p class="br">${esc(S.role)}</p><p class="bl0">${esc(S.lead)}</p>${S.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${links}
    <h2>${esc(S.tabs[0])}</h2>${S.exp.map((e) => `<div class="bit"><b>${esc(e.title)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join('')}
    <h2>${esc(S.tabs[1])}</h2>${S.edu.map((e) => `<div class="bit"><b>${esc(e[0])}</b><p>${esc(e[1] || '')}</p></div>`).join('')}
    <h2>${esc(S.tabs[2])}</h2>${S.skills.map((k) => `<div class="bit"><b>${esc(k.title)}</b><p>${esc(k.text)}</p></div>`).join('')}${S.men && S.men.length ? `<h2>${esc(S.menTitle)}</h2>` + S.men.map((e) => `<div class="bit"><b>${esc(e.title)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join('') : ''}${S.certs && S.certs.length ? `<h2>${esc(S.certTitle)}</h2>` + S.certs.map((e) => `<div class="bit"><b>${esc(e.title)}</b><p>${esc(e.sub)}</p></div>`).join('') : ''}
    <h2>${esc(T.email)}</h2><dl class="bkv"><dd><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></dd></dl>`;
  let view = 'info', cardIdx = [], cardTitle = '';
  const PAGES = { home: [all] };
  function render(id) {
    body.innerHTML = view === 'exp' ? `<button type="button" class="bl bback" data-back>${esc(T.back)}</button><h2 class="bh1">${esc(S.tabs[0])}</h2>` + S.exp.map((e) => `<div class="bit"><b>${esc(e.title)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join('') : view === 'card' ? `<button type="button" class="bl bback" data-back>${esc(T.back)}</button><h2 class="bh1">${esc(cardTitle)}</h2>` + cardIdx.map((i) => `<div class="bit"><b>${esc(S.skills[i].title)}</b><p>${esc(S.skills[i].text)}</p></div>`).join('') : view === 'projects' ? `<button type="button" class="bl bback" data-back>${esc(T.back)}</button>` + projects() : view === 'contact' ? `<button type="button" class="bl bback" data-back>${esc(T.back)}</button>` + contact() : view === 'medium' ? `<button type="button" class="bl bback" data-back>${esc(T.back)}</button>` + writing() : all();
    body.scrollTop = 0;
    urlEl.textContent = view === 'medium' ? 'medium.com/@senaecelik' : 'senaecelik.github.io';
    cur = id;
  }
  function show(id) {
    if (!body.firstChild) {
      if (id !== 'projects' && id !== 'writing') { selRepo = null; selPost = null; }
      if (reduce) render(id);
      else {
        body.classList.add('sw');
        clearTimeout(timer);
        timer = setTimeout(() => { render(id); body.classList.remove('sw'); }, 110);
      }
    }
  }
  function pick(kind, key) {
    if (kind === 'repo') { selRepo = key; if (cur !== 'projects') cur = ''; render('projects'); }
    else { selPost = key; if (cur !== 'writing') cur = ''; render('writing'); }
  }
  body.addEventListener('click', (e) => {
    if (e.target.closest('[data-back]')) { view = 'info'; render(); return; }
    const r = e.target.closest('[data-r]'); if (r) { pick('repo', r.dataset.r); return; }
    const p = e.target.closest('[data-p]'); if (p) pick('post', p.dataset.p);
  });
  function exp() { view = 'exp'; render(); }
  function card(idx, title) { view = 'card'; cardIdx = idx; cardTitle = title; render(); }
  function medium(on) { view = on === false ? 'info' : 'medium'; render(); }
  return { show, pick(kind, key) { if (kind === 'post') { selPost = key; medium(); } else { selRepo = key; view = 'projects'; render(); } }, projects() { view = 'projects'; render(); }, contact() { view = 'contact'; render(); }, medium, card, exp, info() { view = 'info'; render(); }, pane() {}, reload() {} };
}
