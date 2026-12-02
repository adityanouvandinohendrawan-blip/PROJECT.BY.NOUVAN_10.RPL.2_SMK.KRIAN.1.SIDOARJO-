/* ==========================================
   ADITYA PORTFOLIO - COMPLETE JAVASCRIPT
   FIXED VERSION
========================================== */


/* ==========================================
   1. LANGUAGE SWITCHER
========================================== */

const idBtn = document.getElementById("id-btn");
const enBtn = document.getElementById("en-btn");

/**
 * @param {"id" | "en"} language
 */
function changeLanguage(language) {

    document.querySelectorAll("[data-id][data-en]").forEach(element => {

        const translation = element.getAttribute("data-" + language);

        if (translation !== null) {
            element.textContent = translation;
        }

    });

    idBtn.classList.toggle("active", language === "id");
    enBtn.classList.toggle("active", language === "en");

    document.documentElement.lang = language;

    try {
        localStorage.setItem("portfolio-language", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }

    restartTyping();
}

idBtn.addEventListener("click", () => {
    changeLanguage("id");
});

enBtn.addEventListener("click", () => {
    changeLanguage("en");
});


/* LOAD SAVED LANGUAGE */

let savedLanguage = "id";

try {
    savedLanguage =
        localStorage.getItem("portfolio-language") || "id";
} catch (error) {
    savedLanguage = "id";
}

if (savedLanguage !== "en" && savedLanguage !== "id") {
    savedLanguage = "id";
}


/* ==========================================
   2. TYPING TEXT ANIMATION
========================================== */

const typingText = document.querySelector(".typing-text");

const words = {
    id: [
        "Content Creator",
        "Video Editor",
        "Pelajar Kreatif",
        "Fotografer",
        "Videografer"
    ],

    en: [
        "Content Creator",
        "Video Editor",
        "Creative Student",
        "Photographer",
        "Videographer"
    ]
};

let wordIndex = 0;
let charIndex = 0;
let deleting = false;
let typingTimer = null;

function typeEffect() {

    const language = document.documentElement.lang || "id";

    const currentWords = words[language];
    const currentWord = currentWords[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1300;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % currentWords.length;

        speed = 400;

    }

    typingTimer = setTimeout(typeEffect, speed);
}

function restartTyping() {

    clearTimeout(typingTimer);

    wordIndex = 0;
    charIndex = 0;
    deleting = false;

    typingText.textContent = "";

    typeEffect();
}


/* ==========================================
   3. MOBILE MENU
========================================== */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuIcon.classList.toggle("bx-menu", !isOpen);
    menuIcon.classList.toggle("bx-x", isOpen);

});

function closeMenu() {

    navbar.classList.remove("active");

    menuIcon.classList.add("bx-menu");
    menuIcon.classList.remove("bx-x");

}

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


/* ==========================================
   4. SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* ==========================================
   5. ACTIVE NAVBAR ON SCROLL
========================================== */

const sections = document.querySelectorAll("main section");

const navLinks = document.querySelectorAll(".navbar a");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


/* ==========================================
   6. GALLERY LIGHTBOX
========================================== */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const lightboxClose = document.getElementById("lightbox-close");


galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const image = item.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


/* CLOSE LIGHTBOX WITH ESCAPE */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


/* ==========================================
   7. CURRENT YEAR
========================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==========================================
   8. CLOSE MOBILE MENU WHEN SCROLLING
========================================== */

window.addEventListener("scroll", () => {

    if (navbar.classList.contains("active")) {
        closeMenu();
    }

});


/* ==========================================
   9. INITIALIZE WEBSITE
========================================== */

changeLanguage(savedLanguage);

updateActiveNavigation();
                          
