// ============================================================
// People + Organizations — peer views to Relationships / Customers / Opportunities
//
// (Note: "Entities" is the backend canonical name; UI label is Organizations.)
//
// People view        : one row per HUMAN, aggregated across all their threads
//                (a single person can appear in 1..N relationships, and
//                 sometimes also be the customer-side contact).
//                Verdict is cross-thread: e.g. "concentrate on the Sale
//                thread, defer the advisor ask — competing for same calendar".
//
// Organizations view : one row per ORG, aggregated across all the people
//                      inside it + every active thread (relationship,
//                      opportunity, customer status). Verdict is org-level:
//                      multi-thread health, contact-map gaps, escalation calls.
// ============================================================

const PEAvatar = window.PLAvatar;
const PEIcon = window.PIcon;

// ============================================================
// Data — derived from the same primitives as RELATIONSHIPS / CUSTOMERS
// ============================================================
const PEOPLE = [
  {
    id: 'p1',
    name: 'Marcus Chen', title: 'Director of Operations',
    primaryOrg: 'Pacific Youth Soccer League',
    threads: [
      { kind: 'rel', type: 'Sale', state: 'Active', org: 'Pacific Youth Soccer League', stage: 'Proposal Sent', accent: '--blue-500' },
      { kind: 'rel', type: 'Advisor', state: 'Drifting', org: 'Pacific Youth Soccer League', stage: 'Briefed', accent: '--violet-500' },
    ],
    response: { val: '4d', avg: 'avg 6d', good: true },
    channel: 'Email · CC Sarah',
    lastTouch: '2d ago',
    activity: [3, 4, 2, 5, 6, 8, 5, 4, 7, 9],
    verdict: 'Concentrate on the Sale thread — same person, same calendar. The advisor ask is competing with a live proposal; defer 2 weeks until Sale resolves.',
    confidence: 'High', tactic: 'One thread per week, not two',
    accent: '--blue-500',
  },
  {
    id: 'p2',
    name: 'Jordan Park', title: 'Founder & CEO',
    primaryOrg: 'CoachPro Network',
    threads: [
      { kind: 'rel', type: 'Reseller', state: 'Active', org: 'CoachPro Network', stage: 'Active', accent: '--amber-500' },
      { kind: 'cust', type: 'Customer', state: 'Live', org: 'CoachPro Network', stage: 'Standard tier', accent: '--green-500' },
    ],
    response: { val: '5d', avg: 'avg 4d', good: true },
    channel: 'Slack · Direct',
    lastTouch: '1d ago',
    activity: [6, 7, 5, 8, 6, 7, 9, 8, 7, 8],
    verdict: 'Send Q2 referral report (14 conv, 22% rate) — performance-first. Then the renewal conversation lands warmer in 30d.',
    confidence: 'High', tactic: 'Numbers-first cadence',
    accent: '--amber-500',
  },
  {
    id: 'p3',
    name: 'Rebecca Liu', title: 'Partner',
    primaryOrg: 'Halftime Ventures',
    threads: [
      { kind: 'rel', type: 'Investor', state: 'Active', org: 'Halftime Ventures', stage: 'Term Sheet', accent: '--green-500' },
    ],
    response: { val: '1d', avg: 'avg 2d', good: true },
    channel: 'Email · Single thread',
    lastTouch: '6h ago',
    activity: [4, 3, 5, 6, 8, 9, 9, 8, 9, 10],
    verdict: 'Confirm the Sarah intro by Friday — round-close window narrowing, she flagged this as needed for the syndicate. Direct ask, no group cc.',
    confidence: 'High', tactic: 'Direct ask, single thread',
    accent: '--green-500',
  },
  {
    id: 'p4',
    name: 'Alex Kowalski', title: 'Director of Coaching',
    primaryOrg: 'Riverside FC Academy',
    threads: [
      { kind: 'rel', type: 'Sale', state: 'Stalled', org: 'Riverside FC Academy', stage: 'Qualified', accent: '--blue-500' },
    ],
    response: { val: '17d', avg: 'avg 4d', good: false },
    channel: 'Email · low engagement',
    lastTouch: '17d ago',
    activity: [5, 6, 7, 4, 3, 2, 1, 1, 0, 0],
    verdict: 'Re-engage with one concrete question — silence reads as priority shift, not loss. Avoid status-check tone.',
    confidence: 'Medium', tactic: 'One concrete question',
    accent: '--blue-500',
  },
  {
    id: 'p5',
    name: 'Dana Whitfield', title: 'VP Partnerships',
    primaryOrg: 'Northstar Sports Co.',
    threads: [
      { kind: 'rel', type: 'Channel Partner', state: 'Drifting', org: 'Northstar Sports Co.', stage: 'Pilot Scope', accent: '--violet-500' },
    ],
    response: { val: '23d', avg: 'avg 7d', good: false },
    channel: 'Email · post-reorg silence',
    lastTouch: '23d ago',
    activity: [7, 8, 6, 5, 3, 2, 1, 1, 0, 0],
    verdict: 'Reframe pilot as 2-club scope — their Q2 reorg killed the wider hypothesis. Lead with what changed for them, not what changed for us.',
    confidence: 'Medium', tactic: 'Lead with what changed for them',
    accent: '--violet-500',
  },
  {
    id: 'p6',
    name: 'Imani Brooks', title: 'Senior Reporter',
    primaryOrg: 'SportsTech Weekly',
    threads: [
      { kind: 'rel', type: 'Press', state: 'Active', org: 'SportsTech Weekly', stage: 'Briefed', accent: '--slate-500' },
    ],
    response: { val: '4d', avg: 'avg 6d', good: true },
    channel: 'Email · embargo-friendly',
    lastTouch: '3d ago',
    activity: [2, 3, 4, 5, 4, 6, 5, 4, 5, 4],
    verdict: 'Offer exclusive on the leagues launch — she covered 3 competitors in March. Embargo + one customer quote.',
    confidence: 'Medium', tactic: 'Embargo + 1 customer quote',
    accent: '--slate-500',
  },
];

