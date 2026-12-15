import { topicLevel, sectionStats } from '../store.js';
import { GRAMMAR } from '../data/topics.js';
import { SECTIONS } from '../data/vocab.js';
import { h } from '../ui.js';
import { metroLine, legend } from '../lines.js';

export function renderWG(app) {
  app.append(
    h('header', { class: 'page-head' },
      h('h1', {}, 'Vocabulario y gramática'),
      h('p', {}, 'Wortschatz und Grammatik: zwei Linien, die sich ergänzen.'), legend()),
    h('div', { class: 'network' },
      metroLine('V', SECTIONS.map((s) => {
        const st = sectionStats(s.id);
        return { label: s.title, sub: `${s.sub}. ${st.solid} von ${st.total} Wörtern sicher.`, level: topicLevel('vocab:' + s.id), href: `#/vocabulario/erkennen/${s.id}` };
      })),
      metroLine('G', GRAMMAR.map((g) => ({ label: g.es, sub: g.de, level: topicLevel(g.id), href: `#/gramatica/${g.id}` })))),
    h('p', { class: 'center' }, h('a', { class: 'btn', href: '#/vocabulario' }, 'Alle Übungsformen für Vokabeln')),
  );
}
