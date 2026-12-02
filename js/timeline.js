/** Renders the Experience timeline (one <li> per job). */
export function renderTimeline(container, jobs) {
  container.innerHTML = jobs.map(j => `<li class="job reveal"><span class="when mono">${j.when}</span>
  <div><h3>${j.role} · ${j.co}</h3><p>${j.desc}</p></div><span class="type mono">${j.type}</span></li>`).join('');
}
