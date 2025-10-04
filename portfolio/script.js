const burgerIcon = document.querySelector('.burger-icon');
const burgerIconLine1 = document.querySelector('.burger-icon-line-1');
const burgerIconLine2 = document.querySelector('.burger-icon-line-2');
const navigation = document.querySelector('.navigation');
const menuElements = document.querySelectorAll('.navigation .menu-element');

burgerIcon.addEventListener('click', () => {
  navigation.classList.toggle('visible');
  burgerIcon.classList.toggle('active');
  document.documentElement.classList.add('menu-open');
});

menuElements.forEach(item => {
  item.addEventListener('click', () => {
    navigation.style.transition = 'transform 0.5s ease';
    burgerIconLine1.style.transition = 'all 0.5s ease';
    burgerIconLine2.style.transition = 'all 0.5s ease';
    navigation.classList.remove('visible');
    burgerIcon.classList.remove('active');

    const targetId = item.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    setTimeout(() => {
      targetSection.scrollIntoView({
        behavior: 'smooth',
      });

      document.documentElement.classList.remove('menu-open');
    }, 500);
  });
});

const sliderLeftArea = document.querySelector('.slider-left-area');
const sliderCenterArea = document.querySelector('.slider-center-area');
const sliderRightArea = document.querySelector('.slider-right-area');
const slider = document.querySelector('.slider');
let interval;

sliderLeftArea.addEventListener('mouseenter', () => {
  interval = setInterval(() => {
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