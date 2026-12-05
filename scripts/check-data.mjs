import { readFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataPath = join(root, 'src/data/profile.json')
const publicPath = join(root, 'public')

const errors = []
const fail = (message) => errors.push(message)
const isText = (value) => typeof value === 'string' && value.trim().length > 0
const isPeriod = (value) =>
  isText(value) ||
  (Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 2 &&
    value.every((part) => isText(part)))

const data = JSON.parse(await readFile(dataPath, 'utf8'))
const icons = new Set(['github', 'linkedin', 'leetcode', 'mail', 'website'])
const sectionKeys = [
  'summary',
  'skills',
  'experience',
  'publications',
  'projects',
  'education',
  'certifications',
  'additional',
]

if (!isText(data.basics?.name)) fail('basics.name is required')
if (!isText(data.basics?.designation)) fail('basics.designation is required')
if (!isText(data.basics?.avatar)) fail('basics.avatar is required')
if (!isText(data.basics?.avatarAlt)) fail('basics.avatarAlt is required')
if (!Array.isArray(data.basics?.contact) || data.basics.contact.length === 0) {
  fail('basics.contact must contain at least one item')
}
for (const [index, item] of (data.basics?.contact ?? []).entries()) {
  if (!['phone', 'email', 'location'].includes(item.type)) {
    fail(`basics.contact[${index}].type must be phone, email, or location`)
  }
  if (!isText(item.label)) fail(`basics.contact[${index}].label is required`)
  if (item.href !== undefined && !isText(item.href)) {
    fail(`basics.contact[${index}].href must be omitted or a non-empty string`)
  }
}
if (!Array.isArray(data.basics?.links)) fail('basics.links must be an array')
for (const [index, link] of (data.basics?.links ?? []).entries()) {
  if (!isText(link.label)) fail(`basics.links[${index}].label is required`)
  if (!isText(link.href)) fail(`basics.links[${index}].href is required`)
  if (!icons.has(link.icon)) fail(`basics.links[${index}].icon is not supported`)
}
if (!isText(data.basics?.resume?.label) || !isText(data.basics?.resume?.href)) {
  fail('basics.resume.label and basics.resume.href are required')
}

for (const key of sectionKeys) {
  if (!isText(data.sections?.[key])) fail(`sections.${key} is required`)
}
if (!isText(data.summary)) fail('summary is required')

if (!Array.isArray(data.skills) || data.skills.length === 0) {
  fail('skills must contain at least one group')
}
for (const [index, group] of (data.skills ?? []).entries()) {
  if (!isText(group.label)) fail(`skills[${index}].label is required`)
  if (!Array.isArray(group.items) || group.items.length === 0) {
    fail(`skills[${index}].items must contain at least one item`)
  }
}

for (const [index, item] of (data.experience ?? []).entries()) {
  if (!isText(item.role)) fail(`experience[${index}].role is required`)
  if (!isText(item.company)) fail(`experience[${index}].company is required`)
  if (!isPeriod(item.period)) fail(`experience[${index}].period is invalid`)
  if (!Array.isArray(item.bullets) || item.bullets.some((bullet) => !isText(bullet))) {
    fail(`experience[${index}].bullets must be an array of non-empty strings`)
  }
}

for (const [index, item] of (data.publications ?? []).entries()) {
  if (!isText(item.title)) fail(`publications[${index}].title is required`)
  if (!isText(item.venue)) fail(`publications[${index}].venue is required`)
  if (!isText(item.description)) fail(`publications[${index}].description is required`)
  if (item.kicker !== undefined && !isText(item.kicker)) {
    fail(`publications[${index}].kicker must be text`)
  }
  if (
    item.authors !== undefined &&
    (!Array.isArray(item.authors) || item.authors.some((author) => !isText(author)))
  ) {
    fail(`publications[${index}].authors must be an array of names`)
  }
  if (item.metrics !== undefined) {
    if (!isText(item.metrics.label) || !Array.isArray(item.metrics.items)) {
      fail(`publications[${index}].metrics needs a label and items`)
    } else {
      for (const [m, metric] of item.metrics.items.entries()) {
        if (!isText(metric.name) || typeof metric.value !== 'number') {
          fail(`publications[${index}].metrics.items[${m}] needs a name and numeric value`)
        }
      }
    }
  }
  if (item.href !== undefined && !/^https?:\/\//.test(item.href)) {
    fail(`publications[${index}].href must start with http:// or https://`)
  }
}

for (const [index, item] of (data.projects ?? []).entries()) {
  if (!isText(item.name)) fail(`projects[${index}].name is required`)
  if (!isText(item.description)) fail(`projects[${index}].description is required`)
  if (item.href !== undefined && !/^https?:\/\//.test(item.href)) {
    fail(`projects[${index}].href must start with http:// or https://`)
  }
  if (
    item.images !== undefined &&
    (!Array.isArray(item.images) || item.images.length === 0 || item.images.some((src) => !isText(src)))
  ) {
    fail(`projects[${index}].images must be a non-empty array of paths`)
  }
  if (item.portrait !== undefined && typeof item.portrait !== 'boolean') {
    fail(`projects[${index}].portrait must be a boolean`)
  }
}

for (const [index, item] of (data.education ?? []).entries()) {
  if (!isText(item.degree)) fail(`education[${index}].degree is required`)
  if (!isText(item.college)) fail(`education[${index}].college is required`)
  if (!isPeriod(item.period)) fail(`education[${index}].period is invalid`)
}

for (const [index, item] of (data.certifications ?? []).entries()) {
  if (!isText(item.name)) fail(`certifications[${index}].name is required`)
}

for (const [index, item] of (data.additional ?? []).entries()) {
  if (!isText(item.label)) fail(`additional[${index}].label is required`)
  if (!isText(item.value)) fail(`additional[${index}].value is required`)
}

const assetPaths = new Set([
  data.basics?.avatar,
  ...(data.projects ?? []).flatMap((project) => project.images ?? []),
])
for (const asset of assetPaths) {
  try {
    await access(join(publicPath, asset))
  } catch {
    fail(`Asset is referenced but missing from public/: ${asset}`)
  }
}

if (errors.length > 0) {
  console.error(`Content check failed with ${errors.length} issue(s):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(
  `Content OK: ${data.skills.length} skill groups, ${data.experience.length} roles, ` +
    `${data.projects.length} projects, ${data.certifications.length} certifications.`,
)
