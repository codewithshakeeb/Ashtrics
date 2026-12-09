/**
 * Ashtrics Inc - Production Client Script
 * Dual-Jurisdiction US & UK Company Formation & Compliance Ecosystem
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initDropdownMenus();
  initJourneyConsole();
  initFeatureSwitcher();
  initPricingSwitcher();
  initPlanMatcher();
  initComparisonFilters();
  initResourceFilters();
  initFaqAccordion();
  initConsultationForm();
  initSmoothScroll();
  initScrollReveals();
  initContactPrefillAndDock();
  initMasterUxControls();
});

/* ==========================================================================
   1. Sticky Header
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

/* ==========================================================================
   2. Mobile Drawer Navigation
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');

  if (!drawer || !toggleBtn) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    drawer.classList.contains('open') ? closeDrawer() : openDrawer();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   3. Accessible Dropdown Navigation
   ========================================================================== */
function initDropdownMenus() {
  document.querySelectorAll('.nav-item.has-dropdown').forEach((item) => {
    const toggle = item.querySelector('.dropdown-toggle');
    const menu = item.querySelector('.dropdown-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
    });

    document.addEventListener('click', (e) => {
      if (!item.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/* ==========================================================================
   4. 5-Step Business Journey + Interactive ASHTRICS FILING WORKFLOW
   ========================================================================== */
function initJourneyConsole() {
  const stepsList = document.getElementById('journeyStepsList');
  const consoleCard = document.getElementById('AshtricsClientConsole');
  if (!stepsList || !consoleCard) return;

  const stepMeta = {
    1: { heading: 'Stage 1: Entity Formation', cta: 'Start Entity Formation →', href: 'usa-formation.html' },
    2: { heading: 'Stage 2: Tax IDs & Registrations', cta: 'Explore EIN & VAT →', href: 'ein-itin.html' },
    3: { heading: 'Stage 3: Banking & Payment Prep', cta: 'View Banking Readiness →', href: 'banking-payment-support.html' },
    4: { heading: 'Stage 4: Brand & Trademark Protection', cta: 'Protect Your Brand →', href: 'trademark-registration.html' },
    5: { heading: 'Stage 5: Annual Compliance & Renewals', cta: 'See Compliance Plans →', href: 'annual-tax-compliance.html' }
  };

  const stepItems = stepsList.querySelectorAll('.journey-acc-item');
  const mobileTabs = document.querySelectorAll('.journey-mobile-tab');
  const consoleRows = consoleCard.querySelectorAll('.console-step-row');
  const segs = consoleCard.querySelectorAll('.console-seg');
  const stepsContainer = document.getElementById('consoleStepsContainer');
  const activeHeading = document.getElementById('consoleActiveHeading');
  const stepCounter = document.getElementById('consoleStepCounter');
  const prevBtn = document.getElementById('btnJourneyPrev');
  const nextBtn = document.getElementById('btnJourneyNext');
  const stageCta = document.getElementById('consoleStageCta');
  let currentStep = 1;

  const activateStep = (stepNum) => {
    const clamped = Math.max(1, Math.min(5, Number(stepNum) || 1));
    currentStep = clamped;

    stepItems.forEach((btn) => {
      const s = Number(btn.getAttribute('data-step'));
      const isMatch = s === clamped;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-expanded', String(isMatch));
    });

    mobileTabs.forEach((tab) => {
      const s = Number(tab.getAttribute('data-step'));
      const isMatch = s === clamped;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    consoleRows.forEach((row) => {
      const r = Number(row.getAttribute('data-console-step'));
      const pill = row.querySelector('.console-status-pill');
      row.classList.remove('completed', 'current', 'upcoming');

      if (r < clamped) {
        row.classList.add('completed');
        if (pill) pill.textContent = '✓ Completed';
      } else if (r === clamped) {
        row.classList.add('current');
        if (pill) pill.textContent = 'Active Stage';
      } else {
        row.classList.add('upcoming');
        if (pill) pill.textContent = 'Upcoming';
      }
    });

    segs.forEach((seg) => {
      const s = Number(seg.getAttribute('data-seg'));
      seg.classList.toggle('is-active', s <= clamped);
    });

    if (stepsContainer) {
      stepsContainer.classList.remove('is-transitioning');
      void stepsContainer.offsetWidth;
      stepsContainer.classList.add('is-transitioning');
    }

    const meta = stepMeta[clamped];
    if (meta) {
      if (activeHeading) activeHeading.textContent = meta.heading;
      if (stepCounter) stepCounter.textContent = `Step ${clamped} of 5`;
      if (stageCta) {
        stageCta.textContent = meta.cta;
        stageCta.setAttribute('href', meta.href);
      }
    }

    if (prevBtn) prevBtn.disabled = clamped <= 1;
    if (nextBtn) nextBtn.disabled = clamped >= 5;
  };

  stepItems.forEach((btn) => {
    btn.addEventListener('click', () => activateStep(btn.getAttribute('data-step')));
  });

  mobileTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateStep(tab.getAttribute('data-step')));
  });

  consoleRows.forEach((row) => {
    row.addEventListener('click', () => activateStep(row.getAttribute('data-console-step')));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateStep(row.getAttribute('data-console-step'));
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => activateStep(currentStep - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => activateStep(currentStep + 1));
  }
}

/* ==========================================================================
   5. Interactive Feature Switcher ("One Login" Tabbed Card Style)
   ========================================================================== */
function initFeatureSwitcher() {
  const tabs = document.querySelectorAll('[data-feature-tab]');
  const cards = Array.from(document.querySelectorAll('.stack-feature-card'));
  if (!tabs.length || !cards.length) return;

  // Store natural document top offset of each card before sticky pinning offsets it
  const setActiveTab = (tabKey) => {
    tabs.forEach((t) => {
      const active = t.getAttribute('data-feature-tab') === tabKey;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
  };

  // Bidirectional scroll sync (works scrolling down AND scrolling back up 5->4->3->2->1)
  const syncOnScroll = () => {
    if (window.innerWidth <= 1024) {
      cards.forEach((card) => card.classList.remove('is-stacked-behind'));
      return;
    }

    const triggerY = Math.min(Math.round(window.innerHeight * 0.5), 420);
    let activeIdx = 0;

    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      if (rect.top <= triggerY) {
        activeIdx = i;
      }
    });

    cards.forEach((card, i) => {
      card.classList.toggle('is-stacked-behind', i < activeIdx);
    });

    const activeKey = cards[activeIdx].getAttribute('data-suite-card');
    if (activeKey) setActiveTab(activeKey);
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        syncOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Click any pill tab -> smooth scroll to that card's exact position
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target-suite');
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (!targetCard) return;

      const idx = cards.indexOf(targetCard);
      setActiveTab(tab.getAttribute('data-feature-tab'));

      // Temporarily unstick to read true layout top, or calculate from previous cards
      const deck = document.getElementById('featureStackDeck');
      if (deck && window.innerWidth > 1024) {
        let topOffset = deck.getBoundingClientRect().top + window.pageYOffset;
        for (let i = 0; i < idx; i++) {
          topOffset += cards[i].offsetHeight + 32;
        }
        window.scrollTo({
          top: topOffset - 165,
          behavior: 'smooth'
        });
      } else {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  syncOnScroll();
}

/* ==========================================================================
   6. Pricing Switcher (Home & Pricing Pages)
   ========================================================================== */
function initPricingSwitcher() {
  const pairs = [
    { btnUS: 'btnPreviewUS', btnUK: 'btnPreviewUK', type: 'preview' },
    { btnUS: 'btnPricingUS', btnUK: 'btnPricingUK', type: 'full' }
  ];

  pairs.forEach(({ btnUS, btnUK, type }) => {
    const elUS = document.getElementById(btnUS);
    const elUK = document.getElementById(btnUK);
    if (!elUS || !elUK) return;

    const setJurisdiction = (jurisdiction) => {
      const isUS = jurisdiction === 'US';
      elUS.classList.toggle('active', isUS);
      elUS.setAttribute('aria-checked', String(isUS));
      elUK.classList.toggle('active', !isUS);
      elUK.setAttribute('aria-checked', String(!isUS));

      if (type === 'preview') {
        updatePreviewCards(isUS);
      } else {
        updateFullPricingCards(isUS);
      }
    };

    elUS.addEventListener('click', () => setJurisdiction('US'));
    elUK.addEventListener('click', () => setJurisdiction('UK'));
  });

  function updatePreviewCards(isUS) {
    const map = isUS
      ? {
          t1: 'Starter', t2: 'Plus', t3: 'Complete',
          c: '$', v1: '199', v2: '499', v3: '999',
          p1: 'one-time', p2: '/year', p3: '/year',
          f: '+ state filing fee charged separately at cost',
          d1: 'Essential formation filing and portal access for lean founders.',
          d2: 'Registered agent privacy, commercial address, and EIN support.',
          d3: 'Full formation plus bank and merchant application preparation.',
          l1: '<li><strong>LLC filing assistance:</strong> State submission coordination</li><li><strong>Operating Agreement template:</strong> Customized governing file</li><li><strong>Client portal access:</strong> Digital corporate vault</li><li><strong>Compliance guidance:</strong> Initial calendar &amp; reminders</li>',
          l2: '<li><strong>Everything in Starter, plus:</strong></li><li><strong>Registered agent service:</strong> Full 1st year included</li><li><strong>Business address service:</strong> Commercial address &amp; mail scanning</li><li><strong>EIN assistance:</strong> IRS application preparation</li>',
          l3: '<li><strong>Everything in Plus, plus:</strong></li><li><strong>Bank application support:</strong> Document pack prep (no guarantee)</li><li><strong>Merchant account support:</strong> Gateway guidance (no guarantee)</li><li><strong>Priority support desk:</strong> Direct liaison &amp; amendments</li>'
        }
      : {
          t1: 'Essential', t2: 'Plus', t3: 'Complete',
          c: '£', v1: '149', v2: '349', v3: '699',
          p1: 'one-time', p2: '/year', p3: '/year',
          f: '+ Companies House fee charged separately at cost',
          d1: 'Core Companies House incorporation and digital documents.',
          d2: 'Includes registered office, director ID guidance, and bank prep.',
          d3: 'Full UK setup including VAT/EORI and annual confirmation statement.',
          l1: '<li><strong>Companies House filing:</strong> Digital IN01 incorporation</li><li><strong>Digital incorporation pack:</strong> Certificate &amp; Articles</li><li><strong>Registered office address:</strong> 1st year London address</li><li><strong>Director ID guidance:</strong> ECCTA verification steps</li>',
          l2: '<li><strong>Everything in Essential, plus:</strong></li><li><strong>Bank application prep:</strong> Document pack (no guarantee)</li><li><strong>Priority verification review:</strong> Pre-submission ID check</li><li><strong>Official mail scanning:</strong> Digital HMRC &amp; registry alerts</li>',
          l3: '<li><strong>Everything in Plus, plus:</strong></li><li><strong>VAT &amp; EORI support:</strong> HMRC registration where eligible</li><li><strong>Confirmation statement:</strong> Annual Companies House filing</li><li><strong>Dedicated account liaison:</strong> Direct WhatsApp &amp; email desk</li>'
        };

    const set = (id, val, html = false) => {
      const el = document.getElementById(id);
      if (el) html ? (el.innerHTML = val) : (el.textContent = val);
    };

    set('previewTierStarter', map.t1);
    set('previewTierStandard', map.t2);
    set('previewTierComplete', map.t3);
    set('previewTargetStarter', map.d1);
    set('previewTargetStandard', map.d2);
    set('previewTargetComplete', map.d3);
    set('previewCurrStarter', map.c);
    set('previewCurrStandard', map.c);
    set('previewCurrComplete', map.c);
    set('previewValStarter', map.v1);
    set('previewValStandard', map.v2);
    set('previewValComplete', map.v3);
    set('previewPeriodStarter', map.p1);
    set('previewPeriodStandard', map.p2);
    set('previewPeriodComplete', map.p3);
    set('previewFeeStarter', map.f);
    set('previewFeeStandard', map.f);
    set('previewFeeComplete', map.f);
    set('previewFeatStarter', map.l1, true);
    set('previewFeatStandard', map.l2, true);
    set('previewFeatComplete', map.l3, true);

    const c1 = document.querySelector('#cardPreviewStarter a.btn');
    const c2 = document.querySelector('#cardPreviewStandard a.btn');
    const c3 = document.querySelector('#cardPreviewComplete a.btn');
    if (c1) {
      c1.textContent = isUS ? 'Choose Essential' : 'Choose Essential';
      c1.href = isUS ? 'contact.html?plan=us-starter' : 'contact.html?plan=uk-essential';
    }
    if (c2) {
      c2.textContent = 'Choose Plus';
      c2.href = isUS ? 'contact.html?plan=us-plus' : 'contact.html?plan=uk-plus';
    }
    if (c3) {
      c3.textContent = 'Choose Complete';
      c3.href = isUS ? 'contact.html?plan=us-complete' : 'contact.html?plan=uk-complete';
    }
  }

  function updateFullPricingCards(isUS) {
    const valStarter = document.getElementById('tierValStarter');
    const currStarter = document.getElementById('tierCurrStarter');
    const feeStarter = document.getElementById('tierFeeStarter');
    const featStarter = document.getElementById('tierFeatStarter');
    const nameStarter = document.getElementById('tierNameStarter');

    const valStandard = document.getElementById('tierValStandard');
    const currStandard = document.getElementById('tierCurrStandard');
    const feeStandard = document.getElementById('tierFeeStandard');
    const featStandard = document.getElementById('tierFeatStandard');

    const valComplete = document.getElementById('tierValComplete');
    const currComplete = document.getElementById('tierCurrComplete');
    const feeComplete = document.getElementById('tierFeeComplete');
    const featComplete = document.getElementById('tierFeatComplete');

    if (!valStarter || !valStandard || !valComplete) return;
    const p1 = document.querySelector('#pricingCardStarter a.btn');
    const p2 = document.querySelector('#pricingCardStandard a.btn');
    const p3 = document.querySelector('#pricingCardComplete a.btn');
    if (p1) {
      p1.textContent = isUS ? 'Choose Essential' : 'Choose Essential';
      p1.href = isUS ? 'contact.html?plan=us-starter' : 'contact.html?plan=uk-essential';
    }
    if (p2) {
      p2.textContent = 'Choose Plus (Most Popular)';
      p2.href = isUS ? 'contact.html?plan=us-plus' : 'contact.html?plan=uk-plus';
    }
    if (p3) {
      p3.textContent = 'Choose Complete';
      p3.href = isUS ? 'contact.html?plan=us-complete' : 'contact.html?plan=uk-complete';
    }

    if (isUS) {
      if (nameStarter) nameStarter.textContent = 'Starter';
      if (currStarter) currStarter.textContent = '$';
      valStarter.textContent = '199';
      if (feeStarter) feeStarter.textContent = '+ applicable state filing fee billed at cost';

      if (currStandard) currStandard.textContent = '$';
      valStandard.textContent = '499';
      if (feeStandard) feeStandard.textContent = '+ state filing fees billed at cost';

      if (currComplete) currComplete.textContent = '$';
      valComplete.textContent = '999';
      if (feeComplete) feeComplete.textContent = '+ state filing fees billed at cost';

      if (featStarter) {
        featStarter.innerHTML = `
          <li><strong>LLC filing assistance:</strong> Complete Articles submission</li>
          <li><strong>State registration coordination:</strong> Name availability &amp; clearance</li>
          <li><strong>Operating Agreement template:</strong> Custom governing document</li>
          <li><strong>Client portal access:</strong> 24/7 digital document vault</li>
          <li><strong>Compliance guidance:</strong> Initial statutory calendar and alerts</li>
          <li class="feat-excluded">Registered agent service</li>
          <li class="feat-excluded">Commercial business address</li>
          <li class="feat-excluded">EIN assistance</li>
          <li class="feat-excluded">Banking application support</li>
        `;
      }
      if (featStandard) {
        featStandard.innerHTML = `
          <li><strong>Everything in Starter, plus:</strong></li>
          <li><strong>Registered Agent Service:</strong> Full 1st year statutory representation included</li>
          <li><strong>Commercial Business Address:</strong> Mail scanning and PDF notices</li>
          <li><strong>EIN Assistance:</strong> Direct IRS application handling for non-residents</li>
          <li><strong>Annual Report Management:</strong> State compliance tracking and filing support</li>
          <li class="feat-excluded">Banking application support</li>
          <li class="feat-excluded">Merchant account support</li>
        `;
      }
      if (featComplete) {
        featComplete.innerHTML = `
          <li><strong>Everything in Plus, plus:</strong></li>
          <li><strong>Bank Application Support:</strong> Complete document pack preparation (no guarantee)</li>
          <li><strong>Merchant Account Guidance:</strong> Payment processor application preparation</li>
          <li><strong>Priority Direct Liaison:</strong> Dedicated account manager via phone &amp; WhatsApp</li>
          <li><strong>Corporate Amendments:</strong> Officer and address updates included during year</li>
        `;
      }
    } else {
      if (nameStarter) nameStarter.textContent = 'Essential';
      if (currStarter) currStarter.textContent = '£';
      valStarter.textContent = '149';
      if (feeStarter) feeStarter.textContent = '+ statutory Companies House fee billed at cost';

      if (currStandard) currStandard.textContent = '£';
      valStandard.textContent = '349';
      if (feeStandard) feeStandard.textContent = '+ Companies House fee billed at cost';

      if (currComplete) currComplete.textContent = '£';
      valComplete.textContent = '699';
      if (feeComplete) feeComplete.textContent = '+ Companies House fee billed at cost';

      if (featStarter) {
        featStarter.innerHTML = `
          <li><strong>Companies House incorporation:</strong> Complete IN01 digital registration</li>
          <li><strong>Digital incorporation pack:</strong> Certificate, Memorandum &amp; Articles</li>
          <li><strong>UK Registered Office:</strong> Official London address (1st year included)</li>
          <li><strong>Director identity verification:</strong> Step-by-step ECCTA compliance</li>
          <li><strong>Client portal access:</strong> 24/7 digital certificate storage</li>
          <li class="feat-excluded">Banking application preparation</li>
          <li class="feat-excluded">VAT and EORI registration</li>
          <li class="feat-excluded">Confirmation statement filing</li>
        `;
      }
      if (featStandard) {
        featStandard.innerHTML = `
          <li><strong>Everything in Essential, plus:</strong></li>
          <li><strong>Banking Application Preparation:</strong> Document pack (no guarantee)</li>
          <li><strong>Director Identity Guidance:</strong> Priority assistance with UK verification</li>
          <li><strong>Registered Office Renewal Protection:</strong> Ongoing official mail scanning</li>
          <li><strong>Confirmation Statement Reminder:</strong> Annual Companies House tracker</li>
          <li class="feat-excluded">VAT and EORI registration</li>
          <li class="feat-excluded">Confirmation statement filing</li>
        `;
      }
      if (featComplete) {
        featComplete.innerHTML = `
          <li><strong>Everything in Plus, plus:</strong></li>
          <li><strong>VAT and EORI Registration:</strong> Full HMRC preparation where eligible</li>
          <li><strong>Confirmation Statement Filing:</strong> Annual Companies House submission included</li>
          <li><strong>Dedicated Account Manager:</strong> Direct phone and WhatsApp support desk</li>
          <li><strong>Officer Amendments:</strong> Director/PSC appointment updates during the year</li>
        `;
      }
    }
  }
}

/* ==========================================================================
   7. Interactive 2-Question Plan Matcher
   ========================================================================== */
function initPlanMatcher() {
  const q1Row = document.getElementById('matcherQ1');
  const q2Row = document.getElementById('matcherQ2');
  const planName = document.getElementById('matcherPlanName');
  const planDesc = document.getElementById('matcherPlanDesc');
  const planCta = document.getElementById('matcherPlanCta');
  const resultBox = document.getElementById('matcherResultBox');

  if (!q1Row || !q2Row || !planName || !planDesc || !planCta) return;

  let state = { q1: 'us', q2: 'standard' };

  const recommendations = {
    us: {
      basic: {
        name: 'USA Starter Package ($199 one-time + state fee)',
        desc: 'Best for lean founders who only need LLC state filing coordination, Operating Agreement template, and portal access.',
        href: 'contact.html?plan=starter'
      },
      standard: {
        name: 'USA Plus Package ($499/year + state fee)',
        desc: 'Most Popular: Includes LLC filing, 1st year Registered Agent, commercial address, and IRS EIN preparation.',
        href: 'contact.html?plan=plus'
      },
      full: {
        name: 'USA Complete Package ($999/year + state fee)',
        desc: 'Includes everything in Plus plus bank & merchant application document preparation (no approval guarantee) and priority support.',
        href: 'contact.html?plan=complete'
      }
    },
    uk: {
      basic: {
        name: 'UK Essential Package (£149 one-time + Companies House fee)',
        desc: 'Best for founders needing Companies House incorporation, digital documents, 1st year registered office, and director ID guidance.',
        href: 'contact.html?plan=essential'
      },
      standard: {
        name: 'UK Plus Package (£349/year + Companies House fee)',
        desc: 'Most Popular: Includes Essential items plus banking application preparation (no approval guarantee) and priority ID check.',
        href: 'contact.html?plan=plus'
      },
      full: {
        name: 'UK Complete Package (£699/year + Companies House fee)',
        desc: 'Includes VAT and EORI registration support, annual confirmation statement filing, and dedicated account liaison.',
        href: 'contact.html?plan=complete'
      }
    }
  };

  const renderResult = () => {
    const rec = recommendations[state.q1][state.q2];
    if (resultBox) resultBox.classList.add('updating');
    setTimeout(() => {
      planName.textContent = rec.name;
      planDesc.textContent = rec.desc;
      planCta.setAttribute('href', rec.href);
      if (resultBox) resultBox.classList.remove('updating');
    }, 120);
  };

  q1Row.querySelectorAll('[data-q1]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.q1 = btn.getAttribute('data-q1');
      q1Row.querySelectorAll('[data-q1]').forEach((b) => b.classList.toggle('active', b === btn));
      renderResult();
    });
  });

  q2Row.querySelectorAll('[data-q2]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.q2 = btn.getAttribute('data-q2');
      q2Row.querySelectorAll('[data-q2]').forEach((b) => b.classList.toggle('active', b === btn));
      renderResult();
    });
  });
}

/* ==========================================================================
   8. Comparison Table Filters (Index & us-llc-vs-uk-ltd.html)
   ========================================================================== */
function initComparisonFilters() {
  const btnAll = document.getElementById('btnFilterAll');
  const btnGov = document.getElementById('btnFilterGov');
  const btnTax = document.getElementById('btnFilterTax');
  const table = document.getElementById('comparisonTable');

  if (!table || !btnAll || !btnGov || !btnTax) return;

  const buttons = [btnAll, btnGov, btnTax];
  const rows = table.querySelectorAll('.comp-row');

  const filterRows = (category, activeBtn) => {
    buttons.forEach((b) => b.classList.remove('active'));
    activeBtn.classList.add('active');

    rows.forEach((row) => {
      if (category === 'all') {
        row.style.display = '';
        row.style.backgroundColor = '';
      } else if (category === 'gov') {
        const match = row.classList.contains('row-gov');
        row.style.display = match ? '' : 'none';
        row.style.backgroundColor = match ? '#FEF7E6' : '';
      } else if (category === 'tax') {
        const match = row.classList.contains('row-tax');
        row.style.display = match ? '' : 'none';
        row.style.backgroundColor = match ? '#EBF5FA' : '';
      }
    });
  };

  btnAll.addEventListener('click', () => filterRows('all', btnAll));
  btnGov.addEventListener('click', () => filterRows('gov', btnGov));
  btnTax.addEventListener('click', () => filterRows('tax', btnTax));
}

/* ==========================================================================
   9. Resource Category Filters (resources.html)
   ========================================================================== */
function initResourceFilters() {
  const filterButtons = document.querySelectorAll('[data-res-filter]');
  const cards = document.querySelectorAll('.res-card');
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-res-filter');

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.style.background = '#FFFFFF';
        b.style.color = '#0F2936';
      });
      btn.classList.add('active');
      btn.style.background = 'var(--color-primary-dark)';
      btn.style.color = '#FFFFFF';

      cards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        card.style.display = (targetCategory === 'all' || categories.includes(targetCategory)) ? 'flex' : 'none';
      });
    });
  });
}

