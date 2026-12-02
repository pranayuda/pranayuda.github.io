import { $, projectImage } from './utils.js';

function modalTemplate(p) {
  const img = f => projectImage(p, f);
  return `
    <div class="m-hero">${p.cover ? `<img src="${img(p.cover)}" alt="${p.title} key art">` : `<div class="nda"><div class="thumb"><div class="ph">Under NDA</div></div></div>`}
      <button type="button" class="m-close" aria-label="Close">×</button></div>
    <div class="m-body">
      <span class="mono m-status">${p.status}</span>
      <h3 id="m-title">${p.title}</h3>
      <div class="meta">
        <div><span class="mono">Role</span><b>${p.role}</b></div>
        <div><span class="mono">Context</span><b>${p.context}</b></div>
        <div><span class="mono">Platform</span><b>${p.platform}</b></div>
        <div><span class="mono">Team</span><b>${p.team}</b></div>
      </div>
      <p>${p.overview}</p>
      <h4>What I built</h4>
      <ul class="points">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
      ${p.video ? `<h4>Gameplay</h4><div class="video"><iframe src="${p.video}" title="${p.title} gameplay video" allowfullscreen loading="lazy"></iframe></div>` : ''}
      ${p.gallery.length ? `<h4>Screens</h4><div class="gallery ${p.tall ? 'tall' : ''}">${p.gallery.map((g, i) => `<button type="button" data-src="${img(g)}" aria-label="Enlarge screenshot ${i + 1}"><img src="${img(g)}" alt="${p.title} screenshot" loading="lazy"></button>`).join('')}</div>` : ''}
      ${p.todo ? `<div class="todo">${p.todo}</div>` : ''}
      ${p.links.length ? `<div class="m-links">${p.links.map(l => `<a class="btn solid" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>` : ''}
    </div>`;
}

/**
 * Case-study modal + screenshot lightbox.
 * Opens from card clicks and from #project-id links (deep links / hashchange).
 */
export function initProjectModal(projects) {
  const modal = $('#modal');
  const lightbox = $('#lightbox');
  const lightboxImg = $('img', lightbox);
  const isProjectHash = () => projects.some(p => '#' + p.id === location.hash);

  function openProject(id, push = true) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    modal.innerHTML = modalTemplate(p);
    modal.showModal();
    modal.scrollTop = 0;
    if (push) history.replaceState(null, '', '#' + p.id);
  }

  modal.addEventListener('close', () => {
    if (isProjectHash()) history.replaceState(null, '', location.pathname + location.search + '#work');
  });

  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.m-close')) return modal.close();
    const g = e.target.closest('.gallery button');
    if (g) {
      lightboxImg.src = g.dataset.src;
      lightboxImg.alt = $('img', g).alt;
      lightbox.showModal();
    }
  });

  lightbox.addEventListener('click', () => lightbox.close());

  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) openProject(card.dataset.id);
  });

  function route() {
    const id = location.hash.slice(1);
    if (projects.some(p => p.id === id)) openProject(id, false);
  }
  addEventListener('hashchange', route);
  route();
}
