import type { Basics } from '../types'
import { BrandIcon, DownloadIcon } from './Icons'

export function Header({ basics }: { basics: Basics }) {
  return (
    <header className="hero">
      <img
        className="hero-avatar"
        src={basics.avatar}
        alt={basics.avatarAlt}
        width="120"
        height="120"
      />

      <h1 className="hero-name">{basics.name}</h1>

      <p className="hero-designation">{basics.designation}</p>

      <ul className="hero-contact">
        {basics.contact.map((item) => (
          <li key={`${item.type}-${item.label}`}>
            {item.href ? (
              <a href={item.href}>{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ul>

      <ul className="hero-socials">
        {basics.links.map((link) => (
          <li key={link.label}>
            <a
              className="social-button"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
            >
              <BrandIcon name={link.icon} />
            </a>
          </li>
        ))}
      </ul>

      {basics.resume.href && (
        <a
          className="resume-button"
          href={basics.resume.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <DownloadIcon />
          <span>{basics.resume.label}</span>
        </a>
      )}
    </header>
  )
}
