/* ==========================================================================
   Elite Computing Pvt Ltd — Interactive Lifecycle & Project Brief Builder
   ========================================================================== */

const LIFECYCLE_STAGES = [
  {
    index: '01',
    name: 'Discover',
    label: '01 / DISCOVER',
    flow: 'DISCOVER → PROCURE',
    description: 'We assess your business environment, user needs and growth priorities.',
    deliverables: [
      'Requirement assessment',
      'Solution design and budget optimisation',
      'Procurement vs rental advisory'
    ]
  },
  {
    index: '02',
    name: 'Procure',
    label: '02 / PROCURE',
    flow: 'PROCURE → IMPLEMENT',
    description: 'Genuine technology, strategically sourced to your specifications.',
    deliverables: [
      'Enterprise laptops and desktops',
      'Networking infrastructure components',
      'Flexible rental solutions'
    ]
  },
  {
    index: '03',
    name: 'Implement',
    label: '03 / IMPLEMENT',
    flow: 'IMPLEMENT → SUSTAIN',
    description: 'Delivered and made ready for your people.',
    deliverables: [
      'Delivery',
      'Installation and settings',
      'Office shifting support'
    ]
  },
  {
    index: '04',
    name: 'Sustain',
    label: '04 / SUSTAIN',
    flow: 'SUSTAIN → EVOLVE',
    description: 'We keep your systems working.',
    deliverables: [
      'Hardware repair',
      'Yearly maintenance (AMC)',
      'Help with warranty claims'
    ]
  },
  {
    index: '05',
    name: 'Evolve',
    label: '05 / EVOLVE',
    flow: 'EVOLVE → DISCOVER',
    description: 'We help you decide what to upgrade or replace.',
    deliverables: [
      'Upgrades',
      'System check-up',
      'Data removal and old laptop buyback'
    ]
  }
];

let currentStageIdx = 0;

// DOM Elements
const orbitNodeBtns = document.querySelectorAll('.orbit-node-btn[data-orbit-stage]');
const stepperTabs = document.querySelectorAll('.stepper-tab');
const stageIndexEl = document.getElementById('stageIndex');
const stageFlowEl = document.getElementById('stageFlow');
const stageTitleEl = document.getElementById('stageTitle');
const stageDescEl = document.getElementById('stageDesc');
const stageDeliverablesEl = document.getElementById('stageDeliverables');
const stageSelectBriefBtn = document.getElementById('stageSelectBriefBtn');
const stageBtnNameEl = document.getElementById('stageBtnName');
const stageNextBtn = document.getElementById('stageNextBtn');

function setActiveStage(idx, shouldScroll = false) {
  const safeIdx = ((idx % LIFECYCLE_STAGES.length) + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length;
  currentStageIdx = safeIdx;
  const stage = LIFECYCLE_STAGES[safeIdx];

  // Sync stepper tabs
  stepperTabs.forEach((tab) => {
    const match = Number(tab.dataset.stage) === safeIdx;
    tab.classList.toggle('is-active', match);
    tab.setAttribute('aria-selected', match ? 'true' : 'false');
  });

  // Update stage content panel
  stageIndexEl.textContent = `STAGE ${stage.index} / 05`;
  stageFlowEl.textContent = stage.flow;
  stageTitleEl.textContent = stage.name;
  stageDescEl.textContent = stage.description;
  stageBtnNameEl.textContent = stage.name;
  stageSelectBriefBtn.setAttribute('data-brief-stage', stage.name);

  stageDeliverablesEl.innerHTML = stage.deliverables
    .map((item) => `<li>${item}</li>`)
    .join('');

  if (shouldScroll) {
    const lifecycleSection = document.getElementById('lifecycle');
    if (lifecycleSection) {
      lifecycleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

// Generate 72 crisp radial calibration tick marks around the outer compass ring
const orbitTicksGroup = document.getElementById('orbitTicksGroup');
if (orbitTicksGroup) {
  const cx = 380;
  const cy = 380;
  const totalTicks = 72;
  let ticksMarkup = '';
  for (let i = 0; i < totalTicks; i++) {
    const angle = (i * 360) / totalTicks;
    const isMajor = i % 6 === 0;
    const rOuter = 356;
    const rInner = isMajor ? 338 : 347;
    const rad = (angle * Math.PI) / 180;
    const x1 = (cx + rInner * Math.cos(rad)).toFixed(1);
    const y1 = (cy + rInner * Math.sin(rad)).toFixed(1);
    const x2 = (cx + rOuter * Math.cos(rad)).toFixed(1);
    const y2 = (cy + rOuter * Math.sin(rad)).toFixed(1);
    const opacity = isMajor ? '0.45' : '0.28';
    const width = isMajor ? '1.5' : '1';
    ticksMarkup += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(203,213,225,${opacity})" stroke-width="${width}" />`;
  }
  orbitTicksGroup.innerHTML = ticksMarkup;
}

// Orbit node clicks open /lifecycle at the selected stage
orbitNodeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveStage(Number(btn.dataset.orbitStage), false);
    if (window.location.hash !== '#/lifecycle') {
      window.location.hash = '#/lifecycle';
    }
  });
});

