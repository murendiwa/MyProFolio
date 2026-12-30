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
| **Home** | Who I am, what I build, who it is for, and my CV one slide away |
| **About** | My story, and "The road so far": a winding road from home to high school to college. A small car drives it as you scroll and parks at where I am today |
| **Projects** | Things I have built or designed, with links to the code where it is public |
| **Skills** | Languages, tools and ways of working, and how far along I am with each |
| **Writing** | Short reflections on decisions in my own code |
| **Certifications** | Certificates. The section appears once there is one to show |
| **CV** | Slide to read it on the page, or download the PDF |
| **Contact** | Email, GitHub and LinkedIn |

## Things to try

- **Move your cursor.** The wind behind the page parts around it and swirls in its wake. Click an
  empty spot to send a gust.
- **Slide to view my CV.** Drag the thumb across, or press Enter on it.
- **Press "Replay build"** at the bottom of the page. Three agents, the Architect, the Storyteller
  and the Artisan, put the site together in front of you as you scroll. They are a scripted
  animation, not live AI. Adding `?intro` to the address plays the full welcome film first.
- **Open it on your phone.** Everything is laid out for small screens too.

If your device is set to reduce motion, the animations stay still.

## Built with

React, Tailwind CSS and Vite, with GSAP and Motion for the build animation. The road and
landmarks are drawn in code. The wind, the slide control and the liquid glass buttons are adapted from
[Kokonut UI](https://kokonutui.com) (MIT). It is published with GitHub Pages: every change merged into `main` goes
live by itself.

## For developers

```bash
npm install
npm run dev
```

The words on the site live in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.js` | Name, opening pitch, strengths, message board phrases, contact links, menu |
| `roadmap.js` | The steps on the road, with their drawings and obstacles |
| `projects.js` | Project cards |
| `skills.js` | Skills and levels |
| `posts.js` | Writing |
| `certifications.js` | Certificates. Their files go in `public/certificates/` |

To update the CV, replace `public/Murendiwa-Matari-Resume.pdf` and keep the same name.

`server/` holds an optional service that can stream the build animation's messages. The site works
without it; see [its README](server/README.md).
