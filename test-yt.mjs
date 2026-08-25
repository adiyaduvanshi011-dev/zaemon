const fetchYT = async () => {
  const url = 'https://www.youtube.com/@mkbhd';
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5'
    }
  });
  const html = await res.text();
  const titleMatch = html.match(/<meta\s+property="og:title"\s+content="([^"]+)">/i) || html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+property="og:description"\s+content="([^"]+)">/i) || html.match(/<meta\s+name="description"\s+content="([^"]+)">/i);
  console.log("Title:", titleMatch?.[1]);
  console.log("Desc:", descMatch?.[1]?.substring(0, 100));
};
fetchYT();
