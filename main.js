document.addEventListener('DOMContentLoaded', () => {
  // ── MOBILE MENU TOGGLE ──
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // ── SCROLL REVEAL (INTERSECTION OBSERVER) ──
  const revealElements = document.querySelectorAll('.reveal-item');
  if (revealElements.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger slightly if elements are in grid or list
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 40);
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      observer.observe(el);
    });
  }

  // ── FAQ ACCORDION ──
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const ans = item.querySelector('.faq-ans');
      const wasOpen = item.classList.contains('open');

      // Close other accordion items
      document.querySelectorAll('.faq-item').forEach(i => {
        if (i !== item) {
          i.classList.remove('open');
          const otherAns = i.querySelector('.faq-ans');
          if (otherAns) otherAns.style.maxHeight = '0px';
        }
      });

      if (wasOpen) {
        item.classList.remove('open');
        ans.style.maxHeight = '0px';
      } else {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // ── TABS ──
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      const tabContainer = btn.closest('section') || document;

      tabContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabContainer.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = tabContainer.querySelector('#tab-' + tabId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // ── SCROLL TO TOP ──
  const sttop = document.getElementById('sttop');
  if (sttop) {
    window.addEventListener('scroll', () => {
      sttop.classList.toggle('show', window.scrollY > 380);
    });
  }
});

// ── FORM SUBMISSION ──
window.submitForm = function() {
  const nameEl = document.getElementById('fname');
  const phoneEl = document.getElementById('fphone');
  const pkgEl = document.getElementById('fpkg');

  if (!nameEl || !phoneEl || !pkgEl) return;

  const name = nameEl.value.trim();
  const phone = phoneEl.value.trim();
  const pkg = pkgEl.value;

  // Detect language based on document lang attribute
  const lang = document.documentElement.lang || 'ru';

  if (!name || !phone || !pkg) {
    alert(lang === 'az' ? 'Zəhmət olmasa bütün sahələri doldurun.' : 'Пожалуйста, заполните все поля.');
    return;
  }

  const formFields = document.getElementById('form-fields');
  const successMsg = document.getElementById('fsuccess');

  if (formFields && successMsg) {
    formFields.style.display = 'none';
    successMsg.classList.add('show');
  }
};
