import { getStore } from '@netlify/blobs';

const SITE_ID = 'seoul-translator-ai-literacy-20260831';
const PREFIX = `posts/${SITE_ID}/`;
const STORE_NAME = 'training-board-posts';
const MAX = { author: 60, title: 160, body: 8000, result_link: 1000 };
const PRACTICES = new Set(['P01','P02','P03','P04','P05','P06','P07','P08']);

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin'
  }
});

function cleanText(value, max) {
  return String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max);
}

function validateLink(value) {
  const link = cleanText(value, MAX.result_link);
  if (!link) return '';
  try {
    const u = new URL(link);
    if (!['http:', 'https:'].includes(u.protocol)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export default async (req) => {
  const store = getStore({ name: STORE_NAME, consistency: 'strong' });

  if (req.method === 'GET') {
    try {
      const { blobs } = await store.list({ prefix: PREFIX });
      const posts = (await Promise.all(blobs.map(async ({ key }) => {
        try { return await store.get(key, { type: 'json', consistency: 'strong' }); }
        catch { return null; }
      }))).filter(Boolean).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return json({ posts });
    } catch (error) {
      console.error('list posts failed', error);
      return json({ error: '게시물을 불러오지 못했습니다.' }, 503);
    }
  }

  if (req.method === 'POST') {
    const contentType = req.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return json({ error: 'Content-Type은 application/json이어야 합니다.' }, 415);
    }

    const contentLength = Number(req.headers.get('content-length') ?? 0);
    if (Number.isFinite(contentLength) && contentLength > 32_768) {
      return json({ error: '요청 데이터가 너무 큽니다.' }, 413);
    }

    let input;
    try { input = await req.json(); }
    catch { return json({ error: 'JSON 형식이 올바르지 않습니다.' }, 400); }

    const practice_id = cleanText(input.practice_id, 3).toUpperCase();
    const author = cleanText(input.author, MAX.author);
    const title = cleanText(input.title, MAX.title);
    const body = cleanText(input.body, MAX.body);
    const result_link = validateLink(input.result_link);

    if (!PRACTICES.has(practice_id)) return json({ error: '실습 번호가 올바르지 않습니다.' }, 400);
    if (!author || !title || !body) return json({ error: '작성자, 제목, 본문은 필수입니다.' }, 400);
    if (result_link === null) return json({ error: '결과 링크는 http 또는 https 주소만 입력할 수 있습니다.' }, 400);

    const now = new Date().toISOString();
    const id = crypto.randomUUID();
    const post = { id, practice_id, author, title, body, result_link, created_at: now };
    const key = `${PREFIX}${now.replace(/[:.]/g, '-')}-${id}.json`;

    try {
      await store.setJSON(key, post);
      return json({ post }, 201);
    } catch (error) {
      console.error('save post failed', error);
      return json({ error: '게시물을 저장하지 못했습니다.' }, 503);
    }
  }

  return json({ error: '허용되지 않은 요청입니다.' }, 405);
};
