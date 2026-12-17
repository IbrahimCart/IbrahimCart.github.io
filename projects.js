// ============================================================
//  EDIT THIS FILE to update your portfolio. No HTML needed.
//
//  - Release an artifact: set status to "released", fill in
//    title / summary / tags / repo, and set the week.
//  - New class later: add another { ... } block to COURSES.
//    The FIRST course in the list is featured at the top.
//  - Personal / side projects: add them to PROJECTS.
//  - Optional: biome: "space" (or meadow, autumn, desert, snow,
//    volcano) picks the island an artifact sits on in the world map.
// ============================================================

const PROFILE = {
  name: "Ibrahim Cartan",
  tagline: "Computer Science student at the University of Washington",
  github: "https://github.com/IbrahimCart",
  email: "Ibrahim.Cartan@outlook.com",
  linkedin: "https://www.linkedin.com/in/ibrahimcartan/",
  handshake: "https://app.joinhandshake.com/profiles/any5za",
  // Shown in the About me panel when no island is selected. Write it in your own words.
  about: "Hi! I'm Ibrahim, a Computer Science student at the University of Washington. I like building practical tools that people actually use, like a Discord music bot, an AI code reviewer and an iPhone reminder app I made for my mom. This world is my TCSS 490 portfolio: every island is a project, and new ones will appear as I build them."
};

