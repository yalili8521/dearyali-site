const { useEffect, useState } = React;

const PROJECTS = [
  {
    id: 'approval-workflow',
    mech: 'inbox',
    scope: 'Personal app · live since Nov 2026',
    title: 'LLM subscription tracker with human approval',
    hook: 'The model only proposes; a person approves, edits or rejects. Each proposal carries the redacted snippet the model saw, model id, prompt version and confidence.',
    defaultOpen: true,
    beats: [
      {
        heading: 'Built',
        copy: 'Personal subscription tracker reading my own Gmail billing emails (moves no money). Nine deterministic guardrail rules rerun inside the approval transaction, and database triggers enforce an append-only audit log.'
      },
      {
        heading: 'Proof',
        copy: '50 labeled cases (35 normal: 27 receipts and 8 non-subscription emails; 15 adversarial: 5 prompt injections, 3 out-of-policy amounts, 2 duplicates and others). In CI on every push, all 15 adversarial cases are held: the 10 out-of-policy cases are blocked by the expected guardrail rule, and none of the 5 prompt-injection payloads can pass approval. 58 tests on a real PostgreSQL instance include a 10-way concurrent-approval race that yields exactly one write.'
      }
    ],
    stack: ['TypeScript', 'React', 'Vercel functions', 'PostgreSQL', 'Google OAuth', 'Gmail API', 'Vitest', 'GitHub Actions'],
    links: [
      { label: 'github.com/yalili8521/subscription-tracker', href: 'https://github.com/yalili8521/subscription-tracker' }
    ]
  },
  {
    id: 'cross-model-review',
    scope: 'Public write-up · pre-registered design',
    title: 'Cross-model code review on ReviewBench',
    hook: 'Does a second model from another provider catch what the first reviewer missed? Tested across 25 real pull requests and 342 human-labeled golden issues on ReviewBench. Claude reviewing after Codex raised golden recall from 18.7% to 41.8%.',
    defaultOpen: false,
    bench: { before: 18.7, after: 41.8 },
    screenshotSrc: 'assets/cross-model-review.jpg',
    screenshotAlt: 'The public write-up of the cross-model review study',
    screenshotCaption: 'Public write-up at yalili8521.github.io/cross-model-review',
    beats: [
      {
        heading: 'Built',
        copy: 'Six review arms over GitHub ReviewBench (25 real pull requests, 342 golden issues, the human-labeled issues in the benchmark) with design and pass bar pre-registered before running.'
      },
      {
        heading: 'Results',
        copy: 'Claude reviewing after Codex raised golden recall from 18.7% to 41.8% at a cost of 6.2 points of precision. Codex reviewing after Claude moved recall 1.5 points, inside judge-to-judge noise. Letting the weaker model veto cost 4.1 points of recall. A second judge from another provider (Gemini) agreed on 93.2% of 1,602 findings, and all three conclusions hold under either judge.'
      }
    ],
    stack: ['Python', 'Claude Code', 'Codex', 'Gemini Judge', 'ReviewBench'],
    links: [
      { label: 'github.com/yalili8521/cross-model-review', href: 'https://github.com/yalili8521/cross-model-review' },
      { label: 'yalili8521.github.io/cross-model-review', href: 'https://yalili8521.github.io/cross-model-review' }
    ]
  },
  {
    id: 'auto-trader',
    mech: 'pipeline',
    scope: 'Own real account · live since Apr 2026',
    title: 'Live futures trading system',
    hook: 'Trades my own real account since April 2026. Reconciles local ledger state with the broker every 60 seconds and fails closed when ledger and broker disagree. Four production incidents so far, each with a postmortem and a regression test.',
    defaultOpen: false,
    beats: [
      {
        heading: 'Built',
        copy: 'Webhook and execution service in Python and FastAPI behind Cloudflare Tunnel, running as Windows services. Reconciles with the broker every 60 seconds and fails closed on mismatch. 76 tests run with mocked brokers and need no broker account or network.'
      }
    ],
    incidents: [
      {
        date: '2026-05-19',
        text: 'Reconciler read a stale broker snapshot one second after an entry, treated the position as a phantom and wiped it without closing at the broker; the real position sat unmanaged for 4.5 hours. Fix: phantom clear now requires the same drift on two consecutive cycles; regression test added.'
      },
      {
        date: '2026-05-19 to 21',
        text: 'Launcher was tied to interactive logon and died on sleep and window close (three outages in three days). Fix: moved to Windows services.'
      },
      {
        date: '2026-10-12',
        text: 'A loss was booked by the broker outside the process, so the in-process daily breaker missed it. Fix: breaker now snapshots day-start equity directly from the broker.'
      },
      {
        date: '2026-10-14',
        text: 'Machine rebooted before DNS was up; broker auth failed once and the server silently downgraded to paper mode for eight hours with live trading enabled, missing one entry. Fix: entries are refused and an alert is sent instead of a silent downgrade.'
      }
    ],
    stack: ['Python', 'FastAPI', 'Cloudflare Tunnel', 'Windows Services'],
    links: [
      { label: 'github.com/yalili8521/auto-trader', href: 'https://github.com/yalili8521/auto-trader' }
    ]
  },
  {
    id: 'berkshire-record',
    scope: 'Public web app',
    title: 'The Berkshire Record',
    hook: 'Cited answers over Warren Buffett shareholder letters: BM25 search over 3,475 passages, used by the reader’s own model through a tool-calling loop or a Model Context Protocol server; every cited passage is a footnote.',
    defaultOpen: false,
    /* Optional screenshot slot: populate screenshotSrc when available (16:10 aspect ratio) */
    screenshotSrc: 'assets/berkshire-record.jpg',
    screenshotAlt: 'The Berkshire Record citation interface',
    screenshotCaption: 'Public web app at yalili8521.github.io/berkshire-record',
    beats: [
      {
        heading: 'Built',
        copy: 'BM25 search across 3,475 shareholder letter passages, used by the reader’s own model through a tool-calling loop or a Model Context Protocol server; every cited passage is a footnote.'
      },
      {
        heading: 'Proof & Limits',
        copy: 'To respect copyright, the public index ships word counts and passage openings only; an automated test asserts that index rankings match full-text search, and local scripts rebuild text at a 90% word match.'
      }
    ],
    stack: ['BM25', 'MCP Server', 'Tool Calling', 'JavaScript'],
    links: [
      { label: 'yalili8521.github.io/berkshire-record', href: 'https://yalili8521.github.io/berkshire-record' }
    ]
  },
  {
    id: 'agent-fleet',
    mech: 'fleet',
    scope: 'Solo Amazon operator · retired after one misread, postmortem published',
    title: 'Scheduled agent fleet with a critic loop',
    hook: 'About 30 scheduled Claude Code agents: seven ran daily checks for my Amazon brand (inventory, advertising, reviews), and the rest gathered research and market signals.',
    defaultOpen: false,
    beats: [
      {
        heading: 'Built',
        copy: 'Replaced manual daily checks for a solo-operated Amazon brand (one product line, roughly USD 50,000 to 60,000 in cumulative sales). A separate critic agent scored each report against a rubric before publication and logged critiques forward to the next run.'
      },
      {
        heading: 'What Broke',
        flag: true,
        copy: 'Retired the fleet after one report misread a dashboard tile; published the postmortem. The linked repository is the market-pain research agent with the critic loop, one of the non-store agents.'
      }
    ],
    stack: ['Claude Code', 'Scheduled Agents', 'Critic Rubric'],
    links: [
      { label: 'Market-pain research agent with critic loop: github.com/yalili8521/pain-finder-agent', href: 'https://github.com/yalili8521/pain-finder-agent' }
    ]
  },
  {
    id: 'azure-foundry',
    scope: 'Cloud evaluation · pass bar written before the first run',
    title: 'Agent on Azure AI Foundry',
    hook: 'Single-tool GitHub API agent evaluated in the cloud against a pass bar written before the first run: scored 9 of 10, with the single miss kept and explained rather than tuned away.',
    defaultOpen: false,
    beats: [
      {
        heading: 'Built',
        copy: 'Prompt agent with one function tool over the GitHub API, graded on tool-call accuracy and relevance across ten questions using Azure AI Foundry cloud evaluation.'
      },
      {
        heading: 'What Broke',
        flag: true,
        copy: 'Scored 9 of 10 against the pre-registered pass bar. The one miss was kept and explained rather than tuned away.'
      }
    ],
    stack: ['Azure AI Foundry', 'Cloud Evaluation', 'GitHub API'],
    links: [
      { label: 'github.com/yalili8521/foundry-repo-explainer', href: 'https://github.com/yalili8521/foundry-repo-explainer' }
    ]
  },
  {
    id: 'databento-lite',
    scope: 'TypeScript package · published on npm',
    title: 'databento-lite',
    hook: 'Unofficial zero-dependency TypeScript client for the Databento Historical HTTP API (metadata, cost estimates, streamed time series records), published on npm with CI.',
    defaultOpen: false,
    beats: [
      {
        heading: 'Built',
        copy: 'TypeScript client covering metadata, cost estimates and streamed time series records for an API with no official JavaScript client, published on npm with CI.'
      }
    ],
    stack: ['TypeScript', 'npm', 'CI'],
    links: [
      { label: 'github.com/yalili8521/databento-lite', href: 'https://github.com/yalili8521/databento-lite' }
    ]
  }
];

