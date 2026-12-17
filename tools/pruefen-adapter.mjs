// Adapter für core/tools/pruefen.mjs: stellt die Daten der WPS-Seite im erwarteten Format bereit.
// Aufruf: node core/tools/pruefen.mjs tools/pruefen-adapter.mjs [vokabeln|uebungen|saetze|zahlen|logik]
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '../js/site.config.js';
import { numberWords } from '../core/langpacks/es/zahlen.js';

const here = dirname(fileURLToPath(import.meta.url));
const { topics, vocab, exercises: ex, exercises2: ex2, checkin } = config.data;
const sc = config.lang.satz;

export const id = config.id;
export const foreign = config.lang.profile;
export const native = config.lang.native;
export const lang = { checkSentence: sc.checkSentence, plausibility: sc.plausibility, hasNumberWord: sc.hasNumberWord, needRe: ex2.needRe, COMPARE: sc.COMPARE };

export const items = [];
for (const [topic, list] of Object.entries(ex.EX)) list.forEach((it, i) => items.push({ ...it, topic, src: `exercises.js ${topic}#${i + 1}`, p: it.t === 'mc' ? 1 : 2 }));
for (const [topic, list] of Object.entries(ex2.EX2)) list.forEach((it, i) => items.push({ ...it, topic, src: `exercises2/3.js ${topic}#${i + 1}` }));

export const topicList = topics.GRAMMAR;
export const topicById = topics.grammarById;
export const ROUND = { 1: 8, 2: 8, 3: 6, 4: 3 };
export const poolFor = (topic, p) => items.filter((i) => i.topic === topic && i.p === p);

export const sections = vocab.SECTIONS;
export const vocabList = vocab.VOCAB.map((v) => ({ id: v.id, legacyId: v.id, sec: v.sec, fl: v.es, de: v.de, a: v.a, mc: v.mc, group: v.sec.startsWith('b1') ? 'alt' : null }));
export const numbers = null;
export const checkinItems = checkin.CHECKIN_ITEMS;
const f = join(here, 'korrekte-saetze.txt');
export const regressionSentences = existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')) : [];
