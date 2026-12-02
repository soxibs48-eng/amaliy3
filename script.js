/**
 * VillaCraft — Interactive Script
 * Features: Sticky header, mobile drawer, animated counters, project filters,
 * project modal + consultation pre-fill, video/presentation modal,
 * cost estimator calculator, legal info modal, toast notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileDrawer();
  initCounters();
  initProjectFilters();
  initCalculator();
  initVideoStageTabs();
  initSocialLinks();
  initGlobalModalListeners();
  initBackToTop();
  initScrollSpy();
});

/* --- Header Scroll Effect --- */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const updateHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateHeader);
  updateHeader();
}

/* --- Mobile Drawer Navigation --- */
let closeMobileDrawerFn = () => {};

function initMobileDrawer() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('drawer-close');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
  }

  closeMobileDrawerFn = closeDrawer;

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* --- Animated Stat Counters --- */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;
  let started = false;

  function countUp() {
    statNumbers.forEach(stat => {
      const target = Number(stat.getAttribute('data-target')) || 0;
      const speed = 25;
      let count = 0;
      const step = Math.max(1, Math.ceil(target / speed));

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

  function checkCounters() {
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats || started) return;
    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      started = true;
      countUp();
    }
  }

  window.addEventListener('scroll', checkCounters);
  checkCounters();
}

