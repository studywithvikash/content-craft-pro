/*=========================================
  ContentCraft Pro
  script.js
==========================================*/

// ===============================
// Mobile Menu Toggle
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");

      const icon = menuBtn.querySelector("i");
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    });
  });
}

// ===============================
// Dark / Light Mode
// ===============================

const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");

  if (themeBtn) {
    themeBtn.innerHTML =
      '<i class="fa-solid fa-sun"></i>';
  }
}

if (themeBtn) {

  themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

      localStorage.setItem("theme", "light");

      themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    } else {

      localStorage.setItem("theme", "dark");

      themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

  });

}

// ===============================
// Sticky Header Shadow
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 40) {

    header.style.boxShadow =
      "0 10px 30px rgba(0,0,0,.25)";

  } else {

    header.style.boxShadow = "none";

  }

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const top = section.offsetTop - 120;
    const height = section.offsetHeight;

    if (pageYOffset >= top &&
        pageYOffset < top + height) {

      current = section.getAttribute("id");

    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {

      link.classList.add("active");

    }

  });

});

// ===============================
// Fade Animation
// ===============================

const revealItems = document.querySelectorAll(
".feature-card,.rule-card,.voice-card,.type-card,.price-card,.testimonial-card,.color-box,.faq-item,.glass-card"
);

const reveal = () => {

  revealItems.forEach(item => {

    const top = item.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {

      item.style.opacity = "1";
      item.style.transform = "translateY(0)";

    }

  });

};

revealItems.forEach(item => {

  item.style.opacity = "0";
  item.style.transform = "translateY(40px)";
  item.style.transition = ".7s ease";

});

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ===============================
// Progress Bar Animation
// ===============================

const progress = document.querySelector(".progress-fill");

window.addEventListener("load", () => {

  if (progress) {

    progress.style.width = "0";

    setTimeout(() => {

      progress.style.width = "96%";

    }, 300);

  }

});

// ===============================
// Contact Form Demo
// ===============================

const form = document.querySelector(".contact-form");

if (form) {

  form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent.");

    form.reset();

  });

}

console.log("🚀 ContentCraft Pro Loaded Successfully");
