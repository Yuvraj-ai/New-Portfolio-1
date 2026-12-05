import type {
  AdditionalInfo,
  Certification,
  Education,
  Experience,
  Publication,
  SkillGroup,
} from '../types'
import { formatPeriod, joinIssuer, joinMeta } from '../lib/format'
import { ArrowUpRight } from './Icons'

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <dl className="skills">
      {groups.map((group) => (
        <div className="skill-row" key={group.label}>
          <dt>{group.label}</dt>
          <dd>{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <div className="entries">
      {items.map((item) => (
        <article className="entry" key={`${item.role}-${item.company}`}>
          <div className="entry-head">
            <h3 className="entry-title">{item.role}</h3>
            <p className="entry-period">{formatPeriod(item.period)}</p>
          </div>
          <p className="entry-meta">
            {joinMeta([item.company, item.type?.join(', '), item.location])}
          </p>
          {item.bullets.length > 0 && (
            <ul className="bullets">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  )
}

export function Publications({ items }: { items: Publication[] }) {
  return (
    <div className="entries">
      {items.map((item) => (
        <article className="entry publication" key={item.title}>
          {item.kicker && <p className="pub-kicker">{item.kicker}</p>}
          <h3 className="entry-title pub-title">{item.title}</h3>

          {item.authors && item.authors.length > 0 && (
            <p className="pub-authors">
              <span className="pub-label">Authors</span>
              {item.authors.join(', ')}
            </p>
          )}

          <p className="pub-venue">{item.venue}</p>

          {item.description && <p className="entry-body">{item.description}</p>}

          {item.metrics && item.metrics.items.length > 0 && (
            <div className="pub-metrics">
              <p className="pub-metrics-label">{item.metrics.label}</p>
              <dl>
                {item.metrics.items.map((metric) => (
                  <div className="pub-metric" key={metric.name}>
                    <dt>{metric.name}</dt>
                    <dd>
                      <span className="pub-bar" aria-hidden="true">
                        <span style={{ width: `${metric.value * 100}%` }} />
                      </span>
                      <span className="pub-value">{metric.value.toFixed(2)}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {item.href && (
            <a
              className="text-link"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.linkLabel ?? 'Read the paper'} <ArrowUpRight />
            </a>
          )}
        </article>
      ))}
    </div>
  )
}

export function EducationList({ items }: { items: Education[] }) {
  return (
    <div className="entries">
      {items.map((item) => (
        <article className="entry" key={item.degree}>
          <div className="entry-head">
            <h3 className="entry-title">{item.degree}</h3>
            <p className="entry-period">{formatPeriod(item.period)}</p>
          </div>
          <p className="entry-meta">{joinMeta([item.college, item.location])}</p>
        </article>
      ))}
    </div>
  )
}

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="bullets certifications">
      {items.map((item) => (
        <li key={item.name}>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {joinIssuer(item.name, item.issuer)}
            </a>
          ) : (
            joinIssuer(item.name, item.issuer)
          )}
        </li>
      ))}
    </ul>
  )
}

export function Additional({ items }: { items: AdditionalInfo[] }) {
  return (
    <dl className="additional">
      {items.map((item) => (
        <div className="additional-row" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
