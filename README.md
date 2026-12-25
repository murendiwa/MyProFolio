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
| `roadmap.js` | The education roadmap inside About Me |
| `projects.js` | Project cards. Add one object to add a project |
| `skills.js` | Programming skills and core skills, with levels |
| `src/assets/profile.webp` | Your hero photo (swap the file, keep the name) |
| `src/experience/` | THE UNKNOWN intro: welcome screen and agents |
| `server/` | Optional Python service that streams agent events to the intro. See its README |

## To do before you publish

- Paste your real LinkedIn URL in `src/data/site.js`.
- Check the GitHub link and add `github` / `demo` links to projects in `projects.js`.
- Replace the roadmap text with your real school, years and college.
- Adjust the skill levels so they reflect how you see yourself.
