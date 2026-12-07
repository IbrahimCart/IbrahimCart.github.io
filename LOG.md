# TCSS 490 Prompt Log

A running log of the AI prompts I used this quarter, what I asked for and what I kept or changed.

## Template

### Week N: Artifact NN, short title
- **Date:**
- **Tool / model:**
- **Prompt:**
- **What it produced:**
- **What I changed and why:**

---

### Week 2: Artifact 01, Portfolio Setup
- **Date:** 2026-10-11
- **Tool / model:** Claude (Cowork)
- **Prompt:** "Make a front-end portfolio website for my projects this quarter and host it on GitHub."
- **What it produced:** A static HTML/CSS/JS site with a data file (`projects.js`) for projects, deployed to GitHub Pages.
- **What I changed and why:** Restructured it around TCSS 490 with five artifacts and this log, to match the course template.

### Week 3: Artifact 02, Discord Music Bot
- **Date:** 2026-10-18
- **Tool / model:** Claude Code (Claude Opus 5.5 / Sonnet 5.5)
- **Prompt:** "Add this Discord bot to my portfolio website as Artifact 2."
- **What it produced:** A new released artifact entry in `projects.js` describing the bot (Python, discord.py, yt-dlp, Spotify support) and this log entry.
- **What I changed and why:** Made the bot's repository public and linked it from the card.

