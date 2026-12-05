console.log("Welcome to PixelNest Web & IT Studio!");

// 1. Scroll Reveal Animation
function revealSections() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((section) => {
    const windowHeight = window.innerHeight;
    const elementTop = section.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealSections);
revealSections();

// 2. Contact Form -> Direct WhatsApp Inquiry
const contactForm = document.getElementById("contactForm");
const WHATSAPP_NUMBER = "919022507892";

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const service = document.getElementById("serviceType").value;
  const details = document.getElementById("projectDetails").value.trim();

  const message = `Hi PixelNest! 👋%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Service:* ${encodeURIComponent(service)}%0A*Project Details:* ${encodeURIComponent(details)}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  contactForm.reset();
});