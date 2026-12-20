
const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

  const isOpen = navMenu.classList.toggle("active");

  menuBtn.setAttribute("aria-expanded", isOpen);

  menuBtn.textContent = isOpen ? "✕" : "☰";

});

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.textContent = "☰";

  });

});

