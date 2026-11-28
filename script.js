const dropbtn = document.querySelector('.dropbutton');
const navbar = document.querySelector('nav');
const dropmenu = document.querySelector('.menu');
const toppage = document.querySelector('.toppage');

let menu = 0;

function closeMenu() {
  if (toppage.offsetWidth < 550) {
    navbar.style.transform = 'translateX(200px)';
    navbar.style.transition = 'transform 0.35s ease';
    menu = 0;
  }
}

dropbtn.addEventListener('click', () => {
  if (toppage.offsetWidth < 550) {
    if (menu === 0) {
      navbar.style.transform = 'translateX(0px)';
      navbar.style.transition = 'transform 0.35s ease';
      menu = 1;
    } else {
      closeMenu();
    }
  }
});

navbar.addEventListener('click', closeMenu);
dropmenu.addEventListener('mouseleave', closeMenu);

window.addEventListener('resize', () => {
  if (window.innerWidth >= 550) {
    navbar.style.transform = '';
    menu = 0;
  }
});