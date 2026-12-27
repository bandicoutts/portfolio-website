const roles = [
  {
    company: 'Consultant Connect',
    location: 'London, UK',
    when: 'Aug 2021 to May 2026',
    title: 'Senior Product Manager',
    description:
      'Consultant Connect provides phone, messaging, and photo-triage software that lets UK GPs get specialist advice before referring a patient. I owned the web and mobile apps and led a team of six engineers and two product managers, setting technical direction, delivery rhythm, and mentoring the PMs. My work included the national dermatology rollout in Scotland, Automated Outcomes, and GP-record integrations.',
  },
  {
    company: 'One NZ (formerly Vodafone New Zealand)',
    location: 'Auckland, NZ',
    when: 'Jan 2020 to Aug 2021',
    title: 'Product Manager',
    description:
      "I owned One NZ's business broadband product line, working across engineering, sales, legal, and provisioning. Alongside the billing review above, I led the launch of Business Unlimited Wireless Broadband, reaching 1,000 live connections in its first month and growing roughly 25% month on month over the following six months.",
  },
  {
    company: 'Skinny Mobile',
    location: 'Auckland, NZ (a Spark venture)',
    when: 'Jan 2018 to Dec 2019',
    title: 'Product & Propositions Manager',
    description:
      "I moved from customer care into product and owned Skinny's commercial propositions and digital self-service experience. Promotional campaigns (including Winter Promo, Buddy Rewards, and Free Data Weekends) grew customer spend by 25% and cut churn by 10% during campaign periods. I also rebuilt the help site on a new API layer, cutting page load times by 60% and increasing monthly page views by 130%.",
  },
  {
    company: 'Spark Ventures',
    location: 'Auckland, NZ',
    when: '2016 to 2018',
    title: 'Technical Escalations Lead',
    description:
      'Acted as the escalation point for customer service teams across Bigpipe, Skinny, and Lightbox, resolving complex technical and billing issues while completing my degree before moving into product management.',
  },
]

export function Experience() {
  return (
    <>
      <section id="experience" aria-labelledby="experience-title">
        <div className="section-head">
          <h2 id="experience-title">Experience</h2>
        </div>

        {roles.map((role, index) => (
          <article
            className={`xrow${index === 0 ? ' first' : ''}`}
            key={`${role.company}-${role.title}`}
          >
            <div className="when">
              {role.when}
              <span className="loc">{role.location}</span>
            </div>
            <div>
              <h3 className="role">{role.title}</h3>
              <p className="org">{role.company}</p>
              <p className="desc">{role.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section id="education" aria-labelledby="education-title">
        <h2 className="edu-head" id="education-title">
          Education
        </h2>
        <article className="xrow">
          <div className="when">2018</div>
          <div>
            <h3 className="role">BSc Computer Science</h3>
            <p className="org">University of Auckland</p>
          </div>
        </article>
      </section>
    </>
  )
}
