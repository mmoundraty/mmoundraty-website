/**
 * Works out how to set a few words as large as possible inside a box.
 *
 * Every way of breaking the words into lines is tried. One line reads best, so
 * an extra line is only used when it lets the text grow by a quarter or more.
 */

const MAX_FONT_SIZE = 190;
const SINGLE_LINE_HEIGHT = 0.94;
const STACKED_LINE_HEIGHT = 1.04;
const MIN_GAIN_FOR_EXTRA_LINE = 1.25;

/**
 * Lists every way to break words into lines, fewest lines first.
 *
 *   lineBreakOptions(['Ada', 'Lovelace'])
 *   // [[['Ada', 'Lovelace']], [['Ada'], ['Lovelace']]]
 */
export function lineBreakOptions([firstWord, ...otherWords]) {
  let options = [[[firstWord]]];

  for (const word of otherWords) {
    options = options.flatMap((lines) => {
      const earlierLines = lines.slice(0, -1);
      const lastLine = lines.at(-1);
      return [
        [...earlierLines, [...lastLine, word]],
        [...lines, [word]],
      ];
    });
  }

  return options.sort((a, b) => a.length - b.length);
}

/**
 * @param {object} box
 * @param {string[]} box.words
 * @param {(text: string) => number} box.measure  Width of a text set at 1px.
 * @param {number} box.width
 * @param {number} box.height
 * @returns {{ lines: string[], fontSize: number, lineHeight: number }}
 */
export function fitLines({ words, measure, width, height }) {
  let best = null;

  for (const option of lineBreakOptions(words)) {
    const lines = option.map((line) => line.join(' '));
    const lineHeight = lines.length === 1 ? SINGLE_LINE_HEIGHT : STACKED_LINE_HEIGHT;
    const widestLine = Math.max(...lines.map(measure));
    const fontSize = Math.min(
      width / widestLine,
      height / (lines.length * lineHeight),
      MAX_FONT_SIZE,
    );

    const isTaller = best !== null && lines.length > best.lines.length;
    const sizeToBeat = isTaller ? best.fontSize * MIN_GAIN_FOR_EXTRA_LINE : (best?.fontSize ?? 0);
    if (fontSize > sizeToBeat) best = { lines, fontSize, lineHeight };
  }

  return { ...best, fontSize: Math.floor(best.fontSize) };
}
