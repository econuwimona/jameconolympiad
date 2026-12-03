/* Small progressive enhancements for the original page. */
 document.addEventListener('DOMContentLoaded', () => {
   // Keep the FAQ tidy: opening one answer closes the others.
   const faqItems = document.querySelectorAll('#faq details');
   faqItems.forEach((item) => {
     item.addEventListener('toggle', () => {
       if (!item.open) return;
       faqItems.forEach((other) => {
         if (other !== item) other.open = false;
       });
     });
   });

   // Smooth in-page navigation, while respecting reduced-motion preferences.
   const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   document.querySelectorAll('a[href^="#"]').forEach((link) => {
     link.addEventListener('click', (event) => {
       const target = document.querySelector(link.getAttribute('href'));
       if (!target) return;
       event.preventDefault();
       target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
       history.replaceState(null, '', link.getAttribute('href'));
     });
   });
 });
