/**
 * animation.js — Handles all scroll-based animations, reveal effects,
 * typing effect, counter animation, and interactive visual effects.
 *
 * Dependencies: None (Vanilla JS)
 */

/* ===========================================================
   DOM READY — Initialize all animation systems
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  initScrollReveal();
  initTypingEffect();
  initCounterAnimation();
  initSkillBars();
  initFloatingBg();
  initMouseParallax();
  initRippleEffect();

});


/* ===========================================================
   SCROLL REVEAL — IntersectionObserver-based reveal animations
   =========================================================== */
function initScrollReveal() {

  const revealElements = document.querySelectorAll(
    '.reveal-fade, .reveal-slide-up, .reveal-slide-left, .reveal-slide-right, .reveal-scale'
  );

  if (!revealElements.length) return;

  // Pre-set initial states for smooth animation
  revealElements.forEach(el => {
    if (el.classList.contains('reveal-fade')) {
      el.style.opacity = '0';
    } else if (el.classList.contains('reveal-slide-up')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(40px)';
    } else if (el.classList.contains('reveal-slide-left')) {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-40px)';
    } else if (el.classList.contains('reveal-slide-right')) {
      el.style.opacity = '0';
      el.style.transform = 'translateX(40px)';
    } else if (el.classList.contains('reveal-scale')) {
      el.style.opacity = '0';
      el.style.transform = 'scale(0.9)';
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.revealDelay || 0;

          setTimeout(() => {
            el.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1)`;
            el.style.opacity = '1';
            el.style.transform = 'translate(0, 0) scale(1)';
          }, delay);

          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}


/* ===========================================================
   TYPING EFFECT — Typewriter animation for hero subtitle
   =========================================================== */
function initTypingEffect() {

  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Full Stack Developer',
    'UI/UX Designer',
    'Problem Solver',
    'Tech Enthusiast',
    'Creative Thinker'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      currentText = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentText = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    typingElement.textContent = currentText;

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  // Start typing after a small delay
  setTimeout(type, 1000);
}


/* ===========================================================
   COUNTER ANIMATION — Animate number counters in About section
   =========================================================== */
function initCounterAnimation() {

  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.target, 10);
          animateCounter(counter, target);
          observer.unobserve(counter);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);

    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(update);
}


/* ===========================================================
   SKILL BARS — Animate progress bars when visible
   =========================================================== */
function initSkillBars() {

  const skillBars = document.querySelectorAll('.skill-progress');
  if (!skillBars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.dataset.width || 0;
          bar.style.width = width + '%';
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach((bar) => observer.observe(bar));
}


/* ===========================================================
   FLOATING BG — Animated floating gradient orbs
   =========================================================== */
function initFloatingBg() {

  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;

  // Create floating particles for hero background
  const container = heroSection.querySelector('.hero-bg');
  if (!container) return;

  const particlesCount = 6;

  for (let i = 0; i < particlesCount; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 200 + 80;
    const xPos = Math.random() * 100;
    const yPos = Math.random() * 100;
    const duration = Math.random() * 6 + 6;
    const delay = Math.random() * 4;

    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.04) 0%, transparent 70%);
      top: ${yPos}%;
      left: ${xPos}%;
      pointer-events: none;
      animation: float-particle ${duration}s ease-in-out ${delay}s infinite;
    `;

    container.appendChild(particle);
  }

  // Inject keyframes for floating particles
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes float-particle {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
      25% { transform: translate(30px, -30px) scale(1.1); opacity: 0.8; }
      50% { transform: translate(-20px, 20px) scale(0.9); opacity: 0.4; }
      75% { transform: translate(20px, 30px) scale(1.05); opacity: 0.7; }
    }
  `;
  document.head.appendChild(styleSheet);
}


/* ===========================================================
   MOUSE PARALLAX — Subtle movement on hero image
   =========================================================== */
function initMouseParallax() {

  const heroImage = document.querySelector('.hero-img-wrapper');
  if (!heroImage) return;

  document.addEventListener('mousemove', (e) => {
    // Only active on larger screens
    if (window.innerWidth < 768) return;

    const rect = heroImage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / 50;
    const deltaY = (e.clientY - centerY) / 50;

    const sensitivity = 0.5;
    heroImage.style.transform = `perspective(600px) rotateY(${deltaX * sensitivity}deg) rotateX(${-deltaY * sensitivity}deg)`;
  });

  // Reset on mouse leave
  document.addEventListener('mouseleave', () => {
    heroImage.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg)';
  });
}


/* ===========================================================
   RIPPLE EFFECT — For buttons with .ripple-btn class
   =========================================================== */
function initRippleEffect() {

  const rippleButtons = document.querySelectorAll('.ripple-btn');

  rippleButtons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      this.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}
