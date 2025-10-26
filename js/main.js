
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.btn');
  const hero = document.querySelector('.hero');

  btn.addEventListener('click', () => {
    hero.style.backgroundColor = '#2d4250'; 
  });
});
