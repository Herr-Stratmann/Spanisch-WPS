import { state, save, recordAnswer, vocabResult, sectionStats, dayNum, dueCount, topicLevel } from '../store.js';
import { VOCAB, SECTIONS, CURRENT, PLAN_BAND1, TYPES } from '../data/vocab.js';
import { fill, h, task, shuffle, checkTyped, levelDots, emptyHint } from '../ui.js';
import { accentBar } from './checkin.js';
import { lineBadge } from '../lines.js';
import { footer as jetztFooter } from '../jetzt.js';
import { enterFocus, exitFocus, quizHead, actionBar, liftActions, nextButton } from '../quiz.js';

const secTitle = (id) => (id === 'todo' ? 'alle' : SECTIONS.find((x) => x.id === id)?.title || id);

const MODES = {
  kennen: { icon: '🃏', es: 'Conocer', de: 'Kennenlernen', info: 'Karteikarten umdrehen. Ohne Punkte, nur zum Einprägen.' },
  erkennen: { icon: '👀', es: 'Reconocer', de: 'Erkennen (ES → DE)', info: 'Spanisches Wort sehen, deutsche Bedeutung auswählen.' },
  schreiben: { icon: '⌨️', es: 'Escribir', de: 'Schreiben (DE → ES)', info: 'Deutsches Wort sehen, spanisch eintippen – mit Artikel und Akzenten.' },
  juego: { icon: '🎲', es: 'Jugar', de: 'Memory-Spiel', info: 'Finde die Paare: spanisches Wort und deutsche Bedeutung. Zur Abwechslung.' },
};
const SESSION_LEN = 10;
const isOld = (v) => v.sec.startsWith('b1');
const zufallOf = (t) => VOCAB.filter((v) => isOld(v) && (t === 'todo' || v.type === t));

let selected = null;

