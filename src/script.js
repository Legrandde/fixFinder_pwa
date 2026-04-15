// ========== STATE ==========
let currentView = 'home'; // 'home' | 'profile' | 'booking'
let activeTab = 'home';

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  updateHeader();
});

// ========== NAVIGATION ==========
function navigateTo(view) {
  const views = ['home', 'profile', 'booking'];
  views.forEach(v => {
    const el = document.getElementById('view-' + v);
    if (v === view) {
      el.classList.remove('hidden');
      // Re-trigger animation
      el.style.animation = 'none';
      el.offsetHeight; // reflow
      el.style.animation = '';
    } else {
      el.classList.add('hidden');
    }
  });

  currentView = view;
  updateHeader();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  lucide.createIcons();
}

function goBack() {
  if (currentView === 'booking') navigateTo('profile');
  else if (currentView === 'profile') navigateTo('home');
}

function updateHeader() {
  const title = document.getElementById('header-title');
  const backBtn = document.getElementById('back-btn');
  const burgerBtn = document.getElementById('burger-btn');

  if (currentView === 'booking') {
    title.textContent = 'Confirm Booking';
    backBtn.classList.remove('hidden');
    burgerBtn.classList.add('hidden');
  } else if (currentView === 'profile') {
    title.textContent = 'FixFinder';
    backBtn.classList.remove('hidden');
    burgerBtn.classList.add('hidden');
  } else {
    title.textContent = 'FixFinder';
    backBtn.classList.add('hidden');
    burgerBtn.classList.remove('hidden');
  }

  lucide.createIcons();
}

// ========== TABS ==========
function setTab(tab) {
  activeTab = tab;

  // Desktop nav
  document.querySelectorAll('[data-nav]').forEach(btn => {
    const isActive = btn.dataset.nav === tab;
    btn.className = `text-sm font-semibold transition-colors ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`;
  });

  // Bottom nav (mobile)
  document.querySelectorAll('[data-bottomnav]').forEach(btn => {
    const isActive = btn.dataset.bottomnav === tab;
    btn.className = `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-blue-600' : 'text-slate-400'}`;
    const iconDiv = btn.querySelector('div');
    iconDiv.className = `p-2 rounded-2xl transition-all ${isActive ? 'bg-blue-50' : ''}`;
  });

  // Mobile drawer
  document.querySelectorAll('[data-mob]').forEach(btn => {
    const isActive = btn.dataset.mob === tab;
    btn.className = `w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`;
  });
}

// ========== MENU ==========
function toggleMenu() {
  const overlay = document.getElementById('menu-overlay');
  const drawer = document.getElementById('menu-drawer');

  overlay.classList.remove('hidden');
  drawer.classList.remove('hidden');

  overlay.classList.add('show');
  drawer.classList.add('show');

  lucide.createIcons();
}

function closeMenu() {
  const overlay = document.getElementById('menu-overlay');
  const drawer = document.getElementById('menu-drawer');

  overlay.classList.remove('show');
  drawer.classList.remove('show');

  overlay.classList.add('hide');
  drawer.classList.add('hide');

  setTimeout(() => {
    overlay.classList.add('hidden');
    drawer.classList.add('hidden');

    overlay.classList.remove('hide');
    drawer.classList.remove('hide');
  }, 250);
}

function mobileNav(tab) {
  setTab(tab);
  if (tab === 'home') navigateTo('home');
  closeMenu();
}

// ========== DATE PICKER ==========
function selectDate(btn, date) {
  document.querySelectorAll('.date-btn').forEach(b => {
    b.className = 'date-btn min-w-[70px] py-4 rounded-3xl flex flex-col items-center gap-1 transition-all bg-white text-slate-400 border border-slate-100';
    // Remove dot if present
    const dot = b.querySelector('.date-dot');
    if (dot) dot.remove();
  });

  btn.className = 'date-btn min-w-[70px] py-4 rounded-3xl flex flex-col items-center gap-1 transition-all bg-blue-600 text-white shadow-lg';

  // Add dot
  if (!btn.querySelector('.date-dot')) {
    const dot = document.createElement('div');
    dot.className = 'date-dot w-1 h-1 bg-white rounded-full mt-1';
    btn.appendChild(dot);
  }
}

// ========== SLOT PICKER ==========
function selectSlot(btn, slotId) {
  document.querySelectorAll('.slot-btn:not([disabled])').forEach(b => {
    b.className = 'slot-btn p-4 rounded-2xl border flex items-center gap-4 transition-all bg-white border-slate-100';

    const icon = b.querySelector('.slot-icon');
    if (icon) { icon.className = 'slot-icon p-2 rounded-xl bg-slate-50 text-blue-600'; }

    const label = b.querySelector('.slot-label');
    if (label) { label.className = 'slot-label text-xs font-bold text-slate-900'; }
  });

  btn.className = 'slot-btn p-4 rounded-2xl border flex items-center gap-4 transition-all bg-blue-50 border-blue-600';

  const icon = btn.querySelector('.slot-icon');
  if (icon) { icon.className = 'slot-icon p-2 rounded-xl bg-blue-600 text-white'; }

  const label = btn.querySelector('.slot-label');
  if (label) { label.className = 'slot-label text-xs font-bold text-blue-600'; }
}

// ========== CONFIRM BOOKING ==========
function confirmBooking() {
  alert('Réservation confirmée !');
  setTab('home');
  navigateTo('home');
}