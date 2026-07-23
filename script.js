/* ==========================================================================
   REHAN MULTISPECIALITY DENTAL CLINIC - INTERACTIVE JAVASCRIPT
   Light/Dark Theme Switcher | Zero Emojis | Marquee | Booking Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. THEME SWITCHER (LIGHT/DARK MODE TOGGLE)
  initThemeToggle();

  // 2. DENTAL GALLERY RIGHT-TO-LEFT INFINITE LOOP DUPLICATION
  initGalleryMarquee();

  // 3. TREATMENT CATEGORY FILTER TABS
  initTreatmentTabs();

  // 4. APPOINTMENT BOOKING MODAL
  initBookingModal();

  // 5. LIGHTBOX IMAGE VIEWER
  initLightbox();

  // 6. MOBILE NAVIGATION MENU
  initMobileNav();
});

/* --------------------------------------------------------------------------
   1. THEME SWITCHER (LIGHT & DARK MODE)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtns = document.querySelectorAll('.js-theme-toggle');
  const htmlEl = document.documentElement;

  // Read saved theme preference or default to light
  const savedTheme = localStorage.getItem('rehan_theme') || 'light';
  setTheme(savedTheme);

  themeToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
    });
  });

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('rehan_theme', theme);

    // Update icons inside theme toggle buttons
    themeToggleBtns.forEach((btn) => {
      const iconContainer = btn.querySelector('.theme-icon-slot');
      if (!iconContainer) return;

      if (theme === 'dark') {
        // Show Sun icon in dark mode to switch back to light
        iconContainer.innerHTML = `
          <svg class="icon-svg" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>`;
        btn.setAttribute('title', 'Switch to Light Theme');
      } else {
        // Show Moon icon in light mode to switch to dark
        iconContainer.innerHTML = `
          <svg class="icon-svg" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>`;
        btn.setAttribute('title', 'Switch to Dark Theme');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   2. GALLERY MARQUEE LOOP SETUP
   -------------------------------------------------------------------------- */
function initGalleryMarquee() {
  const track = document.getElementById('galleryMarqueeTrack');
  if (!track) return;

  // Clone all photo cards inside the track to guarantee seamless loop
  const cards = Array.from(track.children);
  cards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
}

/* --------------------------------------------------------------------------
   3. TREATMENT CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initTreatmentTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      serviceCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. APPOINTMENT BOOKING MODAL & TOAST
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modalBackdrop = document.getElementById('bookingModal');
  const openButtons = document.querySelectorAll('.js-open-booking');
  const closeButton = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  function closeModal() {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Appointment Request Submitted! We will call 09705101643 to confirm.');
      bookingForm.reset();
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

/* --------------------------------------------------------------------------
   5. LIGHTBOX PHOTO VIEWER
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCap = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightbox');
  const galleryTrack = document.getElementById('galleryMarqueeTrack');

  if (!galleryTrack) return;

  galleryTrack.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-photo-card');
    if (!card) return;

    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-card-title');

    if (img && lightboxModal && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Clinic Photo';
      if (lightboxCap) {
        lightboxCap.textContent = title ? title.textContent : (img.alt || 'Rehan Multispeciality Dental Clinic');
      }
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* --------------------------------------------------------------------------
   6. MOBILE MENU
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'var(--bg-surface)';
      navLinks.style.padding = '1.5rem';
      navLinks.style.borderBottom = '1px solid var(--border-cyan)';
    }
  });
}
