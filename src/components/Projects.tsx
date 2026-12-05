import { useEffect, useRef, useState } from 'react'
import type { Project } from '../types'
import { ArrowUpRight } from './Icons'

export function Projects({ projects }: { projects: Project[] }) {
  const previewRef = useRef<HTMLDivElement>(null)
  const hoverable = useRef(false)
  const [preview, setPreview] = useState<Project | null>(null)

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      hoverable.current = pointer.matches && !motion.matches
    }
    update()
    pointer.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      pointer.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  const place = (clientX: number, clientY: number) => {
    const card = previewRef.current
    if (!card) return

    const width = 360
    const height = 262
    const margin = 24
    let x = clientX + 24
    let y = clientY + 24

    if (x + width > window.innerWidth - margin) x = clientX - width - 24
    if (y + height > window.innerHeight - margin) y = clientY - height - 24

    card.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`
  }

  return (
    <div
      className="projects"
      onPointerMove={(event) => {
        if (preview) place(event.clientX, event.clientY)
      }}
      onPointerLeave={() => setPreview(null)}
    >
      {projects.map((project) => (
        <article
          className="project"
          key={project.name}
          onPointerEnter={(event) => {
            if (!hoverable.current || !project.image) return
            place(event.clientX, event.clientY)
            setPreview(project)
          }}
        >
          <h3 className="project-title">
            {project.href ? (
              <a
                className="project-link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.name}
                <ArrowUpRight />
              </a>
            ) : (
              project.name
            )}
          </h3>
          <ul className="bullets">
            <li>{project.description}</li>
          </ul>
        </article>
      ))}

      <div
        ref={previewRef}
        className={`project-preview${preview ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        {preview && (
          <div className="project-preview-card">
            {preview.image && (
              <img src={preview.image} alt={preview.imageAlt ?? ''} loading="lazy" />
            )}
            <div className="project-preview-foot">
              <span>{preview.subtitle ?? preview.name}</span>
              <ArrowUpRight />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
