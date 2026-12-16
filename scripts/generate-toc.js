const fs = require('fs');
const path = require('path');

const readmePath = path.join(__dirname, '../README.md');
const content = fs.readFileSync(readmePath, 'utf8');

const toc = [];
const lines = content.split('\n');
let inDetails = false;

lines.forEach(line => {
  if (line.trim().startsWith('<details>')) inDetails = true;
  if (line.trim().startsWith('</details>')) inDetails = false;
  
  if (inDetails && line.trim().startsWith('<summary>')) {
    const match = line.match(/<summary><b>(.*?)<\/b><\/summary>/);
    if (match) {
      const title = match[1];
      const anchor = title
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .trim()
        .replace(/\s+/g, '-');
      toc.push(`- [${title}](#${anchor})`);
    }
  }
});

console.log(toc.join('\n'));
