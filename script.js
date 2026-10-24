/**
 * VillaCraft - Interactive Script
 * Features: Mobile drawer, sticky header, project filters, modal viewer, animated counters, contact handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileDrawer();
  initCounters();
  initProjectFilters();
  initBackToTop();
  initScrollSpy();
});

/* --- Header Scroll Effect --- */
function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --- Mobile Drawer Navigation --- */
function initMobileDrawer() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('drawer-close');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* --- Animated Stat Counters --- */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let started = false;

  function countUp() {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      const speed = 25;
      let count = 0;
      const step = Math.ceil(target / speed);

      const updateCount = () => {
        count += step;
        if (count < target) {
          stat.innerText = count;
          setTimeout(updateCount, 40);
        } else {
          stat.innerText = target;
        }
      };
      updateCount();
    });
  }

  window.addEventListener('scroll', () => {
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;
    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && !started) {
      started = true;
      countUp();
    }
  });

  // Run immediately if already visible
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats && heroStats.getBoundingClientRect().top < window.innerHeight && !started) {
    started = true;
    countUp();
  }
}

/* --- Project Category Filters --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --- Projects Data & Modal --- */
const projectsData = {
  1: {
    title: "Villa Milano Sunset",
    category: "Hashamatli Villa",
    location: "Toshkent, Qibray tumani",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    area: "480 m²",
    rooms: "5 Xona + 4 Sanuzel",
    duration: "8 Oy",
    features: ["Infinity hovuz (12x4m)", "Italiya fasad klinkeri", "Smart Home tizimi", "Yashil terassa"],
    description: "Villa Milano loyihasi zamonaviy minimalizm va tabiat bilan uyg'unlik tamoyillari asosida yaratilgan. Panoramik derazalar hovlining ko'kalamzor maydoniga to'liq manzara ochib beradi. Yuqori darajadagi issiqlik izolyatsiyasi va yashirin yoritish tizimi bilan to'liq jihozlangan."
  },
  2: {
    title: "Nordic Panorama Residence",
    category: "Zamonaviy Kottej",
    location: "Bo'stonliq, Burchmulla",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    area: "320 m²",
    rooms: "4 Xona + 3 Sanuzel",
    duration: "6 Oy",
    features: ["Tog' manzarali panoramik balkon", "Fin saunasi", "Kaminli mehmonxona", "Seysmologik kuchaytirilgan karkas"],
    description: "Tog' yonbag'rida joylashgan ushbu kottej ekologik yog'och va qoramtir metall elementlarining zamonaviy uyg'unligidir. Murakkab qiyalik relefi uchun maxsus terrasalangan poydevor qurilgan."
  },
  3: {
    title: "Royal Minimalist Interior",
    category: "Interyer Dizayn",
    location: "Toshkent, Mirzo Ulug'bek",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    area: "260 m²",
    rooms: "Mualliflik mebellari",
    duration: "3 Oy",
    features: ["Tabiiy yog'och qoplamalar", "Yashirin eshiklar", "Dramatik yoritish ssenariylari", "Ovoz izolyatsiyasi"],
    description: "Premium toifadagi xonadon uchun ishlab chiqilgan mualliflik interyeri. Har bir zonada yumshoq issiq yorug'lik, ergonomik mebellar va tabiiy tosh materiallaridan foydalanilgan."
  },
  4: {
    title: "Emerald Oasis Villa",
    category: "Hashamatli Villa",
    location: "Samarqand, Registon yaqinida",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    area: "650 m²",
    rooms: "7 Xona + 6 Sanuzel",
    duration: "11 Oy",
    features: ["2 ta yopiq va ochiq hovuz", "Yerosti avtoturargoh", "Sport zali va spa hudud", "Quyosh panellari (20 kW)"],
    description: "Katta oila uchun mo'ljallangan ikki qavatli keng saroy-villa. O'zbek milliy me'morchiligi elementlari va zamonaviy Yevropa muhandislik texnologiyalari birlashtirilgan."
  },
  5: {
    title: "Modern Waterfront Cottage",
    category: "Zamonaviy Kottej",
    location: "Toshkent viloyati, Chinoz",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    area: "290 m²",
    rooms: "3 Xona + Barbekyu zona",
    duration: "5 Oy",
    features: ["Suv usti pirs terassasi", "Avtomatlashgan sug'orish", "Ochiq yozgi shiypon", "Energiya tejamkor oynalar"],
    description: "Daryo bo'yidagi dam olish va yozgi yashash uchun mo'ljallangan yengil va yorug' kottej. Katta shisha surma eshiklar xonani to'g'ridan-to'g'ri terassaga birlashtiradi."
  },
  6: {
    title: "Skyline Penthouse Design",
    category: "Interyer Dizayn",
    location: "Toshkent City, Boulevard",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    area: "380 m²",
    rooms: "Ikki qavatli Penthouse",
    duration: "4 Oy",
    features: ["360° shahar panoramasi", "Italiya Calacatta marmari", "Smart parda va iqlim nazorati", "Xususiy kinozal"],
    description: "Zamonaviy metropol hayotining cho'qqisi. Yuqori qavatdagi ushbu loyihada eng so'nggi dizayn trendlari, nozik metall detallar va premium maishiy texnikalar o'rnatilgan."
  }
};