export function renderMenu(app) {
  selected ||= new Set(SECTIONS.filter((x) => !x.id.startsWith('b1')).map((x) => x.id));
  const due = dueCount();
  const modeBtns = h('div', { class: 'modes' });
  const isU1 = (s) => s.id.startsWith('b1');
  const secCard = (s) => {
    const st = sectionStats(s.id);
    const cb = h('input', {
      type: 'checkbox', id: 'sec-' + s.id,
      onchange: (e) => { e.target.checked ? selected.add(s.id) : selected.delete(s.id); refreshModes(); },
    });
    cb.checked = selected.has(s.id);
    return h('label', { class: 'sec', for: 'sec-' + s.id }, cb,
      h('span', { class: 'sec-body' },
        h('b', {}, s.title.replace(/^U1 /, ''), ' ', levelDots(topicLevel('vocab:' + s.id))),
        h('small', {}, `${s.sub}, ${s.page}`),
        h('span', { class: 'meter' }, h('span', { class: 'mid', style: `width:${(st.solid / st.total) * 100}%` })),
        h('small', {}, `${st.solid} von ${st.total} sicher${st.due ? `, ${st.due} fällig` : ''}`)));
  };
  const u1Secs = SECTIONS.filter(isU1);
  const u1Stats = u1Secs.map((s) => sectionStats(s.id));
  const u1Solid = u1Stats.reduce((n, x) => n + x.solid, 0), u1Total = u1Stats.reduce((n, x) => n + x.total, 0), u1Due = u1Stats.reduce((n, x) => n + (x.due || 0), 0);
  const planList = h('ul', { class: 'small muted' }, PLAN_BAND1.map((u) => h('li', {}, h('b', {}, `Unidad ${u.unit}`), ': ' + u.parts.join(', '))));
  const u1Box = h('details', { class: 'u1-box', open: u1Secs.some((s) => selected.has(s.id)) || u1Due > 0 || null },
    h('summary', {}, h('span', { class: 'u1-title' }, 'Wiederholung ', h('span', { class: 'de-sub' }, 'Band 1, früherer Wortschatz')),
      h('small', {}, u1Total ? `${u1Solid} von ${u1Total} sicher${u1Due ? `, ${u1Due} fällig` : ''}` : 'Wörter folgen')),
    h('p', { class: 'small muted u1-note' }, 'Das ist Wortschatz aus einem früheren Thema. Er gehört nicht zum neuen Stoff, du brauchst ihn aber weiterhin. Öffne diesen Bereich, wenn du ihn wiederholen möchtest. Mit den Fächern fällige Wörter kommen von allein in der Wiederholung vor.'),
    u1Secs.length ? h('div', {}, zufallBox(), h('div', { class: 'sections' }, u1Secs.map(secCard))) : h('div', {}, h('p', { class: 'small' }, 'Die Vokabeln aus Band 1 kommen nach und nach. So sind sie eingeteilt:'), planList));
  function zufallBox() {
    const sel = h('select', { id: 'zt', 'aria-label': 'Wortart' }, TYPES.map((t) => h('option', { value: t.id }, `${t.label} (${zufallOf(t.id).length})`)));
    return h('div', { class: 'panel zufall' },
      h('h3', {}, 'Wiederholen ', h('span', { class: 'de-sub' }, 'Zufällige Wörter aus Band 1')),
      h('p', { class: 'small muted' }, 'Ohne Unidad: Du bekommst Wörter aus allen Abschnitten gemischt. Wähle eine Wortart, wenn du zum Beispiel nur Verben üben möchtest.'),
      h('label', { for: 'zt' }, 'Ich möchte üben: '), sel,
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => { location.hash = `#/vocabulario/zufall/${sel.value}`; } }, '🔀 Zufällig üben'),
        h('button', { class: 'btn', onclick: () => { location.hash = `#/vocabulario/juego/zufall-${sel.value}`; } }, '🎲 Memory')));
  }
  const refreshModes = () => {
    const secs = [...selected].join(',');
    modeBtns.replaceChildren(...Object.entries(MODES).map(([k, m]) => h('a', {
      class: 'mode' + (selected.size ? '' : ' disabled'), href: selected.size ? `#/vocabulario/${k}/${secs}` : null,
      'aria-disabled': selected.size ? null : 'true',
    }, h('span', { class: 'mode-icon' }, m.icon), h('b', {}, m.es), h('small', {}, m.de), h('em', {}, m.info))));
  };

  app.append(
    h('section', { class: 'panel' },
      h('h1', {}, lineBadge('V', 'big'), 'Vocabulario ', h('span', { class: 'de-sub' }, 'Vokabeln')),
      h('p', { class: 'muted' }, 'Der Wortschatz von Band 2, Unidad 1. Dazu die Wiederholung von Band 1.'),
      due ? h('a', { class: 'btn primary block', href: '#/vocabulario/repaso/todo' }, `🔁 ${due} fällige Vokabel${due === 1 ? '' : 'n'} wiederholen (+5 XP Bonus pro Wort)`) :
        h('p', { class: 'ok-note' }, '✓ Heute ist nichts zur Wiederholung fällig.'),
    ),
    h('section', { class: 'panel' },
      h('h2', {}, '1. Elige las partes. ', h('span', { class: 'de-sub' }, 'Wähle die Teile.')),
      h('h3', { class: 'unit-head' }, `${CURRENT.band}, ${CURRENT.unit} `, h('span', { class: 'de-sub' }, CURRENT.title)),
      h('div', { class: 'sections' }, SECTIONS.filter((s) => !isU1(s)).map(secCard)),
      u1Box,
      h('h2', {}, '2. Elige un modo. ', h('span', { class: 'de-sub' }, 'Wähle eine Übungsform.')),
      modeBtns,
      h('details', { class: 'how' }, h('summary', {}, 'Wie funktioniert der Karteikasten?'),
        h('p', {}, 'Jedes Wort wandert durch fünf Fächer. Weißt du es, kommt es ins nächste Fach und erst später wieder dran (nach 1, 2, 4, 7, dann 14 Tagen). Weißt du es nicht, kommt es zurück in Fach 1 und morgen wieder. Ab Fach 3 gilt ein Wort als „sicher“. So übst du vor allem, was du noch nicht kannst.')),
    ),
  );
  refreshModes();
}