// Stepper tab clicks
stepperTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setActiveStage(Number(tab.dataset.stage), false);
  });
});

// Next stage button
if (stageNextBtn) {
  stageNextBtn.addEventListener('click', () => {
    setActiveStage(currentStageIdx + 1, false);
  });
}

// ==========================================================================
// Mobile Menu Toggle
// ==========================================================================

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// ==========================================================================
// Interactive Project Brief Builder
// ==========================================================================

const briefForm = document.getElementById('briefForm');
const stagePills = document.querySelectorAll('#stagePills .pill');
const urgencyPills = document.querySelectorAll('#urgencyPills .pill');
const inputName = document.getElementById('inputName');
const inputCompany = document.getElementById('inputCompany');
const inputEmail = document.getElementById('inputEmail');
const inputPhone = document.getElementById('inputPhone');
const inputDetails = document.getElementById('inputDetails');
const briefOutput = document.getElementById('briefOutput');
const briefStatus = document.getElementById('briefStatus');
const formFeedback = document.getElementById('formFeedback');
const mailtoBtn = document.getElementById('mailtoBtn');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');

let selectedStage = 'Discover';
let selectedUrgency = 'Within a month';

function setPillGroup(pills, value) {
  pills.forEach((pill) => {
    const active = pill.dataset.value === value;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-checked', active ? 'true' : 'false');
  });
}

function buildBriefText() {
  const name = inputName.value.trim() || '[Your Name]';
  const company = inputCompany.value.trim() || '[Company Name]';
  const email = inputEmail.value.trim() || '[Work Email]';
  const phone = inputPhone.value.trim() || 'Not provided';
  const details = inputDetails.value.trim() || '[Share hardware counts, rental needs, AMC scope, or timeline]';
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return [
    'ELITE COMPUTING PVT LTD — PROJECT BRIEF',
    '=======================================',
    `Date:            ${dateStr}`,
    `Starting Stage:  ${selectedStage}`,
    `Urgency:         ${selectedUrgency}`,
    '',
    'CONTACT DETAILS',
    '---------------',
    `Name:            ${name}`,
    `Company:         ${company}`,
    `Work Email:      ${email}`,
    `Phone:           ${phone}`,
    '',
    'REQUIREMENT DETAILS',
    '-------------------',
    details,
    '',
    '---',
    'Prepared for: info@elitecomputing.in | +91 93217 67067 / +91 77000 87689',
    'Tagline: MAXIMIZE EFFICIENCY, MINIMIZE DOWNTIME'
  ].join('\n');
}

function updateBriefPreview(isFinal = false) {
  const briefText = buildBriefText();
  briefOutput.textContent = briefText;

  const companyPart = inputCompany.value.trim() ? ` — ${inputCompany.value.trim()}` : '';
  const subject = encodeURIComponent(`IT Project Brief: ${selectedStage}${companyPart}`);
  const body = encodeURIComponent(briefText);
  mailtoBtn.href = `mailto:info@elitecomputing.in?subject=${subject}&body=${body}`;

  if (isFinal) {
    briefStatus.textContent = 'READY TO SEND';
  }
}

stagePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectedStage = pill.dataset.value;
    setPillGroup(stagePills, selectedStage);
    updateBriefPreview();
  });
});

urgencyPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectedUrgency = pill.dataset.value;
    setPillGroup(urgencyPills, selectedUrgency);
    updateBriefPreview();
  });
});

// Live updates while typing
[inputName, inputCompany, inputEmail, inputPhone, inputDetails].forEach((el) => {
  el.addEventListener('input', () => {
    updateBriefPreview();
    if (formFeedback.classList.contains('is-error')) {
      formFeedback.textContent = '';
      formFeedback.classList.remove('is-error');
    }
  });
});

