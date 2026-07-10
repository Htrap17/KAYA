"use client";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  Bot,
  Boxes,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  FileCheck2,
  Filter,
  Gauge,
  GitBranch,
  Info,
  Layers3,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  PanelRightOpen,
  Radio,
  Route,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  Upload,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

type RiskLevel = "Critical" | "High" | "Watch" | "On track";
type PackageItem = {
  id: string;
  name: string;
  trade: string;
  vendor: string;
  zone: string;
  stage: string;
  risk: RiskLevel;
  score: number;
  needBy: string;
  predicted: string;
  delta: number;
  value: string;
  confidence: number;
  blocker: string;
  owner: string;
};

type LiveModelRun = {
  simulations: number;
  model: string;
  forecast: {
    p50Arrival: string;
    p90Arrival: string;
    delayP50Days: number;
    calibratedConfidence: number;
  };
  evidence: Array<{ id: string }>;
  recoveryOptions: Array<{ id: string; title: string }>;
  recommendedActionId: string;
  runtimeMs: number;
  traceId: string;
};

const packages: PackageItem[] = [
  {
    id: "PKG-042",
    name: "Unitized curtain wall panels",
    trade: "Façade",
    vendor: "Apex Façades",
    zone: "Tower A · L18–26",
    stage: "Fabrication",
    risk: "Critical",
    score: 94,
    needBy: "19 Aug",
    predicted: "28 Aug",
    delta: 9,
    value: "₹1.84 Cr",
    confidence: 87,
    blocker: "Glass approval revision reset the fabrication clock",
    owner: "Neha Kapoor",
  },
  {
    id: "PKG-017",
    name: "11kV dry-type transformers",
    trade: "Electrical",
    vendor: "VoltEdge Systems",
    zone: "Energy Centre",
    stage: "Inspection",
    risk: "High",
    score: 82,
    needBy: "24 Aug",
    predicted: "30 Aug",
    delta: 6,
    value: "₹92.6 L",
    confidence: 81,
    blocker: "Factory test slot moved by four working days",
    owner: "Arjun Mehta",
  },
  {
    id: "PKG-108",
    name: "AHU-07 & AHU-08",
    trade: "Mechanical",
    vendor: "ClimaWorks India",
    zone: "Tower B · Roof",
    stage: "Shipping",
    risk: "High",
    score: 76,
    needBy: "21 Aug",
    predicted: "26 Aug",
    delta: 5,
    value: "₹44.2 L",
    confidence: 84,
    blocker: "Oversized-load permit is not yet issued",
    owner: "Rahul Nair",
  },
  {
    id: "PKG-063",
    name: "Italian stone — lobby package",
    trade: "Interiors",
    vendor: "Marmo Uno",
    zone: "Podium · Lobby",
    stage: "In transit",
    risk: "Watch",
    score: 61,
    needBy: "02 Sep",
    predicted: "04 Sep",
    delta: 2,
    value: "₹38.7 L",
    confidence: 72,
    blocker: "Port congestion may consume available float",
    owner: "Simran Kaur",
  },
  {
    id: "PKG-091",
    name: "Fire-rated steel doors",
    trade: "Architectural",
    vendor: "SecureBuild",
    zone: "Tower A · Core",
    stage: "Fabrication",
    risk: "Watch",
    score: 55,
    needBy: "06 Sep",
    predicted: "07 Sep",
    delta: 1,
    value: "₹21.5 L",
    confidence: 78,
    blocker: "Hardware schedule has two unresolved substitutions",
    owner: "Farhan Ali",
  },
  {
    id: "PKG-126",
    name: "Raised access floor system",
    trade: "Interiors",
    vendor: "GridSpace",
    zone: "Tower B · L04–12",
    stage: "Released",
    risk: "On track",
    score: 24,
    needBy: "14 Sep",
    predicted: "12 Sep",
    delta: -2,
    value: "₹31.8 L",
    confidence: 91,
    blocker: "No active blockers",
    owner: "Meera Joshi",
  },
];