function pick(mode, secs) {
  const t = dayNum();
  let pool = mode === 'zufall' ? zufallOf(secs[0] || 'todo') : VOCAB.filter((v) => secs.includes('todo') || secs.includes(v.sec));
  if (mode === 'schreiben') pool = pool.filter((v) => !v.mc);
  const due = pool.filter((v) => { const c = state.vocab[v.id]; return c && c[0] >= 1 && c[1] <= t; });
  if (mode === 'repaso') return shuffle(due).slice(0, 15);
  if (mode === 'zufall') return shuffle([...shuffle(due), ...shuffle(pool.filter((v) => !due.includes(v)))]).slice(0, SESSION_LEN);
  const fresh = pool.filter((v) => !state.vocab[v.id]);
  const rest = shuffle(pool.filter((v) => state.vocab[v.id] && !due.includes(v))).sort((a, b) => state.vocab[a.id][0] - state.vocab[b.id][0]);
  return shuffle([...shuffle(due), ...fresh, ...rest].slice(0, SESSION_LEN));
}

const answersFor = (v) => v.a || [v.es, ...v.es.split(/\s*,\s*/)];

export function renderSession(app, mode, secsStr) {
  const secs = secsStr.split(',');
  if (!MODES[mode] && mode !== 'repaso' && mode !== 'zufall') { location.hash = '#/vocabulario'; return; }
  if (mode === 'juego') return memory(app, secsStr);
  const items = pick(mode, secs);
  if (!items.length) {
    app.append(h('section', { class: 'panel' }, h('p', {}, 'Hier gibt es gerade nichts zu üben. 🎉'), h('a', { class: 'btn', href: '#/vocabulario' }, 'Zurück')));
    return;
  }
  if (mode === 'kennen') return flashcards(app, items);

  const queue = items.map((v) => ({ v, retry: false }));
  const total = items.length;
  let firstRight = 0, xpSum = 0, n = 0;
  const missed = [];
  const results = items.map(() => null);
  enterFocus();

  const next = () => {
    app.replaceChildren();
    if (!queue.length) return summary();
    const { v, retry } = queue.shift();
    // Bei Wiederholung: sichere Wörter (ab Fach 2) tippen, sonst auswählen
    const m = (mode === 'repaso' || mode === 'zufall') ? ((state.vocab[v.id]?.[0] ?? 0) >= 2 && !v.mc ? 'schreiben' : 'erkennen') : mode;
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const body = h('div', { class: 'qbody' });
    const bar = actionBar();
    let answered = false;

    const finish = (ok, hint, kindMsg) => {
      answered = true;
      body.querySelectorAll('button, input').forEach((b) => { b.disabled = true; });
      if (!retry) {
        results[n] = ok ? (hint ? 'hint' : 'ok') : 'bad';
        n++;
        const review = vocabResult(v.id, ok);
        const xp = recordAnswer({ topic: null, correct: ok, hint, review });
        xpSum += xp;
        if (ok) firstRight++; else missed.push(v);
      }
      if (!ok && !retry) queue.push({ v, retry: true });
      save();
      fb.className = 'feedback ' + (ok ? (hint ? 'hint' : 'ok') : 'bad');
      fill(fb, 
        h('p', {}, ok ? (hint ? kindMsg : '¡Correcto!') : 'Richtig ist:', ' ', h('b', {}, v.es), ' = ', v.de),
        !ok ? h('p', { class: 'small muted' }, retry ? 'Merk es dir gut – morgen kommt es wieder.' : 'Das Wort kommt am Ende dieser Runde noch einmal.') : null,
      );
      const go = nextButton(queue.length ? 'Weiter' : 'Zum Ergebnis', next);
      bar.set(go);
      go.focus();
      qhead.replaceWith(qhead = makeHead());
    };

    if (m === 'erkennen') {
      let pool = VOCAB.filter((x) => x.sec === v.sec && x.id !== v.id && x.de !== v.de);
      if (pool.length < 3) pool = VOCAB.filter((x) => x.id !== v.id && x.de !== v.de && (x.type === v.type || x.sec === v.sec));
      const opts = shuffle([v.de, ...shuffle(pool).slice(0, 3).map((x) => x.de)]);
      body.append(h('div', { class: 'options' }, opts.map((o) => h('button', {
        class: 'opt', onclick: (e) => {
          if (answered) return;
          const ok = o === v.de;
          e.currentTarget.classList.add(ok ? 'right' : 'wrong');
          if (!ok) [...body.querySelectorAll('.opt')].find((b) => b.textContent === v.de)?.classList.add('right');
          finish(ok, false);
        },
      }, o))));
    } else {
      const input = h('input', { type: 'text', class: 'answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Spanisches Wort' });
      const submit = () => {
        if (answered) return;
        const r = checkTyped(input.value, answersFor(v), { needArticle: true });
        if (r.empty) { emptyHint(input); return; }
        input.classList.add(r.ok ? 'right' : 'wrong');
        finish(r.ok, r.hint, r.kind === 'article' ? 'Fast! Lerne Substantive immer mit Artikel:' : 'Fast! Achte auf Akzente und ñ:');
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
      body.append(h('div', { class: 'typed' }, input,
        h('button', { class: 'btn primary', onclick: submit }, 'Prüfen'),
        h('button', { class: 'btn', onclick: () => { if (!answered) { input.classList.add('wrong'); finish(false, false); } } }, 'Weiß ich nicht')),
        accentBar(input));
      setTimeout(() => input.focus(), 30);
    }

    bar.set(...liftActions(body));
    const makeHead = () => quizHead({
      back: '#/vocabulario', line: 'V',
      title: mode === 'repaso' ? 'Repaso: fällige Vokabeln' : mode === 'zufall' ? `Repetir: ${TYPES.find((x) => x.id === secs[0])?.label || 'Alles'} (Band 1)` : `${MODES[mode].es}: ${secs.map(secTitle).join(', ')}`,
      counter: retry ? 'Noch einmal' : `Wort ${Math.min(n + (answered ? 0 : 1), total)} von ${total}`,
      results, current: retry || answered ? -1 : n, xp: xpSum,
    });
    let qhead = makeHead();
    app.append(qhead, bar.el);
    app.insertBefore(h('section', { class: 'panel quiz' },
      m === 'erkennen' ? task('¿Qué significa?', 'Was bedeutet das?') : task('Escribe en español.', 'Schreibe auf Spanisch.'),
      h('p', { class: 'word' }, m === 'erkennen' ? v.es : v.de),
      body, fb,
    ), bar.el);
  };

  const summary = () => {
    exitFocus();
    const pct = n ? Math.round((firstRight / n) * 100) : 0;
    app.append(h('section', { class: 'panel' },
      h('h1', {}, pct >= 80 ? '¡Muy bien!' : pct >= 60 ? 'Fast geschafft' : '¡Sigue así!'),
      h('p', { class: 'big-num' }, `${firstRight} / ${n}`, h('small', {}, ' beim ersten Versuch richtig')),
      h('p', {}, `+${xpSum} XP`),
      missed.length ? h('div', {}, h('h3', {}, 'Diese Wörter kommen morgen wieder:'),
        h('ul', { class: 'wordlist' }, missed.map((v) => h('li', {}, h('b', {}, v.es), ' – ', v.de)))) : null,
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => { app.replaceChildren(); renderSession(app, mode, secsStr); } }, 'Noch eine Runde'),
        h('a', { class: 'btn', href: '#/vocabulario' }, 'Zur Übersicht')),
    ), jetztFooter());
  };

  next();
}

