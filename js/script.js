// =========================
// Mobile Menu Toggle
// =========================
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// =========================
// Contact Form -> WhatsApp
// =========================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[placeholder="Phone Number"]').value;
        const message = this.querySelector("textarea").value;

        const whatsappMessage =
`Hi Harsh Fit Yoga,

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}`;

if (!name || !phone || !message) {
    alert("Please fill Name, Phone Number and Message.");
    return;
}

        window.open(
            `https://wa.me/919717497565?text=${encodeURIComponent(whatsappMessage)}`,
            "_blank"
        );
    });
}
// Close mobile menu after clicking a link
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});