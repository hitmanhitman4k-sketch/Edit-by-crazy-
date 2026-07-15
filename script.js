// ===============================
// LOADER
// ===============================
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    if (loader) {
      loader.classList.add("hide");
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }
  }, 1000);
});

// ===============================
// STICKY HEADER
// ===============================
const header = document.getElementById("header");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// ===============================
// MOBILE MENU
// ===============================
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

if (menu && nav) {
  menu.addEventListener("click", function () {
    nav.classList.toggle("active");
  });
}

// ===============================
// TYPING EFFECT
// ===============================
const typing = document.getElementById("typing");

if (typing) {
  const text = "Professional Video Editor";
  let i = 0;

  function type() {
    if (i < text.length) {
      typing.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 80);
    }
  }

  type();
}

// ===============================
// SCROLL ANIMATION
// ===============================
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

hiddenElements.forEach((el) => observer.observe(el));

// ===============================
// BACK TO TOP
// ===============================
const topBtn = document.getElementById("topBtn");

if (topBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      topBtn.style.display = "flex";
    } else {
      topBtn.style.display = "none";
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}