/* ==========================================================================
   10. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

      faqItems.forEach((other) => {
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn && otherAns) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAns.style.maxHeight = null;
          other.classList.remove('active');
        }
      });

      if (!isExpanded) {
        questionBtn.setAttribute('aria-expanded', 'true');
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
      }
    });
  });
}

/* ==========================================================================
   11. Consultation Quote Form Handler
   ========================================================================== */
function initConsultationForm() {
  const form = document.getElementById('consultationQuoteForm');
  const modal = document.getElementById('contactSuccessModal');
  const modalClose = document.getElementById('btnContactModalClose');

  if (!form || !modal) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const requiredInputs = form.querySelectorAll('[required]');
    let isValid = true;

    requiredInputs.forEach((input) => {
      if (input.type === 'checkbox') {
        if (!input.checked) isValid = false;
      } else if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#DC2626';
      } else {
        input.style.borderColor = '#D7E7F0';
      }
    });

    if (!isValid) {
      return;
    }

    modal.style.display = 'flex';
    form.reset();
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
}

/* ==========================================================================
   12. Smooth Scroll with Sticky Header Clearance
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 96;
        const offsetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   13. Safe Scroll-Triggered Section & Card Reveals
   ========================================================================== */
function initScrollReveals() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const targets = document.querySelectorAll(
    '.market-card, .service-clean-card, .package-card, .guide-card-clean, .support-mini-card, .provider-logo-tile, .console-preview-card, .feature-split-card, .plan-matcher-card'
  );
  if (!targets.length || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-reveal-ready');
  targets.forEach((el) => el.classList.add('reveal-on-scroll'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  // Safety fallback: never leave elements stuck hidden if observer misses fast scroll
  setTimeout(() => {
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        el.classList.add('is-visible');
      }
    });
  }, 900);
}

