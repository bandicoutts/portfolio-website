import Image from 'next/image'
import { ProjectVideo } from '@/components/project-video'

interface Project {
  title: string
  kicker: string
  description: string
  href: string
  cta: string
  alt: string
  image?: string
  video?: { mp4: string; webm: string; poster: string }
  flip?: boolean
}

const projects: Project[] = [
  {
    title: 'Stayright',
    kicker: 'Live product · Skilled Worker visa compliance',
    description:
      'I built Stayright after tracking my own UK visa absences in a spreadsheet. It counts days outside the country, warns when an absence approaches the settlement limit, and exports a clear travel record. Designed, built and shipped by me.',
    href: 'https://stayright.vercel.app',
    cta: 'Visit Stayright',
    image: '/stayright.png',
    alt: 'Stayright absence and compliance dashboard',
  },
  {
    title: 'Halve',
    kicker: 'Daily logic puzzle · Next.js / Supabase / Vercel',
    description:
      'A daily logic puzzle with one valid solution per board. I built the puzzle generator, solver and difficulty rating, along with streaks and share cards.',
    href: 'https://halve.flynncoutts.com/',
    cta: 'Play Halve',
    video: {
      mp4: '/halve-demo.mp4',
      webm: '/halve-demo.webm',
      poster: '/halve-demo-poster.jpg',
    },
    alt: 'Halve daily puzzle game',
    flip: true,
  },
]

export function Portfolio() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">Projects</h2>
      </div>

      {projects.map(project => (
        <article className={`work-row${project.flip ? ' flip' : ''}`} key={project.title}>
          <div className="work-copy">
            <p className="kicker">{project.kicker}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="project-link">
              <a
                className="inline-link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.cta} <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
          <div className="work-viz">
            {project.video ? (
              <div className="project-shot">
                <ProjectVideo
                  {...project.video}
                  href={project.href}
                  linkLabel={`${project.cta}, opens in a new tab`}
                />
              </div>
            ) : (
              <a
                className="project-shot"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.cta}, opens in a new tab`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={960}
                    height={600}
                    sizes="(max-width: 860px) 100vw, 560px"
                  />
                ) : null}
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}
