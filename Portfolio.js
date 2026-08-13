// ============================================
// PROFESSIONAL PORTFOLIO - APP.JS
// Vanilla JavaScript
// ============================================


// ============================================
// 1. DOM ELEMENTS
// ============================================

const body = document.body;

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const backTop = document.getElementById("backTop");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");

const yearElement = document.getElementById("year");


// ============================================
// 2. DARK / LIGHT MODE
// ============================================

// Get previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
    body.dataset.theme = savedTheme;
}

// Set initial theme icon
if (themeToggle) {
    themeToggle.textContent =
        body.dataset.theme === "dark" ? "☀" : "☾";
}


// Theme toggle
if (themeToggle) {
    themeToggle.addEventListener("click", () => {

        const isDark =
            body.dataset.theme !== "dark";

        if (isDark) {
            body.dataset.theme = "dark";
            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

            themeToggle.textContent = "☀";
        } else {
            body.dataset.theme = "light";
            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

            themeToggle.textContent = "☾";
        }
    });
}


// ============================================
// 3. MOBILE NAVIGATION
// ============================================

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });


    // Close mobile menu after clicking a link
    const navigationItems =
        navLinks.querySelectorAll("a");

    navigationItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });
}


// ============================================
// 4. PLACEHOLDER LINKS
// ============================================

// These links are intentionally placeholders.
// They should be replaced with real GitHub,
// LinkedIn, or project URLs later.

const placeholderLinks =
    document.querySelectorAll("[data-placeholder]");

placeholderLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        alert(
            "Demo placeholder: Replace this link with your real GitHub, LinkedIn, or project URL."
        );

    });

});


// ============================================
// 5. PROJECT FILTERING
// ============================================

const filterButtons =
    document.querySelectorAll(".filter");

const projectCards =
    document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        const selectedCategory =
            button.dataset.filter;


        projectCards.forEach(project => {

            const projectCategory =
                project.dataset.category;


            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {

                project.style.display = "";

            } else {

                project.style.display = "none";

            }

        });

    });

});


// ============================================
// 6. PROJECT DETAILS
// ============================================

const projectDescriptions = {

    "Battle Ground Arena Dashboard":
        "A Java-based gamer leaderboard system demonstrating hash tables, heap sort, linked lists, stacks, priority queues, file handling, player management, and menu-driven interaction.",

    "Electronic Components Explorer":
        "A responsive educational website for learning electronic devices and components through structured information, practical applications, functions, and interactive cards.",

    "Demand Forecasting & Inventory Optimization":
        "A machine-learning project concept that forecasts product demand and supports inventory decisions using regression models, evaluation metrics, and visual analysis.",

    "Recipe Finder":
        "A recipe discovery interface demonstrating search functionality, reusable UI patterns, asynchronous data retrieval, and responsive result presentation.",

    "Digital Communication Channel Equalizer":
        "A communication-system simulation involving BPSK and QPSK symbols, multipath FIR channel distortion, inter-symbol interference, and equalization concepts.",

    "Smart Agriculture Recommendation Dashboard":
        "An interactive dashboard concept that combines user field information with recommendation cards and simple visual graphics to make agricultural guidance easier to understand."

};


// Open project modal
const detailButtons =
    document.querySelectorAll(".details-btn");


detailButtons.forEach(button => {

    button.addEventListener("click", () => {

        const projectName =
            button.dataset.project;

        modalTitle.textContent =
            projectName;

        modalText.textContent =
            projectDescriptions[projectName] ||
            "Project details are available in the project card.";

        projectModal.classList.add("open");

        projectModal.setAttribute(
            "aria-hidden",
            "false"
        );

    });

});


// Close modal
function closeProjectModal() {

    projectModal.classList.remove("open");

    projectModal.setAttribute(
        "aria-hidden",
        "true"
    );
}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeProjectModal
    );

}


// Close when clicking outside modal
if (projectModal) {

    projectModal.addEventListener(
        "click",
        event => {

            if (event.target === projectModal) {

                closeProjectModal();

            }

        }
    );

}


// ============================================
// 7. ESCAPE KEY
// ============================================

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            if (
                projectModal &&
                projectModal.classList.contains("open")
            ) {

                closeProjectModal();

            }

        }

    }
);


// ============================================
// 8. CONTACT FORM VALIDATION
// ============================================

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document.getElementById("name")
                    .value.trim();

            const email =
                document.getElementById("email")
                    .value.trim();

            const subject =
                document.getElementById("subject")
                    .value.trim();

            const message =
                document.getElementById("message")
                    .value.trim();


            // Check empty fields
            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;
            }


            // Validate email
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                formStatus.textContent =
                    "Please enter a valid email address.";

                return;
            }


            // Demo portfolio email
            const recipient =
                "arjun.kumar@example.com";


            const encodedSubject =
                encodeURIComponent(subject);


            const encodedBody =
                encodeURIComponent(
                    `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `${message}`
                );


            // Open user's email application
            window.location.href =
                `mailto:${recipient}` +
                `?subject=${encodedSubject}` +
                `&body=${encodedBody}`;


            formStatus.textContent =
                "Opening your email client...";

        }
    );

}


// ============================================
// 9. SCROLL REVEAL ANIMATION
// ============================================

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ============================================
// 10. BACK TO TOP BUTTON
// ============================================

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            backTop.classList.add("show");

        } else {

            backTop.classList.remove("show");

        }

    }
);


if (backTop) {

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


// ============================================
// 11. DYNAMIC FOOTER YEAR
// ============================================

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


// ============================================
// 12. ACCESSIBILITY
// ============================================

// Prevent focus issues when modal is closed
if (projectModal) {

    projectModal.addEventListener(
        "transitionend",
        () => {

            if (
                !projectModal.classList.contains("open")
            ) {

                modalClose.blur();

            }

        }
    );

}


// ============================================
// 13. INITIALIZATION MESSAGE
// ============================================

console.log(
    "Professional Portfolio loaded successfully."
);