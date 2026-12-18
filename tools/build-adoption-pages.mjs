#!/usr/bin/env node
// =============================================================================
// The adoption pages: one for every investigation and activity
// -----------------------------------------------------------------------------
//   node tools/build-adoption-pages.mjs           write the pages
//   node tools/build-adoption-pages.mjs --check   fail when a page is not what this writes
//
// Roadmap II Prompt 76 (ADOPTION.md). An instructor deciding whether to use an
// investigation needs one page that says what it is, who it is for, how long it
// takes, what a student must already know, what is marked for them and what is
// not, and how to hand it out. Every fact on those pages is read from the same
// sources the Library reads (library/library.json, written by
// tools/build-library.mjs) and from the lesson, guide and activity files
// themselves; nothing is typed here except the words around the facts.
//
//   teaching/investigation/<id>/index.html   one per investigation (the Library's count)
//   teaching/activity/<id>/index.html        one per activity (3)
//   teaching/find/index.html                 the index, with its filters
//   teaching/alignment/index.html            the textbook alignment, by chapter
//   teaching/adopt/index.html                the adopter's guide (Prompt 114)
//
// The pages are static HTML: both languages, written as the shell writes them
// (css/shell.css shows the one the page's <html lang> names), so a page costs
// no JavaScript beyond the shell's own and no route is made heavier by a new
// one. The index loads one small module for its filters (js/teach/find.js).
//
// What is public here is what the instructor materials already say in public
// words: the topic, the placement, the knowledge a student arrives with and the
// wrong turns students take. The worked answers, the expected values and the
// keys stay in the encrypted instructor bundle, behind the passphrase
// (instructors/); this file never reads the passphrase and never writes that
// bundle.
// =============================================================================

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { previewRoute } from '../js/library/format.js';
import {
  reportCaveat,
  statusStatement,
} from '../js/instructorCartridgeText.js';
import { withShell } from './shell.mjs';
import { withPolicy } from './csp.mjs';
import { withPreload } from './modulepreload.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/**
 * The minutes of a duration as numbers: "5" when the bounds are equal and
 * "5–10" otherwise. The one formatter every generated page that prints a
 * duration uses, so a single-length activity never prints "5–5". (The Library
 * card's own wording, js/library/card.js, already handles equal bounds.)
 */
export const minutesOf = d =>
  !d ? '' : d.min === d.max ? `${d.max}` : `${d.min}–${d.max}`;

const load = rel => import(pathToFileURL(path.join(ROOT, rel)).href);
const readJson = rel => JSON.parse(readFileSync(path.join(ROOT, rel), 'utf8'));

const { shortRoute } = await load('js/assignments/shortRoute.js');
// The editorial time bands (Prompt 174): the table the Library's length facet
// and the printable activity list read, so a band cannot be one thing here and
// another in the filter.
const TB = await load('js/data/instructorTimeBands.js');

export const BASE = 'teaching';
export const SITE = 'https://gravitas-sim.online';

const html = s =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Both languages, as the shell writes them. `same` marks text with no translation. */
const bi = ({ en, es }, { same = false } = {}) =>
  same
    ? `<span class="gs-en">${html(en)}</span><span class="gs-es" lang="en">${html(en)}</span>`
    : `<span class="gs-en">${html(en)}</span><span class="gs-es" lang="es">${html(es ?? en)}</span>`;
const plain = ({ en, es }) => (en === es ? html(en) : bi({ en, es }));

/** The words around the facts. */
const W = {
  crumbTeach: ['Teach', 'Enseñar'],
  crumbFind: ['Find content to teach', 'Encontrar contenido para enseñar'],
  eyebrowInv: [
    'Adoption page: investigation',
    'Página de adopción: investigación',
  ],
  eyebrowAct: [
    'Adoption page: classroom activity',
    'Página de adopción: actividad de clase',
  ],
  glance: ['At a glance', 'De un vistazo'],
  format: ['Where it runs', 'Dónde se ejecuta'],
  level: ['Written for', 'Escrita para'],
  courseLevel: ['Course it suits', 'Curso al que se ajusta'],
  textbook: ['Textbook', 'Libro de texto'],
  time: ['Time', 'Tiempo'],
  minutes: ['minutes', 'minutos'],
  bandLabel: ['Time band', 'Franja de tiempo'],
  band_short: ['short', 'corta'],
  band_medium: ['medium', 'media'],
  band_long: ['long', 'larga'],
  depth_core: ['core depth', 'profundidad básica'],
  depth_quantitative: ['quantitative depth', 'profundidad cuantitativa'],
  depth_advanced: ['advanced depth', 'profundidad avanzada'],
  bandStatement: [TB.STATEMENT.en, TB.STATEMENT.es],
  objectivesMap: [
    'To map these to your own course outcomes, write them as course objectives in the course builder and add your outcomes there: the printable activity list prints the matrix of outcomes against the items. The mapping is yours; it is not evidence that students attained an outcome.',
    'Para asociarlos con los resultados de su propio curso, escríbalos como objetivos del curso en el constructor de cursos y añada allí sus resultados: la lista de actividades imprimible imprime la matriz de resultados contra los elementos. La asociación es suya; no es evidencia de que el estudiantado alcanzara un resultado.',
  ],
  alignOnly: [
    'OpenStax Astronomy 2e is the only textbook aligned here. Another is added only when it has a public table of contents that can be cited; none has been checked yet.',
    'OpenStax Astronomy 2e es el único libro de texto alineado aquí. Se añadirá otro solo cuando tenga una tabla de contenidos pública que pueda citarse; todavía no se ha comprobado ninguno.',
  ],
  math: ['Mathematics asked', 'Matemáticas que se piden'],
  calc: ['Arithmetic', 'Aritmética'],
  subjects: ['Subjects', 'Temas'],
  steps: ['Steps', 'Pasos'],
  about: ['about', 'unos'],
  stepsLower: ['steps', 'pasos'],
  offline: ['Offline', 'Sin conexión'],
  start: ['Open it', 'Abrirla'],
  preview: ['Preview as a student', 'Vista previa como estudiante'],
  previewNote: [
    'Opens it clean, from the first step, and reads and writes none of the progress saved in this browser.',
    'La abre limpia, desde el primer paso, y no lee ni escribe nada del progreso guardado en este navegador.',
  ],
  previewGuide: [
    'This opens it as a student would, with a banner that says it is a preview. It reads none of the progress saved in this browser and writes none.',
    'La abre como la vería un estudiante, con un aviso de que es una vista previa. No lee ni escribe nada del progreso guardado en este navegador.',
  ],
  objectives: [
    'What students will be able to do',
    'Lo que el estudiantado podrá hacer',
  ],
  prereq: ['Before this', 'Antes de esto'],
  prereqDeclared: [
    'Investigations to have done first',
    'Investigaciones previas',
  ],
  prereqNone: [
    'None declared: it can be opened cold.',
    'Ninguna declarada: puede abrirse sin más.',
  ],
  prereqStated: [
    'What students should already know',
    'Lo que el estudiantado debería saber ya',
  ],
  prereqStatedNone: [
    'The instructor materials state none.',
    'Los materiales docentes no indican ninguno.',
  ],
  outline: ['The steps', 'Los pasos'],
  outlineNote: [
    'In order, with what each asks of a student. Deeper steps are laid in only at the depth a student chooses.',
    'En orden, con lo que cada uno pide. Los pasos más profundos solo se añaden en la profundidad que elige el estudiante.',
  ],
  depthCore: ['core', 'principal'],
  depthQuant: ['quantitative', 'cuantitativo'],
  depthAdv: ['advanced', 'avanzado'],
  instruments: [
    'Instruments students use',
    'Instrumentos que usa el estudiantado',
  ],
  instrumentsNone: [
    'No instrument beyond the simulation itself.',
    'Ningún instrumento aparte de la propia simulación.',
  ],
  datasets: ['Data it uses', 'Datos que usa'],
  datasetsNone: [
    'No measured dataset: it runs on worlds the simulation builds.',
    'Ningún conjunto de datos medidos: funciona con mundos que construye la simulación.',
  ],
  license: ['License', 'Licencia'],
  credit: ['Credit', 'Crédito'],
  cite: ['Cite', 'Citar'],
  wrong: ['Common wrong turns', 'Errores frecuentes'],
  wrongNote: [
    'What students most often get wrong here, from the instructor materials. What to say to them, and the answers, are in the materials behind the passphrase.',
    'Lo que el estudiantado suele hacer mal aquí, según los materiales docentes. Qué decirles, y las respuestas, están en los materiales protegidos con contraseña.',
  ],
  wrongNone: [
    'The instructor materials do not list wrong turns for this one yet.',
    'Los materiales docentes aún no recogen errores frecuentes para esta.',
  ],
  englishOnly: ['In English only.', 'Solo en inglés.'],
  access: ['Accessibility', 'Accesibilidad'],
  accessMore: [
    'The accessibility statement, with what was tested and how:',
    'La declaración de accesibilidad, con lo que se probó y cómo:',
  ],
  scoring: ['What is marked, and what is not', 'Qué se califica y qué no'],
  scoreAuto: ['Checked automatically', 'Se comprueban automáticamente'],
  scoreJudge: ['Needs your judgment', 'Requiere su criterio'],
  scoreRecord: ['Recorded, not marked', 'Se registran, no se califican'],
  scoreNote: [
    'A choice or a number is checked against the answer; a written answer is shown to you with the points to look for, never graded by the page.',
    'Una opción o un número se compara con la respuesta; una respuesta escrita se le muestra con los puntos que conviene buscar, y la página nunca la califica.',
  ],
  scoreGuide: [
    'Answers typed in the workspace are checked against the data when the student submits them; choices that are predictions are recorded and answered by a later step.',
    'Las respuestas escritas en el espacio de trabajo se comprueban con los datos al enviarlas; las opciones que son predicciones se registran y las responde un paso posterior.',
  ],
  assign: ['Hand it out', 'Cómo repartirla'],
  addCourse: ['Add it to a course', 'Añadirla a un curso'],
  assignBuilder: [
    'Make an activity from it',
    'Crear una actividad a partir de ella',
  ],
  assignBuilderNote: [
    'Choose steps, add a note and a roster name, and share one link; results come back as a token you can review.',
    'Elija pasos, añada una nota y un nombre de grupo, y comparta un enlace; los resultados vuelven como una ficha que puede revisar.',
  ],
  shortRoute: ['Short route', 'Ruta corta'],
  shortRouteNote: [
    'A default short route the activity builder derives from the steps: a prediction, a measurement, a number, a choice and an explanation, with whatever they need. The time is an estimate from the step types, not a measured class time.',
    'Una ruta corta predeterminada que el constructor de actividades deriva de los pasos: una predicción, una medición, un número, una opción y una explicación, con lo que necesiten. El tiempo es una estimación según los tipos de paso, no un tiempo medido en clase.',
  ],
  assignNone: [
    'This one is handed out as its own link, from the lab it runs in.',
    'Esta se reparte con su propio enlace, desde el laboratorio donde se ejecuta.',
  ],
  templates: ['Ready-made cuts', 'Cortes ya preparados'],
  embed: ['Embed a figure', 'Insertar una figura'],
  embedNote: [
    'An interactive figure of a world this investigation uses, for your own course page. Paste the markup; the figure remembers nothing and sends nothing.',
    'Una figura interactiva de un mundo que usa esta investigación, para la página de su curso. Pegue el código; la figura no recuerda ni envía nada.',
  ],
  embedNone: [
    'It runs in a lab of its own, which has no embeddable figure. The figure builder makes one from any simulation state:',
    'Se ejecuta en un laboratorio propio, sin figura insertable. El constructor de figuras la hace a partir de cualquier estado de la simulación:',
  ],
  embedBuilder: ['Open the figure builder', 'Abrir el constructor de figuras'],
  materials: ['Instructor materials', 'Materiales docentes'],
  materialsNote: [
    'The instructor notes with the answer key is behind the instructor passphrase. The topic, placement, prior knowledge and wrong turns above are the public part.',
    'Las notas docentes con las respuestas está protegida con la contraseña docente. El tema, la ubicación, los conocimientos previos y los errores frecuentes de arriba son la parte pública.',
  ],
  materialsKey: [
    'Where the key is: on this investigation’s card on the instructor resources page, under “Answer Key” and “Instructor Guide”. An activity cut from it asks the same questions, so the same key applies. The page explains how to ask for the passphrase.',
    'Dónde está la clave: en la tarjeta de esta investigación de la página de recursos para docentes, en «Answer Key» e «Instructor Guide». Una actividad recortada de ella hace las mismas preguntas, así que sirve la misma clave. La página explica cómo pedir la frase de acceso.',
  ],
  actKey: [
    'Where the key is: each investigation’s card on the instructor resources page holds its answer key and teaching notes, and an activity cut from it uses the same key. The page explains how to ask for the passphrase.',
    'Dónde está la clave: la tarjeta de cada investigación en la página de recursos para docentes tiene su clave de respuestas y sus notas docentes, y una actividad recortada de ella usa la misma clave. La página explica cómo pedir la frase de acceso.',
  ],
  materialsLink: [
    'Open the instructor resources',
    'Abrir los recursos para docentes',
  ],
  placement: ['Where it fits', 'Dónde encaja'],
  topic: ['What it is about', 'De qué trata'],
  back: ['Back to Teach', 'Volver a Enseñar'],
  movedHeading: ['Where it went', 'Adónde fue'],
  movedNote: [
    'This investigation was retired and its steps moved into another. The link below still opens, on that investigation, with a line saying so. Answers saved under the old steps stay readable as an earlier version, and activities and course pins made before are told that the investigation moved.',
    'Esta investigación se retiró y sus pasos pasaron a otra. El enlace de abajo sigue abriéndose, en esa investigación, con una línea que lo dice. Las respuestas guardadas con los pasos antiguos siguen siendo legibles como de una versión anterior, y las actividades y los anclajes de curso hechos antes reciben el aviso de que la investigación se movió.',
  ],
  movedOpen: [
    'Open the investigation it moved into',
    'Abrir la investigación a la que pasó',
  ],
  yes: ['Yes', 'Sí'],
  afterInstall: [
    'Yes, once its data package has been installed from the catalog (it stays in the browser).',
    'Sí, una vez instalado su paquete de datos desde el catálogo (se queda en el navegador).',
  ],
  offYes: [
    'Yes: after Gravitas has been opened once, it works without a network.',
    'Sí: después de abrir Gravitas una vez, funciona sin red.',
  ],
  offOptional: [
    'Yes, once the lab has been opened online once; the lab is saved on the device.',
    'Sí, una vez abierto el laboratorio con conexión; el laboratorio queda guardado en el dispositivo.',
  ],
  actFormats: ['The formats', 'Los formatos'],
  actQuestion: ['The question it asks', 'La pregunta que plantea'],
  actFrom: ['Cut from this investigation', 'Sacada de esta investigación'],
  actTeaching: ['Notes for the class', 'Notas para la clase'],
  readMore: [
    'Everything for this activity is on its investigation page.',
    'Todo lo de esta actividad está en la página de su investigación.',
  ],
  progress: ['(progress-free)', '(sin progreso)'],
  typeRead: ['Read', 'Leer'],
  typePredict: ['Predict', 'Predecir'],
  typeQuestion: ['Question', 'Pregunta'],
  typeMeasure: ['Measure', 'Medir'],
  typeExplore: ['Explore', 'Explorar'],
  typeInstrument: ['Instrument', 'Instrumento'],
  typeDo: ['Do, in the workspace', 'Hacer, en el espacio de trabajo'],
  typeAnswer: ['Answer, checked', 'Responder, se comprueba'],
  typeChoose: ['Choose', 'Elegir'],
  mathNone: ['none', 'ninguna'],
  mathArithmetic: ['arithmetic', 'aritmética'],
  mathAlgebra: ['algebra', 'álgebra'],
  mathLogarithms: ['logarithms', 'logaritmos'],
  clSurvey: [
    'A survey course for non-majors',
    'Un curso general para quienes no estudian ciencias',
  ],
  clMajors: [
    'An introductory course for science majors',
    'Un curso introductorio para estudiantes de ciencias',
  ],
  clUpper: ['An upper-division course', 'Un curso de nivel avanzado'],
  chapter: ['chapter', 'capítulo'],
  section: ['section', 'sección'],
  tbNote: [
    'OpenStax Astronomy 2e, free to read and to adopt.',
    'OpenStax Astronomy 2e, de lectura y adopción libres.',
  ],
  tbNone: ['Not tied to a chapter.', 'No está ligada a un capítulo.'],
  filterTitle: ['Find something to teach', 'Encontrar algo que enseñar'],
  fLevel: ['Level', 'Nivel'],
  fFormat: ['Where it runs', 'Dónde se ejecuta'],
  fTime: ['Time', 'Tiempo'],
  fMath: ['Mathematics', 'Matemáticas'],
  fSubject: ['Subject', 'Tema'],
  fChapter: ['Textbook chapter', 'Capítulo del libro'],
  fData: ['Kind of data', 'Tipo de datos'],
  fOffline: ['Offline', 'Sin conexión'],
  fCourse: ['Course level', 'Nivel del curso'],
  fAny: ['Any', 'Cualquiera'],
  fOfflineOnly: ['Works offline', 'Funciona sin conexión'],
  fNoData: ['No measured data', 'Sin datos medidos'],
  fClear: ['Clear the filters', 'Quitar los filtros'],
  fFilters: ['Filters', 'Filtros'],
  fCount: ['shown', 'mostradas'],
  fOf: ['of', 'de'],
  fEmpty: [
    'Nothing matches. Clear a filter.',
    'Nada coincide. Quite algún filtro.',
  ],
  fName: ['Investigation or activity', 'Investigación o actividad'],
  fPage: ['Adoption page', 'Página de adopción'],
  findLede: [
    'One page for every investigation and classroom activity: who it is for, how long it takes, what students must know, what is marked, and how to hand it out. Filter by level, format, time, mathematics, subject, textbook chapter, kind of data and whether it works offline.',
    'Una página para cada investigación y actividad de clase: a quién va dirigida, cuánto dura, qué debe saber el estudiantado, qué se califica y cómo repartirla. Filtre por nivel, formato, tiempo, matemáticas, tema, capítulo del libro, tipo de datos y si funciona sin conexión.',
  ],
  kindInv: ['Investigation', 'Investigación'],
  kindAct: ['Activity', 'Actividad'],
};
const w = key => bi({ en: W[key][0], es: W[key][1] });
const wt = key => ({ en: W[key][0], es: W[key][1] });

/**
 * A band in words, with its minutes: "medium, 30–50 min".
 * @param {string} band - short, medium or long
 */
const bandText = band => {
  const r = TB.BANDS[band];
  return bi({
    en: `${W[`band_${band}`][0]}, ${r.lo}–${r.hi} min`,
    es: `${W[`band_${band}`][1]}, ${r.lo}–${r.hi} min`,
  });
};

/**
 * What an adoption page says of time beyond the declared minutes: the band at
 * each depth the investigation offers, or the band of an activity or guide's
 * minutes, and always the statement that it is an editorial estimate.
 */
function bandCell(id, entry, lesson) {
  const row = lesson && TB.LESSON_BANDS[id];
  const bands = row
    ? Object.entries(row)
        .map(
          ([depth, band]) => `${bi(wt(`depth_${depth}`))}: ${bandText(band)}`
        )
        .join('; ')
    : entry.duration
      ? bandText(TB.bandOfMinutes(entry.duration.max))
      : '';
  return `${bi(wt('bandLabel'))}: ${bands}<br><span class="ad-type" id="ad-band-note">${bi(wt('bandStatement'))}</span>`;
}

const MATH_KEY = {
  none: 'mathNone',
  arithmetic: 'mathArithmetic',
  algebra: 'mathAlgebra',
  logarithms: 'mathLogarithms',
};
const CL_KEY = { survey: 'clSurvey', majors: 'clMajors', upper: 'clUpper' };

/** Kinds of measured data a pack manifest may carry, for the filter. */
const DATA_KIND = {
  'light-curve': 'time-series',
  strain: 'time-series',
  spectrum: 'spectrum',
  catalog: 'table',
  'system-parameters': 'table',
  'rotation-curve': 'table',
  'model-grid': 'model',
  image: 'image',
};
export const DATA_KINDS = [
  'time-series',
  'spectrum',
  'table',
  'model',
  'image',
];
const DATA_KIND_WORDS = {
  'time-series': ['A time series', 'Una serie temporal'],
  spectrum: ['A spectrum', 'Un espectro'],
  table: ['A table of values', 'Una tabla de valores'],
  model: ['A model grid', 'Una malla de modelos'],
  image: ['An image', 'Una imagen'],
};

const STYLE = `<style>
      /* Local to the adoption pages (ADOPTION.md). */
      .ad-facts { display: grid; grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr)); gap: var(--space-3) var(--space-5); margin: var(--space-5) 0; }
      .ad-facts dt { font-size: var(--text-2xs); letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); }
      .ad-facts dd { margin: 0 0 var(--space-2); }
      .ad-actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin: var(--space-4) 0; }
      .ad-steps { padding-left: var(--space-6); }
      .ad-steps li { margin-bottom: var(--space-2); }
      .ad-type { color: var(--text-secondary); font-size: var(--text-sm); }
      .ad-deeper { font-size: var(--text-sm); color: var(--text-secondary); }
      .ad-embed pre { overflow-x: auto; padding: var(--space-3); background: var(--surface-2); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); font-size: var(--text-sm); }
      .ad-find { display: grid; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); gap: var(--space-3); margin: var(--space-4) 0; }
      .ad-find label { display: flex; flex-direction: column; gap: var(--space-1); font-size: var(--text-sm); }
      .ad-crumb { font-size: var(--text-sm); margin: 0 0 var(--space-3); }
      .ad-crumb a { display: inline-block; padding: 5px 0; }
      section[aria-labelledby="assign-h"] li { padding: 4px 0; line-height: 1.75; }
      section[aria-labelledby="assign-h"] li a ~ a { display: inline-block; padding: 4px 0; }
      .ad-back a { display: inline-block; padding: 4px 0; margin-top: var(--space-3); }
      .ad-hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-4); align-items: start; }
      .ad-hero img { display: none; width: 100%; height: auto; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); }
      @media (min-width: 768px) { .ad-hero { grid-template-columns: minmax(0, 1fr) minmax(0, 17rem); gap: var(--space-6); } .ad-hero img { display: block; } }
      .ad-facts { grid-template-columns: minmax(0, 1fr); gap: 0; border-top: 1px solid var(--border-subtle); }
      .ad-facts > div { padding: var(--space-2) 0; border-bottom: 1px solid var(--border-subtle); }
      @media (min-width: 768px) { .ad-facts > div { display: grid; grid-template-columns: minmax(7rem, 11rem) minmax(0, 1fr); gap: var(--space-3); } }
      .ad-facts dt { align-self: baseline; }
      .ad-facts dd { margin-bottom: 0; }
      .ad-facts dd { margin: 0; }
      @media (min-width: 901px) { .ad-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--space-6); } }
      .ad-toc ul { display: flex; flex-wrap: wrap; gap: 0 var(--space-5); list-style: none; padding: 0; margin: 0 0 var(--space-4); }
      .ad-toc a { display: inline-block; padding: var(--space-3) 0; }
      #outline-h ~ .ad-steps li { padding-bottom: var(--space-2); border-bottom: 1px solid var(--border-subtle); }
    </style>`;

const pageHtml = ({
  file,
  title,
  description,
  eyebrow,
  lede,
  lead = '',
  art = '',
  body,
  script,
  root = 'main',
  style = '',
  crumb = `<a href="/teaching/">${w('crumbTeach')}</a> / <a href="/teaching/find/">${w('crumbFind')}</a>`,
}) => {
  const url = `${SITE}/${path.dirname(file)}/`;
  // The tab title follows the page's language like the rest of it (P81 T-1):
  // the script below sets it from the language the browser chose and again
  // when the reader switches.
  const titles = JSON.stringify({
    en: `${title.en} | Gravitas`,
    es: `${title.es ?? title.en} | Gravitas`,
  }).replace(/</g, '\\u003c');
  const retitled = script.replace(
    /\n {6}(const refresh = mountFind\(\);\n {6})?mountShell\(\{ onLanguage: (.*?) \}\);/,
    (_, setup = '', handler) =>
      `\n      const titles = ${titles};\n      const retitle = () => {\n        document.title =\n          titles[document.documentElement.lang === 'es' ? 'es' : 'en'];\n      };\n      retitle();\n      ${setup}mountShell({\n        onLanguage: ${
        handler === '() => {}'
          ? 'retitle'
          : `() => {\n          retitle();\n          ${handler.replace(/^\(\) => /, '')};\n        }`
      },\n      });`
  );
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${html(title.en)} | Gravitas</title>
    <meta name="description" content="${html(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${html(title.en)} | Gravitas" />
    <meta property="og:description" content="${html(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}/social-card.png" />
    <meta name="theme-color" content="#07080f" />
    <link rel="icon" href="/favicon.ico" />
    <link rel="stylesheet" href="/css/tokens.css" />
    <link rel="stylesheet" href="/css/styles.css" />
    <link rel="stylesheet" href="/css/components.css" />
    <link rel="stylesheet" href="/css/page.css" />
    ${STYLE}${style}
    <!-- shell:head -->
    <!-- /shell:head -->
  </head>
  <body class="doc-page">
    <!-- shell:header main=${root} -->
    <!-- /shell:header -->
    <main class="doc-main is-wide" id="main">
<!-- Generated by tools/build-adoption-pages.mjs. Do not edit by hand: node tools/build-adoption-pages.mjs -->
<p class="ad-crumb">${crumb}</p>
${
  art
    ? `<div class="doc-hero ad-hero">\n<div>\n<p class="doc-eyebrow">${eyebrow}</p>\n<h1>${title.html}</h1>\n<p class="doc-lede">${lede}</p>\n${lead}\n</div>\n${art}\n</div>`
    : `<div class="doc-hero">\n<p class="doc-eyebrow">${eyebrow}</p>\n<h1>${title.html}</h1>\n<p class="doc-lede">${lede}</p>\n${lead}\n</div>`
}
${body}
    </main>
    <!-- shell:footer -->
    <!-- /shell:footer -->
${retitled}  </body>
</html>
`;
};

/**
 * The page with the shell, its early module fetches and the policy written in,
 * as the repository holds it.
 */
const finish = (file, text) =>
  withPolicy(file, withPreload(file, withShell(file, text)));

// ----------------------------------------------------------------------------
// Sources
// ----------------------------------------------------------------------------

/** A source's own words, in this project's: its "pack" is a dataset package here. */
const nouns = t =>
  String(t ?? '')
    .replace(/\bpacks\b/g, 'dataset packages')
    .replace(/\bpack\b/g, 'dataset package');

const rowOf = (term, desc) => `<div><dt>${term}</dt><dd>${desc}</dd></div>`;
const section = (id, heading, inner) =>
  `<section aria-labelledby="${id}-h">\n<h2 id="${id}-h">${heading}</h2>\n${inner}\n</section>`;
/**
 * A labelled row of links to the headings of the sections given, in the order
 * they stand (the "On this page" row of the adopter's guide, written for every
 * page of more than a few sections). The ids are the sections' own.
 */
const contentsRow = (sections, { short = false } = {}) => {
  const links = sections
    .flatMap(t => [...String(t).matchAll(/<h2 id="([^"]+-h)">(.*?)<\/h2>/g)])
    .map(m => `<a href="#${m[1]}">${short ? m[2].split(':')[0] : m[2]}</a>`);
  return `<p id="toc-h"><strong>${bi({ en: 'On this page', es: 'En esta página' })}</strong></p>\n<nav class="ad-toc" aria-labelledby="toc-h">${list(links)}</nav>`;
};
const list = items =>
  `<ul>\n${items.map(i => `<li>${i}</li>`).join('\n')}\n</ul>`;
const ext = (url, text) => `<a href="${html(url)}">${html(text)}</a>`;

/** Which sandbox scenarios a lesson's steps build, by the registry's key. */
const scenariosOf = lesson => [
  ...new Set((lesson.steps || []).map(s => s.setup?.scenario).filter(Boolean)),
];

/** The pack manifest behind a dataset record, as {name, kind, license, credit, citations}. */
function packRecord(id) {
  const m = readJson(`data-packs/${id}.json`);
  return {
    id,
    name: { en: m.title, es: m.title },
    kind: DATA_KIND[m.dataType] ?? 'table',
    license: nouns(m.license?.statement),
    credit: nouns(m.credit),
    retrieved: m.retrieved ?? null,
    citations: (m.citations ?? m.source?.citations ?? []).map(c => ({
      text: nouns(c.text),
      url:
        c.url ??
        (c.doi
          ? `https://doi.org/${c.doi}`
          : c.bibcode
            ? `https://ui.adsabs.harvard.edu/abs/${c.bibcode}`
            : null),
    })),
  };
}

