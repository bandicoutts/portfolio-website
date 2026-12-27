import Image from 'next/image'

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div>
        <p className="loc">Currently available for work in Auckland, New Zealand</p>
        <h1>
          Senior Product Manager<span className="dot">.</span>
        </h1>
        <p className="intro">
          Eight years building digital products across telecoms and regulated health technology,
          most recently leading clinical AI and NHS integrations in the UK. I started in customer
          service and call centres, which shaped how I work: understand the operational
          constraints, fix the broken process, and keep the user experience straightforward.
        </p>
        <div className="actions">
          <a className="btn btn--primary" href="#contact">
            Get in touch
          </a>
          <a className="btn btn--secondary" href="/DavidFlynnCoutts_Resume.pdf" download>
            Download CV
          </a>
        </div>
      </div>
      <figure>
        <Image
          src="/7819-0750.jpg"
          alt="David Flynn-Coutts"
          width={820}
          height={547}
          sizes="(max-width: 860px) 100vw, 46vw"
          priority
        />
      </figure>
    </section>
  )
}
