/* BURGER MUNU */

const headerWrapper = document.querySelector('.header-wrapper');
const burgerIcon = document.querySelector('.burger-icon');
const burgerIconLine1 = document.querySelector('.burger-icon-line-1');
const burgerIconLine2 = document.querySelector('.burger-icon-line-2');
const navigation = document.querySelector('.navigation');
const menuElements = document.querySelectorAll('.navigation .menu-element');

burgerIcon.addEventListener('click', () => {
  navigation.style.transition = 'all 0.5s ease'; /* when changing the screen width from 769px to 768px, the menu will not move beyond the right side of the screen */
  navigation.classList.toggle('visible');
  burgerIcon.classList.toggle('active');
  document.documentElement.classList.toggle('menu-open');
});

menuElements.forEach(item => {
  item.addEventListener('click', () => {
    navigation.style.transition = 'all 0.5s ease';  /* when changing the screen width from 769px to 768px, the menu will not move beyond the right side of the screen */
    burgerIconLine1.style.transition = 'all 0.5s ease';
    burgerIconLine2.style.transition = 'all 0.5s ease';
    navigation.classList.remove('visible');
    burgerIcon.classList.remove('active');
    document.documentElement.classList.remove('menu-open');

    setTimeout(() => {
      document.documentElement.classList.remove('menu-open');
    }, 500);
  });
});

/* SLIDER */

const sliderContainer = document.querySelector('.slider-container');
const sliderLeftArea = document.querySelector('.slider-left-area');
const sliderCenterArea = document.querySelector('.slider-center-area');
const sliderRightArea = document.querySelector('.slider-right-area');
const slider = document.querySelector('.slider');
let interval;

/* Second slider behavior implementation for mobile and desktop devices */
/* 
const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);

if (isMobile) {
  sliderMobile();
} else {
  sliderDesktop();
}
*/

/*
if (window.matchMedia('(hover: hover)').matches) {
  sliderDesktop();
} else if (window.matchMedia('(hover: none)').matches) {
  sliderMobile();
}
*/

let viewPercent = Math.round(sliderContainer.clientWidth * 100 / slider.scrollWidth * 100) / 100;
let hiddenPercent = 100 - viewPercent;
let halfHiddenSlider = Math.round(((100 - viewPercent) / 2) * 100) / 100;
let maxLeftShift = -50 + halfHiddenSlider;
let maxRightShift = -50 - halfHiddenSlider;

function getTranslateX () {
  const style = window.getComputedStyle(slider);
  let matrix = new DOMMatrixReadOnly(style.transform);
  let currentTranslateX = matrix.m41;
  let percentTranslateX = (currentTranslateX / slider.offsetWidth) * 100;
  return percentTranslateX;
}

sliderLeftArea.addEventListener('mouseenter', () => {
  interval = setInterval(() => {
    slider.style.transition = 'all 0.5s linear';
    let translateX = getTranslateX();
    shiftX = translateX + 7;
    if (shiftX > maxLeftShift) shiftX = maxLeftShift;
    slider.style.transform = `translateX(${shiftX}%)`;
  }, 500);
});

sliderLeftArea.addEventListener('mouseleave', () => {
    clearInterval(interval);
});

sliderRightArea.addEventListener('mouseenter', () => {
  interval = setInterval(() => {
    slider.style.transition = 'all 0.5s linear';
    let translateX = getTranslateX();
    shiftX = translateX - 7;
    if (shiftX < maxRightShift) shiftX = maxRightShift;
    slider.style.transform = `translateX(${shiftX}%)`;
   }, 500);
});

sliderRightArea.addEventListener('mouseleave', () => {
    clearInterval(interval);
});

window.addEventListener('resize', () => {
  viewPercent = Math.round(sliderContainer.clientWidth * 100 / slider.scrollWidth * 100) / 100;
  hiddenPercent = 100 - viewPercent;
  halfHiddenSlider = Math.round(((100 - viewPercent) / 2) * 100) / 100;
  maxLeftShift = -50 + halfHiddenSlider;
  maxRightShift = -50 - halfHiddenSlider;
});

/* SLIDER SWIPE */

sliderMobileCenter ();

function sliderMobileCenter () {
  const sliderContainer = document.querySelector('.slider-container');

  let startX = 0;
  let startY = 0;

  sliderContainer.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  sliderContainer.addEventListener('touchend', (event) => {
    touchEnd(event);
  });

  function moveLeft () {
      slider.style.transition = 'all 0.5s ease';
      let translateX = getTranslateX();
      shiftX = translateX + 10;
      if (shiftX > maxLeftShift) shiftX = maxLeftShift;
      slider.style.transform = `translateX(${shiftX}%)`;
  }

  function moveRight () {
      slider.style.transition = 'all 0.5s ease';
      let translateX = getTranslateX();
      shiftX = translateX - 10;
      if (shiftX < maxRightShift) shiftX = maxRightShift;
      slider.style.transform = `translateX(${shiftX}%)`;
  }

  function touchEnd (event) {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const diffX = endX - startX;
    const diffY = endY - startY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        moveLeft();
      } else {
        moveRight();
      }
    }
  }
}