const COURSES = [
  {
    code: "TCSS 490",
    title: "Special Topics in Computing",
    term: "Autumn 2026",
    description: "Projects, AI implementation experiments and weekly progress logs completed throughout the quarter.",
    log: "https://github.com/IbrahimCart/IbrahimCart.github.io/blob/main/LOG.md", // prompt log
    repo: "https://github.com/IbrahimCart/IbrahimCart.github.io",
    artifacts: [
      {
        title: "Portfolio Setup & AI Log",
        status: "released", // "released" | "in-progress" | "upcoming"
        week: 2,
        summary: "My TCSS 490 portfolio, built as a small video-game world. This island is home base: every other artifact is its own island with its own biome, joined to this one by a bridge, and the little islets off the coast are saved for future projects. A pixel version of me walks the bridges toward your cursor, clicking an island opens its card, and the Moonshot launches a rocket to the moon. It is plain HTML, CSS and JavaScript on GitHub Pages with no framework: the islands, bridges, cards and quest log are all generated from one data file, so adding an artifact adds an island. The prompt log for the quarter is linked at the top of the map. Reflection: I started with a simple card grid and rebuilt it as a game one request at a time, checking each version on a local preview and saying what felt wrong, like the map being too zoomed in or the Earth looking too 3D. Describing exactly what was off worked much better than asking for something new from scratch.",
        tags: ["HTML", "CSS", "JavaScript", "SVG", "WebGL", "GitHub Pages"],
        repo: "https://github.com/IbrahimCart/IbrahimCart.github.io",
        demo: ""
      },
      {
        title: "Discord Music Bot",
        status: "released",
        week: 3,
        summary: "A Discord bot that plays music in voice channels. It searches YouTube with a SoundCloud fallback, accepts YouTube, SoundCloud and Spotify links, and supports slash commands for play, skip, pause, resume, queue and stop. Prefetches the next track for faster starts and works on macOS and Windows. Reflection: the hardest part was that Spotify audio cannot be streamed, so the bot has to find the same song on YouTube, and early versions often played the wrong version. Fixing that taught me to make the bot prefer saying it could not find a song over playing the wrong one, and to match tracks by length. I also learned to test the AI-written changes in Discord myself before pushing them, and to keep a log in the repository of what I asked for and what changed.",
        tags: ["Python", "discord.py", "yt-dlp", "Spotify API", "FFmpeg"],
        repo: "https://github.com/IbrahimCart/discord-music-bot",
        demo: "",
        // Slideshow shown at the top of the card. Replace these with real screenshots later:
        // put the PNG/JPG in images/ and change src (keep or edit the alt text and caption).
        images: [
          { src: "images/play-song.svg", alt: "Mockup of the /play command answered with a Now playing message", caption: "Illustration: /play with a song name starts playback" },
          { src: "images/spotify.svg", alt: "Mockup of a Spotify playlist link being queued", caption: "Illustration: paste a Spotify playlist and it queues every track" },
          { src: "images/queue.svg", alt: "Mockup of the /queue command listing upcoming songs", caption: "Illustration: /queue shows what's playing and what's next" },
          { src: "images/controls.svg", alt: "Mockup of the /skip and /pause commands", caption: "Illustration: /skip, /pause, /resume and /stop control playback" }
        ]
      },
      {
        title: "AI Inside It",
        status: "released",
        week: 4,
        summary: "AI GitHub Code Reviewer: a command-line tool that reviews a pull request or git diff with Claude Code running headless. Claude reads the change and reports bugs, security problems and missing tests, and can post them as inline comments on the PR. My own code fetches and filters the diff, then checks every finding against it and drops any that cite a file or line that was never shown. Reflection: keeping the model's job small, one call with no tools, made it easy to tell whether a bad review was the model's fault or my code's. Structured output was not enough on its own, because the model can return valid JSON that points at a line that does not exist, so the checks mattered as much as the prompt.",
        tags: ["Python", "Claude Code", "claude -p", "GitHub CLI", "Git"],
        repo: "https://github.com/IbrahimCart/ai-code-reviewer",
        demo: "",
        images: [
          { src: "images/review-terminal.svg", alt: "Mockup of a terminal running ai-review on a pull request and listing findings by severity", caption: "Illustration: one command reviews a PR and lists what it found" },
          { src: "images/review-real-pr.jpg", alt: "Real screenshot of two review comments posted by the tool on a GitHub pull request: a critical SQL injection finding and a medium finding about a connection that is never closed", caption: "Real screenshot: the tool's review posted on a practice pull request, including a critical SQL injection finding" },
          { src: "images/review-checks.svg", alt: "Mockup of the review checks list showing dropped, moved and kept model findings", caption: "Illustration: my code drops or fixes anything the model got wrong" },
          { src: "images/review-architecture.svg", alt: "Diagram showing which steps the model handles and which are plain code", caption: "Illustration: the model reviews, my code does everything else" }
        ]
      },
      {
        title: "For Someone Else",
        status: "in-progress",
        week: 5,
        summary: "Update, Nov 2: Doses is a small iPhone app I built for my mom and then made general, so anyone can use it. She takes medication twice a day, 12 hours apart, so I asked her what she needs before building anything: one gentle reminder that gets firmer if she misses it, a clear sign of whether she already took it, the date of her last missed dose, a record she can show her doctor, and everything only on her phone with her medications never named. The app starts with her two reminders, Morning and Evening. In Settings anyone can add, rename, retime, switch off or delete reminders (up to 8); the app never suggests a name and nothing leaves the phone. I also gave it a white page, green buttons and confetti when a dose is recorded. You can try a web replica of it right in your browser with the Live demo button. It is running on my own iPhone and its 20 unit tests pass. My mom told me it helped her keep track of her doses and that the reminders came at the right times; I did not time them myself. I put it on my mom's phone and watched her use it: she recorded a dose, but when she tapped \"I took it\" by accident she did not see how to take it back, because Undo looked like plain text. I made it a clear button that says \"Undo\". Getting it onto a real phone took work: the iPhone simulator would not finish starting on my Mac, so I moved Xcode's files to an external drive and installed it on my phone directly. My first attempt, a pull request to another group's Discord bot, was closed by its maintainers because I had not waited to be assigned the issue, so I switched to someone I can ask and watch. I could not find a partner, so I worked alone, and my professor has not yet replied to my question about that. The plan, team CLAUDE.md and log are in the repository. Due Sun Nov 8. Reflection: When I handed Doses to my mom, I had to show her around the app and teach her how it works. She understood quickly at first, but about two days later I had to do another quick rundown. For example, she accidentally tapped the \"I took it\" button and could not see how to undo it, because the small red Undo text did not look like a button, so I showed her where it was. I then changed it into a full-width button that says \"Undo\". This showed me that something that looks obvious to me is not obvious to others. Next time I would test with her from the beginning: show her each screen and ask her to do one task without help, instead of having her come to me later with a problem. Claude built the app fast, but only watching her use it showed me what was wrong.",
        tags: ["Swift", "SwiftUI", "iOS", "Accessibility"],
        repo: "https://github.com/IbrahimCart/dose-reminder",
        demo: "doses-demo/",
        images: [
          { src: "images/doses-today.png", alt: "Two real screenshots of the Doses Today screen: on the left a Morning card with a green I took it late button and an Evening card not yet due, on the right confetti falling across the whole screen after a dose was recorded", caption: "Real screenshots: Today, with the green button, and the confetti that falls across the whole screen when a dose is recorded" },
          { src: "images/doses-settings.png", alt: "Two real screenshots of Doses: the Settings screen listing the Morning and Evening reminders with on/off switches and an Add a reminder button, and the editor for one reminder with a name, a time and a delete button", caption: "Real screenshots: Settings lists the reminders, and the editor lets you rename, retime or delete one" },
          { src: "images/doses-history.png", alt: "Real screenshot of the Doses History screen showing a Morning dose on Nov 2 recorded late", caption: "Real screenshot: History lists each dose and flags the late ones" }
        ]
      },
      {
        title: "The Moonshot: Moonball",
        status: "in-progress",
        biome: "space", // launch island: clicking it flies a rocket to the moon
        week: 6,
        summary: "Update, Dec 13 (version 0.2.1): Moonball now plays on the Moon, with an astronaut crowd in the stands, and you can switch to four other courts: Downtown, Jungle, Tokyo and a Miami rooftop. Your team is the Moon team and the other is the Sun team. It has multiplayer: in the Windows app, players on the same WiFi find each other's games, and in the browser you connect by copying and pasting a code, so app and web players can play together. AI players fill any spots left empty. It also has a real referee's whistle and a quiet crowd in the background. Earlier on Dec 13: Moonball is my final Moonshot: 2v2 and full-court 3v3 against AI, playable in the browser (Live demo) or as a Windows app (Download for Windows). Reflection: the most useful part of working with Claude Code was play-testing every change and describing exactly what felt wrong, one small branch at a time. Update, Dec 7: Moonball now has 2v2 and 3v3 against AI, with player roles and ratings, layups and dunks, steals, screens, box-outs and a referee's whistle. Press Live demo to play it. Update, Nov 29: My Moonshot is now Moonball, a 3D streetball game you can play with a keyboard, a controller, or your hands through the webcam. Hand mode grew out of my Air Orchestra page. It runs as a Windows app and in the browser: press Live demo to play the current Freestyle version. The plan is 2v2 and 3v3 games against AI on a court on the Moon, with astronaut players and a crowd that cheers and boos. Below is my original Air Orchestra plan. Update, Nov 22: I have a working first version of the page. I tested it with my hand and webcam on my PC: sound plays when I pinch my fingers, and the pitch changes as I raise or lower my hand. The gesture model I train myself is not finished yet, and a list of songs it can play is a future goal. The rest is still my plan. I used Claude to brainstorm ideas well outside what I had built before, including a balloon that films the edge of space, a robot that plays air hockey, a Wi-Fi radar that senses people through walls, and a radio that catches meteors. I first chose a webcam eye tracker, then asked for more options and switched to an instrument you play in the air with your hands, because it is more fun to demo and more likely to work live. I worried it was not ambitious enough, since basic hand tracking already exists, so I planned it in three levels. Level 1 tracks both hands with my webcam and turns them into sound: height changes pitch, a pinch changes volume, and a scale lock keeps every note in key. Level 2 is the real project: I train my own gesture model on my own recordings, so different hand shapes play chords and loops, and I record and layer parts. I will measure its accuracy and its delay. Level 3 is the stretch: an accompaniment that follows my tempo and key, which may not land. My RTX 3060 Ti only trains the small model once, and then it runs in the visitor's browser, so anyone can try a live demo on this site with a webcam. No video leaves the browser. I am working solo for now. Due Sun Dec 13.",
        weekly: [
          { week: 1, date: "Nov 15 (course week 6)", title: "Choose the project", plan: "Brainstorm ideas and pick one. No building yet.", result: "Picked a project and then changed it. I first chose an eye tracker, asked for more options on Nov 18, and switched to the Air Orchestra, a hand-gesture instrument with a live web demo. Nothing is built yet." },
          { week: 2, date: "Nov 22 (course week 7)", title: "Set up and Level 1", plan: "Make the repo and log, and build the demo page: webcam hand tracking that plays sound, with pitch from height, volume from a pinch, and a scale lock. Put it on this site.", result: "Built the first version and tested it with my hand and webcam on my PC. Sound plays when I pinch my fingers, and the pitch changes as I raise or lower my hand. It has a how-to-play guide with hand diagrams and 10 tests that run without a camera. Not done yet: it is not on this site, and the gesture model is not trained. I also started a second Claude session on my PC to collect gesture data and train the model. A list of songs it can play is a future goal." },
          { week: 3, date: "Nov 29 (course week 8)", title: "Level 2 begins", plan: "Record my own gesture data, train the gesture model on my PC, and load it in the browser so hand shapes play chords. Add a loop recorder.", result: "I changed my Moonshot. Instead of a stand-alone air instrument, I am building Moonball, a 3D streetball game for Windows and the web, and the Air Orchestra hand tracking became its hand mode. This week I built the player, ball physics and a timed shot meter, six dribble moves chosen by the direction of a right-stick flick, smoother animation, a main menu with a Freestyle mode and a ball machine that passes to me, a settings screen where every key, button, camera and graphics option can be changed, and the web version you can play from this card. In hand mode my left hand moves the player, a pinch shoots, a swipe does a dribble move and a fist asks for a pass. My webcam works in it on my PC, but I still have to tune how the gestures feel. Controller support is written but not tested with a real controller yet. 99 automated tests pass. Not done yet: 2v2 and 3v3 with AI teammates, the Moon court and crowd, and my own trained gesture model." },
          { week: 4, date: "Dec 6 (course week 9)", title: "Teams and the Moon", plan: "Build 2v2 and 3v3 with AI teammates and opponents, the buttons that give my teammates orders, and a menu to pick teams. Turn the court into the Moon with a crowd that cheers and boos. Test hand mode and a controller with other people and record a demo video.", result: "I built 2v2 and 3v3 against AI teammates and opponents. Before a game I pick my player. 3v3 has a point guard, a lockdown defender and a center. 2v2 has a taller shooting guard and the same center. The other team has the same lineup. Each role has its own ratings for shooting, speed, defense, rebounding and finishing. 3v3 is played full court and 2v2 is half court, make it, take it, to 21. I play-tested after every round of changes and sent feedback four times. The game gained contests that shrink the green window, steals, blocks, jump rebounds, layups and dunks, screens, box-outs, a real jump shot, a shot clock, out of bounds, and pause and resume. A referee's whistle and an inbound pass now follow every dead ball. A score box at the bottom right shows whose ball it is, and a yellow ring marks my player. Movement is faster and looser. 161 automated tests pass, and the Live demo has all of it. Not done yet: the Moon court and crowd (it is still a city court), the buttons that give my teammates orders, testing with other people, and a demo video." },
          { week: 5, date: "Dec 7 show, Dec 13 due", title: "Show and submit", plan: "Show Moonball live in class on Dec 7. Build the Windows installer, then finish the card, the log and my reflection by Dec 13.", result: "I built the Windows installer for Moonball. While testing it I found that the build tool had left out two Three.js files, so the installed game showed its menu but never started. After the fix, a full 3v3 game runs in the installed version. Then I built the Moon court with an astronaut crowd, four more courts to choose from, Moon team vs Sun team, and multiplayer: same-WiFi games in the app and copy-paste codes that also work between the app and the browser. I tested multiplayer with two copies of the game on my PC, since I do not have a second computer. When I heard a buzz in the whistle, I replaced the made-in-code sounds with a real whistle recording and a real crowd recording, both from Freesound and credited in the repo. Version 0.2.1 is the download on this card. The Live demo is still the easiest way to play. The installer is not code-signed, so Windows shows a warning before it runs. Not done: orders for my teammates, testing with other people on separate computers, and a demo video." }
        ],
        tags: ["JavaScript", "Three.js", "Electron", "MediaPipe", "Computer Vision"], repo: "https://github.com/IbrahimCart/moonball", demo: "https://ibrahimcart.github.io/moonball/", download: "https://github.com/IbrahimCart/moonball/releases/download/v0.2.1/Moonball-Setup-0.2.1.exe", video: "https://github.com/IbrahimCart/moonball/blob/6a4e540f135267d5d05a89873ba6a1a12afd331b/demo/moonball-demo.mp4"
      }
    ]
  }
  // Example for a future class:
  // {
  //   code: "TCSS 4xx", title: "Course name", term: "Winter 2027",
  //   description: "...", log: "", repo: "",
  //   artifacts: [ { title: "...", status: "released", week: 1, summary: "...", tags: [], repo: "", demo: "" } ]
  // },
];

