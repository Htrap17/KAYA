// eslint-disable-next-line @typescript-eslint/no-require-imports
const pptxgen = require("pptxgenjs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");

const pptx = new pptxgen();
const LIMIT = Number(process.env.LIMIT || 10);
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Taktline AI";
pptx.company = "Kaya AI India Hackathon 2026";
pptx.subject = "Track 2 — Supply Chain project proposal";
pptx.title = "Taktline AI — The material-readiness brain for construction";
pptx.lang = "en-IN";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-IN",
};
pptx.defineSlideMaster({
  title: "LIGHT",
  background: { color: "F4F5F1" },
  objects: [
    { rect: { x: 0, y: 7.33, w: 13.333, h: 0.17, fill: { color: "0E1C19" }, line: { color: "0E1C19" } } },
  ],
  slideNumber: { x: 12.72, y: 7.02, w: 0.3, h: 0.18, color: "73807B", fontSize: 8, align: "right" },
});

const C = {
  ink: "10201D", paper: "F4F5F1", white: "FFFFFF", line: "DCE2DE", muted: "68736F",
  teal: "197C68", lime: "C9F069", red: "D94D47", orange: "E88933", blue: "4B75D1",
  paleGreen: "EAF4EE", paleRed: "F9E8E6", paleOrange: "FFF0DD", paleBlue: "E9EEFB",
};

const S = pptx.ShapeType;
function addText(slide, text, x, y, w, h, opts = {}) {
  slide.addText(text, {
    x, y, w, h, fontFace: opts.fontFace || "Aptos", fontSize: opts.fontSize || 14,
    color: opts.color || C.ink, bold: opts.bold || false, breakLine: false,
    margin: opts.margin ?? 0, valign: opts.valign || "mid", align: opts.align || "left",
    fit: "shrink", paraSpaceAfterPt: 0, lineSpacingMultiple: 1.0,
    isTextBox: true, ...opts,
  });
}
function box(slide, x, y, w, h, fill = C.white, radius = 0.12, line = C.line) {
  slide.addShape(radius ? S.roundRect : S.rect, { x, y, w, h, rectRadius: radius, fill: { color: fill }, line: { color: line, width: 0.8 }, radius });
}
function rule(slide, x, y, w, color = C.line, width = 1) {
  slide.addShape(S.line, { x, y, w, h: 0, line: { color, width } });
}
function pill(slide, label, x, y, w, fill, color) {
  slide.addShape(S.roundRect, { x, y, w, h: 0.28, rectRadius: 0.14, fill: { color: fill }, line: { color: fill } });
  addText(slide, label, x, y + 0.01, w, 0.23, { fontSize: 8, bold: true, color, align: "center" });
}
function brand(slide, dark = false) {
  slide.addShape(S.roundRect, { x: 0.55, y: 0.35, w: 0.38, h: 0.38, rectRadius: 0.08, fill: { color: C.lime }, line: { color: C.lime } });
  addText(slide, "⌁", 0.55, 0.34, 0.38, 0.38, { fontSize: 23, bold: true, color: C.ink, align: "center" });
  addText(slide, "taktline.ai", 1.02, 0.38, 1.45, 0.22, { fontSize: 13, bold: true, color: dark ? C.white : C.ink });
  addText(slide, "MATERIAL INTELLIGENCE", 1.03, 0.6, 1.8, 0.13, { fontSize: 5.8, bold: true, color: dark ? "78908A" : "7A8782", charSpacing: 1.4 });
}
function sectionTitle(slide, kicker, title, subtitle) {
  addText(slide, kicker.toUpperCase(), 0.62, 0.95, 3.2, 0.22, { fontSize: 8, bold: true, color: C.teal, charSpacing: 1.1 });
  addText(slide, title, 0.62, 1.23, 12.0, 0.58, { fontSize: 28, bold: true, color: C.ink, breakLine: true });
  if (subtitle) addText(slide, subtitle, 0.62, 1.82, 11.8, 0.42, { fontSize: 12, color: C.muted });
}
function footer(slide, label = "KAYA AI INDIA HACKATHON 2026 · TRACK 2") {
  addText(slide, label, 0.62, 7.02, 5.7, 0.17, { fontSize: 7, bold: true, color: "73807B", charSpacing: 0.8 });
}
function chevron(slide, x1, y1, x2, y2, color = C.teal, width = 2) {
  slide.addShape(S.line, { x: x1, y: y1, w: x2 - x1, h: y2 - y1, line: { color, width, beginArrowType: "none", endArrowType: "triangle" } });
}