/* --- Project Category Filters --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const cardTimers = new WeakMap();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const pending = cardTimers.get(card);
        if (pending) clearTimeout(pending);

        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          const timer = setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
          cardTimers.set(card, timer);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          const timer = setTimeout(() => {
            card.style.display = 'none';
          }, 280);
          cardTimers.set(card, timer);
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
    serviceType: "villa",
    location: "Toshkent, Qibray tumani",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_1.png",
    area: "480 m²",
    rooms: "5 Xona + 4 Yuvinish xonasi",
    duration: "8 Oy",
    features: ["Infinity hovuz (12x4 m)", "Italiya fasad klinkeri", "Smart Home tizimi", "Yashil terrasa"],
    description: "Villa Milano loyihasi zamonaviy minimalizm va tabiat bilan uyg'unlik tamoyillari asosida yaratilgan. Panoramik derazalar hovlining ko'kalamzor maydoniga to'liq manzara ochib beradi. Yuqori darajadagi issiqlik izolyatsiyasi va yashirin yoritish tizimi bilan to'liq jihozlangan."
  },
  2: {
    title: "Nordic Panorama Residence",
    category: "Zamonaviy Kottej",
    serviceType: "cottage",
    location: "Bo'stonliq, Burchmulla",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_2.png",
    area: "320 m²",
    rooms: "4 Xona + 3 Yuvinish xonasi",
    duration: "6 Oy",
    features: ["Tog' manzarali panoramik balkon", "Fin saunasi", "Kaminli mehmonxona", "Seysmik bardoshli karkas"],
    description: "Tog' yonbag'rida joylashgan ushbu kottej ekologik yog'och va qoramtir metall elementlarining zamonaviy uyg'unligidir. Murakkab qiyalik relyefi uchun maxsus terrasalangan poydevor qurilgan."
  },
  3: {
    title: "Royal Minimalist Interior",
    category: "Interyer Dizayni",
    serviceType: "interior",
    location: "Toshkent, Mirzo Ulug'bek",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_3.png",
    area: "260 m²",
    rooms: "Mualliflik mebellari",
    duration: "3 Oy",
    features: ["Tabiiy yog'och qoplamalar", "Yashirin eshiklar", "Zamonaviy yoritish ssenariylari", "Ovoz izolyatsiyasi"],
    description: "Premium toifadagi xonadon uchun ishlab chiqilgan mualliflik interyeri. Har bir zonada yumshoq issiq yorug'lik, ergonomik mebellar va tabiiy tosh materiallaridan foydalanilgan."
  },
  4: {
    title: "Emerald Oasis Villa",
    category: "Hashamatli Villa",
    serviceType: "villa",
    location: "Samarqand, Registon yaqinida",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_4.png",
    area: "650 m²",
    rooms: "7 Xona + 6 Yuvinish xonasi",
    duration: "11 Oy",
    features: ["2 ta yopiq va ochiq hovuz", "Yerosti avtoturargoh", "Sport zali va spa hudud", "Quyosh panellari (20 kW)"],
    description: "Katta oila uchun mo'ljallangan ikki qavatli keng saroy-villa. O'zbek milliy me'morchiligi elementlari va zamonaviy Yevropa muhandislik texnologiyalari birlashtirilgan."
  },
  5: {
    title: "Modern Waterfront Cottage",
    category: "Zamonaviy Kottej",
    serviceType: "cottage",
    location: "Toshkent viloyati, Chinoz",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_2.png",
    area: "290 m²",
    rooms: "3 Xona + Barbekyu hududi",
    duration: "5 Oy",
    features: ["Suv usti pirs terrasasi", "Avtomatlashtirilgan sug'orish", "Ochiq yozgi shiypon", "Energiya tejamkor oynalar"],
    description: "Daryo bo'yidagi dam olish va yozgi yashash uchun mo'ljallangan yengil hamda yorug' kottej. Katta shisha surma eshiklar xonani to'g'ridan-to'g'ri terrasaga birlashtiradi."
  },
  6: {
    title: "Skyline Penthouse Design",
    category: "Interyer Dizayni",
    serviceType: "interior",
    location: "Toshkent City, Boulevard",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: "images/project_3.png",
    area: "380 m²",
    rooms: "Ikki qavatli Penthouse",
    duration: "4 Oy",
    features: ["360° shahar panoramasi", "Italiya Calacatta marmari", "Aqlli parda va iqlim nazorati", "Xususiy kinozal"],
    description: "Zamonaviy metropol hayotining cho'qqisi. Yuqori qavatdagi ushbu loyihada eng so'nggi dizayn trendlari, nozik metall detallar va premium maishiy texnikalar o'rnatilgan."
  }
};

function openProjectModal(id) {
  const project = projectsData[id];
  if (!project) return;

  const contentBox = document.getElementById('modal-project-content');
  const modal = document.getElementById('project-modal');
  if (!contentBox || !modal) return;

  contentBox.innerHTML = `
    <div class="modal-project-body">
      <img src="${project.image}" onerror="this.onerror=null;this.src='${project.fallbackImage}'" alt="${project.title}" class="modal-project-img">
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
        <button type="button" class="btn btn-primary" onclick="requestProjectConsultation(${id})">
          <i class="fa-solid fa-paper-plane"></i> Ushbu loyiha bo'yicha maslahat olish
        </button>
        <button type="button" class="btn btn-outline" onclick="closeProjectModal()">Yopish</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function requestProjectConsultation(id) {
  const project = projectsData[id];
  if (!project) return;

  closeProjectModal();
  prefillConsultationForm(
    project.serviceType,
    `Assalomu alaykum! "${project.title}" (${project.area}, ${project.location}) loyihasi bo'yicha batafsil maslahat va smeta olmoqchi edim.`,
    "Loyiha tanlandi!",
    `"${project.title}" bo'yicha konsultatsiya formasi to'ldirildi.`
  );
}

function prefillConsultationForm(serviceType, messageText, toastTitle, toastDesc) {
  const typeSelect = document.getElementById('project-type');
  const messageInput = document.getElementById('user-message');
  const nameInput = document.getElementById('user-name');
  const contactSection = document.getElementById('contact');
  const formCard = document.querySelector('.contact-form-card');

  if (typeSelect && serviceType) {
    typeSelect.value = serviceType;
  }
  if (messageInput && messageText) {
    messageInput.value = messageText;
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (formCard) {
    formCard.classList.add('form-card-highlight');
    setTimeout(() => formCard.classList.remove('form-card-highlight'), 2200);
  }

  setTimeout(() => {
    if (nameInput) nameInput.focus({ preventScroll: true });
  }, 450);

  if (toastTitle) {
    showToast(toastTitle, toastDesc);
  }
}

/* --- Cost Estimator Calculator --- */
const calcState = {
  type: 'villa',
  label: 'Hashamatli Villa',
  rate: 750,
  area: 350,
  floors: 2,
  tierMultiplier: 1.25,
  tierLabel: 'Premium'
};

