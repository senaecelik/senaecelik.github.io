// The website on the monitor: scrolling, section highlight and "go to" helpers.
export function createSite(reduce) {
  const body = document.getElementById('st-body');
  const links = [...document.querySelectorAll('.st-nav a[data-s]')];
  const sec = (id) => document.getElementById('s-' + id);
  const smooth = reduce ? 'auto' : 'smooth';
  if (!body) return { show() {}, go() {}, reload() {} };
  const go = (id) => { const el = sec(id); if (el) body.scrollTo({ top: el.offsetTop - 4, behavior: smooth }); };
  links.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.dataset.s); }));
  const ids = links.map((a) => a.dataset.s);
  const mark = () => {
    const y = body.scrollTop + body.clientHeight * 0.3;
    let cur = ids[0];
    ids.forEach((id) => { const el = sec(id); if (el && el.offsetTop <= y) cur = id; });
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 4) cur = ids[ids.length - 1];
    links.forEach((a) => (a.dataset.s === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  body.addEventListener('scroll', mark, { passive: true });
  mark();
  return {
    go,
    show(id) { const m = { projects: 'projects', writing: 'writing', contact: 'contact', profile: 'experience', home: 'about' }[id]; if (m) go(m); },
    reload() {},
  };
}
