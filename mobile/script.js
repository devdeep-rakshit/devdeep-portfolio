// Subtle typewriter loop for hero role
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;

  let phrases = [];
  try {
    phrases = JSON.parse(el.dataset.phrases || '[]');
  } catch {
    return;
  }
  if (!phrases.length) return;

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let deleting = true;

  function tick() {
    const current = phrases[phraseIndex];
    if (deleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 36);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 62);
    }
  }

  setTimeout(tick, 1600);
})();

// Scroll reveal observer
(function () {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((t) => observer.observe(t));
})();

// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
