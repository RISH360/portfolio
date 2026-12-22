document.addEventListener('DOMContentLoaded', () => {
  // ==================== 1. CUSTOM CURSOR & NAV ====================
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

  // ==================== 2. BUILT-IN ADOBE VIDEOS ====================
  const DEFAULT_VIDEOS = [
    {
      id: 'vid-1',
      title: 'UI Flow Labs — Clean Tech Commercial',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/uiflow v7.mp4',
      poster: 'assets/images/video-finergy-cover.png',
      desc: 'High-energy commercial advertisement and kinetic motion reveal engineered in Premiere Pro and After Effects.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Sound Design']
    },
    {
      id: 'vid-2',
      title: 'Ponmani Rice Ad Reel',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/PONMANI VD.mp4',
      poster: 'assets/images/video-ponmani-banner.jpg',
      desc: 'Dynamic food ad reel with rhythm-cut pacing, color grading, and engaging social media storytelling.',
      tools: ['Adobe Premiere Pro', 'Color Grading', 'Reels']
    },
    {
      id: 'vid-3',
      title: 'TripSogo Kerala Travel Reel',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/tripsogo-travel-reel.mp4',
      poster: 'assets/images/video-tripsogo-cover.jpg',
      desc: 'Cinematic Kerala tourism and cultural wanderlust reel built with speed ramps and ambient audio.',
      tools: ['Adobe Premiere Pro', 'Lumetri Color', 'Travel Film']
    },
    {
      id: 'vid-4',
      title: 'Finergy Commercial Motion Ad',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/finergy-commercial.mp4',
      poster: 'assets/images/video-finergy-commercial-banner.jpg',
      desc: 'Clean energy commercial motion piece highlighting solar grids, particle arcs, and 3D transitions.',
      tools: ['Adobe After Effects', 'Premiere Pro', '3D Motion']
    },
    {
      id: 'vid-5',
      title: "Valentine's Campaign Motion",
      category: 'motion',
      categoryLabel: 'Motion Graphics',
      video: 'assets/videos/valentines-motion.mp4',
      poster: 'assets/images/video-valentines-banner.jpg',
      desc: 'Seasonal promotional motion graphics creative with kinetic typography and fluid transitions.',
      tools: ['Adobe After Effects', 'Premiere Pro', 'Motion Ad']
    },
    {
      id: 'vid-6',
      title: 'Brand Promo Cut 1112',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/1112(1).mp4',
      poster: 'assets/images/video-promo-1112-banner.jpg',
      desc: 'Crisp commercial video edit featuring dynamic pacing, motion transitions, and bold visual storytelling.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Commercial']
    },
    {
      id: 'vid-7',
      title: 'Creative Motion Edit 03',
      category: 'motion',
      categoryLabel: 'Motion Graphics',
      video: 'assets/videos/vd 3.mp4',
      poster: 'assets/images/video-motion-03-banner.jpg',
      desc: 'Custom motion graphics sequence with layered visual effects and synchronized sound design.',
      tools: ['Adobe After Effects', 'Motion Graphics', 'Color Grading']
    },
    {
      id: 'vid-8',
      title: 'LLP Brand Showcase Video',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/vd llp.mp4',
      poster: 'assets/images/video-llp-banner.jpg',
      desc: 'Corporate brand showcase video crafted with clean lower-thirds, transitions, and polished audio mix.',
      tools: ['Adobe Premiere Pro', 'Brand Video', 'Editing']
    },
    {
      id: 'vid-9',
      title: 'Social Highlight Reel 07',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/video 07..mp4',
      poster: 'assets/images/video-reel-07-banner.jpg',
      desc: 'Fast-paced social media highlight reel designed for high retention and beat-synced cuts.',
      tools: ['Adobe Premiere Pro', 'Reels', 'Sound Design']
    },
    {
      id: 'vid-10',
      title: 'Dynamic Promo Reel 11',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/video 11.mp4',
      poster: 'assets/images/video-reel-11-banner.jpg',
      desc: 'High-impact promotional reel combining smooth camera motion, lighting accents, and kinetic titles.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Promo Reel']
    },
    {
      id: 'vid-11',
      title: 'Creative Edit 0826',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/0826(1).mp4',
      poster: '',
      desc: 'Commercial video production featuring clean transitions, motion graphics, and polished audio.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Commercial']
    },
    {
      id: 'vid-12',
      title: 'Finergy Solar Ad 03',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/finergy solar ad 03(2).mp4',
      poster: 'assets/images/video-finergy-commercial-banner.jpg',
      desc: 'Clean energy promotional advertisement highlighting solar solutions and kinetic brand callouts.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Commercial']
    },
    {
      id: 'vid-13',
      title: 'Good Friday Campaign Video',
      category: 'motion',
      categoryLabel: 'Motion Graphics',
      video: 'assets/videos/Good Friday Video.mp4',
      poster: '',
      desc: 'Seasonal campaign motion video with atmospheric lighting and clean editorial typography.',
      tools: ['Adobe After Effects', 'Premiere Pro', 'Campaign']
    },
    {
      id: 'vid-14',
      title: 'Highlight Reel 08',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/video 08..mp4',
      poster: 'assets/images/video-reel-07-banner.jpg',
      desc: 'Fast-paced social media highlight reel engineered for engagement and visual rhythm.',
      tools: ['Adobe Premiere Pro', 'Reels', 'Color Grading']
    },
    {
      id: 'vid-15',
      title: 'Modern UI/UX Solutions Promo',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/We design and develop modern UI-UX solutions that help brands stand out in the digital world. Fr.mp4',
      poster: 'assets/images/video-promo-1112-banner.jpg',
      desc: 'Digital brand promo showcasing modern UI/UX solutions with sleek motion typography.',
      tools: ['Adobe After Effects', 'Premiere Pro', 'UI Motion']
    },
    {
      id: 'vid-16',
      title: 'Brand Motion Cut 1220',
      category: 'motion',
      categoryLabel: 'Motion Graphics',
      video: 'assets/videos/1220 3.mp4',
      lfs: true,
      poster: 'assets/images/video-motion-03-banner.jpg',
      desc: 'Dynamic motion graphics edit with layered visual effects and synchronized sound design.',
      tools: ['Adobe After Effects', 'Premiere Pro', 'Motion Graphics']
    },
    {
      id: 'vid-17',
      title: 'Finnest New Year Resolution 2026',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/Finnest New Year Resolution 2026 (1).mp4',
      lfs: true,
      poster: 'assets/images/video-newyear-2026-banner.jpg',
      desc: 'New Year campaign reel crafted with energetic pacing, typography, and celebratory visuals.',
      tools: ['Adobe Premiere Pro', 'Reels', 'Motion Ad']
    },
    {
      id: 'vid-18',
      title: 'Football Fiesta Event Reel',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/football fiesta video 02.mp4',
      lfs: true,
      poster: 'assets/images/video-football-fiesta-banner.jpg',
      desc: 'High-energy sports event promo reel with beat-synced cuts and dynamic motion transitions.',
      tools: ['Adobe Premiere Pro', 'Reels', 'Sports Promo']
    },
    {
      id: 'vid-19',
      title: 'Halloween Day Motion Ad',
      category: 'motion',
      categoryLabel: 'Motion Graphics',
      video: 'assets/videos/Halloween Day.mp4',
      lfs: true,
      poster: 'assets/images/video-halloween-banner.jpg',
      desc: 'Themed Halloween motion graphics creative with stylized effects and dramatic sound design.',
      tools: ['Adobe After Effects', 'Motion Graphics', 'Sound Design']
    },
    {
      id: 'vid-20',
      title: 'Finergy Showcase Film',
      category: 'commercial',
      categoryLabel: 'Commercial',
      video: 'assets/videos/finergy.mp4',
      lfs: true,
      poster: 'assets/images/video-finergy-showcase-banner.jpg',
      desc: 'Full-length Finergy commercial showcase film highlighting clean energy innovation.',
      tools: ['Adobe Premiere Pro', 'After Effects', 'Commercial']
    },
    {
      id: 'vid-21',
      title: 'Finnest Sports Event Film',
      category: 'reels',
      categoryLabel: 'Reels',
      video: 'assets/videos/finnest sports event video.mp4',
      lfs: true,
      poster: 'assets/images/video-sports-event-banner.jpg',
      desc: 'Event highlight film capturing athletic energy, crowd moments, and dynamic editorial pacing.',
      tools: ['Adobe Premiere Pro', 'Event Film', 'Color Grading']
    }
  ];

  // ==================== 3. GALLERY STATE & RENDERING ====================
  const videoGrid = document.getElementById('adobe-video-grid');
  const filterBtns = document.querySelectorAll('#video-filters .filter-btn');
  const loadedCountEl = document.getElementById('loaded-video-count');

  let activeFilter = 'all';
  let currentVisibleVideos = [];
  let currentLightboxIdx = 0;

  const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const LFS_MEDIA_BASE = 'https://media.githubusercontent.com/media/RISH360/portfolio/main/';

  function getVideoSrc(item) {
    const encoded = encodeURI(item.video);
    if (item.lfs && !isLocalHost) {
      return LFS_MEDIA_BASE + encoded;
    }
    return encoded;
  }

  function renderGallery() {
    if (!videoGrid) return;
    currentVisibleVideos = DEFAULT_VIDEOS.filter((v) => activeFilter === 'all' || v.category === activeFilter);
    if (loadedCountEl) loadedCountEl.textContent = currentVisibleVideos.length;
    videoGrid.innerHTML = '';

    currentVisibleVideos.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'adobe-post-card adobe-video-card';
      const slotLabel = `#${String(idx + 1).padStart(2, '0')}`;
      const videoSrc = getVideoSrc(item);

      const mediaHtml = item.poster
        ? `<img src="${encodeURI(item.poster)}" alt="${item.title}" loading="lazy">`
        : `<video src="${videoSrc}#t=0.5" preload="metadata" muted playsinline></video>`;

      card.innerHTML = `
        <div class="adobe-post-top-badges">
          <span class="adobe-slot-num">${slotLabel}</span>
          <span class="adobe-cat-badge">${item.categoryLabel}</span>
        </div>
        ${mediaHtml}
        <div class="adobe-video-play-pill"><i class="fa-solid fa-play"></i></div>
        <div class="adobe-post-overlay">
          <h4>${item.title}</h4>
          <span><i class="fa-solid fa-play"></i> Play Continuously</span>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      videoGrid.appendChild(card);
    });
  }

  // ==================== 4. VIDEO LIGHTBOX MODAL ====================
  const lightbox = document.getElementById('video-lightbox');
  const lightboxPlayer = document.getElementById('video-lightbox-player');
  const lightboxTitle = document.getElementById('video-lightbox-title');
  const lightboxCategory = document.getElementById('video-lightbox-category');
  const lightboxIndex = document.getElementById('video-lightbox-index');
  const lightboxDesc = document.getElementById('video-lightbox-desc');
  const lightboxTools = document.getElementById('video-lightbox-tools');
  const lightboxCloseBtn = document.getElementById('video-lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('video-lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('video-lightbox-next-btn');

  function updateLightboxContent() {
    const item = currentVisibleVideos[currentLightboxIdx];
    if (!item || !lightboxPlayer) return;
    lightboxPlayer.src = getVideoSrc(item);
    lightboxPlayer.load();
    lightboxPlayer.currentTime = 0;
    lightboxPlayer.play().catch(() => {
      lightboxPlayer.muted = true;
      lightboxPlayer.play().catch(() => {});
    });
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.categoryLabel;
    lightboxIndex.textContent = `#${String(currentLightboxIdx + 1).padStart(2, '0')} / ${currentVisibleVideos.length}`;
    lightboxDesc.textContent = item.desc;
    lightboxTools.innerHTML = (item.tools || []).map((t) => `<span>${t}</span>`).join('');
  }

  function openLightbox(idx) {
    if (!lightbox || !currentVisibleVideos.length) return;
    currentLightboxIdx = idx;
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (lightboxPlayer) {
      lightboxPlayer.pause();
      lightboxPlayer.removeAttribute('src');
      lightboxPlayer.load();
    }
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisibleVideos.length) % currentVisibleVideos.length;
      updateLightboxContent();
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisibleVideos.length;
      updateLightboxContent();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisibleVideos.length) % currentVisibleVideos.length;
      updateLightboxContent();
    }
    if (e.key === 'ArrowRight') {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisibleVideos.length;
      updateLightboxContent();
    }
  });

  // ==================== 5. EVENT LISTENERS ====================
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
