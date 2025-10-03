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