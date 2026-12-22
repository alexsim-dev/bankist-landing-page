'use strict';

///////////////////////////////////////
// 1. MODAL WINDOW

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e?.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => {
  btn.addEventListener('click', openModal);
});

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// 2. SMOOTH SCROLLING

const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', () => {
  section1.scrollIntoView({ behavior: 'smooth' });
});

// 3. NAVIGATION: EVENT DELEGATION

const nav = document.querySelector('.nav');
const navLinks = document.querySelector('.nav__links');

navLinks.addEventListener('click', e => {
  const link = e.target.closest('.nav__link');

  if (!link) return;

  const targetId = link.getAttribute('href');

  if (!targetId || targetId === '#') return;

  const targetSection = document.querySelector(targetId);

  if (!targetSection) return;

  e.preventDefault();
  targetSection.scrollIntoView({ behavior: 'smooth' });
});

// 4. NAVIGATION: FADE ANIMATION

const handleHover = function (e) {
  const link = e.target.closest('.nav__link');

  if (!link) return;

  const siblings = nav.querySelectorAll('.nav__link');
  const logo = nav.querySelector('.nav__logo');

  siblings.forEach(el => {
    if (el !== link) el.style.opacity = this;
  });

  logo.style.opacity = this;
};

nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

// 5. OPERATIONS: TAB COMPONENT

const tabContainer = document.querySelector('.operations__tab-container');
const tabs = document.querySelectorAll('.operations__tab');
const tabContents = document.querySelectorAll('.operations__content');

tabContainer.addEventListener('click', e => {
  const clickedTab = e.target.closest('.operations__tab');

  if (!clickedTab) return;

  const tabNumber = clickedTab.dataset.tab;

  tabs.forEach(tab => {
    tab.classList.remove('operations__tab--active');
  });

  tabContents.forEach(content => {
    content.classList.remove('operations__content--active');
  });

  clickedTab.classList.add('operations__tab--active');

  const activeContent = document.querySelector(
    `.operations__content--${tabNumber}`,
  );

  if (activeContent) {
    activeContent.classList.add('operations__content--active');
  }
});

// 6. STICKY NAVIGATION: INTERSECTION OBSERVER

const header = document.querySelector('.header');

const stickyNavObserver = new IntersectionObserver(
  entries => {
    const [entry] = entries;

    if (!entry.isIntersecting) {
      nav.classList.add('sticky');
    } else {
      nav.classList.remove('sticky');
    }
  },
  {
    root: null,
    threshold: 0,
  },
);

stickyNavObserver.observe(header);

// 7. REVEAL SECTIONS ON SCROLL

const allSections = document.querySelectorAll('.section');

allSections.forEach(section => {
  section.classList.add('section--hidden');
});

const revealSection = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  entry.target.classList.remove('section--hidden');

  observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(section => {
  sectionObserver.observe(section);
});

// 8. LAZY LOADING IMAGES

const lazyImages = document.querySelectorAll('img[data-src]');

const loadImage = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  const image = entry.target;

  image.addEventListener(
    'load',
    () => {
      image.classList.remove('lazy-img');
    },
    { once: true },
  );

  image.addEventListener(
    'error',
    () => {
      image.classList.remove('lazy-img');
    },
    { once: true },
  );

  image.src = image.dataset.src;

  observer.unobserve(image);
};

const imageObserver = new IntersectionObserver(loadImage, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

lazyImages.forEach(image => {
  imageObserver.observe(image);
});

// 9. SLIDER

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const btnLeft = document.querySelector('.slider__btn--left');
const btnRight = document.querySelector('.slider__btn--right');
const dotsContainer = document.querySelector('.dots');

let currentSlide = 0;
const maxSlide = slides.length;

const goToSlide = function (slideNumber) {
  currentSlide = slideNumber;

  slides.forEach((slide, index) => {
    slide.style.transform = `translateX(${(index - currentSlide) * 100}%)`;
  });

  updateActiveDot();
};

const nextSlide = function () {
  currentSlide = (currentSlide + 1) % maxSlide;
  goToSlide(currentSlide);
};

const previousSlide = function () {
  currentSlide = (currentSlide - 1 + maxSlide) % maxSlide;
  goToSlide(currentSlide);
};

btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', previousSlide);

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') previousSlide();
});

// 10. CREATE SLIDER DOTS

const createDots = function () {
  slides.forEach((_, index) => {
    dotsContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${index}" aria-label="Go to slide ${index + 1}"></button>`,
    );
  });
};

createDots();

const allDots = document.querySelectorAll('.dots__dot');

const updateActiveDot = function () {
  allDots.forEach((dot, index) => {
    dot.classList.toggle('dots__dot--active', index === currentSlide);
  });
};

dotsContainer.addEventListener('click', e => {
  const clickedDot = e.target.closest('.dots__dot');

  if (!clickedDot) return;

  const slideNumber = Number(clickedDot.dataset.slide);

  goToSlide(slideNumber);
});

goToSlide(0);
