// 1. Mobile Navigation Drawer
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Live Clock & Open/Closed Status in "Right Now"
function updateClock() {
  const clockEl = document.getElementById("live-clock");
  const statusTextEl = document.getElementById("status-text");
  const statusDotEl = document.getElementById("status-dot");
  if (!clockEl) return;

  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  const mins = now.getHours() * 60 + now.getMinutes();
  const isMorningOpen = mins >= 6 * 60 && mins <= 12 * 60 + 30;
  const isEveningOpen = mins >= 17 * 60 && mins <= 20 * 60 + 30;
  const isOpen = isMorningOpen || isEveningOpen;

  if (statusTextEl) {
    statusTextEl.textContent = isOpen ? "Temple Open" : "Temple Closed";
  }
  if (statusDotEl) {
    statusDotEl.classList.toggle("closed", !isOpen);
  }
}

updateClock();
setInterval(updateClock, 1000);

// 3. Gallery Slideshow inside "Images" Folder
const slides = [
  { src: "Images/bhargav.jpeg", caption: "Sri Sita Rama Lakshmana Swamy Darshan" },
  { src: "Images/photo2.jpeg", caption: "Sacred Temple Rajagopuram" },
  { src: "Images/photo3.jpeg", caption: "Sri Maha Ganapathi Festival Decoration" },
  { src: "Images/photo4.jpeg", caption: "Sri Anjaneya Swamy Alankaram" },
  { src: "Images/photo5.jpeg", caption: "Special Utsavam & Temple Poster" }
];

let currentIndex = 0;

function renderSlide() {
  const imgEl = document.getElementById("gallery-img");
  const capEl = document.getElementById("gallery-caption");
  if (!imgEl || !capEl || slides.length === 0) return;

  if (currentIndex >= slides.length) currentIndex = 0;
  imgEl.src = slides[currentIndex].src;
  imgEl.alt = slides[currentIndex].caption;
  capEl.textContent = slides[currentIndex].caption;
}

function nextSlide() {
  if (slides.length === 0) return;
  currentIndex = (currentIndex + 1) % slides.length;
  renderSlide();
}

function prevSlide() {
  if (slides.length === 0) return;
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  renderSlide();
}

const galleryWrapper = document.querySelector(".gallery-wrapper");
if (galleryWrapper) {
  let touchStartX = 0;
  let touchEndX = 0;

  galleryWrapper.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  galleryWrapper.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const deltaX = touchEndX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) nextSlide();
        else prevSlide();
      }
    },
    { passive: true }
  );
}

renderSlide();

// 4. Festival History & Photo Collections
const festivalDetails = {
  ramaNavami: {
    folder: "Images/SriRamaNavami",
    tag: "Annual Utsavam",
    title: "Sri Rama Navami",
    history:
      "Celebrated on Navami of Chaitra Shukla Paksha, Sri Rama Navami commemorates the birth of Lord Sri Rama with Seetha Rama Kalyanam, panakam, bhajans, and temple darshan.",
    photos: [
      "Images/SriRamaNavami/picture.jpeg",
      "Images/SriRamaNavami/picture1.jpeg",
      "Images/SriRamaNavami/picture2.jpeg",
      "Images/SriRamaNavami/picture3.jpeg"
    ]
  },
  vinayakaChavithi: {
    folder: "Images/ganesh",
    tag: "Special Puja",
    title: "Vinayaka Chavithi (Ganesh Chaturthi)",
    history:
      "Observed on Bhadrapada Shukla Chaturthi, Vinayaka Chavithi celebrates Lord Ganesha—Vighnaharta (remover of obstacles) and Pratham Pujya—with clay idol installation, modaks, durva grass offerings, daily aarti, and community celebrations.",
    photos: [
      "Images/ganesh/picture.jpeg",
      "Images/ganesh/picture1.jpeg",
      "Images/ganesh/picture2.jpeg",
      "Images/ganesh/picture3.jpeg",
      "Images/ganesh/picture4.jpeg",
      "Images/ganesh/picture5.jpeg",
      "Images/ganesh/picture6.jpeg",
      "Images/ganesh/picture7.jpeg",
      "Images/ganesh/picture8.jpeg"
    ]
  },
  vijayaDasami: {
    folder: "Images/dasara",
    tag: "Festival Celebration",
    title: "Vijaya Dasami (Dusshera)",
    history:
      "Vijaya Dasami marks the victory of dharma and righteousness with traditional mandapam decoration, special evening aarti, devotional gatherings, and community prasadam offerings.",
    photos: [
      "Images/dasara/picture.jpeg",
      "Images/dasara/picture1.jpeg",
      "Images/dasara/picture2.jpeg",
      "Images/dasara/picture3.jpeg",
      "Images/dasara/picture4.jpeg",
      "Images/dasara/picture5.jpeg",
      "Images/dasara/picture6.jpeg",
      "Images/dasara/picture7.jpeg"
    ]
  }
};

function renderModalPhotos(title, photos) {
  const photosGrid = document.getElementById("modal-photos-grid");
  const countEl = document.getElementById("modal-photo-count");
  if (!photosGrid) return;

  photosGrid.innerHTML = photos
    .map(
      (src, idx) =>
        `<img src="${src}" alt="${title} - Photo ${idx + 1}" loading="lazy">`
    )
    .join("");

  if (countEl) countEl.textContent = photos.length;
}

function openFestivalModal(event, festivalKey) {
  if (event) event.preventDefault();
  const data = festivalDetails[festivalKey];
  const modal = document.getElementById("festival-modal");
  if (!data || !modal) return;

  document.getElementById("modal-tag").textContent = data.tag;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-history-text").textContent = data.history;

  renderModalPhotos(data.title, data.photos);

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  modal.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeFestivalModal() {
  const modal = document.getElementById("festival-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFestivalModal();
});