function catalogRecord(catalog, id) {
  const e = catalog.entries.find(x => x.id === id);
  if (!e) throw new Error(`catalog has no ${id}`);
  return {
    id,
    name: e.title,
    kind: 'time-series',
    license: nouns((e.licenses || []).map(l => l.license).join('; ')),
    credit: '',
    retrieved: null,
    citations: (e.citations || []).map(c => ({
      text: nouns(c.text),
      url: c.url ?? null,
    })),
  };
}

/** Everything the pages read, loaded once. */
async function sources() {
  const library = readJson('library/library.json');
  const curation = readJson('tools/library-curation.json');
  const { INVESTIGATIONS } = await load('js/data/investigations.js');
  const { INSTRUCTOR_CONTENT } = await load('js/data/instructorContent.js');
  const { MANIFEST } = await load('js/data/investigations/manifest.js');
  const { layDepth } = await load('js/investigations/depthPure.js');
  const { ACTIVITIES } = await load('js/data/activities.js');
  const { EN_ACTIVITIES } = await load('js/i18n/en.activities.js');
  const { ES_ACTIVITIES } = await load('js/i18n/es.activities.js');
  const { EN_LIBRARY } = await load('js/i18n/en.library.js');
  const { ES_LIBRARY } = await load('js/i18n/es.library.js');
  const { EN_TEACHING } = await load('js/i18n/en.teaching.js');
  const { ES_TEACHING } = await load('js/i18n/es.teaching.js');
  const { EN } = await load('js/i18n/en.js');
  const { ES } = await load('js/i18n/es.js');
  const { SCENARIO_INFO, scenarioId } = await load('js/data/scenarioInfo.js');
  const { rawWorldLink, SCENARIO_SEED } = await load('tools/build-library.mjs');
  const { parseSeed, formatSeed } = await load('js/rng.js');
  const { WIDGET_FAMILIES } = await load('js/composer/widgetIds.js');
  const catalog = readJson('catalog/catalog.json');
  const guideSets = [
    [
      'js/observatory/guides/exoplanet.js',
      'js/i18n/en.exoplanet.js',
      'js/i18n/es.exoplanet.js',
    ],
    [
      'js/observatory/guides/populations.js',
      'js/i18n/en.populations.js',
      'js/i18n/es.populations.js',
    ],
    [
      'js/lab3d/guides/curriculum.js',
      'js/i18n/en.lab3dGuides.js',
      'js/i18n/es.lab3dGuides.js',
    ],
    [
      'js/mission/lab/curriculum.js',
      'js/i18n/en.missionLabGuides.js',
      'js/i18n/es.missionLabGuides.js',
    ],
  ];
  const guides = new Map();
  for (const [file, en, es] of guideSets) {
    const mod = await load(file);
    const enCat = Object.values(await load(en))[0];
    const esCat = Object.values(await load(es))[0];
    for (const g of mod.GUIDES)
      guides.set(g.id, {
        guide: g,
        en: enCat,
        es: esCat,
        targets: mod.TARGETS ?? {},
      });
  }
  // The lessons' Spanish, laid over the English by index.
  const spanish = new Map();
  const depthOf = new Map();
  for (const l of INVESTIGATIONS) {
    const f = `js/data/investigations/es/${l.id}.js`;
    spanish.set(
      l.id,
      existsSync(path.join(ROOT, f)) ? (await load(f)).default : null
    );
    const d = `js/data/investigations/depth/${l.id}.js`;
    if (existsSync(path.join(ROOT, d))) {
      const steps = (await load(d)).default.steps;
      const df = `js/data/investigations/depth/es/${l.id}.js`;
      const words = existsSync(path.join(ROOT, df))
        ? (await load(df)).default.steps
        : [];
      depthOf.set(l.id, { steps, words });
    }
  }
  return {
    library,
    curation,
    INVESTIGATIONS,
    INSTRUCTOR_CONTENT,
    MANIFEST,
    layDepth,
    ACTIVITIES,
    EN_ACTIVITIES,
    ES_ACTIVITIES,
    EN_LIBRARY,
    ES_LIBRARY,
    EN_TEACHING,
    ES_TEACHING,
    EN,
    ES,
    SCENARIO_INFO,
    scenarioId,
    rawWorldLink,
    seed: formatSeed(parseSeed(SCENARIO_SEED)),
    WIDGET_FAMILIES,
    catalog,
    guides,
    spanish,
    depthOf,
  };
}

