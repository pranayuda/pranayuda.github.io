// Entry point (loaded with <script type="module">, so it runs after the HTML is parsed).
import { PROJECTS } from './data/projects.js';
import { JOBS } from './data/jobs.js';
import { $ } from './utils.js';
import { renderProjectGrid, initProjectFilters } from './project-grid.js';
import { renderTimeline } from './timeline.js';
import { initProjectModal } from './project-modal.js';
import { initReveal, initHeaderScroll } from './scroll-effects.js';

renderProjectGrid($('#grid'), PROJECTS);
renderTimeline($('#timeline'), JOBS);
$('#yr').textContent = new Date().getFullYear();

initProjectFilters();
initProjectModal(PROJECTS);
initReveal(); // after rendering, so generated cards and jobs are observed too
initHeaderScroll($('.site-header'));
