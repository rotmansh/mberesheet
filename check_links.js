import fs from 'fs';
import https from 'https';
import http from 'http';

const content = fs.readFileSync('src/data/modules.ts', 'utf-8');
const regex = /\]\((https?:\/\/[^\)]+)\)/g;
let match;
const urls = [];

while ((match = regex.exec(content)) !== null) {
  urls.push(match[1]);
}

const uniqueUrls = [...new Set(urls)];
console.log(`Found ${uniqueUrls.length} unique URLs. Checking...`);

async function checkUrl(url) {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    }, (res) => {
      if (res.statusCode >= 400) {
        resolve({ url, status: res.statusCode });
      } else {
        resolve({ url, status: 'OK' });
      }
    }).on('error', (err) => {
      resolve({ url, status: err.message });
    });
    req.end();
  });
}

async function run() {
  const results = [];
  for (const url of uniqueUrls) {
    const res = await checkUrl(url);
    if (res.status !== 'OK') {
      console.log(`Failed: ${res.url} - ${res.status}`);
      results.push(res);
    }
  }
  console.log(`Done. Found ${results.length} broken links.`);
}

run();
