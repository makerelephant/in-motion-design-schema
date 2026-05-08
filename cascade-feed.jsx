// Two-column cascading feed — many cards down vertically, with confirmation update
// rows mixed in. This is the realistic Main Feed shape behind the input container.

const FEED_LEFT = [
  { kind:'update', who:'You', when:'just now',
    text:"Jotted: \"Tribune reporter wants comment on the $19 tier by EOW\" — saved as Briefing draft", tag:'jot' },
  { kind:'briefing', initials:'MS', who:'Auto · Monday standup', when:'2 min ago', stat:{kind:'ok',label:'Replied'},
    title:'Q2 forecast — close the gap',
    body:'Revenue running ~7% behind plan. Team aligned on a push to close mid-market pipeline by Friday — flagging two contracts for legal review.',
    foot:[{kind:'due',label:'Due 4.15'},{kind:'tag',label:'Strategy'},{kind:'tag',label:'Finance'}] },
  { kind:'jot', initials:'MS', who:'Jot · Mark Slater', when:'14 min ago', stat:{kind:'warn',label:'Forwarded'},
    title:'Press call — Tribune asks about pricing',
    body:'Reporter wants comment on the rumored $19/mo tier by EOW. Suggested: redirect to roadmap deck §3.',
    foot:[{kind:'due-bad',label:'Due Soon'},{kind:'tag',label:'Engage'},{kind:'tag',label:'PR'}] },
  { kind:'update', who:'In Motion', when:'1 hr ago',
    text:"Created To-Do: \"Review Cooley redlines\" · Due Fri Apr 18 · @you", tag:'todo' },
  { kind:'todo', initials:'JL', who:'Assigned to you', when:'1 hr ago', stat:{kind:'info',label:'In progress'},
    title:'Review Series B legal package',
    body:'Three redlines from Cooley to confirm before Friday signing — investor side letter, ROFR carve-out, and the ESOP refresh.',
    foot:[{kind:'due',label:'Due 4.18'},{kind:'tag',label:'Finance'},{kind:'tag',label:'Legal'}] },
  { kind:'briefing', initials:'RT', who:'Briefing · Reka T.', when:'Yesterday', stat:{kind:'ok',label:'Sent'},
    title:'Hiring plan — Q2 revision',
    body:'Trimmed three roles, added two senior eng. Updated runway impact to 14 months at current burn.',
    foot:[{kind:'tag',label:'People'},{kind:'tag',label:'Finance'}] },
  { kind:'todo', initials:'MS', who:'Assigned to you', when:'2 days ago', stat:{kind:'info',label:'In progress'},
    title:'Confirm Plus → Pro grandfather list',
    body:'Pricing wants the final list of customers to grandfather before comms goes out Thursday.',
    foot:[{kind:'due',label:'Due 4.17'},{kind:'tag',label:'Pricing'}] },
];

const FEED_RIGHT = [
  { kind:'signal', initials:'AC', who:'Signal · CRM', when:'32 min ago', stat:{kind:'ok',label:'Won'},
    title:'Customer signal — Acme renewed at 1.4×',
    body:'CSM logged a multi-year extension with seat expansion at $312K ACV. Customer cited the new Briefings export as the deciding factor.',
    foot:[{kind:'tag',label:'Sales'}] },
  { kind:'update', who:'In Motion', when:'1 hr ago',
    text:"Decision \"Sunset the Plus tier\" drafted — awaiting CEO sign-off", tag:'decision' },
  { kind:'event', initials:'BD', who:'Event · Calendar', when:'2 hrs ago', stat:{kind:'warn',label:'Slides pending'},
    title:'Board prep — Tuesday 2pm',
    body:'Three open threads: cash runway by month, hiring plan revision, and the customer concentration write-up. Slides due Monday EOD.',
    foot:[{kind:'due',label:'Due 4.21'},{kind:'tag',label:'Strategy'}] },
  { kind:'decision', initials:'PR', who:'Decision · Pricing', when:'Yesterday', stat:{kind:'info',label:'Awaiting sign-off'},
    title:'Decision — sunset the Plus tier',
    body:'Pricing committee agreed to fold Plus into Pro starting Q3. Comms plan and grandfather list both drafted.',
    foot:[{kind:'tag',label:'Strategy'},{kind:'tag',label:'Product'}] },
  { kind:'signal', initials:'CN', who:'Signal · Slack', when:'Yesterday', stat:{kind:'warn',label:'Needs reply'},
    title:'Customer signal — churn risk at Northwind',
    body:'CSM flagged a tone shift in the renewal thread. Decision-maker pushing back on seat expansion price.',
    foot:[{kind:'tag',label:'Sales'},{kind:'tag',label:'Risk'}] },
  { kind:'update', who:'You', when:'2 days ago',
    text:"Added Source: \"Cooley side-letter.pdf\" indexed in 12s · tagged Legal", tag:'source' },
  { kind:'event', initials:'EV', who:'Event · Calendar', when:'2 days ago', stat:{kind:'info',label:'Confirmed'},
    title:'Pricing committee — Thursday 30 min',
    body:'Walk through the Plus → Pro grandfather list and finalize comms wording before launch.',
    foot:[{kind:'due',label:'Due 4.18'},{kind:'tag',label:'Pricing'}] },
];

