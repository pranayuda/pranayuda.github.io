/** Shorthand for document.querySelector. */
export const $ = (selector, root = document) => root.querySelector(selector);

/**
 * Relative URL of an image in a project's folder.
 * No leading slash, so the site also works under a repository subpath.
 */
export const projectImage = (project, file) => `assets/images/projects/${project.id}/${file}`;
