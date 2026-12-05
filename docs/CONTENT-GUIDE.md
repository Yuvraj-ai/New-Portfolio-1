# Content guide

All copy, links, images, and section headings live in **`src/data/profile.json`**.
Components only decide how the data is laid out. Edit the JSON, save, and the
site updates.

## Rules

1. **Empty means hidden.** An empty string, `[]`, or omitted optional key is not
   rendered. A section whose array is empty is removed entirely, including its
   heading and divider. Required keys are checked by `npm run check:data`.
2. **Arrays keep order.** Skills groups, roles, projects, education,
   certifications, and additional rows render in the order given.
3. **Periods** accept either a display string (`"Jan 2026 – Jul 2026"`) or a
   two-item array (`["Jan 2026", "Jul 2026"]`). Arrays render as
   `start to end`; `"Present"` works as an end value. A one-item array renders
   just that value.
4. **Links** starting with `http` open in a new tab with
   `rel="noopener noreferrer"`. `mailto:` and `tel:` links open normally.
5. **Images** live in `public/images/`. Reference them from JSON with a
   root-relative path such as `/images/yuvraj.jpg`.
6. **Section headings** come from `sections`, so they can be renamed without
   touching code. Case is rendered exactly as written; the reference styles most
   headings in capitals and keeps "Core Skills & Tools" in title case.
7. **Contact has no form.** Phone and email in `basics.contact` are direct
   `tel:` and `mailto:` links, so nothing pretends to send.

## Shape

```json
{
  "basics": {
    "name": "Yuvraj Singh",
    "designation": "AI Engineer",
    "avatar": "/images/yuvraj.jpg",
    "avatarAlt": "Portrait of Yuvraj Singh",
    "contact": [
      { "type": "phone", "label": "+91 89329 38268", "href": "tel:+918932938268" },
      { "type": "email", "label": "you@example.com", "href": "mailto:you@example.com" },
      { "type": "location", "label": "Kochi, India" }
    ],
    "links": [
      { "label": "GitHub", "href": "https://github.com/you", "icon": "github" }
    ],
    "resume": { "label": "Download Resume", "href": "https://..." }
  },

  "sections": {
    "summary": "PROFESSIONAL SUMMARY",
    "skills": "Core Skills & Tools",
    "experience": "PROFESSIONAL EXPERIENCE",
    "publications": "PUBLICATIONS",
    "projects": "KEY PROJECTS",
    "education": "EDUCATION",
    "certifications": "CERTIFICATIONS",
    "additional": "ADDITIONAL INFORMATION"
  },

  "summary": "One or more sentences.",

  "skills": [
    { "label": "Backend", "items": ["Python", "TypeScript"] }
  ],

  "experience": [
    {
      "role": "Junior GenAI Intern",
      "company": "Company name",
      "period": ["Jan 2026", "Jul 2026"],
      "type": ["Full-time", "Onsite"],
      "location": "Kochi, India",
      "bullets": ["What you did and the measurable result."]
    }
  ],

  "publications": [
    {
      "kicker": "IEEE CSNT 2026 · Published research",
      "title": "Paper title",
      "authors": ["First Author", "Second Author"],
      "venue": "Conference name · Location · Dates · DOI ...",
      "description": "One short paragraph.",
      "metrics": {
        "label": "Accuracy on SARC (sarcasm-heavy)",
        "items": [
          { "name": "SentimentR", "value": 0.91 },
          { "name": "BERT", "value": 0.78 }
        ]
      },
      "href": "https://ieeexplore.ieee.org/document/...",
      "linkLabel": "Read on IEEE Xplore"
    }
  ],

  "projects": [
    {
      "name": "Project name",
      "subtitle": "Used in the hover preview",
      "href": "https://github.com/...",
      "images": ["/images/project-1.png", "/images/project-2.png"],
      "imageAlt": "What the screenshots show",
      "portrait": false,
      "description": "One or two sentences."
    }
  ],

  "education": [
    {
      "degree": "B.Tech Computer Science Engineering",
      "college": "Vellore Institute of Technology",
      "period": ["Oct 2022", "Oct 2026"],
      "location": "Vellore, India"
    }
  ],

  "certifications": [
    { "name": "Certification", "issuer": "Issuer", "href": "https://..." }
  ],

  "additional": [{ "label": "Languages", "value": "English (Fluent) | Hindi (Fluent)" }]
}
```

## Field notes

| Field | Notes |
| --- | --- |
| `basics.links[].icon` | One of `github`, `linkedin`, `leetcode`, `mail`, `website`. |
| `basics.contact[].type` | One of `phone`, `email`, `location`. `href` optional. |
| `experience[].type` | Joined with `", "` onto the meta line. Omit for no meta. |
| `experience[].location` | Joined with `" | "` after company and type. |
| `projects[].href` | Makes the project name a link. Omit for a plain title. |
| `projects[].images` | Optional. Powers the cursor-following preview on desktop; two or more images cross-fade as a slow slideshow. |
| `projects[].portrait` | Optional. Set `true` for phone screenshots so the preview uses a tall frame. |
| `publications[].kicker` | Optional. Small label above the title. |
| `publications[].authors` | Optional. Array of names shown under an "Authors" label. |
| `publications[].metrics` | Optional. `label` plus `items` of `{ name, value }`; value is 0–1 and renders as a bar and a two-decimal number. |
| `publications[].href` | Optional. Shows the link; `linkLabel` overrides "Read the paper". |
| `certifications[].href` | Optional. Makes the certification clickable. |

## Checking

```bash
npm run check:data
```

This verifies required keys, valid icon names, period formats, link schemes, and
that every referenced image exists in `public/`. It fails the command with a
readable list instead of shipping a broken section.
