
// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// AUTOMATIC FOOTER YEAR
document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = new Date().getFullYear();
});

// CONTACT FORM DEMONSTRATION
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const formMessage = document.querySelector("#formMessage");

        formMessage.textContent =
            "Thank you! Your form is working, but message delivery has not been connected yet.";

        contactForm.reset();
    });
}
