const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-navigation");
const inquiryForm = document.querySelector("#inquiry-form");
const formMessage = document.querySelector("#form-message");
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });
}

if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!inquiryForm.reportValidity()) {
            return;
        }

        const formData = new FormData(inquiryForm);
        const subject = `Event enquiry: ${formData.get("eventType")}`;
        const body = [
            `Name: ${formData.get("name")}`,
            `Email: ${formData.get("email")}`,
            `Event type: ${formData.get("eventType")}`,
            `Event date: ${formData.get("eventDate") || "Not specified"}`,
            "",
            formData.get("message") || "No additional details."
        ].join("\n");

        // Replace this with the business's real email address.
        const businessEmail = "hello@royalcubesevents.com";
        const mailtoLink = `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        if (formMessage) {
            formMessage.textContent = "Opening your email app with the enquiry details…";
        }

        window.location.href = mailtoLink;
    });
}