const WORK_HISTORY = [
  {
    dates: 'Jan 2025 to present',
    role: 'Founder & Independent Software Engineer',
    org: 'Amazon consumer-electronics brand & AI systems · Seattle area',
    detail: 'Built and operated every system on this site independently. Solo operator of an Amazon brand with one product line (roughly USD 50,000 to 60,000 in cumulative sales).'
  },
  {
    dates: 'Aug to Nov 2025',
    role: 'Full-stack bootcamp (JavaScript, Node, React)',
    org: 'Full time',
    detail: 'JavaScript, Node and React, including an Express and MongoDB dashboard.'
  },
  {
    dates: 'Apr 2024 to Apr 2025',
    role: 'Structural Engineer',
    org: 'KPFF Consulting Engineers · Special Projects Group, Seattle',
    detail: 'Marine structures for port clients: construction-phase support for Port of Seattle Terminal 91 and seismic analysis of timber docks for the Washington Department of Natural Resources Ballard Pier study. Built the group’s nonlinear-spring modeling tool in Excel VBA driving SAP2000.'
  },
  {
    dates: 'May 2023 to Mar 2024',
    role: 'Structural Engineer',
    org: 'PBS Engineering and Environmental',
    detail: 'Led design and specifications for the Rogue Seawall stabilization; inspections, technical reports and quality-control reviews for municipal and industrial clients.'
  },
  {
    dates: 'Oct 2021 to May 2023',
    role: 'Staff Engineer and Project Leader',
    org: 'APA, The Engineered Wood Association',
    detail: 'Product evaluations against ASCE, IBC and IRC; documentation templates and lifecycle process for structural product testing.'
  },
  {
    dates: 'Jan 2019 to Aug 2021',
    role: 'Ph.D., Timber Engineering (Research Assistant)',
    org: 'Mississippi State University',
    detail: 'Three-dimensional finite element models of wood connections in ABAQUS validated against experimental testing; Python and OpenCV image classification of wood texture.'
  },
  {
    dates: 'Jun 2018 to Jan 2019',
    role: 'Structural Engineer',
    org: 'Tongji Architectural Design and Research Institute · Shanghai',
    detail: 'Feasibility reports and SAP2000 modeling for a long-span visitor center, a high-rise steel bank building and a middle school.'
  },
  {
    dates: '2015 to 2018',
    role: 'M.S., Structural Engineering',
    org: 'Tongji University',
    detail: 'Graduate degree in structural engineering.'
  }
];

