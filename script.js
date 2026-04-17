const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchorLinks = document.querySelectorAll(".nav-links a");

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

const fadeElements = document.querySelectorAll(".fade-up, .bounce-on-show");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("bounce-on-show")) {
          entry.target.classList.add("bounce");
        }
      }
    });
  },
  {
    threshold: 0.2,
  }
);

fadeElements.forEach((element) => observer.observe(element));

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
