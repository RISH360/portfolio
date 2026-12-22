document.addEventListener('DOMContentLoaded', () => {
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (!scrollProgress) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  });

  const WEB_DESIGNS = [
    { id: 'w-1', title: 'KickOff Web Sports Portal', category: 'portals', categoryLabel: 'Sports Portals', image: 'assets/images/web-ui-kickoff.jpg', desc: 'Live fixtures, league tables, and sports analytics web dashboard engineered with responsive grid hierarchy.', tools: ['Figma', 'Web UI', 'Responsive Grid'] },
    { id: 'w-2', title: 'Arsenal FC Official Matchday Hub', category: 'portals', categoryLabel: 'Sports Portals', image: 'assets/images/web-ui-arsenal.png', desc: 'Immersive club matchday hub featuring fixtures, player spotlights, and editorial storytelling.', tools: ['Figma', 'Web Design', 'Interaction Flow'] }
  ];

  const galleryGrid = document.getElementById('web-gallery-grid');
  const filterBtns = document.querySelectorAll('#web-filters .filter-btn');
  const loadedCountEl = document.getElementById('loaded-web-count');

  let activeFilter = 'all';
  let currentVisible = [];
  let currentIdx = 0;

  function renderGallery() {
    if (!galleryGrid) return;
    currentVisible = WEB_DESIGNS.filter((w) => activeFilter === 'all' || w.category === activeFilter);
    if (loadedCountEl) loadedCountEl.textContent = currentVisible.length;
    galleryGrid.innerHTML = '';

    currentVisible.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'adobe-post-card adobe-video-card';
      const slotLabel = '#' + String(idx + 1).padStart(2, '0');
      card.innerHTML = `
        <div class="adobe-post-top-badges">
          <span class="adobe-slot-num">${slotLabel}</span>
          <span class="adobe-cat-badge">${item.categoryLabel}</span>
        </div>
        <img src="${encodeURI(item.image)}" alt="${item.title}" loading="lazy">
        <div class="adobe-post-overlay">
          <h4>${item.title}</h4>
          <span><i class="fa-solid fa-expand"></i> View Full Size</span>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(idx));
      galleryGrid.appendChild(card);
    });
  }

  const lightbox = document.getElementById('web-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxIndex = document.getElementById('lightbox-index');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxTools = document.getElementById('lightbox-tools');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');

  function updateLightboxContent() {
    const item = currentVisible[currentIdx];
    if (!item) return;
    lightboxImg.src = encodeURI(item.image);
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.categoryLabel;
    lightboxIndex.textContent = '#' + String(currentIdx + 1).padStart(2, '0') + ' / ' + currentVisible.length;
    lightboxDesc.textContent = item.desc;
    lightboxTools.innerHTML = (item.tools || []).map((t) => `<span>${t}</span>`).join('');
  }

  function openLightbox(idx) {
    if (!lightbox || !currentVisible.length) return;
    currentIdx = idx;
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => { currentIdx = (currentIdx - 1 + currentVisible.length) % currentVisible.length; updateLightboxContent(); });
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => { currentIdx = (currentIdx + 1) % currentVisible.length; updateLightboxContent(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { currentIdx = (currentIdx - 1 + currentVisible.length) % currentVisible.length; updateLightboxContent(); }
    if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % currentVisible.length; updateLightboxContent(); }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      renderGallery();
    });
  });

  renderGallery();
});