function CascadeFeed({ railMode = 'minimum' }) {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, [railMode]);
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
            { l:'GMV', v:'$1,400', c:'Cumulative Revenue' },
            { l:'Margin', v:'$130', c:'Gross Margin' },
            { l:'AOV', v:'$43.40', c:'Avg order value' },
            { l:'Drops', v:'1,522', c:'Pages Created' },
            { l:'Camp.', v:'78', c:'Campaigns' },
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
          <div className="bd-feed cascade">
            <div>
              <div className="bd-col-head"><span>Today &nbsp;·&nbsp; 7 items</span><span className="more">14 More →</span></div>
              {FEED_LEFT.map((it, i) => it.kind === 'update'
                ? <UpdateRow key={i} item={it}/>
                : <CascadeCard key={i} item={it}/>)}
            </div>
            <div>
              <div className="bd-col-head"><span>Decision queue &nbsp;·&nbsp; 6 items</span><span className="more">8 More →</span></div>
              {FEED_RIGHT.map((it, i) => it.kind === 'update'
                ? <UpdateRow key={i} item={it}/>
                : <CascadeCard key={i} item={it}/>)}
            </div>
            <div className="bd-rail">
              <div className="panel bd-jt-panel">
                <div className="bd-jt-tabs">
                  <span className="bd-jt-tab"><BackdropIcon name="check-square" size={11}/>To-Dos</span>
                  <span className="bd-jt-tab on"><BackdropIcon name="edit-3" size={11}/>Jots</span>
                </div>
                <div className="bd-jt-rows">
                  <div className="bd-jt-row">
                    <BackdropIcon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Thoughts on how to implement a harness s…</span>
                    <span className="when">Created Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <BackdropIcon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Get back to wayne on Wayne's world or ot…</span>
                    <span className="bd-jt-tag c-blue">Ideas</span>
                    <span className="bd-jt-tag c-rose">Fundraising</span>
                    <span className="when">Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <BackdropIcon name="edit-3" size={11} color="var(--fg-3)"/>
                    <span className="ti">Active investment closing mechanics — Da…</span>
                    <span className="when">Today</span>
                  </div>
                  <div className="bd-jt-row">
                    <BackdropIcon name="edit-3" size={11} color="var(--fg-3)"/>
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
                  <div className="left"><BackdropIcon name="calendar" size={14}/><span>April</span></div>
                  <BackdropIcon name="chevron-right" size={14} color="var(--fg-3)"/>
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

function CascadeCard({ item }) {
  const { initials, who, when, stat, title, body, foot } = item;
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
      <div className="foot">
        {foot && foot.map((f, i) => {
          if (f.kind === 'due')     return <span key={i} className="bd-due">{f.label}</span>;
          if (f.kind === 'due-bad') return <span key={i} className="bd-due bad">{f.label}</span>;
          return <span key={i} className="bd-tag">{f.label}</span>;
        })}
      </div>
    </div>
  );
}

const UPDATE_ICON = { jot:'edit-3', todo:'check-square', briefing:'file-text', event:'calendar-plus', decision:'git-branch', source:'link' };
function UpdateRow({ item }) {
  const ic = UPDATE_ICON[item.tag] || 'sparkles';
  return (
    <div className={'update-row tag-' + item.tag}>
      <span className="ic"><BackdropIcon name={ic} size={12}/></span>
      <span className="text"><span className="who">{item.who}</span> · {item.text}</span>
      <span className="when">{item.when}</span>
      <button className="undo">Undo</button>
    </div>
  );
}

window.CascadeFeed = CascadeFeed;
