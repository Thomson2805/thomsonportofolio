/* Project Details V2: adds a bottom-right Details button to every CMS-rendered project card. */
(() => {
  const grid = document.getElementById('projectList');
  if (!grid) return;
  const slugify = text => String(text || '').toLowerCase().normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const style = document.createElement('style');
  style.textContent = `
    #projectList .project-card, #projectList .card {
      display: flex !important; flex-direction: column !important;
      position: relative; height: 100%; min-height: 100%;
    }
    #projectList .project-body, #projectList .card-body {
      display: flex !important; flex-direction: column !important;
      flex: 1 1 auto !important; min-width: 0;
    }
    #projectList .project-details-button {
      align-self: flex-end !important; margin: auto 0 0 auto !important;
      display: inline-flex; align-items: center; justify-content: center;
      padding: 11px 20px; min-height: 44px; border-radius: 11px;
      background: linear-gradient(110deg,#4977d1,#4faeaa); color: #fff !important;
      font-size: 12px; font-weight: 800; text-decoration: none;
      box-shadow: 0 10px 26px rgba(73,119,209,.2);
      transition: transform .25s,box-shadow .25s;
    }
    #projectList .project-details-button:hover { transform: translateY(-4px);
      box-shadow: 0 18px 35px rgba(73,119,209,.33); }
    #projectList .project-details-button:focus-visible { outline: 3px solid #78d3ca; outline-offset: 3px; }
  `;
  document.head.appendChild(style);

  function enhance() {
    grid.querySelectorAll('.project-card, .card').forEach(card => {
      if (card.querySelector('.project-details-button')) return;
      const title = card.querySelector('h3')?.textContent?.trim();
      if (!title) return;
      const body = card.querySelector('.project-body, .card-body') || card;
      const link = document.createElement('a');
      link.className = 'project-details-button';
      link.href = '/project.html?project=' + encodeURIComponent(slugify(title));
      link.textContent = 'Details →';
      link.setAttribute('aria-label', 'View details for ' + title);
      link.addEventListener('click', () => {
        try {
          sessionStorage.setItem('thomsonProjectReturn', JSON.stringify({
            url: location.pathname + location.search + '#portfolio',
            scrollY: window.scrollY,
            time: Date.now()
          }));
        } catch (_) {}
      });
      body.appendChild(link);
    });
  }
  enhance();
  new MutationObserver(enhance).observe(grid, { childList: true, subtree: true });

  // Restore the exact scroll position when returning from a detail page.
  try {
    const raw = sessionStorage.getItem('thomsonProjectRestore');
    if (raw) {
      sessionStorage.removeItem('thomsonProjectRestore');
      const data = JSON.parse(raw);
      if (Date.now() - data.time < 30 * 60 * 1000) {
        let attempts = 0;
        const restore = () => {
          window.scrollTo({ top: Math.max(0, Number(data.scrollY) || 0), behavior: 'instant' });
          if (++attempts < 12) setTimeout(restore, 100);
        };
        if (document.readyState === 'complete') restore();
        else window.addEventListener('load', restore, { once: true });
      }
    }
  } catch (_) {}
})();
