document.addEventListener('DOMContentLoaded', () => {

  const heartBtn = document.getElementById('heartBtn');
  const heroText = document.getElementById('heroText');
  const stories = document.querySelectorAll('.story');
  const replayBtn = document.getElementById('replayBtn');

  let typing = false;

  /* TYPE EFFECT */
  function typeText(el, text) {
    el.textContent = "";
    let i = 0;
    typing = true;

    return new Promise(resolve => {
      const interval = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          typing = false;
          resolve();
        }
      }, 45);
    });
  }

  /* HEART CLICK */
  function setupHeartButton(button) {
    button.addEventListener('click', () => {
      button.remove();
      typeText(heroText, "Happy Valentine’s Day 💕");

      // Heart explosion
      for (let i = 0; i < 50; i++) {
        const h = document.createElement('div');
        h.innerText = '❤️';
        h.style.position = 'fixed';
        h.style.left = '50%';
        h.style.top = '50%';
        h.style.fontSize = '20px';
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 200;
        h.animate([
          { transform: 'translate(0,0)', opacity: 1 },
          { transform: `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`, opacity: 0 }
        ], { duration: 1500 });
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1500);
      }
    });
  }

  setupHeartButton(heartBtn);

  /* SCROLL HANDLER */
  function handleScroll() {
    stories.forEach(async (section) => {
      const rect = section.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        section.classList.add('active');
        if (!section.dataset.typed) {
          section.dataset.typed = "true";
          await typeText(section, section.dataset.text);
        }
      } else {
        section.classList.remove('active');
      }
    });

    const last = stories[stories.length - 1];
    const lastRect = last.getBoundingClientRect();
    replayBtn.style.opacity = (lastRect.top < window.innerHeight && lastRect.bottom > 0) ? 1 : 0;

    const firstStory = stories[0];
    const firstRect = firstStory.getBoundingClientRect();
    if (firstRect.top < window.innerHeight && firstRect.bottom > 0) {
      document.body.classList.add('warm');
    } else {
      document.body.classList.remove('warm');
    }
  }

  window.addEventListener('scroll', handleScroll);

  /* REPLAY BUTTON */
  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    heroText.textContent = "";
    stories.forEach(s => {
      s.classList.remove('active');
      delete s.dataset.typed;
    });
    document.body.classList.remove('warm');
    replayBtn.style.opacity = 0;

    const heroSection = document.querySelector('.hero');
    const newBtn = document.createElement('button');
    newBtn.id = "heartBtn";
    newBtn.innerText = "❤️";
    newBtn.style.fontSize = "100px";
    newBtn.style.background = "none";
    newBtn.style.border = "none";
    newBtn.style.cursor = "pointer";
    newBtn.style.animation = "beat 1.2s infinite";
    heroSection.appendChild(newBtn);
    setupHeartButton(newBtn);
  });

  /* FLOATING HEARTS BACKGROUND */
  function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-floating');
    heart.innerText = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    const size = 10 + Math.random() * 20;
    heart.style.fontSize = size + 'px';
    const duration = 5 + Math.random() * 5;
    heart.style.animationDuration = duration + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }

  setInterval(createFloatingHeart, 300);

});
