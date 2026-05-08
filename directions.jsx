// Three prompt-input directions for In Motion.
// Each is rendered over the FeedBackdrop inside its own DCArtboard.

const { useState, useRef, useEffect } = React;

const I = ({ name, size = 14, stroke = 1.7, color }) => (
  <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke, color: color || 'currentColor' }} />
);
const useLu = (deps) => useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, deps);

// Real example prompts for In Motion — what an operator would actually type.
const EXAMPLES_GENERAL = [
  { ic: 'trending-up', text: "What changed in pipeline this week?" },
  { ic: 'file-text',  text: "Draft a board-prep briefing from Monday's standup" },
  { ic: 'inbox',       text: "Summarize my unread Engage threads" },
  { ic: 'zap',         text: "Which open To-Dos are overdue today?" },
];

const EXAMPLES_MORNING = [
  { ic: 'sun',         text: "What should I focus on this morning?" },
  { ic: 'mic',         text: "Recap yesterday's customer calls" },
  { ic: 'flag',        text: "Any signals I should react to before standup?" },
  { ic: 'calendar-clock', text: "Prep notes for my 10am with Cooley" },
];

// ============================================================
// DIRECTION B — Action Dock
// ============================================================
const B_MODES = {
  ask:      { ic: 'sparkles',     label: 'Ask',      placeholder: 'Ask anything about the business…' },
  jot:      { ic: 'edit-3',       label: 'Jot',      placeholder: "Jot a thought — we'll route it for you…" },
  todo:     { ic: 'check-square', label: 'To-Do',    placeholder: 'What needs doing? Add a To-Do…' },
  briefing: { ic: 'file-text',    label: 'Briefing', placeholder: 'Describe the briefing — we\'ll draft from your sources…' },
  event:    { ic: 'calendar-plus',label: 'Event',    placeholder: 'Describe the event — title, time, attendees…' },
  report:   { ic: 'bar-chart-3',  label: 'Report',   placeholder: 'What kind of report — snapshot, full, investor update…' },
  deck:     { ic: 'presentation', label: 'Deck',     placeholder: 'Outline the deck — audience, length, narrative…' },
  source:   { ic: 'link',         label: 'Source',   placeholder: 'Paste a link or describe the source to add…' },
};
const B_EXAMPLES = {
  ask: EXAMPLES_GENERAL,
  jot: [
    { ic:'mic',  text:"Tribune reporter wants comment on the $19 tier by EOW" },
    { ic:'flag', text:"Reka mentioned investor side-letter pushback in 1:1" },
    { ic:'lightbulb', text:"Idea: weekly pricing-experiment digest" },
  ],
  todo: [
    { ic:'check-square', text:"Review Cooley redlines on Series B by Friday" },
    { ic:'check-square', text:"Confirm Plus→Pro grandfather list with Pricing" },
    { ic:'check-square', text:"Draft board concentration write-up" },
  ],
  briefing: [
    { ic:'file-text', text:"Q2 forecast — close-the-gap memo from Monday standup" },
    { ic:'file-text', text:"Acme renewal — what worked, what to repeat" },
    { ic:'file-text', text:"Tribune press call — talking points & risks" },
  ],
  event: [
    { ic:'calendar-plus', text:"Board prep read-through — Tuesday 2pm" },
    { ic:'calendar-plus', text:"Pricing committee — Thursday 30 min" },
  ],
  report: [
    { ic:'bar-chart-3', text:"Q2 snapshot — GMV, margin, AOV with WoW deltas" },
    { ic:'file-text',   text:"Investor update — since last board" },
    { ic:'trending-up', text:"Full report — pipeline, hiring, runway" },
  ],
  deck: [
    { ic:'presentation', text:"Board deck — 12 slides from this month's briefings" },
    { ic:'users-round',  text:"All-hands — Q2 priorities, 8 slides" },
    { ic:'briefcase',    text:"Investor pitch refresh — traction + ask" },
  ],
  source: [
    { ic:'link', text:"Attach the Cooley side-letter PDF from email" },
    { ic:'link', text:"Add the Acme renewal Slack thread as a source" },
  ],
};