// ============================================================
// Entities — orgs aggregated across all people + threads inside them
// ============================================================
const ENTITIES = [
  {
    id: 'e1',
    name: 'Pacific Youth Soccer League', kind: 'Customer · Strategic',
    sizeHint: '~38 sub-leagues · 2,400 members',
    people: [
      { name: 'Marcus Chen', role: 'Director of Operations', primary: true },
      { name: 'Sarah Liu', role: 'Board Chair', primary: false },
      { name: 'Tomás Reyes', role: 'Programs Lead', primary: false },
    ],
    threads: [
      { kind: 'rel',  label: 'Sale',     status: 'Proposal Sent', tone: 'active', accent: '--blue-500' },
      { kind: 'cust', label: 'Customer', status: 'Live · 4 products', tone: 'good', accent: '--green-500' },
      { kind: 'opp',  label: 'Opp',      status: 'Spring Clinic upsell', tone: 'active', accent: '--amber-500' },
    ],
    arr: '$48k', arrDelta: '+18%', health: 'Healthy', renewal: 'Sep 2026', renewalDays: 121,
    verdict: 'Strongest contact map — 3 active relationships, all engaged. Pitch the multi-club expansion: they activated 6 sub-leagues in 30d, ready for the platform tier.',
    confidence: 'High', tactic: 'Lead with their own usage numbers',
    accent: '--green-500',
  },
  {
    id: 'e2',
    name: 'CoachPro Network', kind: 'Customer · Standard · Reseller',
    sizeHint: '~140 coaches in network',
    people: [
      { name: 'Jordan Park', role: 'Founder & CEO', primary: true },
    ],
    threads: [
      { kind: 'rel',  label: 'Reseller', status: '14 refs this Q', tone: 'good', accent: '--amber-500' },
      { kind: 'cust', label: 'Customer', status: 'Standard · stable', tone: 'good', accent: '--green-500' },
    ],
    arr: '$18k', arrDelta: '+6%', health: 'Healthy', renewal: 'Mar 2027', renewalDays: 304,
    verdict: 'Single contact is a key-person risk — map a #2 inside their team before renewal. Jordan is responsive but solo.',
    confidence: 'Medium', tactic: 'Map a #2 contact pre-renewal',
    accent: '--amber-500',
  },
  {
    id: 'e3',
    name: 'Halftime Ventures', kind: 'Investor',
    sizeHint: 'Series A lead · sports-tech focus',
    people: [
      { name: 'Rebecca Liu', role: 'Partner', primary: true },
      { name: 'Daniel Voss', role: 'Principal', primary: false },
    ],
    threads: [
      { kind: 'rel', label: 'Investor', status: 'Term Sheet · $1.2M', tone: 'active', accent: '--green-500' },
    ],
    arr: '—', arrDelta: '', health: 'Closing', renewal: '', renewalDays: 0,
    verdict: 'Direct line to Rebecca is hot — Daniel is silent. Don\'t over-thread; one POC, one ask. Confirm Sarah intro by Friday.',
    confidence: 'High', tactic: 'Single POC, single ask',
    accent: '--green-500',
  },
  {
    id: 'e4',
    name: 'Riverside FC Academy', kind: 'Prospect · Stalled',
    sizeHint: '~12 teams · 180 members',
    people: [
      { name: 'Alex Kowalski', role: 'Director of Coaching', primary: true },
      { name: 'Priya Shah', role: 'Operations Manager', primary: false },
    ],
    threads: [
      { kind: 'rel', label: 'Sale', status: 'Qualified · 17d silent', tone: 'risk', accent: '--blue-500' },
    ],
    arr: '$12k', arrDelta: '', health: 'At risk', renewal: '', renewalDays: 0,
    verdict: 'Single thread + 17d silence = priority shift, not loss. Try Priya as alternate — Alex may be heads-down on season ops.',
    confidence: 'Medium', tactic: 'Open a second contact',
    accent: '--blue-500',
  },
  {
    id: 'e5',
    name: 'Northstar Sports Co.', kind: 'Channel Partner · Drifting',
    sizeHint: 'Reorg in progress (Q2)',
    people: [
      { name: 'Dana Whitfield', role: 'VP Partnerships', primary: true },
    ],
    threads: [
      { kind: 'rel', label: 'Channel', status: 'Pilot Scope · 23d silent', tone: 'risk', accent: '--violet-500' },
    ],
    arr: '—', arrDelta: '', health: 'Drifting', renewal: '', renewalDays: 0,
    verdict: 'Org is mid-reorg; Dana\'s seat may not survive Q2. Pause aggressive cadence; keep one warm touchpoint per month until org stabilizes.',
    confidence: 'Low', tactic: 'Pause; await org clarity',
    accent: '--violet-500',
  },
  {
    id: 'e6',
    name: 'SportsTech Weekly', kind: 'Press',
    sizeHint: 'Trade pub · ~80k weekly readers',
    people: [
      { name: 'Imani Brooks', role: 'Senior Reporter', primary: true },
    ],
    threads: [
      { kind: 'rel', label: 'Press', status: 'Briefed', tone: 'active', accent: '--slate-500' },
    ],
    arr: '—', arrDelta: '', health: 'Active', renewal: '', renewalDays: 0,
    verdict: 'Imani covered 3 competitors in March — embargo + one customer quote should land. No second contact needed at this size.',
    confidence: 'Medium', tactic: 'Embargo + customer quote',
    accent: '--slate-500',
  },
];

