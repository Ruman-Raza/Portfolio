
// ===============================
// MOBILE NAVBAR
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

    });

    // CLOSE MENU AFTER CLICKING LINK

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}


// ===============================
// TYPING ANIMATION
// ===============================

const typingText = document.getElementById("typing");

if (typingText) {

    const words = [
        "Data Scientist",
        "Data Engineer",
        "Data Science Enthusiast"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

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
            speed = 1500;

        }

        else if (deleting && charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}
