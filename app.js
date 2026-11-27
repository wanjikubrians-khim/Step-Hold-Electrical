/**
 * STEP HOLD ELECTRICAL — INTERACTION ENGINE
 * Phone / WhatsApp: 0716 823 699
 * Murang'a Town, Kenya
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initPortfolioFilters();
  initFaqAccordion();
  initQuoteCalculator();
  initCopyNumber();
  initCopyrightYear();
  initLightbox();
});

/* ---------------------------------------------------------
   1. Navbar Scroll Effect
   --------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ---------------------------------------------------------
   2. Mobile Hamburger Menu
   --------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = navLinks.classList.toggle('active');
    toggleBtn.classList.toggle('active', isActive);
    toggleBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
      navLinks.classList.remove('active');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------------------------------------------------------
   3. Portfolio Project Category Filtering
   --------------------------------------------------------- */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('#portfolioFilters .filter-btn');
  const projectCards = document.querySelectorAll('#portfolioGrid .portfolio-card');
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ---------------------------------------------------------
   4. FAQ Accordion
   --------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all others
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ---------------------------------------------------------
   5. Interactive WhatsApp Quote Generator
   --------------------------------------------------------- */
function initQuoteCalculator() {
  const form = document.getElementById('quoteForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const serviceType = document.getElementById('serviceType')?.value || 'House Wiring';
    const projectScale = document.getElementById('projectScale')?.value || 'Residential';
    const locationArea = document.getElementById('locationArea')?.value || "Murang'a";
    const urgency = document.getElementById('urgency')?.value || 'Standard';
    const customNotes = document.getElementById('customNotes')?.value.trim() || 'None provided';

    // Build the pre-composed WhatsApp message
    const messageLines = [
      `*ENQUIRY: STEP HOLD ELECTRICAL (MURANG'A)*`,
      `---------------------------------------`,
      `• *Service:* ${serviceType}`,
      `• *Property/Scope:* ${projectScale}`,
      `• *Location:* ${locationArea}`,
      `• *Timeline:* ${urgency}`,
      customNotes !== 'None provided' ? `• *Details/Notes:* ${customNotes}` : null,
      `---------------------------------------`,
      `Hello Step Hold, please provide an estimate and material/labour guidance for this project.`
    ].filter(Boolean);

    const encodedMessage = encodeURIComponent(messageLines.join('\n'));
    const whatsappUrl = `https://wa.me/254716823699?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

/* ---------------------------------------------------------
   6. Copy Phone Number Button
   --------------------------------------------------------- */
function initCopyNumber() {
  const copyBtn = document.getElementById('copyNumBtn');
  const copyText = document.getElementById('copyText');
  if (!copyBtn || !copyText) return;

  copyBtn.addEventListener('click', () => {
    const phoneNumber = copyBtn.getAttribute('data-phone') || '0716823699';
    navigator.clipboard.writeText(phoneNumber).then(() => {
      const originalText = copyText.textContent;
      copyText.textContent = 'Copied: ' + phoneNumber;
      copyBtn.style.backgroundColor = '#16A34A';

      setTimeout(() => {
        copyText.textContent = originalText;
        copyBtn.style.backgroundColor = '';
      }, 3000);
    }).catch(() => {
      // Fallback
      alert('Step Hold Electrical Contact: ' + phoneNumber);
    });
  });
}

/* ---------------------------------------------------------
   7. Dynamic Copyright Year
   --------------------------------------------------------- */
function initCopyrightYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------------------------------------------------------
   8. Image Inspection Lightbox Modal
   --------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('imageLightbox');
  const overlay = document.getElementById('lightboxOverlay');
  const closeBtn = document.getElementById('lightboxClose');
  const imgEl = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const descEl = document.getElementById('lightboxDesc');
  const tagEl = document.getElementById('lightboxTag');
  const specsEl = document.getElementById('lightboxSpecs');
  const waBtn = document.getElementById('lightboxWaBtn');

  if (!modal || !overlay || !closeBtn || !imgEl) return;

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Attach to Portfolio Cards
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  portfolioCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger if clicking an internal link
      if (e.target.closest('a')) return;

      const img = card.querySelector('.portfolio-img');
      const title = card.querySelector('.portfolio-title')?.textContent || 'Project Inspection';
      const desc = card.querySelector('.portfolio-desc')?.textContent || '';
      const tag = card.querySelector('.portfolio-category')?.textContent || 'Step Hold Electrical';
      const specs = card.querySelector('.portfolio-specs')?.innerHTML || '';

      if (img) {
        imgEl.src = img.src;
        imgEl.alt = img.alt;
        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = desc;
        if (tagEl) tagEl.textContent = tag;
        if (specsEl) specsEl.innerHTML = specs;

        if (waBtn) {
          const encodedText = encodeURIComponent(`Hello Step Hold Electrical, I am inspecting your project "${title}" in Murang'a and would like to ask about a similar installation.`);
          waBtn.href = `https://wa.me/254716823699?text=${encodedText}`;
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Attach to Field Photo Cards
  const fieldCards = document.querySelectorAll('.field-photo-card');
  fieldCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.field-photo');
      const title = card.querySelector('strong')?.textContent || 'Field Craftsmanship';
      const sub = card.querySelector('span')?.textContent || '';

      if (img) {
        imgEl.src = img.src;
        imgEl.alt = img.alt;
        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = sub + ' — Real on-site electrical installation completed to Kenyan standards by Step Hold Electrical in Murang\'a County.';
        if (tagEl) tagEl.textContent = 'Murang\'a Field Evidence';
        if (specsEl) specsEl.innerHTML = '<span><strong>Craftsmanship:</strong> Standard-compliant, clean clipping & zero mess.</span>';

        if (waBtn) {
          const encodedText = encodeURIComponent(`Hello Step Hold Electrical, I saw your craftsmanship photo "${title}" and would like to book a site visit.`);
          waBtn.href = `https://wa.me/254716823699?text=${encodedText}`;
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });
}