function formatUsd(amount) {
  return '$' + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function initCalculator() {
  const typeBtns = document.querySelectorAll('.calc-option');
  const areaSlider = document.getElementById('calc-area');
  const floorBtns = document.querySelectorAll('[data-floors]');
  const tierBtns = document.querySelectorAll('[data-tier]');
  const extraChecks = document.querySelectorAll('.calc-extra');

  if (!areaSlider) return;

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.type = btn.getAttribute('data-calc-type') || 'villa';
      calcState.rate = Number(btn.getAttribute('data-rate')) || 750;
      const span = btn.querySelector('span');
      calcState.label = span ? span.textContent.trim() : 'Loyiha';
      updateCalculator();
    });
  });

  areaSlider.addEventListener('input', () => {
    calcState.area = Number(areaSlider.value) || 350;
    updateCalculator();
  });

  floorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      floorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.floors = Number(btn.getAttribute('data-floors')) || 2;
      updateCalculator();
    });
  });

  tierBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tierBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.tierMultiplier = Number(btn.getAttribute('data-tier')) || 1.25;
      calcState.tierLabel = btn.getAttribute('data-tier-label') || 'Premium';
      updateCalculator();
    });
  });

  extraChecks.forEach(check => {
    check.addEventListener('change', updateCalculator);
  });

  updateCalculator();
}

function updateCalculator() {
  const areaDisplay = document.getElementById('calc-area-display');
  const totalEl = document.getElementById('calc-total-usd');
  const baseEl = document.getElementById('calc-base-usd');
  const extrasEl = document.getElementById('calc-extras-usd');
  const durationEl = document.getElementById('calc-duration');
  const tierSummaryEl = document.getElementById('calc-tier-summary');

  if (!totalEl) return;

  const floorFactor = calcState.floors === 1 ? 0.95 : calcState.floors === 3 ? 1.08 : 1.0;
  const baseTotal = calcState.area * calcState.rate * calcState.tierMultiplier * floorFactor;

  let extrasTotal = 0;
  document.querySelectorAll('.calc-extra:checked').forEach(cb => {
    extrasTotal += Number(cb.value) || 0;
  });

  const grandTotal = baseTotal + extrasTotal;

  let durationText = '6–8 oy';
  if (calcState.type === 'design') {
    durationText = calcState.area > 500 ? '4–6 hafta' : '2–4 hafta';
  } else if (calcState.type === 'interior') {
    durationText = calcState.area > 400 ? '4–5 oy' : '2–3 oy';
  } else {
    const minMonths = Math.max(4, Math.round(calcState.area / 65) + calcState.floors);
    durationText = `${minMonths}–${minMonths + 2} oy`;
  }

  if (areaDisplay) areaDisplay.textContent = `${calcState.area} m²`;
  if (baseEl) baseEl.textContent = formatUsd(baseTotal);
  if (extrasEl) extrasEl.textContent = formatUsd(extrasTotal);
  totalEl.textContent = formatUsd(grandTotal);
  if (durationEl) durationEl.textContent = `Taxminiy muddat: ${durationText}`;
  if (tierSummaryEl) tierSummaryEl.textContent = `${calcState.tierLabel} (${calcState.floors} qavat)`;
}

function applyCalculatorToContact() {
  const totalText = document.getElementById('calc-total-usd')?.textContent || '';
  const selectedExtras = Array.from(document.querySelectorAll('.calc-extra:checked'))
    .map(cb => cb.getAttribute('data-label'))
    .filter(Boolean);

  const serviceMap = {
    villa: 'villa',
    cottage: 'cottage',
    interior: 'interior',
    design: 'consult'
  };

  const extrasText = selectedExtras.length
    ? ` Qo'shimcha: ${selectedExtras.join(', ')}.`
    : '';

  const summaryMessage = `Kalkulyator hisobi: ${calcState.label}, maydon ${calcState.area} m², ${calcState.floors} qavat, ${calcState.tierLabel} toifa.${extrasText} Taxminiy smeta: ${totalText}. Aniq hisob-kitob bo'yicha maslahat olmoqchi edim.`;

  prefillConsultationForm(
    serviceMap[calcState.type] || 'villa',
    summaryMessage,
    "Taxminiy smeta biriktirildi!",
    "Ma'lumotlaringiz konsultatsiya formasiga ko'chirildi."
  );
}

