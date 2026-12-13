
// Contact Form
const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    message.textContent = "Thank you for contacting me!";

    contactForm.reset();
});
