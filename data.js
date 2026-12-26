/* ============================================================
   EVERYTHING ON THE SITE IS IN THIS FILE.

   TO ADD A PROJECT
   1. Put its file in the  projects/  folder (skip this if it's already online).
   2. Put one screenshot in the  screenshots/  folder.
   3. Copy an entry below, paste it in the list, and change it.

   WHAT EACH LINE IN AN ENTRY MEANS
   id          Its web address. Lowercase words with dashes. Never reuse one,
               and don't change it later or old links will stop working.
   name        The name on the card.
   tab         Which tab it's on: an id from "tabs" below.
   subject     Study only: an id from "subjects" below.
   date        Study only: the day it was made, like "2026-12-10". The "Recent"
               tab sorts by it. Add a time if two were made the same day.
   tag         Small label, like "Game" or "Interactive". Leave out for none.
   badge       A gold label next to the tag, like "Favorite". Leave out for none.
   device      A second label, like "Computer only". Leave out for none.
   screenshot  The picture's file name, in  screenshots/ .
   file        The file's name, in  projects/ .       Use file OR link,
   link        A full web address. Opens in a new tab.        not both.
   what        What it is.                   Leave out any of these
   does        What you can do.              and that part of the
   how         How to play or use it.        popup stays hidden.
   tips        Tips, mostly for games.
   made        What it was made from.
   course      Study only: the class.
   covers      Study only: the units or topics.
   tipsTitle   A different heading for the tips. Leave out for "Tips".
               For a list, write it between ` marks and start each line
               with a dash. **Two stars** make bold, *one star* italics.
   note        A short warning, like "Doesn't work on phones".

   Cards show in the same order as this list. Move an entry to move its card.
   ============================================================ */

