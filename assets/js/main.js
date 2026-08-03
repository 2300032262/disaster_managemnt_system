/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  main.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const body = document.body;

const header = document.querySelector(".header");

const preloader = document.getElementById("preloader");

const progressBar = document.getElementById("progressBar");

const scrollTopBtn = document.querySelector(".scroll-top");

const mobileMenuBtn = document.querySelector(".mobile-menu");

const navLinks = document.querySelector(".nav-links");

const darkModeBtn = document.getElementById("darkModeToggle") || document.getElementById("themeToggle");

/*=========================================================
    PRELOADER
=========================================================*/

window.addEventListener("load", () => {

    if (!preloader) return;

    preloader.classList.add("hide");

    setTimeout(() => {

        preloader.style.display = "none";

    }, 500);

});

/*=========================================================
    SCROLL PROGRESS BAR
=========================================================*/

function updateProgressBar() {

    if (!progressBar) return;

    const scrollTop =
        document.documentElement.scrollTop ||
        document.body.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", updateProgressBar);

/*=========================================================
    STICKY HEADER
=========================================================*/

function stickyHeader() {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

}

window.addEventListener("scroll", stickyHeader);

/*=========================================================
    MOBILE MENU
=========================================================*/

if (mobileMenuBtn && navLinks) {

    mobileMenuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        mobileMenuBtn.classList.toggle("active");

    });

}

/* Close menu when a link is clicked */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {

            navLinks.classList.remove("active");

        }

        if (mobileMenuBtn) {

            mobileMenuBtn.classList.remove("active");

        }

    });

});

/*=========================================================
    SCROLL TO TOP
=========================================================*/

function toggleScrollButton() {

    if (!scrollTopBtn) return;

    if (window.scrollY > 400) {

        scrollTopBtn.classList.add("show");
        scrollTopBtn.classList.remove("hide");

    } else {

        scrollTopBtn.classList.remove("show");
        scrollTopBtn.classList.add("hide");

    }

}

window.addEventListener("scroll", toggleScrollButton);

if (scrollTopBtn) {

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*=========================================================
    DARK MODE
=========================================================*/

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        body.classList.add("dark");

    }

}

loadTheme();

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", () => {

        body.classList.toggle("dark");

        const currentTheme =
            body.classList.contains("dark")
                ? "dark"
                : "light";

        localStorage.setItem("theme", currentTheme);

    });

}

/*=========================================================
    ACTIVE NAVIGATION
=========================================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

function highlightNavigation() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", highlightNavigation);

/*=========================================================
    WINDOW RESIZE
=========================================================*/

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        navLinks?.classList.remove("active");

        mobileMenuBtn?.classList.remove("active");

    }

});

/*=========================================================
    END OF PART 1
=========================================================*/

/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  main.js - PART 2A
=========================================================*/

"use strict";

/*=========================================================
    SCROLL REVEAL
=========================================================*/

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/*=========================================================
    COUNTER ANIMATION
=========================================================*/

const counters = document.querySelectorAll("[data-counter]");

let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    counters.forEach(counter => {

        const target = Number(counter.dataset.counter);

        const duration = 2000;

        const step = target / (duration / 16);

        let current = 0;

        function updateCounter() {

            current += step;

            if (current >= target) {

                counter.textContent =
                    target.toLocaleString();

                return;

            }

            counter.textContent =
                Math.floor(current).toLocaleString();

            requestAnimationFrame(updateCounter);

        }

        updateCounter();

    });

    counterStarted = true;

}

const statsSection = document.querySelector(".statistics");

if (statsSection) {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounters();

                    observer.disconnect();

                }

            });

        },

        {
            threshold:0.3
        }

    );

    observer.observe(statsSection);

}

/*=========================================================
    FAQ ACCORDION
=========================================================*/

