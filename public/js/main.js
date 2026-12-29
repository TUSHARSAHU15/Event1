(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header + Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const updateHeaderState = () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  const closeMobileMenu = () => {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.classList.remove('open');
    mobileDrawer.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.classList.toggle('open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a, .mobile-cta').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal & Animated Stats Counters
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  const statNums = document.querySelectorAll('.stat-number');
  if (statNums.length) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    statNums.forEach((el) => statsObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Portfolio Filter Tabs + Lightbox
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  let activePortfolioFilter = 'all';

  const syncPortfolioCards = (activeTab) => {
    portfolioCards.forEach((card) => {
      const belongsToTab = card.dataset.tabGroup === activeTab;
      const matchesSubFilter =
        activeTab === 'wedding' || activePortfolioFilter === 'all' || card.dataset.category === activePortfolioFilter;
      const show = belongsToTab && matchesSubFilter;
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('visible');
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activePortfolioFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      syncPortfolioCards(currentTab);
    });
  });

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLocation = document.getElementById('lightboxLocation');
  const closeLightboxBtn = document.getElementById('closeLightbox');

  const openLightbox = (card) => {
    if (!lightboxModal) return;
    lightboxImg.src = card.dataset.image;
    lightboxImg.alt = card.dataset.title;
    lightboxBadge.textContent = card.dataset.badge;
    lightboxTitle.textContent = card.dataset.title;
    lightboxLocation.textContent = card.dataset.location;
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  portfolioCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     4. Testimonials Carousel (Filtered by Active Tab)
     ------------------------------------------------------------------------ */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const sliderBox = document.getElementById('testimonialSlider');
  const allSlides = [...document.querySelectorAll('.testimonial-slide')];

  let currentSlide = 0;
  let visibleSlideCount = 0;
  let sliderTimer = null;

  const stopAutoSlide = () => {
    if (sliderTimer) clearInterval(sliderTimer);
  };

  const goToSlide = (idx) => {
    if (!track || !visibleSlideCount) return;
    currentSlide = (idx + visibleSlideCount) % visibleSlideCount;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    if (visibleSlideCount > 1) {
      sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
    }
  };

  const syncTestimonials = (activeTab) => {
    let count = 0;
    allSlides.forEach((slide) => {
      const match = slide.dataset.tabGroup === activeTab;
      slide.hidden = !match;
      slide.style.display = match ? '' : 'none';
      if (match) count += 1;
    });
    visibleSlideCount = count;
    currentSlide = 0;

    if (prevBtn) prevBtn.style.visibility = count > 1 ? 'visible' : 'hidden';
    if (nextBtn) nextBtn.style.visibility = count > 1 ? 'visible' : 'hidden';

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      if (count > 1) {
        for (let i = 0; i < count; i += 1) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `slider-dot${i === 0 ? ' active' : ''}`;
          btn.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
          btn.addEventListener('click', () => goToSlide(i));
          dotsWrap.appendChild(btn);
        }
      }
    }

    goToSlide(0);
    startAutoSlide();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  if (sliderBox) {
    sliderBox.addEventListener('mouseenter', stopAutoSlide);
    sliderBox.addEventListener('mouseleave', startAutoSlide);
  }

  /* ------------------------------------------------------------------------
     5. Top-Right 2-Tab Content Divider (Corporate | Wedding)
     ------------------------------------------------------------------------ */
  let currentTab = document.body.dataset.activeTab === 'wedding' ? 'wedding' : 'corporate';
  const scopedElements = document.querySelectorAll('[data-tab-scope]');
  const tabSwitchers = document.querySelectorAll('[data-switch-tab]');
  const heroSecondaryCta = document.getElementById('heroSecondaryCta');
  const quickEventType = document.getElementById('quickEventType');

  const applyContentTab = (targetTab, { scrollToSection = false, updateUrl = false } = {}) => {
    const normalized = targetTab === 'wedding' ? 'wedding' : 'corporate';
    currentTab = normalized;
    document.body.dataset.activeTab = normalized;

    scopedElements.forEach((el) => {
      const match = el.dataset.tabScope === normalized;
      el.hidden = !match;
      if (match) {
        el.querySelectorAll('.reveal').forEach((r) => r.classList.add('visible'));
      }
    });

    tabSwitchers.forEach((el) => {
      if (el.classList.contains('header-mode-tab')) {
        const match = el.dataset.switchTab === normalized;
        el.classList.toggle('active', match);
        el.setAttribute('aria-selected', String(match));
      }
    });

    if (heroSecondaryCta) {
      heroSecondaryCta.setAttribute('href', normalized === 'wedding' ? '#celebrations' : '#solutions');
    }

    if (quickEventType) {
      quickEventType.value =
        normalized === 'wedding' ? 'Wedding & Luxury Celebration' : 'Product Launch Events';
    }

    activePortfolioFilter = 'all';
    filterBtns.forEach((b, i) => b.classList.toggle('active', i === 0));
    syncPortfolioCards(normalized);
    syncTestimonials(normalized);

    if (updateUrl && window.history && window.history.replaceState) {
      const nextUrl = normalized === 'wedding' ? '/?tab=wedding' : '/';
      window.history.replaceState({ tab: normalized }, '', nextUrl);
    }

    if (scrollToSection && window.scrollY > 120) {
      const destId = normalized === 'wedding' ? 'celebrations' : 'solutions';
      const destEl = document.getElementById(destId);
      if (destEl) {
        destEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  tabSwitchers.forEach((el) => {
    el.addEventListener('click', (e) => {
      const targetTab = el.dataset.switchTab;
      if (el.classList.contains('header-mode-tab')) {
        e.preventDefault();
        applyContentTab(targetTab, { scrollToSection: true, updateUrl: true });
      } else {
        // Footer / anchor link: switch tab without overriding the anchor jump
        applyContentTab(targetTab, { scrollToSection: false, updateUrl: true });
      }
    });
  });

  // Apply initial tab on load (no auto-scroll)
  applyContentTab(currentTab, { scrollToSection: false, updateUrl: false });

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const qBtn = item.querySelector('.faq-question');
    if (!qBtn) return;
    qBtn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const ob = other.querySelector('.faq-question');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        qBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Enquiry Modal & Node Backend Form Submission
     ------------------------------------------------------------------------ */
  const enquiryModal = document.getElementById('enquiryModal');
  const closeModalBtn = document.getElementById('closeEnquiryModal');
  const modalServiceSelect = document.getElementById('modalService');
  const toastEl = document.getElementById('toast');

  let toastTimeout = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 4500);
  };

  const openEnquiryModal = (serviceName) => {
    if (!enquiryModal) return;
    const defaultService =
      currentTab === 'wedding' ? 'Wedding & Luxury Celebration' : 'Corporate Event';
    const resolved = serviceName && serviceName !== 'Corporate Event' ? serviceName : defaultService;

    if (modalServiceSelect) {
      const opts = [...modalServiceSelect.options];
      const match = opts.find((o) => o.value.toLowerCase() === resolved.toLowerCase());
      if (match) modalServiceSelect.value = match.value;
    }
    enquiryModal.classList.add('open');
    enquiryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeEnquiryModal = () => {
    if (!enquiryModal) return;
    enquiryModal.classList.remove('open');
    enquiryModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-enquiry-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openEnquiryModal(btn.dataset.service || 'Corporate Event');
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeEnquiryModal);
  if (enquiryModal) {
    enquiryModal.addEventListener('click', (e) => {
      if (e.target === enquiryModal) closeEnquiryModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeEnquiryModal();
      closeLightbox();
      closeMobileMenu();
    }
  });

  document.querySelectorAll('.enquiry-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const feedbackEl = form.querySelector('.form-feedback');
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      if (feedbackEl) {
        feedbackEl.textContent = '';
        feedbackEl.className = 'form-feedback' + (feedbackEl.classList.contains('center') ? ' center' : '');
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Unable to submit enquiry. Please try again.');
        }

        form.reset();
        if (feedbackEl) {
          feedbackEl.textContent = data.message;
          feedbackEl.classList.add('success');
        }
        showToast(`✓ ${data.message}`);

        if (form.dataset.formSource === 'modal') {
          setTimeout(() => {
            closeEnquiryModal();
            if (feedbackEl) feedbackEl.textContent = '';
          }, 1400);
        }
      } catch (err) {
        if (feedbackEl) {
          feedbackEl.textContent = err.message;
          feedbackEl.classList.add('error');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  });
})();