// ============================================================
// Helpers
// ============================================================
function ConfPip({ confidence }) {
  return (
    <span className="pl-conf-inline">
      <span className={`pl-conf-pip ${confidence.toLowerCase()}`}/>
      <span className="pl-stat-val">{confidence}</span>
    </span>
  );
}

// Tiny activity sparkline (last 10 weeks)
function ActivitySpark({ data, accent }) {
  const w = 76, h = 22, max = Math.max(1, ...data);
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => `${i * step},${h - (v / max) * (h - 4) - 2}`).join(' ');
  return (
    <svg className="pe-spark" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
      <polyline points={pts} fill="none" stroke={`var(${accent})`} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
      {data.map((v, i) => (
        <circle key={i} cx={i * step} cy={h - (v / max) * (h - 4) - 2} r={i === data.length - 1 ? 2 : 0} fill={`var(${accent})`}/>
      ))}
    </svg>
  );
}

function ThreadChip({ t }) {
  return (
    <span className="pe-thread" style={{ '--accent': `var(${t.accent})` }} title={`${t.type || t.label} · ${t.org || ''} · ${t.stage || t.status}`}>
      <span className="pe-thread-dot"/>
      <span className="pe-thread-type">{t.type || t.label}</span>
      <span className="pe-thread-sep">·</span>
      <span className="pe-thread-stage">{t.stage || t.status}</span>
      {t.kind === 'cust' && <span className="pe-thread-tag">customer</span>}
      {t.kind === 'opp'  && <span className="pe-thread-tag opp">opp</span>}
    </span>
  );
}

