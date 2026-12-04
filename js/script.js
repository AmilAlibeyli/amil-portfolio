const menuToggle = document.querySelector("#menu-toggle");
const navbar = document.querySelector("#navbar");

// Menyunu açıb-bağlamaq
menuToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Menyu linkinə basdıqda menyunu bağlamaq
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});