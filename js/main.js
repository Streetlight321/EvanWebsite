/* ============================================
   Evan Peterman — Creative Portfolio
   Main JavaScript
   - Nav dropdown toggle (hover + click for mobile)
   - Aiyoria: tabs + worldbuilding entries from JSON
   - Art gallery: load from JSON, filter chips, lightbox
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavDropdown();
  initAiyoriaTabs();
  initWorldbuilding();
  initArtGallery();
});

/* ---------- Nav Dropdown ---------- */
function initNavDropdown() {
  const toggle = document.querySelector('.nav-toggle');
  const dropdown = document.querySelector('.nav-dropdown');
  if (!toggle || !dropdown) return;

  // Click toggle (works on mobile + desktop)
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-menu')) {
      dropdown.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdown.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- Aiyoria Tabs ---------- */
function initAiyoriaTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (!tabBtns.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) =>
        b.classList.toggle('is-active', b === btn)
      );
      document.querySelectorAll('.tab-panel').forEach((panel) =>
        panel.classList.toggle('is-active', panel.id === `tab-${target}`)
      );
    });
  });
}

/* ---------- Aiyoria Worldbuilding (JSON-driven) ---------- */
async function initWorldbuilding() {
  const list = document.getElementById('entry-list');
  const content = document.getElementById('entry-content');
  if (!list || !content) return;

  let entries = [];
  try {
    const res = await fetch('content/aiyoria-entries.json');
    entries = await res.json();
  } catch (err) {
    content.innerHTML =
      '<p><em>Could not load entries. If you opened this file directly, run a local server (see README).</em></p>';
    return;
  }

  if (!entries.length) {
    content.innerHTML = '<p><em>No entries yet.</em></p>';
    return;
  }

  list.innerHTML = entries
    .map(
      (entry, i) => `
      <li>
        <button data-index="${i}" class="${i === 0 ? 'is-active' : ''}">
          ${escapeHtml(entry.title)}
        </button>
      </li>`
    )
    .join('');

  const renderEntry = (entry) => {
    content.innerHTML = `
      <span class="entry-meta">${escapeHtml(entry.category || 'Entry')}</span>
      <h2>${escapeHtml(entry.title)}</h2>
      ${(entry.body || '')
        .split('\n\n')
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('')}
    `;
  };

  renderEntry(entries[0]);

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-index]');
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    list.querySelectorAll('button').forEach((b) =>
      b.classList.toggle('is-active', b === btn)
    );
    renderEntry(entries[idx]);
  });
}

/* ---------- Art Gallery (JSON-driven + filter + lightbox) ---------- */
async function initArtGallery() {
  const grid = document.getElementById('art-grid');
  if (!grid) return;

  let pieces = [];
  try {
    const res = await fetch('content/art-pieces.json');
    pieces = await res.json();
  } catch (err) {
    grid.innerHTML =
      '<p class="empty-msg">Could not load art pieces. If you opened this file directly, run a local server (see README).</p>';
    return;
  }

  let activeFilter = 'all';

  const render = () => {
    const filtered =
      activeFilter === 'all'
        ? pieces
        : pieces.filter((p) => p.category === activeFilter);

    if (!filtered.length) {
      grid.innerHTML = '<p class="empty-msg">No pieces in this category yet.</p>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p, i) => `
        <article class="art-card" data-index="${pieces.indexOf(p)}" tabindex="0" role="button" aria-label="View ${escapeHtml(p.title)}">
          <div class="art-thumb">
            ${p.image
              ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt || p.title)}" loading="lazy">`
              : 'placeholder'}
          </div>
          <div class="art-meta">
            <h3>${escapeHtml(p.title)}</h3>
            <div class="medium">${escapeHtml(p.medium || '')}</div>
            <p>${escapeHtml(p.description || '')}</p>
          </div>
        </article>`
      )
      .join('');
  };

  render();

  // Filter chips
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      document
        .querySelectorAll('.chip')
        .forEach((c) => c.classList.toggle('is-active', c === chip));
      render();
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxInfo = lightbox.querySelector('.lightbox-info');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  const openLightbox = (piece) => {
    lightboxImg.innerHTML = piece.image
      ? `<img src="${escapeHtml(piece.image)}" alt="${escapeHtml(piece.alt || piece.title)}">`
      : 'placeholder';
    lightboxInfo.innerHTML = `
      <span class="medium">${escapeHtml(piece.medium || '')}</span>
      <h2>${escapeHtml(piece.title)}</h2>
      <p>${escapeHtml(piece.description || '')}</p>
      ${piece.year ? `<p style="opacity:0.6;font-size:0.85rem;">${escapeHtml(String(piece.year))}</p>` : ''}
    `;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.art-card');
    if (!card) return;
    const idx = Number(card.dataset.index);
    openLightbox(pieces[idx]);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.art-card');
      if (!card) return;
      e.preventDefault();
      openLightbox(pieces[Number(card.dataset.index)]);
    }
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

/* ---------- Utility ---------- */
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
