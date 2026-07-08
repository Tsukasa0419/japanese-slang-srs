export default async function handler(req, res) {
  const { keyword } = req.query;
  if (!keyword) return res.status(400).json({ error: 'keyword required' });
  try {
    const r = await fetch(
      'https://jisho.org/api/v1/search/words?keyword=' + encodeURIComponent(keyword)
    );
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=3600');
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: 'Jisho unreachable' });
  }
}
