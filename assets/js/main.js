/* =========================================
   NOEVELLA GROUP — MAIN INTERACTIONS
========================================= */

/* =========================================
   MOBILE MENU TOGGLE
========================================= */

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

/* Add mobile menu styles dynamically */
const style = document.createElement("style");
style.innerHTML = `
  .nav-links.active {
    display: flex;
    position: absolute;
    top: 80px;
    right: 20px;
    flex-direction: column;
    background: rgba(0,0,0,0.9);
    padding: 20px;
    border-radius: 10px;
  }
`;
document.head.appendChild(style);

/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(el => observer.observe(el));

/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.7)";
    navbar.style.backdropFilter = "blur(15px)";
  } else {
    navbar.style.background = "rgba(10,10,10,0.4)";
    navbar.style.backdropFilter = "blur(12px)";
  }
});

/* =========================================
   SMOOTH PAGE EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  window.scrollTo(0, 0);
});

/* =========================================
   BUTTON MICRO INTERACTIONS
========================================= */

const buttons = document.querySelectorAll(".btn, .btn-outline");

buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-2px)";
    btn.style.transition = "0.3s ease";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
  });
});
/* =========================================
   HERO LOAD ANIMATION CONTROL
========================================= */

window.addEventListener("load", () => {
  const heroElements = document.querySelectorAll(".hero .reveal");

  heroElements.forEach(el => {
    el.classList.add("active");
  });
});