### Week 4: Artifact 03, AI Inside It
- **Date:** 2026-10-22
- **Tool / model:** Claude Code (Claude Opus 5.5 / Sonnet 5.5)
- **Prompt:** "Build a Python application that uses Claude Code to review changes in GitHub repositories and provide feedback about code quality, potential bugs, security concerns, and recommended tests."
- **What it produced:** A separate repo, [ai-code-reviewer](https://github.com/IbrahimCart/ai-code-reviewer): a Python CLI that runs `claude -p` with no tools and a JSON schema, checks the findings against the real diff, and can post inline review comments on a PR. It also produced 30 tests, a README, a project log and a demo PR. This site got the Artifact 3 card and this entry.
- **What I changed and why:** Dropped the first idea of a GitHub Action, since it would need a paid API key, and ran on `claude -p` instead. Changed the fake secret in the sample diff so GitHub secret scanning would not block the push. Fixed a path-cleanup bug I spotted while writing the checks, where a leading `.` was stripped from `.github/...`, and added a test for it.

### Week 6: Artifact 01 update, Game-world redesign
- **Date:** 2026-11-04
- **Tool / model:** Claude Code (Claude Opus 5.5)
- **Prompt:** "I want the website to be a video game theme where each artifact is a location on a map that a person can go to. I want there to be a little character that is supposed to be the visitor that goes along the trail to the next artifact based on the visitor's cursor." I followed up with many smaller prompts as I tested each version on a local preview.
- **What it produced:** A full-screen game world built from the same `projects.js` data. The portfolio is a hub island in an ocean, and each other artifact is an island in its own biome (autumn, desert, snow), joined to the hub by a bridge. A pixel traveler walks the bridges toward the cursor. Clicking an island opens its card in a side panel, which shows an About me when nothing is selected. Small islets with stepping stones hold places for future projects. The Moonshot is a launch island: clicking it flies a rocket off the map, the camera pulls back to a rotating 3D Earth (WebGL) and the rocket lands on the moon. "Back to Earth" plays the trip in reverse.
- **What I changed and why:** The first version was a flat trail map with the card under it, so I asked for the game style across the whole page and for cards to pop up at the side. When the map felt too zoomed in, I changed the idea to islands joined by bridges, with the portfolio in the middle, and then asked for a less even, more natural layout. I moved the future-project islets to branch off the portfolio island instead of the Discord bot island. For the Moonshot I asked for an astronaut-themed island with a rocket launch to the moon, for Earth to stay visible and slowly turn, for a real zoom out from a sphere instead of a circle mask, and for bigger islands on the globe and less grid-like stars. I also kept the course title as it was, and I still need to rewrite the About me text in my own words.

### Week 6: Artifact 01 update, Moonshot polish, day and night, email card
- **Date:** 2026-11-10
- **Tool / model:** Claude Code (Claude Sonnet 5.5)
- **Prompt:** Many short prompts while testing the Moonshot trip on a local preview, for example: "going to moonshot, there is a little cut between the stationary globe and the animation that's noticeable. try and make it as seamless as possible", "in the moonshot, the rocket, the character, or the flag dont look like they are on the moon. they are kinda hovering", "let the dark and light modes make the time of the day change as well in the world", "now when the moonshot is clicked during light mode let it be an eclipse and change the sky to a orangish sky", "when i click the contact button, i dont like that it covers the top bar that has my name", "when someone clicks my email, i want it to open up a card that displays my email. i dont want it to launch their email app on their computer", and "when i click on my contact button while im on the moonshot artifact and it doesn't have an animation coming from the moonshot page. it glitches to the main earth page then slides up to the big dipper".
- **What it produced:** A seamless map-to-globe handoff with natural coastlines and no blue rectangle; a rocket with legs, an astronaut and a flag standing on the moon; light mode as daytime and dark mode as night across the sky strip, the Big Dipper and the Contact sky; an eclipse version of the trip in light mode with an orange sky, a sun that is already in place and a moon that darkens as it covers the sun; a Contact transition that leaves the top bar visible and slides down over the moon scene instead of flashing the map; an email card with a Copy button in place of the mail app; and the page scroll position restored after the trip.
- **What I changed and why:** I kept asking for fixes after looking at each version, because small things only showed up when I watched the trip run: the cut between the map and the globe, islands covering the continents, and the crew floating above the moon. I also moved my contact email to my Outlook address and moved my commits onto my IbrahimCart GitHub account so they show on my contribution graph. Still not tested: light mode on the "Back to Earth" return and phone-sized screens for the new changes.

### Week 8: Artifact 05, The Moonshot becomes Moonball
- **Date:** 2026-11-29
- **Tool / model:** Claude Code (Claude Opus 5.5)
- **Prompt:** I pasted my "Streetball Moonshot: PC build brief" (an 8-step plan with permission rules), then many short prompts while testing, for example: "before we go too far i want the court to be on the moon", "they animation looks so stiff", "make it compatible with a xbox controlelr", "actually add the ahnd gestures as a togle on/off right now so it can be used in the freestyle mode", "its detecting my elgato as a camera but not seeing my logitech camera" and "Add it to my artifacts 490 portfolio site … and update the week three moonshot card".
- **What it produced:** A separate public repo, [moonball](https://github.com/IbrahimCart/moonball): a 3D streetball game built with Electron and Three.js that also plays on the web through GitHub Pages. It has a main menu with Freestyle (2v2 and 3v3 coming soon) and a ball machine that passes to me, six dribble moves picked by the direction of a right-stick flick, Xbox controller support, smoother animation, a settings screen for keys, buttons, cameras and graphics, a hand mode that reuses my Air Orchestra hand tracking with MediaPipe running inside the game, and 99 automated tests. On this site the Moonshot card now shows Moonball with a Live demo button.
- **What I changed and why:** Air Orchestra wasn't as fun as I wanted it to be. I wanted to make something fun to use, so I took its hand-tracking mechanics and put them into a game I would enjoy. Along the way I moved the court to the Moon with a crowd, chose 2v2 and 3v3 instead of 1v1, locked myself to one player who gives orders to AI teammates, asked for moves in the style of real players, and renamed the game Moonball. When my webcam showed a black picture, it turned out the game could only see my Elgato capture card; after a one-character fix it found my Logitech webcam. Still not tested: a real controller, how the hand gestures feel, and other people playing it.

### Week 9: Artifact 05 update, Moonball teams and feedback rounds
- **Date:** 2026-12-07
- **Tool / model:** Claude Code (Claude Opus 5.5)
- **Prompt:** Short prompts while play-testing, for example: "So for 3v3, I don't want it to be take it back, make it a full court", "there's no steal animation", "Dribble moves still don't face the rim when they're done", "every time the ball is scored I want … a referee's whistle played", "add a small indicator under the user" and "update the week 4 of the moonshot".
- **What it produced:** 2v2 (half court, make it, take it) and full-court 3v3 against AI teammates and opponents, to 21, with a pick-your-player screen: point guard, lockdown defender and center in 3v3, a taller shooting guard and the center in 2v2, each with its own ratings, and the same lineup on both teams. Over four feedback rounds: contests, steals, blocks, rebound jumps, layups and dunks, screens, box-outs, a real jump shot, a shot clock, out of bounds, pause and resume, a referee's whistle with a walked-out inbound pass after every dead ball, a score box with a whose-ball pop-up, a ring under my player, and faster, looser movement. 161 automated tests. The Live demo and the Moonshot card's week 4 are updated.
- **What I changed and why:** After each round I played it and said what still felt wrong: 3v3 should be full court with no take-back, I wanted roles to pick from, the movement looked stiff, there were no steal, screen or box-out animations, dribble moves didn't end facing the rim, the game cut straight to the next possession after a basket, and it was hard to find my player in a crowd. Not done yet: the Moon court and crowd, orders for teammates, testing with other people, and a demo video.
