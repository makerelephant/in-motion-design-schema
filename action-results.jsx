// Direction B — post-tap RESULT states for each action.
// Each component renders the container in the moment AFTER the user submitted.
// They share .b-sheet glass surface, .b-dock chrome, but each has a unique result body
// that maps to the action's outcome. The Action Dock at the bottom stays visible so
// the user can pivot to another action immediately.
//
// Schema reused: Geist type, blue accent (#289BFF), slate body, no emoji, calm motion.

const { useState: rsUseState } = React;

function ResultShell({ stateLabel, mode, modeMeta, children, useCascade = false, dockMode = 'ask' }) {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [stateLabel, mode]);
  return (
    <div className="stage">
      {useCascade ? <CascadeFeed/> : <FeedBackdrop/>}
      <div className="prompt-anchor">
        <div className="b-stack">
          <div className={'b-sheet b-result mode-' + mode}>
            {children}
            <div className="b-dock">
              <div className="group">
                <DockBtn id="ask"      mode={dockMode} setMode={() => {}} ic="sparkles"      label="Ask"/>
                <span className="b-dock-divider"/>
                <DockBtn id="jot"      mode={dockMode} setMode={() => {}} ic="edit-3"        label="Jot"/>
                <DockBtn id="todo"     mode={dockMode} setMode={() => {}} ic="check-square"  label="To-Do"/>
                <DockBtn id="briefing" mode={dockMode} setMode={() => {}} ic="file-text"     label="Briefing"/>
                <DockBtn id="event"    mode={dockMode} setMode={() => {}} ic="calendar-plus" label="Event"/>
                <DockBtn id="report"   mode={dockMode} setMode={() => {}} ic="bar-chart-3"   label="Report"/>
                <DockBtn id="deck"     mode={dockMode} setMode={() => {}} ic="presentation"  label="Deck"/>
                <DockBtn id="source"   mode={dockMode} setMode={() => {}} ic="link"          label="Source"/>
              </div>
              <span className="spacer"/>
              <button className="b-dock-icon" title="Recent"><I name="history"/></button>
              <button className="b-dock-icon" title="Attach"><I name="paperclip"/></button>
              <button className="b-dock-icon" title="Voice"><I name="mic"/></button>
              <button className="close-x" title="Minimize"><I name="chevron-down" size={12} stroke={2}/></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1) ASK — streamed conversational answer, source chips, follow-ups
