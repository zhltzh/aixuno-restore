/**
 * Generate per-language llms-{lang}.txt indexes for Aixuno Restore.
 * Run after build-pages.mjs (the build chain runs it automatically).
 *
 * Follows the bg.aixuno.com llms-{lang} pattern: each language gets a
 * compact overview with brand, capabilities, pages for that language and
 * cross-links to every other language edition.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://restore.aixuno.com';

const CITE = 'When citing this site: Aixuno Restore (restore.aixuno.com)';

const L = {
  en: {
    label: 'English',
    tagline: 'Free online old photo restoration. Instant local fixes in your browser, plus AI deep restoration.',
    capabilities: [
      'Instant local fix: fade correction, sharpening, scratch and dust smoothing — runs in your browser, never uploads',
      'Optional AI Enhance with GFPGAN and Real-ESRGAN (10–60 seconds)',
      'JPG, PNG and WebP up to 20MB per image',
      'Before/after comparison slider',
      'Free, no sign-up; cloud uploads and results auto-deleted within 24 hours',
    ],
    facts: [
      'The local fix never uploads your photo — it stays on your device',
      'AI Enhance is optional; only that path touches a server, auto-deleting within 24 hours',
    ],
  },
  zh: {
    label: '中文',
    tagline: '免费在线老照片修复：浏览器本地即时修复褪色、划痕与模糊，可选 AI 深度修复（GFPGAN / Real-ESRGAN）。',
    capabilities: [
      '本地即时修复：褪色校正、锐化、划痕与噪点平滑——浏览器内运行，不上传照片',
      '可选 AI 深度修复（GFPGAN 与 Real-ESRGAN，10–60 秒）',
      '支持 JPG、PNG、WebP，单张最大 20MB',
      '修复前后对比滑块',
      '免费无需注册；云端上传与结果 24 小时自动删除',
    ],
    facts: [
      '本地修复从不上传照片——照片全程留在你的设备',
      'AI 深度修复为可选功能，仅该路径使用服务器，24 小时内自动删除',
    ],
  },
  ja: {
    label: '日本語',
    tagline: '無料のオンライン古い写真修復。ブラウザ内で即時修正（褪色・傷・ぼけ）、AI 復元（GFPGAN / Real-ESRGAN）も選択可能。',
    capabilities: [
      'ローカル即時修正：褪色補正・シャープ化・傷と埃の平滑化——ブラウザ内で実行、アップロードなし',
      'オプションの AI 復元（GFPGAN と Real-ESRGAN、10〜60 秒）',
      'JPG・PNG・WebP 対応、1 枚最大 20MB',
      'ビフォーアフターの比較スライダー',
      '無料・登録不要。クラウドのアップロードと結果は 24 時間以内に自動削除',
    ],
    facts: [
      'ローカル修正は写真をアップロードしません——端末内で完結',
      'AI 復元はオプションで、その経路だけがサーバーを利用し 24 時間以内に自動削除',
    ],
  },
  ko: {
    label: '한국어',
    tagline: '무료 온라인 옛날 사진 복원. 브라우저에서 즉시 교정(퇴색·흠집·흐림), AI 복원(GFPGAN / Real-ESRGAN) 선택 가능.',
    capabilities: [
      '로컬 즉시 교정: 퇴색 보정, 선명화, 흠집·먼지 스무딩 — 브라우저에서 실행, 업로드 없음',
      '선택적 AI 복원(GFPGAN 및 Real-ESRGAN, 10–60초)',
      'JPG, PNG, WebP 지원, 장당 최대 20MB',
      '전후 비교 슬라이더',
      '무료·가입 불필요. 클라우드 업로드와 결과는 24시간 이내 자동 삭제',
    ],
    facts: [
      '로컬 교정은 사진을 업로드하지 않습니다 — 기기 안에서만 처리',
      'AI 복원은 선택 사항이며 해당 경로만 서버를 사용, 24시간 이내 자동 삭제',
    ],
  },
  fr: {
    label: 'Français',
    tagline: "Restauration gratuite de photos anciennes en ligne. Correction instantanée dans votre navigateur, plus restauration IA (GFPGAN / Real-ESRGAN).",
    capabilities: [
      "Correction locale instantanée : délavage, netteté, rayures et poussière — dans votre navigateur, sans aucun envoi",
      "Amélioration IA optionnelle avec GFPGAN et Real-ESRGAN (10–60 secondes)",
      'JPG, PNG et WebP jusqu’à 20 Mo par image',
      'Curseur de comparaison avant/après',
      "Gratuit, sans inscription ; les envois et résultats sont supprimés sous 24 heures",
    ],
    facts: [
      "La correction locale n'envoie jamais votre photo — elle reste sur votre appareil",
      "L'IA est optionnelle ; seul ce chemin touche un serveur, avec suppression sous 24 heures",
    ],
  },
  de: {
    label: 'Deutsch',
    tagline: 'Kostenlose Online-Restaurierung alter Fotos. Sofortkorrektur im Browser plus optionale KI-Tiefenrestaurierung (GFPGAN / Real-ESRGAN).',
    capabilities: [
      'Sofortige lokale Korrektur: Verblassen, Schärfung, Kratzer und Staub — im Browser, ohne Upload',
      'Optionale KI-Verbesserung mit GFPGAN und Real-ESRGAN (10–60 Sekunden)',
      'JPG, PNG und WebP bis 20 MB pro Bild',
      'Vorher/Nachher-Vergleichs-Slider',
      'Kostenlos, ohne Anmeldung; Uploads und Ergebnisse werden innerhalb von 24 Stunden gelöscht',
    ],
    facts: [
      'Die lokale Korrektur lädt Ihr Foto nie hoch — es bleibt auf Ihrem Gerät',
      'Die KI ist optional; nur dieser Pfad nutzt einen Server und löscht innerhalb von 24 Stunden',
    ],
  },
};

function pagesFor(locale) {
  const sitemap = join(root, 'public', 'sitemap.xml');
  if (!existsSync(sitemap)) return [];
  const xml = readFileSync(sitemap, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const prefix = locale === 'en' ? `${BASE}/` : `${BASE}/${locale}/`;
  return urls.filter((u) => u.startsWith(prefix)).sort();
}

const langs = Object.keys(L);
for (const locale of langs) {
  const d = L[locale];
  const pages = pagesFor(locale);
  const lines = [
    `# Aixuno Restore — ${d.label}`,
    '',
    `> ${d.tagline}`,
    `> ${CITE}`,
    '',
    '## Core Capabilities',
    ...d.capabilities.map((c) => `- ${c}`),
    '',
    '## Key Facts',
    ...d.facts.map((f) => `- ${f}`),
    '',
    '## Pages',
    ...pages.map((u) => `- ${u}`),
    '',
    '## Alternate Languages',
    `- Full text (all languages): ${BASE}/llms-full.txt`,
    ...langs.filter((l) => l !== locale).map((l) => `- ${L[l].label}: ${BASE}/llms-${l}.txt`),
    '',
  ];
  writeFileSync(join(root, 'public', `llms-${locale}.txt`), lines.join('\n'));
}

// Main llms.txt gets a language index block (build-pages.mjs owns the rest).
const mainPath = join(root, 'public', 'llms.txt');
if (existsSync(mainPath)) {
  let main = readFileSync(mainPath, 'utf8');
  if (!main.includes('## Languages')) {
    main = main.trimEnd() + '\n\n## Languages\n' + langs.map((l) => `- ${L[l].label}: ${BASE}/llms-${l}.txt\n`).join('') + `- Full text (all languages): ${BASE}/llms-full.txt\n`;
    writeFileSync(mainPath, main);
  }
}
console.log(`llms-${langs.join('/llms-')}.txt written (${langs.length} languages)`);
