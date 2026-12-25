// Everything personal that appears in more than one place lives here.
// Change it once and the whole site updates.

export const site = {
  name: 'Murendiwa',
  logo: 'MRY.',
  title: 'Software Developer',
  subtitle: 'Second Year Student',
  city: 'Pretoria, ZA',
  origin: 'Tshiozwi, Limpopo',

  // Phrases for the typing effect in the hero
  typing: [
    'Building the future, one line at a time',
    'From 0 to 1.',
    'Code. Music. Life.',
    'Wake up, Code, Sleep, Repeat .',
  ],

  contact: {
    email: 'murendiwamatari@gmail.com',
    github: 'https://github.com/murendiwa',
    linkedin: 'https://www.linkedin.com/in/murendiwa-matari-bb0b92385/',
  },
}

// The PDF lives in the `public` folder. To update it, replace that file and keep its name.
export const resume = {
  file: 'Murendiwa-Matari-Resume.pdf',
}

// `wideOnly` links are left out of the menu on phones, where there is no room for them.
export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs', wideOnly: true },
  { id: 'resume', label: 'Resume' },
]
