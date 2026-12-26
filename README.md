# Murendiwa Matari: Portfolio

**Live site: [murendiwa.github.io/MyProFolio](https://murendiwa.github.io/MyProFolio/)**

[![The home page of the portfolio](public/share.jpg)](https://murendiwa.github.io/MyProFolio/)

## What it is about

This is the personal website of Murendiwa Matari, a second-year Software Development student from
Tshiozwi, Limpopo, now based in Pretoria. It is a place to see who I am, what I have built and what
I am learning, and to get in touch. I am open to internships.

The site is designed as a road trip. My name is on a freeway sign, my story is a road that winds
from Limpopo to Pretoria, projects are destinations reached, and contact is the next exit.

## What you will find

| Section | What is there |
| --- | --- |
| **Welcome** | A short road animation that ends on the word "Welcome" |
| **Home** | Who I am, at a glance |
| **About** | My story, and "The road so far": a winding road from home to high school to college. A small car drives it as you scroll and parks at where I am today |
| **Projects** | Things I have built or designed, with links to the code where it is public |
| **Skills** | Languages, tools and ways of working, and how far along I am with each |
| **Certifications** | Certificates, as I earn them |
| **Resume** | Read it on the page or download the PDF |
| **Contact** | Email, GitHub and LinkedIn |

## Things to try

- **Move your cursor.** The page sits on black with stardust that parts around the cursor and
  trails behind it.
- **Press "Initiate build"** on the welcome screen. Three agents, the Architect, the Storyteller and
  the Artisan, put the site together in front of you as you scroll. They are a scripted animation,
  not live AI. "Replay build" at the bottom of the page runs it again.
- **Open it on your phone.** Everything is laid out for small screens too.

If your device is set to reduce motion, the animations stay still.

## Built with

React, Tailwind CSS and Vite, with GSAP and Motion for the build animation. The road, landmarks and
stardust are drawn in code. It is published with GitHub Pages: every change merged into `main` goes
live by itself.

## For developers

```bash
npm install
npm run dev
```

The words on the site live in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.js` | Name, message board phrases, contact links, menu |
| `roadmap.js` | The steps on the road, with their drawings and obstacles |
| `projects.js` | Project cards |
| `skills.js` | Skills and levels |
| `certifications.js` | Certificates. Their files go in `public/certificates/` |

To update the resume, replace `public/Murendiwa-Matari-Resume.pdf` and keep the same name.

`server/` holds an optional service that can stream the build animation's messages. The site works
without it; see [its README](server/README.md).
