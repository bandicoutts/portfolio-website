const waveHeights = [8, 15, 11, 22, 13, 26, 17, 10, 23, 15]

function ScotlandStats() {
  return (
    <div
      className="viz-stats"
      role="img"
      aria-label="All 14 health boards onboard, 2 million pounds in at-risk contracts retained, and 20 percent revenue growth over two years"
    >
      <div className="stat-block">
        <div className="stat-num">14/14</div>
        <div className="stat-cap">health boards onboard</div>
        <div className="stat-track">
          <i />
        </div>
      </div>
      <div className="stat-block">
        <div className="stat-num">£2M</div>
        <div className="stat-cap">in at-risk contracts retained</div>
      </div>
      <div className="stat-block">
        <div className="stat-num">20%</div>
        <div className="stat-cap">revenue growth over two years</div>
      </div>
    </div>
  )
}

function OutcomesFlow() {
  return (
    <div
      className="viz-flow"
      role="img"
      aria-label="Illustrative workflow: call audio is transcribed, AI suggests a structured outcome, and the clinician records it"
    >
      <div className="flow-step">
        <div className="step-visual">
          <div className="waveform" aria-hidden="true">
            {waveHeights.map((height, index) => (
              <i key={index} style={{ height }} />
            ))}
          </div>
        </div>
        <span className="step-label">Call audio</span>
      </div>
      <div className="flow-link" />
      <div className="flow-step">
        <div className="step-visual">
          <div className="transcript-lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <span className="step-label">Transcript</span>
      </div>
      <div className="flow-link" />
      <div className="flow-step">
        <div className="step-visual">
          <div className="ai-sparkle" aria-hidden="true" />
        </div>
        <span className="step-label">AI suggestion</span>
      </div>
      <div className="flow-link done" />
      <div className="flow-step">
        <div className="step-visual">
          <div className="record-check" aria-hidden="true" />
        </div>
        <span className="step-label">Recorded</span>
      </div>
    </div>
  )
}

function BillingComparison() {
  return (
    <div
      className="bill-wrap"
      role="img"
      aria-label="Illustrative monthly bill comparison: incorrect bill NZ$79 missing the NZ$20 landline charge, correct bill NZ$99, a gap of NZ$20 per month"
    >
      <div className="bill-pair">
        <div className="bill-card bad">
          <div className="bill-card-head">Incorrect bill</div>
          <div className="bill-card-sub">as charged</div>
          <div className="bill-item">
            <div className="bill-item-label">Broadband</div>
            <div className="bill-bar-line">
              <div className="bill-track">
                <div className="bill-fill" style={{ width: '80%' }} />
              </div>
              <span className="bill-val">NZ$79</span>
            </div>
          </div>
          <div className="bill-item">
            <div className="bill-item-label">Landline</div>
            <div className="bill-bar-line">
              <div className="bill-track">
                <div className="bill-fill missing" style={{ width: '20%' }} />
              </div>
              <span className="bill-val flag">NZ$0</span>
            </div>
          </div>
          <div className="bill-card-total">
            Total<span>NZ$79</span>
          </div>
        </div>
        <div className="bill-card">
          <div className="bill-card-head">Correct bill</div>
          <div className="bill-card-sub">should have been</div>
          <div className="bill-item">
            <div className="bill-item-label">Broadband</div>
            <div className="bill-bar-line">
              <div className="bill-track">
                <div className="bill-fill" style={{ width: '80%' }} />
              </div>
              <span className="bill-val">NZ$79</span>
            </div>
          </div>
          <div className="bill-item">
            <div className="bill-item-label">Landline</div>
            <div className="bill-bar-line">
              <div className="bill-track">
                <div className="bill-fill owed" style={{ width: '20%' }} />
              </div>
              <span className="bill-val">NZ$20</span>
            </div>
          </div>
          <div className="bill-card-total">
            Total<span>NZ$99</span>
          </div>
        </div>
      </div>
      <div className="bill-gap">NZ$20/mo missing</div>
      <div className="bill-foot">Illustrative monthly rates · one example from a 1,500-account review</div>
    </div>
  )
}