/* ==========================================================================
   14. Contact ?plan= / ?service= Prefill & Footer WhatsApp Dock
   ========================================================================== */
function initContactPrefillAndDock() {
  // 1. Prefill /contact dropdown & message from URLSearchParams
  const params = new URLSearchParams(window.location.search);
  const plan = (params.get('plan') || '').toLowerCase();
  const service = (params.get('service') || '').toLowerCase();
  const subject = (params.get('subject') || '').toLowerCase();

  const selectEl = document.getElementById('serviceInterest') || document.querySelector('select[name="serviceInterest"]');
  const msgEl = document.getElementById('message') || document.querySelector('textarea[name="message"]');

  if (selectEl) {
    if (plan.startsWith('uk')) {
      selectEl.value = 'UK formation';
    } else if (plan.startsWith('us') || ['starter', 'plus', 'complete'].includes(plan)) {
      selectEl.value = 'USA formation';
    } else if (plan === 'essential') {
      selectEl.value = 'UK formation';
    } else if (service === 'formation') {
      selectEl.value = 'USA formation';
    } else if (service === 'ein-itin') {
      selectEl.value = 'EIN or ITIN';
    } else if (service === 'compliance') {
      selectEl.value = 'Tax and compliance';
    } else if (service === 'banking') {
      selectEl.value = 'Banking support';
    } else if (service === 'trademark') {
      selectEl.value = 'Trademark registration';
    } else if (subject === 'dual-entity') {
      selectEl.value = 'Dual US and UK bundle';
    } else if (service) {
      selectEl.value = 'Other';
    }
  }

  if (msgEl && !msgEl.value.trim()) {
    if (plan) {
      msgEl.value = `Interested in package: ${plan.toUpperCase()}. Please send an itemized quote.`;
    } else if (service) {
      msgEl.value = `Interested in service: ${service}. Please send an itemized quote.`;
    } else if (subject === 'dual-entity') {
      msgEl.value = 'Interested in Dual US LLC + UK LTD registration. Please send an itemized quote.';
    }
  }

  // 2. Dock/hide floating WhatsApp button when #footer is in view so it never overlaps footer text
  const waBtn = document.querySelector('.floating-whatsapp-btn');
  const footer = document.getElementById('footer');
  if (waBtn && footer && 'IntersectionObserver' in window) {
    const footerObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          waBtn.classList.toggle('hidden-near-footer', entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    footerObs.observe(footer);
  }
}

/* ==========================================================================
   15. Master UX Controls (Compare Matrix, Load More FAQs, Newsletter, Cookie)
   ========================================================================== */
function initMasterUxControls() {
  // 1. Expandable Compare All Features Matrix
  const compareBtn = document.getElementById('btnCompareAllFeatures');
  const comparePanel = document.getElementById('compareMatrixCollapse');
  if (compareBtn && comparePanel) {
    compareBtn.addEventListener('click', () => {
      const open = comparePanel.classList.toggle('open');
      comparePanel.hidden = !open;
      compareBtn.setAttribute('aria-expanded', String(open));
      compareBtn.innerHTML = open ? 'Hide Full Comparison &uarr;' : 'Compare All Features &darr;';
    });
  }

  // 2. Load More FAQs toggle
  const loadFaqBtn = document.getElementById('btnLoadMoreFaqs');
  const faqAccordion = document.getElementById('homeFaqAccordion');
  if (loadFaqBtn && faqAccordion) {
    loadFaqBtn.addEventListener('click', () => {
      const showingAll = faqAccordion.classList.toggle('show-all-faqs');
      loadFaqBtn.setAttribute('aria-expanded', String(showingAll));
      loadFaqBtn.innerHTML = showingAll ? 'Show Fewer FAQs &uarr;' : 'Load More FAQs &rarr;';
    });
  }

  // 3. Monthly Compliance Newsletter form
  const nlForm = document.getElementById('newsletterForm');
  const nlEmail = document.getElementById('newsletterEmail');
  const nlFeedback = document.getElementById('newsletterFeedback');
  if (nlForm && nlEmail && nlFeedback) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = nlEmail.value.trim();
      if (!val || !val.includes('@')) {
        nlEmail.style.borderColor = '#DC2626';
        nlFeedback.style.color = '#DC2626';
        nlFeedback.textContent = 'Please enter a valid email address.';
        nlFeedback.style.display = 'block';
        return;
      }
      nlEmail.style.borderColor = '#D7E7F0';
      nlFeedback.style.color = '#1F7091';
      nlFeedback.textContent = 'Subscribed. We will send one monthly US & UK compliance calendar reminder.';
      nlFeedback.style.display = 'block';
      nlForm.reset();
    });
  }

  // 4. Essential Cookie Pill (localStorage)
  const cookiePill = document.getElementById('cookiePillNotice');
  const cookieOk = document.getElementById('cookieOkBtn');
  if (cookiePill && cookieOk) {
    try {
      if (localStorage.getItem('Ashtrics_cookie_ok') === '1') {
        cookiePill.classList.add('hidden');
      }
    } catch (_) {}
    cookieOk.addEventListener('click', () => {
      cookiePill.classList.add('hidden');
      try {
        localStorage.setItem('Ashtrics_cookie_ok', '1');
      } catch (_) {}
    });
  }

  // 5. Close mega-menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]').forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 6. Hydrate Hero, Core Services, and Banking Text Cards from Ashtrics_CONFIG
  const cfg = window.Ashtrics_CONFIG;
  if (cfg) {
    const heroTitle = document.getElementById('heroTitle');
    const heroDesc = document.getElementById('heroDescription');
    if (cfg.hero && heroTitle && cfg.hero.headline) {
      heroTitle.innerHTML = cfg.hero.headline;
    }
    if (cfg.hero && heroDesc && cfg.hero.description) {
      heroDesc.textContent = cfg.hero.description;
    }

    if (Array.isArray(cfg.coreServices)) {
      cfg.coreServices.forEach((item) => {
        const card = document.querySelector(`[data-core-service-id="${item.id}"]`);
        if (!card) return;
        const h3 = card.querySelector('h3');
        const p = card.querySelector('p');
        if (h3 && item.title) h3.textContent = item.title;
        if (p && item.description) p.textContent = item.description;
      });
    }

    if (Array.isArray(cfg.bankingProviders)) {
      document.querySelectorAll('.banking-text-grid[data-config-providers="true"]').forEach((grid) => {
        grid.innerHTML = '';
        cfg.bankingProviders.forEach((name) => {
          const card = document.createElement('div');
          card.className = 'banking-text-card';
          card.textContent = name;
          grid.appendChild(card);
        });
      });
    }

    if (cfg.bankingNotice) {
      document.querySelectorAll('[data-banking-notice="true"]').forEach((el) => {
        el.textContent = cfg.bankingNotice;
      });
    }
  }
}


