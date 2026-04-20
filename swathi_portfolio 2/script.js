// Add simple animations to the portfolio
document.addEventListener('DOMContentLoaded', () => {
  // Typewriter effect for the tagline
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const text = typewriterEl.textContent.trim();
    typewriterEl.textContent = '';
    let index = 0;
    function type() {
      if (index < text.length) {
        typewriterEl.textContent += text.charAt(index);
        index++;
        setTimeout(type, 60);
      }
    }
    type();
  }

  // IntersectionObserver to fade sections in on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('section').forEach((section) => {
    observer.observe(section);
  });

  // Observe individual skill items for staggered animations
  const skillItems = document.querySelectorAll('#skills li');
  skillItems.forEach((item, index) => {
    observer.observe(item);
    // Add a slight delay for each item using CSS variable
    item.style.transitionDelay = `${index * 0.05}s`;
  });

  // Animated counters in hero stats
  const counters = document.querySelectorAll('.count');
  counters.forEach((counter) => {
    const target = +counter.getAttribute('data-target');
    let current = 0;
    const increment = target / 200; // Adjust speed by dividing by number of steps
    function update() {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }
    update();
  });

  // Scroll progress bar update
  const progressBar = document.querySelector('.progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${scrolled}%`;
    });
  }
});