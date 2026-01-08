// Translations
const translations = {
  hu: {
    company: "KerkaAblak",
    tagline: "Minőségi nyílászárók, precíz beszerelés",
    menu: "Menü",
    home: "Home",
    about: "Rólunk",
    products: "Termékek",
    testimonials: "Rólunk mondták",
    refs: "Referenciák",
    contact: "Kapcsolat",
    heroTitle: "Új ablakok, jobb életminőség",
    heroLead: "Energiahatékony nyílászárók, gyors csere és profi beszerelés. Kérj ingyenes felmérést!",
    getQuote: "Ingyenes felmérés",
    aboutTitle: "Rólunk",
    aboutText: "Több mint 5+ év tapasztalat, saját csapat és garancia minden munkára. Célunk, hogy otthonod kényelme és energiahatékonysága javuljon.",
    feature1: "Ingyenes helyszíni felmérés",
    feature2: "Gyors kivitelezés",
    feature3: "5 év garancia",
    trust: "Megbízható partner",
    productsTitle: "Termékek",
    prod1: "Műanyag ablakok",
    prod1desc: "Kiváló hőszigetelés, kedvező ár.",
    prod2: "Fa ablakok",
    prod2desc: "Elegáns megjelenés, természetes anyagok.",
    prod3: "Bejárati ajtók",
    prod3desc: "Biztonság és stílus egyben.",
    testimonialsTitle: "Rólunk mondták",
    t1: "\"Gyors, tiszta munka. Az ablakok óriási különbséget hoztak a fűtésszámlában.\"",
    t2: "\"Barátságos csapat, pontos határidő. Csak ajánlani tudom.\"",
    refsTitle: "Referenciák",
    moreRefs: "Tovább a referenciákhoz",
    contactTitle: "Kapcsolat",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    address: "Cím",
    hours: "Nyitvatartás",
    rights: "Minden jog fenntartva",
    more: "Tovább"
  },
  de: {
    company: "KerkaAblak",
    tagline: "Qualitätsfenster, präzise Montage",
    menu: "Menü",
    home: "Start",
    about: "Über uns",
    products: "Produkte",
    testimonials: "Kundenstimmen",
    refs: "Referenzen",
    contact: "Kontakt",
    heroTitle: "Neue Fenster, besseres Wohnen",
    heroLead: "Energieeffiziente Fenster, schnelle Montage. Fordern Sie eine kostenlose Besichtigung an!",
    getQuote: "Kostenlose Besichtigung",
    aboutTitle: "Über uns",
    aboutText: "Mehr als 5+ Jahre Erfahrung, eigenes Team und Garantie auf alle Arbeiten.",
    feature1: "Kostenlose Vor-Ort-Besichtigung",
    feature2: "Schnelle Ausführung",
    feature3: "5 Jahre Garantie",
    trust: "Zuverlässiger Partner",
    productsTitle: "Produkte",
    prod1: "Kunststofffenster",
    prod1desc: "Hervorragende Wärmedämmung, günstiger Preis.",
    prod2: "Holzfenster",
    prod2desc: "Elegantes Aussehen, natürliche Materialien.",
    prod3: "Haustüren",
    prod3desc: "Sicherheit und Stil in einem.",
    testimonialsTitle: "Kundenstimmen",
    t1: "\"Schnelle, saubere Arbeit. Die Fenster haben die Heizkosten deutlich gesenkt.\"",
    t2: "\"Freundliches Team, pünktlich. Sehr empfehlenswert.\"",
    refsTitle: "Referenzen",
    moreRefs: "Mehr Referenzen",
    contactTitle: "Kontakt",
    phoneLabel: "Telefon",
    emailLabel: "E-Mail",
    address: "Adresse",
    hours: "Öffnungszeiten",
    rights: "Alle Rechte vorbehalten",
    more: "Mehr"
  },
  en: {
    company: "KerkaAblak",
    tagline: "Quality windows, precise installation",
    menu: "Menu",
    home: "Home",
    about: "About",
    products: "Products",
    testimonials: "Testimonials",
    refs: "References",
    contact: "Contact",
    heroTitle: "New windows, better living",
    heroLead: "Energy-efficient windows, fast replacement and professional installation. Request a free survey!",
    getQuote: "Free survey",
    aboutTitle: "About",
    aboutText: "Over 5+ years of experience, in-house team and warranty on all work.",
    feature1: "Free on-site survey",
    feature2: "Fast execution",
    feature3: "5 year warranty",
    trust: "Trusted partner",
    productsTitle: "Products",
    prod1: "PVC windows",
    prod1desc: "Excellent insulation, affordable price.",
    prod2: "Wooden windows",
    prod2desc: "Elegant look, natural materials.",
    prod3: "Entrance doors",
    prod3desc: "Security and style combined.",
    testimonialsTitle: "Testimonials",
    t1: "\"Quick, clean work. The windows made a huge difference in heating bills.\"",
    t2: "\"Friendly team, on time. Highly recommended.\"",
    refsTitle: "References",
    moreRefs: "More references",
    contactTitle: "Contact",
    phoneLabel: "Phone",
    emailLabel: "E-mail",
    address: "Address",
    hours: "Opening hours",
    rights: "All rights reserved",
    more: "More"
  }
};

// Apply translations to elements with data-i18n
function applyTranslations(lang){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[lang] && translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  });
}

