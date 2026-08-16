
/* =========================================================
   HORMUUD WEBSITE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const header = document.querySelector("header");
    const nav = document.querySelector("header ul");
    const icons = document.querySelector(".two-icones");

    // Create mobile menu button
    const menuBtn = document.createElement("i");

    menuBtn.className = "fa-solid fa-bars mobile-menu";
    menuBtn.setAttribute("aria-label", "Open menu");

    if (header && nav) {
        header.insertBefore(menuBtn, icons);

        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("show-menu");
            menuBtn.classList.toggle("fa-xmark");
            menuBtn.classList.toggle("fa-bars");
        });
    }


    /* =====================================================
       CLOSE MOBILE MENU WHEN LINK IS CLICKED
    ===================================================== */

    const navItems = document.querySelectorAll("header ul li");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            nav.classList.remove("show-menu");

            menuBtn.classList.remove("fa-xmark");
            menuBtn.classList.add("fa-bars");
        });
    });


    /* =====================================================
       HEADER SHADOW ON SCROLL
    ===================================================== */

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });


    /* =====================================================
       SMOOTH SCROLL FOR NAVIGATION
    ===================================================== */

    const sections = document.querySelectorAll("section, .customer, .last, footer");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            const text = item.textContent.trim().toLowerCase();

            let target = null;

            if (text === "home") {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
                return;
            }

            if (text === "person") {
                target = document.querySelector(".customer");
            }

            if (text === "who we are") {
                target = document.querySelector(".anfac");
            }

            if (text === "bussines" || text === "business") {
                target = document.querySelector(".all");
            }

            if (text === "media") {
                target = document.querySelector(".last");
            }

            if (text === "contact") {
                target = document.querySelector("footer");
            }

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            navItems.forEach(navItem => {
                navItem.classList.remove("active");
            });

            item.classList.add("active");

        });

    });


    /* =====================================================
       GET IT NOW BUTTON
    ===================================================== */

    const heroButton = document.querySelector(".hero-section .btn1");

    if (heroButton) {

        heroButton.addEventListener("click", () => {

            const pricingSection = document.querySelector(".t-boxes");

            if (pricingSection) {
                pricingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }


    /* =====================================================
       GET STARTED NOW BUTTON
    ===================================================== */

    const startButton = document.querySelector(".text1 .btn1");

    if (startButton) {

        startButton.addEventListener("click", () => {

            const products = document.querySelector(".container");

            if (products) {
                products.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        });

    }


    /* =====================================================
       RECHARGE BUTTONS
    ===================================================== */

    const rechargeButtons = document.querySelectorAll(
        ".box-1 > button, .box-2 > button"
    );

    rechargeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".box-1, .box-2");

            const price = card.querySelector("h6 + p, .positon + p");

            let packagePrice = "";

            if (price) {
                packagePrice = price.textContent.trim();
            }

            alert(
                `You selected ${packagePrice}.\n\nRecharge service will be available soon.`
            );

        });

    });


    /* =====================================================
       MYSMS BUTTON
    ===================================================== */

    const smsButton = document.querySelector(".r button");

    if (smsButton) {

        smsButton.addEventListener("click", () => {

            alert(
                "Welcome to MySMS!\n\nYour free trial request has been received."
            );

        });

    }


    /* =====================================================
       BLOG READ MORE
    ===================================================== */

    const readMoreButtons = document.querySelectorAll(".read h5");

    readMoreButtons.forEach(button => {

        button.style.cursor = "pointer";

        button.addEventListener("click", () => {

            const card = button.closest(".read");
            const title = card.querySelector("h4");

            if (title) {
                alert(
                    `Opening article:\n\n${title.textContent}`
                );
            }

        });

    });


    /* =====================================================
       NEWSLETTER
    ===================================================== */

    const newsletterInput = document.querySelector(
        '.labo input[type="email"]'
    );

    const newsletterButton = document.querySelector(".labo button");

    if (newsletterButton && newsletterInput) {

        newsletterButton.addEventListener("click", () => {

            const email = newsletterInput.value.trim();

            if (email === "") {

                alert("Please enter your email address.");

                newsletterInput.focus();

                return;
            }

            // Simple email validation
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                newsletterInput.focus();

                return;
            }

            alert(
                "Thank you!\n\nYou have successfully subscribed to our newsletter."
            );

            newsletterInput.value = "";

        });

    }


    /* =====================================================
       HEART ICON
    ===================================================== */

    const heartIcon = document.querySelector(
        ".two-icones .fa-heart"
    );

    if (heartIcon) {

        heartIcon.addEventListener("click", () => {

            heartIcon.classList.toggle("fa-regular");
            heartIcon.classList.toggle("fa-solid");

            if (heartIcon.classList.contains("fa-solid")) {
                heartIcon.style.color = "#00a651";
            } else {
                heartIcon.style.color = "";
            }

        });

    }


    /* =====================================================
       BAG ICON
    ===================================================== */

    const bagIcon = document.querySelector(
        ".two-icones .fa-bag-shopping"
    );

    if (bagIcon) {

        bagIcon.addEventListener("click", () => {

            alert(
                "Your bag is currently empty."
            );

        });

    }


    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    const animatedElements = document.querySelectorAll(
        ".box, .sec1, .box1, .box2, .box4, .box-1, .box-2, .read"
    );

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach(element => {

        element.classList.add("hidden");

        observer.observe(element);

    });


    /* =====================================================
       PACKAGE CARD CLICK
    ===================================================== */

    const packageCards = document.querySelectorAll(
        ".box-1, .box-2"
    );

    packageCards.forEach(card => {

        card.addEventListener("click", event => {

            // Don't trigger when clicking the button
            if (event.target.tagName === "BUTTON") {
                return;
            }

            packageCards.forEach(item => {
                item.classList.remove("selected");
            });

            card.classList.add("selected");

        });

    });


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const copyright = document.querySelector(".copy");

    if (copyright) {

        copyright.innerHTML =
            `Hormuud.com © ${new Date().getFullYear()} All Rights Reserved.`;

    }

});

