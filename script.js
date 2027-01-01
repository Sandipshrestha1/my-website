
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   PROJECT FILTER SYSTEM
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        const filterValue = button.dataset.filter;

        // Filter project cards
        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (filterValue === "all" || category === filterValue) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous message
    formMessage.className = "form-message";
    formMessage.textContent = "";

    // Check empty fields
    if (!name || !email || !subject || !message) {

        showFormMessage(
            "Please fill in all the required fields.",
            "error"
        );

        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showFormMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;
    }

    // Validate message length
    if (message.length < 10) {

        showFormMessage(
            "Your message must contain at least 10 characters.",
            "error"
        );

        return;
    }

    // Display success notification
    showFormMessage(
        "Thank you, " + name +
        "! Your message has been received successfully.",
        "success"
    );

    // Reset form
    contactForm.reset();

});


// Function to display form messages

function showFormMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = "form-message " + type;

}

// ==================================
// ADVANCED SCROLL FUNCTIONALITY
// ==================================

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

// Update scroll progress and back-to-top button
function handleScroll() {
    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    scrollProgress.style.width = progress + "%";

    // Show button after scrolling 300px
    if (scrollTop > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Back to top action
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==================================
// ACTIVE NAVIGATION ON SCROLL
// ==================================

const pageSections = document.querySelectorAll(
    "#home, #about, #projects, #contact"
);

const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navigationLinks.forEach((link) => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );
                });
            }
        });
    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);

pageSections.forEach((section) => {
    sectionObserver.observe(section);
});

// ==================================
// REVEAL ELEMENTS ON SCROLL
// ==================================

const revealElements = document.querySelectorAll(
    "#about .section-heading, " +
    "#about .about-container, " +
    "#projects .section-heading, " +
    "#projects .project-card, " +
    "#contact .section-heading, " +
    "#contact .contact-container"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});