// ==========================================================================
// Client-Side Multi-Page Router (/, /lifecycle, /services, /industries, /contact)
// + ScrollToTop on every route change
// ==========================================================================

const VALID_ROUTES = ['/', '/lifecycle', '/services', '/industries', '/contact'];
const pageSections = document.querySelectorAll('[data-page]');
const navRouteLinks = document.querySelectorAll('.nav-link[data-route], .mobile-nav__link[data-route]');
const mainEl = document.querySelector('main');

function normalizeRoute(rawHash) {
  let route = (rawHash || '#/').replace(/^#/, '');
  const qIndex = route.indexOf('?');
  const queryString = qIndex >= 0 ? route.slice(qIndex + 1) : '';
  let path = qIndex >= 0 ? route.slice(0, qIndex) : route;

  if (!path || path === '/home' || path === '/top') path = '/';
  if (path === 'lifecycle') path = '/lifecycle';
  if (path === 'services') path = '/services';
  if (path === 'industries') path = '/industries';
  if (path === 'contact' || path === '/project-brief' || path === 'project-brief') path = '/contact';

  if (!VALID_ROUTES.includes(path)) path = '/';
  return { path, queryString };
}

function renderRoute(scrollTop = true) {
  const { path, queryString } = normalizeRoute(window.location.hash);

  // Show only the sections belonging to the active route (supports comma-separated multi-page sections)
  pageSections.forEach((sec) => {
    const pages = (sec.getAttribute('data-page') || '').split(',').map((p) => p.trim());
    sec.classList.toggle('is-hidden', !pages.includes(path));
  });

  if (mainEl) {
    mainEl.classList.toggle('page-standalone', path !== '/');
  }

  // Highlight active navbar link
  navRouteLinks.forEach((link) => {
    const isActive = link.getAttribute('data-route') === path;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Merge URL search & hash query params and pre-fill Contact Brief Builder if on /contact
  const mergedParts = [];
  if (window.location.search) mergedParts.push(window.location.search.slice(1));
  if (queryString) mergedParts.push(queryString);
  if (mergedParts.length) {
    applyContactQueryParams(new URLSearchParams(mergedParts.join('&')));
  }

  // Close mobile menu drawer if open
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }

  // ScrollToTop helper on every route change
  if (scrollTop) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
}

function navigateToContact(params = {}) {
  const sp = new URLSearchParams();
  if (params.service) sp.set('service', params.service);
  if (params.industry) sp.set('industry', params.industry);
  if (params.stage) sp.set('stage', params.stage);

  const query = sp.toString();
  const targetHash = query ? `#/contact?${query}` : '#/contact';

  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    renderRoute(true);
  }
  setTimeout(() => inputName.focus({ preventScroll: true }), 120);
}

function applyContactQueryParams(searchParams) {
  const stageParam = searchParams.get('stage');
  const serviceParam = searchParams.get('service');
  const industryParam = searchParams.get('industry');

  let changed = false;

  if (stageParam) {
    const validStages = ['Discover', 'Procure', 'Implement', 'Sustain', 'Evolve', 'Need help planning'];
    const match = validStages.find((s) => s.toLowerCase() === stageParam.toLowerCase());
    if (match) {
      selectedStage = match;
      setPillGroup(stagePills, selectedStage);
      changed = true;
    }
  }

  if (serviceParam) {
    if (!stageParam) {
      selectedStage = 'Need help planning';
      setPillGroup(stagePills, selectedStage);
    }
    const line = `Interested in: ${serviceParam}`;
    const existing = inputDetails.value.trim();
    if (!existing) {
      inputDetails.value = `${line}\n`;
    } else if (!existing.includes(serviceParam)) {
      inputDetails.value = `${line}\n${existing}`;
    }
    changed = true;
  }

  if (industryParam) {
    const line = `Industry: ${industryParam}`;
    const existing = inputDetails.value.trim();
    if (!existing) {
      inputDetails.value = `${line}\n`;
    } else if (!existing.includes(industryParam)) {
      inputDetails.value = `${line}\n${existing}`;
    }
    changed = true;
  }

  if (changed) {
    updateBriefPreview();
  }
}

window.addEventListener('hashchange', () => renderRoute(true));

// Buttons from service catalog cards navigate to /contact?service=...
document.querySelectorAll('[data-brief-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const serviceName = btn.getAttribute('data-brief-service');
    navigateToContact({ service: serviceName || '' });
  });
});

