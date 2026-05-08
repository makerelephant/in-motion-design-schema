// Left menu — Loop ↔ Commercial proposal (v2, post-collapse).
// Briefings and Intelligence collapse into the feed; the rail is now five items.
// This file owns the explainer artboards (the wall + before/after) and thin wrappers
// that drop the actual FeedBackdrop / CascadeFeed under the new rail.

const LMIcon = ({ name, size = 16, stroke = 1.6, color }) => (
  <i data-lucide={name} style={{ width: size, height: size, strokeWidth: stroke, color: color || 'currentColor' }} />
);

// ─────────────────────────────────────────────────────────────────────────
//  THIN WRAPPERS — render the real feed under the new rail
// ─────────────────────────────────────────────────────────────────────────

function LoopFeed({ railMode = 'minimum', cascade = false }) {
  // Both feed components now read the new rail via window.MinimalRail.
  return cascade ? <CascadeFeed railMode={railMode}/> : <FeedBackdrop railMode={railMode}/>;
}

// Commercial mode — empty stub on the other side of the wall, kept compact.
function CommercialStub() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div className="lm-stage commercial">
      <div className="lm-topbar">
        <div className="lm-topbar-lockup">
          <img src="assets/in-motion-mark.png" alt="In Motion"/>
          <span className="word">INMOTION</span>
        </div>
        <div className="lm-topbar-mode commercial">
          <LMIcon name="briefcase" size={11}/>
          <span>Commercial · system of truth + outbound</span>
        </div>
        <div className="lm-topbar-spacer"/>
        <div className="lm-topbar-greet">Hola 👋 Mark</div>
      </div>
      <div className="lm-empty-state">
        <div className="lm-empty-mark">
          <LMIcon name="briefcase" size={28} stroke={1.5}/>
        </div>
        <div className="lm-empty-eyebrow">Commercial mode · stub</div>
        <h2>The other side of the wall</h2>
        <p>This workspace will hold the customer-facing product: the CRM (Pipelines), the surfaces customers interact with, the channels we publish through, and the generic utilities we ship — including the league scheduler. Built after the Loop is humming.</p>
        <div className="lm-empty-grid">
          <CommercialStubCard icon="git-branch" label="Pipelines"
            items="Organizations · People · Goals · Campaigns · Opportunities · Workflows"/>
          <CommercialStubCard icon="layout" label="Surfaces"
            items="Web/mobile apps · Prompts &amp; widgets · APIs · Messaging tools"/>
          <CommercialStubCard icon="send" label="Channels"
            items="Newsletters · Landing pages · Forms · Events · Email/messaging"/>
          <CommercialStubCard icon="package" label="Utilities"
            items="League scheduler · Rosters · Standings · Registration &amp; payments"/>
        </div>
      </div>
    </div>
  );
}

