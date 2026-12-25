import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let failures = 0;

function check(label, cond, detail = '') {
  if (cond) {
    console.log(`PASS: ${label}`);
  } else {
    console.error(`FAIL: ${label}${detail ? ' — ' + detail : ''}`);
    failures++;
  }
}

// 1. Check all local public assets referenced in data files exist and are non-empty
const requiredAssets = [
  'public/assets/projects/aurel-main.webp',
  'public/assets/projects/aurel-room.webp',
  'public/assets/certificates/google-ai-essentials.jpg',
  'public/assets/certificates/google-prompting-essentials.jpg',
  'public/assets/certificates/generative-ai-career-essentials.jpg',
  'public/assets/certificates/code-heist.jpg',
];

for (const rel of requiredAssets) {
  const full = path.join(root, rel);
  const ok = fs.existsSync(full) && fs.statSync(full).size > 10000;
  check(`Asset exists (${rel})`, ok);
}

// 2. Ensure unverified Java skill is NOT listed in skills.ts
const skillsSrc = fs.readFileSync(path.join(root, 'src/data/skills.ts'), 'utf8');
check(
  'No unverified "Java" skill entry in skills.ts',
  !/name:\s*['"]Java['"]/.test(skillsSrc)
);

// 3. Ensure no fake percentage bars in skills data (ignore comment lines)
const skillsCode = skillsSrc
  .split(/\r?\n/)
  .filter((l) => !/^\s*(\/\/|\/\*|\*)/.test(l))
  .join('\n');
check(
  'No fabricated proficiency percentages in skills.ts',
  !/proficiency|percent|level:\s*\d+/i.test(skillsCode)
);

// 4. Ensure primary Instagram handle is V2 (_aayush.tyagi_)
const socialSrc = fs.readFileSync(path.join(root, 'src/data/social-links.ts'), 'utf8');
check(
  'Primary Instagram matches V2 (_aayush.tyagi_)',
  socialSrc.includes('https://www.instagram.com/_aayush.tyagi_/')
);

// 5. Ensure no placeholder "#" hrefs inside data files
for (const file of ['src/data/projects.ts', 'src/data/certifications.ts', 'src/data/social-links.ts']) {
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  check(`No placeholder "#" URLs in ${file}`, !/Url:\s*['"]#['"]|url:\s*['"]#['"]/.test(src));
}

// 6. Check all 6 districts exist
const districtsSrc = fs.readFileSync(path.join(root, 'src/data/districts.ts'), 'utf8');
for (const id of [
  'central-hub',
  'developer-city',
  'project-headquarters',
  'ai-research',
  'achievement-museum',
  'communication-tower',
]) {
  check(`District defined: ${id}`, districtsSrc.includes(`'${id}':`));
}

// 7. Ensure contact API never returns fake ok:true when unconfigured
const contactApi = fs.readFileSync(path.join(root, 'src/app/api/contact/route.ts'), 'utf8');
check(
  'Contact API returns honest 503 when unconfigured',
  contactApi.includes('configured: false') && contactApi.includes('status: 503')
);

if (failures > 0) {
  console.error(`\nData verification failed with ${failures} error(s).`);
  process.exit(1);
} else {
  console.log('\nAll AAYUSHVERSE data & asset integrity checks passed!');
}