// Language dropdown logic (custom)
const langDropdown = document.getElementById('langDropdown');
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const langLabel = document.getElementById('langLabel');

function setLanguage(lang){
  const mapping = { hu: 'Magyar', de: 'Deutsch', en: 'English' };
  const saved = lang || localStorage.getItem('siteLang') || (navigator.language.startsWith('de') ? 'de' : navigator.language.startsWith('en') ? 'en' : 'hu');
  localStorage.setItem('siteLang', saved);
  langLabel.textContent = mapping[saved] || mapping.hu;
  applyTranslations(saved);
  document.querySelectorAll('.lang-item').forEach(li=>{
    li.setAttribute('aria-selected', li.dataset.lang === saved ? 'true' : 'false');
  });
}

langBtn.addEventListener('click', (e)=>{
  const open = langMenu.classList.toggle('open');
  langBtn.setAttribute('aria-expanded', String(open));
  if(open) langMenu.focus();
});

langMenu.addEventListener('click', (e)=>{
  const li = e.target.closest('.lang-item');
  if(!li) return;
  const lang = li.dataset.lang;
  setLanguage(lang);
  langMenu.classList.remove('open');
  langBtn.setAttribute('aria-expanded','false');
});

document.addEventListener('click', (e)=>{
  if(!langDropdown.contains(e.target)){
    langMenu.classList.remove('open');
    langBtn.setAttribute('aria-expanded','false');
  }
});

// Initialize language
const savedLang = localStorage.getItem('siteLang') || (navigator.language.startsWith('de') ? 'de' : navigator.language.startsWith('en') ? 'en' : 'hu');
setLanguage(savedLang);

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');
hamburger.addEventListener('click', ()=>{
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  navList.classList.toggle('open');
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-list a').forEach(a=>{
  a.addEventListener('click', ()=> {
    navList.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
  });
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
function setTheme(theme){
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
    themeToggle.setAttribute('aria-pressed','true');
    themeToggle.title = 'Nappali mód';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed','false');
    themeToggle.title = 'Éjszakai mód';
  }
  localStorage.setItem('siteTheme', theme);
}
themeToggle.addEventListener('click', ()=>{
  const current = localStorage.getItem('siteTheme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(current === 'dark' ? 'light' : 'dark');
});
setTheme(localStorage.getItem('siteTheme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Intersection Observer for slide-in animations
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.12});

document.querySelectorAll('.slide-in').forEach(el=>observer.observe(el));

// Ensure controls order on small screens
function enforceControlOrder(){
  const controls = document.querySelector('.controls');
  if(!controls) return;
  const lang = document.getElementById('langDropdown');
  const theme = document.getElementById('themeToggle');
  const ham = document.getElementById('hamburger');
  controls.appendChild(lang);
  controls.appendChild(theme);
  controls.appendChild(ham);
}
enforceControlOrder();

// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Accessibility: close nav and lang menu with Escape
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){
    navList.classList.remove('open');
    hamburger.setAttribute('aria-expanded','false');
    langMenu.classList.remove('open');
    langBtn.setAttribute('aria-expanded','false');
  }
});

/* ---------------------------
   Marquee (Auto Scroll)
   --------------------------- */
(function initMarquee(){
  const wrap = document.querySelector('.marquee-wrap');
  const marquee = document.getElementById('marquee');
  if(!wrap || !marquee) return;

  // Clone children multiple times to ensure we have enough width for seamless scrolling
  const items = Array.from(marquee.children);
  items.forEach(node => marquee.appendChild(node.cloneNode(true)));
  items.forEach(node => marquee.appendChild(node.cloneNode(true)));

  // Variables
  let speed = 0.8;
  let rafId = null;
  let isPaused = false;
  let isDragging = false;
  let dragStartX = 0;
  let scrollStart = 0;
  let started = false;

  // Ensure wrapping
  wrap.style.overflowX = 'hidden';
  wrap.scrollLeft = 0;

  function step(){
    if(!isPaused && !isDragging){
      wrap.scrollLeft += speed;
      
      if(wrap.scrollLeft >= marquee.scrollWidth / 3){
         wrap.scrollLeft = 0;
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function tryStart(){
    if(marquee.scrollWidth > wrap.clientWidth){
      if(!started){
        started = true;
        rafId = requestAnimationFrame(step);
      }
    } else {
      setTimeout(tryStart, 100);
    }
  }

  if (document.readyState === 'complete') {
    tryStart();
  } else {
    window.addEventListener('load', tryStart);
  }

  // Interactions
  wrap.addEventListener('mouseenter', ()=> isPaused = true);
  wrap.addEventListener('mouseleave', ()=> isPaused = false);
  
  // Drag logic
  wrap.addEventListener('pointerdown', (e)=>{
    isDragging = true;
    dragStartX = e.clientX;
    scrollStart = wrap.scrollLeft;
    wrap.style.cursor = 'grabbing';
    try{ wrap.setPointerCapture(e.pointerId); }catch(e){}
  });

  wrap.addEventListener('pointermove', (e)=>{
    if(!isDragging) return;
    const dx = e.clientX - dragStartX;
    wrap.scrollLeft = scrollStart - dx;
  });

  wrap.addEventListener('pointerup', (e)=>{
    isDragging = false;
    wrap.style.cursor = 'grab';
    try{ wrap.releasePointerCapture(e.pointerId); }catch(e){}
  });
})();