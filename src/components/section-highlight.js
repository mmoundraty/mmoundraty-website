/** Marks the header link for the section that crosses the middle of the screen. */

/** Shrinks the observed area to a thin line across the middle. */
const MIDDLE_OF_SCREEN = '-45% 0px -54%';

export function highlightCurrentSection(links, sections) {
  function markLink(sectionId) {
    for (const link of links) {
      if (link.hash === `#${sectionId}`) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) markLink(current.target.id);
    },
    { rootMargin: MIDDLE_OF_SCREEN },
  );

  markLink(sections[0].id);
  sections.forEach((section) => observer.observe(section));
}
