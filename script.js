
// Select navigation elements
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const links = document.querySelectorAll(".nav-links a");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Active navigation link
links.forEach(link => {
    link.addEventListener("click", () => {

        links.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        // Close mobile menu
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Close menu using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
    }
});


// ==============================
// PROFESSIONAL TYPING ANIMATION
// ==============================

const typingText = document.getElementById("typing-text");

const roles = [
    "Data Analyst",
    "Python Developer",
    "Data Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let typingSpeed = isDeleting ? 50 : 100;

    // Pause after completing a word
    if (!isDeleting &&
        charIndex === currentRole.length) {

        typingSpeed = 1800;
        isDeleting = true;

    }

    // Move to the next professional role
    else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        typingSpeed = 400;

    }

    setTimeout(typeRole, typingSpeed);

}

// Start animation
if (typingText &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

    typingText.textContent = "";
    typeRole();

}



// ==============================
// PREMIUM SCROLL REVEAL ANIMATION
// ==============================

const revealElements =
    document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window &&
    !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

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

    revealElements.forEach(element => {

        element.classList.add("reveal-pending");

        revealObserver.observe(element);

    });

}



// ==============================
// PROJECT CATEGORY FILTERING
// ==============================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove previous active filter

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute(
                "aria-pressed", "false"
            );

        });

        // Activate selected filter

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed", "true"
        );

        const selectedFilter =
            button.dataset.filter;

        // Filter project cards

        projectCards.forEach(card => {

            const categories =
                card.dataset.category.split(" ");

            const shouldShow =
                selectedFilter === "all" ||
                categories.includes(selectedFilter);

            card.hidden = !shouldShow;

            if (shouldShow) {

                card.classList.add("visible");

            }

        });

    });

});


// ==============================
// PROJECT GITHUB LINKS
// ==============================

const repositoryLinks =
    document.querySelectorAll(".project-link");

repositoryLinks.forEach(link => {

    const repository = link.dataset.repo.trim();

    if (repository.startsWith("https://github.com/")) {

        link.href = repository;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.removeAttribute("aria-disabled");

    }

});


 
// ==============================
// DASHBOARD PROJECT LINKS
// ==============================

const dashboardLinks =
    document.querySelectorAll(".dashboard-link");

dashboardLinks.forEach(link => {

    const url = link.dataset.url.trim();

    if (url.startsWith("https://")) {

        link.href = url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.removeAttribute("aria-disabled");

    }

});



// ==============================
// CONTACT FORM FUNCTIONALITY
// ==============================

const contactForm =
    document.getElementById("contact-form");

const sendMessageBtn =
    document.getElementById("send-message-btn");

const formStatus =
    document.getElementById("form-status");


if (contactForm && sendMessageBtn && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        formStatus.textContent = "";
        formStatus.className = "form-status";

        if (!contactForm.reportValidity()) {
            return;
        }


        // Check Formspree Configuration

        if (contactForm.action.includes("YOUR_FORM_ID")) {

            formStatus.textContent =
                "Contact form is not configured yet. Please connect Formspree.";

            formStatus.classList.add("error");

            return;

        }


        // Loading State

        sendMessageBtn.disabled = true;

        sendMessageBtn.innerHTML = `
            <i class="fa-solid fa-spinner fa-spin"></i>
            <span>Sending Message...</span>
        `;


        try {

            const formData = new FormData(contactForm);

            const response = await fetch(contactForm.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });


            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your message has been submitted successfully.";

                formStatus.classList.add("success");

                contactForm.reset();

            } else {

                formStatus.textContent =
                    "Unable to send your message. Please try again.";

                formStatus.classList.add("error");

            }

        } catch (error) {

            formStatus.textContent =
                "Network error. Please check your connection and try again.";

            formStatus.classList.add("error");

        } finally {

            sendMessageBtn.disabled = false;

            sendMessageBtn.innerHTML = `
                <span>Send Message</span>
                <i class="fa-solid fa-paper-plane"></i>
            `;

        }

    });

}



// ==============================
// AUTOMATIC COPYRIGHT YEAR
// ==============================

const copyrightYear =
    document.getElementById("copyright-year");

if (copyrightYear) {

    copyrightYear.textContent =
        new Date().getFullYear();

}


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTopButton =
    document.getElementById("back-to-top");

if (backToTopButton) {

    function updateBackToTop() {

        backToTopButton.hidden =
            window.scrollY <= 400;

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    backToTopButton.addEventListener("click", () => {

        const prefersReducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion
                ? "instant"
                : "smooth"

        });

    });

}


// ==============================
// ACTIVE NAVIGATION ON SCROLL
// ==============================

const portfolioSections =
    document.querySelectorAll("main section[id]");

const portfolioNavLinks =
    document.querySelectorAll(".nav-links a");


function updateActiveNavigation() {

    let currentSection = "";

    portfolioSections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= 180) {

            currentSection = section.id;

        }

    });

    portfolioNavLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") ===
            "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateActiveNavigation
);

updateActiveNavigation();

