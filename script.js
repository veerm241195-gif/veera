const burger = document.querySelector('.burger');

const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {

  navLinks.classList.toggle('nav-active');

  // Animate burger icon

  burger.classList.toggle('toggle');

});