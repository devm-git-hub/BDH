document.addEventListener('DOMContentLoaded', () => {
  // Background slider
  const bgSlides = document.querySelectorAll('.bg-slide');
  let bgCurrent = 0;

  function showBgSlide(index) {
    bgSlides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev');
      if (i === index) {
        slide.classList.add('active');
      } else if (i === (index - 1 + bgSlides.length) % bgSlides.length) {
        slide.classList.add('prev');
      }
    });
  }

  if (bgSlides.length) {
    showBgSlide(bgCurrent);
    setInterval(() => {
      bgCurrent = (bgCurrent + 1) % bgSlides.length;
      showBgSlide(bgCurrent);
    }, 3000); // Change image every 3 seconds
  }

  // Heart button congrats
  const heartBtn = document.getElementById('heartBtn');
  if (heartBtn) {
    heartBtn.addEventListener('click', () => {
       alert('Happiest Birthday Punam ❤️🎉');
        alert('Party kab de rahe ho Darling..?');
    });
  }

  // Sprinkle hearts animation
  function sprinkleHeart() {
    const container = document.getElementById('heart-sprinkle');
    if (!container) return;
    const heart = document.createElement('div');
    heart.className = 'sprinkle-heart';
    const colors = ['#e63946', '#ffb703', '#fb6f92', '#f72585', '#ff006e'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.left = Math.random() * 180 + 'px';
    heart.innerHTML = `
      <svg viewBox="0 0 32 29.6">
        <path d="M23.6,0c-2.7,0-5.1,1.3-6.6,3.3C15.5,1.3,13.1,0,10.4,0C4.7,0,0,4.7,0,10.4
          c0,6.1,5.7,11,14.3,18.7c0.6,0.5,1.5,0.5,2.1,0C26.3,21.4,32,16.5,32,10.4C32,4.7,27.3,0,23.6,0z"
          fill="${color}"/>
      </svg>
    `;
    container.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 2500);
  }

  // Sprinkle hearts every 400ms
  setInterval(sprinkleHeart, 400);

  // Gift box burst and sprinkle congrats
  const giftBtn = document.getElementById('giftBtn');
  if (giftBtn) {
    giftBtn.addEventListener('click', () => {
      giftBtn.classList.add('open');
      for (let i = 0; i < 16; i++) {
        setTimeout(() => sprinkleCongrats(), i * 80);
      }
      setTimeout(() => {
        giftBtn.classList.remove('open');
      }, 1200);
    });
  }

  function sprinkleCongrats() {
    const container = document.getElementById('congrats-sprinkle');
    if (!container) return;
    const congrats = document.createElement('div');
    congrats.className = 'sprinkle-congrats';
    const messages = ['Congrats!', '🎉', '🥳', '✨', '💝', '🎁', 'Yay!', '❤️'];
    congrats.textContent = messages[Math.floor(Math.random() * messages.length)];
    congrats.style.left = Math.random() * 150 + 'px';
    container.appendChild(congrats);
    setTimeout(() => {
      congrats.remove();
    }, 1600);
  }
});