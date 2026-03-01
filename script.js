// script.js

// --- 1. Loader ---
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }, 1500); // 1.5s delay to show the "ink splash" effect
});

// --- 2. Scroll Progress Bar ---
const progressBar = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
    let scrollTop = window.scrollY;
    let docHeight = document.documentElement.scrollHeight - window.innerHeight;
    let scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + "%";
});

// --- 3. Navbar Scroll Effect & Hamburger Menu ---
const navbar = document.getElementById("navbar");
const hamburger = document.querySelector(".hamburger");
const navLinksUl = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

hamburger.addEventListener("click", () => {
    navLinksUl.classList.toggle("active");
    // Toggle icon
    const icon = hamburger.querySelector("i");
    if (navLinksUl.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinksUl.classList.remove("active");
        const icon = hamburger.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    });
});

// --- 4. Scroll Reveal Animations (Intersection Observer) ---
const revealElements = document.querySelectorAll(".reveal-section");

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // Optional: animate only once
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// --- 5. Gallery Filter ---
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove("active"));
        // Add active class to clicked
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");

        galleryItems.forEach(item => {
            if (filterValue === "all" || item.classList.contains(filterValue)) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});

// --- 6. Sound Effect on Buttons ---
function playClickSound() {
    // Adding minor error handling in case audio acts up due to browser policies
    const sound = document.getElementById("click-sound");
    if(sound) {
        sound.currentTime = 0;
        sound.play().catch(err => console.log("Audio autoplay prevented"));
    }
}

// Attach sound effect to all forms of buttons
const buttons = document.querySelectorAll('button, .btn-primary, .btn-outline');
buttons.forEach(btn => {
    btn.addEventListener('click', playClickSound);
});

// Prevent form default submission for demo
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = "Sent Successfully!";
    btn.style.background = "green";
    setTimeout(() => {
        e.target.reset();
        btn.innerText = originalText;
        btn.style.background = ""; // reset to CSS defined
    }, 3000);
});