/*
sliderDesktop();
sliderMobileCenter();

function sliderDesktop () {
  sliderLeftArea.addEventListener('mouseenter', () => {
    interval = setInterval(() => {
      slider.style.transition = 'all 0.5s linear';
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent < 192 ? leftOffsetPercent += 30 : leftOffsetPercent = 222;
      slider.style.left = leftOffsetPercent + '%';
    }, 500);
  });

  sliderLeftArea.addEventListener('mouseleave', () => {
    clearInterval(interval);
  });

  sliderRightArea.addEventListener('mouseenter', () => {
    interval = setInterval(() => {
      slider.style.transition = 'all 0.5s linear';
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent > -191 ? leftOffsetPercent -= 30 : leftOffsetPercent = -221;
      slider.style.left = leftOffsetPercent + '%';
    }, 500);
  });

  sliderRightArea.addEventListener('mouseleave', () => {
    clearInterval(interval);
  });
}
*/

/* SLIDER SWIPE */

/*
sliderMobileCenter ();

function sliderMobileCenter () {
  const sliderContainer = document.querySelector('.slider-container');

  let startX = 0;
  let startY = 0;

  sliderContainer.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  sliderContainer.addEventListener('touchend', (event) => {
    touchEnd(event);
  });

  function moveLeft () {
      slider.style.transition = 'all 0.5s ease';
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent < 132 ? leftOffsetPercent += 90 : leftOffsetPercent = 222;
      slider.style.left = leftOffsetPercent + '%';
  }

  function moveRight () {
      slider.style.transition = 'all 0.5s ease';
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent > -131 ? leftOffsetPercent -= 90 : leftOffsetPercent = -221;
      slider.style.left = leftOffsetPercent + '%';
  }

  function touchEnd (event) {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const diffX = endX - startX;
    const diffY = endY - startY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        moveLeft();
      } else {
        moveRight();
      }
    }
  }
}

*/

/*
function sliderMobile () {
  sliderCenterArea.style.pointerEvents = 'auto';
  slider.style.transition = 'all 0.5s ease';
  let startX = 0;
  let startY = 0;

  sliderLeftArea.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  sliderLeftArea.addEventListener('touchend', (event) => {
    touchEnd(event);
  });

  sliderCenterArea.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  sliderCenterArea.addEventListener('touchend', (event) => {
    touchEnd(event);
  });

  sliderRightArea.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  sliderRightArea.addEventListener('touchend', (event) => {
    touchEnd(event);
  });

  function moveLeft () {
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent < 132 ? leftOffsetPercent += 90 : leftOffsetPercent = 222;
      slider.style.left = leftOffsetPercent + '%';
  }

  function moveRight () {
      let leftOffset = parseFloat(getComputedStyle(slider).left);
      const parentWidth = slider.parentElement.offsetWidth;
      let leftOffsetPercent = (leftOffset / parentWidth) * 100;
      leftOffsetPercent > -131 ? leftOffsetPercent -= 90 : leftOffsetPercent = -221;
      slider.style.left = leftOffsetPercent + '%';
  }

  function touchEnd (event) {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const diffX = endX - startX;
    const diffY = endY - startY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        moveLeft();
      } else {
        moveRight();
      }
    }
  }
}
*/

/* MODAL WINDOW */

const priceModalBackground = document.querySelector('.price-modal-background');
const priceModal = document.querySelector('.price-modal');
const priceButtons = document.querySelectorAll('.price-card-button');
const closeButton = document.querySelector('.modal-close-button');

priceButtons.forEach(button => {
  button.addEventListener('click', () => {
    priceModalBackground.style.display = 'flex';
    button.classList.toggle('active');
    document.documentElement.style.overflow = 'hidden';
  });
});

closeButton.addEventListener('click', () => {
    priceModalBackground.style.display = 'none';
    document.documentElement.style.overflow = 'auto';
});

priceModalBackground.addEventListener('click', (event) => {
  if (event.target === priceModalBackground) {
    priceModalBackground.style.display = 'none';
    document.documentElement.style.overflow = 'auto';
  }
});

/* ACCORDEON */

const accordeonTitles = document.querySelectorAll('.accordeon-title');
const accordeonTexts = document.querySelectorAll('.accordeon-text');
const accordeonIcons = document.querySelectorAll('.accordeon-title .material-symbols-outlined');

let openAccordeonId = localStorage.getItem('openAccordeon');

if (openAccordeonId) {
  const openAccordeon = document.getElementById(openAccordeonId);
  openAccordeon.querySelector('.accordeon-text').classList.remove('hidden');
  openAccordeon.querySelector('.material-symbols-outlined').textContent = 'remove';
}

if (!openAccordeonId) {
  const firstAccordeon = document.querySelector('.accordeon');
  firstAccordeon.querySelector('.accordeon-text').classList.remove('hidden');
  firstAccordeon.querySelector('.material-symbols-outlined').textContent = 'remove';
}

accordeonTitles.forEach(title => {
  title.addEventListener('click', () => {
    const parent = title.closest('.accordeon');
    const text = parent.querySelector('.accordeon-text');
    const icon = parent.querySelector('.material-symbols-outlined');
    const isActive = !text.classList.contains('hidden');

    accordeonTexts.forEach(txt => txt.classList.add('hidden'));
    accordeonIcons.forEach(ico => ico.textContent = 'add');
    localStorage.removeItem('openAccordeon');

    if (!isActive) {
      text.classList.remove('hidden');
      icon.classList.add('hidden');

      setTimeout(() => {
        icon.textContent = 'remove';
        icon.classList.remove('hidden');
      }, 200);
      localStorage.setItem('openAccordeon', parent.id);
    }
  });
});