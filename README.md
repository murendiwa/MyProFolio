# Murendiwa Matari: Portfolio

**Live site: [murendiwa.github.io/MyProFolio](https://murendiwa.github.io/MyProFolio/)**

[![The home page of the portfolio](public/share.jpg)](https://murendiwa.github.io/MyProFolio/)

The personal website of Murendiwa Matari, a second-year Software Development student from Limpopo, now in
Pretoria and open to internships. The colours come from Pretoria's jacaranda blossom, and wind blows behind the page.

## What you will find

| Section | What is there |
| --- | --- |
| **Home** | Who I am, what I build, who it is for, and my CV one slide away |
| **About** | My story, strengths and goals, and how I got here |
| **Projects** | Things I have built or designed, with links to the code where it is public |
| **Skills** | Languages, tools and ways of working |
| **Writing** | Short reflections on decisions in my own code |
| **CV** | Slide to read it on the page, or download the PDF |
| **Contact** | Email, LinkedIn and GitHub |

Move your cursor and the wind parts around it. Click an empty spot to send a gust. If your device is set to
reduce motion, the wind stays still.

## Built with

React, Tailwind CSS, Motion and Vite, published with GitHub Pages: every change merged into `main` goes live by
itself. The wind, the slide control and the liquid glass buttons are adapted from
[Kokonut UI](https://kokonutui.com) (MIT).

## For developers

```bash
npm install
npm run dev
```

The words on the site live in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.js` | Name, opening pitch, strengths, contact links, menu |
| `journey.js` | The steps in "How I got here" |
| `projects.js` | Projects |
| `skills.js` | Skills and levels |
| `posts.js` | Writing |
| `certifications.js` | Certificates. The section appears once there is one. Files go in `public/certificates/` |

To update the CV, edit `cv/cv.html`, print it to PDF (A4, no margins, background graphics on) and save it over
`public/Murendiwa-Matari-Resume.pdf`. The picture of it on the page is `src/assets/cv-page.webp`.
