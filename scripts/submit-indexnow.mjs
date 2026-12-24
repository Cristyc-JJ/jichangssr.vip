import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'jichangssr.vip';
const KEY = '67374e0109f858b721c4a8de2964ba32';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function extractUrls(xml) {
  const matches = [...xml.matchAll(/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/g)];
  return [...new Set(matches.map((m) => m[1]))].filter(
    (url) => !url.includes('/404') && !url.includes('/go/')
  );
}

async function loadUrls() {
  const localCandidates = [
    resolve(process.cwd(), 'dist/sitemap.xml'),
    resolve(process.cwd(), 'dist/sitemap-0.xml'),
  ];
  for (const file of localCandidates) {
    if (existsSync(file)) {
      const urls = extractUrls(readFileSync(file, 'utf8'));
      if (urls.length > 0) {
        console.log(`Loaded ${urls.length} URLs from ${file}`);
        return urls;
      }
    }
  }

  const remoteSitemap = `https://${HOST}/sitemap.xml`;
  const res = await fetch(remoteSitemap);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${remoteSitemap}: HTTP ${res.status}`);
  }
  const urls = extractUrls(await res.text());
  console.log(`Loaded ${urls.length} URLs from ${remoteSitemap}`);
  return urls;
}

async function main() {
  const urlList = await loadUrls();
  if (urlList.length === 0) {
    throw new Error('No URLs found to submit to IndexNow.');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