const stages = [
  { label: "Submittal approved", date: "16 Jul", state: "done", note: "Rev 3 approved · 6 days late" },
  { label: "Material release", date: "18 Jul", state: "done", note: "PO variation acknowledged" },
  { label: "Fabrication complete", date: "12 Aug", state: "risk", note: "AI forecast: 20 Aug" },
  { label: "Quality inspection", date: "14 Aug", state: "future", note: "Slot held pending factory finish" },
  { label: "Delivered to site", date: "19 Aug", state: "future", note: "ROJ milestone · critical path" },
];

const recoveryOptions = [
  {
    id: "split",
    title: "Split delivery by install sequence",
    label: "Recommended",
    detail: "Ship Zones 18–20 first while the remaining panels finish fabrication.",
    gain: "9 days",
    cost: "+₹2.1 L",
    confidence: "91%",
    impact: "Protects the critical path",
  },
  {
    id: "resequence",
    title: "Resequence façade crews",
    label: "No added cost",
    detail: "Move the installation crew to the east elevation, using existing float.",
    gain: "6 days",
    cost: "₹0",
    confidence: "76%",
    impact: "Leaves 3 days exposed",
  },
  {
    id: "expedite",
    title: "Expedite line-haul transport",
    label: "Fastest transit",
    detail: "Use two dedicated trucks with relay drivers from the vendor facility.",
    gain: "4 days",
    cost: "+₹4.8 L",
    confidence: "84%",
    impact: "Still 5 days late",
  },
];

const riskStyle: Record<RiskLevel, string> = {
  Critical: "risk-critical",
  High: "risk-high",
  Watch: "risk-watch",
  "On track": "risk-track",
};