// 1 — Cover
if (LIMIT >= 1) {
  const slide = pptx.addSlide();
  slide.background = { color: C.ink };
  brand(slide, true);
  pill(slide, "TRACK 2 · SUPPLY CHAIN", 10.55, 0.42, 2.15, "213731", C.lime);
  addText(slide, "Construction materials\nshould not surprise you.", 0.75, 1.42, 8.8, 1.7, { fontSize: 35, bold: true, color: C.white, breakLine: true, valign: "top", lineSpacingMultiple: 0.88 });
  addText(slide, "Taktline AI predicts material-readiness failures, proves why they will happen, and launches the best recovery plan before the delay reaches site.", 0.78, 3.35, 6.8, 0.85, { fontSize: 15, color: "B7C7C2", breakLine: true, valign: "top" });
  box(slide, 8.25, 1.38, 4.25, 4.72, "152A25", 0.16, "2A423C");
  addText(slide, "LIVE MATERIAL FORECAST", 8.65, 1.78, 2.7, 0.18, { fontSize: 7, bold: true, color: C.lime, charSpacing: 1.0 });
  addText(slide, "PKG-042", 8.65, 2.18, 1.0, 0.22, { fontSize: 9, bold: true, color: "849994" });
  addText(slide, "Unitized curtain wall panels", 8.65, 2.48, 3.2, 0.52, { fontSize: 18, bold: true, color: C.white });
  rule(slide, 8.65, 3.18, 3.42, "395149", 1);
  addText(slide, "NEED ON SITE", 8.65, 3.48, 1.2, 0.18, { fontSize: 7, bold: true, color: "839791" });
  addText(slide, "19 Aug", 8.65, 3.75, 1.35, 0.34, { fontSize: 20, bold: true, color: C.white });
  chevron(slide, 10.05, 3.91, 10.67, 3.91, "6F8780", 1.4);
  addText(slide, "PREDICTED", 10.82, 3.48, 1.2, 0.18, { fontSize: 7, bold: true, color: "839791" });
  addText(slide, "28 Aug", 10.82, 3.75, 1.3, 0.34, { fontSize: 20, bold: true, color: "F28A81" });
  box(slide, 8.65, 4.49, 3.42, 0.84, "203A33", 0.09, "355348");
  addText(slide, "9 DAYS", 8.88, 4.62, 1.25, 0.28, { fontSize: 17, bold: true, color: C.lime });
  addText(slide, "RECOVERABLE", 8.88, 4.91, 1.25, 0.16, { fontSize: 6, bold: true, color: "8BA099", charSpacing: 1 });
  addText(slide, "91% confidence", 10.55, 4.7, 1.25, 0.22, { fontSize: 9, bold: true, color: C.white, align: "right" });
  addText(slide, "THE MATERIAL-READINESS BRAIN FOR CONSTRUCTION", 0.78, 6.72, 6.5, 0.23, { fontSize: 8, bold: true, color: C.lime, charSpacing: 1.3 });
}

// 2 — Problem
if (LIMIT >= 2) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "The problem", "Materials do not arrive late. The warning arrives late.", "Project teams can see status, but they cannot see the chain reaction until recovery becomes expensive.");
  const cards = [
    ["01", "Data is fragmented", "Schedules, submittals, POs, emails, fabrication updates and logistics events each tell only part of the story.", C.paleBlue, C.blue],
    ["02", "Status is backward-looking", "‘In fabrication’ sounds normal even when approval delay and vendor velocity already guarantee a missed need date.", C.paleOrange, C.orange],
    ["03", "Recovery starts too late", "By the time the issue reaches site, teams are choosing between costly expediting and idle crews—not prevention.", C.paleRed, C.red],
  ];
  cards.forEach((c, i) => {
    const x = 0.62 + i * 4.16;
    box(slide, x, 2.62, 3.78, 2.58, C.white, 0.14, C.line);
    pill(slide, c[0], x + 0.25, 2.89, 0.48, c[3], c[4]);
    addText(slide, c[1], x + 0.25, 3.38, 3.05, 0.35, { fontSize: 17, bold: true });
    addText(slide, c[2], x + 0.25, 3.88, 3.17, 0.92, { fontSize: 11, color: C.muted, breakLine: true, valign: "top" });
  });
  box(slide, 0.62, 5.52, 12.08, 0.95, C.ink, 0.11, C.ink);
  addText(slide, "THE QUESTION NO CURRENT DASHBOARD ANSWERS", 0.94, 5.71, 3.25, 0.18, { fontSize: 7, bold: true, color: C.lime, charSpacing: 1.1 });
  addText(slide, "Will this package actually arrive when the schedule needs it—and what should we do today?", 4.12, 5.67, 8.18, 0.36, { fontSize: 16, bold: true, color: C.white, align: "right" });
}