function openProjectModal(id) {
  const project = projectsData[id];
  if (!project) return;

  const contentBox = document.getElementById('modal-project-content');
  const modal = document.getElementById('project-modal');

  contentBox.innerHTML = `
    <div class="modal-project-body">
      <img src="${project.image}" alt="${project.title}" class="modal-project-img">
      <span class="project-tag" style="position: static; margin-bottom: 12px; display: inline-block;">${project.category}</span>
      <h2 class="modal-project-title">${project.title}</h2>
      <p class="modal-project-location"><i class="fa-solid fa-location-dot"></i> ${project.location}</p>
      
      <div class="modal-specs-grid">
        <div class="spec-box">
          <span>Umumiy maydon</span>
          <strong>${project.area}</strong>
        </div>
        <div class="spec-box">
          <span>Xonalar</span>
          <strong>${project.rooms}</strong>
        </div>
        <div class="spec-box">
          <span>Qurilish muddati</span>
          <strong>${project.duration}</strong>
        </div>
      </div>

      <p class="modal-desc-text">${project.description}</p>

      <div style="margin-bottom: 24px;">
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 10px; color: var(--gray-900);">Asosiy qulayliklar:</h4>
        <ul style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 8px;">
          ${project.features.map(f => `<li style="font-size: 0.9rem; color: var(--gray-700); display: flex; align-items: center; gap: 8px;"><i class="fa-solid fa-check" style="color: var(--primary);"></i> ${f}</li>`).join('')}
        </ul>
      </div>

      <div style="display: flex; gap: 14px; flex-wrap: wrap;">
        <a href="#contact" class="btn btn-primary" onclick="closeProjectModal()">Ushbu loyiha bo'yicha maslahat olish</a>
        <button class="btn btn-outline" onclick="closeProjectModal()">Yopish</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* Close modal on outside click */
window.addEventListener('click', (e) => {
  const projectModal = document.getElementById('project-modal');
  const videoModal = document.getElementById('video-modal');
  if (e.target === projectModal) closeProjectModal();
  if (e.target === videoModal) closeVideoModal();
});

/* --- Video Modal --- */
function openVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const iframe = document.getElementById('modal-video-iframe');
  // Embed modern architectural villa video
  iframe.src = "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1";
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const iframe = document.getElementById('modal-video-iframe');
  iframe.src = "";
  videoModal.classList.remove('active');
  document.body.style.overflow = '';
}

/* --- Contact Form Handling --- */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('consultation-form');
  const btn = document.getElementById('submit-btn');

  // Button loading state
  const originalHtml = btn.innerHTML;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Yuborilmoqda...</span>`;
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalHtml;
    btn.disabled = false;
    form.reset();
    showToast();
  }, 1000);
}

function handleNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  form.reset();
  showToast("Muvaffaqiyatli obuna bo'ldingiz!", "Eng so'nggi loyihalar pochtangizga yuboriladi.");
}

function showToast(title = "Rahmat! So'rovingiz qabul qilindi.", desc = "Mutaxassisimiz tez orada siz bilan bog'lanadi.") {
  const toast = document.getElementById('toast');
  const content = toast.querySelector('.toast-content');
  content.innerHTML = `<strong>${title}</strong><span>${desc}</span>`;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

/* --- Back to Top --- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --- Scroll Spy for Navbar --- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}
