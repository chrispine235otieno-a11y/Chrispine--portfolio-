
// Contact form interaction

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
      "Thank you! Your message was received.";

    contactForm.reset();
  });
}

// Welcome message in browser console

console.log("Welcome to Chrispine Portfolio!");
