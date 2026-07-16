/**
 * app.js — Main application logic for navigation, carousel,
 * form validation, and interactive UI behaviors.
 *
 * Dependencies: None (Vanilla JS)
 */

/* ===========================================================
   DOM READY — Initialize all modules
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  initPreloader();
  initNavbarScroll();
  initMobileMenu();
  initActiveSection();
  initSmoothScroll();
  initTestimonialCarousel();
  initContactForm();
  initBackToTop();

});


/* ===========================================================
   PRELOADER
   =========================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    preloader.classList.add('hidden');

    // Remove from DOM after transition
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 600);
  });

  // Fallback: hide preloader after 3s if load event doesn't fire
  setTimeout(() => {
    if (!preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 600);
    }
  }, 3000);
}


/* ===========================================================
   NAVBAR — Scroll effect
   =========================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  // Debounced scroll handler
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // Check initial scroll position
  updateNavbar();
}


/* ===========================================================
   MOBILE MENU — Hamburger toggle
   =========================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');

    const isExpanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isExpanded);
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.classList.remove('no-scroll');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close menu on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active')) {
      const isClickInside = navMenu.contains(e.target) || hamburger.contains(e.target);
      if (!isClickInside) {
        closeMenu();
      }
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMenu();
    }
  });
}


/* ===========================================================
   ACTIVE SECTION — Highlight current section in navbar
   =========================================================== */
function initActiveSection() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const offset = 150;

  if (!sections.length || !navLinks.length) return;

  let ticking = false;

  function updateActiveSection() {
    const scrollY = window.scrollY || window.pageYOffset;

    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - offset;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveSection);
      ticking = true;
    }
  }, { passive: true });

  // Run on load
  updateActiveSection();
}


/* ===========================================================
   SMOOTH SCROLL — For anchor links (fallback for older browsers)
   =========================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });
}


/* ===========================================================
   TESTIMONIAL CAROUSEL — Auto-rotating with manual controls
   =========================================================== */
function initTestimonialCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const totalSlides = cards.length;

  if (totalSlides <= 1) {
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    return;
  }

  let currentIndex = 0;
  let autoPlayInterval;
  let isTransitioning = false;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.dataset.index = i;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  function goToSlide(index) {
    if (isTransitioning || index === currentIndex) return;
    isTransitioning = true;

    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });

    // Reset transition lock
    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  }

  function nextSlide() {
    const next = (currentIndex + 1) % totalSlides;
    goToSlide(next);
  }

  function prevSlide() {
    const prev = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prev);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 4000);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoPlay(); // Reset autoplay timer
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoPlay(); // Reset autoplay timer
  });

  // Pause on hover
  const carousel = track.closest('.testimonial-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      startAutoPlay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      startAutoPlay();
    }
  });

  // Start autoplay
  startAutoPlay();
}


/* ===========================================================
   CONTACT FORM — Client-side validation
   =========================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  // Real-time validation on blur
  nameInput.addEventListener('blur', () => validateName());
  emailInput.addEventListener('blur', () => validateEmail());
  subjectInput.addEventListener('blur', () => validateSubject());
  messageInput.addEventListener('blur', () => validateMessage());

  // Clear errors on focus
  nameInput.addEventListener('focus', () => clearFieldError(nameInput));
  emailInput.addEventListener('focus', () => clearFieldError(emailInput));
  subjectInput.addEventListener('focus', () => clearFieldError(subjectInput));
  messageInput.addEventListener('focus', () => clearFieldError(messageInput));

  function validateName() {
    const value = nameInput.value.trim();
    if (value.length < 2) {
      setFieldError(nameInput, nameError);
      return false;
    }
    setFieldSuccess(nameInput);
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setFieldError(emailInput, emailError);
      return false;
    }
    setFieldSuccess(emailInput);
    return true;
  }

  function validateSubject() {
    const value = subjectInput.value.trim();
    if (value.length < 3) {
      setFieldError(subjectInput, subjectError);
      return false;
    }
    setFieldSuccess(subjectInput);
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (value.length < 10) {
      setFieldError(messageInput, messageError);
      return false;
    }
    setFieldSuccess(messageInput);
    return true;
  }

  function setFieldError(input, errorEl) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.add('error');
      group.classList.remove('success');
    }
    if (errorEl) {
      errorEl.style.opacity = '1';
    }
  }

  function setFieldSuccess(input) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.remove('error');
      group.classList.add('success');
    }
  }

  function clearFieldError(input) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.remove('error', 'success');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        // Show success feedback
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success';
        successMsg.style.cssText = `
          text-align: center;
          padding: var(--space-xl, 20px);
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          border-radius: 10px;
          margin-top: var(--space-lg, 16px);
          color: #22c55e;
        `;
        successMsg.innerHTML = `
          <i class="fas fa-check-circle" style="font-size: 2rem; display: block; margin-bottom: 8px;"></i>
          <strong>Message sent successfully!</strong><br>
          <span style="font-size: 0.875rem; color: #94a3b8;">I'll get back to you within 24 hours.</span>
        `;

        form.appendChild(successMsg);

        submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        submitBtn.style.background = '#22c55e';

        // Reset form
        form.reset();

        // Clear all field states
        document.querySelectorAll('.form-group').forEach((g) => {
          g.classList.remove('error', 'success');
        });

        // Remove success message after 5s
        setTimeout(() => {
          successMsg.remove();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
        }, 5000);
      }, 1500);
    }
  });
}


/* ===========================================================
   BACK TO TOP BUTTON
   =========================================================== */
function initBackToTop() {
  const backToTop = document.getElementById('backToTop');
  if (!backToTop) return;

  let ticking = false;

  function checkScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(checkScroll);
      ticking = true;
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  // Check initial scroll
  checkScroll();
}
