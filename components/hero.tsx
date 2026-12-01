import Image from 'next/image'

function BillingArtifact() {
  return (
    <div className="billing-art" aria-label="Illustrative business service bill showing an included landline that was not charged">
      <div className="bill-stack">
        <div className="bill-undersheet" aria-hidden="true" />
        <div className="bill-paper">
          <div className="bill-topline"><span>ACCOUNT REVIEW</span><span>BUSINESS BUNDLE</span></div>
          <div className="bill-heading">Business service statement</div>
          <div className="bill-ref">Illustrative monthly rates</div>
          <div className="bill-table" role="table" aria-label="Included services compared with charges">
            <div className="bill-row bill-row--head" role="row"><span role="columnheader">Bundle line</span><span role="columnheader">Expected</span><span role="columnheader">Billed</span></div>
            <div className="bill-row" role="row"><span role="cell">Business broadband</span><strong role="cell">NZ$79</strong><strong role="cell">NZ$79</strong></div>
            <div className="bill-row bill-row--flagged" role="row"><span role="cell">Business landline</span><strong role="cell">NZ$20</strong><strong role="cell"><em className="bill-zero">NZ$0</em></strong></div>
            <div className="bill-row bill-row--total" role="row"><strong role="cell">Monthly total</strong><strong role="cell">NZ$99</strong><strong role="cell">NZ$79</strong></div>
          </div>
          <div className="bill-foot">One example from a 1,500-account review</div>
        </div>
      </div>
      <div className="billing-result" aria-label="Investigation cost NZ$12,000, revenue recovered NZ$700,000 in three months, 58 times return">
        <div><span>Investigation + fix</span><strong>NZ$12K</strong><small>delivery cost</small></div>
        <div className="billing-result__recovered"><span>Revenue recovered</span><strong>NZ$700K</strong><small>within three months</small></div>
        <div className="billing-result__return"><span>Return</span><strong>58×</strong><small>on the work</small></div>
      </div>
    </div>
  )
}

function Introduction() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__main">
        <h1 className="hero__statement">
          Senior<br />
          <span>Product Manager.</span>
        </h1>
        <p className="hero__intro">
          Eight years building digital products across telecoms and regulated health technology,
          most recently leading clinical AI and NHS integrations in the UK. I started in customer
          service and call centres, which shaped how I work: understand the operational
          constraints, fix the broken process, and keep the user experience straightforward.
        </p>
        <div className="text-links">
          <a className="tlink" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          <a className="tlink tlink--quiet" href="/DavidFlynnCoutts_Resume.pdf" download>Download CV</a>
        </div>
      </div>
      <figure className="hero__portrait">
        <Image src="/7819-0750.jpg" alt="David Flynn-Coutts" width={820} height={547} sizes="(max-width: 1040px) 290px, 320px" priority />
      </figure>
    </section>
  )
}

export function FeaturedBillingStory() {
  return (
    <section className="billing-feature" aria-labelledby="billing-feature-title">
      <div className="billing-feature__heading">
        <h2 id="billing-feature-title">I found and corrected billing errors across 1,500 accounts.</h2>
        <p className="section-kicker">Billing review <span>·</span> One NZ</p>
        <p>Some business broadband customers were being billed for the wrong plans, and nobody knew the scale of the issue. I worked with BI to analyse the billing data, identified 1,500 affected accounts, and recommended a targeted fix instead of a full billing system rebuild. We corrected the plans, coordinated proactive outreach so customers heard from us first, and applied one-off credits where pricing could not be changed. The work also established a repeatable process for catching future billing discrepancies.</p>
      </div>
      <BillingArtifact />
    </section>
  )
}

export function Hero() {
  return <Introduction />
}
