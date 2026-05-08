// Email card — tight depth explorations.
// One compact card, not a stack. Depth is a SUBTLE accent — a single
// considered detail per variant, not a theatrical shadow tower.
// Same five thread states, same behaviors as the conformant card.

const { useState: useStateT, useEffect: useEffectT } = React;
const TI = ({ name, size = 13, stroke = 1.7 }) => (
  <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke }}/>
);
function useLuT(deps) {
  useEffectT(() => { if (window.lucide) window.lucide.createIcons(); }, deps);
}

// Thread-state chips — plain English labels, no invented words.
const T_POSTURE = {
  unread:    { tag: 'Unread',    accent: '#1F6FEB' },
  replied:   { tag: 'Replied',   accent: '#2F6B4E' },
  forwarded: { tag: 'Forwarded', accent: '#6E36B5' },
  draft:     { tag: 'Draft',     accent: '#A07A0A' },
  resolved:  { tag: 'Resolved',  accent: '#3E4C60' },
};

// Verdict + action are paired — the chip IS the verdict in executable form.
// action.kind drives which platform surface opens.
//   reply       → inline composer
//   draft       → inline composer prefilled with draft
//   schedule    → platform calendar
//   task        → platform tasks
//   none        → no chip (passive verdict)

// Primary action chip — only renders when the verdict is actionable.
function PrimaryAction({ data, ns, onInvoke }) {
  const a = data.action || { kind: 'none' };
  if (a.kind === 'reply')
    return <button className={`${ns}-btn ${ns}-btn-primary`} onClick={() => onInvoke('reply')}><TI name="corner-up-left" size={11} stroke={2.2}/> {a.label}</button>;
  if (a.kind === 'draft')
    return <button className={`${ns}-btn ${ns}-btn-primary`} onClick={() => onInvoke('draft')}><TI name="edit-3" size={11} stroke={2.2}/> {a.label}</button>;
  if (a.kind === 'schedule')
    return <button className={`${ns}-btn ${ns}-btn-primary`} onClick={() => onInvoke('schedule')}><TI name="calendar-plus" size={11} stroke={2.2}/> {a.label}</button>;
  if (a.kind === 'task')
    return <button className={`${ns}-btn ${ns}-btn-primary`} onClick={() => onInvoke('task')}><TI name="check-square" size={11} stroke={2.2}/> {a.label}</button>;
  return null;
}

// Note action — always present alongside primary chip. Neutral color offset.
// Writes user context to platform memory / knowledge.
function NoteAction({ ns, onInvoke }) {
  return (
    <button className={`${ns}-btn ${ns}-btn-neutral`} onClick={() => onInvoke('note')}>
      <TI name="sticky-note" size={11} stroke={2}/> Note
    </button>
  );
}

// Source safety net — always-present, subtle text link back to origin.
function SourceLink({ ns }) {
  return (
    <a className={`${ns}-source-link`} href="#" onClick={(e) => e.preventDefault()}>
      <span>Source</span>
      <TI name="arrow-up-right" size={10} stroke={1.9}/>
    </a>
  );
}

function ActionsRow({ data, ns, onInvoke }) {
  return (
    <div className={`${ns}-actions`}>
      <PrimaryAction data={data} ns={ns} onInvoke={onInvoke}/>
      <NoteAction ns={ns} onInvoke={onInvoke}/>
      <SourceLink ns={ns}/>
    </div>
  );
}

// Shared: email-line — compact one-line preview that opens
function EmailLine({ data, ns, open, setOpen }) {
  return (
    <button className={`${ns}-line`} onClick={() => setOpen(v => !v)} aria-expanded={open}>
      <TI name="mail" size={11} stroke={1.9}/>
      <span className={`${ns}-line-from`}>{data.participants[0].split(' ')[0]}</span>
      <span className={`${ns}-line-sep`}>·</span>
      <span className={`${ns}-line-title`}>{data.title}</span>
      <span className={`${ns}-line-when`}>{data.when}</span>
      <TI name={open ? 'chevron-up' : 'chevron-down'} size={11} stroke={1.9}/>
    </button>
  );
}