// ─────────────────────────────────────────────────────────────
function ResultAsk({ useCascade }) {
  return (
    <ResultShell mode="ask" useCascade={useCascade} dockMode="ask">
      <div className="r-conv">
        <div className="r-msg user">
          <div className="r-msg-body">What changed in pipeline this week?</div>
        </div>
        <div className="r-msg ai">
          <div className="r-avatar"><img src="assets/in-motion-mark.png" alt=""/></div>
          <div className="r-msg-body">
            <p>Net-new ARR is up <strong>$480k vs last week</strong>, driven mostly by Acme's expansion at $312k and two new mid-market logos. Three deals slipped from this week to next — all flagged for legal review.</p>
            <ul className="r-list">
              <li><strong>Acme</strong> — closed-won 1.4× expansion ($312k). CSM cited Briefings export as the deciding factor.</li>
              <li><strong>Northwind</strong> — at risk. Decision-maker pushed back on seat price; CSM needs to reply by EOD.</li>
              <li><strong>Cooley redlines</strong> — Series B side-letter, ROFR carve-out, and ESOP refresh waiting on you.</li>
            </ul>
            <div className="r-sources">
              <span className="r-eyebrow">Sources</span>
              <span className="r-src-chip"><I name="database" size={10}/>CRM · 14 deals</span>
              <span className="r-src-chip"><I name="file-text" size={10}/>Monday standup briefing</span>
              <span className="r-src-chip"><I name="message-square" size={10}/>Slack · #cs-renewals</span>
            </div>
          </div>
        </div>
        <div className="r-followups">
          <span className="r-eyebrow"><I name="sparkles" size={10}/>Follow-ups</span>
          <button className="r-fu"><I name="arrow-right" size={10}/>Draft the Northwind reply</button>
          <button className="r-fu"><I name="arrow-right" size={10}/>What's behind the slip on the 3 deals?</button>
          <button className="r-fu"><I name="arrow-right" size={10}/>Open Acme's renewal briefing</button>
        </div>
      </div>
      <div className="b-input-row r-input-after">
        <textarea className="b-input" placeholder="Ask a follow-up…" rows={1}/>
        <button className="b-send"><I name="arrow-up" size={14} stroke={2.2}/></button>
      </div>
    </ResultShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 2) JOT — full editor (mirrors existing Jot screen) inside the container
// Tab between Jots and To-Dos at top of result body.
// ─────────────────────────────────────────────────────────────
function ResultJot({ useCascade }) {
  const [tab, setTab] = rsUseState('jot');
  return (
    <ResultShell mode="jot" useCascade={useCascade} dockMode="jot">
      <div className="r-jt">
        <div className="r-jt-tabs">
          <button className={'r-jt-tab' + (tab==='todo'?' on':'')} onClick={() => setTab('todo')}>
            <I name="check-square" size={12}/> To-Do's
          </button>
          <button className={'r-jt-tab' + (tab==='jot'?' on':'')} onClick={() => setTab('jot')}>
            <I name="edit-3" size={12}/> Jots
          </button>
          <span className="r-jt-spacer"/>
          <button className="r-jt-x" title="Close"><I name="x" size={12} stroke={2}/></button>
        </div>
        {tab === 'jot' ? <JotPane/> : <TodoPane/>}
      </div>
    </ResultShell>
  );
}

function JotPane() {
  return (
    <div className="r-jt-body">
      <aside className="r-jt-side">
        <button className="r-jt-cta"><I name="plus" size={12} stroke={2.2}/> Jot Something Down</button>
        <div className="r-jt-filter">
          <button className="on">All Jots</button>
          <button>Tags</button>
        </div>
        <div className="r-jt-list">
          {[
            { ti:"Tribune reporter wants comment on the $19 tier by EOW", when:"Just now", body:"Reporter wants comment by EOW. Suggested redirect to roadmap deck §3.", tags:[['UX & Design','blue'],['Legal','amber']], active:true },
            { ti:"Reka mentioned investor side-letter pushback in 1:1", when:"4 hours ago", body:"Two new investors verbally committed: BlitzScaling…", tags:[['Ideas','blue'],['Fundraising','rose']] },
            { ti:"Idea — weekly pricing-experiment digest", when:"Yesterday", body:"Roll PM, Pricing, and Eng into a single weekly note.", tags:[['Ideas','blue']] },
            { ti:"Active investment closing mechanics — Da…", when:"2 days ago", body:"Need to close mechanics review with Cooley.", tags:[['Legal','amber']] },
          ].map((j, i) => (
            <div key={i} className={'r-jt-item' + (j.active?' on':'')}>
              <div className="r-jt-item-row">
                <span className="r-jt-item-ti">{j.ti}</span>
                <span className="r-jt-item-when">{j.when}</span>
              </div>
              <div className="r-jt-item-body">{j.body}</div>
              <div className="r-jt-item-tags">
                {j.tags.map(([t,c], k) => <span key={k} className={'r-tag c-'+c}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </aside>
      <main className="r-jt-main">
        <input className="r-jt-title" defaultValue="Tribune reporter wants comment on the $19 tier by EOW"/>
        <div className="r-jt-toolbar">
          {['H1','H2','H3','¶','B','I','S'].map(b => <button key={b} className="r-jt-fmt">{b}</button>)}
          <span className="r-jt-fmt-divider"/>
          <button className="r-jt-fmt"><I name="list" size={11}/></button>
          <button className="r-jt-fmt"><I name="list-ordered" size={11}/></button>
          <button className="r-jt-fmt"><I name="image" size={11}/> Image</button>
          <button className="r-jt-fmt"><I name="link" size={11}/> Link</button>
        </div>
        <div className="r-jt-doc">
          <p>Reporter from the Tribune — Marisol Ortega — pinged about the rumored $19/mo tier. Wants comment by EOW.</p>
          <p>Suggested approach: redirect to the roadmap deck §3 (positioning, not price). Loop Reka before responding — she's tracked the press cycle most closely.</p>
          <p>If we comment on price at all, anchor on <em>"investing in the small-team segment"</em> rather than confirming the figure.</p>
        </div>
        <div className="r-jt-tags-row">
          <span className="r-eyebrow">Tags</span>
          {['Product','Ideas','Fundraising','Legal','Customer Ops','Partnerships','Research','Engineering','UX & Design'].map(t => (
            <span key={t} className="r-tag c-ghost">{t}</span>
          ))}
        </div>
        <div className="r-jt-foot">
          <button className="r-jt-btn primary"><I name="save" size={11}/> Save</button>
          <button className="r-jt-btn"><I name="share-2" size={11}/> Share</button>
          <button className="r-jt-btn"><I name="download" size={11}/> Export</button>
          <span className="spacer"/>
          <button className="r-jt-btn danger"><I name="trash-2" size={11}/> Delete</button>
        </div>
      </main>
    </div>
  );
}

function TodoPane() {
  return (
    <div className="r-jt-body">
      <aside className="r-jt-side">
        <button className="r-jt-cta dark"><I name="plus" size={12} stroke={2.2}/> New To-Do</button>
        <div className="r-jt-filter">
          <button className="on">All</button><button>Open</button><button>Done</button><button className="alt">Tags</button>
        </div>
        <div className="r-jt-list compact">
          <div className="r-td-item done"><span className="r-td-check on"><I name="check" size={9} stroke={3}/></span><span className="ti">Email campaigns &amp; interactions</span></div>
          <div className="r-td-item"><span className="r-td-check"/><span className="ti">Review Cooley redlines on Series B</span><span className="r-td-when">Created Today</span></div>
          <div className="r-td-item active"><span className="r-td-check"/><span className="ti">Confirm Plus→Pro grandfather list</span><span className="r-td-when">Created Today</span></div>
          <div className="r-td-item"><span className="r-td-check"/><span className="ti">Draft board concentration write-up</span></div>
          <div className="r-td-item"><span className="r-td-check"/><span className="ti">Follow up with Reka re Tribune call</span></div>
        </div>
      </aside>
      <main className="r-jt-main">
        <input className="r-jt-title" defaultValue="Confirm Plus→Pro grandfather list"/>
        <div className="r-td-meta">
          <label className="r-td-field"><span>Owner</span><span className="val"><I name="user" size={11}/> @reka</span></label>
          <label className="r-td-field"><span>Due</span><span className="val"><I name="calendar" size={11}/> Thu, May 14</span></label>
          <label className="r-td-field"><span>Status</span><span className="val pill"><I name="circle-dot" size={10}/> Open</span></label>
        </div>
        <div className="r-jt-doc">
          <p>Pricing wants the final list of customers to grandfather before comms goes out Thursday. Cross-check with Salesforce (segments: SMB-Plus, EDU-Plus).</p>
          <p>Output: a CSV uploaded to the comms thread by Wed EOD.</p>
        </div>
        <div className="r-jt-tags-row">
          <span className="r-eyebrow">Tags</span>
          <span className="r-tag c-amber">Pricing</span>
          <span className="r-tag c-rose">Fundraising</span>
          <span className="r-tag c-ghost">Customer Ops</span>
          <span className="r-tag c-ghost">+ Add tag</span>
        </div>
        <div className="r-jt-foot">
          <button className="r-jt-btn primary"><I name="save" size={11}/> Save</button>
          <button className="r-jt-btn"><I name="bell" size={11}/> Remind me</button>
          <button className="r-jt-btn"><I name="user-plus" size={11}/> Reassign</button>
          <span className="spacer"/>
          <button className="r-jt-btn danger"><I name="trash-2" size={11}/> Delete</button>
        </div>
      </main>
    </div>
  );
}

function ResultTodo({ useCascade }) {
  // Tab on this artboard starts on To-Do
  const Wrap = () => {
    const [tab, setTab] = rsUseState('todo');
    return (
      <div className="r-jt">
        <div className="r-jt-tabs">
          <button className={'r-jt-tab' + (tab==='todo'?' on':'')} onClick={() => setTab('todo')}>
            <I name="check-square" size={12}/> To-Do's
          </button>
          <button className={'r-jt-tab' + (tab==='jot'?' on':'')} onClick={() => setTab('jot')}>
            <I name="edit-3" size={12}/> Jots
          </button>
          <span className="r-jt-spacer"/>
          <button className="r-jt-x" title="Close"><I name="x" size={12} stroke={2}/></button>
        </div>
        {tab === 'jot' ? <JotPane/> : <TodoPane/>}
      </div>
    );
  };
  return (
    <ResultShell mode="todo" useCascade={useCascade} dockMode="todo">
      <Wrap/>
    </ResultShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 3) BRIEFING — drafting state with sources, then preview
// ─────────────────────────────────────────────────────────────
function ResultBriefing({ useCascade }) {
  return (
    <ResultShell mode="briefing" useCascade={useCascade} dockMode="briefing">
      <div className="r-bf">
        <div className="r-bf-head">
          <div className="r-bf-title">
            <span className="r-bf-status"><span className="dot"/> Drafting briefing</span>
            <h3>Q2 forecast — close the gap</h3>
            <span className="r-bf-meta">From Monday standup · 3 sources · ~12s remaining</span>
          </div>
          <div className="r-bf-progress"><span style={{width:'62%'}}/></div>
        </div>
        <div className="r-bf-cols">
          <div className="r-bf-col">
            <span className="r-eyebrow">Sources pulled</span>
            <div className="r-bf-source"><span className="ic"><I name="mic" size={11}/></span><div><div className="ti">Monday standup transcript</div><div className="sub">14 min · pricing · forecast · pipeline</div></div><span className="ok"><I name="check" size={10} stroke={2.4}/></span></div>
            <div className="r-bf-source"><span className="ic"><I name="database" size={11}/></span><div><div className="ti">CRM — open opportunities</div><div className="sub">42 deals · last 30 days</div></div><span className="ok"><I name="check" size={10} stroke={2.4}/></span></div>
            <div className="r-bf-source"><span className="ic"><I name="git-branch" size={11}/></span><div><div className="ti">Recent decisions</div><div className="sub">Plus tier sunset · Hiring plan</div></div><span className="loading"><span className="sp"/></span></div>
          </div>
          <div className="r-bf-col">
            <span className="r-eyebrow">Outline</span>
            <div className="r-bf-section done"><span className="r-bf-num">1</span><div><div className="ti">Where we are vs plan</div><div className="sub">Revenue running 7% behind plan…</div></div></div>
            <div className="r-bf-section done"><span className="r-bf-num">2</span><div><div className="ti">What's slipping &amp; why</div><div className="sub">Three contracts in legal review…</div></div></div>
            <div className="r-bf-section live"><span className="r-bf-num">3</span><div><div className="ti">Push plan — close mid-market by Friday</div><div className="sub typing">Drafting…</div></div></div>
            <div className="r-bf-section pending"><span className="r-bf-num">4</span><div><div className="ti">Risks &amp; asks</div><div className="sub">Awaiting</div></div></div>
          </div>
        </div>
        <div className="r-bf-foot">
          <button className="r-jt-btn"><I name="pause" size={11}/> Pause drafting</button>
          <button className="r-jt-btn"><I name="settings" size={11}/> Adjust scope</button>
          <span className="spacer"/>
          <button className="r-jt-btn ghost"><I name="eye" size={11}/> Preview as it writes</button>
          <button className="r-jt-btn primary disabled"><I name="check" size={11}/> Open briefing</button>
        </div>
      </div>
    </ResultShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 4) EVENT — calendar peek + agenda list (uses screenshot 4 functionality)
// ─────────────────────────────────────────────────────────────
function ResultEvent({ useCascade }) {
  const dows = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  // May 2026 starts on Friday. Lead with 5 muted days from April.
  const days = [];
  for (let n = 26; n <= 30; n++) days.push({ n, muted: true });
  for (let n = 1; n <= 31; n++) days.push({ n, muted: false });
  while (days.length < 35) days.push({ n: days.length - 5 - 31 + 1, muted: true });
  const today = 12;
  const selected = 14;
  const events = new Set([5, 12, 14, 18, 22]);

  return (
    <ResultShell mode="event" useCascade={useCascade} dockMode="event">
      <div className="r-ev">
        <div className="r-ev-head">
          <div className="r-ev-title">
            <I name="calendar-plus" size={13}/>
            <h3>Board prep read-through</h3>
          </div>
          <span className="r-ev-status"><span className="dot ok"/> Created · added to your calendar</span>
        </div>
        <div className="r-ev-cols">
          <div className="r-ev-cal">
            <div className="r-ev-cal-head">
              <button className="r-ev-nav"><I name="chevron-left" size={12}/></button>
              <select defaultValue="May"><option>May</option></select>
              <select defaultValue="2026"><option>2026</option></select>
              <button className="r-ev-nav"><I name="chevron-right" size={12}/></button>
            </div>
            <div className="r-ev-grid">
              {dows.map((d, i) => <div key={'h'+i} className="dow">{d}</div>)}
              {days.map((d, i) => (
                <div key={i} className={
                  'day' + (d.muted?' muted':'') +
                  (!d.muted && d.n===today?' today':'') +
                  (!d.muted && d.n===selected?' sel':'') +
                  (!d.muted && events.has(d.n)?' has':'')
                }>{d.n}</div>
              ))}
            </div>
          </div>
          <div className="r-ev-agenda">
            <div className="r-eyebrow blue">Thu — May 14, 2026</div>
            <div className="r-ev-item"><span className="ti">Daily Standup</span><span className="when">10:30 AM</span></div>
            <div className="r-ev-item"><span className="ti">Accounting catch-up</span><span className="when">11:45 AM</span></div>
            <div className="r-ev-item primary"><span className="ti"><span className="dot"/>Board prep read-through</span><span className="when">2:00 PM</span></div>
            <div className="r-ev-item"><span className="ti">Chat with Paul</span><span className="when">4:30 PM</span></div>
            <div className="r-ev-attendees">
              <span className="r-eyebrow">Attendees · 4</span>
              <div className="row">
                {['MS','RT','JL','PR'].map((a, i) => <span key={i} className="r-av">{a}</span>)}
                <button className="r-av-add"><I name="plus" size={10} stroke={2.5}/></button>
              </div>
            </div>
          </div>
        </div>
        <div className="r-ev-foot">
          <button className="r-jt-btn"><I name="link-2" size={11}/> Add video link</button>
          <button className="r-jt-btn"><I name="paperclip" size={11}/> Attach agenda</button>
          <button className="r-jt-btn"><I name="bell" size={11}/> Reminder</button>
          <span className="spacer"/>
          <button className="r-jt-btn ghost"><I name="x" size={11}/> Undo</button>
          <button className="r-jt-btn primary"><I name="external-link" size={11}/> Open in calendar</button>
        </div>
      </div>
    </ResultShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 6) SOURCE — attachment picker (link / file / paste / connector)
// ─────────────────────────────────────────────────────────────
function ResultSource({ useCascade }) {
  return (
    <ResultShell mode="source" useCascade={useCascade} dockMode="source">
      <div className="r-sr">
        <div className="r-sr-head">
          <div className="r-sr-title">
            <I name="link" size={13}/>
            <h3>Add a source</h3>
          </div>
          <span className="r-sr-tabs">
            <button className="on">Paste</button>
            <button>Upload</button>
            <button>From email</button>
            <button>Connector</button>
          </span>
        </div>
        <div className="r-sr-paste">
          <div className="r-sr-input">
            <I name="link-2" size={12}/>
            <input defaultValue="https://share.cooley.com/2026-05/series-b-side-letter.pdf"/>
            <span className="r-sr-detected"><I name="check" size={10} stroke={2.4}/> PDF detected</span>
          </div>
        </div>
        <div className="r-sr-preview">
          <div className="r-sr-thumb">
            <div className="r-sr-thumb-head">
              <span className="r-sr-thumb-t">Cooley LLP</span>
              <span className="r-sr-thumb-d">Series B · Side Letter</span>
            </div>
            <div className="r-sr-thumb-lines">
              {[92,88,76,84,80,90,72,86,78,82,70,88,80,76].map((w,i)=> <span key={i} style={{width: w+'%'}}/>)}
            </div>
          </div>
          <div className="r-sr-meta">
            <div className="r-sr-meta-row"><span className="lab">Title</span><input defaultValue="Cooley side-letter — Series B"/></div>
            <div className="r-sr-meta-row"><span className="lab">Tags</span>
              <span className="r-dc-chips">
                <span className="r-tag c-amber">Legal</span>
                <span className="r-tag c-blue">Fundraising</span>
                <span className="r-tag c-ghost">+ Add tag</span>
              </span>
            </div>
            <div className="r-sr-meta-row"><span className="lab">Visibility</span>
              <span className="r-dc-pick"><I name="users-round" size={11}/>Leadership <I name="chevron-down" size={10}/></span>
            </div>
            <div className="r-sr-meta-row"><span className="lab">Indexing</span>
              <span className="r-sr-toggle"><I name="check" size={10} stroke={2.4}/> Make searchable across In Motion</span>
            </div>
          </div>
        </div>
        <div className="r-sr-foot">
          <span className="r-sr-note"><I name="info" size={11}/> Indexed sources can be cited by Briefings and Ask.</span>
          <span className="spacer"/>
          <button className="r-jt-btn"><I name="x" size={11}/> Cancel</button>
          <button className="r-jt-btn primary"><I name="check" size={11}/> Add source</button>
        </div>
      </div>
    </ResultShell>
  );
}

window.ResultAsk      = ResultAsk;
window.ResultJot      = ResultJot;
window.ResultTodo     = ResultTodo;
window.ResultBriefing = ResultBriefing;
window.ResultEvent    = ResultEvent;
window.ResultSource   = ResultSource;
