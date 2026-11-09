/* gallery.js - about page only.
   Opens the gallery pictures in a lightbox using the <dialog> element, which
   showModal() and close() come from (MDN Web Docs 2024d). */

const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const links = Array.from(document.querySelectorAll(".gallery a"));
  const bigImage = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  let current = 0;

  // Put picture number "index" into the lightbox
  function showImage(index) {
    current = (index + links.length) % links.length; // wraps round at both ends
    const link = links[current];
    bigImage.src = link.href;
    bigImage.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.caption + " (" + (current + 1) + " of " + links.length + ")";
  }

  links.forEach(function (link, index) {
    link.addEventListener("click", function (event) {
      event.preventDefault(); // stop the browser opening the image on its own page
      showImage(index);
      lightbox.showModal(); // dialog handles the dark backdrop, focus and the Esc key
    });
  });

  document.getElementById("lightbox-next").addEventListener("click", function () {
    showImage(current + 1);
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    showImage(current - 1);
  });

  document.getElementById("lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });

  // Clicking the dark area around the box closes it too
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  // Arrow keys flip through the pictures while the lightbox is open
  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") showImage(current + 1);
    if (event.key === "ArrowLeft") showImage(current - 1);
  });
}