function EmailDetail({ data, ns }) {
  const [historyOpen, setHistoryOpen] = useStateT(false);
  useLuT([historyOpen]);
  const olderCount = (data.history || []).length;
  return (
    <div className={`${ns}-detail`}>
      <div className={`${ns}-detail-people`}>
        On thread:{' '}
        {data.participants.map((n, i) => (
          <React.Fragment key={i}>
            {i > 0 && ', '}
            <button className={`${ns}-person`}>{n}</button>
          </React.Fragment>
        ))}
      </div>
      <p className={`${ns}-detail-summary`}>{data.summary}</p>
      {olderCount > 0 && (
        <>
          <button className={`${ns}-history-toggle`} onClick={() => setHistoryOpen(v => !v)}>
            <TI name={historyOpen ? 'chevron-up' : 'chevron-down'} size={10} stroke={2}/>
            <span>{historyOpen ? 'Hide earlier' : `Earlier (${olderCount})`}</span>
          </button>
          {historyOpen && (
            <ol className={`${ns}-history`}>
              {data.history.map((m, i) => (
                <li key={i}>
                  <div><span>{m.from}</span><span>{m.when}</span></div>
                  <p>{m.body}</p>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================
// Variant 1 — HAIRLINE
// One card. Verdict on top. The only depth: a single 1px dark hairline
// at the bottom of the verdict block + 1px light highlight at the top
// of the email line. Reads like a folded sheet of paper.
// ============================================================
function TightHairline({ data }) {
  const [removed, setRemoved] = useStateT(false);
  const [open, setOpen] = useStateT(false);
  const [composer, setComposer] = useStateT(false);
  const [draft, setDraft] = useStateT('');
  useLuT([removed, open, composer, data.state]);
  if (removed) return <TRemoved onUndo={() => setRemoved(false)}/>;
  const p = T_POSTURE[data.state] || T_POSTURE.unread;
  return (
    <article className="th-card" style={{ '--th-accent': p.accent }}>
      <div className="th-verdict">
        <div className="th-verdict-row">
          <p className="th-verdict-text">{data.verdict}</p>
          <button className="th-x" onClick={() => setRemoved(true)} title="Remove from feed">
            <TI name="x" size={14} stroke={2}/>
          </button>
        </div>
        <ActionsRow data={data} ns="th" onInvoke={(k) => { if (k === "reply" || k === "draft") setComposer(true); }}/>
        {composer && (
          <div className="th-composer">
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Reply to ${data.participants[0]}…`}/>
            <div className="th-composer-foot">
              <button className="th-btn" onClick={() => { setComposer(false); setDraft(''); }}>Cancel</button>
              <button className="th-btn th-btn-primary" disabled={!draft.trim()}>Send</button>
            </div>
          </div>
        )}
      </div>
      <div className="th-fold"></div>
      <EmailLine data={data} ns="th" open={open} setOpen={setOpen}/>
      {open && <EmailDetail data={data} ns="th"/>}
    </article>
  );
}

// ============================================================
// Variant 2 — INSET TRAY
// One card. Verdict sits flat on the page. The email below is in a
// SLIGHTLY darker tray, recessed by 1px inner shadow. Looks like a
// note clipped into a folder pocket.
// ============================================================
function TightInset({ data }) {
  const [removed, setRemoved] = useStateT(false);
  const [open, setOpen] = useStateT(false);
  const [composer, setComposer] = useStateT(false);
  const [draft, setDraft] = useStateT('');
  useLuT([removed, open, composer, data.state]);
  if (removed) return <TRemoved onUndo={() => setRemoved(false)}/>;
  const p = T_POSTURE[data.state] || T_POSTURE.unread;
  return (
    <article className="ti-card" style={{ '--ti-accent': p.accent }}>
      <div className="ti-verdict">
        <div className="ti-verdict-row">
          <p className="ti-verdict-text">{data.verdict}</p>
          <button className="ti-x" onClick={() => setRemoved(true)} title="Remove from feed">
            <TI name="x" size={14} stroke={2}/>
          </button>
        </div>
        <ActionsRow data={data} ns="ti" onInvoke={(k) => { if (k === "reply" || k === "draft") setComposer(true); }}/>
        {composer && (
          <div className="ti-composer">
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Reply to ${data.participants[0]}…`}/>
            <div className="ti-composer-foot">
              <button className="ti-btn" onClick={() => { setComposer(false); setDraft(''); }}>Cancel</button>
              <button className="ti-btn ti-btn-primary" disabled={!draft.trim()}>Send</button>
            </div>
          </div>
        )}
      </div>
      <div className="ti-tray">
        <EmailLine data={data} ns="ti" open={open} setOpen={setOpen}/>
        {open && <EmailDetail data={data} ns="ti"/>}
      </div>
    </article>
  );
}

// ============================================================
// Variant 3 — RAISED CHIP (canonical email card)
// Header: state chip + tool/gopher + timestamp + remove-from-feed
// Verdict: one sentence, drives one chip
// Action row: PRIMARY chip (verdict-driven) + Note (neutral) + Source (subtle)
// Email line: title + one-line preview to signal expandability
// Composer: state-aware — Sending..., inline error, post-send transition
// ============================================================
function TightRaised({ data }) {
  const [removed, setRemoved] = useStateT(false);
  const [open, setOpen] = useStateT(false);
  const [composer, setComposer] = useStateT(false);
  const [draft, setDraft] = useStateT('');
  const [sendState, setSendState] = useStateT('idle'); // idle | sending | error
  const [postState, setPostState] = useStateT(data.state);
  const [postVerdict, setPostVerdict] = useStateT(data.verdict);
  const [postAction, setPostAction] = useStateT(data.action);
  useLuT([removed, open, composer, sendState, postState]);
  if (removed) return <TRemoved onUndo={() => setRemoved(false)}/>;

  const p = T_POSTURE[postState] || T_POSTURE.unread;
  const liveData = { ...data, state: postState, verdict: postVerdict, action: postAction };

  const handleInvoke = (kind) => {
    if (kind === 'reply' || kind === 'draft') {
      setComposer(true);
      if (kind === 'draft') setDraft('Lisa — confirming we can hold the $312K ACV at the two-year term. Briefings export ships next sprint and will be live in your tenant before renewal closes. Sending the signed counterpart now.');
    }
    // schedule / task / note / source — handled at platform level, no inline UI here
  };

  const handleSend = () => {
    setSendState('sending');
    setTimeout(() => {
      // demo a 1-in-4 error to show the state; otherwise success
      const fail = false;
      if (fail) {
        setSendState('error');
      } else {
        setSendState('idle');
        setComposer(false);
        setPostState('replied');
        setPostVerdict('You replied to this thread.');
        setPostAction({ kind: 'none' });
        setDraft('');
      }
    }, 900);
  };

  return (
    <article className="tr-card" style={{ '--tr-accent': p.accent }}>
      {/* Header: state chip + tool + timestamp + remove */}
      <header className="tr-header">
        <span className="tr-state-chip" data-state={postState}>{p.tag}</span>
        <span className="tr-header-tool">
          <TI name="mail" size={11} stroke={1.9}/>
          <span>{data.tool}</span>
        </span>
        <span className="tr-header-when">{data.when}</span>
        <button className="tr-x" onClick={() => setRemoved(true)} title="Remove from feed">
          <TI name="x" size={14} stroke={2}/>
        </button>
      </header>

      {/* Verdict — one sentence */}
      <div className="tr-verdict">
        <p className="tr-verdict-text">{postVerdict}</p>
      </div>

      {/* Action row: primary (verdict-driven) + note + source */}
      <div className="tr-chip-cluster">
        <ActionsRow data={liveData} ns="tr" onInvoke={handleInvoke}/>
      </div>

      {/* Composer — opens for reply/draft actions */}
      {composer && (
        <div className="tr-composer">
          <div className="tr-composer-head">
            <TI name="corner-up-left" size={11} stroke={2}/>
            <span>Reply to <strong>{data.participants[0]}</strong></span>
            {data.participants.length > 1 && <span className="tr-composer-meta">+{data.participants.length - 1} on thread</span>}
          </div>
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Reply to ${data.participants[0]}…`} disabled={sendState === 'sending'}/>
          {sendState === 'error' && (
            <div className="tr-composer-error">
              <TI name="alert-triangle" size={11} stroke={2}/>
              <span>Couldn't send. Check connection and try again.</span>
            </div>
          )}
          <div className="tr-composer-foot">
            <button className="tr-btn" onClick={() => { setComposer(false); setDraft(''); setSendState('idle'); }} disabled={sendState === 'sending'}>Cancel</button>
            <button className="tr-btn tr-btn-primary" disabled={!draft.trim() || sendState === 'sending'} onClick={handleSend}>
              {sendState === 'sending' ? 'Sending…' : 'Send'}
            </button>
          </div>
        </div>
      )}

      {/* Email line: title + preview to signal expandability */}
      <button className="tr-line" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <div className="tr-line-main">
          <span className="tr-line-title">{data.title}</span>
          <span className="tr-line-preview">{data.preview}</span>
        </div>
        <TI name={open ? 'chevron-up' : 'chevron-down'} size={12} stroke={1.9}/>
      </button>
      {open && <EmailDetail data={data} ns="tr"/>}
    </article>
  );
}

function TRemoved({ onUndo }) {
  return (
    <div className="t-removed"><span>Removed from feed</span><button onClick={onUndo}>Undo</button></div>
  );
}

// Each card carries verdict + action — the chip IS the executable form of the verdict.
// Verdict-to-action mapping is data, not inferred at render time.
const T_CARDS = [
  { state: 'unread',    when: '12 minutes ago', tool: 'Gmail Gopher',
    participants: ['Scott Johnson','Walt Doyle','Ben Howe'],
    title: 'Tribune comment request — $19 tier',
    summary: 'Reporter asking for on-record comment on the rumored $19/mo Plus tier by end of week. Angle leans negative on grandfather treatment.',
    verdict: 'Reply today — Tribune wants comment by EOW and the legal frame is yours to set.',
    action: { kind: 'reply', label: 'Reply to Scott' },
    preview: 'Mark — quick one. The Tribune is running a piece on the $19 tier rumor by Friday and asked for an on-record line…',
    history: [
      { from: 'Scott Johnson', when: '8:42am', body: 'Forwarding the Tribune query — they want a quote on the $19 tier rumor by Friday.' },
      { from: 'Walt Doyle',    when: '9:01am', body: 'Worth pre-warning Reka — pricing committee is Thursday and this leaks the framing.' },
    ]},
  { state: 'replied',   when: '38 minutes ago', tool: 'Gmail Gopher',
    participants: ['Ben Howe','Cooley legal'],
    title: 'Re: Cooley redlines — Series B side letter',
    summary: 'Cooley returned v4 with the ROFR carve-out. You replied confirming the ESOP refresh language and asked Ben to countersign.',
    verdict: 'You replied — monitor for Ben\u2019s countersign before EOD.',
    action: { kind: 'none' },
    preview: 'Confirmed — please countersign and circulate. Side letter language matches what we agreed in committee…',
    history: [
      { from: 'Cooley legal', when: 'Yesterday', body: 'Attaching v4 with the ROFR carve-out scoped to existing investors only.' },
      { from: 'You',          when: '40m ago',   body: 'Confirmed — please countersign and circulate.' },
    ]},
  { state: 'unread',    when: '54 minutes ago', tool: 'Gmail Gopher',
    participants: ['Reka T.','Sarah P.'],
    title: 'Q3 board prep — schedule working session',
    summary: 'Reka wants 90 minutes this week to walk through the board deck. Calendar conflict on Thu PM; Wed AM looks clean.',
    verdict: 'Schedule 90 minutes with Reka this week — Wed AM is the only clean window.',
    action: { kind: 'schedule', label: 'Schedule with Reka' },
    preview: 'Mark — need 90 minutes with you before next Tuesday\u2019s board to walk the deck. What works?…',
    history: []},
  { state: 'unread',    when: '1 hour ago', tool: 'Gmail Gopher',
    participants: ['Marcus L.','Reka T.'],
    title: 'Pricing committee — grandfather list',
    summary: 'Pricing wants the final list of 14 customers to grandfather before comms goes out Thursday.',
    verdict: 'Add follow-up to tasks — final list is needed by Thursday and ownership isn\u2019t set.',
    action: { kind: 'task', label: 'Add follow-up to tasks' },
    preview: 'Need a final yes/no on the 14 grandfather candidates before Thursday so comms can land clean…',
    history: [
      { from: 'Marcus L.', when: 'Yesterday', body: 'Need a final yes/no on the 14 grandfather candidates before Thursday.' },
    ]},
  { state: 'draft',     when: '2 hours ago', tool: 'Gmail Gopher',
    participants: ['Acme — Lisa K.','CSM team'],
    title: 'Acme renewal — multi-year proposal',
    summary: 'Brain drafted a renewal acceptance reply citing the new Briefings export Lisa called out as the deciding factor.',
    verdict: 'Draft is ready — review and decide whether to send.',
    action: { kind: 'draft', label: 'Open draft' },
    preview: 'Lisa — confirming we can hold the $312K ACV at the two-year term. Briefings export ships next sprint…',
    history: [
      { from: 'Acme — Lisa K.', when: '3 hours ago', body: 'Confirming we\u2019ll move forward at $312K ACV for two years.' },
    ]},
  { state: 'resolved',  when: '4 hours ago', tool: 'Gmail Gopher',
    participants: ['Joe St Germain','Walt West'],
    title: 'Re: Introducing Joe St Germain',
    summary: 'Intro completed; Joe and Walt connected and scheduled a call for next week.',
    verdict: 'No action needed unless the thread changes.',
    action: { kind: 'none' },
    preview: 'Thanks Mark — got it on the calendar with Walt for Tuesday. Will report back…',
    history: [
      { from: 'Walt West', when: 'Monday', body: 'Mark — connecting you with Joe at Company Launch Partners.' },
      { from: 'You',       when: 'Monday', body: 'Welcome Joe — adding you both to Calendly.' },
    ]},
];

// ============================================================
// EXPANDED — full open state of the raised-chip variant
// Every behavior visible at once: source ribbon, verdict, action
// chips, full email body, all participants, full summary, history
// expanded, composer open. Same depth language, no extra weight.
// ============================================================
function TightRaisedExpanded({ data }) {
  const [removed, setRemoved] = useStateT(false);
  const [composer, setComposer] = useStateT(true);
  const [draft, setDraft] = useStateT('Scott — happy to give a measured comment. Framing should anchor on existing-customer protection (no price changes for current Plus subscribers) and the value rationale for new tiers. I can have a 100-word version to you by 4pm Friday. Loop me on any follow-ups.');
  const [sendState, setSendState] = useStateT('idle');
  const [postState, setPostState] = useStateT(data.state);
  const [postVerdict, setPostVerdict] = useStateT(data.verdict);
  const [postAction, setPostAction] = useStateT(data.action);
  useLuT([sendState, postState, composer]);
  if (removed) return <TRemoved onUndo={() => setRemoved(false)}/>;
  const p = T_POSTURE[postState] || T_POSTURE.unread;
  const liveData = { ...data, state: postState, verdict: postVerdict, action: postAction };

  const handleInvoke = (kind) => {
    if (kind === 'reply' || kind === 'draft') setComposer(true);
  };
  const handleSend = () => {
    setSendState('sending');
    setTimeout(() => {
      setSendState('idle');
      setComposer(false);
      setPostState('replied');
      setPostVerdict('You replied to this thread.');
      setPostAction({ kind: 'none' });
    }, 900);
  };

  return (
    <article className="tr-card tr-card-expanded" style={{ '--tr-accent': p.accent }}>
      <header className="tr-header">
        <span className="tr-state-chip" data-state={postState}>{p.tag}</span>
        <span className="tr-header-tool">
          <TI name="mail" size={11} stroke={1.9}/>
          <span>{data.tool}</span>
        </span>
        <span className="tr-header-when">{data.when}</span>
        <button className="tr-x" onClick={() => setRemoved(true)} title="Remove from feed"><TI name="x" size={14} stroke={2}/></button>
      </header>

      <div className="tr-verdict">
        <p className="tr-verdict-text">{postVerdict}</p>
      </div>

      <div className="tr-chip-cluster">
        <ActionsRow data={liveData} ns="tr" onInvoke={handleInvoke}/>
      </div>

      <section className="tr-expanded-email">
        <div className="tr-ee-meta">
          <span className="tr-ee-label">On thread</span>
          <span className="tr-ee-people">
            {data.participants.map((n, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="tr-ee-sep">·</span>}
                <button className="tr-person">{n}</button>
              </React.Fragment>
            ))}
          </span>
        </div>
        <h3 className="tr-ee-title">{data.title}</h3>
        <p className="tr-ee-summary">{data.summary}</p>

        {data.history && data.history.length > 0 && (
          <div className="tr-ee-history">
            <div className="tr-ee-history-head">
              <TI name="history" size={11} stroke={1.9}/>
              <span>Earlier in thread</span>
              <span className="tr-ee-history-count">{data.history.length}</span>
            </div>
            <ol className="tr-history">
              {data.history.map((m, i) => (
                <li key={i}>
                  <div><span>{m.from}</span><span>{m.when}</span></div>
                  <p>{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {composer && postAction.kind !== 'none' && (
        <div className="tr-composer tr-composer-expanded">
          <div className="tr-composer-head">
            <TI name="corner-up-left" size={11} stroke={2}/>
            <span>Reply to <strong>{data.participants[0]}</strong></span>
            <span className="tr-composer-meta">+{data.participants.length - 1} on thread</span>
          </div>
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} disabled={sendState === 'sending'}/>
          {sendState === 'error' && (
            <div className="tr-composer-error">
              <TI name="alert-triangle" size={11} stroke={2}/>
              <span>Couldn't send. Check connection and try again.</span>
            </div>
          )}
          <div className="tr-composer-foot">
            <button className="tr-btn" onClick={() => setComposer(false)} disabled={sendState === 'sending'}>Save draft</button>
            <button className="tr-btn tr-btn-primary" disabled={!draft.trim() || sendState === 'sending'} onClick={handleSend}>
              {sendState === 'sending' ? 'Sending…' : (<><TI name="send" size={11} stroke={2.2}/> Send</>)}
            </button>
          </div>
        </div>
      )}

      {/* Bottom anchor: same one-line preview as the compact card,
          so the card identity reads consistently even when fully expanded */}
      <div className="tr-line tr-line-anchor" aria-hidden="true">
        <div className="tr-line-main">
          <span className="tr-line-title">{data.title}</span>
          <span className="tr-line-preview">{data.preview}</span>
        </div>
      </div>
    </article>
  );
}

function TightRaisedExpandedShowcase() {
  useLuT([]);
  const card = T_CARDS[0]; // unread Tribune thread — most action-rich
  return (
    <div className="t-showcase">
      <div className="t-showcase-head">
        <div className="t-showcase-title">Raised chip cluster — fully expanded</div>
        <div className="t-showcase-sub">Every behavior visible at once. Same depth language as the compact card: only the chip cluster is raised, only the action sites carry weight. Everything else is flat type.</div>
      </div>
      <div className="t-expanded-frame">
        <TightRaisedExpanded data={card}/>
      </div>
    </div>
  );
}

Object.assign(window, { TightRaisedExpanded, TightRaisedExpandedShowcase });

function TightShowcase() {
  useLuT([]);
  return (
    <div className="t-showcase">
      <div className="t-showcase-head">
        <div className="t-showcase-title">Email card — tight depth</div>
        <div className="t-showcase-sub">Same compact card. Depth is a single considered accent — a hairline, an inset, or a quietly raised chip cluster — not a stack.</div>
      </div>

      <div className="t-variant">
        <div className="t-grid">{T_CARDS.map((c, i) => <TightRaised key={i} data={c}/>)}</div>
      </div>
    </div>
  );
}

Object.assign(window, { TightShowcase, TightRaisedExpanded, TightRaisedExpandedShowcase });
