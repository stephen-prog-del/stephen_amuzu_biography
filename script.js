
// =========================================
// MOBILE NAVIGATION MENU
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    // OPEN AND CLOSE THE MENU

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // CLOSE MENU AFTER CLICKING A LINK

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // CLOSE MENU WHEN RESIZING TO DESKTOP

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}



// =========================================
// BACK TO TOP BUTTON
// =========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // CHECK SCROLL POSITION

    function toggleBackToTop() {

        if (window.scrollY > 350) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }


    // CHECK WHEN THE PAGE IS SCROLLED

    window.addEventListener("scroll", toggleBackToTop);


    // CHECK WHEN THE PAGE LOADS

    toggleBackToTop();


    // RETURN TO THE TOP WHEN CLICKED

    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



// =========================================
// DARK AND LIGHT MODE
// =========================================

const themeToggle = document.getElementById("themeToggle");


// GET THE PREVIOUSLY SAVED THEME

const savedTheme = localStorage.getItem("preferredTheme") || "light";


// APPLY THE SAVED THEME

document.documentElement.setAttribute("data-theme", savedTheme);


// UPDATE THE THEME BUTTON

function updateThemeButton(theme) {

    if (!themeToggle) return;

    if (theme === "dark") {

        themeToggle.textContent = "☀️ Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// DISPLAY THE CORRECT BUTTON TEXT

updateThemeButton(savedTheme);


// SWITCH BETWEEN DARK AND LIGHT MODE

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme") || "light";


        const newTheme =
            currentTheme === "dark" ? "light" : "dark";


        // APPLY THE NEW THEME

        document.documentElement.setAttribute("data-theme", newTheme);


        // REMEMBER THE USER'S CHOICE

        localStorage.setItem("preferredTheme", newTheme);


        // UPDATE THE BUTTON TEXT

        updateThemeButton(newTheme);

    });

}
