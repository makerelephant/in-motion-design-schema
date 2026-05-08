// News card — recommendation-first, raised-chip depth.
// Mirrors the email card (tr-*) language exactly so feed cards
// read as one family. Verdict leads; the article (thumbnail + headline +
// source + summary) is the supporting layer below.
//
// Actions (per spec):
//   Share    → primary chip (the verdict's executable form)
//   Dismiss  → neutral chip; removes from feed (Undo offered)
//   Feedback → neutral chip; opens an inline text input + Submit.
//              Feedback teaches the platform — same composer pattern as
//              the email card's reply, so the muscle memory transfers.
//
// Source link stays present as the always-quiet escape hatch back to
// the original article URL.

const { useState: useStateN, useEffect: useEffectN } = React;
const NI = ({ name, size = 13, stroke = 1.7 }) => (
  <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke }}/>
);
function useLuN(deps) {
  useEffectN(() => { if (window.lucide) window.lucide.createIcons(); }, deps);
}

// Posture chips — news has fewer states than email. Plain English.
const N_POSTURE = {
  fresh:    { tag: 'New',      accent: '#1F6FEB' },
  shared:   { tag: 'Shared',   accent: '#2F6B4E' },
  feedback: { tag: 'Feedback sent', accent: '#6E36B5' },
  dismissed:{ tag: 'Dismissed',accent: '#3E4C60' },
};

// ============================================================
// NewsCard — single card, three actions, expandable article
// ============================================================
function NewsCard({ data }) {
  const [removed, setRemoved] = useStateN(false);
  const [open, setOpen] = useStateN(false);
  const [feedbackOpen, setFeedbackOpen] = useStateN(false);
  const [feedback, setFeedback] = useStateN('');
  const [sendState, setSendState] = useStateN('idle'); // idle | sending | error
  const [postState, setPostState] = useStateN(data.state || 'fresh');
  // Verdict is the LLM's inferential summary of the article — paired with
  // the action, not separate from it. Falls back to the article's "why"
  // when no explicit verdict was generated.
  const [postVerdict, setPostVerdict] = useStateN(data.verdict || data.why);

  useLuN([removed, open, feedbackOpen, sendState, postState]);

  if (removed) return <NRemoved onUndo={() => setRemoved(false)}/>;

  const p = N_POSTURE[postState] || N_POSTURE.fresh;

  const handleShare = () => {
    setPostState('shared');
    setPostVerdict('You shared this article.');
  };
  const handleDismiss = () => setRemoved(true);
  const handleFeedbackOpen = () => setFeedbackOpen(true);
  const handleFeedbackSubmit = () => {
    setSendState('sending');
    setTimeout(() => {
      setSendState('idle');
      setFeedbackOpen(false);
      setFeedback('');
      setPostState('feedback');
      setPostVerdict('Thanks — feedback noted. We\u2019ll tune what we surface here.');
    }, 800);
  };

  return (
    <article className="tr-card" style={{ '--tr-accent': p.accent }}>
      {/* Header: state chip + tool/source + timestamp + remove */}
      <header className="tr-header">
        <span className="tr-state-chip" data-state={postState}>{p.tag}</span>
        <span className="tr-header-tool">
          <NI name="newspaper" size={11} stroke={1.9}/>
          <span>{data.tool}</span>
        </span>
        <span className="tr-header-when">{data.when}</span>
        <button className="tr-x" onClick={() => setRemoved(true)} title="Remove from feed">
          <NI name="x" size={14} stroke={2}/>
        </button>
      </header>

      {/* Verdict — why this matters to you */}
      <div className="tr-verdict">
        <p className="tr-verdict-text">{postVerdict}</p>
      </div>

      {/* Action row: Share (primary) · Dismiss · Feedback · Source */}
      <div className="tr-chip-cluster">
        <div className="tr-actions">
          {postState !== 'shared' && postState !== 'feedback' && (
            <button className="tr-btn tr-btn-primary" onClick={handleShare}>
              <NI name="share-2" size={11} stroke={2.2}/> {data.shareLabel || 'Share'}
            </button>
          )}
          <button className="tr-btn tr-btn-neutral" onClick={handleDismiss}>
            <NI name="x" size={11} stroke={2}/> Dismiss
          </button>
          <button className="tr-btn tr-btn-neutral" onClick={handleFeedbackOpen}>
            <NI name="message-square" size={11} stroke={2}/> Feedback
          </button>
          <a className="tr-source-link" href={data.url || '#'} onClick={(e) => e.preventDefault()}>
            <span>Source</span>
            <NI name="arrow-up-right" size={10} stroke={1.9}/>
          </a>
        </div>
      </div>

      {/* Feedback composer — same pattern as the email card's reply */}
      {feedbackOpen && (
        <div className="tr-composer">
          <div className="tr-composer-head">
            <NI name="message-square" size={11} stroke={2}/>
            <span>Tell us what's off about this story</span>
            <span className="tr-composer-meta">Trains your feed</span>
          </div>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Not relevant, wrong angle, low signal — anything you'd flag…"
            disabled={sendState === 'sending'}
          />
          {sendState === 'error' && (
            <div className="tr-composer-error">
              <NI name="alert-triangle" size={11} stroke={2}/>
              <span>Couldn't submit. Try again.</span>
            </div>
          )}
          <div className="tr-composer-foot">
            <button
              className="tr-btn tr-btn-neutral"
              onClick={() => { setFeedbackOpen(false); setFeedback(''); setSendState('idle'); }}
              disabled={sendState === 'sending'}
            >Cancel</button>
            <button
              className="tr-btn tr-btn-primary"
              disabled={!feedback.trim() || sendState === 'sending'}
              onClick={handleFeedbackSubmit}
            >
              {sendState === 'sending' ? 'Submitting…' : 'Submit feedback'}
            </button>
          </div>
        </div>
      )}

      {/* Article line: thumbnail + headline + source + preview, expandable */}
      <button className="tr-line nc-line" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <NewsThumb data={data}/>
        <div className="tr-line-main nc-line-main">
          <div className="nc-line-source">
            <span className="nc-line-domain">{data.domain}</span>
            {data.author && <><span className="nc-line-dot">·</span><span className="nc-line-author">{data.author}</span></>}
          </div>
          <span className="tr-line-title">{data.title}</span>
          {!open && <span className="tr-line-preview">{data.preview}</span>}
        </div>
        <NI name={open ? 'chevron-up' : 'chevron-down'} size={12} stroke={1.9}/>
      </button>

      {open && <NewsDetail data={data}/>}
    </article>
  );
}