// Buttons from editorial industries list navigate to /contact?industry=...
document.querySelectorAll('[data-brief-industry]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const industryName = btn.getAttribute('data-brief-industry');
    navigateToContact({ industry: industryName || '' });
  });
});

// Buttons from stage panel navigate to /contact?stage=...
document.querySelectorAll('[data-brief-stage]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetStage = btn.getAttribute('data-brief-stage');
    navigateToContact({ stage: targetStage || '' });
  });
});

// Initial route render on page load
renderRoute(false);

// ==========================================================================
// Web3Forms Integration (Sends directly to info@elitecomputing.in)
// ==========================================================================

const WEB3FORMS_ACCESS_KEY = '0568bd15-9cd9-4139-afc7-714032cb13f3';

const botcheckInput = document.getElementById('botcheck');
const briefSubmitBtn = document.getElementById('briefSubmitBtn');
const briefSpinner = document.getElementById('briefSpinner');
const briefSubmitText = document.getElementById('briefSubmitText');
const briefSubmitArrow = document.getElementById('briefSubmitArrow');
const briefErrorBanner = document.getElementById('briefErrorBanner');
const briefErrorMessage = document.getElementById('briefErrorMessage');
const briefSuccessCard = document.getElementById('briefSuccessCard');
const submitAnotherBriefBtn = document.getElementById('submitAnotherBriefBtn');

function setBriefSubmitting(isLoading) {
  if (!briefSubmitBtn) return;
  briefSubmitBtn.disabled = isLoading;
  if (briefSpinner) briefSpinner.hidden = !isLoading;
  if (briefSubmitArrow) briefSubmitArrow.hidden = isLoading;
  if (briefSubmitText) {
    briefSubmitText.textContent = isLoading ? 'Sending Brief...' : 'Send Project Brief';
  }
}

function showBriefError(msg) {
  if (!briefErrorBanner) return;
  if (briefErrorMessage) briefErrorMessage.textContent = msg;
  briefErrorBanner.hidden = false;
}

function hideBriefError() {
  if (briefErrorBanner) briefErrorBanner.hidden = true;
}

function extractContextValue(text, prefix) {
  const regex = new RegExp(`^${prefix}:\\s*(.+)$`, 'im');
  const match = text.match(regex);
  return match ? match[1].trim() : 'Not specified';
}

// Form submit validates and POSTs to Web3Forms
briefForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideBriefError();

  // Honeypot spam protection
  if (botcheckInput && botcheckInput.checked) {
    return;
  }

  const name = inputName.value.trim();
  const company = inputCompany.value.trim();
  const email = inputEmail.value.trim();
  const phone = inputPhone.value.trim();
  const details = inputDetails.value.trim();

  if (!name || !company || !email || !details) {
    formFeedback.textContent = 'Please fill in Name, Company, Work Email, and Requirement Details.';
    formFeedback.classList.add('is-error');
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formFeedback.textContent = 'Please enter a valid work email address.';
    formFeedback.classList.add('is-error');
    inputEmail.focus();
    return;
  }

  formFeedback.classList.remove('is-error');
  formFeedback.textContent = '';
  updateBriefPreview(true);
  setBriefSubmitting(true);

  const selectedService = extractContextValue(details, 'Interested in');
  const selectedIndustry = extractContextValue(details, 'Industry');

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `New Project Brief — ${company || name || 'Website Lead'}`,
    from_name: 'Elite Computing Website',
    replyto: email,
    botcheck: false,
    'Full Name': name,
    'Company Name': company,
    'Work Email': email,
    'Phone Number': phone || 'Not provided',
    'Selected Lifecycle Stage': selectedStage,
    'Selected Services': selectedService,
    'Selected Industry': selectedIndustry,
    Timeline: selectedUrgency,
    'Project Notes': details
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok && data.success === true) {
      briefForm.hidden = true;
      if (briefSuccessCard) briefSuccessCard.hidden = false;
      briefStatus.textContent = 'SENT';
    } else {
      showBriefError(data.message || 'Could not deliver your project brief. Please try again.');
    }
  } catch {
    showBriefError('Network error while sending your brief. Please check your connection or reach us directly below.');
  } finally {
    setBriefSubmitting(false);
  }
});

