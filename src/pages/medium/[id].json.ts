import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../data/medium';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return posts.map((p) => ({ params: { id: p.id }, props: { post: p } }));
};

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.post), { headers: { 'content-type': 'application/json' } });