const lib = (S, key) => ({ en: S.EN_LIBRARY[key], es: S.ES_LIBRARY[key] });

// ----------------------------------------------------------------------------
// One investigation
// ----------------------------------------------------------------------------

/** The step list of a lesson at every depth: [{title, type, depth}]. */
function lessonOutline(S, lesson) {
  const es = S.spanish.get(lesson.id);
  const base = lesson.steps.map((s, i) => ({
    sid: s.sid,
    title: { en: s.title, es: es?.steps?.[i]?.title ?? s.title },
    type: s.type,
    kind: s.kind,
    depth: s.depth ?? 'core',
    tool: s.tool?.id ?? null,
  }));
  const deep = S.depthOf.get(lesson.id);
  if (!deep) return base;
  const laid = S.layDepth({ ...lesson, steps: lesson.steps }, deep.steps);
  const words = new Map(
    deep.steps.map((s, i) => [s.sid, deep.words[i]?.title])
  );
  return laid.steps.map(s => {
    const orig = base.find(b => b.sid === s.sid);
    return (
      orig ?? {
        sid: s.sid,
        title: { en: s.title, es: words.get(s.sid) ?? s.title },
        type: s.type,
        kind: s.kind,
        depth: s.depth,
        tool: s.tool?.id ?? null,
      }
    );
  });
}

const STEP_TYPE = {
  read: 'typeRead',
  predict: 'typePredict',
  question: 'typeQuestion',
  measure: 'typeMeasure',
  explore: 'typeExplore',
  ellipse: 'typeInstrument',
  wedges: 'typeInstrument',
  do: 'typeDo',
  answer: 'typeAnswer',
  choose: 'typeChoose',
};
const DEPTH_KEY = {
  core: 'depthCore',
  quantitative: 'depthQuant',
  advanced: 'depthAdv',
};

function guideOutline(S, g) {
  const t = (id, key) => ({
    en: g.en[`gd.${g.guide.id}.${id}.${key}`],
    es: g.es[`gd.${g.guide.id}.${id}.${key}`],
  });
  return g.guide.steps.map(s => {
    const title = t(s.id, 'title');
    return {
      sid: s.id,
      title: title.en ? title : { en: s.id, es: s.id },
      type: s.kind,
      kind:
        s.kind === 'answer'
          ? 'numeric'
          : s.kind === 'choose' && s.correct !== null
            ? 'choice'
            : null,
      depth: s.path === 'both' || !s.path ? 'core' : s.path,
      tool: null,
      go: s.go?.open ?? null,
    };
  });
}

/** Datasets an investigation uses: pack records, from what each source declares. */
function datasetsOf(S, rec, lesson, guide) {
  const out = new Map();
  const add = r => out.set(r.id, r);
  if (lesson) {
    for (const f of readdirSync(path.join(ROOT, 'data-packs'))) {
      const m = readJson(`data-packs/${f}`);
      if (m.compatible?.investigations?.includes(lesson.id))
        add(packRecord(m.id));
    }
    for (const s of scenariosOf(lesson))
      for (const id of S.curation.scenarioPacks?.[s] ?? []) add(packRecord(id));
    const notes = new Set(
      scenariosOf(lesson)
        .map(s => S.curation.scenarioNotes?.[s])
        .filter(Boolean)
    );
    return { packs: [...out.values()], notes: [...notes] };
  }
  const opens = [
    ...new Set(guide.guide.steps.map(s => s.go?.open).filter(Boolean)),
  ];
  for (const o of opens) {
    const target = guide.targets[o];
    if (!target) continue;
    if (target.install) add(catalogRecord(S.catalog, target.install));
    else if (target.fixture) {
      const pack = S.curation.datasets[target.fixture]?.pack;
      if (!pack)
        throw new Error(`curation: dataset ${target.fixture} names no pack`);
      add(packRecord(pack));
    }
  }
  return {
    packs: [...out.values()],
    notes: [],
    installs: opens.some(o => guide.targets[o]?.install),
  };
}