// Reset form to submit another brief
if (submitAnotherBriefBtn) {
  submitAnotherBriefBtn.addEventListener('click', () => {
    briefForm.reset();
    selectedStage = 'Discover';
    selectedUrgency = 'Within a month';
    setPillGroup(stagePills, selectedStage);
    setPillGroup(urgencyPills, selectedUrgency);
    hideBriefError();
    formFeedback.textContent = '';
    briefStatus.textContent = 'LIVE DRAFT';
    updateBriefPreview(false);
    if (briefSuccessCard) briefSuccessCard.hidden = true;
    briefForm.hidden = false;
    inputName.focus({ preventScroll: true });
  });
}

// Download brief as .txt file
downloadBtn.addEventListener('click', () => {
  const briefText = buildBriefText();
  const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = (inputCompany.value.trim() || 'elite-computing')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  a.href = url;
  a.download = `project-brief-${slug}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  formFeedback.classList.remove('is-error');
  formFeedback.textContent = `Downloaded project-brief-${slug}.txt`;
});

// Copy brief to clipboard
copyBtn.addEventListener('click', async () => {
  const text = buildBriefText();
  try {
    await navigator.clipboard.writeText(text);
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied ✓';
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1800);
  } catch {
    formFeedback.textContent = 'Copy unavailable in this browser — use Download .txt instead.';
    formFeedback.classList.add('is-error');
  }
});

// Footer dynamic year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// ==========================================================================
// Trusted Clients Infinite Marquee (21 Enterprise Clients)
// ==========================================================================

const CLIENTS = [
  // Banking & finance
  { name: 'Canara Bank', sector: 'Banking & finance', logo: 'public/clients/canara-bank.png' },
  { name: 'Shriram Finance', sector: 'Banking & finance', logo: 'public/clients/shriram-finance.png' },
  { name: 'ORIX', sector: 'Banking & finance', logo: 'public/clients/orix.png' },
  // Manufacturing & chemicals
  { name: 'Welspun', sector: 'Manufacturing & chemicals', logo: 'public/clients/welspun.png' },
  { name: 'Galaxy Surfactants', sector: 'Manufacturing & chemicals', logo: 'public/clients/galaxy-surfactants.png' },
  { name: 'Dorf Ketal', sector: 'Manufacturing & chemicals', logo: 'public/clients/dorf-ketal.png' },
  // Healthcare & life sciences
  { name: 'Tata Memorial Centre', sector: 'Healthcare & life sciences', logo: 'public/clients/tata-memorial-centre.png' },
  { name: 'HiMedia Laboratories', sector: 'Healthcare & life sciences', logo: 'public/clients/himedia.png' },
  { name: 'Milan Laboratories', sector: 'Healthcare & life sciences', logo: 'public/clients/milan-labs.png' },
  // Technology & defence
  { name: 'Aurionpro', sector: 'Technology & defence', logo: 'public/clients/aurionpro.png' },
  { name: 'Mahindra Defence', sector: 'Technology & defence', logo: 'public/clients/mahindra-defence.png' },
  { name: 'Paras Defence', sector: 'Technology & defence', logo: 'public/clients/paras-defence.png' },
  // Education & research
  { name: 'IIT Jodhpur', sector: 'Education & research', logo: 'public/clients/iit-jodhpur.png' },
  { name: 'NISM', sector: 'Education & research', logo: 'public/clients/nism.png' },
  { name: 'Chandigarh University', sector: 'Education & research', logo: 'public/clients/chandigarh-university.png' },
  // Retail & hospitality
  { name: 'House of Anita Dongre', sector: 'Retail & hospitality', logo: 'public/clients/anita-dongre.png' },
  { name: 'Theobroma', sector: 'Retail & hospitality', logo: 'public/clients/theobroma.png' },
  { name: 'Fortune Hotels', sector: 'Retail & hospitality', logo: 'public/clients/fortune-hotels.png' },
  // Infrastructure, logistics & automotive
  { name: 'Ahluwalia Contracts', sector: 'Infrastructure, logistics & automotive', logo: 'public/clients/ahluwalia-contracts.png' },
  { name: 'DP World (Unifeeder)', sector: 'Infrastructure, logistics & automotive', logo: 'public/clients/dp-world.png' },
  { name: 'Landmark Cars', sector: 'Infrastructure, logistics & automotive', logo: 'public/clients/landmark-cars.png' }
];

const marqueeRow1 = document.getElementById('clientsMarqueeRow1');
const marqueeRow2 = document.getElementById('clientsMarqueeRow2');

if (marqueeRow1 && marqueeRow2) {
  const getInitials = (name) =>
    name
      .replace(/[()]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

  const buildClientCard = (client, isDuplicate = false) => {
    const ariaHidden = isDuplicate ? ' aria-hidden="true"' : '';
    const initials = getInitials(client.name);
    return `
      <div class="client-card" title="${client.name} — ${client.sector}"${ariaHidden}>
        <div class="client-card__logo-slot">
          <img
            src="${client.logo}"
            alt="${client.name}"
            class="client-card__logo"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"
          />
          <span class="client-card__monogram">${initials}</span>
        </div>
        <span class="client-card__name">${client.name}</span>
        <span class="client-card__sector">${client.sector}</span>
      </div>
    `;
  };

  // Split 21 clients into 2 counter-scrolling rows (11 + 10)
  const row1Clients = CLIENTS.slice(0, 11);
  const row2Clients = CLIENTS.slice(11);

  marqueeRow1.innerHTML =
    row1Clients.map((c) => buildClientCard(c, false)).join('') +
    row1Clients.map((c) => buildClientCard(c, true)).join('');

  marqueeRow2.innerHTML =
    row2Clients.map((c) => buildClientCard(c, false)).join('') +
    row2Clients.map((c) => buildClientCard(c, true)).join('');
}

// ==========================================================================
// Complete Segmented Products & Services Catalog (26 Unique Items, 5 Categories)
// ==========================================================================

const CATALOG_ITEMS = [
  // 1. Computing (7 items)
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Laptops & Notebooks',
    desc: 'Business, premium, creative and gaming laptops.',
    brands: ['Dell', 'HP', 'Lenovo', 'Apple', 'Acer', 'ASUS']
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Desktops & All-in-One PCs',
    desc: 'Business desktops and All-in-One systems.',
    brands: ['Dell', 'HP', 'Lenovo', 'Acer', 'ASUS', 'Apple']
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Professional Workstations',
    desc: 'For CAD/CAE, rendering, simulation, AI/ML and data science.',
    brands: ['HP Z', 'Dell Precision', 'Lenovo ThinkStation', 'NVIDIA', 'AMD']
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Apple Mac Systems',
    desc: 'MacBook Air and Pro, iMac, Mac mini and Mac Studio.',
    brands: ['Apple']
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Custom PCs & High-Performance Computing',
    desc: 'Gaming, rendering, AI and engineering builds.',
    brands: ['AMD', 'Intel', 'NVIDIA', 'Gigabyte']
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Components & Upgrades',
    desc: 'Processors, graphics cards, memory, drives, power supplies and server parts.',
    brands: []
  },
  {
    category: 'computing',
    categoryLabel: 'Computing',
    title: 'Peripherals & IT Accessories',
    desc: 'Keyboards, mice, webcams, headsets, docks, adapters and cables.',
    brands: ['Logitech', 'Jabra', 'Poly']
  },

  // 2. Infrastructure (6 items)
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'Enterprise Servers',
    desc: 'For ERP, databases, virtualisation, backup, AI and private cloud.',
    brands: ['HPE', 'Dell', 'Lenovo']
  },
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'AI Workstations & GPU Servers',
    desc: 'GPU systems for AI, machine learning, rendering and video editing.',
    brands: ['NVIDIA', 'Dell', 'HPE', 'Lenovo']
  },
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'Storage & Data Backup',
    desc: 'SSD/HDD, NVMe, NAS, DAS, RAID and enterprise backup.',
    brands: ['SanDisk', 'EVM', 'Western Digital', 'Seagate', 'Synology', 'QNAP']
  },
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'Networking & Wireless',
    desc: 'Switches, routers, Wi-Fi 6/6E/7, SFP modules and cabling.',
    brands: ['Cisco', 'Aruba', 'D-Link', 'TP-Link', 'Ubiquiti', 'Grandstream']
  },
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'UPS & Critical Power',
    desc: 'Online, line-interactive and rack-mount UPS with sizing support.',
    brands: ['Vertiv', 'APC', 'Hitachi', 'Microtek']
  },
  {
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    title: 'Industrial & Embedded Computing',
    desc: 'Fanless and panel PCs, embedded systems and automation hardware.',
    brands: ['Advantech']
  },

  // 3. Security (2 items)
  {
    category: 'security',
    categoryLabel: 'Security',
    title: 'Cybersecurity & Firewalls',
    desc: 'Next-generation firewalls, UTM, VPN, endpoint and email security.',
    brands: ['Sophos', 'Fortinet', 'Microsoft']
  },
  {
    category: 'security',
    categoryLabel: 'Security',
    title: 'CCTV, Surveillance & Access',
    desc: 'IP and analog cameras, DVR/NVR, access control and biometrics.',
    brands: ['CP Plus', 'Hikvision', 'Honeywell']
  },

  // 4. Workplace (4 items)
  {
    category: 'workplace',
    categoryLabel: 'Workplace',
    title: 'Printers, MFPs & Scanners',
    desc: 'Laser, multifunction, ink-tank and label printers.',
    brands: ['HP', 'Canon', 'Epson', 'Zebra', 'Honeywell']
  },
  {
    category: 'workplace',
    categoryLabel: 'Workplace',
    title: 'Barcode, RFID & Mobility',
    desc: 'Scanners, RFID, mobile computers and POS hardware.',
    brands: ['Zebra', 'Honeywell']
  },
  {
    category: 'workplace',
    categoryLabel: 'Workplace',
    title: 'Monitors & Professional Displays',
    desc: 'Business, 4K, USB-C and large-format displays.',
    brands: ['Dell', 'HP', 'Lenovo', 'Acer', 'ASUS', 'Newline']
  },
  {
    category: 'workplace',
    categoryLabel: 'Workplace',
    title: 'Interactive Panels & Collaboration',
    desc: 'Flat panels, digital whiteboards and meeting-room systems.',
    brands: ['Newline']
  },

  // 5. Software and Services (7 items)
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Software & Licensing',
    desc: 'Windows, Office, Server, Adobe, CorelDRAW and antivirus, with volume licensing support.',
    brands: ['Microsoft', 'Adobe', 'Quick Heal', 'Corel']
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Cloud & AI Solutions',
    desc: 'Cloud infrastructure, migration and managed services.',
    brands: ['Microsoft Azure', 'AWS', 'Google Cloud']
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Microsoft 365 & Google Workspace',
    desc: 'Business email and collaboration set-up, migration and support.',
    brands: ['Microsoft', 'Google']
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Business Application Licensing',
    desc: 'Accounting, design and CAD software licences.',
    brands: ['TallyPrime', 'Zoho', 'Autodesk', 'Adobe']
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Repair & AMC',
    desc: 'Repair and yearly maintenance for desktops, laptops, servers, printers and networks.',
    brands: []
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'Laptop & Desktop Rentals',
    desc: 'Flexible rentals for projects and growing teams.',
    brands: []
  },
  {
    category: 'software-services',
    categoryLabel: 'Software & Services',
    title: 'IT Procurement Solutions',
    desc: 'Bulk and government procurement, configuration, warranty coordination and support.',
    brands: []
  }
];

const catalogGrid = document.getElementById('catalogGrid');
const catalogTabs = document.querySelectorAll('.catalog-tab[data-category]');

function renderCatalog(category = 'all') {
  if (!catalogGrid) return;
  const items = category === 'all'
    ? CATALOG_ITEMS
    : CATALOG_ITEMS.filter((item) => item.category === category);

  catalogGrid.innerHTML = items.map((item) => {
    const brandsHtml = item.brands.length
      ? `<div class="catalog-card__brands">${item.brands.map((b) => `<span class="catalog-brand-pill">${b}</span>`).join('')}</div>`
      : '';
    return `
      <article class="catalog-card" data-category="${item.category}">
        <span class="catalog-card__cat">${item.categoryLabel}</span>
        <h3 class="catalog-card__title">${item.title}</h3>
        <p class="catalog-card__desc">${item.desc}</p>
        ${brandsHtml}
        <div class="catalog-card__footer">
          <button type="button" class="catalog-card__cta" data-catalog-quote="${item.title}">
            Request a quote <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  catalogGrid.querySelectorAll('[data-catalog-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-catalog-quote') || '';
      navigateToContact({ service: title });
    });
  });
}

catalogTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const cat = tab.getAttribute('data-category') || 'all';
    catalogTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderCatalog(cat);
  });
});

renderCatalog('all');

// Initialize
setActiveStage(0, false);
updateBriefPreview(false);