// 3 — Solution
if (LIMIT >= 3) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "The solution", "A live Material Readiness Graph", "Taktline connects every package to the evidence and downstream activities that determine whether it is truly ready.");
  const nodes = [
    { x: 0.72, y: 2.86, w: 2.05, h: 0.8, t: "Submittal\napproval", c: C.paleBlue, k: C.blue },
    { x: 0.72, y: 4.18, w: 2.05, h: 0.8, t: "Vendor\ncommitments", c: C.paleOrange, k: C.orange },
    { x: 3.45, y: 3.48, w: 2.45, h: 1.14, t: "MATERIAL PACKAGE\nPKG-042", c: C.ink, k: C.lime, dark: true },
    { x: 6.65, y: 2.45, w: 2.05, h: 0.8, t: "Fabrication\nmilestones", c: C.paleGreen, k: C.teal },
    { x: 6.65, y: 3.7, w: 2.05, h: 0.8, t: "Logistics\nevents", c: C.paleBlue, k: C.blue },
    { x: 6.65, y: 4.95, w: 2.05, h: 0.8, t: "Site need\nactivity", c: C.paleRed, k: C.red },
    { x: 9.72, y: 3.38, w: 2.75, h: 1.38, t: "PREDICTED READINESS\n28 AUG · +9 DAYS\n87% CONFIDENCE", c: "16302A", k: C.lime, dark: true },
  ];
  nodes.forEach(n => { box(slide, n.x, n.y, n.w, n.h, n.c, 0.1, n.c); addText(slide, n.t, n.x + .15, n.y + .08, n.w - .3, n.h - .16, { fontSize: n.dark ? 11 : 12, bold: true, color: n.dark ? C.white : C.ink, breakLine: true, align: "center" }); });
  chevron(slide, 2.78, 3.25, 3.4, 3.78, "9BA9A4", 1.3);
  chevron(slide, 2.78, 4.18, 3.4, 4.48, "9BA9A4", 1.3);
  chevron(slide, 5.92, 2.92, 6.58, 3.84, "9BA9A4", 1.3);
  chevron(slide, 5.92, 4.03, 6.58, 4.07, "9BA9A4", 1.3);
  chevron(slide, 5.92, 4.2, 6.58, 5.32, "9BA9A4", 1.3);
  chevron(slide, 8.75, 4.08, 9.65, 4.08, C.teal, 2.1);
  pill(slide, "TIME-AWARE", 3.91, 4.82, 1.55, "DDF0A9", C.ink);
  addText(slide, "One shared model of what changed, what it affects and what will happen next.", 0.73, 6.17, 11.95, 0.32, { fontSize: 15, bold: true, color: C.teal, align: "center" });
}

