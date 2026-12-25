# MRY — Portfolio

React + Tailwind CSS (v4) + Vite. New code in `src/experience/` is TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # serve /dist locally (opening the file directly will not work)
npm run typecheck
```

## Where to change things

All your content lives in `src/data/`. You should rarely need to touch a component.

| File | What it controls |
| --- | --- |
| `site.js` | Name, logo, typing phrases, email / GitHub / LinkedIn |
| `roadmap.js` | The education roadmap inside About Me: text, landmark drawing and obstacle for each step |
| `projects.js` | Project cards. Add one object to add a project |
| `skills.js` | Programming skills and core skills, with levels |
| `certifications.js` | Certificates. Add one object per certificate; PDFs go in `public/certificates/` |
| `public/Murendiwa-Matari-Resume.pdf` | Your resume, for both View and Download. Replace the file, keep the name |
| `src/assets/profile.webp` | Your hero photo (swap the file, keep the name) |
| `src/assets/scene-*.webp`, `paper-crinkle.webp` | The background: two drawings and the paper creases (`Backdrop.jsx`) |
| `src/experience/` | The intro: welcome animation and agents |
| `server/` | Optional Python service that streams agent events to the intro. See its README |

## To do before you publish

- Paste your real LinkedIn URL in `src/data/site.js`.
- Check the GitHub link and add `github` / `demo` links to projects in `projects.js`.
- Replace the roadmap text with your real school, years and college.
- Read through the resume PDF. It was drafted from the text on this site, so swap in your own if you have one.
- Add your certificates in `src/data/certifications.js`.
- Adjust the skill levels so they reflect how you see yourself.
