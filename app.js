/* ==========================================================================
   ODISHA DIGITAL SOLUTION - INTERACTIVE APP LOGIC
   Matches Official Phone: 9938261543, Email: odishadigitalads@gmail.com
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  const state = {
    activePage: 'home',
    leads: JSON.parse(localStorage.getItem('ods_leads')) || [
      {
        id: 201,
        name: 'Suresh Mohanty',
        phone: '9938261543',
        email: 'suresh@evokespa.in',
        service: 'Standard Package (₹7,000/mo)',
        date: '2026-07-28',
        status: 'Converted'
      },
      {
        id: 202,
        name: 'Subham Rout',
        phone: '9938261543',
        email: 'rout@camerahouse.com',
        service: '2 Days Demo Offer (₹1,500)',
        date: '2026-07-30',
        status: 'Contacted'
      },
      {
        id: 203,
        name: 'Dr. Anita Das',
        phone: '9938261543',
        email: 'odishadigitalads@gmail.com',
        service: 'Premium Package (₹10,000/mo)',
        date: '2026-08-01',
        status: 'New'
      }
    ]
  };

  // 1. Navigation & Page View Controller
  const navLinks = document.querySelectorAll('.nav-link, .footer-link[data-page]');
  const pageViews = document.querySelectorAll('.page-view');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const header = document.querySelector('.header');

  function navigateTo(pageId) {
    if (!pageId) return;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    document.querySelectorAll('.nav-link').forEach(link => {
      if (link.dataset.page === pageId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    pageViews.forEach(view => {
      if (view.id === pageId + '-page' || (pageId === 'home' && view.id === 'home-page')) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    state.activePage = pageId;

    if (navMenu) navMenu.classList.remove('active');
  }

  document.querySelectorAll('[data-page]').forEach(element => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = element.dataset.page;
      navigateTo(targetPage);
    });
  });

  // Sticky Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // 2. Interactive Calculator Logic
  const calcIndustry = document.getElementById('calcIndustry');
  const calcBudget = document.getElementById('calcBudget');
  const budgetValueDisplay = document.getElementById('budgetValueDisplay');
  const calcReach = document.getElementById('calcReach');
  const calcLeads = document.getElementById('calcLeads');
  const calcConversions = document.getElementById('calcConversions');
  const calcRevenue = document.getElementById('calcRevenue');

  const pkgMap = {
    demo: { budget: 1500, reach: '12,000+', creatives: 'Live Ad Setup', ads: '2 Days Live Demo', tag: 'Special Demo' },
    basic: { budget: 5000, reach: '30,000+', creatives: '8 Posts & 3 Reels', ads: '1 Reach Ad', tag: 'Basic Plan' },
    standard: { budget: 7000, reach: '55,000+', creatives: '10 Posts & 8 Reels', ads: '2 Reach Ads', tag: 'Best Value' },
    premium: { budget: 10000, reach: '90,000+', creatives: '14 Posts & 10 Reels', ads: '3 Reach & 2 Lead Ads', tag: 'Growth Plan' }
  };

  function updateCalculator() {
    if (!calcBudget) return;

    const key = calcIndustry ? calcIndustry.value : 'standard';
    const pkg = pkgMap[key] || pkgMap.standard;

    const budget = parseInt(calcBudget.value, 10);
    budgetValueDisplay.textContent = '₹' + budget.toLocaleString('en-IN');

    calcReach.textContent = pkg.reach;
    calcLeads.textContent = pkg.creatives;
    calcConversions.textContent = pkg.ads;
    calcRevenue.textContent = pkg.tag;
  }

  if (calcBudget) calcBudget.addEventListener('input', updateCalculator);
  if (calcIndustry) {
    calcIndustry.addEventListener('change', (e) => {
      const pkg = pkgMap[e.target.value];
      if (pkg && calcBudget) {
        calcBudget.value = pkg.budget;
      }
      updateCalculator();
    });
  }
  updateCalculator();

  // 3. FAQ Accordion Logic
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const parent = q.parentElement;
      parent.classList.toggle('active');
    });
  });

  // 4. WhatsApp Floating Chat Popup Logic
  const waBtn = document.getElementById('waBtn');
  const waChatPopup = document.getElementById('waChatPopup');
  const waCloseBtn = document.getElementById('waCloseBtn');
  const waOptionBtns = document.querySelectorAll('.wa-option-btn');

  if (waBtn && waChatPopup) {
    waBtn.addEventListener('click', () => {
      waChatPopup.classList.toggle('active');
    });

    if (waCloseBtn) {
      waCloseBtn.addEventListener('click', () => {
        waChatPopup.classList.remove('active');
      });
    }

    waOptionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const text = encodeURIComponent(btn.dataset.msg || 'Hi Odisha Digital Solution, I want to learn more about your packages.');
        window.open(`https://wa.me/919938261543?text=${text}`, '_blank');
        waChatPopup.classList.remove('active');
      });
    });
  }

  // 5. Contact Form Lead Submission Logic
  const contactForms = document.querySelectorAll('.contact-form');

  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="name"]')?.value || 'Client';
      const phone = form.querySelector('[name="phone"]')?.value || '9938261543';
      const service = form.querySelector('[name="service"]')?.value || 'Social Media Marketing';

      saveLead({
        name,
        phone,
        email: 'odishadigitalads@gmail.com',
        service,
        date: new Date().toISOString().split('T')[0],
        status: 'New'
      });

      showToast(`Thank you ${name}! Your inquiry for ${service} has been sent. We'll contact you on ${phone} within 2 hours.`);
      form.reset();
    });
  });

  function saveLead(leadData) {
    leadData.id = Date.now();
    state.leads.unshift(leadData);
    localStorage.setItem('ods_leads', JSON.stringify(state.leads));
    renderAdminLeads();
  }

  function showToast(msg) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color: var(--gold-light); font-size: 1.2rem;"></i> <span>${msg}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // 6. Admin Portal
  const adminPortal = document.getElementById('adminPortal');
  const openAdminBtn = document.getElementById('openAdminBtn');
  const closeAdminBtn = document.getElementById('closeAdminBtn');

  if (openAdminBtn && adminPortal) {
    openAdminBtn.addEventListener('click', () => {
      adminPortal.classList.add('active');
      renderAdminLeads();
    });
  }

  if (closeAdminBtn && adminPortal) {
    closeAdminBtn.addEventListener('click', () => {
      adminPortal.classList.remove('active');
    });
  }

  function renderAdminLeads() {
    const leadsTableBody = document.getElementById('adminLeadsBody');
    const totalLeadsCount = document.getElementById('totalLeadsCount');

    if (totalLeadsCount) totalLeadsCount.textContent = state.leads.length;
    if (!leadsTableBody) return;

    leadsTableBody.innerHTML = state.leads.map(lead => `
      <tr>
        <td>#${lead.id.toString().slice(-4)}</td>
        <td><strong>${lead.name}</strong></td>
        <td>${lead.phone}</td>
        <td><span style="color:var(--gold-light); font-weight:700;">${lead.service}</span></td>
        <td><span class="pkg-badge basic" style="padding:2px 8px;">${lead.status}</span></td>
        <td>
          <button class="btn btn-primary" style="padding: 4px 8px; font-size:0.75rem;" onclick="window.open('https://wa.me/91${lead.phone.replace(/[^0-9]/g,'')}','_blank')">
            <i class="fab fa-whatsapp"></i> Chat 9938261543
          </button>
        </td>
      </tr>
    `).join('');
  }

  renderAdminLeads();
});
