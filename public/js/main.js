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

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal & Animated Stats Counters
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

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

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      portfolioCards.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('hidden', !match);
        if (match) card.classList.add('visible');
      });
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
     4. Testimonials Carousel
     ------------------------------------------------------------------------ */
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const sliderBox = document.getElementById('testimonialSlider');

  let currentSlide = 0;
  const totalSlides = dots.length;
  let sliderTimer = null;

  const goToSlide = (idx) => {
    if (!track || !totalSlides) return;
    currentSlide = (idx + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  };

  const stopAutoSlide = () => {
    if (sliderTimer) clearInterval(sliderTimer);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.index)));
  });

  if (sliderBox) {
    sliderBox.addEventListener('mouseenter', stopAutoSlide);
    sliderBox.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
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
     6. Enquiry Modal & Node Backend Form Submission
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
    if (modalServiceSelect && serviceName) {
      const opts = [...modalServiceSelect.options];
      const match = opts.find((o) => o.value.toLowerCase() === serviceName.toLowerCase());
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