/* --- Video & Interactive Presentation Modal --- */
const videoStages = [
  {
    image: "images/video_banner.png",
    title: "1-bosqich: Arxitektura konsepsiyasi va 3D loyihalash",
    desc: "Har bir loyiha yer uchastkasining geologik tahlili, quyosh yo'nalishi va buyurtmachining turmush tarziga mos holda ishlab chiqiladi."
  },
  {
    image: "images/project_2.png",
    title: "2-bosqich: Seysmik bardoshli poydevor va monolit karkas",
    desc: "Barcha konstruksiyalar O'zbekiston qurilish me'yorlari asosida yuqori markali beton va sertifikatlangan armatura bilan barpo etiladi."
  },
  {
    image: "images/project_3.png",
    title: "3-bosqich: Fasad bezagi va mualliflik interyer dizayni",
    desc: "Energiya tejamkor panoramik oynalar, Yevropa klinker materiallari va ergonomik yoritish ssenariylari uyg'unlashtiriladi."
  },
  {
    image: "images/project_1.png",
    title: "4-bosqich: Landshaft, hovuz va kalit topshirish",
    desc: "Hovli ko'kalamzorlashtiriladi, muhandislik tizimlari sinovdan o'tkaziladi va xonadon yashashga to'liq tayyor holda topshiriladi."
  }
];

let isPresentationMode = false;

function setVideoMode(presentation) {
  const embedWrap = document.getElementById('video-embed-wrapper');
  const fallbackPanel = document.getElementById('video-fallback-panel');
  const iframe = document.getElementById('modal-video-iframe');
  const toggleBtn = document.getElementById('toggle-video-mode-btn');

  if (!embedWrap || !fallbackPanel || !iframe) return;

  isPresentationMode = presentation;

  if (presentation) {
    iframe.src = "";
    embedWrap.style.display = 'none';
    fallbackPanel.hidden = false;
    if (toggleBtn) {
      toggleBtn.innerHTML = `<i class="fa-brands fa-youtube"></i> <span>Onlayn video</span>`;
    }
  } else {
    fallbackPanel.hidden = true;
    embedWrap.style.display = 'block';
    iframe.src = "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1&rel=0";
    if (toggleBtn) {
      toggleBtn.innerHTML = `<i class="fa-solid fa-images"></i> <span>Taqdimot rejimi</span>`;
    }
  }
}

function toggleVideoPresentationMode() {
  setVideoMode(!isPresentationMode);
}

function initVideoStageTabs() {
  const tabs = document.querySelectorAll('.stage-tab');
  const img = document.getElementById('video-showcase-img');
  const title = document.getElementById('video-stage-title');
  const desc = document.getElementById('video-stage-desc');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-stage')) || 0;
      const stage = videoStages[idx];
      if (!stage) return;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (img) img.src = stage.image;
      if (title) title.textContent = stage.title;
      if (desc) desc.textContent = stage.desc;
    });
  });
}

function openVideoModal() {
  const videoModal = document.getElementById('video-modal');
  if (!videoModal) return;

  // Automatically use interactive local presentation when offline
  setVideoMode(!navigator.onLine);
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const iframe = document.getElementById('modal-video-iframe');
  if (!videoModal) return;

  if (iframe) iframe.src = "";
  videoModal.classList.remove('active');
  document.body.style.overflow = '';
}

/* --- Legal & Info Modal --- */
const infoModalContentMap = {
  privacy: {
    badge: "Huquqiy hujjat",
    title: "Maxfiylik siyosati",
    intro: "VillaCraft Architecture & Construction mijozlarning shaxsiy ma'lumotlarini himoya qilish va maxfiyligini ta'minlashga qat'iy rioya qiladi.",
    points: [
      "Konsultatsiya va smeta hisoblash formasida kiritilgan ism, telefon raqami hamda loyiha izohlari faqat buyurtmachi bilan bog'lanish va dastlabki taklif tayyorlash uchun qo'llaniladi.",
      "Shaxsiy ma'lumotlaringiz uchinchi shaxslarga sotilmaydi va reklama maqsadlarida tarqatilmaydi.",
      "Mijoz istalgan vaqtda info@villacraft.uz elektron pochtasi orqali o'z ma'lumotlarini tahrirlash yoki o'chirishni so'rashi mumkin."
    ]
  },
  terms: {
    badge: "Foydalanish qoidalari",
    title: "Foydalanish shartlari",
    intro: "Ushbu veb-saytdagi barcha loyiha namunalari, 3D vizualizatsiyalar va kalkulyator hisob-kitoblari tanishtiruv hamda dastlabki rejalashtirish maqsadida taqdim etiladi.",
    points: [
      "Smeta kalkulyatori chiqaradigan qiymat taxminiy bo'lib, yakuniy shartnoma summasi yer uchastkasining muhandislik-geologik holati va tanlangan qurilish materiallari asosida belgilanadi.",
      "Saytdagi barcha arxitektura konsepsiyalari, matnlar va dizayn yechimlari VillaCraft intellektual mulki hisoblanadi.",
      "Rasmiy loyiha va qurilish xizmatlari ikki tomonlama shartnoma hamda tasdiqlangan smeta asosida amalga oshiriladi."
    ]
  }
};

