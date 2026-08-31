import { existsSync, readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const requiredRootFiles = [
  'index.html',
  'content-map.json',
  'netlify.toml',
  'package.json',
  'netlify/functions/posts.js'
];

const fail = (message) => {
  console.error(`VERIFY FAIL: ${message}`);
  process.exitCode = 1;
};

for (const file of requiredRootFiles) {
  if (!existsSync(resolve(root, file))) fail(`필수 파일 누락: ${file}`);
}

const contentMap = JSON.parse(readFileSync(resolve(root, 'content-map.json'), 'utf8'));
const practices = contentMap.practices ?? [];
const expectedIds = Array.from({ length: 8 }, (_, index) => `P${String(index + 1).padStart(2, '0')}`);
const actualIds = practices.map((practice) => practice.practice_id);

if (contentMap.meta?.practice_count !== 8) fail('meta.practice_count는 8이어야 합니다.');
if (JSON.stringify(actualIds) !== JSON.stringify(expectedIds)) {
  fail(`실습 ID 불일치: ${actualIds.join(', ')}`);
}

let xlsxCount = 0;
let slideCount = 0;

for (const practice of practices) {
  const dataFile = resolve(root, practice.data_file ?? '');
  if (!practice.data_file || !existsSync(dataFile)) {
    fail(`${practice.practice_id} 실습파일 누락: ${practice.data_file ?? '(없음)'}`);
  } else if (extname(dataFile).toLowerCase() !== '.xlsx') {
    fail(`${practice.practice_id} 실습파일 확장자는 .xlsx여야 합니다.`);
  } else {
    xlsxCount += 1;
  }

  const slides = practice.slide_images ?? [];
  if (slides.length < 1) fail(`${practice.practice_id} 연결 장표가 없습니다.`);
  for (const slide of slides) {
    if (!existsSync(resolve(root, slide))) fail(`${practice.practice_id} 장표 누락: ${slide}`);
    slideCount += 1;
  }
}

if (xlsxCount !== 8) fail(`XLSX 수는 8이어야 합니다. 현재 ${xlsxCount}개입니다.`);
if (slideCount !== 21) fail(`연결 장표 수는 21개여야 합니다. 현재 ${slideCount}개입니다.`);

const html = readFileSync(resolve(root, 'index.html'), 'utf8');
for (const marker of [
  "const API_URL = '/api/posts'",
  'Human Analysis → AI Support → Human Verification → Human Decision',
  '실제 개인정보',
  '프롬프트 복사',
  '결과 게시'
]) {
  if (!html.includes(marker)) fail(`index.html 필수 문구/기능 누락: ${marker}`);
}

if (!process.exitCode) {
  console.log(`VERIFY PASS: 실습 ${practices.length}개, XLSX ${xlsxCount}개, 장표 ${slideCount}개`);
}

