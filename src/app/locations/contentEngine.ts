// Content for the location pages, built from each city's own facts: the
// universities in or near it, the areas it covers, what it is known for
// (which decides which services lead the page), and how research and
// publishing work in its country. Phrasing still varies by a stable hash of
// the slug, but the substance is what differs from one page to the next, so
// two city pages no longer read as the same template with the name swapped.
//
// In the UK, Australia and the USA the pages describe only support that leaves
// the research and writing with the researcher (see serviceScope in
// academia.ts for why).

import type { City } from './cities';
import { COUNTRY_CONTEXT, serviceScope, universitiesFor, type ServiceScope } from './academia';
import { renderKeywords } from './keywordTemplates';

export interface LocationContent {
  scope: ServiceScope;
  title: string;
  description: string;
  h1: string;
  heroIntro: string;
  sections: { title: string; paragraphs: string[] }[];
  services: { name: string; url: string; why: string }[];
  universities: { heading: string; intro: string; names: string[] } | null;
  areas: { heading: string; intro: string; names: string[] } | null;
  faqs: { q: string; a: string }[];
  closing: string;
  keywords: string[];
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

/** "University of X" reads as "the University of X" inside a sentence. */
function the(name: string): string {
  return /^University\b/.test(name) ? `the ${name}` : name;
}

/** "A", "A and B", "A, B and C" */
function listOf(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function scholarNoun(city: City): string {
  if (city.tier === 'metro') return 'research scholars and faculty';
  if (city.tier === 'major') return 'PhD and Masters scholars';
  return city.country === 'India' ? 'research scholars' : 'researchers and postgraduate students';
}

// ── Services ────────────────────────────────────────────────────────────────

type ServiceKey =
  | 'synopsis' | 'thesisStats' | 'spss' | 'stats' | 'r' | 'qual' | 'cs' | 'eng' | 'mgmt' | 'health'
  | 'social' | 'method' | 'manuscript' | 'dissertation' | 'editing' | 'format' | 'publication';

const SERVICES: Record<ServiceKey, { name: string; url: string }> = {
  synopsis: { name: 'PhD synopsis and research proposal', url: '/services/phd-synopsis' },
  thesisStats: { name: 'Thesis statistics', url: '/services/thesis-statistics' },
  spss: { name: 'SPSS data analysis', url: '/services/spss-analysis' },
  stats: { name: 'Statistical analysis', url: '/services/statistical-analysis' },
  r: { name: 'R programming and analysis', url: '/services/r-programming' },
  qual: { name: 'Qualitative and mixed-methods analysis', url: '/services/data-analysis' },
  cs: { name: 'Computer science and AI research', url: '/services/computer-science' },
  eng: { name: 'Engineering research and simulation', url: '/services/engineering' },
  mgmt: { name: 'Management research (SEM, AMOS, SmartPLS)', url: '/services/management' },
  health: { name: 'Nursing and healthcare research', url: '/services/nursing-healthcare' },
  social: { name: 'Social sciences research', url: '/services/social-sciences' },
  method: { name: 'Research methodology', url: '/services/research-methodology' },
  manuscript: { name: 'Manuscript preparation', url: '/services/manuscript-writing' },
  dissertation: { name: 'PhD thesis and dissertation help', url: '/services/dissertation-writing' },
  editing: { name: 'Thesis editing and proofreading', url: '/services/thesis-editing' },
  format: { name: 'Thesis formatting (APA, IEEE, Harvard)', url: '/services/formatting' },
  publication: { name: 'Scopus and SCI journal publication', url: '/services/journal-publication' },
};

type Focus = 'cs' | 'eng' | 'mgmt' | 'health' | 'social' | 'agri';

// What a city is known for decides which services lead its page. Matched
// against the city's profile and university names, so a medical city leads
// with healthcare research and a management city with SEM.
const FOCUS_RULES: [Focus, RegExp][] = [
  ['health', /medical|health|AIIMS|CMC|pharma|nursing|KGMU|NIMHANS|PGIMER|Medicine|Charité|Gulf Medical/i],
  ['mgmt', /\bIIM\b|management|business|commerce|finance|\bISB\b|WU Vienna|Frankfurt School|\bLSE\b/i],
  ['cs', /\bIT\b|software|\bAI\b|deep-tech|IIIT|computer|Silicon|Cyberabad|startup|MBZUAI|Carnegie Mellon/i],
  ['eng', /engineer|\bNIT\b|\bIIT\b|IIEST|NITK|SVNIT|MNIT|MANIT|VNIT|technolog|steel|automobile|textile|space|IIST|KFUPM|KAUST|RWTH|\bTU\b|Technical University|Institute of Technology|Petroleum|Montanuniversität/i],
  ['agri', /agricultur|turmeric|rice bowl|veterinary/i],
  ['social', /\barts\b|social|policy|TISS|Tamil-studies|literacy|cultural|Statistical Institute/i],
];

function focusesOf(city: City, universities: string[]): Focus[] {
  const text = [city.profile?.nickname ?? '', ...(city.profile?.knownFor ?? []), ...universities].join(' | ');
  return FOCUS_RULES.filter(([, re]) => re.test(text)).map(([f]) => f).slice(0, 2);
}

const FOCUS_SERVICE: Record<Focus, { key: ServiceKey; why: (c: string) => string }> = {
  health: { key: 'health', why: (c) => `Clinical, nursing and public-health studies from ${c}'s medical colleges, with sound biostatistics.` },
  mgmt: { key: 'mgmt', why: (c) => `Survey-based management research in ${c}: CFA, SEM and model fit reported the way ABDC reviewers expect.` },
  cs: { key: 'cs', why: (c) => `Machine-learning, AI and software research for ${c}'s tech-focused scholars, with reproducible Python code.` },
  eng: { key: 'eng', why: (c) => `Simulation and modelling in MATLAB, ANSYS and COMSOL for ${c}'s engineering researchers.` },
  agri: { key: 'stats', why: (c) => `Field-trial and experimental-design statistics (ANOVA, RBD, split-plot) for ${c}'s agricultural research.` },
  social: { key: 'social', why: (c) => `Theory-driven social-science and education research for ${c} scholars, with validated scales.` },
};

const BASE_SERVICES: Record<ServiceScope, { key: ServiceKey; why: (c: string) => string }[]> = {
  full: [
    { key: 'dissertation', why: (c) => `Chapter-by-chapter PhD thesis help for ${c} scholars, from literature review to discussion.` },
    { key: 'spss', why: () => 'Reliability, factor analysis, regression and ANOVA, with an interpretation you can defend in your viva.' },
    { key: 'publication', why: () => 'Journal selection, manuscript preparation and revision support until acceptance.' },
    { key: 'synopsis', why: () => 'A focused problem statement, objectives and methodology your committee will approve.' },
    { key: 'editing', why: () => 'Language, structure and referencing checked against your university’s thesis format.' },
    { key: 'method', why: () => 'Sampling, instruments and analysis plans that match your research questions.' },
  ],
  support: [
    { key: 'stats', why: (c) => `Statistical analysis for ${c} researchers, with annotated output and a plain-language explanation.` },
    { key: 'r', why: () => 'Reproducible R scripts for modelling and publication-quality figures.' },
    { key: 'editing', why: () => 'Editing for language, clarity and consistency, within your university’s proofreading policy.' },
    { key: 'method', why: () => 'Advice on design, sampling and the right analysis for your questions.' },
    { key: 'publication', why: () => 'Journal selection, formatting and help responding to reviewers.' },
    { key: 'qual', why: () => 'Thematic and content analysis in NVivo or ATLAS.ti, with a clear audit trail.' },
  ],
};

function servicesFor(city: City, scope: ServiceScope, focuses: Focus[]) {
  const c = city.name;
  const chosen: { key: ServiceKey; why: string }[] = [];
  for (const f of focuses) {
    const s = FOCUS_SERVICE[f];
    if (!chosen.some((x) => x.key === s.key)) chosen.push({ key: s.key, why: s.why(c) });
  }
  // Rotate the base list by the slug's hash so cities without a focus still
  // lead with different services.
  const base = BASE_SERVICES[scope];
  const start = hash(city.slug) % base.length;
  for (const s of [...base.slice(start), ...base.slice(0, start)]) {
    if (chosen.length >= 6) break;
    if (!chosen.some((x) => x.key === s.key)) chosen.push({ key: s.key, why: s.why(c) });
  }
  return chosen.map(({ key, why }) => ({ ...SERVICES[key], why }));
}

// ── Phrase banks ────────────────────────────────────────────────────────────

const HERO_FULL = [
  (c: string, r: string) => `Alpha Research provides PhD thesis help, statistics and journal-publication support to scholars in ${c}, ${r}. From your synopsis to final publication, our IIM- and IIT-alumni team works with you at every stage, and every deliverable comes with a similarity report.`,
  (c: string, r: string) => `Looking for reliable PhD research help in ${c}? Alpha Research helps ${r} scholars with synopsis writing, thesis chapters, SPSS and R analysis, and Scopus and SCI publication, all handled by subject experts.`,
  (c: string, r: string) => `Scholars across ${c} work with Alpha Research for PhD guidance, thesis statistics and journal publication. We pair the demands of ${r}'s universities with experienced researchers who know what examiners and reviewers look for.`,
  (c: string, r: string) => `Whether you are starting a PhD or racing a submission deadline in ${c}, Alpha Research offers confidential research support: problem identification, methodology, data analysis, editing and journal publication, across ${r}.`,
  (c: string, r: string) => `Alpha Research supports PhD and Masters scholars in ${c} and the wider ${r} region through the full research journey: proposal, literature review, statistics, write-up and publication.`,
  (c: string, r: string) => `Get expert, affordable PhD research help in ${c}. Our team supports ${r} scholars in engineering, management, medicine, the sciences and the social sciences, with original work backed by an iThenticate report.`,
];

const HERO_SUPPORT = [
  (c: string) => `Alpha Research gives researchers in ${c} expert help with statistics, data analysis, editing and journal publication. The research and the writing stay yours; we help you analyse it properly, present it clearly and get it published.`,
  (c: string) => `Doctoral and postgraduate researchers in ${c} use Alpha Research for statistical analysis they can explain, editing within their university's rules, and practical help getting papers through peer review.`,
  (c: string) => `Need a statistician, an editor or a publication adviser in ${c}? Alpha Research supports researchers with SPSS, R and Python analysis, methodology advice, language editing and journal submission.`,
];

const SCENE_WITH_PROFILE = [
  (c: string, nick: string, kf: string[]) => `${c} is known as ${nick}, and that shows in its research community. With ${kf[0]} and ${kf[1] ?? 'a growing scholar base'}, the city produces a steady stream of ambitious PhD and Masters candidates, and we match each one with a specialist in their subject.`,
  (c: string, nick: string, kf: string[]) => `As ${nick}, ${c} has a distinct academic identity. ${kf[0] ? `Its strength in ${kf[0]}` : 'Its universities'} means researchers here often work on demanding, discipline-specific problems, so our specialists are matched to your subject rather than assigned at random.`,
  (c: string, nick: string, kf: string[]) => `${c}, ${nick}, has long attracted serious scholars. ${kf.slice(0, 2).join(' and ')} shape the projects we see from the city, and we tailor methodology, tools and journal targets to fit them.`,
];

const SCENE_GENERIC = [
  (c: string, r: string, s: string) => `${c} is home to a committed community of ${s} in ${r}. Balancing coursework, data collection and work or family is hard; we take on the heavy technical work while you stay in charge of your research.`,
  (c: string, r: string, s: string) => `Across ${c} and the neighbouring towns of ${r}, ${s} increasingly look for a dependable research partner rather than one-off help. We support you from the proposal through to a published paper.`,
  (c: string, r: string, s: string) => `Many ${s} in ${c} come to us after a supervisor asks for stronger methodology, cleaner statistics or a publishable manuscript. Wherever you are in ${r}, we start from your current stage and move the work forward.`,
  (c: string, r: string, s: string) => `Every scholar's project in ${c} is different, so nothing we prepare is reused: each chapter, analysis and paper is built from scratch for that study, and checked with iThenticate before it reaches you.`,
];

const STATS_BY_FOCUS: Record<Focus | 'default', (c: string) => string> = {
  mgmt: (c) => `Most management theses from ${c} rest on survey data, so we handle the whole chain: questionnaire coding, reliability (Cronbach's alpha), exploratory and confirmatory factor analysis, and structural equation modelling in AMOS or SmartPLS, with model fit and validity reported correctly.`,
  health: (c) => `Medical and nursing research from ${c} needs careful biostatistics: sample-size justification, the right tests for clinical data, survival and regression analysis, and effect sizes your ethics committee and examiners will accept.`,
  cs: (c) => `For ${c}'s computer-science researchers we build and benchmark models in Python (scikit-learn, TensorFlow, PyTorch), design fair experiments and report accuracy, precision, recall, F1 and AUC the way reviewers expect.`,
  eng: (c) => `Engineering researchers in ${c} come to us for simulation and analysis in MATLAB/Simulink, ANSYS and COMSOL, design-of-experiments and regression modelling, and results written up as clear tables and figures.`,
  agri: (c) => `Agricultural and field research from ${c} depends on the right experimental design. We analyse RBD, factorial and split-plot trials with ANOVA and post-hoc tests in R or SPSS, and present the results in journal style.`,
  social: (c) => `Social-science and education researchers in ${c} use us for validated scales, reliability and factor analysis, regression and ANOVA, and qualitative coding in NVivo, with every choice documented for your methodology chapter.`,
  default: (c) => `Scholars in ${c} most often ask us for SPSS and R analysis: data cleaning, reliability, t-tests, ANOVA, correlation and regression, with annotated output and a plain-language interpretation you can defend in your viva.`,
};

const PUBLICATION = [
  (c: string) => `For publication, we help ${c} researchers choose a realistic venue (Scopus, SCI/SCIE, IEEE, PubMed or ABDC-listed), prepare the manuscript to that journal's exact requirements, and support you through peer-review revisions until acceptance.`,
  (c: string) => `Getting published from ${c} is easier with a partner who knows indexing. We match your study to suitable Scopus- and Web of Science-indexed journals, format it precisely, draft the cover letter and help you answer reviewers.`,
  (c: string) => `We take ${c} researchers all the way to publication: journal selection, manuscript preparation, submission and revisions, with honest advice about scope, fit and realistic timelines.`,
];

const TRUST_FULL = [
  (c: string) => `Scholars in ${c} choose Alpha Research because we are clear about timelines and prices, keep every project confidential, and send a similarity report with every deliverable.`,
  (c: string) => `What sets us apart for ${c} researchers is accountability: one point of contact, revisions within scope, on-time delivery even for urgent deadlines, and work you can explain and defend.`,
  (c: string) => `${c} scholars stay with us because the quality is consistent: real subject experts, defensible methodology, clean statistics and honest guidance, with complete confidentiality.`,
];

const CLOSING_FULL = [
  (c: string) => `Ready to move your research forward in ${c}? Contact Alpha Research for a free consultation and a clear plan for your thesis, paper or publication.`,
  (c: string) => `Tell us your stage and deadline, and we will map out the quickest route to a finished, defensible thesis or published paper from ${c}.`,
  (c: string) => `Start your ${c} research project with a team that delivers original work on time. Get in touch for a confidential discussion of what you need.`,
];

const CLOSING_SUPPORT = [
  (c: string) => `Tell us about your data, your draft or your target journal, and we will send a clear plan and quote for researchers in ${c}.`,
  (c: string) => `Need a statistician or an editor you can rely on in ${c}? Get in touch for a confidential discussion and a free quote.`,
];

// ── Page assembly ───────────────────────────────────────────────────────────

const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, '')}.`);

export function generateLocationContent(city: City): LocationContent {
  const h = hash(city.slug);
  const c = city.name;
  const r = city.region;
  const scope = serviceScope(city.country);
  const uni = universitiesFor(city);
  const focuses = focusesOf(city, uni?.source === 'city' ? uni.names : []);
  const primary: Focus | 'default' = focuses[0] ?? 'default';
  const aka = city.alsoKnownAs?.length ? ` (${city.alsoKnownAs.join(', ')})` : '';

  // Title, description and H1 carry the city's own high-intent searches.
  // Search results show about 60 characters: long city names get the short form.
  const title =
    scope === 'full'
      ? c.length <= 12
        ? `PhD Thesis Help & Journal Publication in ${c} | Alpha Research`
        : `PhD Thesis & Publication Help in ${c} | Alpha Research`
      : `PhD Statistics & Editing Support in ${c} | Alpha Research`;
  const uniPart = uni && uni.source === 'city' ? ` at ${the(uni.names[0])}` : '';
  const description = clip(
    scope === 'full'
      ? `PhD thesis help, SPSS and R statistics and Scopus publication support for scholars in ${c}${aka}${uniPart}. iThenticate report with every deliverable. Free quote.`
      : `Statistical analysis, editing and journal publication support for researchers in ${c}${uniPart}. The research and the writing stay yours. Free quote.`,
    160,
  );
  const h1 =
    scope === 'full'
      ? `PhD Thesis, Statistics & Journal Publication Support in ${c}`
      : `Statistics, Editing & Publication Support for Researchers in ${c}`;

  const heroIntro = scope === 'full' ? pick(HERO_FULL, h)(c, r) : pick(HERO_SUPPORT, h)(c);

  const services = servicesFor(city, scope, focuses);
  const lower = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);
  const mostAsked =
    `Scholars in ${c} most often come to us for ${listOf(services.slice(0, 3).map((x) => lower(x.name)))}` +
    (uni?.source === 'city' ? `, many of them enrolled at ${listOf(uni.names.slice(0, 2).map(the))}.` : '.');

  let scene =
    city.profile?.nickname && city.profile?.knownFor
      ? pick(SCENE_WITH_PROFILE, h >> 2)(c, city.profile.nickname, city.profile.knownFor)
      : pick(SCENE_GENERIC, h >> 2)(c, r, scholarNoun(city));
  if (city.alsoKnownAs?.length) scene += ` Whether you know it as ${c} or ${listOf(city.alsoKnownAs)}, we work with scholars across the whole city.`;

  const sections =
    scope === 'full'
      ? [
          { title: `PhD thesis help in ${c}${aka}`, paragraphs: [scene, mostAsked] },
          { title: `Statistics and data analysis for ${c} researchers`, paragraphs: [STATS_BY_FOCUS[primary](c)] },
          { title: `Scopus, SCI and Web of Science publication from ${c}`, paragraphs: [pick(PUBLICATION, h >> 6)(c)] },
          { title: `Working to your university's rules`, paragraphs: [COUNTRY_CONTEXT[city.country](c)] },
          { title: `Why ${c} scholars choose Alpha Research`, paragraphs: [pick(TRUST_FULL, h >> 8)(c)] },
        ]
      : [
          { title: `Statistics and data analysis in ${c}`, paragraphs: [STATS_BY_FOCUS[primary](c), `You receive the data files, the full output and a written interpretation that links every result to your research questions, so you can explain and defend each number yourself.`] },
          { title: `Editing and proofreading for ${c} researchers`, paragraphs: [`We edit for language, clarity, consistency and referencing style (APA, Harvard, Vancouver, IEEE or your journal's own), and we keep to your university's proofreading policy: we suggest changes and explain them, and you decide what to accept.`] },
          { title: `Journal publication support from ${c}`, paragraphs: [pick(PUBLICATION, h >> 6)(c)] },
          { title: `Working within your university's rules`, paragraphs: [COUNTRY_CONTEXT[city.country](c)] },
        ];


  const universities = uni
    ? {
        heading: uni.source === 'city' ? `Universities we support in ${c}` : `Universities scholars in ${c} study with`,
        intro:
          uni.source === 'city'
            ? `We regularly work with researchers from these institutions in and around ${c}, and follow each one's own thesis format, citation style and similarity limits.`
            : uni.source === 'region'
              ? `Scholars in ${c} are usually enrolled with, or at colleges affiliated to, the main universities of ${r}. We know their thesis formats and requirements:`
              : `Researchers in ${c} often work with or study at universities elsewhere in ${city.country}, including:`,
        names: uni.names,
      }
    : null;

  const areas = city.areas?.length
    ? {
        heading: `Areas we cover in ${c}`,
        intro: `We work with researchers across ${c}, entirely online, including:`,
        names: city.areas,
      }
    : null;

  const faqs: { q: string; a: string }[] = [];
  if (uni && uni.source !== 'country') {
    const named = listOf(uni.names.slice(0, 2).map(the));
    faqs.push({
      q: `Do you support scholars at ${named}?`,
      a: `Yes. We work with researchers from ${listOf(uni.names.map(the))}${uni.source === 'region' ? ' and the colleges affiliated to them' : ''}. We follow your university's own thesis format, citation style and ${scope === 'full' ? 'similarity limits' : 'research-integrity and proofreading policies'}.`,
    });
  }
  if (scope === 'support') {
    faqs.push({
      q: 'Do you write theses or assignments for students?',
      a: `No. For researchers in ${c} we provide statistical analysis, methodology advice, editing and publication support. The research and the writing remain yours, in line with your university's academic-integrity policy.`,
    });
  }
  const statsQ: Record<Focus | 'default', string> = {
    mgmt: 'Can you run SEM in AMOS or SmartPLS for my management research?',
    health: `Do you handle biostatistics for medical and nursing research in ${c}?`,
    cs: `Can you implement and benchmark machine-learning models for my ${c} research?`,
    eng: `Can you help with MATLAB, ANSYS or COMSOL work for an engineering PhD in ${c}?`,
    agri: 'Can you analyse field-trial data (RBD, factorial, split-plot)?',
    social: 'Can you help with scale validation and NVivo coding for social-science research?',
    default: `Can you help with SPSS or R analysis for my ${c} thesis?`,
  };
  const statsA: Record<Focus | 'default', string> = {
    mgmt: 'Yes: CFA, SEM and mediation or moderation analysis in AMOS or SmartPLS, with reliability, validity and model fit reported in full.',
    health: 'Yes: sample-size calculation, clinical and survey statistics, survival analysis and effect sizes, written up for your ethics committee and examiners.',
    cs: 'Yes: implementation in Python with scikit-learn, TensorFlow or PyTorch, fair train/test protocols, and properly reported metrics.',
    eng: 'Yes: simulation and modelling in MATLAB/Simulink, ANSYS or COMSOL, with validated results and clear figures.',
    agri: 'Yes: ANOVA with the right error terms, post-hoc tests and journal-style tables, in R or SPSS.',
    social: 'Yes: reliability and factor analysis for your scales, regression and ANOVA, and thematic coding in NVivo.',
    default: 'Yes: data cleaning, reliability, t-tests, ANOVA, correlation and regression, with an interpretation you can defend.',
  };
  faqs.push({
    q: statsQ[primary],
    a: uni?.source === 'city' ? `${statsA[primary]} We regularly do this for researchers from ${the(uni.names[0])}.` : statsA[primary],
  });
  const journals: Record<Focus | 'default', string> = {
    mgmt: 'ABDC-listed and Scopus-indexed management, marketing and finance journals',
    health: 'PubMed/MEDLINE- and Scopus-indexed medical, nursing and public-health journals',
    cs: 'IEEE, ACM, Springer and Elsevier computer-science journals and conferences',
    eng: 'IEEE, Elsevier, Springer and other Scopus- and SCI-indexed engineering journals',
    agri: 'Scopus- and Web of Science-indexed agricultural and life-science journals',
    social: 'Scopus- and SSCI-indexed social-science and education journals',
    default: 'Scopus- and Web of Science-indexed journals in your field',
  };
  faqs.push({
    q: `Which journals can ${c} researchers publish in with your help?`,
    a: `Most often ${journals[primary]}. We shortlist titles that fit your topic and timeline, format the manuscript to the journal's rules and support you through peer review.`,
  });
  if (city.areas?.length) {
    faqs.push({
      q: `Do you work with researchers in ${listOf(city.areas.slice(0, 2))}?`,
      a: `Yes. We support researchers across ${c}, including ${listOf(city.areas.slice(0, 6))}. Everything is handled online, by email, phone and video call.`,
    });
  } else {
    faqs.push({
      q: `Do I need to visit an office in ${c}?`,
      a: `No. We work with ${c} researchers entirely online, by email, phone and video call, so you get expert support wherever you are in ${r}.`,
    });
  }

  const closing = scope === 'full' ? pick(CLOSING_FULL, h >> 10)(c) : pick(CLOSING_SUPPORT, h >> 10)(c);

  const allKeywords = renderKeywords(c);
  const keywords = (scope === 'full' ? allKeywords : allKeywords.filter((k) => !/writ|order|hire|cheap|dissertation|thesis/i.test(k))).slice(0, 30);

  return { scope, title, description, h1, heroIntro, sections, services, universities, areas, faqs, closing, keywords };
}
