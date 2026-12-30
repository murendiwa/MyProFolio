// Short reflections. Add a new one by adding one object to the array; newest first.
//
//   id       - a short name nothing else uses
//   title    - the headline
//   summary  - one or two sentences shown before the piece is opened
//   from     - the project it came out of
//   body     - paragraphs, in order. Use { code: `...` } for a code block
//   link     - where the code can be read

export const posts = [
  {
    id: 'two-guards',
    title: 'Two guards on one door',
    summary: 'My API checks for duplicate enrolments, and so does the database. They do different jobs.',
    from: 'the RaceDay API',
    body: [
      'In RaceDay a runner can enrol in a race category once. The controller looks for an existing enrolment first, and if it finds one it answers with a 409 and a message a person can understand.',
      'The database has the same rule as a unique index:',
      { code: `entity.HasIndex(e => new { e.ParticipantId, e.CategoryId })\n      .IsUnique();` },
      'It looks like repetition, but the check in the code has a gap. Two requests can arrive together, both look, both find nothing, and both go ahead. The index has no gap, so the second insert fails. The code gives the friendly message. The database gives the guarantee.',
      'The same thinking shows me what to fix next. The limit on places in a category is only checked in code, so two people could still take the last place at the same moment.',
    ],
    link: 'https://github.com/murendiwa/POE-Part2/blob/main/RaceDay/Controllers/EnrolmentsController.cs',
  },
  {
    id: 'who-and-what',
    title: 'Knowing who you are is not the same as knowing what you may do',
    summary: 'Logging in, having the right role and owning the record are three separate questions.',
    from: 'the RaceDay API',
    body: [
      'RaceDay has organisers and participants. Each protected endpoint carries a small attribute that says who may call it, so the rule sits right above the method it protects:',
      { code: `[HttpGet("events/{eventId:int}/enrolments")]\n[RequireRole(UserRole.Organiser)]` },
      'Nobody logged in gets a 401. The wrong role gets a 403. Those two answers tell whoever is using the API whether to log in or to stop trying.',
      'A role still is not enough. An organiser should not read the entry list of an event that belongs to someone else, so the method also compares the event\'s owner with the person logged in. That third check is the easy one to forget, because everything looks right when you test with a single organiser.',
    ],
    link: 'https://github.com/murendiwa/POE-Part2/blob/main/RaceDay/Auth/RequiredRoleAttribute.cs',
  },
  {
    id: 'silent-game',
    title: 'My Hangman game never prints a word',
    summary: 'Why I kept the rules of a small console game away from everything the player sees.',
    from: 'Hangman in Java',
    body: [
      'Hangman is small enough to fit in one file. I split it anyway. The Game class holds the secret word, the guesses and the lives left. It never prints and never reads input.',
      'When you guess a letter, it answers with one of three results:',
      { code: `public enum GuessResults { CORRECT, WRONG, REPEAT }` },
      'A separate class decides what to show for each one. That means a windowed version could reuse the same rules without changing a line of them, and the rules can be tested without pretending to type.',
      'REPEAT is the interesting one. Guessing the same letter twice is not wrong, so it should not cost a life. Giving it a name made that rule impossible to miss.',
    ],
    link: 'https://github.com/murendiwa/hangMan/blob/main/src/Game.java',
  },
]
