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



// =========================
// EMAILJS CONTACT FORM
// =========================

// EmailJS başladılması
emailjs.init({
    publicKey: "KY8pxu4HJw4oBtwcb",
});

// Contact form
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const templateParams = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        subject: document.querySelector("#subject").value,
        message: document.querySelector("#message").value,
    };

    emailjs.send(
        "AmilAli1998",
        "template_bh5x29f",
        templateParams
    )
    .then(function () {
        contactForm.reset();

document.querySelector("#success-modal")
    .classList.add("active");
        contactForm.reset();
    })
    .catch(function (error) {
        console.error("EmailJS Error:", error);
        alert("Message could not be sent. Please try again.");
    })
    .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    });
});


// SUCCESS MODAL CLOSE

const successModal = document.querySelector("#success-modal");
const closeModal = document.querySelector("#close-modal");

closeModal.addEventListener("click", () => {
    successModal.classList.remove("active");
});

// Modal xaricinə kliklədikdə bağlamaq
successModal.addEventListener("click", (event) => {
    if (event.target === successModal) {
        successModal.classList.remove("active");
    }
});