// Combined timeline of conversations + actions, last 7 days.
// Real-shaped data so the panel reads like an operator's actual week.
const B_HISTORY = [
  { kind: 'conversation', when: '2 min ago',  bucket: 'Today',
    title: "What changed in pipeline this week?",
    preview: "Net-new ARR up $480k vs last week, driven by Acme expansion + 2 new logos…",
    turns: 4, sources: ['CRM', 'Briefings'], unread: true },
  { kind: 'action', tag: 'jot', when: '14 min ago', bucket: 'Today',
    title: 'Tribune reporter wants comment on the $19 tier by EOW',
    routed: 'Saved as Briefing draft · tagged Engage · PR' },
  { kind: 'action', tag: 'todo', when: '38 min ago', bucket: 'Today',
    title: 'Review Cooley redlines on Series B by Friday',
    routed: 'To-Do · due Fri · @you' },
  { kind: 'conversation', when: '1 hr ago', bucket: 'Today',
    title: "Summarize my unread Engage threads",
    preview: "12 threads · 3 need response today (Tribune, Acme renewal, board prep)…",
    turns: 2, sources: ['Engage'] },
  { kind: 'action', tag: 'briefing', when: '2 hr ago', bucket: 'Today',
    title: 'Q2 forecast — close-the-gap memo from Monday standup',
    routed: 'Briefing drafted · 3 sources · ready to review' },
  { kind: 'action', tag: 'event', when: 'Yesterday', bucket: 'Yesterday',
    title: 'Board prep read-through — Tuesday 2pm',
    routed: 'Event created · 4 attendees · agenda attached' },
  { kind: 'conversation', when: 'Yesterday', bucket: 'Yesterday',
    title: "Draft a board-prep briefing from Monday's standup",
    preview: "Drafted 3 sections covering pipeline, hiring, and the Plus tier sunset decision…",
    turns: 6, sources: ["Monday standup", 'Decisions'] },
  { kind: 'action', tag: 'briefing', when: 'Yesterday', bucket: 'Yesterday',
    title: 'Sunset comms plan — Plus tier rollback',
    routed: 'Briefing drafted · awaiting Reka sign-off' },
  { kind: 'action', tag: 'source', when: '2 days ago', bucket: 'Earlier this week',
    title: "Cooley side-letter PDF",
    routed: 'Added to library · indexed · tagged Legal' },
  { kind: 'conversation', when: '3 days ago', bucket: 'Earlier this week',
    title: "Who needs to weigh in on the pricing call?",
    preview: "Reka (Pricing), Marcus (Finance), and Jordan (Sales) — Reka is the decider…",
    turns: 3, sources: ['People', 'Briefings'] },,
  { kind: 'action', tag: 'todo', when: '4 days ago', bucket: 'Earlier this week',
    title: 'Confirm Plus→Pro grandfather list with Pricing',
    routed: 'To-Do · @reka · due Thu' },
  { kind: 'action', tag: 'jot', when: '5 days ago', bucket: 'Earlier this week',
    title: 'Reka mentioned investor side-letter pushback in 1:1',
    routed: 'Jotted · routed to Engage · tagged Investors' },
];

const B_TAG_META = {
  jot:      { ic: 'edit-3',        label: 'Jot' },
  todo:     { ic: 'check-square',  label: 'To-Do' },
  briefing: { ic: 'file-text',     label: 'Briefing' },
  event:    { ic: 'calendar-plus', label: 'Event' },
  report:   { ic: 'bar-chart-3',   label: 'Report' },
  deck:     { ic: 'presentation',  label: 'Deck' },
  source:   { ic: 'link',          label: 'Source' },
};

