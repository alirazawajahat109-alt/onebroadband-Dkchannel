// Interactive utilities for One Broadband DK Channel
console.log('One Broadband DK Channel - Ahmedabad Authorized Partner Script Initialized');

document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll helper
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});
