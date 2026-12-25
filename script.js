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
  {
    src: "Images/bhargav.jpeg",
    caption: "Sri Mahendra Sangham Sri Rama Mandiram Gopuram — Sattenapalli, Palnadu District"
  },
  {
    src: "Images/photo2.jpeg",
    caption: "Sri Anjaneya Swamy Darshan at Medara Sangam Sri Rama Mandiram, Sattenapalle"
  },
  {
    src: "Images/photo3.jpeg",
    caption: "15 Feet Coconut Narikela Ganapati — Medara Sangam Ganesh Mahotsavam, Sattenapalli"
  },
  {
    src: "Images/photo4.jpeg",
    caption: "Medara Sangam Sattenapalli — 38th Anniversary 15 Feet Narikela Ganapati Celebration"
  },
  {
    src: "Images/photo5.jpeg",
    caption: "Sri Sita Rama Lakshmana Hanuman Swamy Darshan — Sri Rama Navami, Mahendra Sangam"
  }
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
      "Images/SriRamaNavami/picture3.jpeg",
      "Images/SriRamaNavami/picture4.jpeg",
      "Images/SriRamaNavami/picture5.jpeg",
      "Images/SriRamaNavami/picture6.jpeg",
      "Images/SriRamaNavami/picture7.jpeg",
      "Images/SriRamaNavami/picture8.jpeg",
      "Images/SriRamaNavami/picture9.jpeg",
      "Images/SriRamaNavami/picture10.jpeg",
      "Images/SriRamaNavami/picture11.jpeg",
      "Images/SriRamaNavami/picture12.jpeg",
      "Images/SriRamaNavami/picture13.jpeg",
      "Images/SriRamaNavami/picture14.jpeg",
      "Images/SriRamaNavami/picture15.jpeg",
      "Images/SriRamaNavami/picture16.jpeg",
      "Images/SriRamaNavami/picture17.jpeg",
      "Images/SriRamaNavami/picture18.jpeg",
      "Images/SriRamaNavami/picture19.jpeg",
      "Images/SriRamaNavami/picture20.jpeg",
      "Images/SriRamaNavami/picture21.jpeg",
      "Images/SriRamaNavami/picture22.jpeg",
      "Images/SriRamaNavami/picture23.jpeg",
      "Images/SriRamaNavami/picture24.jpeg",
      "Images/SriRamaNavami/picture25.jpeg",
      "Images/SriRamaNavami/picture26.jpeg",
      "Images/SriRamaNavami/picture27.jpeg"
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
      "Images/ganesh/picture8.jpeg",
      "Images/ganesh/picture9.jpeg",
      "Images/ganesh/picture10.jpeg",
      "Images/ganesh/picture11.jpeg",
      "Images/ganesh/picture12.jpeg",
      "Images/ganesh/picture13.jpeg",
      "Images/ganesh/picture14.jpeg",
      "Images/ganesh/picture15.jpeg",
      "Images/ganesh/picture16.jpeg",
      "Images/ganesh/picture17.jpeg",
      "Images/ganesh/picture18.jpeg"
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
      "Images/dasara/picture7.jpeg",
      "Images/dasara/picture8.jpeg",
      "Images/dasara/picture9.jpeg",
      "Images/dasara/picture10.jpeg",
      "Images/dasara/picture11.jpeg",
      "Images/dasara/picture12.jpeg",
      "Images/dasara/picture13.jpeg",
      "Images/dasara/picture14.jpeg",
      "Images/dasara/picture15.jpeg",
      "Images/dasara/picture16.jpeg",
      "Images/dasara/picture17.jpeg",
      "Images/dasara/picture18.jpeg",
      "Images/dasara/picture19.jpeg",
      "Images/dasara/picture20.jpeg",
      "Images/dasara/picture21.jpeg",
      "Images/dasara/picture22.jpeg",
      "Images/dasara/picture23.jpeg",
      "Images/dasara/picture24.jpeg",
      "Images/dasara/picture25.jpeg",
      "Images/dasara/picture26.jpeg",
      "Images/dasara/picture27.jpeg",
      "Images/dasara/picture28.jpeg",
      "Images/dasara/picture29.jpeg",
      "Images/dasara/picture30.jpeg",
      "Images/dasara/picture31.jpeg",
      "Images/dasara/picture32.jpeg",
      "Images/dasara/picture33.jpeg",
      "Images/dasara/picture34.jpeg",
      "Images/dasara/picture35.jpeg",
      "Images/dasara/picture36.jpeg",
      "Images/dasara/picture37.jpeg",
      "Images/dasara/picture38.jpeg",
      "Images/dasara/picture39.jpeg",
      "Images/dasara/picture40.jpeg"
    ]
  }
};

// 5. Modal Auto-Scroll Controls
let modalScrollInterval = null;
let isModalScrollPaused = false;
let scrollAccumulator = 0;
const MODAL_SCROLL_SPEED_PX_PER_SEC = 36;

function stopModalAutoScroll() {
  if (modalScrollInterval !== null) {
    clearInterval(modalScrollInterval);
    modalScrollInterval = null;
  }
  scrollAccumulator = 0;
}

function startModalAutoScroll() {
  const modal = document.getElementById("festival-modal");
  if (!modal) return;

  stopModalAutoScroll();
  isModalScrollPaused = false;

  const tickMs = 20;
  modalScrollInterval = setInterval(() => {
    if (!modal.classList.contains("active") || isModalScrollPaused) return;

    const maxScroll = modal.scrollHeight - modal.clientHeight;
    if (maxScroll <= 0) return;

    scrollAccumulator += (MODAL_SCROLL_SPEED_PX_PER_SEC * tickMs) / 1000;
    const step = Math.floor(scrollAccumulator);

    if (step >= 1) {
      scrollAccumulator -= step;
      if (modal.scrollTop + step >= maxScroll) {
        modal.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        modal.scrollTop += step;
      }
    }
  }, tickMs);
}

const festivalModalEl = document.getElementById("festival-modal");
if (festivalModalEl) {
  festivalModalEl.addEventListener(
    "wheel",
    () => {
      isModalScrollPaused = true;
    },
    { passive: true }
  );

  festivalModalEl.addEventListener(
    "touchstart",
    () => {
      isModalScrollPaused = true;
    },
    { passive: true }
  );

  festivalModalEl.addEventListener("mouseenter", () => {
    isModalScrollPaused = true;
  });

  festivalModalEl.addEventListener("mouseleave", () => {
    isModalScrollPaused = false;
  });
}

function renderModalPhotos(title, photos) {
  const photosGrid = document.getElementById("modal-photos-grid");
  const countEl = document.getElementById("modal-photo-count");
  if (!photosGrid) return;

  photosGrid.innerHTML = photos
    .map(
      (src, idx) =>
        `<img src="${src}" alt="${title} at Sri Mahendra Sangham Medara Sangam Sattenapalli - Photo ${idx + 1}" loading="${idx < 2 ? "eager" : "lazy"}" decoding="async">`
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

  startModalAutoScroll();
}

function closeFestivalModal() {
  stopModalAutoScroll();
  const modal = document.getElementById("festival-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFestivalModal();
});