function datasetRow(p) {
  const cites = p.citations.length
    ? `<ul>${p.citations
        .map(c => `<li>${c.url ? ext(c.url, c.text) : html(c.text)}</li>`)
        .join('')}</ul>`
    : '';
  return `<tr><td>${html(p.name.en)}</td><td>${bi(wt2(DATA_KIND_WORDS[p.kind]))}</td><td>${html(p.license)}${p.credit ? `<br>${w('credit')}: ${html(p.credit)}` : ''}</td><td>${cites}</td></tr>`;
}
const wt2 = ([en, es]) => ({ en, es });

const OFFLINE = {
  lesson: 'offYes',
  observatory: 'offOptional',
  lab3d: 'offOptional',
  mission: 'offOptional',
};

function instrumentsOf(S, outline) {
  const ids = [
    ...new Set(
      outline
        .map(
          o =>
            o.tool ?? (['ellipse', 'wedges'].includes(o.type) ? o.type : null)
        )
        .filter(Boolean)
    ),
  ];
  const families = Object.entries(S.WIDGET_FAMILIES).filter(([, members]) =>
    ids.some(i => members.includes(i))
  );
  return { ids, families: families.map(([f]) => f) };
}

/** The page of a lesson that was retired into another: where it went, and nothing it no longer has. */
export function movedPage(S, entry) {
  const id = entry.id.replace('investigation:', '');
  const target = S.library.entries.find(e => e.id === entry.movedTo);
  const file = `${BASE}/investigation/${id}/index.html`;
  const title = entry.title;
  const body = [
    section(
      'moved',
      w('movedHeading'),
      `<p>${w('movedNote')}</p>\n<p><a class="ui-button is-primary" href="${html(entry.route)}">${w('movedOpen')}</a> <a href="/${BASE}/investigation/${entry.movedTo.replace('investigation:', '')}/">${plain(target.title)}</a></p>`
    ),
    `<p class="ad-back"><a href="/teaching/find/">${w('back')}</a></p>`,
  ].join('\n');
  const text = pageHtml({
    file,
    title: { en: title.en, es: title.es, html: plain(title) },
    description: `${title.en}: ${entry.summary.en}`,
    eyebrow: w('eyebrowInv'),
    lede: plain(entry.summary),
    body,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      // The page is written in both languages: show the one this browser chose.\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      mountShell({ onLanguage: () => {} });\n    </script>\n`,
  });
  return {
    file,
    html: finish(file, text),
    row: {
      id: entry.id,
      slug: id,
      kind: 'investigation',
      format: entry.format,
      title: entry.title,
      summary: entry.summary,
      level: entry.level,
      courseLevel: entry.courseLevel,
      length: null,
      duration: null,
      mathematics: entry.mathematics,
      subjects: entry.subjects || [],
      chapter: entry.textbook?.chapter ?? null,
      data: [],
      offline: true,
      url: `/${BASE}/investigation/${id}/`,
      counts: { steps: 0, auto: 0, judge: 0, record: 0 },
      datasets: [],
      instruments: [],
      movedTo: entry.movedTo,
    },
  };
}

function investigationPage(S, entry) {
  if (entry.movedTo) return movedPage(S, entry);
  const id = entry.id.replace('investigation:', '');
  const lesson = S.INVESTIGATIONS.find(l => l.id === id);
  const guide = S.guides.get(id);
  const ic = S.INSTRUCTOR_CONTENT[id];
  const es = S.spanish.get(id);
  const outline = lesson ? lessonOutline(S, lesson) : guideOutline(S, guide);
  const file = `${BASE}/investigation/${id}/index.html`;
  const title = entry.title;

  // Scoring
  const auto = outline.filter(
    o => o.kind === 'choice' || o.kind === 'numeric'
  ).length;
  const judge = outline.filter(o => o.kind === 'short').length;
  const record = lesson
    ? outline.filter(o => o.type === 'predict').length
    : outline.filter(o => o.type === 'choose' && o.kind === null).length;

  // Facts
  const tb = entry.textbook;
  const chapterTitle = S.curation.textbookChapters[String(tb?.chapter)];
  const tbText = tb
    ? `${bi(wt('tbNote'))} ${bi(wt('chapter'))} ${tb.chapter}${tb.section ? `, ${bi(wt('section'))} ${tb.section}` : ''}: <span lang="en">${html(chapterTitle)}</span>`
    : bi(wt('tbNone'));
  const subjects = (entry.subjects || [])
    .map(sid => S.library.subjects.find(x => x.id === sid))
    .filter(Boolean)
    .map(x => plain(x.label))
    .join(', ');
  const fmtWords = lib(S, `lib.format.${entry.format}`);
  const calc = lib(S, `lib.calculation.${entry.calculation}`);
  const durationText = minutesOf(entry.duration);
  const datasets = datasetsOf(S, entry, lesson, guide);
  const offlineKey = datasets.installs ? 'afterInstall' : OFFLINE[entry.format];
  const instr = instrumentsOf(S, outline);

  const facts = [
    rowOf(w('format'), plain(fmtWords)),
    rowOf(w('level'), plain(lib(S, `lib.level.${entry.level}`))),
    rowOf(w('courseLevel'), bi(wt(CL_KEY[entry.courseLevel]))),
    rowOf(w('textbook'), tbText),
    rowOf(
      w('time'),
      `${durationText} ${bi(wt('minutes'))}<br><span class="ad-type">${plain(lib(S, `lib.length.${entry.length}`))}</span><br>${bandCell(id, entry, lesson)}`
    ),
    rowOf(w('math'), bi(wt(MATH_KEY[entry.mathematics]))),
    rowOf(w('calc'), plain(calc)),
    rowOf(w('subjects'), subjects),
    rowOf(
      w('steps'),
      `${entry.steps}${lesson?.depths ? ` (${lesson.depths} depths)` : ''}`
    ),
    rowOf(w('offline'), bi(wt(offlineKey))),
  ].join('\n');

  const previewHref = previewRoute(entry);
  const actions = `<div class="ad-actions">
<a class="ui-button is-primary" href="${html(entry.route)}">${w('start')}</a>
<a class="ui-button" href="${html(previewHref)}" data-preview>${w('preview')}</a>
</div>
<p class="doc-note">${lesson ? w('previewNote') : w('previewGuide')}</p>`;

  // Objectives
  let objectives = '';
  if (lesson) {
    objectives = section(
      'objectives',
      w('objectives'),
      `${list(
        lesson.objectives.map((o, i) =>
          bi({ en: o, es: es?.objectives?.[i] ?? o })
        )
      )}\n<p class="doc-note">${w('objectivesMap')}</p>`
    );
  }

  // Prerequisites
  const declared = (entry.prerequisites || []).map(p => {
    const rec = S.library.entries.find(e => e.id === p);
    return `<a href="/${BASE}/investigation/${p.replace('investigation:', '')}/">${plain(rec.title)}</a>`;
  });
  const stated = ic?.priorKnowledge ?? [];
  const prereq = section(
    'prereq',
    w('prereq'),
    `<h3>${w('prereqDeclared')}</h3>\n${declared.length ? list(declared) : `<p>${w('prereqNone')}</p>`}
<h3>${w('prereqStated')}</h3>\n${stated.length ? list(stated.map(s => bi({ en: s, es: s }, { same: true }))) + `<p class="ad-type">${w('englishOnly')}</p>` : `<p>${w('prereqStatedNone')}</p>`}`
  );

  // Outline
  const outlineHtml = section(
    'outline',
    w('outline'),
    `<p>${w('outlineNote')}</p>\n<ol class="ad-steps">\n${outline
      .map(
        o =>
          `<li>${plain(o.title)} <span class="ad-type">(${bi(wt(STEP_TYPE[o.type] ?? 'typeExplore'))}${o.depth !== 'core' ? `; <span class="ad-deeper">${bi(wt(DEPTH_KEY[o.depth] ?? 'depthCore'))}</span>` : ''})</span></li>`
      )
      .join('\n')}\n</ol>`
  );

  // Instruments
  const instrumentsHtml = section(
    'instruments',
    w('instruments'),
    instr.ids.length
      ? `<p>${instr.ids.map(i => `<code>${html(i)}</code>`).join(', ')}</p>`
      : lesson
        ? `<p>${w('instrumentsNone')}</p>`
        : `<p>${bi({ en: 'The instruments are the tools of the lab it runs in:', es: 'Los instrumentos son las herramientas del laboratorio donde se ejecuta:' })} ${plain(fmtWords)}.</p>`
  );

  // Datasets
  const dataHtml = section(
    'data',
    w('datasets'),
    datasets.packs.length || datasets.notes.length
      ? `${datasets.packs.length ? `<div class="doc-table-wrap" tabindex="0"><table class="doc-table"><thead><tr><th scope="col">${bi({ en: 'Dataset', es: 'Conjunto de datos' })}</th><th scope="col">${bi({ en: 'Kind', es: 'Tipo' })}</th><th scope="col">${bi({ en: 'License and credit', es: 'Licencia y crédito' })}</th><th scope="col">${w('cite')}</th></tr></thead><tbody>\n${datasets.packs.map(datasetRow).join('\n')}\n</tbody></table></div>` : ''}${datasets.notes.map(n => `<p>${bi({ en: n.en, es: n.es })}</p>`).join('')}`
      : `<p>${w('datasetsNone')}</p>`
  );

  // Wrong turns (claims only: the responses sit with the answer key)
  const turns = (ic?.misconceptions ?? []).map(m => m.claim);
  const wrongHtml = section(
    'wrong',
    w('wrong'),
    turns.length
      ? `<p>${w('wrongNote')}</p>\n${list(turns.map(t => bi({ en: t, es: t }, { same: true })))}<p class="ad-type">${w('englishOnly')}</p>`
      : `<p>${w('wrongNone')}</p>`
  );

  // Topic and placement (public parts of the guide)
  const guideHtml = ic
    ? section(
        'guide',
        w('placement'),
        `<p><strong>${w('topic')}.</strong> ${bi({ en: ic.topic, es: ic.topic }, { same: true })}</p>\n<p>${bi({ en: ic.placement, es: ic.placement }, { same: true })}</p>\n<p class="ad-type">${w('englishOnly')}</p>`
      )
    : '';

  // Accessibility
  const accessHtml = section(
    'access',
    w('access'),
    `<p>${bi({ en: S.EN_TEACHING['teach.access.keyboard.text'], es: S.ES_TEACHING['teach.access.keyboard.text'] })}</p>
<p>${bi({ en: S.EN_TEACHING['teach.access.motion.text'], es: S.ES_TEACHING['teach.access.motion.text'] })}</p>
<p>${bi({ en: S.EN_TEACHING['teach.access.language.text'], es: S.ES_TEACHING['teach.access.language.text'] })}</p>
<p>${w('accessMore')} <a href="https://github.com/gravitas-sim/gravitas-sim.github.io/blob/main/ACCESSIBILITY.md">ACCESSIBILITY.md</a></p>`
  );

  // Scoring
  const scoreHtml = section(
    'scoring',
    w('scoring'),
    `<ul>
<li>${w('scoreAuto')}: <strong>${auto}</strong></li>
<li>${w('scoreJudge')}: <strong>${judge}</strong></li>
<li>${w('scoreRecord')}: <strong>${record}</strong></li>
</ul>\n<p>${lesson ? w('scoreNote') : w('scoreGuide')}</p>`
  );

  // Assignment
  const acts = S.ACTIVITIES.filter(a => a.lesson === id);
  const templates = acts.flatMap(a =>
    a.formats.map(f => {
      const rec = S.library.entries.find(
        e => e.id === `activity:${a.id}/${f.id}`
      );
      return `<a href="/${BASE}/activity/${a.id}/">${plain(rec.title)}</a> (${f.minutes} ${bi(wt('minutes'))}; <a href="${html(rec.route)}">${w('start')}</a>)`;
    })
  );
  const assignHtml = section(
    'assign',
    w('assign'),
    `${lesson ? `<p class="ad-actions"><a class="ui-button is-primary" href="/?assign=${id}">${w('assignBuilder')}</a> <a class="ui-button" href="/studio/course/?add=${id}">${w('addCourse')}</a></p>\n<p>${w('assignBuilderNote')}</p>\n<p><a class="ui-button" href="/?assign=${id}&amp;route=short">${w('shortRoute')}</a> ${shortRoute(lesson).sids.length} ${bi(wt('stepsLower'))}, ${bi(wt('about'))} ${shortRoute(lesson).minutes} ${bi(wt('minutes'))}</p>\n<p>${w('shortRouteNote')}</p>` : `<p>${w('assignNone')}</p>`}
${templates.length ? `<h3>${w('templates')}</h3>\n${list(templates)}` : ''}`
  );

  // Embed
  let embedHtml;
  const keys = lesson
    ? [
        ...new Set(
          scenariosOf(lesson)
            .map(S.scenarioId)
            .filter(k => k && S.SCENARIO_INFO[k])
        ),
      ]
    : [];
  if (keys.length) {
    const figs = keys.map(k => {
      const src = `${SITE}/?embed=1&ev=1&reset=scenario#${S.rawWorldLink({ v: 1, s: k, seed: S.seed })}`;
      const name = S.EN[`scenario.${k}.title`] ?? k;
      return `<details><summary>${bi({ en: name, es: S.ES[`scenario.${k}.title`] ?? name })}</summary><pre>${html(`<iframe src="${src}" title="${name}" loading="lazy" style="width:100%;aspect-ratio:16/10;border:0" allowfullscreen></iframe>`)}</pre></details>`;
    });
    embedHtml = section(
      'embed',
      w('embed'),
      `<p>${w('embedNote')}</p>\n<div class="ad-embed">\n${figs.join('\n')}\n</div>`
    );
  } else {
    embedHtml = section(
      'embed',
      w('embed'),
      `<p>${w('embedNone')} <a href="/figure/">${w('embedBuilder')}</a></p>`
    );
  }

  // Materials
  const materialsHtml = section(
    'materials',
    w('materials'),
    `<p>${w('materialsNote')}</p>\n<p>${w('materialsKey')}</p>\n<p class="ad-actions"><a class="ui-button is-primary" href="/instructors/">${w('materialsLink')}</a></p>`
  );

  // One order for every investigation page: the facts and the contents row,
  // then the hand-out and the instructor materials, then the long sections.
  const sections = [
    assignHtml,
    materialsHtml,
    objectives,
    guideHtml,
    prereq,
    outlineHtml,
    instrumentsHtml,
    dataHtml,
    wrongHtml,
    scoreHtml,
    accessHtml,
    embedHtml,
  ].filter(Boolean);
  const body = [
    `<dl class="ad-facts">\n${facts}\n</dl>`,
    contentsRow(sections),
    ...sections,
    `<p class="ad-back"><a href="/teaching/find/">${w('back')}</a></p>`,
  ].join('\n');

  const text = pageHtml({
    file,
    title: { en: title.en, es: title.es, html: plain(title) },
    description: `${title.en}: ${entry.summary.en}`,
    eyebrow: w('eyebrowInv'),
    lede: plain(entry.summary),
    lead: actions,
    art: entry.thumbnail
      ? `<img src="/${html(entry.thumbnail)}" alt="" loading="lazy" decoding="async" width="640" height="360" />`
      : '',
    body,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      // The page is written in both languages: show the one this browser chose.\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      mountShell({ onLanguage: () => {} });\n    </script>\n`,
  });
  return {
    file,
    html: finish(file, text),
    row: {
      id: entry.id,
      slug: id,
      kind: 'investigation',
      format: entry.format,
      title: entry.title,
      summary: entry.summary,
      level: entry.level,
      courseLevel: entry.courseLevel,
      length: entry.length,
      duration: entry.duration,
      mathematics: entry.mathematics,
      subjects: entry.subjects || [],
      chapter: entry.textbook?.chapter ?? null,
      data: datasets.packs.length
        ? [...new Set(datasets.packs.map(p => p.kind))].sort()
        : [],
      offline: true,
      url: `/${BASE}/investigation/${id}/`,
      counts: { steps: entry.steps, auto, judge, record },
      datasets: datasets.packs.map(p => p.id),
      instruments: instr.ids,
    },
  };
}