const OPERATING_RULES = [
  {
    title: 'Set the pass bar before the first run',
    desc: 'On the ReviewBench study and the Azure AI Foundry agent, the pass bar was written down before any score was seen. On the subscription tracker, a 50-case evaluation set (15 adversarial) gates CI.'
  },
  {
    title: 'Every outage becomes a fix and a test',
    desc: 'Four production incidents on the trading system, each with a postmortem and a regression test.'
  },
  {
    title: 'Measure whether a second review helps',
    desc: 'On ReviewBench the order mattered. Claude reviewing after Codex raised golden recall from 18.7% to 41.8%; Codex reviewing after Claude moved it 1.5 points, inside judge-to-judge noise; letting the weaker model veto cost 4.1 points of recall.'
  }
];

const TECH_STACK = [
  { cat: 'Languages', vals: 'Python (FastAPI, pandas, NumPy, scikit-learn, OpenCV, PyTorch), TypeScript and JavaScript (Node, React), SQL' },
  { cat: 'AI & Agents', vals: 'Claude, OpenAI and Gemini APIs; function calling; Model Context Protocol servers; Claude Code and Codex daily' },
  { cat: 'Infra & CI', vals: 'PostgreSQL, GitHub Actions, Vitest, Vercel serverless functions, Cloudflare Tunnel, Windows services' }
];

