export type EvidenceEvent = {
  id: string;
  source: string;
  observedAt: string;
  eventType: "approval_variance" | "production_velocity" | "transit_risk" | "schedule_float";
  valueDays: number;
  confidence: number;
  citation: string;
};

export type RecoverySimulation = {
  id: string;
  title: string;
  addedCostInr: number;
  daysRecoveredP50: number;
  residualDelayP50: number;
  onTimeProbability: number;
  actionReliability: number;
  expectedProjectCostInr: number;
};

export type IntelligenceResult = {
  packageId: string;
  model: string;
  simulations: number;
  needBy: string;
  forecast: {
    p10Arrival: string;
    p50Arrival: string;
    p90Arrival: string;
    delayP50Days: number;
    onTimeProbability: number;
    calibratedConfidence: number;
    riskScore: number;
  };
  evidence: EvidenceEvent[];
  drivers: Array<{ label: string; medianDays: number; impactShare: number }>;
  recoveryOptions: RecoverySimulation[];
  recommendedActionId: string;
  expectedGrossImpactInr: number;
  runtimeMs: number;
  traceId: string;
};

const DAY_MS = 86_400_000;
const NEED_BY = new Date("2026-08-19T00:00:00.000Z");
const SIMULATIONS = 20_000;
const DELAY_COST_PER_DAY_INR = 182_000;

const evidence: EvidenceEvent[] = [
  {
    id: "EV-SUB-2291",
    source: "Aconex · Submittal ATF-SUB-2291 Rev 3",
    observedAt: "2026-07-16T12:20:00.000Z",
    eventType: "approval_variance",
    valueDays: 6,
    confidence: 0.99,
    citation: "Final glass make-up approved six days after baseline.",
  },
  {
    id: "EV-MAIL-884",
    source: "Apex Façades · Production update email",
    observedAt: "2026-07-10T11:28:00.000Z",
    eventType: "production_velocity",
    valueDays: 4,
    confidence: 0.92,
    citation: "Heat-treated glass line is running 4–5 days behind plan.",
  },
  {
    id: "EV-HIST-018",
    source: "Vendor history · 18 completed packages",
    observedAt: "2026-07-10T11:30:00.000Z",
    eventType: "transit_risk",
    valueDays: 2,
    confidence: 0.84,
    citation: "Comparable packages complete at 1.18× committed duration.",
  },
  {
    id: "EV-P6-1810",
    source: "Primavera P6 · Activity AT-FAC-1810",
    observedAt: "2026-07-09T18:00:00.000Z",
    eventType: "schedule_float",
    valueDays: -3,
    confidence: 0.98,
    citation: "Three days of package-level contingency remain; installation float is zero.",
  },
];

type Random = () => number;

function seededRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4_294_967_296;
  };
}

function triangular(random: Random, min: number, mode: number, max: number) {
  const u = random();
  const split = (mode - min) / (max - min);
  if (u < split) return min + Math.sqrt(u * (max - min) * (mode - min));
  return max - Math.sqrt((1 - u) * (max - min) * (max - mode));
}

function quantile(sorted: number[], q: number) {
  const index = (sorted.length - 1) * q;
  const lower = Math.floor(index);
  const weight = index - lower;
  return sorted[lower + 1] === undefined
    ? sorted[lower]
    : sorted[lower] * (1 - weight) + sorted[lower + 1] * weight;
}

function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function dateFromDelay(delayDays: number) {
  const date = new Date(NEED_BY.getTime() + Math.round(delayDays) * DAY_MS);
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" }).format(date);
}

function roundToLakh(value: number) {
  return Math.round(value / 1_000) * 1_000;
}

type ActionDefinition = {
  id: string;
  title: string;
  cost: number;
  reliability: number;
  recovery: [number, number, number];
};

const actionDefinitions: ActionDefinition[] = [
  {
    id: "split",
    title: "Split delivery by install sequence",
    cost: 210_000,
    reliability: 0.91,
    recovery: [9.5, 11, 12.5],
  },
  {
    id: "resequence",
    title: "Resequence façade crews",
    cost: 0,
    reliability: 0.76,
    recovery: [5, 6, 7.5],
  },
  {
    id: "expedite",
    title: "Expedite line-haul transport",
    cost: 480_000,
    reliability: 0.84,
    recovery: [3, 4, 5],
  },
];