function CommercialStubCard({ icon, label, items }) {
  return (
    <div className="lm-stub-card">
      <div className="lm-stub-card-head">
        <LMIcon name={icon} size={14}/>
        <span>{label}</span>
      </div>
      <div className="lm-stub-card-body">{items}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
//  COMPARISON — current rail vs proposed rail (slimmer)
// ─────────────────────────────────────────────────────────────────────────

function MenuComparison() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div className="lm-compare">
      <div className="lm-compare-col current">
        <div className="lm-compare-head">
          <span className="lm-compare-eyebrow">CURRENT (in code)</span>
          <h3>Workspaces + Library</h3>
          <p className="lm-compare-sub">Eight items mixing personal capture, content collections, and operator machinery. Inner tab bar duplicates rail entries. "Engage" doing four jobs. The feed competes with siblings instead of being home.</p>
        </div>
        <div className="lm-compare-rail">
          <div className="lm-compare-section">
            <div className="lm-compare-label">Workspaces</div>
            <CompareItem icon="bring-to-front" label="Motion"/>
            <CompareItem icon="rocket" label="Execution"/>
            <CompareItem icon="users" label="Engage" issue="ambiguous"/>
            <CompareItem icon="bar-chart-3" label="Market"/>
          </div>
          <div className="lm-compare-section">
            <div className="lm-compare-label">Library</div>
            <CompareItem icon="file-text" label="Briefings" count="14" issue="belongs in feed"/>
            <CompareItem icon="check-square" label="To-Dos" count="6" issue="capture, not nav"/>
            <CompareItem icon="edit-3" label="Jots" issue="capture, not nav"/>
            <CompareItem icon="cpu" label="Engine Room" issue="plumbing, not content"/>
          </div>
        </div>
        <div className="lm-compare-issues">
          <div className="lm-issue-row"><span className="x">×</span>Phases of the loop exposed as destinations</div>
          <div className="lm-issue-row"><span className="x">×</span>Capture verbs surfaced as tabs (founder doesn't browse jots)</div>
          <div className="lm-issue-row"><span className="x">×</span>Operator plumbing co-located with content</div>
          <div className="lm-issue-row"><span className="x">×</span>No visible wall between internal &amp; commercial</div>
        </div>
      </div>

      <div className="lm-compare-arrow">
        <LMIcon name="arrow-right" size={20} color="var(--brand)"/>
      </div>

      <div className="lm-compare-col proposed">
        <div className="lm-compare-head">
          <span className="lm-compare-eyebrow on">PROPOSED</span>
          <h3>In&nbsp;Motion · three verbs</h3>
          <p className="lm-compare-sub">Three verbs in loop order: <strong>Signals</strong> (what the model surfaces) → <strong>Workstream</strong> (what the CEO writes back) → <strong>Engine Room</strong> (the brain that keeps both honest). Capture lives in the dock; the rail peeks Workstream's open pile.</p>
        </div>
        <div className="lm-compare-pair">
          <div className="lm-compare-mini">
            <div className="lm-compare-mini-head loop">
              <LMIcon name="orbit" size={11}/>
              <span>In Motion</span>
            </div>
            <div className="lm-mini-home">
              <LMIcon name="radio" size={13}/>
              <span>Signals</span>
              <span className="home-tag">read</span>
            </div>
            <CompareItem icon="layers" label="Workstream" note="jots · reports · presentations"/>
            <CompareItem icon="cpu" label="Engine Room" note="memory · entities · classifiers · feedback" badge="3"/>
            <div className="lm-mini-divider thin"/>
            <CompareItem icon="book-open" label="Glossary" footer/>
            <div className="lm-mini-account">
              <span className="lm-mini-avatar">M</span>
              <div className="lm-mini-account-meta">
                <span className="lm-mini-account-name">Mark Slater</span>
                <span className="lm-mini-account-sub">Account</span>
              </div>
            </div>
          </div>
          <div className="lm-compare-mini">
            <div className="lm-compare-mini-head commercial">
              <LMIcon name="briefcase" size={11}/>
              <span>Commercial</span>
            </div>
            <CompareItem icon="git-branch" label="Pipelines"/>
            <div className="lm-mini-divider">Outbound</div>
            <CompareItem icon="layout" label="Surfaces"/>
            <CompareItem icon="send" label="Channels"/>
            <CompareItem icon="package" label="Utilities" note="league scheduler"/>
          </div>
        </div>
        <div className="lm-compare-issues good">
          <div className="lm-issue-row"><span className="check">✓</span><strong>Signals</strong> = read. The decision queue: model recommendations, briefings, signal cards.</div>
          <div className="lm-issue-row"><span className="check">✓</span><strong>Workstream</strong> = write. Jots, to-dos, briefings, reports, presentations — all CEO output, one roof.</div>
          <div className="lm-issue-row"><span className="check">✓</span><strong>Engine Room</strong> = tune. Memory, entities, classifiers, corrective actions, gophers, feedback — together.</div>
          <div className="lm-issue-row"><span className="check">✓</span>Capture happens in the dock. Pile is a peek into Workstream, not a destination.</div>
          <div className="lm-issue-row"><span className="check">✓</span>Workstream artifacts cross the wall when published — reports → investor updates, presentations → market materials.</div>
        </div>
      </div>
    </div>
  );
}

function CompareItem({ icon, label, count, issue, note, muted, footer, badge }) {
  return (
    <div className={'lm-cmp-item' + (muted ? ' muted' : '') + (footer ? ' footer' : '')}>
      <LMIcon name={icon} size={13} stroke={1.7}/>
      <span className="label">{label}</span>
      {note && <span className="note">{note}</span>}
      {count && <span className="ct">{count}</span>}
      {badge && <span className="badge">{badge}</span>}
      {issue && <span className="issue">{issue}</span>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
//  THE WALL — diagrammatic explainer (Intelligence is now a feed layer)
// ─────────────────────────────────────────────────────────────────────────

function LoopWallDiagram() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div className="lm-wall">
      <div className="lm-wall-eyebrow">Functional architecture · the wall is load-bearing</div>
      <h2 className="lm-wall-title">Two products, one platform.<br/><span>In Motion on the left — three founder verbs: <strong>Signals</strong> (read) · <strong>Workstream</strong> (write) · <strong>Engine Room</strong> (tune). Commercial on the right — what customers touch.</span></h2>

      <div className="lm-wall-grid">
        <div className="lm-wall-side loop">
          <div className="lm-wall-side-head">
            <LMIcon name="orbit" size={16}/>
            <span>IN MOTION — founder's cockpit</span>
            <span className="lm-wall-side-tag">four verbs</span>
          </div>

          <div className="lm-wall-verbs three">
            <div className="lm-wall-verb on">
              <div className="lm-verb-head"><LMIcon name="radio" size={14}/><strong>Signals</strong><span className="lm-verb-rail">read</span></div>
              <em>The decision queue. The model reads everything; this is where what it surfaces lands as actionable cards — accept, edit, defer, reject.</em>
              <div className="lm-verb-tags">
                <span>· daily / weekly briefings</span>
                <span>· signal cards from listeners</span>
                <span>· entity surfaces (people, orgs, deals)</span>
                <span>· recommendations &amp; confirmations</span>
              </div>
            </div>
            <div className="lm-wall-verb">
              <div className="lm-verb-head"><LMIcon name="layers" size={14}/><strong>Workstream</strong><span className="lm-verb-rail">write</span></div>
              <em>Everything the CEO authors. From the smallest jot to the longest report. Drafts that may eventually publish across the wall.</em>
              <div className="lm-verb-tags">
                <span>· jots &amp; to-dos</span>
                <span>· briefings (you-authored, not model)</span>
                <span>· reports (snapshot · full · investor)</span>
                <span>· presentations &amp; memos</span>
                <span>· any draft destined for an audience</span>
              </div>
            </div>
            <div className="lm-wall-verb">
              <div className="lm-verb-head"><LMIcon name="cpu" size={14}/><strong>Engine Room</strong><span className="lm-verb-rail">tune</span></div>
              <em>The brain and its wiring made legible and correctable. One place for everything that runs the loop.</em>
              <div className="lm-verb-tags">
                <span>· memory.md &amp; daily memory journal</span>
                <span>· entity files &amp; approvals</span>
                <span>· classifiers &amp; corrective actions</span>
                <span>· gophers · listeners · feedback</span>
                <span>· accuracy · model instructions</span>
              </div>
            </div>
          </div>

          <div className="lm-wall-capture">
            <LMIcon name="zap" size={13}/>
            <div><strong>The loop:</strong> Signals come in → Workstream goes out → Engine Room keeps both honest. Capture (Jot · To-Do · Event · Ingest) happens in the dock; the rail peeks today's open pile from Workstream.</div>
          </div>

          <div className="lm-wall-arrow loop-back">
            <LMIcon name="rotate-ccw" size={14}/>
            <span>Decisions made → memory updated → new signals feed back in</span>
          </div>
        </div>

        <div className="lm-wall-divider">
          <div className="lm-wall-divider-line"/>
          <div className="lm-wall-divider-label">
            <span>The wall</span>
            <em>founder vs customer</em>
          </div>
          <div className="lm-wall-divider-line"/>
        </div>

        <div className="lm-wall-side commercial">
          <div className="lm-wall-side-head">
            <LMIcon name="briefcase" size={16}/>
            <span>COMMERCIAL — customer-facing product</span>
            <span className="lm-wall-side-tag soon">not built yet</span>
          </div>
          <div className="lm-wall-flow">
            <div className="lm-wall-node"><LMIcon name="git-branch" size={16}/><div><strong>Pipelines</strong><em>Orgs · People · Goals · Campaigns · Opportunities · Workflows</em></div></div>
            <div className="lm-wall-arrow"><LMIcon name="arrow-down" size={14}/></div>
            <div className="lm-wall-node"><LMIcon name="layout" size={16}/><div><strong>Surfaces</strong><em>Web/mobile · prompts &amp; widgets · APIs · messaging</em></div></div>
            <div className="lm-wall-arrow"><LMIcon name="arrow-down" size={14}/></div>
            <div className="lm-wall-node"><LMIcon name="send" size={16}/><div><strong>Channels</strong><em>Newsletters · landing pages · forms · events</em></div></div>
            <div className="lm-wall-arrow"><LMIcon name="arrow-down" size={14}/></div>
            <div className="lm-wall-node"><LMIcon name="package" size={16}/><div><strong>Utilities</strong><em>League scheduler · rosters · standings · payments</em></div></div>
          </div>
          <div className="lm-wall-side-foot">
            What customers touch. Informed by the loop, never a dependency. Built after the loop is humming.
          </div>
        </div>
      </div>

      <div className="lm-wall-rules">
        <div className="lm-wall-rule">
          <span className="num">01</span>
          <div><strong>Read versus write.</strong> Signals is what the model surfaces; Workstream is what the CEO authors. Two sides of the same loop, named after their direction of travel.</div>
        </div>
        <div className="lm-wall-rule">
          <span className="num">02</span>
          <div><strong>Workstream holds the full range of CEO output.</strong> From a one-line jot to a board-grade presentation — same surface, same drafts pile, same publishing path. Some artifacts cross the wall when published (reports → investor updates; presentations → market materials).</div>
        </div>
        <div className="lm-wall-rule">
          <span className="num">03</span>
          <div><strong>Engine Room is one place, not many.</strong> Memory, entities, classifiers, corrective actions, gophers, feedback — they share the same purpose (keep the brain honest) so they share a roof. "Memory" alone undersold it; "System" alone misnamed it.</div>
        </div>
        <div className="lm-wall-rule">
          <span className="num">04</span>
          <div><strong>Two products. One wall.</strong> In Motion (founder) and Commercial (customer-facing) are walled — mode-switched in the top-left, never flat siblings. Workstream artifacts publish across the wall; Commercial never reaches back.</div>
        </div>
      </div>
    </div>
  );
}

window.LoopFeed = LoopFeed;
window.CommercialStub = CommercialStub;
window.MenuComparison = MenuComparison;
window.LoopWallDiagram = LoopWallDiagram;
