// 1) Slide each event in when it scrolls onto the screen
const events = document.querySelectorAll('.container');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.2 });

events.forEach((event) => observer.observe(event));

// 2) On phones/tablets there is no hover, so tapping a card opens it
events.forEach((event) => {
  event.addEventListener('click', () => {
    const wasOpen = event.classList.contains('active');
    events.forEach((e) => e.classList.remove('active'));
    if (!wasOpen) event.classList.add('active');
  });
});
