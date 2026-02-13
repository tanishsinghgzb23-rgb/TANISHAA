// Page Navigation
function nextPage(pageNumber) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  document.getElementById('page' + pageNumber).classList.add('active');

  // Show final popup on last page
  if (pageNumber === 3) {
    setTimeout(() => {
      showPopupWithTyping();
    }, 3000);
  }
}

// Close Popup
function closePopup() {
  document.getElementById('finalPopup').classList.remove('show');
}

// Typing Animation for Adu
function showPopupWithTyping() {
  const popup = document.getElementById('finalPopup');
  const textElement = document.getElementById('aduText');

  const text = "❤️ Adu ❤️";
  let index = 0;
  textElement.innerHTML = "";

  popup.classList.add('show');

  function typeEffect() {
    if (index < text.length) {
      textElement.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 150);
    }
  }

  typeEffect();
}

// Heart Rain Effect
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 5) + 's';
  heart.style.fontSize = (16 + Math.random() * 30) + 'px';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 300);
