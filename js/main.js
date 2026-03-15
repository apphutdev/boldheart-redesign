/**
 * Boldheart Landing Page - Main JavaScript
 * Vanilla JS, no dependencies
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Sticky Navigation
  // Adds a 'scrolled' class to the nav when the user scrolls
  // past 100px, enabling CSS-driven style changes (shadow, bg).
  // ============================================================

  const nav = document.getElementById('nav');

  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ============================================================
  // 2. Mobile Menu
  // Toggles the hamburger icon and slide-in nav link panel.
  // Closes when a link is clicked or when tapping outside.
  // ============================================================

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    // Toggle menu open / closed
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when any nav link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
  }

  // ============================================================
  // 3. Scroll Animations (Intersection Observer)
  // Elements with the class 'fade-in' become visible (get the
  // 'visible' class) once they scroll into the viewport. Each
  // element is unobserved after it animates so it only fires once.
  // ============================================================

  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    fadeElements.forEach((el) => fadeObserver.observe(el));
  }

  // ============================================================
  // 4. Stat Counter Animation
  // Counts up from 0 to data-target over ~2 seconds when the
  // element scrolls into view. Supports an optional data-suffix
  // (e.g. '+', 'M+') appended after the number.
  // ============================================================

  const statNumbers = document.querySelectorAll('.stat__number');

  if (statNumbers.length > 0) {
    /**
     * Animates a single stat element from 0 to its data-target.
     * @param {HTMLElement} el - The .stat__number element
     */
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 2000; // ms
      let startTime = null;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out quad for a natural deceleration feel
        const easedProgress = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(easedProgress * target);

        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // Ensure we land exactly on the target
          el.textContent = target + suffix;
        }
      };

      requestAnimationFrame(step);
    };

    const statObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    statNumbers.forEach((el) => statObserver.observe(el));
  }

  // ============================================================
  // 5. FAQ Accordion
  // Clicking a .faq__question toggles the 'active' class on its
  // parent .faq__item. Any other open item is closed first so
  // only one answer is visible at a time.
  // ============================================================

  const faqItems = document.querySelectorAll('.faq__item');

  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const question = item.querySelector('.faq__question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close all other items first
        faqItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove('active');
          }
        });

        // Toggle the clicked item
        item.classList.toggle('active', !isOpen);
      });
    });
  }

  // ============================================================
  // 6. Smooth Scroll for Anchor Links
  // Intercepts clicks on any link whose href starts with '#',
  // then smooth-scrolls to the target section, accounting for
  // the fixed navigation bar height.
  // ============================================================

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');

      // Ignore bare '#' links
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      // Calculate offset to account for fixed nav height
      const navHeight = nav ? nav.offsetHeight : 0;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

});
