// IM · Workstream and Engine Room main panes.
// Mount inside the same FeedBackdrop shell (header + MinimalRail + bd-main).
// Reuses the MinimalRail pattern: parent active → sub-items expand under it.

const { useState: wsUseState } = React;

function WSIcon({ name, size = 14, stroke = 1.7, style }) {
  return <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke, ...style }}/>;
}

// ============================================================
// Shell — IM mode header + rail + main canvas
// ============================================================
function IMShell({ active, subActive, eyebrow, h1, h1sub, headerActions, children }) {
  return (
    <div className="feed-backdrop">
      <div className="bd-header">
        <div style={{display:'flex', alignItems:'center', gap: 14, flexShrink: 0}}>
          <div className="bd-lockup">
            <img src="assets/in-motion-mark.png" alt="In Motion"/>
            <span className="word">INMOTION</span>
          </div>
          <span className="bd-greet">Hola 👋 Mark — your IM office</span>
        </div>
        <div className="bd-kpi">
          {[
            { l: 'Open', v: '14', c: 'Open items today' },
            { l: 'Drafts', v: '6', c: 'Awaiting your edit' },
            { l: 'Approvals', v: '3', c: 'Engine asks' },
            { l: 'Sources', v: '87', c: 'Indexed' },
            { l: 'Briefs', v: '3', c: 'In flight' },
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
        <MinimalRail active={active} subActive={subActive}/>
        <main className="bd-main no-tabs mim-main">
          <div className="mim-page-head">
            <div>
              <div className="pl-eyebrow">{eyebrow}</div>
              <h1 className="pl-h1">{h1}</h1>
              <p className="pl-h1-sub">{h1sub}</p>
            </div>
            <div className="pl-header-actions">{headerActions}</div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

// ============================================================
// Workstream — unified timeline of authored artifacts
// ============================================================
const WS_TYPES = {
  jot:      { lbl: 'Jot',      icon: 'edit-3',     accent: '--amber-500' },
  todo:     { lbl: 'To-Do',    icon: 'check-square', accent: '--green-500' },
  briefing: { lbl: 'Briefing', icon: 'file-text',  accent: '--violet-500' },
  event:    { lbl: 'Event',    icon: 'calendar',   accent: '--blue-500' },
  decision: { lbl: 'Decision', icon: 'gavel',      accent: '--slate-500' },
  source:   { lbl: 'Source',   icon: 'bookmark',   accent: '--blue-500' },
};

const WS_ITEMS = [
  { id: 'w1', type: 'briefing', title: 'Q2 board prep — runway, hiring, concentration',
    body: 'Three open threads. Drafted by engine from finance + ops sources, edited 2x by you. Sections: cash runway scenarios, hiring plan against revenue, customer concentration writeup.',
    when: '14 min ago', tags: ['Strategy', 'Board'], status: 'Draft · 2 edits' },
  { id: 'w2', type: 'todo', title: 'Reply to Marcus at Pacific Youth — pricing deck revisions',
    body: 'Awaiting the revised pricing deck (TeamSnap-compatible framing). Tied to relationship · proposal-sent stage.',
    when: '32 min ago', tags: ['Sales', 'MiM'], status: 'Open · due Fri' },
  { id: 'w3', type: 'jot', title: 'Thoughts on the harness system — needs a clean abstraction',
    body: 'Random thought from this morning — the way classifiers and gophers compose feels ad-hoc. Worth a deeper think-through before we commit to the v2 schema.',
    when: '1 hr ago', tags: ['Engineering', 'Architecture'], status: '—' },
  { id: 'w4', type: 'event', title: 'Board meeting — Tuesday 2pm PT',
    body: 'Attendees: Sarah, Rebecca, full exec team. Agenda lifted from the Q2 briefing draft above. Slides outstanding.',
    when: '2 hrs ago', tags: ['Strategy'], status: 'Confirmed · slides pending' },
  { id: 'w5', type: 'decision', title: 'Hold the $19 tier announcement until after Tribune coverage',
    body: 'Reasoning: launching pricing during a press cycle dilutes both stories. Defer 10d. Sources: PR team note, Tribune embargo email.',
    when: '4 hrs ago', tags: ['Strategy', 'PR'], status: 'Logged' },
  { id: 'w6', type: 'jot', title: 'Wayne — re-engage on the partnership thread',
    body: 'He went quiet after the March call. Reframe as "what changed for us" rather than reviving the old proposal verbatim.',
    when: '5 hrs ago', tags: ['Sales'], status: '—' },
  { id: 'w7', type: 'source', title: 'Pacific Youth Soccer — board deck PDF (uploaded)',
    body: 'Their internal investor deck, shared by Marcus. 24 pages. Indexed. Used as input for the Q2 briefing and the relationship narrative.',
    when: 'Yesterday', tags: ['Sales', 'Source'], status: 'Indexed' },
  { id: 'w8', type: 'todo', title: 'Confirm intro to Sarah for Halftime Ventures by Friday',
    body: 'Rebecca asked. Round close window narrowing. Single-thread the intro — no group cc.',
    when: 'Yesterday', tags: ['Investor', 'MiM'], status: 'Open · due Fri' },
];

function WSRow({ item }) {
  const t = WS_TYPES[item.type];
  return (
    <div className="ws-row" style={{ '--accent': `var(${t.accent})` }}>
      <div className="ws-row-rail"/>
      <div className="ws-row-icon"><WSIcon name={t.icon} size={14} stroke={1.8}/></div>
      <div className="ws-row-body">
        <div className="ws-row-meta">
          <span className="ws-row-type">{t.lbl}</span>
          <span className="ws-row-sep">·</span>
          <span className="ws-row-when">{item.when}</span>
          {item.status !== '—' && <>
            <span className="ws-row-sep">·</span>
            <span className="ws-row-status">{item.status}</span>
          </>}
          <span className="ws-row-spacer"/>
          {item.tags.map(t => <span key={t} className="ws-row-tag">{t}</span>)}
        </div>
        <div className="ws-row-title">{item.title}</div>
        <div className="ws-row-body-text">{item.body}</div>
      </div>
    </div>
  );
}

function WorkstreamMain({ filter = 'all' }) {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  const items = filter === 'all' ? WS_ITEMS : WS_ITEMS.filter(i => i.type === filter);
  const subActive = filter === 'all' ? null : (filter === 'jot' ? 'jots' : filter === 'todo' ? 'todos' : `${filter}s`);
  return (
    <IMShell
      active="workstream" subActive={subActive}
      eyebrow="IM · Workstream"
      h1={filter === 'all' ? 'Everything you\'ve authored' : WS_TYPES[filter].lbl + 's'}
      h1sub={filter === 'all'
        ? 'Unified timeline of your captured artifacts. Filter by type below or pick a sub-tab in the rail. New items land here from the prompt input dock.'
        : `All your ${WS_TYPES[filter].lbl.toLowerCase()}s in one list. Newest first.`}
      headerActions={<>
        <button className="pl-btn ghost"><WSIcon name="filter" size={14}/>Filter</button>
        <button className="pl-btn ghost"><WSIcon name="arrow-up-down" size={14}/>Newest first</button>
      </>}
    >
      <div className="ws-typebar">
        <button className={`ws-typechip ${filter === 'all' ? 'on' : ''}`}>
          <WSIcon name="layers" size={11} stroke={2}/>All
          <span className="ws-typechip-count">{WS_ITEMS.length}</span>
        </button>
        {Object.entries(WS_TYPES).map(([k, t]) => (
          <button key={k} className={`ws-typechip ${filter === k ? 'on' : ''}`} style={{'--chip-accent': `var(${t.accent})`}}>
            <WSIcon name={t.icon} size={11} stroke={2}/>{t.lbl}s
            <span className="ws-typechip-count">{WS_ITEMS.filter(i => i.type === k).length}</span>
          </button>
        ))}
      </div>
      <div className="ws-list">
        {items.map(i => <WSRow key={i.id} item={i}/>)}
      </div>
    </IMShell>
  );
}

// ============================================================
// Engine Room — Memory landing
// ============================================================
const ER_MEMORY = [
  { id: 'm1', cat: 'Person', subject: 'Marcus Chen',
    fact: 'Prefers async over calls; replies fastest on weekday mornings PT. Decision-maker but defers to board on commitments > $20k.',
    confidence: 0.92, sources: 23, lastUpdated: '2d ago', edits: 4 },
  { id: 'm2', cat: 'Org', subject: 'Pacific Youth Soccer League',
    fact: 'Uses TeamSnap as system of record. Any integration must coexist with TeamSnap, not replace it. Board reviews proposals on the 2nd Tuesday of the month.',
    confidence: 0.88, sources: 14, lastUpdated: '5d ago', edits: 2 },
  { id: 'm3', cat: 'Voice', subject: 'Mark — outbound style',
    fact: 'Direct openings, never "I hope this finds you well." One concrete ask per email. Numbers before adjectives. Em-dashes over semicolons.',
    confidence: 0.96, sources: 312, lastUpdated: '1d ago', edits: 18 },
  { id: 'm4', cat: 'Goal', subject: 'Q2 — close $340k pipeline',
    fact: 'Top priority is converting the 4 proposal-stage relationships before May 31. Secondary: lock the Halftime term sheet by mid-May.',
    confidence: 1.0, sources: 1, lastUpdated: '12d ago', edits: 0 },
  { id: 'm5', cat: 'Pattern', subject: 'Customer onboarding drop-off',
    fact: 'Customers who don\'t complete roster import in week 4 churn at 3.2× baseline. Flag any new customer hitting day 28 without import.',
    confidence: 0.81, sources: 9, lastUpdated: '8d ago', edits: 1 },
];

const CAT_ACCENT = { 'Person': '--blue-500', 'Org': '--violet-500', 'Voice': '--amber-500', 'Goal': '--green-500', 'Pattern': '--slate-500' };

function MemoryRow({ m }) {
  return (
    <div className="er-row" style={{ '--accent': `var(${CAT_ACCENT[m.cat]})` }}>
      <div className="er-row-rail"/>
      <div className="er-row-body">
        <div className="er-row-meta">
          <span className="er-row-cat">{m.cat}</span>
          <span className="er-row-sep">·</span>
          <span className="er-row-subject">{m.subject}</span>
          <span className="er-row-spacer"/>
          <span className="er-conf">
            <span className="er-conf-bar"><span className="er-conf-fill" style={{width: `${m.confidence*100}%`}}/></span>
            {Math.round(m.confidence*100)}%
          </span>
          <span className="er-row-sep">·</span>
          <span className="er-meta-mini"><WSIcon name="link" size={10} stroke={2}/>{m.sources}</span>
          <span className="er-row-sep">·</span>
          <span className="er-meta-mini"><WSIcon name="clock-3" size={10} stroke={2}/>{m.lastUpdated}</span>
        </div>
        <div className="er-row-fact">{m.fact}</div>
        <div className="er-row-foot">
          <button className="er-row-btn"><WSIcon name="pen-line" size={11} stroke={2}/>Edit fact</button>
          <button className="er-row-btn"><WSIcon name="git-branch" size={11} stroke={2}/>Trace sources</button>
          {m.edits > 0 && <span className="er-edits">{m.edits} edits over time</span>}
        </div>
      </div>
    </div>
  );
}

function EngineRoomMain() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <IMShell
      active="engine" subActive="memory"
      eyebrow="IM · Engine Room"
      h1="Memory"
      h1sub="The canonical store of facts the engine knows about people, orgs, your voice, your goals, and patterns it has learned. Every fact is sourced and editable. The engine proposes additions; you approve them in Approvals."
      headerActions={<>
        <button className="pl-btn ghost"><WSIcon name="filter" size={14}/>Filter category</button>
        <button className="pl-btn ghost"><WSIcon name="plus" size={14}/>Add fact manually</button>
      </>}
    >
      <div className="ws-typebar">
        <button className="ws-typechip on"><WSIcon name="brain" size={11} stroke={2}/>All<span className="ws-typechip-count">{ER_MEMORY.length}</span></button>
        <button className="ws-typechip" style={{'--chip-accent': 'var(--blue-500)'}}><WSIcon name="user" size={11} stroke={2}/>People<span className="ws-typechip-count">1</span></button>
        <button className="ws-typechip" style={{'--chip-accent': 'var(--violet-500)'}}><WSIcon name="building-2" size={11} stroke={2}/>Orgs<span className="ws-typechip-count">1</span></button>
        <button className="ws-typechip" style={{'--chip-accent': 'var(--amber-500)'}}><WSIcon name="mic" size={11} stroke={2}/>Voice<span className="ws-typechip-count">1</span></button>
        <button className="ws-typechip" style={{'--chip-accent': 'var(--green-500)'}}><WSIcon name="target" size={11} stroke={2}/>Goals<span className="ws-typechip-count">1</span></button>
        <button className="ws-typechip" style={{'--chip-accent': 'var(--slate-500)'}}><WSIcon name="git-branch" size={11} stroke={2}/>Patterns<span className="ws-typechip-count">1</span></button>
      </div>
      <div className="er-list">
        {ER_MEMORY.map(m => <MemoryRow key={m.id} m={m}/>)}
      </div>
    </IMShell>
  );
}

window.WorkstreamMain = WorkstreamMain;
window.EngineRoomMain = EngineRoomMain;
window.IMShell = IMShell;