window.SITE = {
  title: "Connor's Creations",

  // Counts visits, popups and clicks. See them at https://connorcounter.goatcounter.com
  // Set to "" to turn counting off.
  counter: "connorcounter",

  // Buttons that open a form. Each one shows by the tabs (square) and at the bottom (text).
  // To remove one, delete its line.
  forms: [
    { square: "Report Bug", text: "Report Bug or Idea", link: "https://docs.google.com/forms/d/e/1FAIpQLSdQKlUeo837p3rt0MZxEr70kdTMoCubas9t6WC2BlRNJCDLmQ/viewform" },
    { square: "Request Website", text: "Request Website", link: "https://docs.google.com/forms/d/e/1FAIpQLSf9yM6DSl-3Vaz294n3_IocWdjUoJ05BB4mlSQhKwrAUrw8cw/viewform" }
  ],

  // The text at the top. Each line in quotes is its own paragraph.
  intro: [
    "Things I've made, all in one place: games, interactive projects and study pages.",
    "Pick a tab, then click any card to see what it is and open it. Everything works on computers and phones unless stated otherwise."
  ],

  tabs: [
    { id: "projects", name: "Projects & Games" },
    {
      id: "study", name: "Study",
      // A subject with nothing in it is hidden automatically.
      subjects: [
        { id: "calc", name: "Calc" },
        { id: "physics", name: "Physics" },
        { id: "gov", name: "Gov" },
        { id: "latin", name: "Latin" },
        { id: "bio", name: "Bio" },
        { id: "theology", name: "Theology" }
      ]
    }
  ],

  projects: [

    /* ---------- Projects & Games ---------- */
    {
      id: "tennis", name: "Tennis", tab: "projects", tag: "Game", badge: "Favorite",
      screenshot: "tennis.jpg",
      link: "https://chargingbull1111.github.io/tennis-game/",
      what: "A 3D tennis game that runs in your browser. Play rallies, single matches or a full tournament against computer opponents with different playing styles.",
      does: `
        - Pick Rally, Match or Tournament on Easy, Medium or Hard.
        - Win tournaments to unlock locations. Easy unlocks one, Medium two and Hard three. There are 21 in all, including the moon and a volcano.
        - Customize your player and racket, and take the racket apart to see what each piece does.
        - Make an account if you want your progress on more than one device.`,
      how: "Run to the circle on the court and swing when the rings meet. On a computer, use the arrow keys and Space. On a phone, drag to run and tap to swing. The tutorial starts the first time you play.",
      tips: `
        - Timing matters more than power. A well-timed normal shot beats a rushed hard one.
        - Serve and then go to the net.
        - Save power shots for finishing a point. They miss much more often when you aim them.
        - Lob only when your opponent is at the net.
        - On Easy, drop shots are very strong.
        - Hold a direction as you serve to aim it.
        - Aim your shots!`,
      made: "Ball physics with gravity, air drag, spin and bounce. The tips come from thousands of points played by test bots."
    },
    {
      id: "lordship", name: "Lordship", tab: "projects", tag: "Game", device: "Computer only",
      screenshot: "lordship.jpg",
      link: "https://chargingbull1111.github.io/lordship/",
      what: "A medieval village game. You're the overseer: you don't control villagers directly. You plan zones, buildings and jobs, then keep everyone fed, paid, warm and safe.",
      does: `
        - Build farms, bakeries, cottages, taverns, fences and watchtowers.
        - Make decisions that change how loyal your people are.
        - Defend against raids, go to war, buy land and survive winter.
        - Work toward uniting the realm, or keep going in Endless Mode.`,
      how: "Pick a difficulty and start with the short tutorial. Drag to mark zones, click to place buildings and use 1, 2 and 3 to change speed. If the Lord dies, the reign is over. Your game saves in your browser.",
      tips: `
        - Day 1: make a huge farm (it costs nothing), and mark nearby trees to cut.
        - Day 2: build another cottage. A free bed brings new villagers.
        - Get a Royal Guard and a watchtower before the first raid: day 4 on Normal and Hard, day 7 on Easy.
        - Before winter, save 12 firewood per home and more than 30 wheat.
        - Keep the tithe at 30% or lower, or people go hungry and start stealing.
        - Don't hoard coins. Being rich brings bigger raids.
        - Keep an eye on what jobs your villagers have.`,
      made: "Original game rules. No outside data."
    },
    {
      id: "anatomy-of-one-rally", name: "Anatomy of One Rally", tab: "projects", tag: "Interactive",
      screenshot: "anatomy-of-one-rally.jpg",
      link: "https://claude.ai/artifact/A28pc4W9GqTf5V7jmxohpY",
      what: "One nine-second volleyball point in 3D, slowed down so you can see what each player sees and decides. Cornell plays a visiting team.",
      does: `
        - Press **Break it down** to stop at each touch, from the serve to the kill.
        - Press **Watch full rally** to see it straight through.
        - Scroll to move time forward and back.
        - At the attack, choose line, cross or tip and see what happens.`,
      how: "Give it a few seconds to load. It works best on a computer with the sound on.",
      made: "A 3D model of the point with set times and positions for every touch."
    },
    {
      id: "every-point-is-physics", name: "Every Point Is Physics", tab: "projects", tag: "Interactive",
      screenshot: "every-point-is-physics.jpg",
      link: "https://claude.ai/artifact/Rnoxxre7zbaMefTwAkLFtR",
      what: "An interactive page about the physics of tennis: why topspin keeps a ball in, why clay plays slow, and why winning 54% of points is enough to win most matches.",
      does: `
        - Change speed, angle and spin and watch the shot land in or out.
        - Compare slow and fast courts.
        - See how little room for error a serve has.
        - Try to return a 75, 110 or 130 mph serve, or play the Daily 5.
        - Simulate 100 matches to see how small edges add up.`,
      how: "Scroll down and move the sliders. Use Space or the Swing button to return serves.",
      tipsTitle: "Tips for the serve game",
      tips: `
        - Start at 75 mph and work up.
        - Swing when the ball reaches the green strip, not when it bounces.
        - Check the dots after a few tries. They show if you're usually early or late.`,
      made: "The ITF Rules of Tennis and court pace ratings, physicist Rod Cross's ball flight research, Tennis Warehouse University measurements, Roger Federer's 2024 Dartmouth speech and Human Benchmark reaction times. Sources are linked at the bottom of the page."
    },
    {
      id: "flappy-bird", name: "Flappy Bird: ACC & SEC Edition", tab: "projects", tag: "Game",
      screenshot: "flappy-bird.jpg",
      file: "flappy-bird.html",
      what: "Flappy Bird with college football. Fly between pillars marked with ACC and SEC team helmets through 8 different worlds.",
      does: `
        - Pick from 8 birds, including two people.
        - Choose Easy, Medium, Hard or IMPOSSIBLE.
        - Reach a new world every 5 points, from a stadium at night to outer space.`,
      how: "Press Space, click or tap to flap. Don't hit the pillars or the ground.",
      tips: `
        - Start on Easy. The gaps are bigger, and it doesn't speed up until after 10 points.
        - Use small, steady taps. Each flap sends you up the same amount.
        - Stay a little below the middle of the gap, so a flap doesn't send you into the top pillar.
        - The gaps shrink and the pillars get closer as you score, so find a rhythm early.`,
      made: "ACC and SEC team names and colors. Not connected to the schools or conferences."
    },
    {
      id: "ev-dashboard", name: "Electric vs. Gas Cars", tab: "projects", tag: "Interactive",
      screenshot: "ev-dashboard.jpg",
      file: "ev-dashboard.html",
      what: "A dashboard that shows how many miles an electric car has to drive before it has caused less carbon pollution than a gas car, state by state.",
      does: `
        - Click any state on the map to load its numbers.
        - See the breakeven point, where the two lines cross.
        - Change the gas mileage, energy use and manufacturing numbers.
        - Sort every state in the table.`,
      how: "Start with your own state, then compare Vermont (cleanest grid) with West Virginia (dirtiest). Hover over a label to see what it means.",
      made: "EPA eGRID2023 for each state's grid, FHWA Highway Statistics 2023 for gas mileage, EPA figures for gasoline, a study of charging losses and the ICCT's July 2025 analysis for manufacturing. Sources are at the bottom of the page."
    },
    {
      id: "tic-tac-toe", name: "Tic-tac-toe", tab: "projects", tag: "Game",
      screenshot: "tic-tac-toe.jpg",
      file: "tic-tac-toe.html",
      what: "Classic tic-tac-toe for two people on one device.",
      how: "Take turns. The starting player switches each round, and it keeps score until you reset it.",
      tips: `
        - Take the center if you can.
        - If your opponent takes the center, take a corner.
        - Set up two ways to win at once. They can only block one.
        - If both players play perfectly, it always ends in a draw.`,
      made: "Nothing outside. Just the rules."
    },

    /* ---------- Study ---------- */
    {
      id: "latin-verb-quiz", name: "Everything Advanced Latin", tab: "study", subject: "latin",
      date: "2026-11-11",
      screenshot: "latin-verb-quiz.jpg",
      link: "https://claude.ai/artifact/7chXFNSqzvky6wWxww6LKp",
      course: "Latin",
      covers: "present-tense verbs, plus everything on the semester exam list.",
      what: "Practice for Latin verbs, nouns, adjectives and endings, with a guide that teaches the rules.",
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - **Verb Practice:** drill 75 class verbs on principal parts, conjugations and full charts.
        - **Exam Practice:** 26 verbs, 34 nouns and 10 adjectives, with declensions, commands and compounds of *sum*.
        - **Teach:** read the rules, charts and common mistakes first.
        - See your weak words by color and practice only those.`,
      how: "Start with Teach, then try each mode on its easiest setting. You don't need to type the long marks over vowels.",
      made: "The class verb list, exam vocab sheet and class notes."
    },
    {
      id: "calc-units-1-6", name: "AP Calc Units 1-6 (AB & BC)", tab: "study", subject: "calc",
      date: "2026-12-10 11:33",
      screenshot: "calc-units-1-6.jpg",
      link: "https://claude.ai/artifact/Jcm9Epn5goHGh8kgRvbjPA",
      course: "AP Calculus AB and BC",
      covers: "Units 1–6, limits through integration.",
      what: `
        A full exam review with a study guide, a formula sheet and 301 practice problems that check your answers. Both AB and BC students can use it.
        **Extra topics for BC only (they'll be marked):**
        - Unit 4: other indeterminate forms, like 0 · ∞ and 1^∞
        - Unit 6: integration by parts
        - Unit 6: partial fractions
        - Unit 6: improper integrals`,
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - Read the main ideas, formulas and common traps for each unit.
        - Practice by unit, topic or problem type.
        - Get 10 random problems from the units you pick.
        - Track what you've solved and missed.`,
      how: "Read a unit, then practice its topics. Type answers with the math keypad at the bottom.",
      made: "199 problems from the class review packet and 102 extra problems on AP topics the packet skips. It also uses the College Board's course description and links to Flipped Math lessons."
    },
    {
      id: "gov-semester-review", name: "AP Gov Semester Exam Review", tab: "study", subject: "gov",
      date: "2026-12-10 14:28",
      screenshot: "gov-semester-review.jpg",
      link: "https://claude.ai/artifact/3av8EAJyUK4C2vhUK4vsm1",
      course: "AP U.S. Government",
      covers: "Units 1, 4 and 5: foundations and federalism, political beliefs, and participation.",
      what: "A semester exam review that tracks how well you know each topic.",
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - Start with the must-know list.
        - Use flashcards, quizzes, scenario drills and a random 10.
        - Practice 5 free-response questions with model answers.
        - Play study games.`,
      how: "Do the must-know list first, then quiz your weakest spots, shown on the Progress page.",
      made: "The class study guide, the 120-question review packet, the teacher's must-know list and the College Board's course description."
    },
    {
      id: "bio-unit-3", name: "AP Bio Unit 3", tab: "study", subject: "bio",
      date: "2026-11-17 18:05",
      screenshot: "bio-unit-3.jpg",
      link: "https://claude.ai/artifact/CL2UwQ7TQEpiD3ntnCN1Yx",
      note: "Disclaimer: I don't take this class, so I can't check things as well or make the user experience as good since I don't know the information.",
      course: "AP Biology",
      covers: "Unit 3, cellular energetics: enzymes, photosynthesis, respiration and fermentation.",
      what: "A study site for Unit 3 that shows where every fact came from.",
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - Read a study guide with comparison tables and common traps.
        - Use flashcards, written questions and an AP-style quiz.
        - Put the steps of each process in order.
        - See your progress by topic.`,
      how: "Read a topic, do its flashcards, then take the quiz. Skip anything tagged as beyond the AP exam if you're short on time.",
      made: "Class notes, the enzyme slides, a class practice set and the College Board's course description. Outside facts are marked in amber."
    },
    {
      id: "magnetism", name: "AP Physics 2 Unit 12: Magnetism", tab: "study", subject: "physics",
      date: "2026-12-03",
      screenshot: "magnetism.jpg",
      link: "https://claude.ai/artifact/8X654dB3mXSnkzXHn3FeEH",
      course: "AP Physics 2",
      covers: "Unit 12: magnets, forces on charges and wires, flux, Faraday's law and Lenz's law.",
      what: "A magnetism study site with a trainer for the right-hand rules.",
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - Read the unit guide with worked examples.
        - Practice right-hand rules with endless random problems.
        - Use flashcards, quizzes and AP-style question sets.
        - See which equations are on the exam sheet and which you have to know.`,
      how: "Learn the right-hand rules first, because most of the unit depends on them. Then quiz yourself by topic.",
      made: "72 class slides, the College Board's course description and the official AP Physics 2 equation sheet. Outside facts are marked in red."
    },
    {
      id: "gov-unit-4", name: "AP Gov Unit 4", tab: "study", subject: "gov",
      date: "2026-11-17 14:44",
      screenshot: "gov-unit-4.jpg",
      link: "https://claude.ai/artifact/7VZ7FPd1H1B2cT9iw4Fz3M",
      course: "AP U.S. Government",
      covers: "Unit 4 (Chapters 11–13): polling, ideology, the economy, voting and campaigns.",
      what: "A Unit 4 study site with notes, flashcards, quizzes and scenario drills.",
      does: `
        - To save progress across multiple devices, make a free Claude account (it's easy).
        - Try the margin of error checker and split electoral votes for Maine and Nebraska.
        - Take a quiz by topic or a 33-question mock test.
        - Retry only the questions you missed.
        - Practice written answers about graphs and data.`,
      how: "Start with polling, the biggest topic. Then use \"Fix my misses.\"",
      made: "The class study guide, class slides and textbook Chapters 11–13."
    },
    {
      id: "cst-principles", name: "CST Principles Practice", tab: "study", subject: "theology",
      date: "2026-11-18",
      screenshot: "cst-principles.jpg",
      link: "https://claude.ai/artifact/DJSjftis8V8nqFPZFUhafx",
      course: "Theology",
      covers: "the seven principles of Catholic Social Teaching.",
      what: "A short drill for learning the seven principles and spotting them in real situations.",
      does: `
        - Read a description and type the principle from memory.
        - Read 10 scenarios and pick every principle that fits.
        - Retry only the ones you missed.`,
      how: "Get all seven names right first, then switch to Scenarios.",
      made: "The seven principle descriptions from class. The scenarios were written for practice."
    }
  ]
};