const accordionItems =
    document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {

    const header =
        item.querySelector(".accordion-header");

    if (!header) return;

    header.addEventListener("click", () => {

        accordionItems.forEach(other => {

            if (other !== item) {

                other.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*=========================================================
    SIMPLE FAQ VERSION
=========================================================*/

const faqItems =
    document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const title = item.querySelector("h3");

    const answer = item.querySelector("p");

    if (!title || !answer) return;

    answer.style.display = "none";

    title.style.cursor = "pointer";

    title.addEventListener("click", () => {

        const visible =
            answer.style.display === "block";

        faqItems.forEach(f => {

            const p = f.querySelector("p");

            if (p) p.style.display = "none";

        });

        answer.style.display =
            visible ? "none" : "block";

    });

});

/*=========================================================
    END OF PART 2A
=========================================================*/

/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  main.js - PART 2B
=========================================================*/

"use strict";

/*=========================================================
    TABS
=========================================================*/

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.tab;

        tabButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        tabContents.forEach(content =>
            content.classList.remove("active")
        );

        button.classList.add("active");

        const activeContent =
            document.getElementById(target);

        if (activeContent) {

            activeContent.classList.add("active");

        }

    });

});

/*=========================================================
    MODAL
=========================================================*/

const modal = document.querySelector(".modal");

const openModalButtons =
    document.querySelectorAll("[data-open-modal]");

const closeModalButtons =
    document.querySelectorAll(".modal-close");

openModalButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (modal) {

            modal.classList.add("show");

            document.body.style.overflow = "hidden";

        }

    });

});

closeModalButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (modal) {

            modal.classList.remove("show");

            document.body.style.overflow = "";

        }

    });

});

window.addEventListener("click", e => {

    if (e.target === modal) {

        modal.classList.remove("show");

        document.body.style.overflow = "";

    }

});

/*=========================================================
    TOAST NOTIFICATION
=========================================================*/