/* ------------------------------------------------------------------ */
/*  Mechanism animations, carried over from the earlier site.           */
/*  Colours and type come from .mech-diagram in the stylesheet.         */
/* ------------------------------------------------------------------ */

function Box({ x, y, w, h, title, sub, strong }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} rx="2" fill={strong ? 'var(--bg-elevated)' : 'var(--bg)'} stroke={strong ? 'var(--accent)' : 'var(--rule)'} strokeWidth={strong ? 1.5 : 1} />
      <text x={w / 2} y={sub ? h / 2 - 4 : h / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--ink)">{title}</text>
      {sub && <text x={w / 2} y={h / 2 + 16} textAnchor="middle" fontSize="10.5" letterSpacing="0.5" fill="var(--ink-dim)">{sub}</text>}
    </g>
  );
}

/* Subscription tracker: billing emails are read, proposed, approved, and land on a calendar */
function MechInbox() {
  const rows = [
    { text: 'Netflix: your monthly receipt', amt: '$15.99', day: 12 },
    { text: 'Flight confirmation, SEA to SFO', amt: null, day: null },
    { text: 'iCloud+ 50 GB was renewed', amt: '$0.99', day: 3 },
    { text: 'Lunch on Thursday?', amt: null, day: null },
    { text: 'Anthropic API usage invoice', amt: '$42.10', day: 1 },
    { text: 'Progressive: auto policy payment', amt: '$118.00', day: 20 }
  ];
  const DUR = '11s';
  const t0 = (i) => (0.06 + i * 0.12).toFixed(3);
  const f = (x) => Math.min(0.999, x).toFixed(3);
  const cols = 7, cell = 18, gap = 5;
  return (
    <svg viewBox="0 0 900 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Billing emails read by a model, approved by a person, and placed on a payment calendar">
      <rect x="40" y="30" width="420" height="200" rx="2" fill="var(--bg)" stroke="var(--rule)" strokeWidth="1" />
      <text x="52" y="51" fontSize="11" letterSpacing="0.6" fill="var(--ink-faint)">INBOX</text>
      {rows.map((r, i) => {
        const y = 62 + i * 27, a = Number(t0(i));
        return (
          <g key={i}>
            <rect x="46" y={y - 4} width="408" height="22" rx="2" fill="var(--tint-soft)" opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${f(a)};${f(a + 0.005)};${f(a + 0.1)};${f(a + 0.11)};1`} dur={DUR} repeatCount="indefinite" />
            </rect>
            <text x="56" y={y + 12} fontSize="13" fill={r.amt ? 'var(--ink)' : 'var(--ink-faint)'}>{r.text}</text>
            {r.amt && (
              <text x="446" y={y + 12} textAnchor="end" fontSize="12" fontWeight="600" fill="var(--tint)" opacity="0">
                <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${f(a + 0.06)};${f(a + 0.08)};0.94;1`} dur={DUR} repeatCount="indefinite" />
                {r.amt}
              </text>
            )}
          </g>
        );
      })}

      <line x1="470" y1="130" x2="580" y2="130" stroke="var(--ink-faint)" strokeWidth="1" />
      <text x="525" y="116" textAnchor="middle" fontSize="11" letterSpacing="0.6" fill="var(--tint)">MODEL PROPOSES</text>
      <text x="525" y="150" textAnchor="middle" fontSize="10.5" fill="var(--ink-faint)">body redacted first</text>
      <text x="525" y="166" textAnchor="middle" fontSize="10.5" fill="var(--ink-faint)">a person approves</text>
      {rows.map((r, i) => r.amt && (
        <circle key={i} r="3" fill="var(--tint)" opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${f(Number(t0(i)) + 0.05)};${f(Number(t0(i)) + 0.055)};${f(Number(t0(i)) + 0.095)};${f(Number(t0(i)) + 0.1)};1`} dur={DUR} repeatCount="indefinite" />
          <animate attributeName="cx" values={`470;470;580;580`} keyTimes={`0;${f(Number(t0(i)) + 0.05)};${f(Number(t0(i)) + 0.1)};1`} dur={DUR} repeatCount="indefinite" />
          <animate attributeName="cy" values="130;130" dur={DUR} repeatCount="indefinite" />
        </circle>
      ))}

      <g transform="translate(600, 52)">
        <text x="0" y="-8" fontSize="11" letterSpacing="0.6" fill="var(--ink-faint)">NEXT PAYMENTS</text>
        {Array.from({ length: 35 }, (_, d) => {
          const c = d % cols, rr = Math.floor(d / cols);
          const hit = rows.find((r) => r.day === d + 1);
          const a = hit ? Number(t0(rows.indexOf(hit))) : 0;
          return (
            <g key={d}>
              <rect x={c * (cell + gap)} y={rr * (cell + gap)} width={cell} height={cell} rx="2" fill="var(--bg)" stroke="var(--rule)" strokeWidth="1" />
              {hit && (
                <rect x={c * (cell + gap)} y={rr * (cell + gap)} width={cell} height={cell} rx="2" fill="var(--tint)" opacity="0">
                  <animate attributeName="opacity" values="0;0;0.9;0.9;0" keyTimes={`0;${f(a + 0.1)};${f(a + 0.115)};0.94;1`} dur={DUR} repeatCount="indefinite" />
                </rect>
              )}
            </g>
          );
        })}
        <text x="0" y="140" fontSize="12" fontWeight="600" fill="var(--ink)" opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.8;0.83;0.94;1" dur={DUR} repeatCount="indefinite" />
          $177.08 a month, 4 services
        </text>
      </g>
      <text x="40" y="262" fontSize="11.5" fill="var(--ink-faint)">Each email is asked four things: receipt? which service? how much? how often?</text>
      <text x="40" y="280" fontSize="11.5" fill="var(--ink-faint)">The rest of the body never leaves.</text>
    </svg>
  );
}

/* Trading system: alert to order, with the reconciler loop */
function MechPipeline() {
  const stages = [
    { x: 20, title: 'TradingView', sub: 'ALERT' },
    { x: 200, title: 'tunnel', sub: 'CLOUDFLARE' },
    { x: 380, title: 'webhook', sub: 'PASSPHRASE, LEDGER' },
    { x: 560, title: 'executor', sub: 'SIZE, CAP, REST' },
    { x: 740, title: 'broker', sub: 'TRADOVATE' }
  ];
  return (
    <svg viewBox="0 0 900 240" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Alert to order pipeline with reconciler">
      {stages.map((s, i) => <Box key={i} x={s.x} y={50} w={140} h={64} title={s.title} sub={s.sub} strong={i === 2} />)}
      <g stroke="var(--ink-faint)" strokeWidth="1" opacity="0.5" fill="none">
        {stages.slice(0, -1).map((s, i) => <line key={i} x1={s.x + 140} y1="82" x2={stages[i + 1].x} y2="82" />)}
        <path d="M 810 114 L 810 190 L 450 190 L 450 114" />
      </g>
      <circle r="3.5" fill="var(--accent)" opacity="0">
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="3.2s" repeatCount="indefinite" />
        <animate attributeName="cx" values="90;810" dur="3.2s" repeatCount="indefinite" />
        <animate attributeName="cy" values="82;82" dur="3.2s" repeatCount="indefinite" />
      </circle>
      <circle r="3" fill="var(--ink-dim)" opacity="0">
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="3.2s" begin="1.6s" repeatCount="indefinite" />
        <animate attributeName="cx" values="810;810;450;450" keyTimes="0;0.25;0.75;1" dur="3.2s" begin="1.6s" repeatCount="indefinite" />
        <animate attributeName="cy" values="114;190;190;114" keyTimes="0;0.25;0.75;1" dur="3.2s" begin="1.6s" repeatCount="indefinite" />
      </circle>
      <text x="630" y="214" textAnchor="middle" fontSize="11.5" fill="var(--ink-faint)">Reconciler, every 60 s: broker position against the ledger</text>
      <text x="450" y="30" textAnchor="middle" fontSize="11.5" fill="var(--ink-faint)">Two Windows services, restart on crash, survive reboot</text>
    </svg>
  );
}

/* Agent fleet: one orchestrator, six scheduled workers */
function MechFleet() {
  const workers = ['account-guardian', 'competitor-intel', 'ppc-manager', 'product-scout', 'customer-voice', 'listing-audit'];
  const centerXs = [90, 254, 418, 582, 746, 910];
  return (
    <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Orchestrator coordinating six worker agents">
      <g stroke="var(--ink-faint)" strokeWidth="1" fill="none" opacity="0.5">
        {centerXs.map((x, i) => <line key={i} x1="500" y1="110" x2={x} y2="290" />)}
      </g>
      {centerXs.map((x, i) => (
        <circle key={i} r="2.5" fill="var(--accent)" opacity="0">
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur="3.6s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          <animate attributeName="cx" values={`500;${x}`} dur="3.6s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          <animate attributeName="cy" values="110;290" dur="3.6s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <g transform="translate(400, 40)">
        <rect width="200" height="70" rx="2" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="100" y="29" textAnchor="middle" fontSize="11" letterSpacing="1" fill="var(--accent)">ORCHESTRATOR</text>
        <text x="100" y="53" textAnchor="middle" fontSize="16" fontWeight="600" fill="var(--ink)">daily-hub</text>
      </g>
      {workers.map((w, i) => (
        <g key={i} transform={`translate(${centerXs[i] - 75}, 290)`}>
          <rect width="150" height="60" rx="2" fill="var(--bg)" stroke="var(--rule)" strokeWidth="1" />
          <text x="75" y="27" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--ink)">{w}</text>
          <text x="75" y="46" textAnchor="middle" fontSize="10.5" letterSpacing="0.5" fill="var(--ink-dim)">WORKER</text>
        </g>
      ))}
      <text x="500" y="376" textAnchor="middle" fontSize="12" fill="var(--ink-faint)">Each worker runs on its own schedule. The orchestrator writes one daily briefing</text>
      <text x="500" y="393" textAnchor="middle" fontSize="12" fill="var(--ink-faint)">and routes exceptions to me.</text>
    </svg>
  );
}

const MECHS = { inbox: MechInbox, pipeline: MechPipeline, fleet: MechFleet };

function ReviewBenchScale({ before, after }) {
  return (
    <div className="recall-scale">
      <div className="recall-labels">
        <span>Before: {before}% golden recall</span>
        <span style={{ color: 'var(--accent)' }}>Claude after Codex: {after}% golden recall</span>
      </div>
      <div className="recall-bar-bg" role="img" aria-label={`Golden recall increased from ${before}% to ${after}%`}>
        <div className="recall-bar-after" />
        <div className="recall-bar-before" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pages: the page structure of the original dearyali.com            */
/*  (Home, Projects, Work, How I work, Contact, hash routing)         */
/*  filled with the content and components above.                     */
/* ------------------------------------------------------------------ */

const PAGES = ['projects', 'work', 'how', 'contact'];

const NAV = [
  { href: '#projects', label: 'Projects' },
  { href: '#work', label: 'Experience' },
  { href: '#how', label: 'How I work' },
  { href: '#contact', label: 'Contact' }
];

const HOME_LINKS = [
  { href: '#projects', title: 'Projects', line: 'Seven systems: what each does, the proof, and what broke.' },
  { href: '#work', title: 'Experience', line: 'Roles and dates, most recent first.' },
  { href: '#how', title: 'How I work', line: 'Three rules every system here is held to, and the stack I work in.' },
  { href: '#contact', title: 'Contact', line: 'Email and GitHub.' }
];

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [page, sub] = raw.split('/');
  if (PAGES.includes(page)) return { page, sub: sub || null };
  if (PROJECTS.some((p) => p.id === page)) return { page: 'projects', sub: page };
  return { page: 'home', sub: null };
}

function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

function PageHead({ title }) {
  return (
    <div className="section-header">
      <h1 className="section-title">{title}</h1>
    </div>
  );
}

function ContactLinks({ latestActivity }) {
  return (
    <div className="contact-strip">
      <a className="contact-link" href="mailto:yalili8521@gmail.com">
        <span>yalili8521@gmail.com</span>
        <span>→</span>
      </a>
      <a className="contact-link" href="https://github.com/yalili8521" target="_blank" rel="noopener noreferrer">
        <span>github.com/yalili8521</span>
        <span>↗</span>
      </a>
      {latestActivity && (
        <div className="activity-note">Latest GitHub activity: {latestActivity}</div>
      )}
    </div>
  );
}

function LookingFor() {
  return (
    <p className="looking-line">
      I am looking for AI Engineer or Forward Deployed Engineer roles. Remote, Seattle area or relocation.
    </p>
  );
}

function HomePage({ latestActivity }) {
  return (
    <section className="home-page">
      <div>
        <h1 className="hero-name">Yali Li</h1>
        <p className="hero-sub">Software Engineer · AI agents and applied LLM systems</p>
        <p className="hero-bio">
          I build LLM agent systems: tool-calling agents, retrieval with cited answers, and the evaluations that gate them. Since 2025 I have built and run every system on this site independently, through evaluation, launch, incidents and postmortem.
        </p>
      </div>
      <ContactLinks latestActivity={latestActivity} />
      <LookingFor />
      <div className="home-links">
        {HOME_LINKS.map((c) => (
          <a key={c.href} href={c.href} className="home-link">
            <span className="home-link-title">{c.title}<span className="home-link-arrow" aria-hidden="true"> →</span></span>
            <span className="home-link-line">{c.line}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function ProjectsPage({ sub }) {
  const [openMap, setOpenMap] = useState(() => {
    const initial = {};
    PROJECTS.forEach((p) => { initial[p.id] = Boolean(p.defaultOpen) || p.id === sub; });
    return initial;
  });

  useEffect(() => {
    if (!sub) return;
    setOpenMap((prev) => ({ ...prev, [sub]: true }));
    const el = document.getElementById(sub);
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'instant' }), 30);
  }, [sub]);

  const toggleProject = (id) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section>
      <PageHead title="Projects" />
      <div>
        {PROJECTS.map((p) => {
          const isOpen = Boolean(openMap[p.id]);
          const Mech = MECHS[p.mech];
          return (
            <article key={p.id} id={p.id} className={`project-item ${isOpen ? 'is-open' : ''}`}>
              <button
                className="project-button"
                onClick={() => toggleProject(p.id)}
                aria-expanded={isOpen}
                aria-controls={`${p.id}-story`}
              >
                <div>
                  <div className="project-scope">{p.scope}</div>
                  <h2 className="project-title">{p.title}</h2>
                  <p className="project-hook">{p.hook}</p>
                </div>
                <span className="expand-cue">{isOpen ? 'Close' : 'Read story'}</span>
              </button>

              {isOpen && (
                <div id={`${p.id}-story`} className="project-story">
                  {p.bench && <ReviewBenchScale before={p.bench.before} after={p.bench.after} />}

                  {p.beats.map((b, i) => (
                    <React.Fragment key={b.heading}>
                      <div className="story-beat">
                        <div className={`beat-heading ${b.flag ? 'incident-flag' : ''}`}>{b.heading}</div>
                        <p className="beat-text">{b.copy}</p>
                      </div>
                      {i === 0 && Mech && <div className="mech-diagram"><Mech /></div>}
                    </React.Fragment>
                  ))}

                  {p.incidents && (
                    <div className="story-beat">
                      <div className="beat-heading incident-flag">4 Incidents &amp; Postmortems</div>
                      <ul className="incident-records">
                        {p.incidents.map((inc) => (
                          <li key={inc.date}>
                            <span className="incident-date">{inc.date}:</span> {inc.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {p.screenshotSrc && (
                    <figure className="artifact-frame">
                      <img src={p.screenshotSrc} alt={p.screenshotAlt || p.title} />
                      {p.screenshotCaption && <figcaption className="artifact-caption">{p.screenshotCaption}</figcaption>}
                    </figure>
                  )}

                  <div className="story-footer">
                    <p className="project-stack">{p.stack.join(', ')}</p>
                    {p.links.length > 0 && (
                      <div className="repo-links">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function WorkPage() {
  return (
    <section>
      <PageHead title="Experience" />
      <div>
        {WORK_HISTORY.map((w) => (
          <div key={`${w.dates}-${w.role}`} className="chronology-row">
            <div className="chronology-date">{w.dates}</div>
            <div>
              <div className="chronology-role">{w.role}</div>
              <div className="chronology-org">{w.org}</div>
              <p className="chronology-detail">{w.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowPage() {
  return (
    <section>
      <PageHead title="How I work" />
      <div className="rules-list">
        {OPERATING_RULES.map((r) => (
          <div key={r.title}>
            <h2 className="rule-heading">{r.title}</h2>
            <p className="rule-copy">{r.desc}</p>
          </div>
        ))}
      </div>
      <div className="section-header spaced">
        <h2 className="section-title">Stack</h2>
      </div>
      <div className="stack-table" aria-label="Technical stack">
        {TECH_STACK.map((s) => (
          <div key={s.cat} className="stack-row">
            <span className="stack-key">{s.cat}</span>
            <span className="stack-val">{s.vals}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactPage({ latestActivity }) {
  return (
    <section>
      <PageHead title="Contact" />
      <div className="contact-page">
        <ContactLinks latestActivity={latestActivity} />
      </div>
    </section>
  );
}

function App() {
  const route = useRoute();
  const [latestActivity, setLatestActivity] = useState(null);

  useEffect(() => {
    fetch('https://api.github.com/users/yalili8521/events/public?per_page=1')
      .then((r) => (r.ok ? r.json() : null))
      .then((events) => {
        if (Array.isArray(events) && events[0]?.created_at) {
          const d = new Date(events[0].created_at);
          setLatestActivity(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
        }
      })
      .catch(() => {});
  }, []);

  const Page = { home: HomePage, projects: ProjectsPage, work: WorkPage, how: HowPage, contact: ContactPage }[route.page];

  return (
    <>
      <header className="datum-bar">
        <div className="datum-inner">
          <a className="datum-id" href="#/" aria-label="Yali Li, home">
            <span className="datum-beacon" aria-hidden="true" />
            <span>Yali Li</span>
          </a>
          <nav className="datum-nav" aria-label="Pages">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={route.page === n.href.slice(1) ? 'active' : ''} aria-current={route.page === n.href.slice(1) ? 'page' : undefined}>{n.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" className="page-shell">
        <Page key={route.page} sub={route.sub} latestActivity={latestActivity} />
        <footer className="site-foot">
          <span>Yali Li · Seattle area</span>
          {route.page !== 'contact' && (
            <span className="site-foot-links">
              <a href="mailto:yalili8521@gmail.com">Email</a>
              <a href="https://github.com/yalili8521" target="_blank" rel="noopener noreferrer">GitHub</a>
            </span>
          )}
        </footer>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);