// ============================================================
// People row
// ============================================================
function PersonRow({ p }) {
  const states = Array.from(new Set(p.threads.map(t => t.state || ''))).filter(Boolean);
  const hasRisk = p.threads.some(t => t.state === 'Stalled' || t.state === 'Drifting');
  return (
    <div className="pl-row pl-row-v2 pe-row pe-row-person" style={{ '--accent': `var(${p.accent})` }}>
      <div className="pl-row-rail"/>

      {/* COL 1 — Identity */}
      <div className="pl-row-identity">
        <div className="pl-row-identity-top">
          <span className={`pl-state ${hasRisk ? 'st-drift' : 'st-active'}`}>
            <span className="dot"/>{p.threads.length} thread{p.threads.length === 1 ? '' : 's'}
          </span>
          {hasRisk && <span className="pe-risk-flag">cross-thread tension</span>}
        </div>
        <a className="pl-who-row pl-who-contact" href="#" title={`Open ${p.name}`}>
          <PEAvatar name={p.name} kind="person" size={32}/>
          <span className="pl-who-meta">
            <span className="pl-who-name">{p.name}</span>
            <span className="pl-who-sub">{p.title}</span>
          </span>
        </a>
        <a className="pl-who-row pl-who-org" href="#" title={`Open ${p.primaryOrg}`}>
          <PEAvatar name={p.primaryOrg} kind="org" size={22}/>
          <span className="pl-who-meta">
            <span className="pl-who-name">{p.primaryOrg}</span>
            <span className="pl-who-sub">primary affiliation</span>
          </span>
        </a>

        <div className="pl-stats">
          <span className="pl-stat">
            <span className="pl-stat-lab">Responds in</span>
            <span className={`pl-stat-val ${p.response.good ? 'good' : 'warn'}`}>{p.response.val}</span>
            <span className="pl-stat-sub">/ {p.response.avg}</span>
          </span>
          <span className="pl-stat">
            <span className="pl-stat-lab">Last touch</span>
            <span className="pl-stat-val">{p.lastTouch}</span>
          </span>
          <span className="pl-stat">
            <span className="pl-stat-lab">Confidence</span>
            <ConfPip confidence={p.confidence}/>
          </span>
        </div>
      </div>

      {/* COL 2 — Cross-thread verdict */}
      <div className="pl-row-verdict-wrap">
        <div className="pl-row-verdict-eyebrow">
          <PEIcon name="sparkles" size={11} stroke={2}/>
          Cross-thread move
        </div>
        <div className="pl-row-verdict pl-clamp-3" title={p.verdict}>{p.verdict}</div>
        <div className="pl-row-tactic-mini">
          <PEIcon name="target" size={11} stroke={1.8}/>
          <span>{p.tactic}</span>
        </div>

        <div className="pe-threads-rail">
          {p.threads.map((t, i) => <ThreadChip key={i} t={t}/>)}
        </div>
      </div>

      {/* COL 3 — Activity + actions */}
      <div className="pl-row-meta">
        <div className="pe-activity">
          <div className="pe-activity-head">
            <span className="pe-activity-lab">Activity · 10w</span>
            <span className="pe-activity-channel" title={p.channel}>
              <PEIcon name="mail" size={11} stroke={1.8}/>{p.channel}
            </span>
          </div>
          <ActivitySpark data={p.activity} accent={p.accent}/>
        </div>
        <div className="pl-row-actions">
          <button className="pl-row-cta primary" title="Draft outreach reflecting all threads">
            <PEIcon name="pen-line" size={12} stroke={2}/>Draft outreach
          </button>
          <button className="pl-row-expand" aria-label="Expand row" title="Expand">
            <PEIcon name="chevron-down" size={14} stroke={2}/>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Entity (org) row
// ============================================================
function EntityRow({ e }) {
  const healthMap = {
    'Healthy':  { class: 'st-active',  dot: 'good' },
    'Closing':  { class: 'st-active',  dot: 'good' },
    'Active':   { class: 'st-active',  dot: 'good' },
    'At risk':  { class: 'st-stalled', dot: 'warn' },
    'Drifting': { class: 'st-drift',   dot: 'warn' },
  };
  const hd = healthMap[e.health] || healthMap.Active;
  return (
    <div className="pl-row pl-row-v2 pe-row pe-row-entity" style={{ '--accent': `var(${e.accent})` }}>
      <div className="pl-row-rail"/>

      {/* COL 1 — Org identity */}
      <div className="pl-row-identity">
        <div className="pl-row-identity-top">
          <span className={`pl-state ${hd.class}`}><span className="dot"/>{e.health}</span>
          <span className="pl-type-badge">{e.kind}</span>
        </div>
        <a className="pl-who-row pl-who-org" href="#" title={`Open ${e.name}`}>
          <PEAvatar name={e.name} kind="org" size={34}/>
          <span className="pl-who-meta">
            <span className="pl-who-name">{e.name}</span>
            <span className="pl-who-sub">{e.sizeHint}</span>
          </span>
        </a>

        {/* People stack inside this org */}
        <div className="pe-people-stack">
          <div className="pe-people-head">
            <span className="pe-people-lab">Contacts</span>
            <span className="pe-people-count">{e.people.length}</span>
          </div>
          {e.people.map((person, i) => (
            <a key={i} className={`pe-person-line ${person.primary ? 'is-primary' : ''}`} href="#" title={`Open ${person.name}`}>
              <PEAvatar name={person.name} kind="person" size={20}/>
              <span className="pe-person-name">{person.name}</span>
              <span className="pe-person-role">{person.role}</span>
              {person.primary && <span className="pe-person-tag">primary</span>}
            </a>
          ))}
        </div>
      </div>

      {/* COL 2 — Verdict + threads */}
      <div className="pl-row-verdict-wrap">
        <div className="pl-row-verdict-eyebrow">
          <PEIcon name="sparkles" size={11} stroke={2}/>
          Org-level move
        </div>
        <div className="pl-row-verdict pl-clamp-3" title={e.verdict}>{e.verdict}</div>
        <div className="pl-row-tactic-mini">
          <PEIcon name="target" size={11} stroke={1.8}/>
          <span>{e.tactic}</span>
        </div>

        <div className="pe-threads-rail">
          {e.threads.map((t, i) => <ThreadChip key={i} t={t}/>)}
        </div>
      </div>

      {/* COL 3 — Status + actions */}
      <div className="pl-row-meta">
        <div className="pe-org-stats">
          {e.arr !== '—' && (
            <div className="pe-org-stat">
              <span className="pe-org-stat-lab">ARR</span>
              <span className="pe-org-stat-val">{e.arr}</span>
              {e.arrDelta && <span className={`pe-org-stat-delta ${e.arrDelta.startsWith('+') ? 'up' : ''}`}>{e.arrDelta}</span>}
            </div>
          )}
          <div className="pe-org-stat">
            <span className="pe-org-stat-lab">Active threads</span>
            <span className="pe-org-stat-val">{e.threads.length}</span>
          </div>
          {e.renewal && (
            <div className="pe-org-stat">
              <span className="pe-org-stat-lab">Renewal</span>
              <span className="pe-org-stat-val">{e.renewal}</span>
              <span className="pe-org-stat-sub">in {e.renewalDays}d</span>
            </div>
          )}
          <div className="pe-org-stat">
            <span className="pe-org-stat-lab">Confidence</span>
            <ConfPip confidence={e.confidence}/>
          </div>
        </div>
        <div className="pl-row-actions">
          <button className="pl-row-cta primary" title="Draft outreach for the org-level move">
            <PEIcon name="pen-line" size={12} stroke={2}/>Draft outreach
          </button>
          <button className="pl-row-expand" aria-label="Expand row" title="Expand">
            <PEIcon name="chevron-down" size={14} stroke={2}/>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Lists
// ============================================================
function PeopleList() {
  const types = ['All', 'Multi-thread', 'At risk', 'Hot', 'Stalled'];
  const [active, setActive] = React.useState('All');
  const visible = React.useMemo(() => {
    if (active === 'All') return PEOPLE;
    if (active === 'Multi-thread') return PEOPLE.filter(p => p.threads.length > 1);
    if (active === 'At risk') return PEOPLE.filter(p => p.threads.some(t => t.state === 'Stalled' || t.state === 'Drifting'));
    if (active === 'Hot') return PEOPLE.filter(p => p.confidence === 'High' && p.response.good);
    if (active === 'Stalled') return PEOPLE.filter(p => p.threads.some(t => t.state === 'Stalled'));
    return PEOPLE;
  }, [active]);

  return (
    <window.MiMShell
      active="pipelines" subActive="people"
      trail={[
        { label: 'MIM', href: '#mim' },
        { label: 'Pipelines', href: '#mim/pipelines' },
        { label: 'People' },
      ]}
      h1="People"
      info="One row per person — aggregated across every thread they appear in. Recommended move is cross-thread: which conversation is real today, which to defer, where contact-map gaps sit. People persist; relationships and opportunities come and go around them."
      headerActions={<>
        <button className="pl-btn ghost"><PEIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><PEIcon name="arrow-up-down" size={14}/>Sort: Cross-thread urgency</button>
      </>}
    >
      <div className="pl-chips">
        {types.map(t => (
          <button key={t} className={`pl-chip ${active === t ? 'on' : ''}`} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
      <div className="pl-list">
        {visible.map(p => <PersonRow key={p.id} p={p}/>)}
      </div>
    </window.MiMShell>
  );
}

function EntitiesList() {
  const types = ['All', 'Customer', 'Prospect', 'Investor', 'Partner', 'Press', 'At risk'];
  const [active, setActive] = React.useState('All');
  const visible = React.useMemo(() => {
    if (active === 'All') return ENTITIES;
    if (active === 'Customer') return ENTITIES.filter(e => e.kind.includes('Customer'));
    if (active === 'Prospect') return ENTITIES.filter(e => e.kind.includes('Prospect'));
    if (active === 'Investor') return ENTITIES.filter(e => e.kind.includes('Investor'));
    if (active === 'Partner')  return ENTITIES.filter(e => e.kind.includes('Channel') || e.kind.includes('Reseller'));
    if (active === 'Press')    return ENTITIES.filter(e => e.kind.includes('Press'));
    if (active === 'At risk')  return ENTITIES.filter(e => e.health === 'At risk' || e.health === 'Drifting');
    return ENTITIES;
  }, [active]);

  return (
    <window.MiMShell
      active="pipelines" subActive="orgs"
      trail={[
        { label: 'MIM', href: '#mim' },
        { label: 'Pipelines', href: '#mim/pipelines' },
        { label: 'Organizations' },
      ]}
      h1="Organizations"
      info="One row per organization — every customer, prospect, investor, partner, or press contact rolled up. Verdict is org-level: contact-map health, multi-thread coordination, escalation calls. People sit inside organizations; organizations are how the company sees the world."
      headerActions={<>
        <button className="pl-btn ghost"><PEIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><PEIcon name="arrow-up-down" size={14}/>Sort: Strategic weight</button>
      </>}
    >
      <div className="pl-chips">
        {types.map(t => (
          <button key={t} className={`pl-chip ${active === t ? 'on' : ''}`} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
      <div className="pl-list">
        {visible.map(e => <EntityRow key={e.id} e={e}/>)}
      </div>
    </window.MiMShell>
  );
}

// Export
window.PeopleList = PeopleList;
window.EntitiesList = EntitiesList;
window.PersonRow = PersonRow;
window.EntityRow = EntityRow;
