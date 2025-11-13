// script.js

// Mobile accessibility / future interactions
document.addEventListener('DOMContentLoaded', function () {
  // For demonstration: make hero image clickable and open a simple overlay
  const heroImage = document.querySelector('.hero-image');
  if (!heroImage) return;

  heroImage.addEventListener('click', function () {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = 0;
    overlay.style.background = 'rgba(0,0,0,0.7)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = 9999;

    const img = document.createElement('img');
    img.src = heroImage.src;
    img.style.maxWidth = '90%';
    img.style.maxHeight = '90%';
    img.style.boxShadow = '0 8px 30px rgba(0,0,0,0.6)';
    img.style.borderRadius = '6px';

    overlay.appendChild(img);
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});


