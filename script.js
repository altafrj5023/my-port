/* ================= LOADER ================= */

let percent = 0;

const percentText = document.getElementById("loaderPercent");
const loader = document.getElementById("loader");

const loaderTimer = setInterval(() => {

    percent++;

    if (percentText) {
        percentText.textContent = percent + "%";
    }

    if (percent >= 100) {

        clearInterval(loaderTimer);

        setTimeout(() => {

            if (loader) {
                loader.style.opacity = "0";

                setTimeout(() => {
                    loader.style.display = "none";
                }, 800);
            }

        }, 300);
    }

}, 18);


/* ================= TYPING ================= */

const words = [
    "BCA STUDENT",
    "WEB DEVELOPER",
    "SOFTWARE DEVELOPER",
    "TECH EXPLORER",
    "CREATIVE CODER"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    const word = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            word.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === word.length) {

            deleting = true;

            setTimeout(typeEffect, 1300);

            return;
        }

    } else {

        typing.textContent =
            word.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 45 : 90
    );
}

typeEffect();


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document
        .querySelectorAll(".nav-links a")
        .forEach(link => {

            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });

        });
}


/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(".reveal");

function reveal() {

    revealElements.forEach(element => {

        const position =
            element.getBoundingClientRect().top;

        if (position < window.innerHeight - 80) {
            element.classList.add("active");
        }

    });
}

window.addEventListener("scroll", reveal);

reveal();


/* ================= CUSTOM CURSOR ================= */

const cursor =
    document.querySelector(".cursor");

const cursorDot =
    document.querySelector(".cursor-dot");

document.addEventListener("mousemove", event => {

    if (cursor) {

        cursor.style.left =
            event.clientX + "px";

        cursor.style.top =
            event.clientY + "px";
    }

    if (cursorDot) {

        cursorDot.style.left =
            event.clientX + "px";

        cursorDot.style.top =
            event.clientY + "px";
    }

});


/* ================= PARTICLES ================= */

const canvas =
    document.getElementById("particles");

if (canvas) {

    const ctx =
        canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;
    }

    resizeCanvas();

    window.addEventListener(
        "resize",
        resizeCanvas
    );


    for (let i = 0; i < 90; i++) {

        particles.push({

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            size:
                Math.random() * 1.8 + .4,

            speedX:
                (Math.random() - .5) * .35,

            speedY:
                (Math.random() - .5) * .35
        });

    }


    function particleAnimation() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        particles.forEach(p => {

            p.x += p.speedX;
            p.y += p.speedY;

            if (
                p.x < 0 ||
                p.x > canvas.width
            ) {
                p.speedX *= -1;
            }

            if (
                p.y < 0 ||
                p.y > canvas.height
            ) {
                p.speedY *= -1;
            }

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "#00ff8870";

            ctx.fill();

        });

        requestAnimationFrame(
            particleAnimation
        );
    }

    particleAnimation();
}


/* ================= PROJECT TILT ================= */

document
    .querySelectorAll(".project")
    .forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const rotateY =
                    (x - rect.width / 2) / 18;

                const rotateX =
                    (rect.height / 2 - y) / 18;

                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-10px)
                    `;
            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


/* =================================================
   CONTACT FORM - FORMSPREE
================================================= */

const contactForm =
    document.getElementById("contactForm");

const sendText =
    document.getElementById("sendText");

const sendLoading =
    document.getElementById("sendLoading");

const formStatus =
    document.getElementById("formStatus");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            /* Loading */

            if (sendText) {
                sendText.style.display = "none";
            }

            if (sendLoading) {
                sendLoading.style.display = "inline";
            }

            if (formStatus) {
                formStatus.textContent = "";
                formStatus.className = "";
            }


            const formData =
                new FormData(contactForm);


            try {

                /*
                 * Formspree URL is taken
                 * directly from index.html
                 */

                const response =
                    await fetch(
                        contactForm.action,
                        {
                            method: "POST",

                            body: formData,

                            headers: {
                                "Accept":
                                    "application/json"
                            }
                        }
                    );


                if (response.ok) {

                    /* SUCCESS */

                    if (formStatus) {

                        formStatus.textContent =
                            "✓ Message sent successfully!";

                        formStatus.className =
                            "success";
                    }

                    contactForm.reset();


                } else {

                    /* ERROR */

                    const data =
                        await response.json()
                        .catch(() => null);

                    let message =
                        "✕ Message could not be sent.";

                    if (
                        data &&
                        data.errors &&
                        data.errors.length
                    ) {

                        message =
                            "✕ " +
                            data.errors
                                .map(error =>
                                    error.message
                                )
                                .join(", ");
                    }

                    if (formStatus) {

                        formStatus.textContent =
                            message;

                        formStatus.className =
                            "error";
                    }
                }


            } catch (error) {

                if (formStatus) {

                    formStatus.textContent =
                        "✕ Network error. Please try again.";

                    formStatus.className =
                        "error";
                }
            }


            /* Stop Loading */

            if (sendText) {
                sendText.style.display = "inline";
            }

            if (sendLoading) {
                sendLoading.style.display = "none";
            }

        }
    );
}