function RoutingDiagram() {
  return (
    <div
      className="viz-routing"
      role="img"
      aria-label="Completed clinical letters routed through Docman Connect into EMIS and SystmOne GP records"
    >
      <div className="routing-docs" aria-hidden="true">
        <div className="doc-glyph">
          <i />
          <i />
          <i />
        </div>
        <div className="doc-glyph">
          <i />
          <i />
          <i />
        </div>
        <div className="doc-glyph">
          <i />
          <i />
          <i />
        </div>
        <div className="doc-glyph">
          <i />
          <i />
          <i />
        </div>
        <div className="doc-glyph top">
          <i />
          <i />
          <i />
          <span className="doc-badge" />
        </div>
      </div>
      <div className="routing-arrow" aria-hidden="true">
        <svg viewBox="0 0 26 16">
          <path d="M2 8h18M14 2l6 6-6 6" />
        </svg>
      </div>
      <div className="routing-router">
        Docman
        <br />
        Connect
      </div>
      <div className="routing-fork" aria-hidden="true">
        <svg viewBox="0 0 36 100">
          <path d="M0 50h10M10 50V23h26M10 50v27h26" />
        </svg>
      </div>
      <div className="routing-arrow mobile-only" aria-hidden="true">
        <svg viewBox="0 0 26 16">
          <path d="M2 8h18M14 2l6 6-6 6" />
        </svg>
      </div>
      <div className="routing-systems">
        <div className="routing-system">EMIS</div>
        <div className="routing-system">SystmOne</div>
      </div>
    </div>
  )
}

export function CaseNotes() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">Selected work</h2>
      </div>

      <article className="work-row">
        <div className="work-copy">
          <p className="kicker">Digital dermatology · NHS Scotland</p>
          <h3>Photo-based dermatology across Scotland</h3>
          <p>
            GPs photograph a skin condition and send it to a dermatologist for advice before
            deciding whether to refer the patient. Rolling this out nationwide meant integrating
            securely with Scotland&apos;s national login and patient-matching infrastructure, and
            bringing all 14 regional health boards on board. The relationships built during the
            rollout led boards to adopt the platform for other clinical services.
          </p>
          <p className="statline">
            <strong>4,000 → 7,000</strong> active users in the first year
          </p>
        </div>
        <div className="work-viz">
          <ScotlandStats />
        </div>
      </article>

      <article className="work-row flip">
        <div className="work-copy">
          <p className="kicker">Clinical AI · NHS</p>
          <h3>Automated Outcomes</h3>
          <p>
            Specialist advice calls only prove their value if the clinician records what happened
            next, and on one service almost none were being logged. I led the launch of an AI
            feature that transcribes the call and suggests a structured outcome for the clinician
            to confirm, replacing manual note-taking. Giving commissioners reliable outcome data
            proved the service&apos;s value and supported contract renewals.
          </p>
          <p className="statline">
            <strong>4% → 97%</strong> of specialist outcomes recorded on one service
          </p>
        </div>
        <div className="work-viz">
          <OutcomesFlow />
        </div>
      </article>

      <article className="work-row">
        <div className="work-copy">
          <p className="kicker">Billing review · One NZ</p>
          <h3>Billing errors corrected across 1,500 accounts</h3>
          <p>
            Some business broadband customers were being billed for the wrong plans, and nobody
            knew the scale of the issue. I worked with BI to analyse the billing data, identified
            1,500 affected accounts, and recommended a targeted fix instead of a full billing
            system rebuild. We corrected the plans, coordinated proactive outreach so customers
            heard from us first, and applied one-off credits where pricing could not be changed.
            The work also established a repeatable process for catching future billing
            discrepancies.
          </p>
          <p className="statline">
            <strong>NZ$700K</strong> recovered in three months · <strong>58×</strong> return on{' '}
            <strong>NZ$12K</strong> delivery cost
          </p>
        </div>
        <div className="work-viz">
          <BillingComparison />
        </div>
      </article>

      <article className="work-row flip">
        <div className="work-copy">
          <p className="kicker">Clinical integration · NHS</p>
          <h3>Clinical letters, straight into GP records</h3>
          <p>
            Clinical correspondence has to be matched to the right patient record without manual
            filing or clinical safety risks. I led an integration with Docman Connect to route
            completed specialist letters automatically into the UK&apos;s two main GP record systems
            (EMIS and SystmOne). This meant designing the patient-matching logic and managing NHS
            clinical safety sign-off before rollout.
          </p>
          <p className="statline">
            <strong>800+</strong> documents sent each day · <strong>96%</strong> accepted into GP
            records
          </p>
        </div>
        <div className="work-viz">
          <RoutingDiagram />
        </div>
      </article>
    </section>
  )
}
