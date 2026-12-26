/* ============================================
   MOBILE MENU
============================================ */

const navMenu = document.getElementById("nav-menu");
const menuToggle = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const navLinks = document.querySelectorAll(".nav-link");


menuToggle.addEventListener("click", () => {

    navMenu.classList.add("show");

});


closeMenu.addEventListener("click", () => {

    navMenu.classList.remove("show");

});


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});


/* ============================================
   STICKY HEADER
============================================ */

const header = document.getElementById("header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* ============================================
   ACTIVE NAVIGATION
============================================ */

const sections = document.querySelectorAll("section[id]");


function updateActiveNavigation() {

    const scrollPosition = window.scrollY + 150;


    sections.forEach((section) => {

        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");


        if (
            scrollPosition >= top &&
            scrollPosition < top + height
        ) {

            navLinks.forEach((link) => {

                link.classList.remove("active");

            });


            const activeLink =
                document.querySelector(
                    `.nav-link[href="#${id}"]`
                );


            if (activeLink) {

                activeLink.classList.add("active");

            }

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* ============================================
   CONTACT FORM
============================================ */

const contactForm =
    document.getElementById("contact-form");

const formMessage =
    document.getElementById("form-message");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        formMessage.textContent =
            "Please fill in all the fields.";

        formMessage.style.color = "#dc2626";

        return;

    }


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "#dc2626";

        return;

    }


    formMessage.textContent =
        "Thank you! Your message has been validated successfully.";

    formMessage.style.color = "#0f766e";


    contactForm.reset();

});


/* ============================================
   BACK TO TOP
============================================ */

const backToTop =
    document.querySelector(
        '.footer-bottom a[href="#home"]'
    );


if (backToTop) {

    backToTop.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}