function openInfoModal(type) {
  const modal = document.getElementById('info-modal');
  const contentBox = document.getElementById('info-modal-content');
  const data = infoModalContentMap[type];
  if (!modal || !contentBox || !data) return;

  contentBox.innerHTML = `
    <span class="info-modal-badge"><i class="fa-solid fa-shield-halved"></i> ${data.badge}</span>
    <h2 class="modal-project-title" id="info-modal-title">${data.title}</h2>
    <p class="modal-desc-text" style="margin-bottom: 12px;">${data.intro}</p>
    <ul class="info-modal-list">
      ${data.points.map(item => `<li><i class="fa-solid fa-circle-check"></i><span>${item}</span></li>`).join('')}
    </ul>
    <div style="display: flex; gap: 12px; flex-wrap: wrap;">
      <button type="button" class="btn btn-primary" onclick="closeInfoModal()">Tushunarli</button>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeInfoModal() {
  const modal = document.getElementById('info-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* --- Global Modal & Escape Listeners --- */
function initGlobalModalListeners() {
  window.addEventListener('click', (e) => {
    const projectModal = document.getElementById('project-modal');
    const videoModal = document.getElementById('video-modal');
    const infoModal = document.getElementById('info-modal');

    if (e.target === projectModal) closeProjectModal();
    if (e.target === videoModal) closeVideoModal();
    if (e.target === infoModal) closeInfoModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    const projectModal = document.getElementById('project-modal');
    const videoModal = document.getElementById('video-modal');
    const infoModal = document.getElementById('info-modal');
    const drawer = document.getElementById('mobile-drawer');

    if (videoModal && videoModal.classList.contains('active')) {
      closeVideoModal();
    } else if (projectModal && projectModal.classList.contains('active')) {
      closeProjectModal();
    } else if (infoModal && infoModal.classList.contains('active')) {
      closeInfoModal();
    } else if (drawer && drawer.classList.contains('active')) {
      closeMobileDrawerFn();
    }
  });
}

/* --- Social Links Feedback --- */
function initSocialLinks() {
  const links = document.querySelectorAll('.social-link-btn');
  links.forEach(link => {
    link.addEventListener('click', () => {
      const platform = link.getAttribute('data-social') || 'Ijtimoiy tarmoq';
      showToast(`${platform} sahifamiz`, "VillaCraft rasmiy sahifasi: @villacraft_uz");
    });
  });
}

/* --- Contact Form Handling --- */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('consultation-form');
  const btn = document.getElementById('submit-btn');
  const nameInput = document.getElementById('user-name');
  const phoneInput = document.getElementById('user-phone');

  if (!form || !btn) return;

  const nameVal = nameInput ? nameInput.value.trim() : '';
  const phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';

  if (nameVal.length < 2) {
    showToast("Iltimos, ismingizni kiriting", "Kamida 2 ta harfdan iborat bo'lishi kerak.");
    if (nameInput) nameInput.focus();
    return;
  }

  if (phoneDigits.length < 7) {
    showToast("Telefon raqamini tekshiring", "To'g'ri aloqa raqamini kiriting.");
    if (phoneInput) phoneInput.focus();
    return;
  }

  const originalHtml = btn.innerHTML;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Yuborilmoqda...</span>`;
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalHtml;
    btn.disabled = false;
    form.reset();
    showToast("Rahmat! So'rovingiz qabul qilindi.", "Mutaxassisimiz tez orada siz bilan bog'lanadi.");
  }, 800);
}

function handleNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  form.reset();
  showToast("Muvaffaqiyatli obuna bo'ldingiz!", "Eng so'nggi loyihalar pochtangizga yuboriladi.");
}

let toastTimer = null;

function showToast(title = "Rahmat! So'rovingiz qabul qilindi.", desc = "Mutaxassisimiz tez orada siz bilan bog'lanadi.") {
  const toast = document.getElementById('toast');
  if (!toast) return;

  const content = toast.querySelector('.toast-content');
  if (content) {
    content.innerHTML = `<strong>${title}</strong><span>${desc}</span>`;
  }

  toast.classList.add('active');
  if (toastTimer) clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

/* --- Back to Top --- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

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
  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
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
