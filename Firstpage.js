const events = document.querySelectorAll('.container');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

events.forEach((event) => observer.observe(event));

events.forEach((event) => {
  event.addEventListener('click', (e) => {
    if (e.target.closest('audio, .transcript-link')) return;
    const wasOpen = event.classList.contains('active');
    events.forEach((e) => e.classList.remove('active'));
    if (!wasOpen) event.classList.add('active');
  });
});

document.querySelectorAll('.transcript-link').forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target && target.tagName === 'DETAILS') target.open = true;
  });
});