function DirectionB({ initialOpen = true, useCascade = false, showHistory = false }) {
  const [open, setOpen] = useState(initialOpen);
  const [mode, setMode] = useState('ask');
  const [text, setText] = useState('');
  const [historyOpen, setHistoryOpen] = useState(showHistory);
  useLu([open, mode, text, historyOpen]);
  const m = B_MODES[mode];
  const examples = B_EXAMPLES[mode];

  // Group history by bucket for rendering
  const buckets = [];
  const seen = {};
  B_HISTORY.forEach(h => {
    if (!seen[h.bucket]) { seen[h.bucket] = []; buckets.push([h.bucket, seen[h.bucket]]); }
    seen[h.bucket].push(h);
  });
  const unreadCount = B_HISTORY.filter(h => h.unread).length;

  return (
    <div className="stage">
      {useCascade ? <CascadeFeed/> : <FeedBackdrop/>}
      <div className="prompt-anchor">
        {!open ? (
          <button className="b-min" onClick={() => setOpen(true)}>
            <span className="mark-tile"><img src="assets/in-motion-mark.png" alt=""/></span>
            <span className="label">Ask In Motion</span>
            <span className="sep"/>
            <span className="hint">or capture · ⌘K</span>
            {unreadCount > 0 && <span className="b-min-badge">{unreadCount}</span>}
          </button>
        ) : (
          <div className="b-stack">
            {historyOpen && (
              <div className="b-history">
                <div className="bh-head">
                  <div className="bh-title">
                    <I name="history" size={12}/>
                    <span>Recent · last 7 days</span>
                  </div>
                  <div className="bh-actions">
                    <button className="bh-link">See all in History →</button>
                    <button className="bh-close" onClick={() => setHistoryOpen(false)} title="Close history">
                      <I name="x" size={11} stroke={2}/>
                    </button>
                  </div>
                </div>
                <div className="bh-scroll">
                  {buckets.map(([bucket, items]) => (
                    <div className="bh-bucket" key={bucket}>
                      <div className="bh-bucket-head">{bucket}</div>
                      {items.map((h, i) => h.kind === 'conversation' ? (
                        <button className="bh-item bh-conv" key={i}>
                          <span className="bh-rail"/>
                          <span className="bh-icon"><I name="message-square" size={12}/></span>
                          <span className="bh-body">
                            <span className="bh-row1">
                              <span className="bh-title-text">{h.title}</span>
                              {h.unread && <span className="bh-unread"/>}
                            </span>
                            <span className="bh-preview">{h.preview}</span>
                            <span className="bh-meta">
                              <span><I name="corner-down-right" size={10} stroke={2}/> {h.turns} turns</span>
                              {h.sources.map((s, j) => <span key={j} className="bh-src">{s}</span>)}
                            </span>
                          </span>
                          <span className="bh-when">{h.when}</span>
                          <span className="bh-cta"><I name="arrow-up-right" size={11} stroke={2}/> Resume</span>
                        </button>
                      ) : (
                        <button className={'bh-item bh-act tag-' + h.tag} key={i}>
                          <span className="bh-rail"/>
                          <span className="bh-icon"><I name={B_TAG_META[h.tag].ic} size={12}/></span>
                          <span className="bh-body">
                            <span className="bh-row1">
                              <span className="bh-tag-pill">{B_TAG_META[h.tag].label}</span>
                              <span className="bh-title-text">{h.title}</span>
                            </span>
                            <span className="bh-preview">{h.routed}</span>
                          </span>
                          <span className="bh-when">{h.when}</span>
                          <span className="bh-cta"><I name="arrow-up-right" size={11} stroke={2}/> Open</span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          <div className="b-sheet">
            <div className="b-suggestions">
              <div className="head">
                <span className="ic"><I name="sparkles" size={11}/> {mode === 'ask' ? 'Ask anything · examples' : `${m.label} · examples`}</span>
                <span className="switch">↻ Show more</span>
              </div>
              <div className="b-chip-row" data-mode={mode}>
                {examples.map((e, i) => (
                  <button key={i} className="example-chip" onClick={() => setText(e.text)}>
                    <I name={e.ic}/>{e.text}
                  </button>
                ))}
              </div>
            </div>
            <div className="b-input-row">
              {mode !== 'ask' && (
                <span className="b-mode-tag brand">
                  <I name={m.ic}/>{m.label}
                  <span className="x" onClick={() => setMode('ask')}><I name="x" size={10} stroke={2.4}/></span>
                </span>
              )}
              <textarea className="b-input" placeholder={m.placeholder}
                value={text} onChange={e => setText(e.target.value)} rows={2}/>
              <button className="b-send"><I name="arrow-up" size={14} stroke={2.2}/></button>
            </div>
            <div className="b-dock">
              <div className="group">
                <DockBtn id="ask" mode={mode} setMode={setMode} ic="sparkles" label="Ask"/>
                <span className="b-dock-divider"/>
                <DockBtn id="jot"      mode={mode} setMode={setMode} ic="edit-3"        label="Jot"/>
                <DockBtn id="todo"     mode={mode} setMode={setMode} ic="check-square"  label="To-Do"/>
                <CreateGroup mode={mode} setMode={setMode}/>
                <DockBtn id="source"   mode={mode} setMode={setMode} ic="link"          label="Source"/>
              </div>
              <span className="spacer"/>
              <button
                className={'b-dock-icon b-dock-history' + (historyOpen ? ' active' : '')}
                title="Recent conversations & actions"
                onClick={() => setHistoryOpen(v => !v)}>
                <I name="history"/>
                {unreadCount > 0 && !historyOpen && <span className="b-dock-history-dot">{unreadCount}</span>}
              </button>
              <button className="b-dock-icon" title="Attach"><I name="paperclip"/></button>
              <button className="b-dock-icon" title="Voice"><I name="mic"/></button>
              <button className="close-x" title="Minimize" onClick={() => setOpen(false)}><I name="chevron-down" size={12} stroke={2}/></button>
            </div>
          </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DockBtn({ id, mode, setMode, ic, label }) {
  return (
    <button className={'b-dock-btn' + (mode === id ? ' active' : '')} onClick={() => setMode(id)}>
      <I name={ic}/>{label}
    </button>
  );
}

function CreateGroup({ mode, setMode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const items = [
    { id:'briefing', ic:'file-text',     label:'Briefing', sub:'Drafted from sources' },
    { id:'event',    ic:'calendar-plus', label:'Event',    sub:'Calendar + agenda' },
    { id:'report',   ic:'bar-chart-3',   label:'Report',   sub:'Snapshot or full' },
    { id:'deck',     ic:'presentation',  label:'Deck',     sub:'Slides from briefings' },
  ];
  const isCreateActive = items.some(i => i.id === mode);
  const activeItem = items.find(i => i.id === mode);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [open, mode]);
  return (
    <div className="b-create-wrap" ref={ref}>
      <button
        className={'b-dock-btn b-create-btn' + (isCreateActive ? ' active' : '') + (open ? ' open' : '')}
        onClick={() => setOpen(v => !v)}
        title="Create something">
        <I name={activeItem ? activeItem.ic : 'plus'}/>
        {activeItem ? activeItem.label : 'Create'}
        <I name="chevron-down" size={11} stroke={2}/>
      </button>
      {open && (
        <div className="b-create-menu">
          <div className="b-create-menu-head">Create</div>
          {items.map(it => (
            <button
              key={it.id}
              className={'b-create-menu-item' + (mode === it.id ? ' active' : '')}
              onClick={() => { setMode(it.id); setOpen(false); }}>
              <span className="ic"><I name={it.ic} size={13}/></span>
              <span className="meta">
                <span className="lbl">{it.label}</span>
                <span className="sub">{it.sub}</span>
              </span>
              {mode === it.id && <span className="chk"><I name="check" size={12} stroke={2.4}/></span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// DIRECTION C — Pulse (experimental)
// ============================================================
function DirectionC({ initialOpen = true }) {
  const [open, setOpen] = useState(initialOpen);
  const [text, setText] = useState('');
  useLu([open, text]);

  return (
    <div className="stage">
      <FeedBackdrop/>
      <div className="prompt-anchor">
        {!open ? (
          <button className="c-min" onClick={() => setOpen(true)}>
            <span className="pulse-mark">
              <span className="bars"><span className="bar"/><span className="bar"/><span className="bar"/></span>
            </span>
            <span className="text"><strong>In Motion</strong> · ask, jot, decide</span>
          </button>
        ) : (
          <div className="c-sheet">
            <div className="c-bars-bg">
              <span className="b" style={{height: 22}}/>
              <span className="b" style={{height: 30}}/>
              <span className="b" style={{height: 18}}/>
            </div>
            <div className="c-suggestions">
              <div className="head"><I name="sparkles" size={11}/> Examples that work well right now</div>
              <div className="c-grid">
                {[
                  { ic:'trending-up', ti:"What changed in pipeline this week?", sub:"Pulls from CRM signals + Briefings" },
                  { ic:'file-text',   ti:"Draft a board-prep briefing", sub:"From Monday's standup + last decisions" },
                  { ic:'sun',         ti:"What should I focus on this morning?", sub:"Reads your inbox, calendar, To-Dos" },
                ].map((e, i) => (
                  <button key={i} className="c-grid-chip" onClick={() => setText(e.ti)}>
                    <span className="ic"><I name={e.ic}/></span>
                    <span className="body">
                      <span className="ti">{e.ti}</span>
                      <span className="sub">{e.sub}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="c-input-wrap">
              <div className="c-input-row">
                <textarea className="c-input" placeholder="Ask anything · or type / to capture"
                  value={text} onChange={e => setText(e.target.value)} rows={2}/>
              </div>
              <div className="c-actions">
                <button className="c-act-pill"><I name="edit-3" size={12}/>Jot</button>
                <button className="c-act-pill"><I name="check-square" size={12}/>To-Do</button>
                <button className="c-act-pill"><I name="file-text" size={12}/>Briefing</button>
                <button className="c-act-pill"><I name="calendar-plus" size={12}/>Event</button>
                <button className="c-act-pill"><I name="bar-chart-3" size={12}/>Report</button>
                <button className="c-act-pill"><I name="presentation" size={12}/>Deck</button>
                <button className="c-act-pill"><I name="link" size={12}/>Source</button>
                <span className="spacer"/>
                <button className="c-icon-btn" title="Voice"><I name="mic"/></button>
                <button className="c-send"><I name="arrow-up" size={14} stroke={2.2}/></button>
              </div>
            </div>
            <div className="c-min-row">
              <span className="left"><I name="info"/> Pulse pulls signals from your day · routes captures automatically</span>
              <button className="close" onClick={() => setOpen(false)}><I name="chevron-down" size={11} stroke={2}/> Minimize</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Toggle helper to flip each artboard between expanded / minimized
// ============================================================
function StateToggle({ value, setValue }) {
  return (
    <div className="toggle-row">
      <button className={value === 'expanded' ? 'on' : ''} onClick={() => setValue('expanded')}>Expanded</button>
      <button className={value === 'minimized' ? 'on' : ''} onClick={() => setValue('minimized')}>Minimized</button>
    </div>
  );
}

// We expose two artboard variants per direction: Expanded & Minimized.
// To simplify state management each variant is its own component with a fixed initial state.
function MakeForcedState(Component, forceOpen) {
  return function Forced() {
    // Hack: render the component then patch open state via portal-like state seed.
    // Instead, copy each direction's open state default. We'll do this directly below.
    return null;
  };
}

window.DirectionB = DirectionB;
window.DirectionC = DirectionC;
