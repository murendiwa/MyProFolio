import personalShot from '../assets/project-personal.webp'
import portfolioShot from '../assets/project-portfolio.webp'

// Add a new project by adding one object to this array. The grid adapts.
//
//   featured  - gives the project the large panel at the top. Use it on one.
//   context   - where the project came from (module, class, personal...)
//   status    - short label such as "In progress" or "Delivered"
//   image     - optional screenshot (import it, or use a /public path).
//   github    - repo link. The button only appears when you set it.
//   demo      - live link. The button only appears when you set it.

export const projects = [
  {
    title: 'RaceDay API',
    featured: true,
    context: 'Programming module · POE Part 2',
    status: 'Delivered',
    description:
      'A web API for running, walking and cycling events. Organisers publish events, categories and routes; participants enrol; everyone can read the leaderboard. Role checks guard each endpoint, passwords are hashed with BCrypt, and 65 unit tests run through GitHub Actions.',
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server', 'xUnit'],
    github: 'https://github.com/murendiwa/POE-Part2',
  },
  {
    title: 'Access Desk',
    context: 'Class exercise',
    status: 'Delivered',
    description:
      'An authentication system for participants and organisers, with an admin check that confirms whether the system recognises a given person. A layered web API with models, controllers and services.',
    tags: ['C#', 'ASP.NET Web API', 'Authentication'],
  },
  {
    title: 'Personal site',
    context: 'Personal project',
    status: 'Live',
    description:
      'My first repository, and the site about me beyond work. Visitors can play a virtual piano, browse the albums I love and try a personal finance calculator.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: personalShot,
    github: 'https://github.com/murendiwa/myFirst',
    demo: 'https://murendiwa.github.io/myFirst/',
  },
  {
    title: 'This portfolio',
    context: 'Professional project',
    status: 'Live',
    description:
      'The site you are on. The wind behind it is drawn in code and moves around your cursor, and every change to the main branch publishes itself.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    image: portfolioShot,
    github: 'https://github.com/murendiwa/MyProFolio',
  },
  {
    title: 'FinTrack',
    context: 'HCI · POE Part 1',
    status: 'Concept',
    description:
      'A personal finance web app concept, taken from user research and usability principles through to a full design report. Focused on making budgeting feel simple instead of stressful.',
    tags: ['HCI', 'UX Research', 'Web App'],
  },
  {
    title: 'Hangman',
    context: 'Personal project',
    status: 'Playable',
    description:
      'The word game in the console. The rules live in a class of their own that never prints or reads input, so the same game could get a windowed version without changing them.',
    tags: ['Java', 'OOP'],
    github: 'https://github.com/murendiwa/hangMan',
  },
]