/* ==========================================================================
   COSMIC 3D GLOBE, STARFIELD & JURISDICTION SWITCHER
   ========================================================================== */
(function initCosmicHeroGlobe() {
  const hero = document.getElementById('hero');
  const globeCanvas = document.getElementById('heroGlobeCanvas');
  const starsCanvas = document.getElementById('heroStarsCanvas');
  if (!hero || !globeCanvas) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Subtle Starfield
  if (starsCanvas) {
    const sCtx = starsCanvas.getContext('2d');
    const resizeStars = () => {
      starsCanvas.width = hero.clientWidth;
      starsCanvas.height = hero.clientHeight;
      if (!sCtx) return;
      sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
      const count = Math.min(110, Math.floor((starsCanvas.width * starsCanvas.height) / 9000));
      for (let i = 0; i < count; i++) {
        const x = Math.random() * starsCanvas.width;
        const y = Math.random() * starsCanvas.height * 0.85;
        const r = Math.random() * 1.4 + 0.3;
        const alpha = Math.random() * 0.55 + 0.15;
        sCtx.fillStyle = i % 7 === 0 ? `rgba(233, 163, 29, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        sCtx.beginPath();
        sCtx.arc(x, y, r, 0, Math.PI * 2);
        sCtx.fill();
      }
    };
    resizeStars();
    window.addEventListener('resize', resizeStars, { passive: true });
  }

  // 2. Globe State & Mouse/Drag/Jurisdiction Control
  // Phi targets (longitude in radians): US ~ 1.65, UK ~ -0.05, Both ~ 0.85
  const TARGETS = {
    both: { phi: 0.85, theta: 0.38 },
    us: { phi: 1.72, theta: 0.42 },
    uk: { phi: -0.04, theta: 0.52 }
  };

  let currentPhi = TARGETS.both.phi;
  let currentTheta = TARGETS.both.theta;
  let targetPhi = TARGETS.both.phi;
  let targetTheta = TARGETS.both.theta;
  let mouseOffsetX = 0;
  let mouseOffsetY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartPhi = 0;
  let dragStartTheta = 0;
  let autoSpin = !prefersReducedMotion;
  let activeJur = 'both';
  let resumeSpinTimer = null;
  let isHeroVisible = true;

  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isHeroVisible = entry.isIntersecting;
      });
    }, { rootMargin: '150px' });
    heroObserver.observe(hero);
  }

  const globeWrap = globeCanvas.closest('.hero-globe-canvas-wrap') || globeCanvas;
  const globeGlow = globeWrap.querySelector('.hero-globe-glow');
  let currentTiltX = 0;
  let currentTiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  hero.addEventListener('pointermove', (e) => {
    if (isDragging || e.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseOffsetX = nx * 1.25;
    mouseOffsetY = ny * 0.42;
    targetTiltY = nx * 6;
    targetTiltX = -ny * 4;
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    mouseOffsetX = 0;
    mouseOffsetY = 0;
    targetTiltX = 0;
    targetTiltY = 0;
  });

  globeWrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    autoSpin = false;
    if (resumeSpinTimer) clearTimeout(resumeSpinTimer);
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartPhi = targetPhi;
    dragStartTheta = targetTheta;
    globeWrap.classList.add('is-dragging');
    try {
      globeWrap.setPointerCapture(e.pointerId);
    } catch (_) { /* ignore if synthetic */ }
  });

  globeWrap.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    targetPhi = dragStartPhi + dx * 0.008;
    targetTheta = Math.max(0.12, Math.min(0.95, dragStartTheta + dy * 0.0045));
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    globeWrap.classList.remove('is-dragging');
    if (activeJur === 'both' && !prefersReducedMotion) {
      resumeSpinTimer = setTimeout(() => {
        autoSpin = true;
      }, 2200);
    }
  };
  globeWrap.addEventListener('pointerup', endDrag);
  globeWrap.addEventListener('pointercancel', endDrag);

  // Jurisdiction Switcher Buttons
  const switchBtns = document.querySelectorAll('.globe-switch-btn');
  const pinUS = document.getElementById('globePinUS');
  const pinUK = document.getElementById('globePinUK');

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const jur = btn.getAttribute('data-jurisdiction') || 'both';
      activeJur = jur;
      if (resumeSpinTimer) clearTimeout(resumeSpinTimer);
      switchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const t = TARGETS[jur] || TARGETS.both;
      targetPhi = t.phi;
      targetTheta = t.theta;
      autoSpin = jur === 'both' && !prefersReducedMotion;

      if (pinUS) pinUS.classList.toggle('is-visible', jur === 'both' || jur === 'us');
      if (pinUK) pinUK.classList.toggle('is-visible', jur === 'both' || jur === 'uk');
    });
  });

  // 3. Render with Cobe (WebGL) or fallback to 2D Canvas 3D Sphere
  function startFallbackCanvasGlobe() {
    const ctx = globeCanvas.getContext('2d');
    if (!ctx) return;
    const size = 780;
    globeCanvas.width = size;
    globeCanvas.height = size;
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.45;

    const draw = () => {
      if (isHeroVisible) {
        if (autoSpin && !isDragging) targetPhi += 0.0022;
        currentPhi += (targetPhi + mouseOffsetX - currentPhi) * 0.08;
        currentTheta += (targetTheta + mouseOffsetY - currentTheta) * 0.08;
        currentTiltX += (targetTiltX - currentTiltX) * 0.08;
        currentTiltY += (targetTiltY - currentTiltY) * 0.08;

        if (!prefersReducedMotion) {
          globeCanvas.style.transform = `perspective(1100px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;
          if (globeGlow) {
            globeGlow.style.transform = `translateX(calc(-50% + ${(currentTiltY * 2.5).toFixed(1)}px)) translateY(${(-currentTiltX * 1.5).toFixed(1)}px)`;
          }
        }

        ctx.clearRect(0, 0, size, size);
        const grad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.28, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#125386');
        grad.addColorStop(0.65, '#082542');
        grad.addColorStop(1, '#041222');

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.stroke();

        // Latitude & 3D Longitude wireframe
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
        ctx.clip();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1.25;
        const tilt = currentTheta * 0.45;
        for (let lat = -60; lat <= 60; lat += 30) {
          const y = cy + Math.sin((lat * Math.PI) / 180) * r;
          const rx = Math.cos((lat * Math.PI) / 180) * r;
          ctx.beginPath();
          ctx.ellipse(cx, y, rx, Math.max(4, rx * (0.18 + tilt * 0.25)), 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (let i = 0; i < 6; i++) {
          const angle = currentPhi + (i * Math.PI) / 6;
          const rx = Math.abs(Math.cos(angle)) * r;
          ctx.beginPath();
          ctx.ellipse(cx, cy, Math.max(2, rx), r, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Project US & UK hub markers
        const hubs = [
          { lat: 39.8283, lon: -98.5795, color: '#F5B731' },
          { lat: 51.5072, lon: -0.1276, color: '#38BDF8' }
        ];
        hubs.forEach((hub) => {
          const phi = (hub.lon * Math.PI) / 180 + currentPhi;
          const latRad = (hub.lat * Math.PI) / 180;
          const z = Math.cos(latRad) * Math.cos(phi);
          if (z > -0.1) {
            const px = cx + Math.cos(latRad) * Math.sin(phi) * r;
            const py = cy - Math.sin(latRad) * r + Math.cos(latRad) * Math.cos(phi) * r * tilt * 0.35;
            const alpha = Math.max(0.25, Math.min(1, z + 0.2));
            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fillStyle = hub.color === '#F5B731' ? `rgba(245, 183, 49, ${alpha * 0.3})` : `rgba(56, 189, 248, ${alpha * 0.3})`;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 5, 0, Math.PI * 2);
            ctx.fillStyle = hub.color;
            ctx.fill();
          }
        });
        ctx.restore();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  import('https://esm.sh/cobe@0.6.3')
    .then(({ default: createGlobe }) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const renderSize = 780;
      createGlobe(globeCanvas, {
        devicePixelRatio: dpr,
        width: renderSize * dpr,
        height: renderSize * dpr,
        phi: currentPhi,
        theta: currentTheta,
        dark: 1,
        diffuse: 1.85,
        mapSamples: 18000,
        mapBrightness: 9.5,
        baseColor: [0.06, 0.22, 0.40],
        markerColor: [1.0, 0.72, 0.15],
        glowColor: [0.14, 0.62, 0.92],
        markers: [
          { location: [39.8283, -98.5795], size: 0.09 }, // United States
          { location: [51.5072, -0.1276], size: 0.09 }   // United Kingdom
        ],
        onRender: (state) => {
          if (!isHeroVisible) return;
          if (autoSpin && !isDragging) {
            targetPhi += 0.0022;
          }
          currentPhi += (targetPhi + mouseOffsetX - currentPhi) * 0.08;
          currentTheta += (targetTheta + mouseOffsetY - currentTheta) * 0.08;
          currentTiltX += (targetTiltX - currentTiltX) * 0.08;
          currentTiltY += (targetTiltY - currentTiltY) * 0.08;
          if (!prefersReducedMotion) {
            globeCanvas.style.transform = `perspective(1100px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;
            if (globeGlow) {
              globeGlow.style.transform = `translateX(calc(-50% + ${(currentTiltY * 2.5).toFixed(1)}px)) translateY(${(-currentTiltX * 1.5).toFixed(1)}px)`;
            }
          }
          state.phi = currentPhi;
          state.theta = currentTheta;
        }
      });
    })
    .catch(() => {
      startFallbackCanvasGlobe();
    });
})();


/* ==========================================================================
   CONTACT PAGE ?plan=... AUTO-SELECT
   ========================================================================== */
(function initContactPlanPrefill() {
  const params = new URLSearchParams(window.location.search);
  const plan = (params.get('plan') || '').toLowerCase();
  if (!plan) return;

  const sel = document.querySelector('select[name="service"], #serviceInterest, #contactService');
  if (!sel) return;

  const options = Array.from(sel.options);
  const match = options.find((opt) => {
    const val = (opt.value || '').toLowerCase();
    const txt = (opt.text || '').toLowerCase();
    if (val === plan) return true;
    if (plan.includes('uk') && (val.includes('uk') || txt.includes('uk ltd') || txt.includes('uk formation'))) return true;
    if (plan.includes('us') && (val.includes('us') || txt.includes('us llc') || txt.includes('usa formation'))) return true;
    return false;
  });

  if (match) {
    sel.value = match.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
})();