export default function Home() {
  const [selectedId, setSelectedId] = useState("PKG-042");
  const [filter, setFilter] = useState<"All" | RiskLevel>("All");
  const [search, setSearch] = useState("");
  const [agentOpen, setAgentOpen] = useState(false);
  const [evidenceOpen, setEvidenceOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("split");
  const [executed, setExecuted] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [modelRun, setModelRun] = useState<LiveModelRun | null>(null);
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [chat, setChat] = useState([
    { from: "ai", text: "I’m watching 148 material packages across 3 active projects. Ask me what needs attention." },
  ]);

  const selected = packages.find((item) => item.id === selectedId) ?? packages[0];
  const filtered = useMemo(() => {
    return packages.filter((item) => {
      const matchesFilter = filter === "All" || item.risk === filter;
      const haystack = `${item.name} ${item.vendor} ${item.trade} ${item.id}`.toLowerCase();
      return matchesFilter && haystack.includes(search.toLowerCase());
    });
  }, [filter, search]);

  async function runScan() {
    setScanning(true);
    setToast("");
    try {
      const response = await fetch(`/api/intelligence?package=${selected.id}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Forecast engine unavailable");
      const result = (await response.json()) as LiveModelRun;
      setModelRun(result);
      const recommended = result.recoveryOptions.find((option) => option.id === result.recommendedActionId);
      setToast(`${result.simulations.toLocaleString()} scenarios · P50 ${result.forecast.p50Arrival} · best move: ${recommended?.title ?? "review recovery"}`);
    } catch {
      setToast("The live model could not refresh. The last calibrated forecast remains visible.");
    } finally {
      setScanning(false);
      window.setTimeout(() => setToast(""), 4200);
    }
  }

  function askAgent(question: string) {
    setChat((items) => [...items, { from: "user", text: question }]);
    window.setTimeout(() => {
      setChat((items) => [
        ...items,
        {
          from: "ai",
          text:
            question.includes("money") || question.includes("cost")
              ? "The transformer package carries the highest cost exposure: ₹18.4 L expected schedule impact. The curtain wall has greater schedule risk, but its split-delivery plan reduces exposure to ₹2.1 L."
              : question.includes("next")
                ? "Call Apex Façades by 14:00 to lock the split shipment. Then approve the revised zone sequence before today’s coordination meeting. I’ve prepared both messages."
                : "PKG-042 is the priority. Its current forecast is 9 days late with 87% confidence, driven by the approval reset and a slipping glass line. A split delivery protects the ROJ date with the best cost-to-days-recovered ratio.",
        },
      ]);
    }, 450);
  }

  function confirmPlan() {
    setModalOpen(false);
    setExecuted(true);
    setToast("Recovery workflow launched · 3 owners notified, schedule draft created");
    window.setTimeout(() => setToast(""), 5200);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><GitBranch size={19} strokeWidth={2.4} /></div>
          <div>
            <div className="brand-name">taktline<span>.ai</span></div>
            <div className="brand-caption">MATERIAL INTELLIGENCE</div>
          </div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={20} /></button>
        </div>

        <div className="project-switcher">
          <div className="project-icon"><Building2 size={17} /></div>
          <div className="project-copy"><small>ACTIVE PROJECT</small><strong>Aurum Tech Park</strong></div>
          <ChevronDown size={16} />
        </div>

        <nav className="side-nav">
          <p>COMMAND</p>
          <button className="active"><Gauge size={18} /><span>Risk command</span><em>8</em></button>
          <button><Boxes size={18} /><span>Material packages</span></button>
          <button><GitBranch size={18} /><span>Dependency graph</span></button>
          <button><Route size={18} /><span>Logistics map</span></button>
          <p>INTELLIGENCE</p>
          <button onClick={() => setAgentOpen(true)}><Bot size={18} /><span>Ask Taktline</span><i className="live-dot" /></button>
          <button><FileCheck2 size={18} /><span>Document signals</span></button>
          <button><Activity size={18} /><span>Forecast lab</span></button>
          <p>MANAGE</p>
          <button><Users size={18} /><span>Project team</span></button>
          <button><Layers3 size={18} /><span>Data connections</span></button>
        </nav>

        <div className="signal-card">
          <div className="signal-heading"><Radio size={15} /><span>SIGNAL HEALTH</span><strong>LIVE</strong></div>
          <div className="signal-row"><span>18 sources connected</span><span>99.2%</span></div>
          <div className="signal-track"><i /></div>
          <small>Last event · vendor email 2m ago</small>
        </div>

        <div className="user-card">
          <div className="avatar">NK</div>
          <div><strong>Neha Kapoor</strong><small>Project Controls Lead</small></div>
          <MoreHorizontal size={18} />
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="breadcrumbs"><span>Aurum Tech Park</span><ChevronRight size={14} /><strong>Risk command</strong></div>
          <div className="header-actions">
            <div className="data-fresh"><i /> Data fresh · 2m</div>
            <button className="icon-button" aria-label="Notifications"><Bell size={18} /><b /></button>
            <button className="scan-button" onClick={runScan} disabled={scanning}>
              {scanning ? <Activity size={17} className="spin" /> : <Sparkles size={17} />}
              {scanning ? "Reading signals…" : "Run intelligence scan"}
            </button>
          </div>
        </header>

        <div className="content-wrap">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span>THURSDAY, 10 JUL</span><i />LIVE FORECAST</div>
              <h1>Your supply chain, <em>thinking ahead.</em></h1>
              <p>Taktline found 3 material packages likely to miss site need dates. One needs a decision today.</p>
            </div>
            <div className="heading-actions">
              <button className="ghost-button"><Upload size={16} /> Add data</button>
              <button className="agent-button" onClick={() => setAgentOpen(true)}><Bot size={17} /> Ask Taktline</button>
            </div>
          </div>

          <section className="metric-grid">
            <article className="metric-card metric-primary">
              <div className="metric-top"><span>PACKAGES AT RISK</span><div className="metric-icon"><AlertTriangle size={18} /></div></div>
              <div className="metric-value"><strong>8</strong><span>of 148 active</span></div>
              <div className="metric-footer"><b>+2</b> since Monday <small>View risk queue <ArrowRight size={13} /></small></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>COST EXPOSURE</span><div className="metric-icon amber"><Zap size={18} /></div></div>
              <div className="metric-value"><strong>₹31.6L</strong><span>expected impact</span></div>
              <div className="metric-footer positive"><b>↓ 18%</b> after mitigations <small>72% preventable</small></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>SCHEDULE DAYS SAVED</span><div className="metric-icon green"><CalendarClock size={18} /></div></div>
              <div className="metric-value"><strong>23</strong><span>this month</span></div>
              <div className="metric-footer positive"><b>4 actions</b> accepted by team <small>₹48L value protected</small></div>
            </article>
            <article className="metric-card confidence-card">
              <div className="metric-top"><span>{modelRun ? "LIVE MODEL CONFIDENCE" : "FORECAST CONFIDENCE"}</span><div className="metric-icon blue"><ShieldCheck size={18} /></div></div>
              <div className="confidence-body">
                <div className="confidence-ring"><span>{modelRun?.forecast.calibratedConfidence ?? 87}<small>%</small></span></div>
                <div><strong>{modelRun ? "Monte Carlo verified" : "High confidence"}</strong><p>{modelRun ? `${modelRun.simulations.toLocaleString()} scenarios · P90 ${modelRun.forecast.p90Arrival}` : "Based on 14,208 project signals"}</p><small>{modelRun ? `Trace ${modelRun.traceId}` : "Model calibrated 10m ago"}</small></div>
              </div>
            </article>
          </section>

          <section className="main-grid">
            <article className="panel risk-panel">
              <div className="panel-header">
                <div><div className="panel-title"><CircleDot size={16} /> Material risk queue</div><p>Ranked by predicted project impact</p></div>
                <button className="small-ghost"><Filter size={14} /> Filters</button>
              </div>
              <div className="risk-tools">
                <div className="filter-tabs">
                  {(["All", "Critical", "High", "Watch"] as const).map((item) => (
                    <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
                      {item}<span>{item === "All" ? 8 : item === "Critical" ? 1 : item === "High" ? 2 : 3}</span>
                    </button>
                  ))}
                </div>
                <label className="search-box"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search package" /></label>
              </div>
              <div className="risk-list">
                <div className="risk-list-head"><span>PACKAGE</span><span>STAGE</span><span>ROJ FORECAST</span><span>RISK</span></div>
                {filtered.map((item) => (
                  <button key={item.id} className={`risk-row ${selectedId === item.id ? "selected" : ""}`} onClick={() => { setSelectedId(item.id); setExecuted(false); }}>
                    <div className="package-cell"><div className={`risk-bar ${riskStyle[item.risk]}`} /><div><strong>{item.name}</strong><small>{item.id} · {item.vendor}</small></div></div>
                    <div className="stage-cell"><span>{item.stage}</span><small>{item.zone}</small></div>
                    <div className="forecast-cell"><strong>{item.predicted}</strong><small className={item.delta > 0 ? "late" : "early"}>{item.delta > 0 ? `+${item.delta}d late` : `${Math.abs(item.delta)}d early`}</small></div>
                    <div className="risk-cell"><span className={`risk-pill ${riskStyle[item.risk]}`}><i />{item.risk}</span><b>{item.score}</b><ChevronRight size={16} /></div>
                  </button>
                ))}
              </div>
              <div className="panel-footer"><span>Showing {filtered.length} of 148 material packages</span><button>Open all packages <ArrowRight size={14} /></button></div>
            </article>

            <aside className="panel intelligence-panel">
              <div className="intelligence-top">
                <div className="intelligence-badge"><Sparkles size={14} /> EVIDENCE-CONDITIONED FORECAST</div>
                <button aria-label="More options"><MoreHorizontal size={18} /></button>
              </div>
              <div className="selected-package">
                <div className="selected-id">{selected.id}<span className={`risk-pill ${riskStyle[selected.risk]}`}><i />{selected.risk}</span></div>
                <h2>{selected.name}</h2>
                <p>{selected.zone} · {selected.vendor}</p>
              </div>
              <div className="forecast-callout">
                <div className="forecast-main"><span>Predicted on site · P50</span><strong>{selected.id === "PKG-042" && modelRun ? modelRun.forecast.p50Arrival : selected.predicted}</strong><small>{selected.id === "PKG-042" && modelRun ? `${modelRun.forecast.delayP50Days} days after need date` : selected.delta > 0 ? `${selected.delta} days after need date` : "Ahead of need date"}</small></div>
                <div className="forecast-score"><span>{selected.id === "PKG-042" && modelRun ? modelRun.forecast.calibratedConfidence : selected.confidence}%</span><small>calibrated</small></div>
              </div>
              <div className="model-trace-strip">
                <span><Activity size={13} /> {modelRun?.simulations.toLocaleString() ?? "20,000"} scenarios</span>
                <span>P90 {modelRun?.forecast.p90Arrival ?? "30 Aug"}</span>
                <span>{modelRun?.recoveryOptions.length ?? 3} plans ranked</span>
              </div>
              <div className="why-block">
                <h3>Why Taktline raised this</h3>
                <p>{selected.blocker}. Current vendor velocity and downstream dependencies leave no recoverable float.</p>
                <button onClick={() => setEvidenceOpen(true)}><PanelRightOpen size={15} /> Inspect 6 evidence signals</button>
              </div>
              <div className="risk-drivers">
                <h3>Risk drivers</h3>
                <div><span><FileCheck2 size={15} /> Approval cycle</span><strong>+6d</strong></div>
                <div><span><Activity size={15} /> Vendor velocity</span><strong>+4d</strong></div>
                <div><span><Truck size={15} /> Transit variability</span><strong>+2d</strong></div>
                <div><span><GitBranch size={15} /> Schedule float</span><strong className="zero">0d</strong></div>
              </div>
              <div className="recommended-action">
                <div className="action-label"><Zap size={14} /> BEST RECOVERY MOVE</div>
                <h3>Split delivery by install sequence</h3>
                <p>Release Zones 18–20 first and protect the critical path.</p>
                <div className="action-stats"><span><strong>9 days</strong> recovered</span><span><strong>₹2.1L</strong> added cost</span><span><strong>91%</strong> confidence</span></div>
                <button onClick={() => setModalOpen(true)} disabled={executed}>{executed ? <><CheckCircle2 size={16} /> Recovery in progress</> : <>Review recovery plan <ArrowRight size={15} /></>}</button>
              </div>
            </aside>
          </section>

          <section className="panel journey-panel">
            <div className="panel-header">
              <div><div className="panel-title"><Route size={16} /> Material journey · {selected.id}</div><p>Baseline dates vs. live AI forecast</p></div>
              <div className="legend"><span><i className="done" />Complete</span><span><i className="risk" />Forecast slip</span><span><i />Planned</span></div>
            </div>
            <div className="journey-track">
              {stages.map((stage, index) => (
                <div key={stage.label} className={`journey-step ${stage.state}`}>
                  <div className="journey-node">{stage.state === "done" ? <Check size={15} /> : stage.state === "risk" ? <AlertTriangle size={14} /> : index + 1}</div>
                  <div className="journey-line"><i /></div>
                  <strong>{stage.label}</strong>
                  <span>{stage.date}</span>
                  <small>{stage.note}</small>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      {agentOpen && (
        <div className="drawer-backdrop" onClick={() => setAgentOpen(false)}>
          <aside className="agent-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header"><div className="agent-orb"><Bot size={21} /></div><div><strong>Ask Taktline</strong><span><i /> Project intelligence online</span></div><button onClick={() => setAgentOpen(false)}><X size={19} /></button></div>
            <div className="agent-context"><Sparkles size={14} /> Grounded in Aurum Tech Park · 14,208 signals · updated 2m ago</div>
            <div className="chat-stream">
              {chat.map((message, index) => <div key={index} className={`chat-bubble ${message.from}`}>{message.from === "ai" && <div className="mini-orb"><Bot size={13} /></div>}<p>{message.text}</p></div>)}
            </div>
            <div className="prompt-chips">
              <button onClick={() => askAgent("What is most likely to delay us?")}>What is most likely to delay us?</button>
              <button onClick={() => askAgent("Where is the most money at risk?")}>Where is the most money at risk?</button>
              <button onClick={() => askAgent("What should I do next?")}>What should I do next?</button>
            </div>
            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); const form = new FormData(e.currentTarget); const q = String(form.get("q") ?? ""); if (q.trim()) { askAgent(q); e.currentTarget.reset(); } }}>
              <input name="q" placeholder="Ask about risks, materials, vendors…" autoComplete="off" />
              <button aria-label="Send"><Send size={16} /></button>
            </form>
            <small className="agent-disclaimer"><Info size={12} /> Answers cite live project data. Verify before committing project changes.</small>
          </aside>
        </div>
      )}

      {evidenceOpen && (
        <div className="drawer-backdrop" onClick={() => setEvidenceOpen(false)}>
          <aside className="evidence-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="plain-drawer-header"><div><span>EVIDENCE TRACE</span><h2>Why this package is at risk</h2></div><button onClick={() => setEvidenceOpen(false)}><X size={19} /></button></div>
            <div className="trust-banner"><ShieldCheck size={20} /><div><strong>87% forecast confidence</strong><p>Each prediction is traceable to its source. Nothing below is invented by the model.</p></div></div>
            <div className="evidence-list">
              <article><div className="source-icon mail"><MessageSquareText size={17} /></div><div><span>VENDOR EMAIL · 2M AGO</span><strong>“Heat-treated glass line is running 4–5 days behind plan.”</strong><p>Apex Façades · Production update thread</p></div><b>+4d</b></article>
              <article><div className="source-icon"><FileCheck2 size={17} /></div><div><span>SUBMITTAL LOG · REV 3</span><strong>Final glass make-up approved six days after baseline.</strong><p>Aconex · Submittal ATF-SUB-2291</p></div><b>+6d</b></article>
              <article><div className="source-icon blue"><Activity size={17} /></div><div><span>VENDOR HISTORY · 18 PACKAGES</span><strong>Average completion is 1.18× the committed fabrication duration.</strong><p>Taktline learned performance profile</p></div><b>+2d</b></article>
              <article><div className="source-icon green"><GitBranch size={17} /></div><div><span>P6 SCHEDULE · DATA DATE 09 JUL</span><strong>Façade install has zero remaining float at Level 18.</strong><p>Activity AT-FAC-1810</p></div><b>0d</b></article>
            </div>
            <div className="logic-box"><span>FORECAST LOGIC</span><p>Baseline date + approval variance + vendor velocity + transit probability − recoverable float</p><div><strong>19 Aug</strong><i>+6d</i><i>+4d</i><i>+2d</i><i>−3d</i><b>= 28 Aug</b></div></div>
          </aside>
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="recovery-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-icon"><Zap size={21} /></div><div><span>RECOVERY PLAYBOOK</span><h2>Protect the 19 Aug need date</h2></div><button onClick={() => setModalOpen(false)}><X size={19} /></button></div>
            <div className="recovery-summary"><div><span>Current forecast</span><strong>28 Aug <small>+9d</small></strong></div><ArrowRight size={20} /><div><span>Recovered forecast</span><strong className="good">19 Aug <small>On time</small></strong></div><div className="saved"><strong>₹16.3L</strong><span>expected impact avoided</span></div></div>
            <div className="option-list">
              {recoveryOptions.map((option) => (
                <button key={option.id} className={selectedPlan === option.id ? "selected" : ""} onClick={() => setSelectedPlan(option.id)}>
                  <div className="radio-circle"><i /></div><div className="option-copy"><div><strong>{option.title}</strong><span>{option.label}</span></div><p>{option.detail}</p><small>{option.impact}</small></div><div className="option-metrics"><span><strong>{option.gain}</strong> recovered</span><span><strong>{option.cost}</strong> cost</span><span><strong>{option.confidence}</strong> confidence</span></div>
                </button>
              ))}
            </div>
            <div className="workflow-preview"><div className="action-label"><Bot size={14} /> TAKTLINE WILL</div><div><span><Check size={13} /> Draft vendor release instruction</span><span><Check size={13} /> Create P6 resequencing proposal</span><span><Check size={13} /> Notify 3 accountable owners</span></div><small>Human approval stays required for every external action.</small></div>
            <div className="modal-actions"><button className="cancel" onClick={() => setModalOpen(false)}>Cancel</button><button className="confirm" onClick={confirmPlan}>Launch recovery workflow <ArrowRight size={15} /></button></div>
          </div>
        </div>
      )}

      {toast && <div className="toast"><CheckCircle2 size={17} /><span>{toast}</span><button onClick={() => setToast("")}><X size={14} /></button></div>}
    </main>
  );
}
