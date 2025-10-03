const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
const closeBtn = document.getElementById('close-btn');
const clickSound = document.getElementById('clickSound');

// Open menu
menuToggle.addEventListener('click', () => {
  nav.classList.add('active');
  clickSound.currentTime = 0;
  clickSound.play();
});

// Close menu
closeBtn.addEventListener('click', () => {
  nav.classList.remove('active');
});

// Close menu on link click
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});