// 4 — Demo
if (LIMIT >= 4) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "Working prototype", "From hidden risk to approved recovery in under 90 seconds", "A complete decision loop, demonstrated with representative construction project data.");
  const img = path.resolve(__dirname, "..", "artifacts", "taktline-dashboard.png");
  slide.addImage({ path: img, x: 4.62, y: 2.46, w: 7.72, h: 4.26 });
  slide.addShape(S.roundRect, { x: 4.55, y: 2.39, w: 7.86, h: 4.4, rectRadius: 0.12, fill: { color: "FFFFFF", transparency: 100 }, line: { color: "CBD4D0", width: 1.2 } });
  const flow = [
    ["1", "Predict", "28 Aug arrival\n+9 days late"],
    ["2", "Prove", "Six cited\nevidence signals"],
    ["3", "Recover", "Three costed\ninterventions"],
    ["4", "Act", "Human-approved\nworkflow launch"],
  ];
  flow.forEach((f, i) => {
    const y = 2.5 + i * 1.03;
    pill(slide, f[0], 0.72, y + .05, 0.42, i === 3 ? C.lime : C.paleGreen, C.teal);
    addText(slide, f[1], 1.3, y, 1.35, 0.28, { fontSize: 14, bold: true });
    addText(slide, f[2], 2.55, y - .02, 1.62, 0.52, { fontSize: 10, color: C.muted, breakLine: true });
    if (i < 3) rule(slide, .92, y + .55, 0, "B9C7C2", 1);
  });
  box(slide, 0.72, 6.15, 3.45, 0.58, C.ink, 0.08, C.ink);
  addText(slide, "Live engine · 20k scenarios · P10/P50/P90 · 3 plans ranked", 0.9, 6.28, 3.08, 0.2, { fontSize: 8, bold: true, color: C.lime, align: "center" });
}

// 5 — Architecture
if (LIMIT >= 5) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "Intelligence architecture", "Five layers turn scattered project data into coordinated action", "Each layer can be validated independently, making the system feasible to build and safe to trust.");
  const layers = [
    ["1", "CONNECT", "P6 / MS Project\nSubmittals · ERP · Email\nGPS / vendor portals", C.paleBlue, C.blue],
    ["2", "UNDERSTAND", "ColPali visual retrieval\nQwen-VL extraction\nReadiness GraphRAG", C.paleGreen, C.teal],
    ["3", "PREDICT", "Chronos/TimesFM priors\nSurvival + Monte Carlo\nConformal intervals", C.paleOrange, C.orange],
    ["4", "DECIDE", "CP-SAT scenarios\nExpected-value ranking\nConstraint checks", C.paleRed, C.red],
    ["5", "ACT + LEARN", "LangGraph approval gate\nOutcome feedback\nVendor profiles", "E6F2BC", "6A8C1E"],
  ];
  layers.forEach((l, i) => {
    const x = 0.58 + i * 2.5;
    box(slide, x, 2.62, 2.18, 3.25, C.white, 0.13, C.line);
    slide.addShape(S.rect, { x, y: 2.62, w: 2.18, h: 0.12, fill: { color: l[4] }, line: { color: l[4] } });
    pill(slide, l[0], x + .2, 2.98, .44, l[3], l[4]);
    addText(slide, l[1], x + .2, 3.53, 1.78, .25, { fontSize: 11, bold: true, color: l[4], charSpacing: .8 });
    addText(slide, l[2], x + .2, 4.05, 1.78, 1.12, { fontSize: 10, color: C.muted, breakLine: true, valign: "top" });
    if (i < 4) chevron(slide, x + 2.18, 4.24, x + 2.46, 4.24, "A9B4B0", 1.2);
  });
  box(slide, 0.58, 6.16, 12.18, 0.47, "E9EFEB", 0.06, "E9EFEB");
  addText(slide, "SAFETY PRINCIPLE", .78, 6.28, 1.4, .16, { fontSize: 7, bold: true, color: C.teal, charSpacing: .8 });
  addText(slide, "Every forecast is cited. Every commercial or external action requires human approval.", 2.25, 6.25, 9.9, .2, { fontSize: 10, bold: true, color: C.ink });
}

