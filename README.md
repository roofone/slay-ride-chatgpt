# Slay Ride Web

![JavaScript](https://img.shields.io/badge/JavaScript-Three.js-blue)
![ChatGPT MCP](https://img.shields.io/badge/ChatGPT-MCP-412991)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020)

[Play in your browser](https://slay-ride-chatgpt.roofone.workers.dev/) · [Read the public case study](https://slay-ride-chatgpt.roofone.workers.dev/case-study/)

**Santa has gone evil. I built a game with AI and used a computer player to test what worked.**

Slay Ride is a first-person shooter that runs in a web browser, on a computer or a phone. I set the direction in
plain English and used AI to implement the game, build a computer player and review the results. I chose
what to fix and what evidence would justify the change.

I built Slay Ride with my son as a learning exercise. A game is a good place to study that way of working.
Anyone can see whether a change is any good, a mistake costs nothing, and "make it more fun" is as vague
as most real requests.

![The toy factory: a giant leering Santa face with glowing eyes, its fanged mouth around a striped door, with elves and a present that has teeth](site/case-study/images/factory.jpg)

*I asked for a "grimmer" factory with ironic Christmas decorations. The exit is through his mouth. This scene
was posed for the picture.*

It is a personal project. I'm Jamison Roof. I lead technology transformation programs, and I build things
like this to learn first-hand what changes when AI does the work: what to hand over, what to keep, and
what counts as proof.

[A small transformation](#a-small-transformation) · [How the work was split](#how-the-work-was-split) ·
[What the tests showed](#what-the-tests-showed) · [Where it fails](#where-it-fails) ·
[What I learned](#what-i-learned) · [Use it in a workshop](#use-it-in-a-workshop) · [Play it](#play-and-install)

## A small transformation

It's only a game, but directing the work raised the questions a business faces when it hands work to AI.

| Question | Answer here |
| --- | --- |
| What outcome matters? | A game that is fun and hard enough to be worth finishing. More features are only a means to that |
| Where did it start? | A computer player that beat 20 of 20 games on Hard and died in only one of them. The game was too easy |
| What changed first? | Enemies that attack from a distance. They addressed the two biggest problems at once: backing away beat everything, and the cabin roof was a safe spot |
| What did AI take on? | Writing the code, running the tests, and reviewing the game |
| What did I keep? | The idea, the style, the priorities, and the decision to merge each round |
| How will we know it worked? | Simulated games before and after each round. The [results](#what-the-tests-showed) are mixed, and the next fix is clear |

## How the work was split

```mermaid
flowchart LR
    A["I ask,<br/>in plain English"] --> B["AI agent<br/>writes the code"]
    B --> C["Computer player<br/>runs whole games"]
    B --> D["Agent checks<br/>screenshots"]
    C --> E["Agent reports results,<br/>gaps and advice"]
    D --> E
    E --> F{"I decide"}
    F -->|"change it"| A
    F -->|"good enough"| G["Merge"]
```

The clearest example came when I asked the agent what it thought of the game. It listed six weaknesses, most
important first, and named one it had caused itself: its new rocket jump let players reach a roof where
nothing could hurt them. It also said what it couldn't judge, which was how the game feels and sounds. I
took five of the six and left the game's length alone.

| The AI's job | What kept it honest |
| --- | --- |
| Write the features | Each December round was run in simulated games and checked in screenshots before I was asked to approve it |
| Test the game | The computer player uses the same controls, physics and damage as a person, and can't turn instantly |
| Judge its own work | It had to say what it hadn't checked. Every report listed what was still unproven |
| Change the shared copy | It committed and merged only after I said yes |

The computer player is ordinary code the agent wrote. It runs in the browser and uses no model API.

![Level 1 with a "Computer playing" label on screen, as a present with teeth runs at the player](site/case-study/images/computer-playing.jpg)

*Press B and the computer takes over. Press a move key and you have it back.*

## What the tests showed

The computer player ran 20 full games on Hard for the first and latest versions below, and a smaller set for the middle
one. A game that rarely kills it is too easy.

| Version | Hard games in which it died |
| --- | --- |
| Rockets and faster movement | 1 of 20 |
| Snowball-throwing, faster elves | About half |
| Melee, traps and exploding scenery (now) | 3 of 20 |

It still won every game in the latest test: 20 on each of the three difficulties, with no errors. So the
middle round worked, and the latest one undid much of it. The new weapons and traps helped
the player more than the enemies. Raising the difficulty again is the next job.

## Where it fails

- **It's too easy again,** as the table shows.
- **A bot isn't a person.** It can show that a level can be finished, not that it's fun. The game hasn't had a
  structured test with real players.
- **Phones are only tested in an emulator.**
- **There is no automated test suite.** The simulated games are run from the browser console, so nothing stops
  a bad change from being merged except someone running them.
- **Most of the code sits in one file** of about 2,700 lines. That was fine for a prototype, but it would need splitting
  before a team worked on it.

## What I learned

- **Building got cheap. Judging didn't.** The agent could produce a feature quickly. Knowing whether it made the
  game better took a starting measurement and a repeat of the same test.
- **Small samples mislead.** After the latest round, a slowed-down computer player, standing in for an average person,
  won one of three games. That looked about right. A run of ten, with a little more time allowed, won all ten.
- **Ask for the critique, not just the work.** The most useful thing the agent produced was a ranked list of what was wrong.
- **Adding can undo.** Each feature was good alone. Together they reversed an earlier gain, and only re-testing
  the whole game showed it.
- **Taste stays with a person.** Making the factory grim but funny was a decision. The agent could carry it out, not make it.

## Use it in a workshop

The game could also be a hands-on exercise for a leadership team. This is a proposal and hasn't been run
with a customer.

1. **Watch** the computer play one level. Ask the room: is this game any good, and how would you know?
2. **Choose** one change as a group, and write down what result would prove it worked.
3. **Build** it live with an AI agent, then run the same test again.
4. **Decide** together: keep it, change it or drop it. Who made that call, and on what evidence?
5. **Transfer** the questions to one process of their own: the outcome, the starting point, the first change,
   and the decisions a person keeps.

![Evil Santa above the mansion beneath the northern lights](site/case-study/images/boss.jpg)

## How it runs in ChatGPT

I built the original game with AI assistance. This edition packages the browser build as a fullscreen
ChatGPT widget and serves it on Cloudflare Workers. The game bundle comes from the original Slay Ride
repository at commit `1a22048`.

## Play and install

[Play in your browser](https://slay-ride-chatgpt.roofone.workers.dev/) and choose **Watch the computer play** for a demo.

To open the game inside ChatGPT:

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins) and choose **Add custom MCP server**.
2. Set the name to **Slay Ride** and use the server URL `https://slay-ride-chatgpt.roofone.workers.dev/mcp` with authentication set to **None**.
3. Create and install the plugin. In a new chat, select **@Slay Ride** and ask **“Open Slay Ride.”**

The fullscreen widget uses one read-only MCP launch tool. Preferences and scores stay in local browser storage when available. The app uses no analytics code or server-side player database.

See the [ChatGPT connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt) for workspace permissions and testing. The game and MCP endpoint are hosted on Cloudflare Workers. Gameplay runs in the browser and is available while the developer's computer is offline.

## Develop and deploy

Use Node.js 22 or later and run `npm ci`. For local development, `npm start` serves the widget at [localhost:8787/preview](http://127.0.0.1:8787/preview). To run the same entry point as the hosted Worker, use `wrangler dev`. Deploy with `wrangler deploy` from the Cloudflare account that owns the Worker.

## Update the game

Build the desired revision in a separate checkout of the original game and replace `game.html` with its generated `slay-ride.html`. Preserve the Three.js license notice and update the upstream revision above. Change the widget URI in `slay-ride.mjs` when shipping a change that requires clients to fetch a new widget.

## License

Slay Ride is licensed under [Apache License 2.0](LICENSE). The bundled Three.js library is distributed under the [MIT License](THREE-LICENSE.txt). See [NOTICE](NOTICE) and [third-party notices](THIRD-PARTY-NOTICES.txt).
