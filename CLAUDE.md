# Working on this site

Mitchell's portfolio, styled after his Roblox game Bento House. Plain HTML, CSS and JavaScript modules. There is no framework, no build step and no runtime dependency, so what is in the repository is what visitors get. Keep it that way unless he asks for something else.

## Commands

- `npm run dev` serves the site at http://localhost:3000
- `npm run check` runs the linters, the format check and the tests
- `npm run format` fixes the formatting

## How it fits together

1. `index.html` has the page structure, with empty containers for anything that repeats.
2. `content/` has the words, links and picture paths. No markup and no logic.
3. `src/main.js` passes the content to the components. It is the only file that knows about both.
4. `src/components/` has one file for each part of the page.
5. `src/utils/` has helpers and logic that draw nothing themselves. Put anything worth testing here, as pure functions.
6. `styles/` has one file for each component or section, loaded by `styles/main.css`.
7. `tools/kitchen-painting/` has the Python scripts that paint the artwork in every section. They are not published.

## JavaScript

- `render...` functions fill an element once. `create...` functions also make it respond. Both take the element first, then the content.
- Components do not import from `content/`, apart from types, or look for elements outside the one they were given.
- Build markup with the `html` tag from `src/utils/html.js`, which escapes every value. Never assign a plain string to `innerHTML`.
- Use `scrollBehavior` from `src/utils/motion.js` for every scroll, so reduced motion is respected.
- Content shapes are JSDoc types, next to the data they describe. Update them when a field changes.

## CSS

- Name classes `block`, `block__element` or `block--modifier`. No ids and no inline styles, except values that JavaScript calculates.
- Colors and fonts used in more than one file live in `styles/base/tokens.css`.
- The cascade layers are `base`, `components`, `sections`. Later layers win, so there is no need for longer selectors or `!important`.
- Media queries go at the end of the file they affect. The breakpoints are 480, 760, 900, 960 and 1080.

## Look

- Everything should feel like the game: hand-inked outlines, warm paper, painted steel and wood. Use `.ink-box` for paper and `.button` for buttons.
- Avoid what the game would never have: thin gray borders, soft floating cards, generic icons.
- `--font-title` is for headings and buttons, `--font-body` for text, `--font-handwriting` for notes and captions, `--font-shutter` only for lettering painted on the shutters.
- Only add motion that answers something the visitor did.
- Paint new scenes and backgrounds with Pillow, using the brushes in `tools/kitchen-painting/brush.py`: thick uneven brown outlines, thin inner lines, mottled paint, brushed wood. The kitchen in About is the reference.
- Keep backgrounds simple and cozy. The wall behind text stays calm, detail goes to the edges, and text sits on paper.

## Do not bring back

Mitchell tried these and turned them down:

- Clean vector scenes with flat colors. They look AI-made.
- Flat, empty backgrounds in About, such as the red curtain or a plain tan wall.
- Busy or repeating patterns behind the content, such as the navy wave wallpaper, or a hard line where one background meets another.
- Old artwork reused as a new background.
- Icons or pictures on the experience tickets. They stay plain paper.
- Checkboxes, icons or lines that expand on the skills menu. It lists each skill and its tools, and the dishes in the box lead to the work.
- Light and dark mode.
- Sections squeezed to fit one screen, or scrolling that snaps to each section.

## Words

- Sentence case, short plain sentences, no em-dashes.
- Buttons say what happens: "Copy message", not "Submit".
- Only state what Mitchell has said or what is in his resume. Do not invent numbers or results.

## Before finishing a change

1. `npm run check` passes.
2. Nothing scrolls sideways at 360, 820 or 1440 pixels wide.
3. It works with the keyboard alone.