// 6 — Technical depth
if (LIMIT >= 6) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "Technical innovation", "The language model explains. The forecasting stack decides.", "Taktline goes deeper than an API call by combining construction-specific structure, probability and optimisation.");
  box(slide, 0.63, 2.54, 4.0, 3.72, C.ink, 0.15, C.ink);
  addText(slide, "NOT A BLACK BOX", .94, 2.88, 2.4, .19, { fontSize: 8, bold: true, color: C.lime, charSpacing: 1.0 });
  addText(slide, "Predicted on-site date", .94, 3.35, 2.6, .25, { fontSize: 12, color: "AFC0BA" });
  addText(slide, "28 Aug", .94, 3.72, 2.0, .53, { fontSize: 30, bold: true, color: C.white });
  pill(slide, "87% CONFIDENCE", 2.8, 3.81, 1.32, "28463F", C.lime);
  rule(slide, .94, 4.42, 3.35, "385049", 1);
  addText(slide, "19 Aug baseline  +  6d approvals  +  4d vendor velocity  +  2d transit  −  3d recoverable float", .94, 4.67, 3.25, .82, { fontSize: 10, color: "B8C7C2", breakLine: true, valign: "top" });
  addText(slide, "= a traceable probability distribution, not a generated guess", .94, 5.63, 3.22, .36, { fontSize: 9, bold: true, color: C.lime });
  const tech = [
    ["ColPali + Qwen2.5-VL", "Retrieve visually rich pages, then extract cited commitments, dates, blockers and even physical progress from images."],
    ["Survival + Chronos/TimesFM", "Blend censored event-time learning with a pretrained time-series prior when local project history is sparse."],
    ["Graph Monte Carlo propagation", "Carry 20,000 milestone scenarios into the exact downstream P6 activities and cost exposure they can affect."],
    ["Conformal + CP-SAT", "Calibrate P10/P50/P90 intervals, then solve feasible recovery actions against schedule and logistics constraints."],
  ];
  tech.forEach((t, i) => {
    const y = 2.55 + i * .93;
    pill(slide, String(i + 1), 5.12, y + .04, .38, i === 3 ? "E6F2BC" : C.paleGreen, C.teal);
    addText(slide, t[0], 5.66, y, 2.63, .24, { fontSize: 12, bold: true });
    addText(slide, t[1], 8.12, y - .02, 4.52, .55, { fontSize: 9.5, color: C.muted, breakLine: true, valign: "top" });
    if (i < 3) rule(slide, 5.66, y + .65, 6.95, "E0E5E2", .8);
  });
  pill(slide, "LLM ROLE", 5.14, 6.17, 1.02, "DFF0A6", C.ink);
  addText(slide, "Explain, retrieve and prepare actions—grounded in the model outputs and cited evidence.", 6.32, 6.16, 6.05, .24, { fontSize: 10, bold: true, color: C.teal });
}

// 7 — Recovery
if (LIMIT >= 7) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "Agentic recovery", "Do not just predict the delay. Find the best move.", "Taktline simulates feasible interventions, ranks expected project value and prepares the chosen workflow.");
  const rows = [
    ["Split by install sequence", "9 days", "+₹2.1L", "91%", "Protects critical path", C.paleGreen, C.teal],
    ["Resequence façade crews", "6 days", "₹0", "76%", "Leaves 3 days exposed", C.white, C.orange],
    ["Expedite line-haul", "4 days", "+₹4.8L", "84%", "Still 5 days late", C.white, C.red],
  ];
  addText(slide, "RECOVERY OPTION", .84, 2.62, 3.3, .2, { fontSize: 7, bold: true, color: "7C8984", charSpacing: .8 });
  addText(slide, "DAYS", 6.15, 2.62, 1.0, .2, { fontSize: 7, bold: true, color: "7C8984", align: "center" });
  addText(slide, "COST", 7.25, 2.62, 1.0, .2, { fontSize: 7, bold: true, color: "7C8984", align: "center" });
  addText(slide, "CONF.", 8.35, 2.62, 1.0, .2, { fontSize: 7, bold: true, color: "7C8984", align: "center" });
  addText(slide, "OUTCOME", 9.7, 2.62, 2.5, .2, { fontSize: 7, bold: true, color: "7C8984", charSpacing: .8 });
  rows.forEach((r, i) => {
    const y = 2.98 + i * .9;
    box(slide, .64, y, 12.03, .7, r[5], .09, i === 0 ? "7AAD9B" : C.line);
    addText(slide, i === 0 ? "●  " + r[0] : "○  " + r[0], .84, y + .12, 4.8, .25, { fontSize: 11, bold: true, color: i === 0 ? C.teal : C.ink });
    addText(slide, r[1], 6.15, y + .12, 1.0, .25, { fontSize: 11, bold: true, align: "center" });
    addText(slide, r[2], 7.25, y + .12, 1.0, .25, { fontSize: 11, bold: true, align: "center" });
    addText(slide, r[3], 8.35, y + .12, 1.0, .25, { fontSize: 11, bold: true, align: "center" });
    addText(slide, r[4], 9.7, y + .12, 2.5, .25, { fontSize: 10, color: r[6] });
  });
  box(slide, .64, 5.92, 12.03, .66, C.ink, .08, C.ink);
  addText(slide, "HUMAN APPROVES", .9, 6.1, 1.6, .18, { fontSize: 8, bold: true, color: C.lime, charSpacing: .8 });
  addText(slide, "Draft vendor release", 2.78, 6.06, 2.0, .22, { fontSize: 10, bold: true, color: C.white, align: "center" });
  chevron(slide, 4.85, 6.17, 5.28, 6.17, "6D847E", 1);
  addText(slide, "Prepare schedule change", 5.35, 6.06, 2.3, .22, { fontSize: 10, bold: true, color: C.white, align: "center" });
  chevron(slide, 7.76, 6.17, 8.18, 6.17, "6D847E", 1);
  addText(slide, "Notify accountable owners", 8.32, 6.06, 2.4, .22, { fontSize: 10, bold: true, color: C.white, align: "center" });
  chevron(slide, 10.85, 6.17, 11.25, 6.17, "6D847E", 1);
  pill(slide, "LEARN", 11.4, 6.03, .78, "29433C", C.lime);
}

