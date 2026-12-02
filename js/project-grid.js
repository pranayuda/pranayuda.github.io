import { projectImage } from './utils.js';

function cardTemplate(p) {
  const thumb = p.cover
    ? `<img src="${projectImage(p, p.cover)}" alt="${p.title} key art" loading="lazy">`
    : `<div class="ph">Under NDA<br>Add a GIF or<br>screenshot when allowed</div>`;
  return `<article class="card ${p.feature ? 'feature' : ''} ${p.nda ? 'nda' : ''} reveal" data-id="${p.id}" data-filter="${p.filter.join(' ')}">
    <div class="thumb">${thumb}<span class="badge ${p.live ? 'live' : ''}">${p.status}</span></div>
    <div class="body"><h3><button type="button" class="card-link">${p.title}</button></h3><div class="role">${p.role} · ${p.context}</div>
    <p class="hook">${p.hook}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div></div></article>`;
}

/** Renders one card per project into the grid container. */
export function renderProjectGrid(container, projects) {
  container.innerHTML = projects.map(cardTemplate).join('');
}

/** Wires the filter buttons: one pressed at a time, cards shown by data-filter. */
export function initProjectFilters() {
  const buttons = document.querySelectorAll('.filters button');
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f;
    document.querySelectorAll('.card').forEach(c => {
      c.style.display = (f === 'all' || c.dataset.filter.split(' ').includes(f)) ? '' : 'none';
    });
  }));
}