function flashcards(app, items) {
  let i = 0;
  enterFocus();
  const show = () => {
    app.replaceChildren();
    if (i >= items.length) {
      exitFocus();
      app.append(h('section', { class: 'panel' }, h('h2', {}, '¡Listo! Fertig.'),
        h('p', {}, 'Jetzt teste dich: Beim Erkennen und Schreiben bekommst du Punkte und die Wörter wandern durch den Karteikasten.'),
        h('div', { class: 'row' },
          h('a', { class: 'btn primary', href: location.hash.replace('/kennen/', '/erkennen/') }, '👀 Erkennen'),
          h('a', { class: 'btn', href: '#/vocabulario' }, 'Zur Übersicht'))));
      return;
    }
    const v = items[i];
    const card = h('button', { class: 'flash', 'aria-live': 'polite', onclick: () => card.classList.toggle('flipped') },
      h('span', { class: 'front' }, v.es), h('span', { class: 'back' }, v.de));
    const bar = actionBar();
    bar.set(
      h('button', { class: 'btn', onclick: () => { items.push(v); i++; show(); } }, '↻ Später nochmal'),
      h('button', { class: 'btn primary', onclick: () => { i++; show(); } }, '✓ Weiß ich'));
    app.append(
      quizHead({ back: '#/vocabulario', line: 'V', title: 'Conocer: Karteikarten', counter: `Karte ${i + 1} von ${items.length}`,
        results: items.map((_, k) => (k < i ? 'ok' : null)), current: i }),
      h('section', { class: 'panel quiz' },
        h('p', { class: 'muted small' }, 'Tippe auf die Karte, um sie umzudrehen.'),
        card),
      bar.el);
  };
  show();
}