// 8 — Impact
if (LIMIT >= 8) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide, "ILLUSTRATIVE PILOT TARGETS · TO BE VALIDATED WITH PROJECT DATA");
  sectionTitle(slide, "Impact and adoption", "Measure the value in schedule days protected—not alerts generated", "The pilot is designed around operational outcomes that project leaders can audit and finance teams can value.");
  const metrics = [
    ["25%", "LESS MATERIAL-CAUSED\nSCHEDULE VARIANCE", C.red, C.paleRed],
    ["50%", "FASTER RISK\nTRIAGE", C.orange, C.paleOrange],
    [">80%", "EVIDENCE COVERAGE\nFOR AI ALERTS", C.blue, C.paleBlue],
    ["100%", "ACTION AUDIT\nTRAIL", C.teal, C.paleGreen],
  ];
  metrics.forEach((m, i) => {
    const x = .62 + i * 3.06;
    box(slide, x, 2.58, 2.73, 1.48, m[3], .12, m[3]);
    addText(slide, m[0], x + .2, 2.75, 2.3, .5, { fontSize: 27, bold: true, color: m[2] });
    addText(slide, m[1], x + .2, 3.35, 2.3, .48, { fontSize: 8, bold: true, color: C.ink, breakLine: true, charSpacing: .6 });
  });
  box(slide, .62, 4.38, 5.55, 1.72, C.white, .13, C.line);
  addText(slide, "LOW-FRICTION ADOPTION", .9, 4.7, 2.2, .2, { fontSize: 8, bold: true, color: C.teal, charSpacing: .8 });
  addText(slide, "Start with exports from the tools teams already use. No new site hardware. No forced ERP replacement.", .9, 5.08, 4.75, .65, { fontSize: 13, bold: true, breakLine: true, valign: "top" });
  box(slide, 6.45, 4.38, 6.22, 1.72, C.ink, .13, C.ink);
  addText(slide, "PORTFOLIO FLYWHEEL", 6.75, 4.7, 2.2, .2, { fontSize: 8, bold: true, color: C.lime, charSpacing: .8 });
  addText(slide, "Every completed package improves vendor priors, category benchmarks and forecasts for the next project.", 6.75, 5.08, 5.42, .65, { fontSize: 13, bold: true, color: C.white, breakLine: true, valign: "top" });
  addText(slide, "Commercial model: per-project or portfolio subscription · enterprise connectors · private deployment", .68, 6.42, 11.8, .22, { fontSize: 9, bold: true, color: C.muted, align: "center" });
}