function showToast(message = "Success!", type = "success") {

    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;

    toast.innerHTML = `

        <strong>${type.toUpperCase()}</strong>

        <p>${message}</p>

    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {

        toast.classList.add("show");

    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 400);

    }, 3000);

}

window.showToast = showToast;

/*=========================================================
    LAZY IMAGE LOADING
=========================================================*/

const lazyImages =
    document.querySelectorAll("img[data-src]");

if ("IntersectionObserver" in window) {

    const imageObserver =
        new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const image = entry.target;

                image.src = image.dataset.src;

                image.removeAttribute("data-src");

                image.onload = () => {

                    image.classList.add("loaded");

                };

                observer.unobserve(image);

            });

        });

    lazyImages.forEach(img => {

        imageObserver.observe(img);

    });

}

/*=========================================================
    GENERAL INTERSECTION OBSERVER
=========================================================*/

const animatedElements =
    document.querySelectorAll(".animate-on-scroll");

const animationObserver =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    }, {

        threshold:0.2

    });

animatedElements.forEach(element => {

    animationObserver.observe(element);

});

/*=========================================================
    AUTO CLOSE MOBILE MENU
=========================================================*/

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        document
            .querySelector(".nav-links")
            ?.classList.remove("active");

        document
            .querySelector(".mobile-menu")
            ?.classList.remove("active");

    });

});

/*=========================================================
    END OF PART 2B
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  main.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
     CONTACT FORM VALIDATION
     =========================================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name =
            this.querySelector("[name='name']")?.value.trim();

        const email =
            this.querySelector("[name='email']")?.value.trim();

        const phone =
            this.querySelector("[name='phone']")?.value.trim();

        const subject =
            this.querySelector("[name='subject']")?.value.trim();

        const message =
            this.querySelector("[name='message']")?.value.trim();

        if (!name || !email || !message) {

            showToast("Please fill all fields.", "danger");

            return;

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            showToast("Invalid email address.", "warning");

            return;

        }

        try {

            fetch("/api/contact", {

                method: "POST",

                headers: { "Content-Type": "application/json" },

                body: JSON.stringify({ name, email, phone, subject, message })

            })
                .then(response => response.json())
                .then(data => {

                    if (data.success) {

                        showToast("Message sent successfully!", "success");

                        this.reset();

                    } else {

                        showToast(data.message || "Failed to send message.", "danger");

                    }

                })
                .catch(() => {

                    showToast("Network error. Please try again.", "danger");

                });

        } catch (error) {

            showToast("Network error. Please try again.", "danger");

        }

    });

}

/*=========================================================
    NEWSLETTER
=========================================================*/

const newsletterForm =
    document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const input =
            this.querySelector("input[type='email']");

        if (!input.value.trim()) {

            showToast("Enter your email.", "warning");

            return;

        }

        try {

            fetch("/api/newsletter", {

                method: "POST",

                headers: { "Content-Type": "application/json" },

                body: JSON.stringify({ email: input.value.trim() })

            })
                .then(response => response.json())
                .then(data => {

                    if (data.success) {

                        showToast("Subscribed Successfully!", "success");

                        input.value = "";

                    } else {

                        showToast(data.message || "Subscription failed.", "danger");

                    }

                })
                .catch(() => {

                    showToast("Network error. Please try again.", "danger");

                });

        } catch (error) {

            showToast("Network error. Please try again.", "danger");

        }

    });

}

/*=========================================================
     DONATION FORM
     =========================================================*/

const donationForm = document.getElementById("donationForm");

if (donationForm) {

    donationForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const fullname =
            this.querySelector("[name='fullname']")?.value.trim();

        const email =
            this.querySelector("[name='email']")?.value.trim();

        const phone =
            this.querySelector("[name='phone']")?.value.trim();

        const amount =
            this.querySelector("[name='amount']")?.value ||
            this.querySelector("input[type='number']")?.value;

        const purpose =
            this.querySelector("[name='purpose']")?.value;

        const message =
            this.querySelector("[name='message']")?.value.trim();

        if (!fullname || !email || !amount || !purpose) {

            showToast("Please fill all required fields.", "danger");

            return;

        }

        try {

            fetch("/api/donate", {

                method: "POST",

                headers: { "Content-Type": "application/json" },

                body: JSON.stringify({ fullname, email, phone, amount, purpose, message })

            })
                .then(response => response.json())
                .then(data => {

                    if (data.success) {

                        showToast("Thank you for your donation!", "success");

                        this.reset();

                    } else {

                        showToast(data.message || "Donation failed.", "danger");

                    }

                })
                .catch(() => {

                    showToast("Network error. Please try again.", "danger");

                });

        } catch (error) {

            showToast("Network error. Please try again.", "danger");

        }

    });

}

/*=========================================================
     VOLUNTEER FORM
     =========================================================*/

const volunteerForm = document.getElementById("volunteerForm");

if (volunteerForm) {

    volunteerForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const fullname =
            this.querySelector("[name='fullname']")?.value.trim();

        const email =
            this.querySelector("[name='email']")?.value.trim();

        const phone =
            this.querySelector("[name='phone']")?.value.trim();

        const city =
            this.querySelector("[name='city']")?.value.trim();

        const role =
            this.querySelector("[name='role']")?.value;

        const experience =
            this.querySelector("[name='experience']")?.value.trim();

        if (!fullname || !email || !phone || !city || !role) {

            showToast("Please fill all required fields.", "danger");

            return;

        }

        try {

            fetch("/api/volunteer", {

                method: "POST",

                headers: { "Content-Type": "application/json" },

                body: JSON.stringify({ fullname, email, phone, city, role, experience })

            })
                .then(response => response.json())
                .then(data => {

                    if (data.success) {

                        showToast("Registration successful!", "success");

                        this.reset();

                    } else {

                        showToast(data.message || "Registration failed.", "danger");

                    }

                })
                .catch(() => {

                    showToast("Network error. Please try again.", "danger");

                });

        } catch (error) {

            showToast("Network error. Please try again.", "danger");

        }

    });

}

/*=========================================================
     SEARCH
=========================================================*/

const searchInput =
    document.getElementById("searchInput");

const searchableCards =
    document.querySelectorAll(".search-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const keyword =
            searchInput.value.toLowerCase();

        searchableCards.forEach(card => {

            const text =
                card.textContent.toLowerCase();

            card.style.display =
                text.includes(keyword)
                    ? ""
                    : "none";

        });

    });

}

/*=========================================================
    WEATHER WIDGET (DEMO)
=========================================================*/

const weatherBox =
    document.getElementById("weatherWidget");

if (weatherBox) {

    const weatherData = {

        city: "Your City",

        temperature: "31°C",

        condition: "Sunny",

        humidity: "65%"

    };

    weatherBox.innerHTML = `

        <h3>${weatherData.city}</h3>

        <h2>${weatherData.temperature}</h2>

        <p>${weatherData.condition}</p>

        <small>Humidity: ${weatherData.humidity}</small>

    `;

}

/*=========================================================
    EMERGENCY ALERT
=========================================================*/

const emergencyButton =
    document.getElementById("emergencyButton");

if (emergencyButton) {

    emergencyButton.addEventListener("click", () => {

        showToast(
            "Emergency Alert Sent!",
            "danger"
        );

        document.body.classList.add("emergency-active");

        setTimeout(() => {

            document.body.classList.remove(
                "emergency-active"
            );

        }, 4000);

    });

}

/*=========================================================
    SAVE USER SETTINGS
=========================================================*/

function saveSetting(key, value) {

    localStorage.setItem(key, value);

}

function loadSetting(key) {

    return localStorage.getItem(key);

}

/*=========================================================
    REMEMBER LAST TAB
=========================================================*/

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        saveSetting(
            "activeTab",
            button.dataset.tab
        );

    });

});

const savedTab = loadSetting("activeTab");

if (savedTab) {

    const savedButton =
        document.querySelector(
            `[data-tab="${savedTab}"]`
        );

    if (savedButton) {

        savedButton.click();

    }

}

/*=========================================================
    ONLINE / OFFLINE STATUS
=========================================================*/

window.addEventListener("online", () => {

    showToast(
        "Internet Connected",
        "success"
    );

});

window.addEventListener("offline", () => {

    showToast(
        "No Internet Connection",
        "warning"
    );

});

/*=========================================================
    COPY TO CLIPBOARD
=========================================================*/

document.querySelectorAll("[data-copy]")

.forEach(button => {

    button.addEventListener("click", () => {

        const value =
            button.dataset.copy;

        navigator.clipboard.writeText(value);

        showToast(
            "Copied to Clipboard",
            "success"
        );

    });

});

/*=========================================================
    END OF PART 3
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  main.js - PART 4 (FINAL)
=========================================================*/

"use strict";

/*=========================================================
    UTILITY FUNCTIONS
=========================================================*/

function addClass(element, className) {
    if (element) element.classList.add(className);
}

function removeClass(element, className) {
    if (element) element.classList.remove(className);
}

function toggleClass(element, className) {
    if (element) element.classList.toggle(className);
}

/*=========================================================
    THEME MANAGER
=========================================================*/

function setTheme(theme) {

    document.body.classList.remove("dark", "light");

    document.body.classList.add(theme);

    localStorage.setItem("theme", theme);

}

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    setTheme(savedTheme);

}

/*=========================================================
    KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener("keydown", function (e) {

    // Alt + H = Home

    if (e.altKey && e.key === "h") {

        window.location.href = "index.html";

    }

    // Alt + T = Scroll Top

    if (e.altKey && e.key === "t") {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

    // Escape = Close Modal

    if (e.key === "Escape") {

        const modal = document.querySelector(".modal");

        if (modal) {

            modal.classList.remove("show");

            document.body.style.overflow = "";

        }

    }

});

/*=========================================================
    PERFORMANCE
=========================================================*/

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        console.log("Resize Finished");

    }, 250);

});

/*=========================================================
    PAGE VISIBILITY
=========================================================*/

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        console.log("User left page");

    } else {

        console.log("User returned");

    }

});

/*=========================================================
    SMOOTH SCROLL LINKS
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target =
            document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*=========================================================
    DISABLE RIGHT CLICK (OPTIONAL)
=========================================================*/

// Uncomment if required

/*
document.addEventListener("contextmenu", function(e){

    e.preventDefault();

});
*/

/*=========================================================
    APP INITIALIZATION
=========================================================*/

function initApplication() {

    console.log("===================================");

    console.log(" Disaster Management System Loaded ");

    console.log(" Version : 1.0.0");

    console.log("===================================");

}

window.addEventListener("load", initApplication);

/*=========================================================
    GLOBAL ERROR HANDLER
=========================================================*/

window.addEventListener("error", function(event){

    console.error("Application Error:");

    console.error(event.message);

});

/*=========================================================
    END OF FILE
=========================================================*/