// ----------------------------------------------------------------------------
// One activity
// ----------------------------------------------------------------------------

function activityPage(S, a) {
  const entries = a.formats.map(f =>
    S.library.entries.find(e => e.id === `activity:${a.id}/${f.id}`)
  );
  const inv = S.library.entries.find(e => e.id === `investigation:${a.lesson}`);
  const file = `${BASE}/activity/${a.id}/index.html`;
  const title = {
    en: S.EN_ACTIVITIES[a.titleId],
    es: S.ES_ACTIVITIES[a.titleId],
  };
  const question = {
    en: S.EN_ACTIVITIES[a.questionId],
    es: S.ES_ACTIVITIES[a.questionId],
  };
  const rows = entries
    .map(e => {
      const f = a.formats.find(x => e.id.endsWith(`/${x.id}`));
      return `<tr><td>${plain(lib(S, `lib.format.${f.id}`))}</td><td>${f.minutes} ${bi(wt('minutes'))}</td><td>${f.steps.length}</td><td><a class="ui-button" href="${html(e.route)}">${w('start')}</a></td></tr>`;
    })
    .join('\n');
  const formatsHtml = section(
    'formats',
    w('actFormats'),
    `<div class="doc-table-wrap" tabindex="0"><table class="doc-table"><thead><tr><th scope="col">${w('format')}</th><th scope="col">${w('time')}</th><th scope="col">${w('steps')}</th><th scope="col"><span class="gs-vh">${w('start')}</span></th></tr></thead><tbody>\n${rows}\n</tbody></table></div>`
  );
  const body = `${formatsHtml}
<dl class="ad-facts">
${rowOf(w('level'), plain(lib(S, `lib.level.${inv.level}`)))}
${rowOf(w('courseLevel'), bi(wt(CL_KEY[inv.courseLevel])))}
${rowOf(w('textbook'), inv.textbook ? `${bi(wt('chapter'))} ${inv.textbook.chapter}: <span lang="en">${html(S.curation.textbookChapters[String(inv.textbook.chapter)])}</span>` : bi(wt('tbNone')))}
${rowOf(w('math'), bi(wt(MATH_KEY[inv.mathematics])))}
${rowOf(w('subjects'), (inv.subjects || []).map(sid => plain(S.library.subjects.find(x => x.id === sid).label)).join(', '))}
${rowOf(w('actFrom'), `<a href="/${BASE}/investigation/${a.lesson}/">${plain(inv.title)}</a>`)}
</dl>
${section('question', w('actQuestion'), `<p>${plain(question)}</p>`)}
<p class="doc-note" id="ad-band-note">${w('bandStatement')}</p>
<p>${w('readMore')}</p>
<p>${w('actKey')}</p>
<p class="ad-back"><a href="/teaching/find/">${w('back')}</a></p>`;
  const text = pageHtml({
    file,
    title: { en: title.en, es: title.es, html: plain(title) },
    description: `${title.en}: ${question.en}`,
    eyebrow: w('eyebrowAct'),
    lede: plain(question),
    body,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      // The page is written in both languages: show the one this browser chose.\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      mountShell({ onLanguage: () => {} });\n    </script>\n`,
  });
  return {
    file,
    html: finish(file, text),
    row: {
      id: `activity:${a.id}`,
      slug: a.id,
      kind: 'activity',
      format: 'activity',
      title,
      summary: question,
      level: inv.level,
      courseLevel: inv.courseLevel,
      length: entries.some(e => e.length === 'demo')
        ? 'demo'
        : entries[0].length,
      duration: {
        min: Math.min(...a.formats.map(f => f.minutes)),
        max: Math.max(...a.formats.map(f => f.minutes)),
      },
      mathematics: inv.mathematics,
      subjects: inv.subjects || [],
      chapter: inv.textbook?.chapter ?? null,
      data: [],
      offline: true,
      url: `/${BASE}/activity/${a.id}/`,
    },
  };
}

// ----------------------------------------------------------------------------
// The index
// ----------------------------------------------------------------------------

/**
 * A menu choice. An <option> holds text and nothing else, so it carries both
 * languages as attributes and js/teach/find.js writes the one the page is in.
 */
const opt = (value, { en, es }) =>
  `<option value="${html(value)}" data-en="${html(en)}" data-es="${html(es ?? en)}">${html(en)}</option>`;

const FILTERS_STYLE = `      details.ad-filters > summary { min-height: 26px; padding: var(--space-2) 0; }
      .ad-set { font-weight: var(--weight-normal); color: var(--text-secondary); }
`;

function findPage(S, rows) {
  const file = `${BASE}/find/index.html`;
  const subjects = S.library.subjects.filter(s =>
    rows.some(r => r.subjects.includes(s.id))
  );
  const chapters = [...new Set(rows.map(r => r.chapter).filter(Boolean))].sort(
    (a, b) => a - b
  );
  // A choice no row has would be a filter that finds nothing: left out.
  const FIELD = {
    level: r => [r.level],
    course: r => [r.courseLevel],
    format: r => [r.format],
    length: r => [r.length],
    math: r => [r.mathematics],
    subject: r => r.subjects,
    chapter: r => [String(r.chapter)],
    data: r => (r.data.length ? r.data : ['none']),
    offline: r => (r.offline ? ['yes'] : []),
  };
  const sel = (id, label, options) => {
    const key = id.replace('f-', '');
    const has = new Set(rows.flatMap(FIELD[key]));
    const kept = options.filter(o => has.has(/value="([^"]*)"/.exec(o)[1]));
    return `<label>${label}<select class="ui-select" id="${id}" data-filter="${key}">${opt('', wt('fAny'))}${kept.join('')}</select></label>`;
  };
  const filters = `<details class="ui-disclosure ad-filters" id="adFiltersBox">
<summary>${w('fFilters')} <span class="ad-set" id="adSet"></span></summary>
<form class="ad-find" id="adFilters" role="search" aria-label="${html(W.filterTitle[0])}">
${sel(
  'f-level',
  w('fLevel'),
  ['beginner', 'intro'].map(l => opt(l, lib(S, `lib.level.${l}`)))
)}
${sel(
  'f-course',
  w('fCourse'),
  ['survey', 'majors', 'upper'].map(l => opt(l, wt(CL_KEY[l])))
)}
${sel(
  'f-format',
  w('fFormat'),
  ['lesson', 'observatory', 'lab3d', 'mission', 'activity'].map(f =>
    opt(f, f === 'activity' ? wt('kindAct') : lib(S, `lib.format.${f}`))
  )
)}
${sel(
  'f-length',
  w('fTime'),
  ['demo', 'period', 'long'].map(l => opt(l, lib(S, `lib.length.${l}`)))
)}
${sel(
  'f-math',
  w('fMath'),
  Object.keys(MATH_KEY).map(m => opt(m, wt(MATH_KEY[m])))
)}
${sel(
  'f-subject',
  w('fSubject'),
  subjects.map(s => opt(s.id, s.label))
)}
${sel(
  'f-chapter',
  w('fChapter'),
  chapters.map(c =>
    opt(String(c), {
      en: `${W.chapter[0]} ${c}: ${S.curation.textbookChapters[String(c)]}`,
      es: `${W.chapter[1]} ${c}: ${S.curation.textbookChapters[String(c)]}`,
    })
  )
)}
${sel('f-data', w('fData'), [opt('none', wt('fNoData')), ...DATA_KINDS.map(k => opt(k, wt2(DATA_KIND_WORDS[k])))])}
${sel('f-offline', w('fOffline'), [opt('yes', wt('fOfflineOnly'))])}
<button type="button" class="ui-button is-quiet" id="adClear" hidden>${w('fClear')}</button>
</form>
</details>
<p id="adCount" class="doc-note" role="status" aria-live="polite"></p>`;
  const tr = r => {
    const dur = r.duration
      ? `${r.duration.min}${r.duration.max !== r.duration.min ? `-${r.duration.max}` : ''}`
      : '';
    const attrs = [
      ['level', r.level],
      ['course', r.courseLevel],
      ['format', r.format],
      ['length', r.length],
      ['math', r.mathematics],
      ['subject', r.subjects.join(' ')],
      ['chapter', r.chapter ?? ''],
      ['data', r.data.length ? r.data.join(' ') : 'none'],
      ['offline', r.offline ? 'yes' : 'no'],
    ]
      .map(([k, v]) => `data-${k}="${html(v)}"`)
      .join(' ');
    return `<tr ${attrs}><td><a href="${r.url}">${plain(r.title)}</a></td><td>${r.kind === 'activity' ? bi(wt('kindAct')) : bi(wt('kindInv'))}</td><td>${plain(lib(S, `lib.level.${r.level}`))}</td><td>${dur}</td><td>${bi(wt(MATH_KEY[r.mathematics]))}</td></tr>`;
  };
  const table = `<div class="doc-table-wrap" tabindex="0"><table class="doc-table" id="adTable"><thead><tr><th scope="col">${w('fName')}</th><th scope="col">${bi({ en: 'Kind', es: 'Tipo' })}</th><th scope="col">${w('fLevel')}</th><th scope="col">${w('fTime')} (${bi(wt('minutes'))})</th><th scope="col">${w('fMath')}</th></tr></thead><tbody>\n${rows.map(tr).join('\n')}\n</tbody></table></div>
<p id="adEmpty" class="doc-note" hidden>${w('fEmpty')}</p>`;
  const body = `${section('filters', w('filterTitle'), filters)}\n${table}\n<p class="doc-note" id="ad-band-note">${w('bandStatement')}</p>\n${topicsLine(S)}`;
  const text = pageHtml({
    file,
    title: {
      en: W.crumbFind[0],
      es: W.crumbFind[1],
      html: plain(wt('crumbFind')),
    },
    description: W.findLede[0],
    eyebrow: w('crumbTeach'),
    lede: plain(wt('findLede')),
    body,
    // The filters' disclosure: the only rules a page of the family adds to the shared block.
    style: `\n    <style>\n${FILTERS_STYLE}    </style>`,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      import { mountFind } from '/js/teach/find.js';\n      // The page is written in both languages: show the one this browser chose.\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      const refresh = mountFind();\n      mountShell({ onLanguage: () => refresh?.() });\n    </script>\n`,
  }).replace(/<p class="ad-crumb">.*<\/p>\n/, '');
  return { file, html: finish(file, text) };
}

