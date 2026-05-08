// Lightweight Main Feed backdrop — frozen, just for context behind the prompt.
// Uses Lucide via CDN (already loaded in index.html).

const Icon = ({ name, size = 16, stroke = 1.6, color }) => (
  <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke, color: color || 'currentColor' }} />
);

function FeedBackdrop({ activeTab = 'feed', railMode = 'minimum' }) {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [activeTab, railMode]);
  const dows = ['M','T','W','T','F','S','S'];
  const days = [];
  const lead = 2;
  for (let i = 0; i < lead; i++) days.push({ n: 30 + i - lead + 1, muted: true });
  for (let n = 1; n <= 30; n++) days.push({ n, muted: false });
  while (days.length < 35) days.push({ n: days.length - lead - 30 + 1, muted: true });
  const today = 16;
  const events = new Set([16, 18, 21, 24]);

  return (
    <div className="feed-backdrop">
      <div className="bd-header">
        <div style={{display:'flex', alignItems:'center', gap: 14, flexShrink: 0}}>
          <div className="bd-lockup">
            <img src="assets/in-motion-mark.png" alt="In Motion"/>
            <span className="word">INMOTION</span>
          </div>
          <span className="bd-greet">Hola 👋 Mark — your MiM office</span>
        </div>
        <div className="bd-kpi">
          {[
            { l: 'GMV', v: '$1,400', c: 'Cumulative Revenue' },
            { l: 'Margin', v: '$130', c: 'Gross Margin' },
            { l: 'AOV', v: '$43.40', c: 'Avg order value' },
            { l: 'Drops', v: '1,522', c: 'Pages Created' },
            { l: 'Camp.', v: '78', c: 'Campaigns' },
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
        <MinimalRail railMode={railMode}/>
        <main className="bd-main no-tabs">
          <div className="bd-feed">
            <div>
              <div className="bd-col-head"><span>Today · 3 items</span><span className="more">14 More →</span></div>
              <Card initials="MS" who="Auto · Monday standup" when="2 min ago" stat={{kind:'ok',label:'Replied'}}
                    title="Q2 forecast — close the gap" body="Revenue running ~7% behind plan. Team aligned on a push to close mid-market pipeline by Friday."
                    foot={<><span className="bd-due">Due 4.15</span><span className="bd-tag">Strategy</span><span className="bd-tag">Finance</span></>}/>
              <Card initials="MS" who="Jot · Mark Slater" when="14 min ago" stat={{kind:'warn',label:'Forwarded'}}
                    title="Press call — Tribune asks about pricing" body="Reporter wants comment on the rumored $19/mo tier by EOW."
                    foot={<><span className="bd-due bad">Due Soon</span><span className="bd-tag">Engage</span></>}/>
            </div>
            <div>
              <div className="bd-col-head"><span>Decision queue · 2 items</span><span className="more">8 More →</span></div>
              <Card initials="AC" who="Signal · CRM" when="32 min ago" stat={{kind:'ok',label:'Won'}}
                    title="Acme renewed at 1.4×" body="CSM logged a multi-year extension with seat expansion at $312K ACV."
                    foot={<><span className="bd-tag">Sales</span></>}/>
              <Card initials="BD" who="Event · Calendar" when="2 hrs ago" stat={{kind:'warn',label:'Slides pending'}}
                    title="Board prep — Tuesday 2pm" body="Three open threads: cash runway, hiring plan, customer concentration write-up."
                    foot={<><span className="bd-due">Due 4.21</span><span className="bd-tag">Strategy</span></>}/>
            </div>
            <div className="bd-rail">
              <div className="panel bd-jt-panel">
                <div className="bd-jt-tabs">
                  <span className="bd-jt-tab"><Icon name="check-square" size={11}/>To-Dos</span>
                  <span className="bd-jt-tab on"><Icon name="edit-3" size={11}/>Jots</span>
                </div>
                <div className="bd-jt-rows">
                  <div className="bd-jt-row">
                    <Icon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Thoughts on how to implement a harness s…</span>
                    <span className="when">Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <Icon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Get back to wayne on Wayne's world or ot…</span>
                    <span className="bd-jt-tag c-blue">Ideas</span>
                    <span className="bd-jt-tag c-rose">Fundraising</span>
                    <span className="when">Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <Icon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Active investment closing mechanics — Da…</span>
                    <span className="when">Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <Icon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Thoughts on how to implement a harness s…</span>
                    <span className="bd-jt-tag c-blue">UX &amp; Design</span>
                    <span className="bd-jt-tag c-amber">Legal</span>
                    <span className="when">Today</span>
                  </div>
                </div>
                <div className="bd-jt-foot"><span className="bd-jt-more">14 More →</span></div>
              </div>
              <div className="panel">
                <div className="panel-head">
                  <div className="left"><Icon name="calendar" size={14}/><span>April</span></div>
                  <Icon name="chevron-right" size={14} color="var(--fg-3)"/>
                </div>
                <div className="bd-cal-grid">
                  {dows.map((d, i) => <div key={'h'+i} className="bd-cal-dow">{d}</div>)}
                  {days.map((d, i) => (
                    <div key={i} className={'bd-cal-day' + (d.muted?' muted':'') + (!d.muted && d.n===today?' today':'') + (!d.muted && events.has(d.n)?' has':'')}>{d.n}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function Card({ initials, who, when, stat, title, body, foot }) {
  return (
    <div className="bd-card">
      <div className="row">
        <div className="av">{initials}</div>
        <div className="meta">
          <span className="who">{who}</span>
          <span className="when">{when}</span>
        </div>
        {stat && <span className={`stat ${stat.kind}`}>{stat.label}</span>}
      </div>
      <div className="ti">{title}</div>
      <div className="bo">{body}</div>
      <div className="foot">{foot}</div>
    </div>
  );
}

// Rail — unified vertical sections. Two modes presented as accordion groups:
// In Motion (Signals/Workstream/Engine Room — read/write/tune) and
// Made In Motion (Pipelines/Channels/Surfaces/Utilities — prepare/deliver/convert/operate).
// One mode open at a time. Capture lives in the dock — not the rail.
function MinimalRail({ railMode = 'minimum', active = 'signals', subActive = null }) {
  // Default open mode: whichever contains the active item.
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
  const mimSubs = {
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

  const Group = ({ k, icon, label, tag, subs }) => {
    const isActive = active === k;
    return (
      <div className={`mr-rail-group ${isActive ? 'on' : ''}`}>
        <div className={`mr-rail-item ${isActive ? 'on' : ''}`}>
          <i data-lucide={icon} style={{width:15,height:15,strokeWidth:1.7}}/>
          <span>{label}</span>
          {tag && <span className="mr-rail-tag">{tag}</span>}
          {k === 'engine' && <span className="mr-rail-dot" title="3 pending approvals"/>}
        </div>
        {isActive && subs.length > 0 && (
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
              <Group k="signals" icon="radio" label="Signals" subs={imSubs.signals}/>
              <Group k="workstream" icon="layers" label="Workstream" subs={imSubs.workstream}/>
              <Group k="engine" icon="cpu" label="Engine Room" subs={imSubs.engine}/>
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
              <Group k="pipelines" icon="git-branch" label="Pipelines" subs={mimSubs.pipelines}/>
              <Group k="channels" icon="send" label="Channels" subs={mimSubs.channels}/>
              <Group k="surfaces" icon="layout" label="Surfaces" subs={mimSubs.surfaces}/>
              <Group k="utilities" icon="package" label="Utilities" subs={mimSubs.utilities}/>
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

window.MinimalRail = MinimalRail;
window.FeedBackdrop = FeedBackdrop;
window.BackdropIcon = Icon;
