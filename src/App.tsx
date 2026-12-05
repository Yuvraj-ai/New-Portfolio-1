import profileData from './data/profile.json'
import type { Profile } from './types'
import { Header } from './components/Header'
import { Section } from './components/Section'
import { Projects } from './components/Projects'
import {
  Additional,
  Certifications,
  EducationList,
  ExperienceList,
  Publications,
  Skills,
} from './components/ResumeSections'

const profile = profileData as unknown as Profile

function App() {
  const {
    basics,
    sections,
    summary,
    skills,
    experience,
    publications,
    projects,
    education,
    certifications,
    additional,
  } = profile

  return (
    <div id="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <main id="main">
        <div className="page container">
          <Header basics={basics} />

          {summary && (
            <Section id="summary" title={sections.summary}>
              <p className="body-text">{summary}</p>
            </Section>
          )}

          {skills.length > 0 && (
            <Section id="skills" title={sections.skills}>
              <Skills groups={skills} />
            </Section>
          )}

          {experience.length > 0 && (
            <Section id="experience" title={sections.experience}>
              <ExperienceList items={experience} />
            </Section>
          )}

          {publications.length > 0 && (
            <Section id="publications" title={sections.publications}>
              <Publications items={publications} />
            </Section>
          )}

          {projects.length > 0 && (
            <Section id="projects" title={sections.projects}>
              <Projects projects={projects} />
            </Section>
          )}

          {education.length > 0 && (
            <Section id="education" title={sections.education}>
              <EducationList items={education} />
            </Section>
          )}

          {certifications.length > 0 && (
            <Section id="certifications" title={sections.certifications}>
              <Certifications items={certifications} />
            </Section>
          )}

          {additional.length > 0 && (
            <Section id="additional" title={sections.additional}>
              <Additional items={additional} />
            </Section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
