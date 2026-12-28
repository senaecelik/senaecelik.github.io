export type Repo = { name: string; url: string; description: string; language: string; stars: number; pushed: string };

let cache: Promise<Repo[]> | null = null;

async function load(): Promise<Repo[]> {
  try {
    const headers: Record<string, string> = { accept: 'application/vnd.github+json', 'user-agent': 'portfolio-build' };
    if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch('https://api.github.com/users/senaecelik/repos?per_page=100&sort=pushed', { headers });
    if (!res.ok) return [];
    const data = (await res.json()) as any[];
    if (!Array.isArray(data)) return [];
    return data
      .filter((r) => !r.fork && !r.private && r.name !== 'senaecelik.github.io' && r.name !== 'senaecelik')
      .slice(0, 30)
      .map((r) => ({ name: r.name, url: r.html_url, description: r.description || '', language: r.language || '', stars: r.stargazers_count || 0, pushed: r.pushed_at || '' }));
  } catch {
    return [];
  }
}

export const getRepos = () => (cache ??= load());
