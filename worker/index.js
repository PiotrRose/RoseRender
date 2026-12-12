// Mały Worker przed plikami statycznymi: obsługuje zapytania Range dla filmów .mp4,
// żeby dało się przewijać wideo (statyczne pliki zwracają zawsze cały plik, 200 zamiast 206).
// Wszystko inne przechodzi bez zmian do plików z dist/ (binding ASSETS).

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isVideo = url.pathname.endsWith('.mp4');
    const range = request.headers.get('Range');
    const res = await env.ASSETS.fetch(request);
    if (!isVideo || res.status !== 200) return res;

    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === '' && m[2] === '')) return new Response(res.body, { status: 200, headers });

    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    let start;
    let end;
    if (m[1] === '') {
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(buf.slice(start, end + 1), { status: 206, headers });
  },
};
