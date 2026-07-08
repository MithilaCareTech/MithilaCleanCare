document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loadingScreen');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const themeToggle = document.getElementById('themeToggle');
  const navbar = document.querySelector('.navbar');
  const contactForm = document.getElementById('contactForm');
  const productButtons = document.querySelectorAll('[data-bs-target="#productModal"]');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalBenefits = document.getElementById('modalBenefits');
  const modalUse = document.getElementById('modalUse');
  const modalPackaging = document.getElementById('modalPackaging');
  const modalSuitable = document.getElementById('modalSuitable');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const searchInput = document.getElementById('productSearch');
  const categoryFilter = document.getElementById('categoryFilter');
  const productItems = document.querySelectorAll('.product-item');
  const galleryItems = document.querySelectorAll('[data-lightbox="gallery"]');

  const syncViewportHeight = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--app-vh', `${vh}px`);
  };

  syncViewportHeight();
  window.addEventListener('resize', syncViewportHeight);
  window.addEventListener('orientationchange', syncViewportHeight);

  window.setTimeout(() => {
    syncViewportHeight();
    if (window.AOS) {
      AOS.refresh();
    }
    window.dispatchEvent(new Event('resize'));
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
  }, 700);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? (scrollTop / height) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
    backToTop.classList.toggle('show', scrollTop > 500);
    navbar.classList.toggle('scrolled', scrollTop > 30);
  });

  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    icon.className = document.body.classList.contains('dark-mode') ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
  });

  if (window.AOS) {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  }

  const animateCounters = () => {
    document.querySelectorAll('.counter').forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.textContent.includes('+') ? '+' : '';
      const isPercent = counter.textContent.includes('%');
      let start = 0;
      const step = Math.max(1, target / 60);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          counter.textContent = `${target}${suffix}${isPercent ? '%' : ''}`;
          clearInterval(timer);
        } else {
          counter.textContent = `${Math.floor(start)}${suffix}${isPercent ? '%' : ''}`;
        }
      }, 30);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);

  productButtons.forEach((button) => {
    button.addEventListener('click', () => {
      modalTitle.textContent = button.dataset.title;
      modalImage.src = button.dataset.image;
      modalImage.alt = button.dataset.title;
      modalSpecs.textContent = button.dataset.specs;
      modalBenefits.textContent = button.dataset.benefits;
      modalUse.textContent = button.dataset.use;
      modalPackaging.textContent = button.dataset.packaging;
      modalSuitable.textContent = button.dataset.suitable;
    });
  });

  galleryItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      lightboxImage.src = item.getAttribute('href');
      lightboxModal.classList.add('show');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (event) => {
    if (event.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightboxModal.classList.remove('show');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  const filterProducts = () => {
    const query = searchInput?.value.toLowerCase() || '';
    const category = categoryFilter?.value || 'all';

    productItems.forEach((item) => {
      const name = item.dataset.name.toLowerCase();
      const matchesQuery = name.includes(query);
      const matchesCategory = category === 'all' || item.dataset.category === category;
      item.style.display = matchesQuery && matchesCategory ? 'block' : 'none';
    });
  };

  searchInput?.addEventListener('input', filterProducts);
  categoryFilter?.addEventListener('change', filterProducts);

  if (contactForm) {
    const alertBox = document.getElementById('formAlert');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formFields = [nameInput, phoneInput, emailInput, messageInput];

    const validateField = (field) => {
      const value = field.value.trim();
      let isValid = false;

      if (field.id === 'name') {
        isValid = value.length >= 2;
      } else if (field.id === 'phone') {
        const digitsOnly = value.replace(/\D/g, '');
        if (digitsOnly !== value) {
          field.value = digitsOnly;
        }
        isValid = /^\d{10}$/.test(digitsOnly);
      } else if (field.id === 'email') {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      } else if (field.id === 'message') {
        isValid = value.length >= 10;
      }

      if (field.id === 'phone') {
        field.setCustomValidity(isValid ? '' : 'Please enter exactly 10 digits.');
      } else if (field.id === 'name') {
        field.setCustomValidity(isValid ? '' : 'Please enter at least 2 characters.');
      } else if (field.id === 'email') {
        field.setCustomValidity(isValid ? '' : 'Please enter a valid email address.');
      } else if (field.id === 'message') {
        field.setCustomValidity(isValid ? '' : 'Please enter at least 10 characters.');
      }

      field.classList.toggle('is-invalid', !isValid && value.length > 0);
      field.classList.toggle('is-valid', isValid);
      field.setAttribute('aria-invalid', String(!isValid && value.length > 0));
      return isValid;
    };

    formFields.forEach((field) => {
      field.addEventListener('input', () => validateField(field));
      field.addEventListener('blur', () => validateField(field));
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isFormValid = true;

      formFields.forEach((field) => {
        const valid = validateField(field);
        if (!valid) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        alertBox.className = 'alert alert-danger';
        alertBox.textContent = 'Please complete every required field correctly before submitting.';
        alertBox.classList.remove('d-none');
        const firstInvalid = formFields.find((field) => field.classList.contains('is-invalid'));
        firstInvalid?.focus();
        return;
      }

      alertBox.className = 'alert alert-success';
      alertBox.textContent = 'Thank you! Your message has been received. We will contact you shortly.';
      alertBox.classList.remove('d-none');
      contactForm.reset();
      formFields.forEach((field) => {
        field.classList.remove('is-valid', 'is-invalid');
        field.removeAttribute('aria-invalid');
      });
    });
  }
});
