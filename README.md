# Mitchell Moundraty’s portfolio

**[Explore the portfolio](https://mmoundraty.github.io/)** · [Résumé (PDF)](assets/mitchell-moundraty-resume.pdf) · [Email me](mailto:mmoundraty@ucsd.edu)

I’m Mitchell, a computer science student at UC San Diego. I built this portfolio around my Roblox restaurant game, **Bento House**. The shop shutter rolls up to reveal my bio, and I turned the in-game cookbook into a way to browse my projects.

[![The project cookbook open to Bento House, with illustrated features on the left and a screenshot of the restaurant kitchen on the right.](docs/project-cookbook.png)](https://mmoundraty.github.io/#bento-house)

## Selected projects

| Project                                                          | What I built                                                                                      | Links                                                                                                                |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [Bento House](https://mmoundraty.github.io/#bento-house)         | A Roblox game where players take orders, pack bento boxes and upgrade their kitchen.              | [Play on Roblox](https://www.roblox.com/games/110686994398316/Bento-House)                                           |
| [Spell detection](https://mmoundraty.github.io/#spell-detection) | An MQTT pipeline and Flask dashboard for a phone that recognizes wand gestures and spoken spells. | [Watch the demo](https://youtu.be/m5UrVXUDBwA) · [Code](https://github.com/BenMiller0/computer_vision_spell_casting) |
| [Card game](https://mmoundraty.github.io/#card-game)             | The game loop, menus and cutscenes for a browser card game against a bot.                         | [Code](https://github.com/Team-Black-Hat-White-Hat/Card-Game-Project)                                                |

## How the site works

The browser loads HTML, CSS and JavaScript modules directly. There’s no build step or runtime dependency. [`src/main.js`](src/main.js) connects the data in [`content/`](content/) to the [components](src/components/).

- Drag the [shutter](src/components/shutter.js) or use Enter on its handle. It starts open for visitors who prefer reduced motion.
- Each [cookbook tab](src/components/project-book.js) has a shareable URL. Use the arrow keys to switch projects while a tab has focus.
- The [photo carousel](src/components/photo-strip.js) uses each photo’s center to track the active dot, so portraits and landscapes can share a row. After a swipe or dot selection, autoplay resumes if it was on. Pause lasts until you press Play, even if you refresh the tab.

## Run locally

Use [Node.js](https://nodejs.org/) 24.x (24.15.0 or newer) to match CI. Other supported versions are listed in [`package.json`](package.json).

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The local server lets the browser load the JavaScript modules.

Run `npm run check` before pushing. It runs ESLint, Stylelint, Prettier and the [Node.js tests](tests/). Use `npm test` to run just the tests or `npm run format` to apply Prettier.

## Update the portfolio

| Change                                          | Where to edit                                                                          |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| Bio, contact links and the “Open for work” sign | [`content/profile.js`](content/profile.js)                                             |
| Photo order, dimensions and alt text            | [`content/photos.js`](content/photos.js)                                               |
| Experience and skills                           | [`content/jobs.js`](content/jobs.js) and [`content/skills.js`](content/skills.js)      |
| Footer links                                    | [`content/footer-links.js`](content/footer-links.js)                                   |
| Résumé                                          | Replace [`assets/mitchell-moundraty-resume.pdf`](assets/mitchell-moundraty-resume.pdf) |
| Page title and search description               | [`index.html`](index.html)                                                             |

### Add a project

1. Copy [`card-game.js`](content/projects/card-game.js) for a project with a diagram or [`bento-house.js`](content/projects/bento-house.js) for a gallery.
2. Give the project a unique, lowercase ID such as `my-game`. That ID becomes its link, `/#my-game`.
3. Put the artwork in `assets/projects/my-game/` and update the paths and alt text.
4. Import the project in [`content/projects/index.js`](content/projects/index.js) and add it to the `projects` array in the desired tab order.

### Add a photo

Save a WebP copy in [`assets/about/photos/`](assets/about/photos/) and add its path, dimensions and description to [`content/photos.js`](content/photos.js). Keep full-resolution originals in `assets/pics/`, which [`.gitignore`](.gitignore) excludes from Git.

## Deployment

Set **Settings → Pages → Source** to **GitHub Actions**. The [deployment workflow](.github/workflows/deploy.yml) checks pull requests and pushes to `main`. After a push to `main` passes, it publishes `index.html`, `assets/`, `content/`, `src/` and `styles/` to GitHub Pages.