/**
 * The alignment page: every investigation and activity under the OpenStax
 * Astronomy 2e chapter it declares (Prompt 97). Generated from the same rows
 * the index filters, so a chapter can never be listed that no page declares.
 */
/** The Library's topic pages (Prompt 163), one link per subject. */
const topicsLine = S =>
  `<p>${bi({ en: 'Browse the Library by topic:', es: 'Explore la Biblioteca por tema:' })} ${S.library.subjects
    .map(s => `<a href="/library/?topic=${html(s.id)}">${plain(s.label)}</a>`)
    .join(', ')}.</p>`;

function alignmentPage(S, rows) {
  const file = `${BASE}/alignment/index.html`;
  const chapters = [...new Set(rows.map(r => r.chapter).filter(Boolean))].sort(
    (a, b) => a - b
  );
  const one = r =>
    `<a href="${html(r.url)}">${plain(r.title)}</a> (${bi(wt(CL_KEY[r.courseLevel]))}, ${r.duration ? `${minutesOf(r.duration)} ${bi(wt('minutes'))}` : ''})`;
  const chapterSections = chapters.map(ch => {
    const here = rows.filter(r => r.chapter === ch);
    return section(
      `ch${ch}`,
      `${bi(wt('chapter'))} ${ch}: <span lang="en">${html(S.curation.textbookChapters[String(ch)])}</span>`,
      list(here.map(one))
    );
  });
  const body = `<p>${bi({ en: 'The chapter is the claim; check it against the edition you teach from (the chapters were matched from the table of contents). Each link opens the investigation’s adoption page.', es: 'El capítulo es la afirmación; compruébelo con la edición que usa (los capítulos se asociaron a partir del índice). Cada enlace abre la página de adopción de la investigación.' })}</p>
${contentsRow(chapterSections, { short: true })}
${chapterSections.join('\n')}
<p class="doc-note">${w('alignOnly')}</p>
<p class="doc-note" id="ad-band-note">${w('bandStatement')}</p>
${topicsLine(S)}
<p class="ad-back"><a href="/teaching/find/">${w('back')}</a></p>`;
  const title = {
    en: 'Textbook alignment',
    es: 'Alineación con el libro de texto',
  };
  const text = pageHtml({
    file,
    title: { ...title, html: plain(title) },
    description:
      'Every Gravitas investigation and activity by OpenStax Astronomy 2e chapter.',
    eyebrow: w('crumbTeach'),
    lede: bi({
      en: 'Which investigations go with which chapter of OpenStax Astronomy 2e.',
      es: 'Qué investigaciones van con cada capítulo de OpenStax Astronomy 2e.',
    }),
    body,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      mountShell({ onLanguage: () => {} });\n    </script>\n`,
  });
  return { file, html: finish(file, text) };
}

/**
 * The adopter's guide (Prompt 114): the first week, the first semester, what
 * the software does and does not do, access, privacy, help and citing, for an
 * instructor who has never used it. The counts are read from the Library
 * (library/library.json); the words around them are written here. Every link
 * names a surface that exists, and e2e/adopterGuide.spec.js follows each one.
 */
function guidePage(S) {
  const file = `${BASE}/adopt/index.html`;
  const entries = S.library.entries;
  const n = kind => entries.filter(e => e.kind === kind);
  // The redirect pages of retired lessons (`movedTo`) are listed in the Library
  // but are not investigations, so they are not counted here.
  const investigations = n('investigation').filter(e => !e.movedTo);
  const lessons = investigations.filter(e => e.format === 'lesson').length;
  const total = investigations.length;
  const guided = total - lessons;
  const scenarios = n('scenario').length;
  const scenarios3d = n('scenario').filter(e =>
    e.id.startsWith('scenario:3d-')
  ).length;
  const sandbox = scenarios - scenarios3d;
  const threeDepths = investigations.filter(e => e.depths === 3).length;
  const twoDepths = investigations.filter(e => e.depths === 2).length;
  const courses = n('course').filter(
    e => !e.id.startsWith('course:community.')
  ).length;
  const cuts = n('activity').length;
  const REPO = 'https://github.com/gravitas-sim/gravitas-sim.github.io';
  const T = (en, es) => bi({ en, es });
  const a = (href, en, es) => `<a href="${html(href)}">${T(en, es)}</a>`;
  const P = (en, es) => `<p>${T(en, es)}</p>`;
  const dl = rows =>
    `<dl class="ad-facts">\n${rows.map(([t, d]) => rowOf(T(...t), d)).join('\n')}\n</dl>`;
  const ol = items =>
    `<ol class="ad-steps">\n${items.map(i => `<li>${i}</li>`).join('\n')}\n</ol>`;
  const lead = (en, es) => `<strong>${T(en, es)}</strong>`;

  const toc = [
    [
      'minimal',
      'Start here: one course in fifteen minutes',
      'Empiece aquí: un curso en quince minutos',
    ],
    ['what', 'What you are adopting', 'Qué va a adoptar'],
    ['week', 'The first week', 'La primera semana'],
    ['semester', 'The first semester', 'El primer semestre'],
    ['does', 'What it does and does not do', 'Qué hace y qué no hace'],
    ['access', 'Accessibility', 'Accesibilidad'],
    ['privacy', 'Privacy', 'Privacidad'],
    [
      'help',
      'Getting help and reporting a problem',
      'Obtener ayuda e informar de un problema',
    ],
    ['cite', 'How to cite', 'Cómo citar'],
  ];

  const body = [
    section(
      'minimal',
      T(
        'Start here: one course in fifteen minutes',
        'Empiece aquí: un curso en quince minutos'
      ),
      P(
        'If you have one built-in course and fifteen minutes, you do not have to build anything. The fifteen minutes is a plan, not a measurement from a class.',
        'Si tiene un curso incluido y quince minutos, no tiene que crear nada. Los quince minutos son un plan, no una medición hecha en una clase.'
      ) +
        ol([
          `${lead('Choose a course and press the button.', 'Elija un curso y pulse el botón.')} ${T(
            'On the Teach page, “Use as is” opens the course builder with that course. Name the term, and Gravitas pins every investigation to today’s version, gives each activity a fresh code and shows the link for your students, the course file to keep and what, if anything, changed under the course.',
            'En la página Enseñar, «Usar tal cual» abre el constructor de cursos con ese curso. Escriba el periodo y Gravitas fija cada investigación a la versión de hoy, da un código nuevo a cada actividad y muestra el enlace para sus estudiantes, el archivo del curso que debe guardar y qué cambió, si cambió algo, en el curso.'
          )} ${a('/teaching/#minimal', 'Teach: one course in fifteen minutes', 'Enseñar: un curso en quince minutos')}.`,
          `${lead('Give students the link.', 'Dé el enlace al estudiantado.')} ${T(
            'The same panel opens the distribution kit: a code to scan, a handout in English and Spanish, and notes for Canvas, Moodle and Blackboard.',
            'El mismo panel abre el kit de distribución: un código para escanear, un folleto en español e inglés y notas para Canvas, Moodle y Blackboard.'
          )}`,
          `${lead('Students work and hand in.', 'El estudiantado trabaja y entrega.')} ${T(
            'They open the link, do an investigation and hand in the lab report as a PDF, or its token. Their work stays in their own browsers.',
            'Abren el enlace, hacen una investigación y entregan el informe de laboratorio en PDF, o su ficha. Su trabajo se queda en sus propios navegadores.'
          )}`,
          `${lead('Read the reports.', 'Lea las entregas.')} ${T(
            'Open submission review, drop in the course file and the reports, mark what needs your judgment, and write the gradebook files.',
            'Abra la revisión de entregas, suelte el archivo del curso y las entregas, califique lo que necesita su criterio y escriba los archivos de calificaciones.'
          )} ${a('/instructors/submissions/', 'Submission review', 'Revisión de entregas')}.`,
        ]) +
        P(
          'Next term, open last term’s course file in the course builder and choose Start a new term: fresh codes, today’s investigations and a list of what changed, while last term’s file and links keep working. On the review page, Archive saves last term’s reports and your marks as one file and clears the page. Nothing a student made is deleted.',
          'El periodo siguiente, abra el archivo del curso del periodo pasado en el constructor de cursos y elija Empezar un periodo nuevo: códigos nuevos, las investigaciones de hoy y una lista de lo que cambió, mientras el archivo y los enlaces del periodo pasado siguen funcionando. En la revisión de entregas, Archivar guarda las entregas del periodo pasado y sus calificaciones en un solo archivo y limpia la página. No se borra nada de lo que hizo el estudiantado.'
        ) +
        P(
          `For a course platform, Gravitas ${statusStatement('en')}. ${reportCaveat('en')}`,
          `Para una plataforma de cursos, Gravitas ${statusStatement('es')}. ${reportCaveat('es')}`
        )
    ),
    `<p id="toc-h"><strong>${T('On this page', 'En esta página')}</strong></p>\n<nav class="ad-toc" aria-labelledby="toc-h">${list(
      toc.map(([id, en, es]) => `<a href="#${id}-h">${T(en, es)}</a>`)
    )}</nav>`,
    section(
      'what',
      T('What you are adopting', 'Qué va a adoptar'),
      P(
        `Gravitas is a browser-based gravity simulator with ${total} guided investigations (${lessons} that run in the simulation and ${guided} in the Observatory, the 3-D lab and the mission lab), ${scenarios} ready-made scenarios (${sandbox} in the sandbox and ${scenarios3d} reference systems in the 3-D lab), ${courses} ready-made courses and ${cuts} cuts of classroom activities. The software is MIT licensed and the teaching material is CC BY 4.0, both free. These counts are read from the Library when this page is built.`,
        `Gravitas es un simulador de gravedad que funciona en el navegador, con ${total} investigaciones guiadas (${lessons} que se ejecutan en la simulación y ${guided} en el Observatorio, el laboratorio 3-D y el laboratorio de misiones), ${scenarios} escenarios ya preparados (${sandbox} en la simulación libre y ${scenarios3d} sistemas de referencia del laboratorio 3-D), ${courses} cursos ya preparados y ${cuts} cortes de actividades de clase. El software tiene licencia MIT y el material docente CC BY 4.0, ambos gratuitos. Estos números se leen de la Biblioteca cuando se construye esta página.`
      ) +
        P(
          'No classroom evaluation of Gravitas has been published. This page describes what the software does and how to use it; it makes no claim about what students gain from it. If you run it with a class, the classroom evidence kit (below) is how to find out.',
          'No se ha publicado ninguna evaluación en el aula de Gravitas. Esta página describe lo que hace el software y cómo usarlo; no afirma nada sobre lo que el estudiantado obtiene de él. Si lo usa con un grupo, el kit de evidencia de aula (más abajo) es la forma de averiguarlo.'
        )
    ),
    section(
      'week',
      T('The first week', 'La primera semana'),
      P(
        'Six steps, from nothing to reviewing a class’s work. Nothing needs an account, an install or a server.',
        'Seis pasos, desde cero hasta revisar el trabajo de un grupo. Nada requiere una cuenta, una instalación ni un servidor.'
      ) +
        ol([
          `${lead('Choose a sequence.', 'Elija una secuencia.')} ${T(
            'Open the index of adoption pages and filter by level, time, mathematics, subject, textbook chapter or kind of data; each page says who the investigation is for, how long it takes and what students should know first. The textbook alignment lists them by OpenStax Astronomy 2e chapter, and the Library offers ready-made courses.',
            'Abra el índice de páginas de adopción y filtre por nivel, tiempo, matemáticas, tema, capítulo del libro o tipo de datos; cada página dice a quién va dirigida la investigación, cuánto dura y qué debería saber antes el estudiantado. La alineación con el libro las enumera por capítulo de OpenStax Astronomy 2e, y la Biblioteca ofrece cursos ya preparados.'
          )} ${a('/teaching/find/', 'Adoption pages', 'Páginas de adopción')}, ${a('/teaching/alignment/', 'Textbook alignment', 'Alineación con el libro')}, ${a('/library/', 'Library', 'Biblioteca')}.`,
          `${lead('Preview it as a student.', 'Véala como estudiante.')} ${T(
            'On an adoption page, and on every Library item page, “Preview as a student” opens it clean, from the first step, with a banner that says it is a preview, and neither reads nor writes the progress saved in your browser. That holds for every kind the Library lists: investigations (those of the Observatory, the 3-D lab and the mission lab too), activities, courses, datasets, scenarios and experiments. Do it once yourself before anyone else does.',
            'En una página de adopción, y en cada página de elemento de la Biblioteca, «Vista previa como estudiante» la abre limpia, desde el primer paso, con un aviso de que es una vista previa, y no lee ni escribe el progreso guardado en su navegador. Vale para cada tipo que lista la Biblioteca: investigaciones (también las del Observatorio, el laboratorio 3-D y el de misiones), actividades, cursos, conjuntos de datos, escenarios y experimentos. Hágala usted una vez antes que nadie.'
          )}`,
          `${lead('Build an activity.', 'Cree una actividad.')} ${T(
            'On the same page, “Make an activity from it” lets you choose the steps, add a note and a class code, and gives you one link. You can also adapt it without writing a new one: change the order of the steps, say something of your own on a step in English, Spanish or both, say when it is due, choose whether the “More” sections start open and whether the lab report prints the marking note. Every change is checked against the steps the investigation itself depends on before the link is made, and a change that would make a step ask about something else is refused, naming the step it needs. The class code is the same on every student’s link, so it names the class and not the student. The short route is a ready-made cut estimated at 25 minutes or less. If the investigation changes after you made the link, the activity opens with a report of what changed, in words, and offers to keep it as made or update it to the current investigation as a new activity.',
            'En la misma página, «Crear una actividad a partir de ella» le permite elegir los pasos, añadir una nota y un código de grupo, y le da un enlace. También puede adaptarla sin escribir una nueva: cambiar el orden de los pasos, decir algo propio en un paso en inglés, español o ambos, indicar cuándo se entrega, elegir si las secciones «Más» empiezan abiertas y si el informe de laboratorio imprime la nota de calificación. Cada cambio se comprueba contra los pasos de los que depende la propia investigación antes de crear el enlace, y un cambio que haría que un paso preguntara por otra cosa se rechaza, nombrando el paso que necesita. El código de grupo es el mismo en el enlace de cada estudiante, así que nombra al grupo y no al estudiante. La ruta corta es un corte ya preparado, estimado en 25 minutos o menos. Si la investigación cambia después de crear el enlace, la actividad se abre con un informe de lo que cambió, en palabras, y ofrece conservarla como se creó o actualizarla a la investigación actual como una actividad nueva.'
          )}`,
          `${lead('Post the link.', 'Publique el enlace.')} ${T(
            'The distribution kit turns the link into a code to scan, a one-page handout in English, Spanish or both, markup for a web page, and notes for Canvas, Moodle and Blackboard. The link carries the activity; students need nothing else.',
            'El kit de distribución convierte el enlace en un código para escanear, un folleto de una página en inglés, español o ambos, código para una página web y notas para Canvas, Moodle y Blackboard. El enlace lleva la actividad; el estudiantado no necesita nada más.'
          )} ${a('/teaching/kit/', 'Distribution kit', 'Kit de distribución')}.`,
          `${lead('Collect the reports.', 'Reúna los informes.')} ${T(
            'Students work in their own browsers and save their lab report as a PDF, which carries a token. They hand it in however you already collect work: your learning platform, email or paper. Ask them to type their login or student number where the report asks for a name; that is how review tells students apart.',
            'El estudiantado trabaja en su propio navegador y guarda su informe de laboratorio como PDF, que lleva una ficha. Lo entrega como usted ya recoge los trabajos: su plataforma de aprendizaje, el correo o el papel. Pídales que escriban su usuario o número de estudiante donde el informe pide un nombre; así distingue la revisión a unos estudiantes de otros.'
          )}`,
          `${lead('Review the work.', 'Revise el trabajo.')} ${T(
            'Drop the PDFs into submission review. It shows which questions the class found hardest, lets you mark written answers (your marks are labeled as yours; a written answer can carry rubric criteria of completion, correctness, reasoning or uncertainty, each marked by you and none added to a score) and writes gradebook files for Canvas, Moodle and D2L Brightspace. When one class code covers every report, it matches students by the name typed in the report and says so. It also draws a picture of the class from the reports you opened: how far they got, how each step and each rubric criterion went, the wrong answers given most often, the time the reports record and each measured quantity with its uncertainties, as one spreadsheet and one printable page that name no student. It keeps nothing and sends nothing.',
            'Suelte los PDF en la revisión de entregas. Muestra qué preguntas le costaron más al grupo, le permite calificar las respuestas escritas (sus calificaciones se rotulan como suyas; una respuesta escrita puede llevar criterios de rúbrica de completitud, corrección, razonamiento o incertidumbre, que usted califica uno por uno y ninguno se suma a una puntuación) y escribe archivos de calificaciones para Canvas, Moodle y D2L Brightspace. Cuando un solo código de grupo cubre todos los informes, empareja a los estudiantes por el nombre escrito en el informe y lo indica. También dibuja un cuadro de la clase a partir de los informes que abrió: hasta dónde llegaron, cómo fue cada paso y cada criterio de rúbrica, las respuestas incorrectas más frecuentes, el tiempo que registran los informes y cada magnitud medida con sus incertidumbres, en una hoja de cálculo y una página imprimible que no nombran a ningún estudiante. No guarda nada y no envía nada.'
          )} ${a('/instructors/submissions/', 'Submission review', 'Revisión de entregas')}.`,
        ]) +
        P(
          'The times on adoption pages and in the kit are estimates reasoned from the steps. None of them has been timed with a class.',
          'Los tiempos de las páginas de adopción y del kit son estimaciones razonadas a partir de los pasos. Ninguno se ha medido con un grupo.'
        )
    ),
    section(
      'semester',
      T('The first semester', 'El primer semestre'),
      list([
        `${lead('A course.', 'Un curso.')} ${T(
          'The course builder orders investigations and activities into one course with one link, and the Library has ready-made courses to start from, including one aligned to OpenStax Astronomy 2e. A course can be saved as a file and reopened next term.',
          'El constructor de cursos ordena investigaciones y actividades en un solo curso con un solo enlace, y la Biblioteca tiene cursos ya preparados para empezar, incluido uno alineado con OpenStax Astronomy 2e. Un curso puede guardarse como archivo y reabrirse el semestre siguiente.'
        )} ${a('/studio/course/', 'Course builder', 'Constructor de cursos')}, ${a('/course/', 'Courses', 'Cursos')}.`,
        `${lead('Depth.', 'Profundidad.')} ${T(
          `${threeDepths} of the ${total} investigations come at three depths: core, quantitative and advanced, and ${twoDepths} at two. You can set the depth in an activity or a course, and a student can choose it too. A deeper step never changes the scenario or the model, only what is asked.`,
          `${threeDepths} de las ${total} investigaciones tienen tres profundidades: principal, cuantitativa y avanzada, y ${twoDepths} tienen dos. Puede fijar la profundidad en una actividad o en un curso, y el estudiante también puede elegirla. Un paso más profundo nunca cambia el escenario ni el modelo, solo lo que se pregunta.`
        )}`,
        `${lead('Materials.', 'Materiales.')} ${T(
          'The instructor resources hold an instructor guide and an answer key for each investigation that runs in the simulation, keys cut to each format of a classroom activity, and student worksheets for the activities, in a bundle encrypted in the browser because the site is static. The passphrase is shared with instructors on request: write from an address your institution issues to the address in the citation file, and the maintainer replies within a week or two. A department can build a bundle under its own passphrase instead. The public parts (the topic, where it fits in a course, what students should already know and the wrong turns they take) are on each adoption page.',
          'Los recursos para docentes contienen una guía docente y una clave de respuestas para cada investigación que se ejecuta en la simulación, claves adaptadas a cada formato de una actividad de clase y hojas de trabajo para las actividades, en un paquete cifrado en el navegador porque el sitio es estático. La contraseña se comparte con docentes a petición: escriba, desde una dirección que su institución le haya dado, a la dirección del archivo de citas; la persona responsable responde en una o dos semanas. Un departamento puede construir un paquete con su propia contraseña. Las partes públicas (el tema, el lugar en el curso, lo que el estudiantado debería saber ya y los errores que comete) están en cada página de adopción.'
        )} ${a('/instructors/', 'Instructor resources', 'Recursos para docentes')}.`,
        `${lead('Evaluation.', 'Evaluación.')} ${T(
          'The classroom evidence kit has a fidelity checklist, a twelve-item pilot pre/post assessment, a usability questionnaire and de-identified data templates. They are project-developed and unvalidated, and the kit says so. Research on students usually needs institutional review before any data is collected.',
          'El kit de evidencia de aula tiene una lista de verificación de fidelidad, una evaluación piloto previa y posterior de doce preguntas, un cuestionario de usabilidad y plantillas de datos sin identificar. Son de elaboración propia y no están validados, y el kit lo dice. La investigación con estudiantes suele requerir aprobación institucional antes de recoger datos.'
        )} ${a('/evaluation/', 'Classroom evidence kit', 'Kit de evidencia de aula')}.`,
        `${lead('Make your own.', 'Cree las suyas.')} ${T(
          'The Investigation Composer, the Scenario Studio and the figure builder make new material that travels as a link, with nothing to install and no pull request.',
          'El Compositor de investigaciones, el Estudio de escenarios y el constructor de figuras producen material nuevo que viaja como un enlace, sin instalar nada y sin una solicitud de cambios.'
        )} ${a('/studio/lesson/', 'Investigation Composer', 'Compositor de investigaciones')}, ${a('/studio/', 'Scenario Studio', 'Estudio de escenarios')}, ${a('/figure/', 'Figure builder', 'Creador de figuras')}.`,
      ])
    ),
    section(
      'does',
      T('What it does and does not do', 'Qué hace y qué no hace'),
      dl([
        [
          ['Accounts', 'Cuentas'],
          T(
            'There are none. Nobody signs in, and there is no roster to manage.',
            'No hay. Nadie inicia sesión y no hay lista de estudiantes que administrar.'
          ),
        ],
        [
          ['Identity', 'Identidad'],
          T(
            'A report’s token shows which browser made the answers, not who typed them. You decide whether the link’s class code or a name typed in the report identifies a student; a report with no identifier is listed as left out, never guessed at.',
            'La ficha de un informe muestra qué navegador produjo las respuestas, no quién las escribió. Usted decide si el código de grupo del enlace o un nombre escrito en el informe identifica a un estudiante; un informe sin identificador se lista como excluido y nunca se adivina.'
          ),
        ],
        [
          ['Learning platforms', 'Plataformas de aprendizaje'],
          T(
            'Gravitas is not an LTI tool and does not send grades back. The platform holds a link and receives a PDF; the review page writes files you import into the gradebook yourself.',
            'Gravitas no es una herramienta LTI y no devuelve calificaciones. La plataforma guarda un enlace y recibe un PDF; la página de revisión escribe archivos que usted importa al libro de calificaciones.'
          ),
        ],
        [
          ['Grading', 'Calificación'],
          T(
            'A choice or a number is checked against the answer. A written answer is shown to you with the points to look for; the page never grades it. Predictions are recorded and not marked.',
            'Una opción o un número se compara con la respuesta. Una respuesta escrita se le muestra con los puntos que conviene buscar; la página nunca la califica. Las predicciones se registran y no se califican.'
          ),
        ],
        [
          ['Offline', 'Sin conexión'],
          T(
            'Once a student has loaded the page it works with the network off. The Library, My work, Courses, Observatory, Sandbox, 3-D lab, Mission lab, Sky Lab and Catalog are saved on the device; any other page works offline only if it was opened before.',
            'Una vez que el estudiante ha cargado la página, funciona sin red. La Biblioteca, Mi trabajo, Cursos, el Observatorio, el Sandbox, el laboratorio 3-D, el laboratorio de misiones, Sky Lab y el Catálogo se guardan en el dispositivo; cualquier otra página funciona sin conexión solo si se abrió antes.'
          ),
        ],
        [
          ['Physics', 'Física'],
          T(
            'The integrator is Newtonian, and some investigations place a body from a published model rather than integrating it; the screen says so. The validation page lists what was checked against what, with the error measured.',
            'El integrador es newtoniano, y algunas investigaciones colocan un cuerpo según un modelo publicado en lugar de integrarlo; la pantalla lo indica. La página de validación enumera qué se comprobó con qué, con el error medido.'
          ) +
            ` ${a('/validation/', 'Physics validation', 'Validación de la física')}`,
        ],
        [
          ['Languages', 'Idiomas'],
          T(
            'Student-facing pages are in English and Spanish. The instructor guides and answer keys are written in English: their Spanish copies translate the headings and the investigation’s own words, and every investigation also has generated Spanish structured notes (objectives, steps, marked steps, named misconceptions), which a fluent reader has not read.',
            'Las páginas para el estudiantado están en inglés y español. Las guías docentes y las claves de respuestas están escritas en inglés: sus copias en español traducen los encabezados y las palabras de la propia investigación, y cada investigación tiene además notas estructuradas generadas en español (objetivos, pasos, pasos que se califican, errores conceptuales con nombre), que ninguna persona con dominio pleno del idioma ha leído.'
          ),
        ],
        [
          ['Browsers', 'Navegadores'],
          T(
            'The two most recent major versions of Chrome and Edge, Firefox and Safari, on desktops, phones and tablets.',
            'Las dos versiones principales más recientes de Chrome y Edge, Firefox y Safari, en computadoras, teléfonos y tabletas.'
          ),
        ],
      ])
    ),
    section(
      'access',
      T(
        'Accessibility for students who need it',
        'Accesibilidad para estudiantes que la necesitan'
      ),
      P(
        'What follows describes what was built and tested, not a claim about how well it serves a particular student. If something does not work for your class, that is a defect worth reporting.',
        'Lo que sigue describe lo que se construyó y se probó, no una afirmación sobre lo bien que atiende a un estudiante en concreto. Si algo no funciona para su grupo, es un defecto que conviene informar.'
      ) +
        list([
          T(
            'The interface can be operated from the keyboard, including the investigations, the measuring tools and the dialogs, which trap focus and return it.',
            'La interfaz puede manejarse con el teclado, incluidas las investigaciones, las herramientas de medida y los diálogos, que retienen el foco y lo devuelven.'
          ),
          T(
            'Measurements and changes are announced through a live region for screen readers, and the simulation canvas carries a written description that follows what is on screen.',
            'Las mediciones y los cambios se anuncian mediante una región activa para lectores de pantalla, y el lienzo de la simulación lleva una descripción escrita que sigue lo que hay en pantalla.'
          ),
          T(
            'Every instrument prints its numbers as text beside the picture, and every plot is also a table.',
            'Cada instrumento escribe sus números como texto junto a la imagen, y cada gráfica es también una tabla.'
          ),
          T(
            'Animation follows the operating system’s reduced-motion setting. Four themes are provided, including a light one for projectors and a high-contrast dark one.',
            'La animación respeta el ajuste de movimiento reducido del sistema operativo. Hay cuatro temas, incluido uno claro para proyectores y uno oscuro de alto contraste.'
          ),
          T(
            'Not solved: a canvas cannot be explored by touch the way a tactile diagram can. A student who needs that will need the numbers read aloud or described.',
            'Sin resolver: un lienzo no puede explorarse al tacto como un diagrama táctil. Un estudiante que lo necesite necesitará que le lean o le describan los números.'
          ),
        ]) +
        `<p>${T('The accessibility statement, with what was tested and how:', 'La declaración de accesibilidad, con lo que se probó y cómo:')} <a href="${REPO}/blob/main/ACCESSIBILITY.md">ACCESSIBILITY.md</a></p>`
    ),
    section(
      'privacy',
      T('Privacy, in plain words', 'Privacidad, en palabras sencillas'),
      list([
        T(
          'Gravitas is a static site. There is no account, no login, no analytics, no telemetry and no server that receives anything.',
          'Gravitas es un sitio estático. No hay cuenta, ni inicio de sesión, ni analítica, ni telemetría, ni servidor que reciba nada.'
        ),
        T(
          'A student’s answers, notebook and progress stay in the browser they were made in. They leave it only when the student exports them: a PDF report, a progress file or a token.',
          'Las respuestas, el cuaderno y el progreso del estudiante permanecen en el navegador donde se hicieron. Salen de él solo cuando el estudiante los exporta: un informe en PDF, un archivo de progreso o una ficha.'
        ),
        T(
          'The report carries whatever name the student typed into it. Ask students to type what you want to see, and nothing more than that.',
          'El informe lleva el nombre que el estudiante haya escrito en él. Pida que escriban lo que usted quiere ver, y nada más.'
        ),
        T(
          'Submission review reads files in your browser, keeps nothing and sends nothing.',
          'La revisión de entregas lee archivos en su navegador, no guarda nada y no envía nada.'
        ),
        T(
          'Reading a live archive, where an investigation offers it, is opt-in and never on the path of an investigation.',
          'La lectura de un archivo en vivo, donde una investigación la ofrece, es opcional y nunca forma parte del recorrido de una investigación.'
        ),
        T(
          'Because nothing is collected, nobody here learns that something went wrong unless you say so.',
          'Como no se recoge nada, nadie aquí se entera de que algo falló a menos que usted lo diga.'
        ),
      ])
    ),
    section(
      'help',
      T(
        'Getting help and reporting a problem',
        'Obtener ayuda e informar de un problema'
      ),
      P(
        'Gravitas is maintained by one person alongside a teaching load. Expect an answer within a week or two, usually.',
        'Gravitas lo mantiene una sola persona junto con su carga docente. Cuente con una respuesta en una o dos semanas, normalmente.'
      ) +
        list([
          `${T('Something is wrong:', 'Algo falla:')} <a href="${REPO}/issues/new">${T('open an issue', 'abra una incidencia')}</a>. ${T(
            'Include a share link (press Share and paste the link, which reproduces the state), the browser and its version, and what you expected instead.',
            'Incluya un enlace para compartir (pulse Compartir y pegue el enlace, que reproduce el estado), el navegador y su versión, y lo que esperaba en su lugar.'
          )}`,
          `${T('A number looks wrong:', 'Un número parece incorrecto:')} ${a('/validation/', 'the validation page', 'la página de validación')} ${T('may answer it; if it disagrees with what you see, that is a good report.', 'puede responderlo; si no coincide con lo que ve, es un buen informe.')}`,
          `${T('A question that is not a bug, or how a class went:', 'Una pregunta que no es un error, o cómo fue un grupo:')} <a href="${REPO}/blob/main/SUPPORT.md">SUPPORT.md</a>.`,
          `${T('A security problem:', 'Un problema de seguridad:')} <a href="${REPO}/blob/main/SECURITY.md">SECURITY.md</a> ${T('says how to report it. Do not open a public issue.', 'dice cómo informarlo. No abra una incidencia pública.')}`,
        ])
    ),
    section(
      'cite',
      T('How to cite', 'Cómo citar'),
      P(
        'Use the citation file in the repository, which GitHub turns into BibTeX and APA. Every dataset an adoption page lists carries its own license and the citation its publisher asks for. The teaching material is CC BY 4.0: say where it came from.',
        'Use el archivo de citas del repositorio, que GitHub convierte en BibTeX y APA. Cada conjunto de datos que enumera una página de adopción lleva su propia licencia y la cita que pide su editor. El material docente es CC BY 4.0: indique de dónde procede.'
      ) +
        `<p><a class="ui-button" href="${REPO}/blob/main/CITATION.cff">${T('The citation file', 'El archivo de citas')}</a></p>`
    ),
    `<p><a href="/teaching/">${T('Back to Teach', 'Volver a Enseñar')}</a></p>`,
  ].join('\n');

  const title = {
    en: 'Adopter’s guide',
    es: 'Guía de adopción',
  };
  const text = pageHtml({
    file,
    title: { ...title, html: plain(title) },
    description:
      'The first week and the first semester with Gravitas, what it does and does not do, accessibility, privacy, help and how to cite it.',
    eyebrow: w('crumbTeach'),
    lede: T(
      'Everything an instructor needs to start: the first week, the first semester, what the software does and does not do, access, privacy, help and how to cite it.',
      'Todo lo que necesita quien enseña para empezar: la primera semana, el primer semestre, qué hace y qué no hace el software, acceso, privacidad, ayuda y cómo citarlo.'
    ),
    body,
    crumb: `<a href="/teaching/">${w('crumbTeach')}</a>`,
    script: `    <script type="module">\n      import { mountShell } from '/js/shell.js';\n      try {\n        if ((localStorage.getItem('gravitas_locale') || '').startsWith('es'))\n          document.documentElement.lang = 'es';\n      } catch {\n        /* storage blocked: English */\n      }\n      mountShell({ onLanguage: () => {} });\n    </script>\n`,
  });
  return { file, html: finish(file, text) };
}

/** Every page, in the order they are written. */
export async function buildAdoption() {
  const S = await sources();
  const pages = [];
  const rows = [];
  for (const e of S.library.entries.filter(x => x.kind === 'investigation')) {
    const p = investigationPage(S, e);
    pages.push(p);
    rows.push(p.row);
  }
  for (const a of S.ACTIVITIES) {
    const p = activityPage(S, a);
    pages.push(p);
    rows.push(p.row);
  }
  pages.push(findPage(S, rows));
  pages.push(alignmentPage(S, rows));
  pages.push(guidePage(S));
  return { pages, rows };
}

/** Where the generated pages live, for the checks that list them. */
export const adoptionFiles = () => {
  const out = [
    `${BASE}/find/index.html`,
    `${BASE}/alignment/index.html`,
    `${BASE}/adopt/index.html`,
  ];
  for (const kind of ['investigation', 'activity']) {
    const dir = path.join(ROOT, BASE, kind);
    if (!existsSync(dir)) continue;
    for (const d of readdirSync(dir))
      out.push(`${BASE}/${kind}/${d}/index.html`);
  }
  return out.sort();
};

const SITEMAP = 'sitemap.xml';
const MAP_START = '  <!-- adoption:start -->';
const MAP_END = '  <!-- adoption:end -->';

/** sitemap.xml with the adoption pages written between its markers. */
export function withSitemap(doc, pages) {
  const a = doc.indexOf(MAP_START);
  const b = doc.indexOf(MAP_END);
  if (a < 0 || b < a) throw new Error(`${SITEMAP} has no adoption markers`);
  const urls = pages.map(
    ({ file }) =>
      `  <url>\n    <loc>${SITE}/${path.dirname(file)}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${file.endsWith('find/index.html') ? '0.7' : '0.5'}</priority>\n  </url>`
  );
  return `${doc.slice(0, a + MAP_START.length)}\n${urls.join('\n')}\n${doc.slice(b)}`;
}

async function main() {
  const check = process.argv.includes('--check');
  const { pages } = await buildAdoption();
  let stale = 0;
  for (const { file, html: text } of pages) {
    const full = path.join(ROOT, file);
    const current = existsSync(full) ? readFileSync(full, 'utf8') : null;
    if (current === text) continue;
    if (check) {
      console.error(`  STALE  ${file}`);
      stale++;
    } else {
      mkdirSync(path.dirname(full), { recursive: true });
      writeFileSync(full, text);
    }
  }
  const map = path.join(ROOT, SITEMAP);
  const doc = readFileSync(map, 'utf8');
  const next = withSitemap(doc, pages);
  if (next !== doc) {
    if (check) {
      console.error(`  STALE  ${SITEMAP}`);
      stale++;
    } else writeFileSync(map, next);
  }
  // A page the generator no longer writes is stale too.
  const wanted = new Set(pages.map(p => p.file));
  for (const f of adoptionFiles())
    if (!wanted.has(f)) {
      console.error(`  UNEXPECTED  ${f}: the generator does not write it`);
      stale++;
    }
  if (check && stale) {
    console.error(
      `${stale} adoption page(s) stale: run node tools/build-adoption-pages.mjs`
    );
    process.exitCode = 1;
  } else
    console.log(
      `${check ? 'Every' : 'Wrote'} adoption page${check ? ' is current' : 's'} (${pages.length}).`
    );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1])
  await main();
