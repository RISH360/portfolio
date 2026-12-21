document.addEventListener('DOMContentLoaded', () => {
  const TOTAL_SLOTS = 30;
  const DB_NAME = 'PortfolioAdobeGalleryDB';
  const DB_STORE = 'uploaded_posts';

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

  // ==================== 2. BUILT-IN ADOBE DESIGN POSTS ====================
  const DEFAULT_POSTS = [
    {
      id: 'builtin-1',
      title: 'Cyber Retro Wave Event 02',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/poster-cyber-wave.jpg',
      desc: 'High-impact promotional poster composition with neon lighting, cyber-wave typography, and layered photo manipulation.',
      tools: ['Adobe Photoshop', 'Color Grading', 'Poster Art']
    },
    {
      id: 'builtin-2',
      title: 'Night Club Party Weekend',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/poster-night-party.jpg',
      desc: 'Weekend DJ & live club event poster engineered with dramatic contrast, glow accents, and bold editorial type.',
      tools: ['Adobe Photoshop', 'Photo Manipulation', 'Event Flyer']
    },
    {
      id: 'builtin-3',
      title: 'Merry Xmas Festive Sale',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/poster-xmas-festive.jpg',
      desc: 'Festive holiday retail campaign visual featuring vector illustration, seasonal palette, and conversion-focused hierarchy.',
      tools: ['Adobe Illustrator', 'Vector Art', 'Campaign']
    },
    {
      id: 'builtin-4',
      title: 'Cyber Tech Gaming Mouse',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/poster-cyber-mouse.jpg',
      desc: '3D glowing hardware product creative designed for high-converting digital ads and social campaigns.',
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Product Ad']
    },
    {
      id: 'builtin-5',
      title: 'Agatti Island Tourism',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/adventure tourism post 01.jpg',
      desc: 'Adventure tourism social media poster for TripSogo highlighting island escapes and vibrant travel storytelling.',
      tools: ['Adobe Photoshop', 'Social Media', 'Travel Creative']
    },
    {
      id: 'builtin-6',
      title: 'TripSogo Travel Feature',
      category: 'posters',
      categoryLabel: 'Posters',
      image: 'assets/images/tripsogo (2).jpg',
      desc: 'Promotional travel & destination social post built for high engagement across Instagram and Meta feeds.',
      tools: ['Adobe Photoshop', 'Layout Design', 'Brand Ad']
    }
  ];

  // ==================== 3. INDEXEDDB STORAGE FOR USER UPLOADS ====================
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
        const store = tx.objectStore(DB_STORE);
        const req = store.getAll();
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
  const galleryGrid = document.getElementById('adobe-gallery-grid');
  const uploadInput = document.getElementById('adobe-upload-input');
  const uploadBtn = document.getElementById('adobe-upload-btn');
  const clearUploadsBtn = document.getElementById('adobe-clear-uploads-btn');
  const dropzone = document.getElementById('adobe-dropzone');
  const filterBtns = document.querySelectorAll('#adobe-filters .filter-btn');
  const loadedCountEl = document.getElementById('loaded-post-count');

  const uploadCategorySelect = document.getElementById('adobe-upload-category');

  const CATEGORY_LABELS = {
    'posters': 'Posters',
    'visiting-card': 'Visiting Card',
    'letter-head': 'Letter Head',
    'logo': 'Logo',
    'brochure': 'Brochure',
    'banner': 'Banner',
    'uploaded': 'My Upload'
  };

  let uploadedPosts = [];
  let activeFilter = 'all';
  let currentVisiblePosts = [];
  let currentLightboxIdx = 0;

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (!files.length) {
      showToast('Please select valid image files (JPG, PNG, WEBP, SVG).');
      return;
    }

    const selectedCategory = (uploadCategorySelect && uploadCategorySelect.value) || 'uploaded';
    const selectedLabel = CATEGORY_LABELS[selectedCategory] || 'My Upload';

    for (const file of files) {
      const dataUrl = await fileToDataUrl(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      const post = {
        id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: cleanName || 'Adobe Design Post',
        category: selectedCategory,
        categoryLabel: selectedLabel,
        image: dataUrl,
        desc: `Uploaded ${selectedLabel} design creative.`,
        tools: ['Adobe Design', selectedLabel],
        isUpload: true,
        createdAt: Date.now()
      };
      await saveUpload(post);
      uploadedPosts.push(post);
    }

    renderGallery();
    showToast(`Added ${files.length} image${files.length > 1 ? 's' : ''} to ${selectedLabel}.`);
  }

  function renderGallery() {
    if (!galleryGrid) return;
    const allPosts = [...DEFAULT_POSTS, ...uploadedPosts];
    if (loadedCountEl) {
      loadedCountEl.textContent = allPosts.length;
    }
    if (clearUploadsBtn) {
      clearUploadsBtn.style.display = uploadedPosts.length > 0 ? 'inline-flex' : 'none';
    }

    currentVisiblePosts = allPosts.filter(
      (p) => activeFilter === 'all' || p.category === activeFilter || (activeFilter === 'uploaded' && p.isUpload)
    );
    galleryGrid.innerHTML = '';

    currentVisiblePosts.forEach((post, idx) => {
      const card = document.createElement('div');
      card.className = 'adobe-post-card';
      const slotLabel = `#${String(idx + 1).padStart(2, '0')}`;

      card.innerHTML = `
        <div class="adobe-post-top-badges">
          <span class="adobe-slot-num">${slotLabel}</span>
          <span class="adobe-cat-badge">${post.categoryLabel}</span>
        </div>
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="adobe-post-overlay">
          <h4>${post.title}</h4>
          <span><i class="fa-solid fa-expand"></i> View Full Size</span>
        </div>
      `;

      if (post.isUpload) {
        const delBtn = document.createElement('button');
        delBtn.className = 'adobe-delete-upload-btn';
        delBtn.type = 'button';
        delBtn.title = 'Remove uploaded image';
        delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        delBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await deleteUpload(post.id);
          uploadedPosts = uploadedPosts.filter((u) => u.id !== post.id);
          renderGallery();
          showToast('Uploaded image removed.');
        });
        card.appendChild(delBtn);
      }

      card.addEventListener('click', () => openLightbox(idx));
      galleryGrid.appendChild(card);
    });

    // Show empty upload slots up to 30 when viewing "Posters", or an upload card when full / in category views
    if (activeFilter === 'all') {
      if (allPosts.length < TOTAL_SLOTS) {
        for (let i = allPosts.length + 1; i <= TOTAL_SLOTS; i++) {
          const slot = document.createElement('div');
          slot.className = 'adobe-empty-slot';
          slot.innerHTML = `
            <div class="adobe-empty-icon"><i class="fa-solid fa-plus"></i></div>
            <strong>Upload Post #${String(i).padStart(2, '0')}</strong>
            <span>Click to add poster</span>
          `;
          slot.addEventListener('click', () => {
            if (uploadCategorySelect) uploadCategorySelect.value = 'posters';
            if (uploadInput) uploadInput.click();
          });
          galleryGrid.appendChild(slot);
        }
      } else {
        const slot = document.createElement('div');
        slot.className = 'adobe-empty-slot';
        slot.innerHTML = `
          <div class="adobe-empty-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
          <strong>Upload Posters</strong>
          <span>Click to add more</span>
        `;
        slot.addEventListener('click', () => {
          if (uploadCategorySelect) uploadCategorySelect.value = 'posters';
          if (uploadInput) uploadInput.click();
        });
        galleryGrid.appendChild(slot);
      }
    } else {
      const catLabel = CATEGORY_LABELS[activeFilter] || 'Gallery';
      const slot = document.createElement('div');
      slot.className = 'adobe-empty-slot';
      slot.innerHTML = `
        <div class="adobe-empty-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
        <strong>Upload ${catLabel}</strong>
        <span>Click to add image</span>
      `;
      slot.addEventListener('click', () => {
        if (uploadCategorySelect) uploadCategorySelect.value = activeFilter;
        if (uploadInput) uploadInput.click();
      });
      galleryGrid.appendChild(slot);
    }
  }

  // ==================== 5. LIGHTBOX MODAL ====================
  const lightbox = document.getElementById('adobe-lightbox');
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
    const post = currentVisiblePosts[currentLightboxIdx];
    if (!post) return;
    lightboxImg.src = post.image;
    lightboxImg.alt = post.title;
    lightboxTitle.textContent = post.title;
    lightboxCategory.textContent = post.categoryLabel;
    lightboxIndex.textContent = `#${String(currentLightboxIdx + 1).padStart(2, '0')} / ${currentVisiblePosts.length}`;
    lightboxDesc.textContent = post.desc;
    lightboxTools.innerHTML = (post.tools || []).map((t) => `<span>${t}</span>`).join('');
  }

  function openLightbox(idx) {
    if (!lightbox || !currentVisiblePosts.length) return;
    currentLightboxIdx = idx;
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
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisiblePosts.length) % currentVisiblePosts.length;
      updateLightboxContent();
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisiblePosts.length;
      updateLightboxContent();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      currentLightboxIdx = (currentLightboxIdx - 1 + currentVisiblePosts.length) % currentVisiblePosts.length;
      updateLightboxContent();
    }
    if (e.key === 'ArrowRight') {
      currentLightboxIdx = (currentLightboxIdx + 1) % currentVisiblePosts.length;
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
      uploadedPosts = [];
      renderGallery();
      showToast('Cleared all uploaded images.');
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
      if (uploadCategorySelect) {
        uploadCategorySelect.value = activeFilter === 'all' ? 'posters' : activeFilter;
      }
      renderGallery();
    });
  });

  // Initial load from IndexedDB
  getAllUploads().then((items) => {
    uploadedPosts = items;
    renderGallery();
  });
});