// Memory: 6 Paare, spanisch ↔ deutsch. Kein Karteikasten, nur ein Bonus-Punkt-Block am Ende.
function memory(app, secsStr) {
  const raw = secsStr.startsWith('zufall-') ? zufallOf(secsStr.slice(7)) : VOCAB.filter((v) => secsStr.split(',').includes('todo') || secsStr.split(',').includes(v.sec));
  const seen = new Set();
  const words = shuffle(raw.filter((v) => !v.mc && v.es.length <= 22 && v.de.length <= 26 && !seen.has(v.de) && seen.add(v.de))).slice(0, 6);
  if (words.length < 3) {
    app.append(h('section', { class: 'panel' }, h('p', {}, 'Dafür gibt es noch nicht genug Wörter.'), h('a', { class: 'btn', href: '#/vocabulario' }, 'Zurück')));
    return;
  }
  enterFocus();
  const cards = shuffle(words.flatMap((v) => [{ v, side: 'es', t: v.es }, { v, side: 'de', t: v.de }]));
  let open = [], found = 0, moves = 0, lock = false;
  const counter = h('span', {}, '');
  const grid = h('div', { class: 'memgrid' });
  const upd = () => { counter.textContent = `Züge: ${moves} · Paare: ${found} von ${words.length}`; };
  const btns = cards.map((c) => {
    const b = h('button', { class: 'memcard', 'aria-label': 'Karte' }, h('span', {}, '?'));
    b.addEventListener('click', () => {
      if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
      b.classList.add('up'); b.firstChild.textContent = c.t; open.push([b, c]);
      if (open.length < 2) return;
      moves++; lock = true;
      const [[b1, c1], [b2, c2]] = open; open = [];
      if (c1.v === c2.v && c1.side !== c2.side) {
        b1.classList.add('done'); b2.classList.add('done'); found++; lock = false; upd();
        if (found === words.length) finish();
      } else {
        upd();
        setTimeout(() => { [b1, b2].forEach((x) => { x.classList.remove('up'); x.firstChild.textContent = '?'; }); lock = false; }, 1000);
      }
    });
    return b;
  });
  grid.append(...btns);
  const finish = () => {
    exitFocus();
    const xp = recordAnswer({ topic: null, correct: true, hint: moves > words.length * 3, review: false });
    save();
    app.append(h('section', { class: 'panel' },
      h('h1', {}, '¡Todos los pares!'),
      h('p', { class: 'big-num' }, `${moves} Züge`, h('small', {}, ` für ${words.length} Paare (besser geht es mit ${words.length})`)),
      h('p', {}, `+${xp} XP`),
      h('ul', { class: 'wordlist' }, words.map((v) => h('li', {}, h('b', {}, v.es), ' – ', v.de))),
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => { app.replaceChildren(); memory(app, secsStr); } }, 'Noch eine Runde'),
        h('a', { class: 'btn', href: '#/vocabulario' }, 'Zur Übersicht'))));
  };
  upd();
  app.append(
    quizHead({ back: '#/vocabulario', line: 'V', title: 'Jugar: Memory', counter: '', results: [], current: -1 }),
    h('section', { class: 'panel quiz' }, task('Encuentra los pares.', 'Finde zu jedem spanischen Wort die deutsche Bedeutung.'), h('p', { class: 'muted small' }, counter), grid));
}
