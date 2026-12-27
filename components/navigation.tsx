const links = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  return (
    <header className="topbar" id="top">
      <a className="name" href="#top">
        David Flynn-Coutts
      </a>
      <nav className="nav" aria-label="Primary">
        {links.map(link => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="cv" href="/DavidFlynnCoutts_Resume.pdf" download>
          Download CV
        </a>
      </nav>
    </header>
  )
}
