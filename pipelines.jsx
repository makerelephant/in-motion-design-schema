// MiM · Pipelines — mounts inside the IM shell (bd-header + MinimalRail + bd-main).
// Mode switcher in the rail flips to "Made In Motion".
// Sub-tabs (Orgs · People · Relationships · Customers · Opportunities · Goals)
// live as nested children under "Pipelines" in the rail — NOT as horizontal tabs in the body.

const { useState: pUseState } = React;

function PIcon({ name, size = 14, stroke = 1.7, style }) {
  return <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke, ...style }}/>;
}

// ============================================================
// Reusable page-head: linkable breadcrumb + H1 with info-icon tooltip
// ============================================================
function PLBreadcrumb({ trail }) {
  // trail = [{label, href}, ...] — last item is current (no link styling)
  return (
    <nav className="pl-crumbs" aria-label="Breadcrumb">
      {trail.map((node, i) => {
        const isLast = i === trail.length - 1;
        return (
          <React.Fragment key={i}>
            {isLast
              ? <span className="pl-crumb-current">{node.label}</span>
              : <a className="pl-crumb-link" href={node.href || '#'}>{node.label}</a>}
            {!isLast && <span className="pl-crumb-sep" aria-hidden>/</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

function PLInfoTip({ children }) {
  return (
    <span className="pl-info-tip" tabIndex={0} aria-label="More info">
      <PIcon name="info" size={13} stroke={1.8}/>
      <span className="pl-info-pop" role="tooltip">{children}</span>
    </span>
  );
}

function PLPageHead({ trail, h1, info, actions }) {
  return (
    <div className="mim-page-head pl-page-head-v2">
      <div className="pl-page-head-main">
        <PLBreadcrumb trail={trail}/>
        <div className="pl-h1-row">
          <h1 className="pl-h1">{h1}</h1>
          {info && <PLInfoTip>{info}</PLInfoTip>}
        </div>
      </div>
      <div className="pl-header-actions">{actions}</div>
    </div>
  );
}

// ============================================================
// Avatar (initials, deterministic color from string seed)
// ============================================================
function PLAvatar({ name, kind = 'person', size = 22 }) {
  const initials = (name || '?').split(/\s+/).map(s => s[0]).slice(0, 2).join('').toUpperCase();
  // deterministic hue from name
  let h = 0;
  for (let i = 0; i < (name || '').length; i++) h = (h * 31 + (name || '').charCodeAt(i)) % 360;
  return (
    <span
      className={`pl-av pl-av-${kind}`}
      style={{
        width: size, height: size,
        '--av-hue': h,
        fontSize: Math.round(size * 0.42),
      }}
      aria-hidden
    >{initials}</span>
  );
}

// ============================================================
// Stage tooltip — shows all waypoints with current highlighted
// ============================================================
function PLStageTrack({ stages, currentIdx, currentLabel }) {
  return (
    <span className="pl-stage-track" tabIndex={0} aria-label={`Stage ${currentIdx + 1} of ${stages.length}: ${currentLabel}`}>
      <span className="pl-stage-bar" aria-hidden>
        {stages.map((_, i) => (
          <span key={i} className={i < currentIdx ? 'pip done' : (i === currentIdx ? 'pip current' : 'pip')}/>
        ))}
      </span>
      <span className="pl-stage-meta">
        <span className="pl-stage-counter">Stage {currentIdx + 1}/{stages.length}</span>
        <span className="pl-stage-label">{currentLabel}</span>
      </span>
      <span className="pl-stage-pop" role="tooltip">
        <span className="pl-stage-pop-title">Pipeline · this row is at <strong>{currentLabel}</strong></span>
        <ol className="pl-stage-pop-list">
          {stages.map((s, i) => (
            <li key={s} className={i < currentIdx ? 'done' : (i === currentIdx ? 'current' : '')}>
              <span className="pl-stage-pop-num">{i + 1}</span>
              <span className="pl-stage-pop-name">{s}</span>
              {i === currentIdx && <span className="pl-stage-pop-here">you are here</span>}
            </li>
          ))}
        </ol>
      </span>
    </span>
  );
}

// ============================================================
// MiM rail — same chrome as MinimalRail, MiM mode active
// ============================================================
function MiMRail({ active = 'pipelines', subActive = 'relationships' }) {
  const imKeys = ['signals','workstream','engine'];
  const initialMode = imKeys.includes(active) ? 'im' : 'mim';
  const [openMode, setOpenMode] = React.useState(initialMode);
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [openMode, active, subActive]);

  const imSubs = {
    signals: [],
    workstream: [
      { k: 'jots', l: 'Jots', n: 24 },
      { k: 'todos', l: "To-Do's", n: 6 },
      { k: 'briefings', l: 'Briefings', n: 3 },
      { k: 'events', l: 'Events', n: 4 },
      { k: 'decisions', l: 'Decisions', n: 11 },
      { k: 'sources', l: 'Sources', n: 87 },
    ],
    engine: [
      { k: 'memory', l: 'Memory' },
      { k: 'classifiers', l: 'Classifiers' },
      { k: 'voice', l: 'Voice' },
      { k: 'approvals', l: 'Approvals', n: 3 },
      { k: 'provenance', l: 'Provenance' },
    ],
  };
  const subs = {
    pipelines: [
      { k: 'orgs', l: 'Orgs', n: 38 },
      { k: 'people', l: 'People', n: 142 },
      { k: 'relationships', l: 'Relationships', n: 23 },
      { k: 'customers', l: 'Customers', n: 5 },
      { k: 'opportunities', l: 'Opportunities', n: 11 },
      { k: 'goals', l: 'Goals', n: 4 },
    ],
    channels: [
      { k: 'campaigns', l: 'Campaigns', n: 8 },
      { k: 'newsletters', l: 'Newsletters', n: 24 },
      { k: 'landing', l: 'Landing Pages', n: 17 },
      { k: 'forms', l: 'Forms', n: 12 },
      { k: 'sessions', l: 'Live Sessions', n: 3 },
    ],
    surfaces: [
      { k: 'web', l: 'Web App' },
      { k: 'mobile', l: 'Mobile App' },
      { k: 'portal', l: 'Member Portal' },
      { k: 'public', l: 'Public Site' },
    ],
    utilities: [
      { k: 'rosters', l: 'Rosters & Schedules' },
      { k: 'registration', l: 'Registration' },
      { k: 'payments', l: 'Payments' },
      { k: 'standings', l: 'Standings' },
      { k: 'tools', l: 'Member Tools' },
    ],
  };

  return (
    <aside className="bd-side mr v2">
      <div className="mr-menu">
        <div className={`mr-mode ${openMode === 'im' ? 'on' : ''}`}>
          <div className="mr-mode-head" onClick={() => setOpenMode('im')}>
            <span className="mr-mode-mark im"/>
            <span className="mr-mode-label">In Motion</span>
            <i data-lucide="chevron-right" className="mr-mode-chev" style={{width:12,height:12,strokeWidth:1.8}}/>
          </div>
          <div className="mr-mode-body">
            <div className="mr-rail4">
              <RailGroup k="signals" icon="radio" label="Signals"
                active={active} subs={imSubs.signals} subActive={subActive}/>
              <RailGroup k="workstream" icon="layers" label="Workstream"
                active={active} subs={imSubs.workstream} subActive={subActive}/>
              <RailGroup k="engine" icon="cpu" label="Engine Room"
                active={active} subs={imSubs.engine} subActive={subActive}/>
            </div>
          </div>
        </div>

        <div className={`mr-mode ${openMode === 'mim' ? 'on' : ''}`}>
          <div className="mr-mode-head" onClick={() => setOpenMode('mim')}>
            <span className="mr-mode-mark mim"/>
            <span className="mr-mode-label">Made In Motion</span>
            <i data-lucide="chevron-right" className="mr-mode-chev" style={{width:12,height:12,strokeWidth:1.8}}/>
          </div>
          <div className="mr-mode-body">
            <div className="mr-rail4 mim">
              <RailGroup k="pipelines" icon="git-branch" label="Pipelines"
                active={active} subs={subs.pipelines} subActive={subActive}/>
              <RailGroup k="channels" icon="send" label="Channels"
                active={active} subs={subs.channels} subActive={subActive}/>
              <RailGroup k="surfaces" icon="layout" label="Surfaces"
                active={active} subs={subs.surfaces} subActive={subActive}/>
              <RailGroup k="utilities" icon="package" label="Utilities"
                active={active} subs={subs.utilities} subActive={subActive}/>
            </div>
          </div>
        </div>

        <div className="mr-foot">
          <div className="mr-item footer"><i data-lucide="search" style={{width:12,height:12,strokeWidth:1.7}}/><span>Search</span></div>
          <div className="mr-item footer"><i data-lucide="settings" style={{width:12,height:12,strokeWidth:1.7}}/><span>Settings</span></div>
          <div className="mr-item footer account">
            <span className="mr-avatar">M</span>
            <div className="mr-account-meta">
              <span className="mr-account-name">Mark Slater</span>
              <span className="mr-account-sub">Account &amp; settings</span>
            </div>
            <i data-lucide="chevron-right" style={{width:11,height:11,strokeWidth:1.8,color:'var(--fg-3)',marginLeft:'auto'}}/>
          </div>
        </div>
      </div>
    </aside>
  );
}

function RailGroup({ k, icon, label, tag, active, subs, subActive }) {
  const isActive = active === k;
  return (
    <div className={`mr-rail-group ${isActive ? 'on' : ''}`}>
      <div className={`mr-rail-item ${isActive ? 'on' : ''}`}>
        <i data-lucide={icon} style={{width:15,height:15,strokeWidth:1.7}}/>
        <span>{label}</span>
        <span className="mr-rail-tag">{tag}</span>
      </div>
      {isActive && (
        <div className="mr-rail-subs">
          {subs.map(s => (
            <div key={s.k} className={`mr-rail-sub-item ${s.k === subActive ? 'on' : ''}`}>
              <span>{s.l}</span>
              {typeof s.n === 'number' && <span className="mr-rail-sub-count">{s.n}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Shared MiM shell — same bd-header chrome as IM
// ============================================================
function MiMShell({ active, subActive, eyebrow, h1, h1sub, headerActions, trail, info, headOverride, children }) {
  return (
    <div className="feed-backdrop">
      <div className="bd-header">
        <div style={{display:'flex', alignItems:'center', gap: 14, flexShrink: 0}}>
          <div className="bd-lockup">
            <img src="assets/in-motion-mark.png" alt="Made In Motion"/>
            <span className="word">INMOTION</span>
          </div>
          <span className="bd-greet">Hola 👋 Mark — your MiM office</span>
        </div>
        <div className="bd-kpi">
          {[
            { l: 'ARR', v: '$192k', c: 'Active customers' },
            { l: 'Pipeline', v: '$340k', c: 'Open opportunities' },
            { l: 'Health', v: '4.2/5', c: 'Avg customer health' },
            { l: 'At risk', v: '1', c: 'Renewal < 90d' },
            { l: 'NRR', v: '118%', c: 'Net revenue retention' },
          ].map(k => (
            <div key={k.l} className="k">
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:4}}>
                <span className="lab">{k.l}</span>
                <span className="val">{k.v} <span className="arr">↑</span></span>
              </div>
              <div className="cap">{k.c}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bd-body">
        <MiMRail active={active} subActive={subActive}/>
        <main className="bd-main no-tabs mim-main">
          {trail
            ? <PLPageHead trail={trail} h1={h1} info={info || h1sub} actions={headerActions}/>
            : (
              <div className="mim-page-head">
                <div>
                  <div className="pl-eyebrow">{eyebrow}</div>
                  <h1 className="pl-h1">{h1}</h1>
                  {h1sub && <p className="pl-h1-sub">{h1sub}</p>}
                </div>
                <div className="pl-header-actions">{headerActions}</div>
              </div>
            )}
          {children}
        </main>
      </div>
    </div>
  );
}

// ============================================================
// Relationships data + row
// ============================================================
// Pipeline definitions — each relationship type has its own stage sequence.
// Used for stage labelling + tooltip on hover.
const PIPELINES = {
  Sale:           ['New','Contacted','Qualified','Discovery','Solution','Proposal Sent','Negotiation','Close'],
  'Channel Partner': ['Identified','Briefed','Aligned','Pilot Scope','Live'],
  Strategic:      ['Identified','Initial Talk','MOU','Co-build','Live'],
  Investor:       ['Cold','Intro','First Mtg','Diligence','Partner Mtg','IC','Term Sheet','Close'],
  Reseller:       ['Identified','Onboarded','First Sale','Active'],
  Vendor:         ['Sourced','Evaluating','Contracted','Active'],
  Customer:       ['Onboarding','Adopting','Healthy','Renewal'],
  Press:          ['Identified','Briefed','Pitched','Published'],
  Competitor:     ['Watching','Engaged','Responding'],
};

// State pill meanings (shown in tooltip):
//   Active    — momentum in last 7d, on or ahead of stage baseline
//   Drifting  — last touch >14d, but stage age within tolerance
//   Stalled   — last touch >14d AND past stage baseline; needs intervention
const STATE_DEFS = {
  Active:   { class: 'state-active',  desc: 'Momentum in last 7d; on or ahead of stage baseline.' },
  Drifting: { class: 'state-drift',   desc: 'Last touch >14d ago. Not yet stalled, but losing heat.' },
  Stalled:  { class: 'state-stalled', desc: 'No contact >14d AND past stage baseline. Needs intervention.' },
};

const RELATIONSHIPS = [
  { id: 'r1', type: 'Sale', stage: 'Proposal Sent', stageIdx: 5,
    contact: 'Marcus Chen', contactTitle: 'Director of Operations',
    org: 'Pacific Youth Soccer League',
    state: 'Active',
    verdict: 'Send the revised pricing deck — they asked for it on the call, fundraise math now settled. Decision window narrows after their May board meeting (12d).',
    confidence: 'High', tactic: 'Frame as TeamSnap-compatible add-on (their stack)',
    responseDays: '4d', responseAvg: 'avg 6d', ageGood: true,
    valueAmount: '$25k', valueLabel: 'est. close', closeWindow: '~6d', accent: '--blue-500' },
  { id: 'r2', type: 'Channel Partner', stage: 'Pilot Scope', stageIdx: 3,
    contact: 'Dana Whitfield', contactTitle: 'VP Partnerships',
    org: 'Northstar Sports Co.',
    state: 'Drifting',
    verdict: 'Reframe pilot as 2-club scope — mutual value hypothesis weakened by their Q2 reorg. Lead with what changed for them, not what changed for us.',
    confidence: 'Medium', tactic: 'Lead with what changed for them',
    responseDays: '23d', responseAvg: 'avg 7d', ageGood: false,
    valueAmount: '—', valueLabel: '', closeWindow: '~30d', accent: '--violet-500' },
  { id: 'r3', type: 'Investor', stage: 'Term Sheet', stageIdx: 6,
    contact: 'Rebecca Liu', contactTitle: 'Partner',
    org: 'Halftime Ventures',
    state: 'Active',
    verdict: 'Confirm intro to Sarah by Friday — round close window narrowing, they flagged her as needed for the syndicate.',
    confidence: 'High', tactic: 'Direct ask, single thread — no group cc',
    responseDays: '1d', responseAvg: 'avg 2d', ageGood: true,
    valueAmount: '$1.2M', valueLabel: 'check size', closeWindow: '~10d', accent: '--green-500' },
  { id: 'r4', type: 'Reseller', stage: 'Active', stageIdx: 3,
    contact: 'Jordan Park', contactTitle: 'Founder',
    org: 'CoachPro Network',
    state: 'Active',
    verdict: 'Share Q2 referral report — 14 conversions, 22% rate (above their baseline). Numbers-first; they respond to performance signals.',
    confidence: 'High', tactic: 'Numbers-first cadence',
    responseDays: '5d', responseAvg: 'avg 4d', ageGood: true,
    valueAmount: '14 refs', valueLabel: 'this Q', closeWindow: 'recurring', accent: '--amber-500' },
  { id: 'r5', type: 'Sale', stage: 'Qualified', stageIdx: 2,
    contact: 'Alex Kowalski', contactTitle: 'Director of Coaching',
    org: 'Riverside FC Academy',
    state: 'Stalled',
    verdict: 'Re-engage with a specific scoping question — silence reads as priority shift, not loss. Avoid status-check tone.',
    confidence: 'Medium', tactic: 'One concrete question',
    responseDays: '17d', responseAvg: 'avg 4d', ageGood: false,
    valueAmount: '$12k', valueLabel: 'est. close', closeWindow: '~45d', accent: '--blue-500' },
  { id: 'r6', type: 'Press', stage: 'Briefed', stageIdx: 1,
    contact: 'Imani Brooks', contactTitle: 'Senior Reporter',
    org: 'SportsTech Weekly',
    state: 'Active',
    verdict: 'Offer exclusive on the leagues launch — she covered 3 competitors in March.',
    confidence: 'Medium', tactic: 'Embargo + 1 customer quote',
    responseDays: '4d', responseAvg: 'avg 6d', ageGood: true,
    valueAmount: '—', valueLabel: '', closeWindow: '~14d', accent: '--slate-500' },
];

function RelationshipRow({ r }) {
  const stages = PIPELINES[r.type] || ['New','Active'];
  const stateDef = STATE_DEFS[r.state] || STATE_DEFS.Active;
  return (
    <div className="pl-row pl-row-v2" style={{ '--accent': `var(${r.accent})` }}>
      <div className="pl-row-rail"/>

      {/* COL 1 — Identity stack */}
      <div className="pl-row-identity">
        <div className="pl-row-identity-top">
          <span className={`pl-state ${stateDef.class}`} tabIndex={0}>
            <span className="dot"/>{r.state}
            <span className="pl-state-pop" role="tooltip">
              <strong>{r.state}</strong>
              <span>{stateDef.desc}</span>
            </span>
          </span>
          <span className="pl-type-badge" tabIndex={0}>
            {r.type}
            <span className="pl-state-pop" role="tooltip">
              <strong>{r.type}</strong>
              <span>Relationship purpose — drives which pipeline stages and playbook apply.</span>
            </span>
          </span>
        </div>

        <a className="pl-who-row pl-who-contact" href="#" title={`Open ${r.contact}`}>
          <PLAvatar name={r.contact} kind="person" size={26}/>
          <span className="pl-who-meta">
            <span className="pl-who-name">{r.contact}</span>
            <span className="pl-who-sub">{r.contactTitle}</span>
          </span>
        </a>
        <a className="pl-who-row pl-who-org" href="#" title={`Open ${r.org}`}>
          <PLAvatar name={r.org} kind="org" size={26}/>
          <span className="pl-who-meta">
            <span className="pl-who-name">{r.org}</span>
            <span className="pl-who-sub">organization</span>
          </span>
        </a>

        {/* Stats stack — under identity per the narrative flow */}
        <div className="pl-stats">
          <span className="pl-stat">
            <span className="pl-stat-lab">Responds in</span>
            <span className={`pl-stat-val ${r.ageGood ? 'good' : 'warn'}`}>{r.responseDays}</span>
            <span className="pl-stat-sub">/ {r.responseAvg}</span>
          </span>
          <span className="pl-stat">
            <span className="pl-stat-lab">Confidence</span>
            <span className="pl-conf-inline">
              <span className={`pl-conf-pip ${r.confidence.toLowerCase()}`}/>
              <span className="pl-stat-val">{r.confidence}</span>
            </span>
          </span>
          {r.valueAmount !== '—' && (
            <span className="pl-stat">
              <span className="pl-stat-lab">{r.valueLabel || 'Value'}</span>
              <span className="pl-stat-val">{r.valueAmount}</span>
              {r.closeWindow && <span className="pl-stat-sub">in {r.closeWindow}</span>}
            </span>
          )}
        </div>
      </div>

      {/* COL 2 — Verdict (truncated 2 lines) */}
      <div className="pl-row-verdict-wrap">
        <div className="pl-row-verdict-eyebrow">
          <PIcon name="sparkles" size={11} stroke={2}/>
          Recommended next move
        </div>
        <div className="pl-row-verdict pl-clamp-2" title={r.verdict}>{r.verdict}</div>
        <div className="pl-row-tactic-mini">
          <PIcon name="target" size={11} stroke={1.8}/>
          <span>{r.tactic}</span>
        </div>
      </div>

      {/* COL 3 — Stage + actions */}
      <div className="pl-row-meta">
        <PLStageTrack stages={stages} currentIdx={r.stageIdx} currentLabel={r.stage}/>
        <div className="pl-row-actions">
          <button className="pl-row-cta primary" title="Draft outreach for this move">
            <PIcon name="pen-line" size={12} stroke={2}/>Draft outreach
          </button>
          <button className="pl-row-expand" aria-label="Expand row" title="Expand">
            <PIcon name="chevron-down" size={14} stroke={2}/>
          </button>
        </div>
      </div>
    </div>
  );
}

function PipelinesList() {
  const types = ['All','Sale','Channel Partner','Strategic','Investor','Reseller','Vendor','Customer','Press','Competitor'];
  const [activeType, setActiveType] = React.useState('All');
  const visible = activeType === 'All' ? RELATIONSHIPS : RELATIONSHIPS.filter(r => r.type === activeType);
  return (
    <MiMShell
      active="pipelines" subActive="relationships"
      trail={[
        { label: 'MIM', href: '#mim' },
        { label: 'Pipelines', href: '#mim/pipelines' },
        { label: 'Relationships' },
      ]}
      h1="Relationships"
      info="Active prospects across all purposes — sale, channel, investor, press, etc. Each row is led by the model's recommended next move; once a relationship converts, it moves to Customers."
      headerActions={<>
        <button className="pl-btn ghost"><PIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><PIcon name="arrow-up-down" size={14}/>Sort: Move urgency</button>
      </>}
    >
      <div className="pl-chips">
        {types.map(t => (
          <button key={t} className={`pl-chip ${activeType === t ? 'on' : ''}`} onClick={() => setActiveType(t)}>{t}</button>
        ))}
      </div>
      <div className="pl-list">
        {visible.map(r => <RelationshipRow key={r.id} r={r}/>)}
      </div>
    </MiMShell>
  );
}

// ============================================================
// Customers
// ============================================================
// kind: which products they consume from us
//   surfaces = uses our surfaces to create/share customer products (commerce)
//   utilities = signed up for utility products (complimentary)
//   most customers have both flags
// products = their products being sold ON the platform (catalog)
// usingFromUs = our products they have signed up for (utilities they consume)
// owners = internal team members assigned (1..N)
// usageHistory = sparkline data (% engagement, last ~10 weeks)
const CUSTOMERS = [
  { id: 'c1', tier: 'Strategic', org: 'Pacific Youth Soccer League', orgInitials: 'PY',
    contact: 'Marcus Chen', contactInitials: 'MC',
    health: 'Healthy', arr: '$48k', arrDelta: '+18%', renewal: 'Sep 2026', renewalDays: 121,
    surfaces: true, utilities: true,
    products: [
      {name: 'Spring Clinic Series', kind: 'Course', status: 'Live'},
      {name: 'Coaching Playbook', kind: 'Digital good', status: 'Live'},
      {name: 'Team Apparel Drop', kind: 'Bundle', status: 'Pre-launch'},
    ],
    usingFromUs: ['Surfaces · Storefront', 'Surfaces · Bookings', 'Utility · Roster Import', 'Utility · Email Studio'],
    owners: [{name: 'Mark', initials: 'MR', accent: '--blue-500'}, {name: 'Sasha', initials: 'SK', accent: '--violet-500'}],
    usageHistory: [62, 68, 71, 74, 79, 81, 82, 85, 86, 87],
    usageLabel: '87%',
    verdict: 'Pitch the multi-club expansion — they activated 6 sub-leagues in 30d, ready for the platform tier.',
    confidence: 'High', tactic: 'Lead with their own usage numbers',
    move: 'Upsell pitch', moveTone: 'positive', accent: '--green-500' },
  { id: 'c2', tier: 'Standard', org: 'CoachPro Network', orgInitials: 'CP',
    contact: 'Jordan Park', contactInitials: 'JP',
    health: 'At risk', arr: '$14k', arrDelta: '−5%', renewal: 'Jul 2026', renewalDays: 62,
    surfaces: false, utilities: true,
    products: [
      {name: 'Drill Library', kind: 'Digital good', status: 'Live'},
    ],
    usingFromUs: ['Utility · Email Studio', 'Utility · Newsletter'],
    owners: [{name: 'Mark', initials: 'MR', accent: '--blue-500'}],
    usageHistory: [71, 68, 64, 58, 55, 50, 47, 44, 41, 38],
    usageLabel: '38%',
    verdict: 'Schedule a save call this week — usage dropped 33pts since March, renewal in 62d. Don\'t wait for the renewal email.',
    confidence: 'High', tactic: 'Diagnose first, propose later',
    move: 'Save call', moveTone: 'urgent', accent: '--amber-500' },
  { id: 'c3', tier: 'Strategic', org: 'Riverside FC Academy', orgInitials: 'RF',
    contact: 'Alex Kowalski', contactInitials: 'AK',
    health: 'Healthy', arr: '$36k', arrDelta: '+0%', renewal: 'Mar 2027', renewalDays: 305,
    surfaces: true, utilities: false,
    products: [
      {name: 'Academy Membership', kind: 'Subscription', status: 'Live'},
      {name: 'Summer Camp 2026', kind: 'Event', status: 'Selling'},
    ],
    usingFromUs: ['Surfaces · Storefront', 'Surfaces · Memberships', 'Surfaces · Events'],
    owners: [{name: 'Sasha', initials: 'SK', accent: '--violet-500'}],
    usageHistory: [76, 78, 77, 79, 78, 78, 79, 78, 78, 78],
    usageLabel: '78%',
    verdict: 'Ask for a referral — Alex moved to a sister club\'s board last month and you have 3 warm intros queued there.',
    confidence: 'Medium', tactic: 'Frame as "would you introduce me"',
    move: 'refer', accent: '--blue-500' },
  { id: 'c4', tier: 'Standard', org: 'Northgate Youth Soccer', orgInitials: 'NY',
    contact: 'Priya Anand', contactInitials: 'PA',
    health: 'Adopting', arr: '$22k', arrDelta: 'new', renewal: 'Jan 2027', renewalDays: 245,
    surfaces: true, utilities: true,
    products: [
      {name: 'Fall Roster 2026', kind: 'Event', status: 'Setup'},
    ],
    usingFromUs: ['Surfaces · Storefront', 'Utility · Roster Import', 'Utility · Email Studio'],
    owners: [{name: 'Mark', initials: 'MR', accent: '--blue-500'}, {name: 'Jules', initials: 'JL', accent: '--green-500'}],
    usageHistory: [12, 22, 31, 38, 44, 48, 52, 53, 53, 54],
    usageLabel: '54%',
    verdict: 'Send the rostering quick-start — they are stuck on import and the model sees the same drop-off pattern from 4 prior accounts.',
    confidence: 'High', tactic: 'Ship a Loom + the CSV template',
    move: 'Unblock', moveTone: 'positive', accent: '--violet-500' },
  { id: 'c5', tier: 'Strategic', org: 'Cascadia Sports Co.', orgInitials: 'CS',
    contact: 'Dana Whitfield', contactInitials: 'DW',
    health: 'Stable', arr: '$72k', arrDelta: '+4%', renewal: 'Nov 2026', renewalDays: 184,
    surfaces: true, utilities: true,
    products: [
      {name: 'Pro Coaching Cohort', kind: 'Cohort', status: 'Live'},
      {name: 'Strength Library', kind: 'Digital good', status: 'Live'},
      {name: 'Cascadia Cup', kind: 'Event', status: 'Sold out'},
      {name: 'Branded Apparel', kind: 'Bundle', status: 'Live'},
    ],
    usingFromUs: ['Surfaces · Storefront', 'Surfaces · Bookings', 'Surfaces · Events', 'Utility · Email Studio', 'Utility · Newsletter'],
    owners: [{name: 'Sasha', initials: 'SK', accent: '--violet-500'}],
    usageHistory: [78, 80, 81, 82, 80, 81, 82, 81, 81, 81],
    usageLabel: '81%',
    verdict: 'Run a QBR in the next 14d — last touch was 38d ago and the QBR cadence prevents the late-cycle churn pattern.',
    confidence: 'Medium', tactic: 'Lead with their wins, not the renewal',
    move: 'Check-in', moveTone: 'positive', accent: '--green-500' },
];

// Health → graphic indicator: dot color only, no label text in the compact row
const HEALTH_CLASS = { 'Healthy': 'health-good', 'Stable': 'health-good', 'Adopting': 'health-warm', 'At risk': 'health-bad' };
const HEALTH_DOT = { 'Healthy': 'good', 'Stable': 'good', 'Adopting': 'warm', 'Atrisk': 'bad', 'At risk': 'bad' };

// Tiny inline sparkline for usage history
function Sparkline({ data, accent = 'var(--accent)', w = 96, h = 28 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const stepX = w / (data.length - 1);
  const pts = data.map((v, i) => `${(i*stepX).toFixed(1)},${(h - 3 - ((v - min)/range)*(h - 6)).toFixed(1)}`).join(' ');
  const last = data[data.length-1];
  const lastY = h - 3 - ((last - min)/range)*(h - 6);
  const lastX = (data.length-1) * stepX;
  return (
    <svg className="cu-spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
      <circle cx={lastX} cy={lastY} r="2.5" fill={accent}/>
    </svg>
  );
}

function CustomerRow({ c }) {
  const [open, setOpen] = React.useState(false);
  const dotClass = HEALTH_DOT[c.health] || 'good';
  const trend = c.usageHistory[c.usageHistory.length-1] - c.usageHistory[0];
  const trendUp = trend > 2;
  const trendDown = trend < -2;
  return (
    <div className={`pl-row cu-row ${open ? 'is-open' : ''}`} style={{ '--accent': `var(${c.accent})` }}>
      <div className="pl-row-rail"/>

      {/* COMPACT — single tight line, click to expand */}
      <button className="cu-compact" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        {/* logo / brand mark */}
        <span className="cu-logo" style={{'--logo-accent': `var(${c.accent})`}}>{c.orgInitials}</span>

        {/* health dot + tier as a thin stripe pattern */}
        <span className="cu-marks" aria-hidden>
          <span className={`cu-health-dot ${dotClass}`}/>
          <span className={`cu-tier-mark ${c.tier === 'Strategic' ? 'strategic' : 'standard'}`}/>
        </span>

        {/* linked names — avatars + names, both clickable */}
        <span className="cu-names cu-names-v2">
          <a className="cu-name-link cu-name-org" href="#" onClick={(e) => e.stopPropagation()} title={`Open ${c.org}`}>
            <PLAvatar name={c.org} kind="org" size={20}/>
            <span className="cu-name-text">{c.org}</span>
          </a>
          <a className="cu-name-link cu-name-contact" href="#" onClick={(e) => e.stopPropagation()} title={`Open ${c.contact}`}>
            <PLAvatar name={c.contact} kind="person" size={18}/>
            <span className="cu-name-text">{c.contact}</span>
          </a>
        </span>

        {/* verdict — focal */}
        <span className="cu-verdict">{c.verdict}</span>

        {/* ARR + sparkline */}
        <span className="cu-stat">
          <span className="cu-arr-num">{c.arr}</span>
          <span className={`cu-arr-delta ${c.arrDelta.startsWith('+') ? 'up' : c.arrDelta.startsWith('−') ? 'down' : 'flat'}`}>{c.arrDelta}</span>
        </span>

        {/* chevron */}
        <span className={`cu-chev ${open ? 'rot' : ''}`} aria-hidden>
          <PIcon name="chevron-down" size={14} stroke={2}/>
        </span>
      </button>

      {/* ACCORDION */}
      {open && (
        <div className="cu-expand">
          {/* PLAY — recommended action, top of expansion */}
          <div className="cu-play">
            <div className="cu-play-mark" aria-hidden/>
            <div className="cu-play-body">
              <div className="cu-play-head">
                <span className="cu-play-action">{c.move}</span>
                <span className="cu-conf-bars" aria-label={`Confidence ${c.confidence}`}>
                  <span className={`bar ${c.confidence !== 'Low' ? 'on' : ''}`}/>
                  <span className={`bar ${c.confidence === 'High' || c.confidence === 'Medium' ? 'on' : ''}`}/>
                  <span className={`bar ${c.confidence === 'High' ? 'on' : ''}`}/>
                </span>
              </div>
              <div className="cu-play-tactic">{c.tactic}</div>
            </div>
            <div className="cu-play-actions">
              <button className="cu-act-primary"><PIcon name="pen-line" size={12} stroke={2}/>Draft outreach</button>
              <button className="cu-act-ghost">Open record</button>
            </div>
          </div>

          {/* GRID — 3 cols of structured intel */}
          <div className="cu-grid">
            {/* COL 1: Customer of (graphic), team */}
            <div className="cu-col">
              <div className="cu-col-mark">
                <div className="cu-cof">
                  <div className={`cu-cof-tile ${c.surfaces ? 'on' : ''}`}>
                    <svg viewBox="0 0 32 24" aria-hidden>
                      <rect x="2" y="3" width="28" height="14" rx="2" fill="none" strokeWidth="1.5"/>
                      <rect x="2" y="3" width="28" height="3" rx="1" fill="currentColor"/>
                      <line x1="6" y1="20" x2="26" y2="20" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className={`cu-cof-tile ${c.utilities ? 'on' : ''}`}>
                    <svg viewBox="0 0 28 28" aria-hidden>
                      <circle cx="14" cy="14" r="6" fill="none" strokeWidth="1.5"/>
                      <line x1="14" y1="2" x2="14" y2="6" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="14" y1="22" x2="14" y2="26" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="2" y1="14" x2="6" y2="14" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="22" y1="14" x2="26" y2="14" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="cu-col-foot">
                <div className="cu-team">
                  <span className="cu-team-logo" style={{'--logo-accent': `var(${c.accent})`}}>{c.orgInitials}</span>
                  <span className="cu-team-contact">{c.contactInitials}</span>
                  <span className="cu-team-sep" aria-hidden/>
                  {c.owners.map(o => (
                    <span key={o.name} className="cu-team-owner" style={{'--owner-accent': `var(${o.accent})`}} title={o.name}>{o.initials}</span>
                  ))}
                  <button className="cu-team-add" title="Assign teammate">+</button>
                </div>
              </div>
            </div>

            {/* COL 2: Products on platform (their catalog) */}
            <div className="cu-col cu-col-wide">
              <div className="cu-col-mark">
                <div className="cu-prods">
                  {c.products.map(p => (
                    <div key={p.name} className="cu-prod">
                      <div className="cu-prod-thumb" style={{'--prod-accent': `var(${c.accent})`}}>
                        <span className="cu-prod-mark" data-kind={p.kind.toLowerCase().replace(/\s/g,'')}/>
                      </div>
                      <div className="cu-prod-meta">
                        <div className="cu-prod-name">{p.name}</div>
                        <div className="cu-prod-sub">
                          <span className="cu-prod-kind">{p.kind}</span>
                          <span className="cu-prod-dot">·</span>
                          <span className={`cu-prod-status ${p.status === 'Live' || p.status === 'Selling' || p.status === 'Sold out' ? 'live' : 'pending'}`}>{p.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="cu-prod-more">View all →</button>
                </div>
              </div>
            </div>

            {/* COL 3: Vitals (sparkline + renewal mark) */}
            <div className="cu-col cu-col-vitals">
              <div className="cu-col-mark">
                <div className="cu-vitals">
                  <div className="cu-vital-spark">
                    <Sparkline data={c.usageHistory} accent={trendDown ? '#dc2626' : trendUp ? '#16a34a' : 'var(--accent)'} w={148} h={36}/>
                    <div className="cu-vital-now">
                      <span className="cu-vital-num">{c.usageLabel}</span>
                      <span className={`cu-vital-trend ${trendDown ? 'down' : trendUp ? 'up' : 'flat'}`} aria-hidden>
                        {trendDown ? '↘' : trendUp ? '↗' : '→'}
                      </span>
                    </div>
                  </div>
                  <div className="cu-vital-renew" aria-label={`Renews in ${c.renewalDays} days`}>
                    <div className="cu-renew-bar">
                      <div className="cu-renew-fill" style={{width: `${Math.max(0, Math.min(100, 100 - (c.renewalDays/365)*100))}%`}}/>
                      <div className="cu-renew-marker" style={{left: `${Math.max(0, Math.min(100, 100 - (c.renewalDays/365)*100))}%`}}/>
                    </div>
                    <div className="cu-renew-meta">
                      <span className="cu-renew-days">{c.renewalDays}d</span>
                      <span className="cu-renew-date">{c.renewal}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cu-col-foot">
                <div className="cu-using">
                  {c.usingFromUs.slice(0,4).map(u => <span key={u} className="cu-using-chip">{u}</span>)}
                  {c.usingFromUs.length > 4 && <span className="cu-using-chip more">+{c.usingFromUs.length-4}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomersList() {
  const tiers = ['All', 'Strategic', 'Standard'];
  const [tier, setTier] = React.useState('All');
  const visible = tier === 'All' ? CUSTOMERS : CUSTOMERS.filter(c => c.tier === tier);
  return (
    <MiMShell
      active="pipelines" subActive="customers"
      trail={[
        { label: 'MIM', href: '#mim' },
        { label: 'Pipelines', href: '#mim/pipelines' },
        { label: 'Customers' },
      ]}
      h1="Customers"
      info="Active paying customers. Recommended moves are retention & expansion — not pipeline advance. Each row is led by the model's recommended next move; click to expand for products, vitals, team, and renewal status."
      headerActions={<>
        <button className="pl-btn ghost"><PIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><PIcon name="arrow-up-down" size={14}/>Sort: Renewal proximity</button>
      </>}
    >
      <div className="pl-chips">
        {tiers.map(t => (
          <button key={t} className={`pl-chip ${tier === t ? 'on' : ''}`} onClick={() => setTier(t)}>{t}</button>
        ))}
      </div>
      <div className="pl-list">
        {visible.map(c => <CustomerRow key={c.id} c={c}/>)}
      </div>
    </MiMShell>
  );
}

// ============================================================
// Detail / side-panel / utilities stub — kept from prior pass
// (no chrome of their own; rendered as standalone artboards)
// ============================================================
function RelationshipDetail() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <MiMShell
      active="pipelines" subActive="relationships"
      eyebrow="MiM · Pipelines · Relationships"
      h1="Marcus Chen at Pacific Youth Soccer League"
      h1sub="Sales · Proposal Sent · 4d in stage. Detail view shows recommended move, narrative, deal intel, activity timeline."
      headerActions={<>
        <button className="pl-btn ghost"><PIcon name="x" size={14}/>Close</button>
      </>}
    >
      <div className="rd-doc-inline">
        <section className="rd-sec rd-move-card">
          <div className="rd-move-eyebrow">
            <PIcon name="sparkles" size={12} stroke={2}/>
            Recommended next move · <span className="rd-conf hi">High confidence</span>
            <span className="rd-meta-sep">·</span><span className="rd-refresh">refreshed 18m ago</span>
          </div>
          <h2 className="rd-move-action">Send the revised pricing deck.</h2>
          <p className="rd-move-because">They specifically asked for it during your last call, and the fundraise math has now settled — directly addresses their pricing objection. Decision window narrows after their May board meeting (12d).</p>
          <div className="rd-move-tactic">
            <PIcon name="target" size={12} stroke={2}/>
            <strong>Tactic:</strong> Frame the pricing as a TeamSnap-compatible add-on. Their team uses TeamSnap as system of record — highest-conversion path is showing the integration first, not the pricing first.
          </div>
          <div className="rd-move-cta-row">
            <button className="rd-move-primary"><PIcon name="pen-line" size={14} stroke={2}/>Compose this</button>
            <button className="rd-move-ghost"><PIcon name="calendar-plus" size={14}/>Schedule follow-up</button>
            <button className="rd-move-ghost"><PIcon name="check-check" size={14}/>Mark done</button>
            <span className="rd-move-spacer"/>
            <button className="rd-move-ghost"><PIcon name="thumbs-down" size={13}/>Not now</button>
          </div>
        </section>

        <section className="rd-sec">
          <div className="rd-sec-eyebrow">Stage progression</div>
          <div className="rd-stages">
            {['New','Contacted','Qualified','Discovery','Solution','Proposal','Negotiation','Close'].map((s,i)=>(
              <div key={s} className={`rd-stage-pip ${i<5?'done':i===5?'current':''}`}>
                <span className="dot"/><span className="lbl">{s}</span>
              </div>
            ))}
          </div>
          <div className="rd-stage-meta">
            <strong>4 days at Proposal Sent</strong> — typical baseline for this size is 6d.
            <span className="rd-stage-good">On pace</span>
          </div>
        </section>

        <section className="rd-sec">
          <div className="rd-sec-eyebrow">Relationship narrative <span className="rd-sec-meta">based on 23 interactions</span></div>
          <div className="rd-narrative">
            <p><strong>Origin.</strong> Marcus reached out 2026-02-14 after seeing the leagues launch on SportsTech Weekly. Pattern of fast replies on weekdays, slow on weekends.</p>
            <p><strong>Inflection points.</strong> Discovery call 03-08 surfaced the TeamSnap dependency. Pricing objection 04-02 paused momentum 11 days. Fundraise close 04-21 unblocked the math discussion.</p>
            <p><strong>Commitments outstanding.</strong> You owe: revised pricing deck, TeamSnap integration scope. He owes: confirmation of board buy-in by mid-May.</p>
          </div>
        </section>

        <section className="rd-sec">
          <div className="rd-sec-eyebrow">Sales intelligence</div>
          <div className="rd-deal-grid">
            <div className="rd-deal-cell"><span className="lbl">Deal value</span><span className="val big">$25,000<span className="rd-conf-mini">medium</span></span><span className="sub">Based on stated requirements + 2 comparable closes</span></div>
            <div className="rd-deal-cell"><span className="lbl">Expected close</span><span className="val big">May 28</span><span className="sub">Founder-set · engine agrees</span></div>
            <div className="rd-deal-cell"><span className="lbl">Buying authority</span><span className="val">Yes + board</span><span className="sub">Email of 04-12: "I'll need the board on board"</span></div>
          </div>
        </section>
      </div>
    </MiMShell>
  );
}

function RelationshipSidePanel() { return <RelationshipDetail/>; }

// ============================================================
// OPPORTUNITIES — distinct from Relationships
// ------------------------------------------------------------
// Definition: an Opportunity is a SPECIFIC DEAL in flight (one
// product/transaction). One Relationship may have many
// Opportunities over time. Closed-won updates a Customer record;
// closed-lost archives. Parent Relationship persists either way.
//
// Boundary:
//   Relationships row → led by recommended move on the relationship
//   Opportunities row → led by the deal (value, stage, probability)
//
// The page exposes three FOCAL INTENTS via a segmented control:
//   Forecast — sort by close date, totals at top
//   Move     — sort by recommended move urgency
//   Triage   — sort by slip risk (slow stage age, low confidence)
// ============================================================

const SALES_STAGES = ['Qualified', 'Discovery', 'Solution', 'Proposal', 'Negotiation', 'Close'];

const STAGE_PROBABILITY = {
  'Qualified': 0.10, 'Discovery': 0.25, 'Solution': 0.40,
  'Proposal': 0.55, 'Negotiation': 0.75, 'Close': 0.90
};

// risk: low / med / high — slip likelihood
// momentum: hot / warm / cold — last-7d activity
const OPPORTUNITIES = [
  { id: 'o1',
    product: 'Spring Clinic Package', productKind: 'Service',
    org: 'Pacific Youth Soccer League', contact: 'Marcus Chen',
    contactTitle: 'Director of Operations',
    stageIdx: 3, stage: 'Proposal', stageAge: 4, stageBaseline: 6,
    value: 25000, probability: 0.65, weighted: 16250,
    expectedClose: 'May 28', closeDays: 17,
    source: 'Inbound · SportsTech Weekly',
    owner: 'Alex (you)', ownerInitials: 'AK',
    competitor: 'TeamSnap Pro',
    momentum: 'hot', risk: 'low',
    move: 'Send revised pricing deck — they asked for it on the call.',
    moveTactic: 'Frame as TeamSnap-compatible add-on (their stack)',
    confidence: 'High',
    accent: '--blue-500' },
  { id: 'o2',
    product: 'Fall League Platform', productKind: 'Subscription',
    org: 'Riverside FC Academy', contact: 'Alex Kowalski',
    contactTitle: 'Director of Coaching',
    stageIdx: 0, stage: 'Qualified', stageAge: 17, stageBaseline: 4,
    value: 12000, probability: 0.10, weighted: 1200,
    expectedClose: 'Jul 15', closeDays: 65,
    source: 'Outbound · LinkedIn',
    owner: 'Alex (you)', ownerInitials: 'AK',
    competitor: '—',
    momentum: 'cold', risk: 'high',
    move: 'Re-engage with one concrete scoping question — silence reads as priority shift, not loss.',
    moveTactic: 'Avoid status-check tone',
    confidence: 'Medium',
    accent: '--blue-500' },
  { id: 'o3',
    product: 'Summer Camp Operations', productKind: 'Service',
    org: 'Pacific Youth Soccer League', contact: 'Marcus Chen',
    contactTitle: 'Director of Operations',
    stageIdx: 1, stage: 'Discovery', stageAge: 6, stageBaseline: 8,
    value: 18000, probability: 0.30, weighted: 5400,
    expectedClose: 'Jun 30', closeDays: 50,
    source: 'Expansion · existing relationship',
    owner: 'Sam', ownerInitials: 'SM',
    competitor: '—',
    momentum: 'warm', risk: 'low',
    move: 'Schedule scope call — they have 3 sites, will need a per-site model conversation.',
    moveTactic: 'Bring the multi-site pricing sheet',
    confidence: 'Medium',
    accent: '--blue-500' },
  { id: 'o4',
    product: 'Tournament Suite — Annual', productKind: 'Subscription',
    org: 'Mountain View Soccer Club', contact: 'Diane Park',
    contactTitle: 'Operations Director',
    stageIdx: 4, stage: 'Negotiation', stageAge: 9, stageBaseline: 7,
    value: 48000, probability: 0.75, weighted: 36000,
    expectedClose: 'May 15', closeDays: 4,
    source: 'Referral · CoachPro Network',
    owner: 'Alex (you)', ownerInitials: 'AK',
    competitor: 'GameOn',
    momentum: 'hot', risk: 'med',
    move: 'Confirm net-30 terms by Friday — procurement needs sign-off before May 15.',
    moveTactic: 'Direct ask, single-thread to procurement',
    confidence: 'High',
    accent: '--green-500' },
  { id: 'o5',
    product: 'Coach Marketplace Listing', productKind: 'Marketplace',
    org: 'CoachPro Network', contact: 'Jordan Park',
    contactTitle: 'Founder',
    stageIdx: 2, stage: 'Solution', stageAge: 11, stageBaseline: 10,
    value: 8500, probability: 0.40, weighted: 3400,
    expectedClose: 'Jun 10', closeDays: 30,
    source: 'Partner channel',
    owner: 'Sam', ownerInitials: 'SM',
    competitor: '—',
    momentum: 'warm', risk: 'med',
    move: 'Share Q2 referral report — 14 conversions, 22% rate. Performance-first cadence.',
    moveTactic: 'Numbers-first',
    confidence: 'High',
    accent: '--amber-500' },
  { id: 'o6',
    product: 'Multi-Site License (3 clubs)', productKind: 'Subscription',
    org: 'Northstar Sports Co.', contact: 'Dana Whitfield',
    contactTitle: 'VP Partnerships',
    stageIdx: 1, stage: 'Discovery', stageAge: 23, stageBaseline: 8,
    value: 95000, probability: 0.20, weighted: 19000,
    expectedClose: 'Aug 30', closeDays: 111,
    source: 'Outbound · partner intro',
    owner: 'Alex (you)', ownerInitials: 'AK',
    competitor: 'TeamSnap Pro · GameOn',
    momentum: 'cold', risk: 'high',
    move: 'Reframe pilot as 2-club scope — Q2 reorg weakened mutual value hypothesis.',
    moveTactic: 'Lead with what changed for them',
    confidence: 'Medium',
    accent: '--violet-500' },
  { id: 'o7',
    product: 'Spring Clinic — Renewal', productKind: 'Subscription',
    org: 'Eastside United Soccer', contact: 'Theo Vasquez',
    contactTitle: 'GM',
    stageIdx: 5, stage: 'Close', stageAge: 2, stageBaseline: 3,
    value: 22000, probability: 0.90, weighted: 19800,
    expectedClose: 'May 12', closeDays: 1,
    source: 'Renewal',
    owner: 'Alex (you)', ownerInitials: 'AK',
    competitor: '—',
    momentum: 'hot', risk: 'low',
    move: 'Send signed counter — verbal yes Tuesday, paperwork is the only blocker.',
    moveTactic: 'Just send it',
    confidence: 'High',
    accent: '--green-500' },
  { id: 'o8',
    product: 'Ref Scheduling Add-on', productKind: 'Add-on',
    org: 'Lakeside Youth Athletics', contact: 'Priya Shah',
    contactTitle: 'Operations Lead',
    stageIdx: 2, stage: 'Solution', stageAge: 5, stageBaseline: 10,
    value: 4200, probability: 0.45, weighted: 1890,
    expectedClose: 'Jun 02', closeDays: 22,
    source: 'Inbound · website',
    owner: 'Sam', ownerInitials: 'SM',
    competitor: '—',
    momentum: 'warm', risk: 'low',
    move: 'Demo the conflict-detection flow — that was their stated pain on the discovery call.',
    moveTactic: 'Lead with the demo, not the deck',
    confidence: 'Medium',
    accent: '--blue-500' },
];

// ---------- formatting helpers ----------
const fmtMoney = n => n >= 1000 ? `$${(n/1000).toFixed(n >= 10000 ? 0 : 1)}k` : `$${n}`;
const fmtMoneyFull = n => `$${n.toLocaleString()}`;

// ---------- Forecast strip (totals across visible rows) ----------
function OPForecastStrip({ rows }) {
  const total = rows.reduce((s, r) => s + r.value, 0);
  const weighted = rows.reduce((s, r) => s + r.weighted, 0);
  const thisQuarter = rows.filter(r => r.closeDays <= 60).reduce((s, r) => s + r.weighted, 0);
  const slipping = rows.filter(r => r.risk === 'high').length;
  return (
    <div className="op-forecast">
      <div className="op-forecast-cell">
        <div className="op-fc-lab">Pipeline</div>
        <div className="op-fc-val">{fmtMoneyFull(total)}</div>
        <div className="op-fc-sub">{rows.length} open deals</div>
      </div>
      <div className="op-forecast-cell">
        <div className="op-fc-lab">Weighted</div>
        <div className="op-fc-val">{fmtMoneyFull(Math.round(weighted))}</div>
        <div className="op-fc-sub">probability-adjusted</div>
      </div>
      <div className="op-forecast-cell">
        <div className="op-fc-lab">This quarter</div>
        <div className="op-fc-val">{fmtMoneyFull(Math.round(thisQuarter))}</div>
        <div className="op-fc-sub">closing in &lt; 60d</div>
      </div>
      <div className="op-forecast-cell op-fc-warn">
        <div className="op-fc-lab">At risk</div>
        <div className="op-fc-val">{slipping}</div>
        <div className="op-fc-sub">stage age &gt; baseline</div>
      </div>
    </div>
  );
}

// ---------- Stage track for sales pipeline (with $ at current) ----------
function OPStageTrack({ stageIdx, stage, stageAge, stageBaseline, compact }) {
  const overdue = stageAge > stageBaseline;
  return (
    <div className={`op-stage-track ${compact ? 'compact' : ''}`}>
      <div className="op-stage-pips" aria-hidden>
        {SALES_STAGES.map((_, i) => (
          <span key={i} className={i < stageIdx ? 'op-pip done' : i === stageIdx ? 'op-pip current' : 'op-pip'}/>
        ))}
      </div>
      <div className="op-stage-meta">
        <span className="op-stage-name">{stage}</span>
        <span className={`op-stage-age ${overdue ? 'overdue' : 'ok'}`}>
          {stageAge}d in stage{!compact && <span className="op-stage-base"> / baseline {stageBaseline}d</span>}
        </span>
      </div>
    </div>
  );
}

// ---------- Probability ring (small SVG) ----------
function OPProbabilityRing({ probability, size = 44 }) {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const dash = c * probability;
  return (
    <div className="op-prob" style={{width: size, height: size}}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} className="op-prob-track"/>
        <circle cx={size/2} cy={size/2} r={r} className="op-prob-fill"
          strokeDasharray={`${dash} ${c}`} strokeDashoffset="0"
          transform={`rotate(-90 ${size/2} ${size/2})`}/>
      </svg>
      <span className="op-prob-num">{Math.round(probability * 100)}<span className="op-prob-pct">%</span></span>
    </div>
  );
}

// ============================================================
// V1 — Deal-card row (default)
// Hierarchy: $ value (left, big) → product · who → recommended
// move (focal middle) → stage track + close date → actions
// ============================================================
function OpportunityRowV1({ o }) {
  return (
    <div className="pl-row op-row op-row-v1" style={{ '--accent': `var(${o.accent})` }}>
      <div className="pl-row-rail"/>

      {/* COL 1 — Value block */}
      <div className="op-value-block">
        <div className="op-value-num">{fmtMoney(o.value)}</div>
        <div className="op-weighted">
          <OPProbabilityRing probability={o.probability} size={36}/>
          <div className="op-weighted-meta">
            <span className="op-weighted-num">{fmtMoney(Math.round(o.weighted))}</span>
            <span className="op-weighted-lab">weighted</span>
          </div>
        </div>
        <div className={`op-momentum mom-${o.momentum}`}>
          <span className="op-mom-dot"/>{o.momentum === 'hot' ? 'Hot' : o.momentum === 'warm' ? 'Warm' : 'Cold'}
          <span className="op-mom-sub">last 7d</span>
        </div>
      </div>

      {/* COL 2 — Product + parties */}
      <div className="op-identity">
        <div className="op-product-row">
          <span className="op-product-kind">{o.productKind}</span>
          <span className="op-product-name">{o.product}</span>
        </div>
        <a className="op-who-row" href="#" title={`Open ${o.org}`}>
          <PLAvatar name={o.org} kind="org" size={22}/>
          <span className="op-who-name">{o.org}</span>
        </a>
        <a className="op-who-row op-who-contact" href="#" title={`Open ${o.contact}`}>
          <PLAvatar name={o.contact} kind="person" size={20}/>
          <span className="op-who-name">{o.contact}</span>
          <span className="op-who-sub">· {o.contactTitle}</span>
        </a>
        <div className="op-attribs">
          <span className="op-attrib">
            <span className="op-attrib-lab">Source</span>
            <span className="op-attrib-val">{o.source}</span>
          </span>
          <span className="op-attrib">
            <span className="op-attrib-lab">Owner</span>
            <span className="op-attrib-val op-attrib-owner">
              <span className="op-owner-pip">{o.ownerInitials}</span>{o.owner}
            </span>
          </span>
          {o.competitor !== '—' && (
            <span className="op-attrib">
              <span className="op-attrib-lab">Competitor</span>
              <span className="op-attrib-val op-attrib-comp">{o.competitor}</span>
            </span>
          )}
        </div>
      </div>

      {/* COL 3 — Recommended move + stage + actions */}
      <div className="op-move-col">
        <div className="op-move-eyebrow">
          <PIcon name="sparkles" size={11} stroke={2}/>
          Recommended next move · <span className={`op-conf conf-${o.confidence.toLowerCase()}`}>{o.confidence}</span>
        </div>
        <div className="op-move-text pl-clamp-2" title={o.move}>{o.move}</div>
        <div className="op-move-tactic">
          <PIcon name="target" size={11} stroke={1.8}/>
          <span>{o.moveTactic}</span>
        </div>
        <div className="op-stage-row">
          <OPStageTrack stageIdx={o.stageIdx} stage={o.stage} stageAge={o.stageAge} stageBaseline={o.stageBaseline}/>
          <div className="op-close">
            <PIcon name="calendar" size={11} stroke={1.8}/>
            <span className={`op-close-date ${o.closeDays <= 14 ? 'soon' : ''}`}>{o.expectedClose}</span>
            <span className="op-close-days">{o.closeDays}d</span>
          </div>
        </div>
        <div className="op-actions">
          <button className="op-cta primary"><PIcon name="pen-line" size={12} stroke={2}/>Draft outreach</button>
          <button className="op-cta ghost"><PIcon name="trending-up" size={12} stroke={2}/>Advance stage</button>
          <button className="op-row-expand" aria-label="Expand"><PIcon name="chevron-down" size={14} stroke={2}/></button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Forecast-track row
// Stage track is the spine (full-width, with $ at current pip
// and close date at the end). Identity is secondary on the left,
// move slides under as a quiet rail.
// ============================================================
function OpportunityRowV2({ o }) {
  return (
    <div className="pl-row op-row op-row-v2" style={{ '--accent': `var(${o.accent})` }}>
      <div className="pl-row-rail"/>

      <div className="op-v2-grid">
        {/* TOP — identity strip */}
        <div className="op-v2-identity">
          <a className="op-v2-org" href="#" title={`Open ${o.org}`}>
            <PLAvatar name={o.org} kind="org" size={22}/>
            <span className="op-v2-org-name">{o.org}</span>
          </a>
          <span className="op-v2-sep" aria-hidden>·</span>
          <span className="op-v2-product">{o.product}</span>
          <span className="op-v2-product-kind">{o.productKind}</span>
          <span className="op-v2-spacer"/>
          <span className={`op-momentum mom-${o.momentum} compact`}>
            <span className="op-mom-dot"/>{o.momentum}
          </span>
          <span className="op-v2-owner" title={o.owner}>
            <span className="op-owner-pip">{o.ownerInitials}</span>
          </span>
        </div>

        {/* MIDDLE — full-width stage spine */}
        <div className="op-v2-spine">
          <div className="op-v2-spine-line">
            {SALES_STAGES.map((s, i) => (
              <div key={s} className={`op-v2-stop ${i < o.stageIdx ? 'done' : i === o.stageIdx ? 'current' : ''}`}>
                <span className="op-v2-stop-dot"/>
                <span className="op-v2-stop-lab">{s}</span>
                {i === o.stageIdx && (
                  <span className="op-v2-stop-flag">
                    <span className="op-v2-stop-val">{fmtMoney(o.value)}</span>
                    <span className="op-v2-stop-prob">{Math.round(o.probability * 100)}%</span>
                  </span>
                )}
              </div>
            ))}
            <div className="op-v2-close-stop">
              <span className="op-v2-close-lab">Close</span>
              <span className={`op-v2-close-date ${o.closeDays <= 14 ? 'soon' : ''}`}>{o.expectedClose}</span>
              <span className="op-v2-close-days">{o.closeDays}d</span>
            </div>
          </div>
        </div>

        {/* BOTTOM — recommended move rail */}
        <div className="op-v2-move">
          <div className="op-v2-move-eyebrow">
            <PIcon name="sparkles" size={11} stroke={2}/>
            <span>Next move · <span className={`op-conf conf-${o.confidence.toLowerCase()}`}>{o.confidence}</span></span>
            <span className={`op-v2-stage-age ${o.stageAge > o.stageBaseline ? 'overdue' : 'ok'}`}>
              {o.stageAge}d in {o.stage}{o.stageAge > o.stageBaseline ? ` · ${o.stageAge - o.stageBaseline}d over baseline` : ''}
            </span>
          </div>
          <div className="op-v2-move-text">{o.move}</div>
          <div className="op-v2-actions">
            <button className="op-cta primary"><PIcon name="pen-line" size={12} stroke={2}/>Draft outreach</button>
            <button className="op-cta ghost"><PIcon name="trending-up" size={12} stroke={2}/>Advance</button>
            <button className="op-cta ghost"><PIcon name="external-link" size={12} stroke={2}/>Open relationship</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// OpportunitiesList — host shell. `variant` selects v1 or v2.
// Three intents: forecast / move / triage — each re-sorts.
// ============================================================
function OpportunitiesList({ variant = 'v1' }) {
  const [intent, setIntent] = React.useState('forecast');
  const sorted = React.useMemo(() => {
    const arr = [...OPPORTUNITIES];
    if (intent === 'forecast') arr.sort((a, b) => a.closeDays - b.closeDays);
    else if (intent === 'move') {
      const conf = { High: 0, Medium: 1, Low: 2 };
      arr.sort((a, b) => conf[a.confidence] - conf[b.confidence] || a.closeDays - b.closeDays);
    } else if (intent === 'triage') {
      const riskRank = { high: 0, med: 1, low: 2 };
      arr.sort((a, b) => riskRank[a.risk] - riskRank[b.risk] || (b.stageAge - b.stageBaseline) - (a.stageAge - a.stageBaseline));
    }
    return arr;
  }, [intent]);

  const Row = variant === 'v2' ? OpportunityRowV2 : OpportunityRowV1;

  return (
    <MiMShell
      active="pipelines" subActive="opportunities"
      trail={[
        { label: 'MIM', href: '#mim' },
        { label: 'Pipelines', href: '#mim/pipelines' },
        { label: 'Opportunities' },
      ]}
      h1="Opportunities"
      info="Specific deals in flight. One row per product/transaction — a single Relationship can have many Opportunities over time. Closed-won updates a Customer; closed-lost archives. The parent Relationship persists either way."
      headerActions={<>
        <button className="pl-btn ghost"><PIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><PIcon name="plus" size={14}/>New deal</button>
      </>}
    >
      <OPForecastStrip rows={OPPORTUNITIES}/>

      <div className="op-intent-tabs" role="tablist" aria-label="Focal intent">
        {[
          { k: 'forecast', l: 'Forecast', s: 'sort by close date' },
          { k: 'move', l: 'Move', s: 'sort by recommendation urgency' },
          { k: 'triage', l: 'Triage', s: 'sort by slip risk' },
        ].map(t => (
          <button key={t.k} className={`op-intent ${intent === t.k ? 'on' : ''}`}
            onClick={() => setIntent(t.k)} role="tab" aria-selected={intent === t.k}>
            <span className="op-intent-lab">{t.l}</span>
            <span className="op-intent-sub">{t.s}</span>
          </button>
        ))}
      </div>

      <div className="pl-list op-list">
        {sorted.map(o => <Row key={o.id} o={o}/>)}
      </div>
    </MiMShell>
  );
}

function UtilitiesStub() {
  return (
    <MiMShell
      active="utilities" subActive="rosters"
      eyebrow="MiM · Utilities"
      h1="Rosters & Schedules"
      h1sub="Native operational application. Drives the league once members are signed up. (Stub — full design pending Pipelines validation.)"
      headerActions={null}
    >
      <div className="ut-card-inline">
        <div className="ut-eyebrow"><PIcon name="package" size={11} stroke={2}/>Utilities · framing</div>
        <h2>Operational tools the org runs to deliver service to customers.</h2>
        <p>Distinct from acquisition (Channels) or pipeline tracking (Pipelines). Native applications that support the commercial loop — the running of the league once people are signed up.</p>
        <div className="ut-buckets">
          <div className="ut-bucket"><PIcon name="calendar" size={18}/><strong>Schedule</strong><span>fixtures, calendars, venue assignments</span></div>
          <div className="ut-bucket"><PIcon name="users" size={18}/><strong>Rosters</strong><span>teams, players, coaches</span></div>
          <div className="ut-bucket"><PIcon name="trophy" size={18}/><strong>Standings</strong><span>tables, stats, results</span></div>
        </div>
      </div>
    </MiMShell>
  );
}

window.PipelinesList = PipelinesList;
window.CustomersList = CustomersList;
window.OpportunitiesList = OpportunitiesList;
window.RelationshipDetail = RelationshipDetail;
window.RelationshipSidePanel = RelationshipSidePanel;
window.UtilitiesStub = UtilitiesStub;
window.MiMShell = MiMShell;
window.MiMRail = MiMRail;
