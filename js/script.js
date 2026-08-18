(() => {
  'use strict';

  /* ---------- Header shrink on scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.style.height = window.scrollY > 40 ? '72px' : '';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['hero', 'menu', 'delivery', 'about', 'reviews', 'contacts']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(nav.querySelectorAll('.nav__link'));

  const setActive = () => {
    const pos = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= pos) current = sec;
    }
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`);
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Generic horizontal-scroll carousel (hits gallery) ---------- */
  const setupTrackCarousel = (trackId, prevId, nextId) => {
    const track = document.getElementById(trackId);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);
    if (!track || !prev || !next) return;
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 22 : 260);
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  };
  setupTrackCarousel('hitsTrack', 'hitsPrev', 'hitsNext');

  /* ---------- Reviews carousel ---------- */
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');
  if (reviewsTrack && reviewsPrev && reviewsNext) {
    const cards = Array.from(reviewsTrack.children);
    let activeIndex = 0;

    const applyMobileMode = () => window.matchMedia('(max-width: 900px)').matches;

    const renderMobile = () => {
      cards.forEach((card, i) => {
        card.style.display = i === activeIndex ? '' : 'none';
      });
    };
    const renderDesktop = () => {
      cards.forEach(card => { card.style.display = ''; });
    };

    const render = () => {
      if (applyMobileMode()) renderMobile(); else renderDesktop();
    };

    reviewsPrev.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      render();
    });
    reviewsNext.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % cards.length;
      render();
    });
    window.addEventListener('resize', render);
    render();
  }

  /* ---------- Booking modal ---------- */
  const modal = document.getElementById('bookModal');
  if (modal) {
    const openModal = () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-open-book]').forEach(btn => btn.addEventListener('click', openModal));
    modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    const bookForm = document.getElementById('bookForm');
    bookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(bookForm);
      const name = data.get('name');
      const phone = data.get('phone');
      const guests = data.get('guests');
      const datetime = data.get('datetime');

      const message = `Здравствуйте! Хочу забронировать стол в Golden.\nИмя: ${name}\nТелефон: ${phone}\nГостей: ${guests}\nДата и время: ${datetime}`;
      const waUrl = `https://wa.me/77067303000?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener');
      closeModal();
      bookForm.reset();
    });
  }
})();