// Thumbnail — striped placeholder unless an image url is provided.
// We never fabricate the article photo; the placeholder calls out
// what should be dropped in.
function NewsThumb({ data }) {
  if (data.image) {
    return <div className="nc-thumb" style={{ backgroundImage: `url(${data.image})` }}/>;
  }
  return (
    <div className="nc-thumb nc-thumb-placeholder" aria-hidden="true">
      <span>article photo</span>
    </div>
  );
}

function NewsDetail({ data }) {
  return (
    <div className="tr-detail nc-detail">
      <p className="nc-summary">{data.summary}</p>
      {data.bullets && data.bullets.length > 0 && (
        <ul className="nc-bullets">
          {data.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      )}
    </div>
  );
}

function NRemoved({ onUndo }) {
  return (
    <div className="t-removed"><span>Dismissed — won't show again</span><button onClick={onUndo}>Undo</button></div>
  );
}

// ============================================================
// Sample news cards — original content, no copyrighted source
// or branded look. Realistic to MiM's youth-sports beat without
// reproducing any specific outlet's UI.
// ============================================================
const N_CARDS = [
  {
    state: 'fresh', when: '34 minutes ago', tool: 'News Gopher',
    domain: 'youthsportsindustry.example',
    author: 'Industry desk',
    title: '$250M soccer training complex opens in Atlanta with youth tournaments on the calendar',
    preview: 'New national-scale facility in Fayette County is already booking weekend tournament play — relevant to clubs sizing up regional travel circuits.',
    verdict: 'A top-three Southeast youth venue is now booking multi-weekend club blocks — direct supply pressure on two of your active customers in the corridor.',
    summary: 'A new $250M national soccer training center opened in Fayette County, Georgia, with youth tournaments already scheduled into the spring calendar. The site adds material capacity to the Southeast circuit and is being marketed at club programs sizing up regional travel play.',
    bullets: [
      'Capacity puts it among the top three Southeast youth venues by field count.',
      'Booking model favors multi-weekend club blocks over one-off rentals.',
      'Two MiM customers are already on the early-access list.',
    ],
    why: 'You flagged "Southeast travel infrastructure" as a watch topic last month, and two active Pipelines customers operate in this corridor.',
    shareLabel: 'Share with Reka',
    url: '#',
  },
  {
    state: 'fresh', when: '2 hours ago', tool: 'News Gopher',
    domain: 'sportsbusiness.example',
    author: 'Mara Quinn',
    title: 'Travel-team participation up 8% YoY — first growth quarter since 2022',
    preview: 'Sample of 1,800 clubs shows the rebound is concentrated in 9–13 age bracket. Pricing power follows participation; renewal conversations should anchor here.',
    verdict: 'First volume-led growth quarter in two years, all in the 9–13 bracket — the data point that unblocks your Thursday pricing committee.',
    summary: 'Travel-team participation rose 8% year over year in the most recent quarter, the first growth quarter since 2022. The rebound is concentrated in the 9–13 age bracket; older brackets remain flat or down.',
    bullets: [
      'First positive YoY quarter in eight quarters.',
      '9–13 bracket drove ~70% of the lift.',
      'Pricing remained flat across the sample — volume, not rate.',
    ],
    why: 'This is the data point that unblocks the Plus → Pro grandfather conversation. Worth folding into the Thursday pricing committee deck.',
    shareLabel: 'Share with pricing',
    url: '#',
  },
  {
    state: 'fresh', when: '5 hours ago', tool: 'News Gopher',
    domain: 'localfields.example',
    title: 'Two midwest leagues consolidate registration platforms after roster-data breach',
    preview: 'Both leagues moved off legacy registration tools after a credential leak exposed minor PII. Inbound interest for compliant alternatives is up.',
    verdict: 'A breach just displaced the registration vendor used by three of your active prospects — your audit-trail + SSO story is the wedge.',
    summary: 'Two midwest youth leagues announced they are consolidating onto new registration platforms following a third-party credential leak that exposed minor-athlete PII. Both leagues cited audit-trail and SSO requirements that their previous tools couldn\u2019t meet.',
    bullets: [
      'Trigger was a vendor-side credential leak, not the leagues themselves.',
      'Audit-trail + SSO cited as the gating requirements.',
      'Three Pipelines prospects share the displaced vendor.',
    ],
    why: 'Three of your active Pipelines prospects use the same vendor that\u2019s being displaced. A short outreach with the audit-trail spec sheet is the obvious next move.',
    shareLabel: 'Draft outreach',
    url: '#',
  },
  {
    state: 'feedback', when: 'Yesterday', tool: 'News Gopher',
    domain: 'collegerecruit.example',
    author: 'Jordan Wells',
    title: 'NCAA D1 commitment timing pushes earlier — sophomore-year offers up 22%',
    preview: 'Earlier offer windows pull recruiting workflows down to club level. Most clubs aren\u2019t set up to handle the comms volume that comes with it.',
    verdict: 'Earlier offers shift recruiting workload onto club DOCs — a parent-comms tooling gap your roadmap already addresses.',
    summary: 'D1 commitment timing continues to compress, with sophomore-year offers up 22% year over year. The shift pushes recruiting comms further down to the club level, where most operations aren\u2019t set up to handle the volume.',
    bullets: [
      'Sophomore offers up 22% YoY.',
      'Pressure lands on club directors of coaching, not on schools.',
      'Tooling gap is in parent comms, not in athlete tracking.',
    ],
    why: 'You marked recruiting-adjacent stories as low signal last month, but flagged this one for context.',
    shareLabel: 'Share with Walt',
    url: '#',
  },
];

function NewsCardsShowcase() {
  useLuN([]);
  return (
    <div className="t-showcase">
      <div className="t-showcase-head">
        <div className="t-showcase-title">News card — recommendation-first</div>
        <div className="t-showcase-sub">Same depth language as the email card. Verdict leads; the article is the supporting layer below. Three actions: Share (verdict in executable form), Dismiss (removes from feed), Feedback (opens an inline composer that teaches the platform what to surface next time). One quiet Source link as the always-present escape hatch.</div>
      </div>

      <div className="t-variant">
        <div className="t-grid">
          {N_CARDS.map((c, i) => <NewsCard key={i} data={c}/>)}
        </div>
      </div>
    </div>
  );
}

// Expanded showcase — open state, feedback composer open at the same time.
function NewsCardExpandedShowcase() {
  useLuN([]);
  const data = N_CARDS[2]; // breach-displacement story — most action-rich
  const [feedback, setFeedback] = useStateN('The vendor-displacement angle is right, but please weight breach-driven stories higher when three or more Pipelines prospects share the displaced vendor.');
  return (
    <div className="t-showcase">
      <div className="t-showcase-head">
        <div className="t-showcase-title">News card — fully expanded</div>
        <div className="t-showcase-sub">Article opened, feedback composer open. Same depth as the compact card; only the chip cluster is raised, the article body is flat type below the action row.</div>
      </div>
      <div className="t-expanded-frame">
        <NewsCardExpandedStatic data={data} feedback={feedback} setFeedback={setFeedback}/>
      </div>
    </div>
  );
}

// Static expanded variant — every behavior visible at once.
function NewsCardExpandedStatic({ data, feedback, setFeedback }) {
  useLuN([feedback]);
  const p = N_POSTURE.fresh;
  return (
    <article className="tr-card tr-card-expanded" style={{ '--tr-accent': p.accent }}>
      <header className="tr-header">
        <span className="tr-state-chip">{p.tag}</span>
        <span className="tr-header-tool">
          <NI name="newspaper" size={11} stroke={1.9}/>
          <span>{data.tool}</span>
        </span>
        <span className="tr-header-when">{data.when}</span>
        <button className="tr-x" title="Remove from feed"><NI name="x" size={14} stroke={2}/></button>
      </header>

      <div className="tr-verdict">
        <p className="tr-verdict-text">{data.verdict || 'Three of your active Pipelines prospects use the displaced vendor — short outreach is the obvious next move.'}</p>
      </div>

      <div className="tr-chip-cluster">
        <div className="tr-actions">
          <button className="tr-btn tr-btn-primary"><NI name="share-2" size={11} stroke={2.2}/> {data.shareLabel}</button>
          <button className="tr-btn tr-btn-neutral"><NI name="x" size={11} stroke={2}/> Dismiss</button>
          <button className="tr-btn tr-btn-neutral"><NI name="message-square" size={11} stroke={2}/> Feedback</button>
          <a className="tr-source-link" href="#" onClick={(e) => e.preventDefault()}>
            <span>Source</span>
            <NI name="arrow-up-right" size={10} stroke={1.9}/>
          </a>
        </div>
      </div>

      <div className="tr-composer">
        <div className="tr-composer-head">
          <NI name="message-square" size={11} stroke={2}/>
          <span>Tell us what's off about this story</span>
          <span className="tr-composer-meta">Trains your feed</span>
        </div>
        <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)}/>
        <div className="tr-composer-foot">
          <button className="tr-btn tr-btn-neutral">Cancel</button>
          <button className="tr-btn tr-btn-primary">Submit feedback</button>
        </div>
      </div>

      <div className="tr-line nc-line" aria-expanded="true">
        <NewsThumb data={data}/>
        <div className="tr-line-main nc-line-main">
          <div className="nc-line-source">
            <span className="nc-line-domain">{data.domain}</span>
          </div>
          <span className="tr-line-title">{data.title}</span>
        </div>
        <NI name="chevron-up" size={12} stroke={1.9}/>
      </div>
      <NewsDetail data={data}/>
    </article>
  );
}

Object.assign(window, { NewsCard, NewsCardsShowcase, NewsCardExpandedShowcase });