const PROJECTS = [
  {
    title: "Python Quest",
    summary: "A game-like Python course that runs in the browser and is built for phones. It has 10 units and 33 short lessons, from variables to classes, with tap-to-code exercises (fill in blanks with word chips, put code lines in order) so you do not have to type on a phone. Real Python runs in the page with Pyodide, so any example can be run and your code is checked instantly. There are hearts, a daily XP goal, levels, streaks and badges, and it works offline after the first load. I built it over Nov 23 and 24. Reflection: the first version made the code challenges too easy, so I changed them into problem-style tasks with hidden edge-case tests and hints that cost XP. Then I added a walkthrough that appears after a wrong answer and is followed by a similar problem, and topic practice where every problem is built with fresh random values and checked against a reference solution, so answers cannot be memorized.",
    tags: ["JavaScript", "Pyodide", "PWA", "Education"],
    repo: "https://github.com/IbrahimCart/python-quest",
    demo: "https://ibrahimcart.github.io/python-quest/"
  },
  {
    title: "ThreePeat Media Player",
    summary: "A sideloaded Roku app that puts YouTube and Twitch in one place, signed in to my own accounts, with a small Python helper on my computer that does the heavy lifting for YouTube playback. I wanted my subscriptions, recommendations and Twitch follows on the living-room TV without juggling apps. It has a sidebar, History, Liked and Playlists pages, Twitch chat beside live streams, and it preloads a YouTube video while its tile is highlighted. I built it from Oct 30 to Nov 13 across 26 commits and renamed it from Duo Player. Reflection: some ideas did not survive. I added live previews on Twitch tiles and reverted them the same day, and I dropped a YouTube Lite mode when I renamed the app. A real bug came from a small case, where the Liked page crashed on videos whose length was a whole number of minutes. Another fix was the focus outline being cut off on the top row and left column.",
    tags: ["BrightScript", "Roku SceneGraph", "Python"],
    repo: "https://github.com/IbrahimCart/ThreePeat-Media-Player",
    demo: ""
  }
];
