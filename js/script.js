(function () {
  'use strict';

  /* ---------- Sticky header + scroll progress ---------- */
  var header = document.getElementById('header');
  var progress = document.getElementById('scrollProgress');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 40);
    if (progress) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('is-open');
      nav.classList.toggle('is-open');
    });
    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.classList.remove('is-open');
        nav.classList.remove('is-open');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Booking modal ---------- */
  var overlay = document.getElementById('modalOverlay');
  var modalClose = document.getElementById('modalClose');
  var openTriggers = document.querySelectorAll('[data-open-modal]');
  var bookingForm = document.getElementById('bookingForm');
  var formSuccess = document.getElementById('formSuccess');

  function openModal(tourName) {
    if (!overlay) return;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (tourName) {
      var select = document.getElementById('bTour');
      if (select) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].text === tourName) { select.selectedIndex = i; break; }
        }
      }
    }
  }
  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (bookingForm) {
      bookingForm.classList.remove('is-hidden');
      bookingForm.reset();
    }
    if (formSuccess) formSuccess.classList.remove('is-visible');
  }

  openTriggers.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var card = btn.closest('.tour-card');
      var tourName = card ? card.querySelector('h3') : null;
      openModal(tourName ? tourName.textContent.trim() : null);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(bookingForm);
      var name = (data.get('name') || '').toString().trim();
      var phone = (data.get('phone') || '').toString().trim();
      var tour = (data.get('tour') || '').toString().trim();
      var date = (data.get('date') || '').toString().trim();
      var people = (data.get('people') || '').toString().trim();
      var comment = (data.get('comment') || '').toString().trim();

      var lines = [
        'Здравствуйте! Хочу забронировать тур.',
        'Имя: ' + name,
        'Телефон: ' + phone,
        'Тур: ' + tour
      ];
      if (date) lines.push('Дата: ' + date);
      if (people) lines.push('Количество человек: ' + people);
      if (comment) lines.push('Комментарий: ' + comment);

      var message = encodeURIComponent(lines.join('\n'));
      var waUrl = 'https://wa.me/77010121940?text=' + message;

      bookingForm.classList.add('is-hidden');
      if (formSuccess) formSuccess.classList.add('is-visible');

      window.open(waUrl, '_blank', 'noopener');

      setTimeout(closeModal, 2600);
    });
  }

  /* ---------- Gallery carousel ---------- */
  var galleryTrack = document.getElementById('galleryTrack');
  var galleryPrev = document.getElementById('galleryPrev');
  var galleryNext = document.getElementById('galleryNext');
  if (galleryTrack && galleryPrev && galleryNext) {
    var scrollAmount = function () {
      var item = galleryTrack.querySelector('.gallery-item');
      return item ? item.offsetWidth + 18 : 280;
    };
    galleryPrev.addEventListener('click', function () {
      galleryTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    galleryNext.addEventListener('click', function () {
      galleryTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var lightboxItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var currentLightboxIndex = 0;

  function showLightbox(index) {
    if (!lightboxItems.length || !lightbox || !lightboxImg) return;
    currentLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    var el = lightboxItems[currentLightboxIndex];
    var src = el.getAttribute('data-full') || el.querySelector('img').src;
    var alt = el.querySelector('img') ? el.querySelector('img').alt : '';
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  lightboxItems.forEach(function (el, i) {
    el.addEventListener('click', function () { showLightbox(i); });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { showLightbox(currentLightboxIndex - 1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { showLightbox(currentLightboxIndex + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(currentLightboxIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(currentLightboxIndex + 1);
  });

  /* ---------- Reviews slider ---------- */
  var reviewCards = document.querySelectorAll('[data-review]');
  var reviewDots = document.querySelectorAll('[data-dot]');
  var reviewIndex = 0;
  var reviewTimer;

  function showReview(index) {
    if (!reviewCards.length) return;
    reviewIndex = (index + reviewCards.length) % reviewCards.length;
    reviewCards.forEach(function (card, i) {
      card.style.display = i === reviewIndex ? 'block' : 'none';
    });
    reviewDots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === reviewIndex);
    });
  }
  reviewDots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      showReview(i);
      resetReviewTimer();
    });
  });
  function resetReviewTimer() {
    clearInterval(reviewTimer);
    reviewTimer = setInterval(function () { showReview(reviewIndex + 1); }, 6000);
  }
  if (reviewCards.length) resetReviewTimer();

  /* ---------- Tours filter (tours.html) ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var tourCards = document.querySelectorAll('#toursGrid .tour-card');
  if (filterBtns.length && tourCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        tourCards.forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(' ');
          var show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

})();