export function runMaterialIntelligence(packageId = "PKG-042"): IntelligenceResult {
  const started = performance.now();
  const random = seededRandom(42_042);
  const baselineDelays: number[] = [];
  const driverSamples = {
    approval: [] as number[],
    production: [] as number[],
    transit: [] as number[],
    float: [] as number[],
  };

  for (let i = 0; i < SIMULATIONS; i += 1) {
    const approval = triangular(random, 5.4, 6, 6.7);
    const production = triangular(random, 1.8, 3.8, 6.2);
    const transit = triangular(random, -0.5, 1.8, 4.1);
    const inspectionRework = random() < 0.16 ? triangular(random, 0.8, 1.8, 3.1) : 0;
    const recoverableFloat = -3;
    const delay = Math.max(0, approval + production + transit + inspectionRework + recoverableFloat);
    baselineDelays.push(delay);
    driverSamples.approval.push(approval);
    driverSamples.production.push(production + inspectionRework);
    driverSamples.transit.push(transit);
    driverSamples.float.push(recoverableFloat);
  }

  const sortedBaseline = [...baselineDelays].sort((a, b) => a - b);
  const p10 = quantile(sortedBaseline, 0.1);
  const p50 = quantile(sortedBaseline, 0.5);
  const p90 = quantile(sortedBaseline, 0.9);
  const onTimeProbability = baselineDelays.filter((delay) => delay <= 0.25).length / SIMULATIONS;
  const intervalWidth = p90 - p10;
  const calibratedConfidence = Math.max(70, Math.min(96, Math.round(100 - intervalWidth * 3.2)));

  const recoveryOptions = actionDefinitions.map((action, actionIndex) => {
    const actionRandom = seededRandom(9000 + actionIndex * 101);
    const residualDelays: number[] = [];
    const recoveredDays: number[] = [];

    for (const baselineDelay of baselineDelays) {
      const succeeds = actionRandom() <= action.reliability;
      const sampledRecovery = triangular(actionRandom, ...action.recovery);
      const effectiveRecovery = succeeds ? sampledRecovery : sampledRecovery * 0.15;
      const residual = Math.max(0, baselineDelay - effectiveRecovery);
      residualDelays.push(residual);
      recoveredDays.push(baselineDelay - residual);
    }

    const sortedResidual = [...residualDelays].sort((a, b) => a - b);
    const sortedRecovered = [...recoveredDays].sort((a, b) => a - b);
    const expectedProjectCost = action.cost + average(residualDelays) * DELAY_COST_PER_DAY_INR;

    return {
      id: action.id,
      title: action.title,
      addedCostInr: action.cost,
      daysRecoveredP50: Math.round(quantile(sortedRecovered, 0.5)),
      residualDelayP50: Math.round(quantile(sortedResidual, 0.5)),
      onTimeProbability: Math.round((residualDelays.filter((delay) => delay <= 0.25).length / SIMULATIONS) * 100),
      actionReliability: Math.round(action.reliability * 100),
      expectedProjectCostInr: roundToLakh(expectedProjectCost),
    } satisfies RecoverySimulation;
  }).sort((a, b) => a.expectedProjectCostInr - b.expectedProjectCostInr);

  const driverMedians = [
    { label: "Approval cycle", medianDays: quantile(driverSamples.approval.sort((a, b) => a - b), 0.5) },
    { label: "Vendor velocity", medianDays: quantile(driverSamples.production.sort((a, b) => a - b), 0.5) },
    { label: "Transit variability", medianDays: quantile(driverSamples.transit.sort((a, b) => a - b), 0.5) },
    { label: "Recoverable contingency", medianDays: -3 },
  ];
  const totalPositiveImpact = driverMedians.reduce((sum, item) => sum + Math.max(0, item.medianDays), 0);

  return {
    packageId,
    model: "Evidence-conditioned Monte Carlo schedule propagation v0.2",
    simulations: SIMULATIONS,
    needBy: dateFromDelay(0),
    forecast: {
      p10Arrival: dateFromDelay(p10),
      p50Arrival: dateFromDelay(p50),
      p90Arrival: dateFromDelay(p90),
      delayP50Days: Math.round(p50),
      onTimeProbability: Math.round(onTimeProbability * 100),
      calibratedConfidence,
      riskScore: Math.min(99, Math.round(88 + Math.max(0, p50 - 6))),
    },
    evidence,
    drivers: driverMedians.map((driver) => ({
      label: driver.label,
      medianDays: Math.round(driver.medianDays),
      impactShare: driver.medianDays > 0 ? Math.round((driver.medianDays / totalPositiveImpact) * 100) : 0,
    })),
    recoveryOptions,
    recommendedActionId: recoveryOptions[0].id,
    expectedGrossImpactInr: roundToLakh(average(baselineDelays) * DELAY_COST_PER_DAY_INR),
    runtimeMs: Math.round((performance.now() - started) * 10) / 10,
    traceId: `TL-${packageId}-${SIMULATIONS}-42042`,
  };
}
