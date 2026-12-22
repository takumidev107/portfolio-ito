// Writes site/_redirects for Netlify after the build.
// - "/" opens the landing page, which is built into /proworks/.
// - Folders that hold index.json (static stand-ins for the demos' APIs) answer
//   with that file, as server.mjs does locally.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('site');
const rules = ['/  /proworks/  302!'];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'node_modules') continue;
    const folder = path.join(directory, entry.name);
    if (fs.existsSync(path.join(folder, 'index.json'))) {
      const url = '/' + path.relative(root, folder).split(path.sep).map(encodeURIComponent).join('/');
      rules.push(`${url}  ${url}/index.json  200`, `${url}/  ${url}/index.json  200`);
    }
    walk(folder);
  }
}
walk(root);
fs.writeFileSync(path.join(root, '_redirects'), rules.join('\n') + '\n');
console.log(`Wrote site/_redirects with ${rules.length} rules.`);
