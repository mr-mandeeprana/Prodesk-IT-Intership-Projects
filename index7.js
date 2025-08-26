const gallery = document.getElementById('photoGallery');
const loadMoreBtn = document.getElementById('loadMoreBtn');

// Using picsum.photos instead of lorempixel
function getRandomImageUrl() {
  const randomId = Math.floor(Math.random() * 1000); // Random seed
  return `https://picsum.photos/200/200?random=${randomId}`;
}

function loadImages(count = 6) {
  for (let i = 0; i < count; i++) {
    const img = document.createElement('img');
    img.src = getRandomImageUrl();
    img.alt = "Random Image";
    gallery.appendChild(img);
  }
}

window.onload = () => loadImages(); // Load 6 images initially

loadMoreBtn.addEventListener('click', () => {
  loadImages(3); // Add 3 more images when button clicked
});

