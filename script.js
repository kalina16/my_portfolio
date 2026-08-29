// ======================================
// KALKIDAN SIYOUM PORTFOLIO
// JAVASCRIPT
// ======================================


// ======================================
// 1. TYPING ANIMATION
// ======================================

const typingElement =
    document.getElementById("typing");


const words = [
    "Full Stack Web Developer",
    "Python Programmer",
    "Web Developer",
    "Problem Solver"
];


let wordIndex = 0;

let letterIndex = 0;

let deleting = false;


function typeText() {

    const currentWord =
        words[wordIndex];


    if (deleting === false) {

        letterIndex++;

        typingElement.textContent =
            currentWord.substring(
                0,
                letterIndex
            );

    } else {

        letterIndex--;

        typingElement.textContent =
            currentWord.substring(
                0,
                letterIndex
            );

    }


    let speed = 100;


    if (
        deleting === false &&
        letterIndex === currentWord.length
    ) {

        speed = 1500;

        deleting = true;

    }


    if (
        deleting === true &&
        letterIndex === 0
    ) {

        deleting = false;

        wordIndex++;


        if (wordIndex === words.length) {

            wordIndex = 0;

        }


        speed = 500;

    }


    setTimeout(typeText, speed);

}


typeText();



// ======================================
// 2. DARK MODE
// ======================================

const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener(
    "click",
    function () {

        document.body.classList.toggle("dark");


        if (
            document.body.classList.contains("dark")
        ) {

            themeButton.textContent = "☀️";

        } else {

            themeButton.textContent = "🌙";

        }

    }
);



// ======================================
// 3. MOBILE MENU
// ======================================

const menuButton =
    document.getElementById("menuButton");


const navLinks =
    document.getElementById("navLinks");


menuButton.addEventListener(
    "click",
    function () {

        navLinks.classList.toggle("show");

    }
);


const navigationLinks =
    navLinks.querySelectorAll("a");


navigationLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.classList.remove("show");

            }
        );

    }
);



// ======================================
// 4. CONTACT FORM
// ======================================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        alert(
            "Thank you for contacting Kalkidan Siyoum!"
        );


        contactForm.reset();

    }
);



// ======================================
// 5. SCROLL REVEAL
// ======================================

const sections =
    document.querySelectorAll(".section");


const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },

        {
            threshold: 0.15
        }

    );


sections.forEach(
    function (section) {

        observer.observe(section);

    }
);