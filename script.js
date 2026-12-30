
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {

    const closeMenu = () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    // Close menu after selecting a navigation link
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {

      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
      }

    });

  }


  // =====================================
  // AUTOMATIC COPYRIGHT YEAR
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // WHATSAPP ENQUIRY FORM
  // =====================================

  const enquiryForm = document.getElementById("enquiryForm");

  if (enquiryForm) {

    enquiryForm.addEventListener("submit", (event) => {

      event.preventDefault();

      // Validate form
      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
      }

      // Get form information
      const name = document.getElementById("name").value.trim();

      const email = document.getElementById("email").value.trim();

      const service = document.getElementById("service").value;

      const message = document.getElementById("message").value.trim();

      // Get selected WhatsApp recipient
      const whatsappNumberElement =
        document.getElementById("whatsappNumber");

      if (!whatsappNumberElement) {
        alert("WhatsApp recipient selection is unavailable.");
        return;
      }

      const whatsappNumber = whatsappNumberElement.value;

      // Only allow the two configured business numbers
      const allowedNumbers = [
        "923006190087",
        "923200290087"
      ];

      if (!allowedNumbers.includes(whatsappNumber)) {
        alert("Please select a valid WhatsApp number.");
        return;
      }

      // Prepare enquiry message
      const whatsappMessage = [

        "Hello VORQEN Studio!",

        "",

        "I would like to make an enquiry.",

        "",

        `Name: ${name}`,

        `Email: ${email}`,

        `Service: ${service}`,

        "",

        "Project Details:",

        message,

        "",

        "Thank you!"

      ].join("\n");

      // Generate WhatsApp URL
      const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(whatsappMessage);

      // Open WhatsApp
      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

    });

  }

});
