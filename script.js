const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchorLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");
const hero = document.querySelector(".hero");
const animatedCopy = document.querySelectorAll(".animated-copy");
const rippleTargets = document.querySelectorAll(".btn, .mobile-bar-btn, .floating-whatsapp");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });
}

navAnchorLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

const fadeElements = document.querySelectorAll(".fade-up, .bounce-on-show, .animated-copy");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("bounce-on-show")) {
          entry.target.classList.add("bounce");
        }
        if (entry.target.classList.contains("section")) {
          entry.target.classList.add("in-view");
        }
      } else if (entry.target.classList.contains("section")) {
        entry.target.classList.remove("in-view");
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  }
);

fadeElements.forEach((element) => observer.observe(element));
sections.forEach((section) => observer.observe(section));

if (animatedCopy.length > 0) {
  animatedCopy.forEach((copy, index) => {
    setTimeout(() => {
      copy.classList.add("visible");
    }, 250 + index * 170);
  });
}

const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

let currentTestimonial = 0;
let autoSlide;

function showTestimonial(index) {
  testimonials.forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentTestimonial);
}

function startAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextTestimonial, 4200);
}

if (testimonials.length > 0) {
  showTestimonial(currentTestimonial);
  startAutoSlide();

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextTestimonial();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevTestimonial();
      startAutoSlide();
    });
  }
}

let ticking = false;
let lastScrollY = 0;

function updateParallax() {
  if (hero) {
    const offset = Math.min(lastScrollY * 0.18, 90);
    hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  }
  ticking = false;
}

function requestParallax() {
  lastScrollY = window.scrollY || window.pageYOffset;
  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
}

requestParallax();
window.addEventListener("scroll", requestParallax, { passive: true });

function addRipple(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

rippleTargets.forEach((button) => {
  button.addEventListener("click", addRipple);
});

const carGalleryImages = document.querySelectorAll(".car-gallery .car-gallery-img");
let carGalleryIndex = 0;
let carGalleryIntervalId;

function showCarGallerySlide(index) {
  carGalleryImages.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });
}

function advanceCarGallery() {
  if (carGalleryImages.length === 0) return;
  carGalleryIndex = (carGalleryIndex + 1) % carGalleryImages.length;
  showCarGallerySlide(carGalleryIndex);
}

function startCarGalleryAutoplay() {
  if (carGalleryImages.length === 0) return;
  clearInterval(carGalleryIntervalId);
  carGalleryIntervalId = window.setInterval(advanceCarGallery, 3000);
}

if (carGalleryImages.length > 0) {
  carGalleryIndex = Array.from(carGalleryImages).findIndex((img) => img.classList.contains("active"));
  if (carGalleryIndex < 0) carGalleryIndex = 0;
  showCarGallerySlide(carGalleryIndex);
  startCarGalleryAutoplay();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(carGalleryIntervalId);
    } else {
      startCarGalleryAutoplay();
    }
  });
}
