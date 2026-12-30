// Everything personal that appears in more than one place lives here.
// Change it once and the whole site updates.

export const site = {
  name: 'Murendiwa',
  surname: 'Matari',
  logo: 'MRY.',
  title: 'Student Software Developer',

  // The first thing visitors read: what you do, who it is for, and what they get.
  pitch: {
    what: 'I build web APIs and websites with C#, SQL and React.',
    who: 'For teams taking on an intern: you get someone who tests the code, documents it and keeps learning on the job.',
  },

  // Three short answers under the story in About
  points: [
    {
      title: "What I'm good at",
      text: 'Backend APIs, relational databases and access rules. RaceDay, my biggest build, has 65 unit tests and its own CI pipeline.',
    },
    {
      title: "Where I'm headed",
      text: 'An internship where I can turn what I have learned in class into real products, and keep growing as a developer.',
    },
    {
      title: 'What sets me apart',
      text: 'I learn by building, then write down why it works. That habit of figuring things out started long before the code did.',
    },
  ],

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

// Your CV. The PDF lives in the `public` folder. To update it, replace that file and keep its name.
export const resume = {
  file: 'Murendiwa-Matari-Resume.pdf',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'writing', label: 'Writing' },
  { id: 'resume', label: 'CV' },
]
