/** Works out the order of the cookbook's pages from its categories. */

/**
 * @typedef {import('../../content/projects/index.js').Category} Category
 * @typedef {import('../../content/projects/index.js').Project} Project
 *
 * @typedef {object} BookPage
 * @property {string} id  The address of the page, as in /#bento-house.
 * @property {Category} category
 * @property {Project | null} project  Null for a category with no projects yet.
 */

/**
 * One page for each project, and a blank one for each category without any.
 *
 * @param {Category[]} categories
 * @returns {BookPage[]}
 */
export function bookPages(categories) {
  return categories.flatMap((category) =>
    category.projects.length > 0
      ? category.projects.map((project) => ({ id: project.id, category, project }))
      : [{ id: category.id, category, project: null }],
  );
}

/** The page at an address. A category's own address opens its first page. */
export function pageAt(pages, id) {
  return pages.find((page) => page.id === id) ?? pages.find(({ category }) => category.id === id);
}