// 9 — Roadmap
if (LIMIT >= 9) {
  const slide = pptx.addSlide("LIGHT"); brand(slide); footer(slide);
  sectionTitle(slide, "Feasibility", "A four-week path from prototype to a defensible live pilot", "Build the smallest real intelligence loop first, then expand integrations and autonomy only after it proves value.");
  const weeks = [
    ["WEEK 1", "UNIFY", "Ingest P6, submittal, PO and email exports. Resolve package identities and build the first graph.", C.blue],
    ["WEEK 2", "FORECAST", "Train and back-test approval, fabrication and delivery time-to-event models. Add confidence calibration.", C.teal],
    ["WEEK 3", "RECOVER", "Implement counterfactual actions, expected-value ranking and cited risk explanations.", C.orange],
    ["WEEK 4", "PILOT", "Connect one approval-gated notification workflow. Measure lead time, accuracy and accepted actions.", C.red],
  ];
  rule(slide, 1.28, 3.08, 10.65, "BFC9C5", 2);
  weeks.forEach((w, i) => {
    const x = .65 + i * 3.08;
    slide.addShape(S.ellipse, { x: x + .44, y: 2.86, w: .42, h: .42, fill: { color: w[3] }, line: { color: C.paper, width: 3 } });
    pill(slide, w[0], x, 3.5, 1.3, "E8EDE9", C.muted);
    addText(slide, w[1], x, 3.97, 2.65, .28, { fontSize: 16, bold: true, color: w[3] });
    addText(slide, w[2], x, 4.45, 2.65, 1.1, { fontSize: 10, color: C.muted, breakLine: true, valign: "top" });
  });
  box(slide, .65, 5.85, 12.0, .65, "E8F2EC", .08, "D5E6DC");
  addText(slide, "STAGE 2 SUCCESS GATE", .9, 6.04, 1.65, .18, { fontSize: 7, bold: true, color: C.teal, charSpacing: .8 });
  addText(slide, "A cited risk forecast that beats the baseline, one recovery plan accepted by a user, and a complete outcome audit trail.", 2.7, 6.0, 9.35, .25, { fontSize: 10, bold: true, color: C.ink });
}

// 10 — Close
if (LIMIT >= 10) {
  const slide = pptx.addSlide(); slide.background = { color: C.ink }; brand(slide, true);
  addText(slide, "What if every material package\ncame with a forecast, a reason\nand a recovery plan?", .75, 1.3, 7.4, 2.15, { fontSize: 31, bold: true, color: C.white, breakLine: true, valign: "top", lineSpacingMultiple: .92 });
  addText(slide, "Taktline turns scattered construction data into an early warning, a provable decision and a coordinated response.", .78, 3.78, 6.7, .78, { fontSize: 14, color: "B5C5C0", breakLine: true, valign: "top" });
  box(slide, 8.35, 1.33, 4.18, 4.78, "152A25", .16, "2C463F");
  addText(slide, "TEAM", 8.7, 1.72, 1.0, .2, { fontSize: 8, bold: true, color: C.lime, charSpacing: 1.1 });
  const members = ["[ADD NAME — COLLEGE]", "[ADD NAME — COLLEGE]", "[OPTIONAL MEMBER]", "[OPTIONAL MEMBER]"];
  members.forEach((m, i) => {
    const y = 2.25 + i * .69;
    slide.addShape(S.ellipse, { x: 8.7, y, w: .35, h: .35, fill: { color: i < 2 ? "DDF0A9" : "29423B" }, line: { color: i < 2 ? "DDF0A9" : "29423B" } });
    addText(slide, i < 2 ? String(i + 1) : "+", 8.7, y, .35, .35, { fontSize: 8, bold: true, color: i < 2 ? C.ink : "78908A", align: "center" });
    addText(slide, m, 9.25, y + .03, 2.8, .24, { fontSize: 10, bold: true, color: i < 2 ? C.white : "70847E" });
  });
  rule(slide, 8.7, 5.25, 3.45, "344D46", 1);
  addText(slide, "TRACK 2 · SUPPLY CHAIN", 8.7, 5.52, 2.5, .2, { fontSize: 8, bold: true, color: C.lime, charSpacing: .8 });
  addText(slide, "taktline.ai", .78, 6.69, 2.0, .24, { fontSize: 14, bold: true, color: C.lime });
  addText(slide, "Construction supply chains, finally thinking ahead.", 7.2, 6.67, 5.25, .3, { fontSize: 11, bold: true, color: C.white, align: "right" });
}

pptx.writeFile({ fileName: path.resolve(__dirname, LIMIT === 10 ? "Taktline_AI_Stage_1_Deck.pptx" : `deck-test-${LIMIT}.pptx`) });
