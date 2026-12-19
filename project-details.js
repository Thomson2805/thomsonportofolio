/* Add Details buttons to project cards without replacing the current index.html.
   Works with cards rendered asynchronously from /content/projects.json. */
(() => {
  const slugify = value => String(value || '').toLowerCase().normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const grid = document.getElementById('projectList');
  if (!grid) return;
  const enhance = () => {
    grid.querySelectorAll('.project-card, .card').forEach(card => {
      if (card.querySelector('.project-details-button')) return;
      const title = card.querySelector('h3')?.textContent?.trim();
      if (!title) return;
      const button = document.createElement('a');
      button.className = 'project-details-button';
      button.href = './project.html?project=' + encodeURIComponent(slugify(title));
      button.textContent = 'Details →';
      button.setAttribute('aria-label', 'View details for ' + title);
      const body = card.querySelector('.project-body, .card-body') || card;
      body.appendChild(button);
    });
  };
  const style = document.createElement('style');
  style.textContent = `
    .project-details-button{display:inline-flex;align-items:center;justify-content:center;
      margin-top:18px;padding:11px 19px;border-radius:10px;background:linear-gradient(120deg,#4977d1,#4faeaa);
      color:#fff!important;text-decoration:none;font-size:12px;font-weight:800;letter-spacing:.01em;
      box-shadow:0 9px 25px rgba(73,119,209,.2);transition:transform .25s,box-shadow .25s}
    .project-details-button:hover{transform:translateY(-4px);box-shadow:0 17px 34px rgba(73,119,209,.3)}
    .project-details-button:focus-visible{outline:3px solid #78d3ca;outline-offset:3px}
  `;
  document.head.appendChild(style);
  enhance();
  new MutationObserver(enhance).observe(grid, { childList: true, subtree: true });
})();
