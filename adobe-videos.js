document.addEventListener('DOMContentLoaded', () => {
  const DB_NAME = 'PortfolioAdobeVideosDB';
  const DB_STORE = 'uploaded_videos';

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
    }
  ];

  // ==================== 3. INDEXEDDB STORAGE FOR USER VIDEO UPLOADS ====================
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAllUploads() {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).getAll();
        req.onsuccess = () => {
          const items = (req.result || []).sort((a, b) => a.createdAt - b.createdAt);
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function saveUpload(item) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteUpload(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function clearAllUploads() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ==================== 4. GALLERY STATE & RENDERING ====================
  const videoGrid = document.getElementById('adobe-video-grid');
  const uploadInput = document.getElementById('video-upload-input');
  const uploadBtn = document.getElementById('video-upload-btn');
  const clearUploadsBtn = document.getElementById('video-clear-uploads-btn');
  const dropzone = document.getElementById('video-dropzone');
  const filterBtns = document.querySelectorAll('#video-filters .filter-btn');
  const loadedCountEl = document.getElementById('loaded-video-count');
  const uploadCategorySelect = document.getElementById('video-upload-category');

  const CATEGORY_LABELS = {
    'commercial': 'Commercial',
    'reels': 'Reels',
    'motion': 'Motion Graphics'
  };

  let uploadedVideos = [];
  let activeFilter = 'all';
  let currentVisibleVideos = [];
  let currentLightboxIdx = 0;
  const objectUrls = new Map();

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function getVideoSrc(item) {
    if (item.blob) {
      if (!objectUrls.has(item.id)) {
        objectUrls.set(item.id, URL.createObjectURL(item.blob));
      }
      return objectUrls.get(item.id);
    }
    return item.video;
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('video/'));
    if (!files.length) {
      showToast('Please select valid video files (MP4, MOV, WEBM).');
      return;
    }

    const selectedCategory = (uploadCategorySelect && uploadCategorySelect.value) || 'commercial';
    const selectedLabel = CATEGORY_LABELS[selectedCategory] || 'Commercial';

    for (const file of files) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      const item = {
        id: `vid-upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: cleanName || 'Adobe Video Project',
        category: selectedCategory,
        categoryLabel: selectedLabel,
        blob: file,
        poster: '',
        desc: `Uploaded ${selectedLabel} video project.`,
        tools: ['Adobe Premiere Pro', selectedLabel],
        isUpload: true,
        createdAt: Date.now()
      };
      await saveUpload(item);
      uploadedVideos.push(item);
    }

    renderGallery();
    showToast(`Added ${files.length} video${files.length > 1 ? 's' : ''} to ${selectedLabel}.`);
  }

  function renderGallery() {
    if (!videoGrid) return;
    const allVideos = [...DEFAULT_VIDEOS, ...uploadedVideos];
    if (loadedCountEl) loadedCountEl.textContent = allVideos.length;
    if (clearUploadsBtn) {
      clearUploadsBtn.style.display = uploadedVideos.length > 0 ? 'inline-flex' : 'none';
    }

    currentVisibleVideos = allVideos.filter((v) => activeFilter === 'all' || v.category === activeFilter);
    videoGrid.innerHTML = '';

    currentVisibleVideos.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'adobe-post-card adobe-video-card';
      const slotLabel = `#${String(idx + 1).padStart(2, '0')}`;
      const src = getVideoSrc(item);

      const mediaHtml = item.poster
        ? `<img src="${item.poster}" alt="${item.title}" loading="lazy">`
        : `<video src="${src}#t=0.5" preload="metadata" muted playsinline></video>`;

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

      if (item.isUpload) {
        const delBtn = document.createElement('button');
        delBtn.className = 'adobe-delete-upload-btn';
        delBtn.type = 'button';
        delBtn.title = 'Remove uploaded video';
        delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        delBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await deleteUpload(item.id);
          if (objectUrls.has(item.id)) {
            URL.revokeObjectURL(objectUrls.get(item.id));
            objectUrls.delete(item.id);
          }
          uploadedVideos = uploadedVideos.filter((u) => u.id !== item.id);
          renderGallery();
          showToast('Uploaded video removed.');
        });
        card.appendChild(delBtn);
      }

      card.addEventListener('click', () => openLightbox(idx));
      videoGrid.appendChild(card);
    });

    // Upload slot card at the end of the grid
    const uploadSlot = document.createElement('div');
    uploadSlot.className = 'adobe-empty-slot adobe-video-empty-slot';
    const catName = activeFilter === 'all' ? 'Videos' : (CATEGORY_LABELS[activeFilter] || 'Videos');
    uploadSlot.innerHTML = `
      <div class="adobe-empty-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
      <strong>Upload ${catName}</strong>
      <span>Click to add video</span>
    `;
    uploadSlot.addEventListener('click', () => {
      if (uploadCategorySelect && activeFilter !== 'all') {
        uploadCategorySelect.value = activeFilter;
      }
      if (uploadInput) uploadInput.click();
    });
    videoGrid.appendChild(uploadSlot);
  }

  // ==================== 5. VIDEO LIGHTBOX MODAL ====================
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

  // ==================== 6. EVENT LISTENERS ====================
  if (uploadBtn && uploadInput) {
    uploadBtn.addEventListener('click', () => uploadInput.click());
    uploadInput.addEventListener('change', async (e) => {
      if (e.target.files.length) {
        await handleFiles(e.target.files);
        uploadInput.value = '';
      }
    });
  }

  if (clearUploadsBtn) {
    clearUploadsBtn.addEventListener('click', async () => {
      await clearAllUploads();
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.clear();
      uploadedVideos = [];
      renderGallery();
      showToast('Cleared all uploaded videos.');
    });
  }

  if (dropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
      });
    });
    dropzone.addEventListener('drop', async (e) => {
      if (e.dataTransfer && e.dataTransfer.files.length) {
        await handleFiles(e.dataTransfer.files);
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      if (uploadCategorySelect && activeFilter !== 'all') {
        uploadCategorySelect.value = activeFilter;
      }
      renderGallery();
    });
  });

  getAllUploads().then((items) => {
    uploadedVideos = items;
    renderGallery();
  });
});
