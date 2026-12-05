import { useEffect, useRef, useState } from 'react'
import type { Project } from '../types'
import { ArrowUpRight } from './Icons'

const LANDSCAPE = { width: 360, height: 262 }
const PORTRAIT = { width: 280, height: 690 }

export function Projects({ projects }: { projects: Project[] }) {
  const previewRef = useRef<HTMLDivElement>(null)
  const hoverable = useRef(false)
  const reduced = useRef(false)
  const [preview, setPreview] = useState<Project | null>(null)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      hoverable.current = pointer.matches && !motion.matches
      reduced.current = motion.matches
    }
    update()
    pointer.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      pointer.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!preview?.images || preview.images.length < 2 || !hoverable.current || reduced.current) {
      return
    }
    const id = window.setInterval(() => {
      setSlide((current) => (current + 1) % preview.images!.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [preview])

  const place = (clientX: number, clientY: number, project: Project) => {
    const card = previewRef.current
    if (!card) return

    const size = project.portrait ? PORTRAIT : LANDSCAPE
    const margin = 24
    let x = clientX + 24
    let y = clientY + 24

    if (x + size.width > window.innerWidth - margin) x = clientX - size.width - 24
    if (y + size.height > window.innerHeight - margin) y = clientY - size.height - 24

    card.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`
  }

  return (
    <div className="projects" onPointerLeave={() => setPreview(null)}>
      {projects.map((project) => (
        <article
          className="project"
          key={project.name}
          onPointerEnter={(event) => {
            if (!hoverable.current || !project.images?.length) return
            place(event.clientX, event.clientY, project)
            setSlide(0)
            setPreview(project)
          }}
          onPointerMove={(event) => {
            if (preview) place(event.clientX, event.clientY, project)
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
        className={`project-preview${preview ? ' is-visible' : ''}${
          preview?.portrait ? ' is-portrait' : ''
        }`}
        aria-hidden="true"
      >
        {preview && (
          <div className={`project-preview-card${preview.portrait ? ' is-portrait' : ''}`}>
            {preview.images && preview.images.length > 0 && (
              <div className="project-preview-media">
                {preview.images.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={index === slide ? (preview.imageAlt ?? '') : ''}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className={index === slide ? 'is-active' : undefined}
                  />
                ))}
              </div>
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
