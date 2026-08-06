// =======================================================
// Portfolio v2
// index.js
// Part 1
// =======================================================

"use strict";

/* =======================================================
   ELEMENTS
======================================================= */

const header = document.querySelector("header");

const mouseGlow = document.querySelector(".mouseGlow");

const counters = document.querySelectorAll(".counter");

const projectCards = document.querySelectorAll(".projectCard");

const revealItems = document.querySelectorAll(`
section,
.projectCard,
.skillCard,
.timelineItem,
.contactGlass,
footer
`);

const floatingCards = document.querySelectorAll(".floatingCard");

const navigationLinks = document.querySelectorAll("nav a");

const sections = document.querySelectorAll("section");

/* =======================================================
   INIT
======================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initMouseGlow();

    initNavbar();

    initSmoothScrolling();

    initRevealAnimation();

    initCounters();

    initProjectTilt();

    initFloatingAnimation();

    initActiveNavigation();

});

/* =======================================================
   MOUSE GLOW
======================================================= */

function initMouseGlow(){

    if(!mouseGlow) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    document.addEventListener("mousemove",(event)=>{

        mouseX = event.clientX;

        mouseY = event.clientY;

    });

    function animateGlow(){

        glowX += (mouseX - glowX) * 0.15;

        glowY += (mouseY - glowY) * 0.15;

        mouseGlow.style.left = glowX + "px";

        mouseGlow.style.top = glowY + "px";

        requestAnimationFrame(animateGlow);

    }

    animateGlow();

}

/* =======================================================
   NAVBAR
======================================================= */

function initNavbar(){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 80){

            header.style.background =
            "rgba(5,8,22,.92)";

            header.style.backdropFilter =
            "blur(25px)";

            header.style.padding =
            "16px 7%";

            header.style.boxShadow =
            "0 10px 40px rgba(0,0,0,.35)";

        }

        else{

            header.style.background =
            "rgba(5,8,22,.55)";

            header.style.padding =
            "22px 7%";

            header.style.boxShadow =
            "none";

        }

    });

}

/* =======================================================
   SMOOTH SCROLL
======================================================= */

function initSmoothScrolling(){

    navigationLinks.forEach(link=>{

        link.addEventListener("click",(event)=>{

            event.preventDefault();

            const id = link.getAttribute("href");

            const target = document.querySelector(id);

            if(!target) return;

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}

/* =======================================================
   ACTIVE NAVIGATION
======================================================= */

function initActiveNavigation(){

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            navigationLinks.forEach(link=>{

                link.classList.remove("active");

                if(link.getAttribute("href") === "#" + entry.target.id){

                    link.classList.add("active");

                }

            });

        });

    },{

        threshold:.55

    });

    sections.forEach(section=>{

        observer.observe(section);

    });

}

/* =======================================================
   REVEAL ANIMATION
======================================================= */

function initRevealAnimation(){

    revealItems.forEach(item=>{

        item.classList.add("fadeUp");

    });

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            entry.target.classList.add("show");

        });

    },{

        threshold:.15

    });

    revealItems.forEach(item=>{

        observer.observe(item);

    });

}

/* =======================================================
   END OF PART 1
======================================================= */

/* =======================================================
   COUNTERS
======================================================= */

function initCounters(){

    if(!counters.length) return;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            animateCounter(entry.target);

            observer.unobserve(entry.target);

        });

    },{

        threshold:.6

    });

    counters.forEach(counter=>{

        observer.observe(counter);

    });

}

function animateCounter(counter){

    const target = Number(counter.dataset.number);

    let current = 0;

    const duration = 1800;

    const increment = target / (duration / 16);

    function update(){

        current += increment;

        if(current >= target){

            current = target;

        }

        if(target === 100){

            counter.textContent = Math.round(current) + "%";
        }

        else{

            counter.textContent = Math.round(current) + "+";
        }

        if(current < target){

            requestAnimationFrame(update);

        }

    }

    update();

}

/* =======================================================
   PROJECT 3D EFFECT
======================================================= */

function initProjectTilt(){

    if(!projectCards.length) return;

    projectCards.forEach(card=>{

        card.addEventListener("mousemove",(event)=>{

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;

            const y = event.clientY - rect.top;

            const rotateX =
                ((y / rect.height) - .5) * -12;

            const rotateY =
                ((x / rect.width) - .5) * 12;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-12px)
            `;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform = `
                perspective(1000px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(0px)
            `;

        });

    });

}

/* =======================================================
   FLOATING TECHNOLOGY TAGS
======================================================= */

function initFloatingAnimation(){

    if(!floatingCards.length) return;

    floatingCards.forEach((card,index)=>{

        let angle = index * 70;

        function animate(){

            angle += .01;

            const y =
                Math.sin(angle) * 12;

            card.style.transform =
            `translateY(${y}px)`;

            requestAnimationFrame(animate);

        }

        animate();

    });

}

/* =======================================================
   PARALLAX HERO
======================================================= */

const hero = document.querySelector(".hero");

const heroImage =
document.querySelector(".imageCircle");

window.addEventListener("scroll",()=>{

    if(!heroImage) return;

    const scroll = window.scrollY;

    heroImage.style.transform =
    `translateY(${scroll * .15}px)`;

});

/* =======================================================
   PROJECT GLOW
======================================================= */

projectCards.forEach(card=>{

    card.addEventListener("mousemove",(event)=>{

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        card.style.setProperty(
            "--mouse-x",
            x + "px"
        );

        card.style.setProperty(
            "--mouse-y",
            y + "px"
        );

    });

});

/* =======================================================
   RANDOM HERO FADE
======================================================= */

const availability =
document.querySelector(".availability");

if(availability){

    setInterval(()=>{

        availability.style.opacity = ".75";

        setTimeout(()=>{

            availability.style.opacity = "1";

        },700);

    },2500);

}

/* =======================================================
   IMAGE ENTRANCE
======================================================= */

window.addEventListener("load",()=>{

    if(heroImage){

        heroImage.animate([

            {

                opacity:0,

                transform:"translateY(60px) scale(.8)"

            },

            {

                opacity:1,

                transform:"translateY(0) scale(1)"

            }

        ],{

            duration:1400,

            easing:"ease-out",

            fill:"forwards"

        });

    }

});

/* =======================================================
   HERO TEXT ENTRANCE
======================================================= */

const heroLeft =
document.querySelector(".heroLeft");

if(heroLeft){

    heroLeft.animate([

        {

            opacity:0,

            transform:"translateX(-60px)"

        },

        {

            opacity:1,

            transform:"translateX(0)"

        }

    ],{

        duration:1200,

        easing:"ease-out",

        fill:"forwards"

    });

}

/* =======================================================
   END PART 2
======================================================= */

/* =======================================================
   PART 3
   Premium Features
=======================================================*/

/* =======================================================
   LOADING SCREEN
=======================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* =======================================================
   SCROLL PROGRESS BAR
=======================================================*/

const progressBar = document.createElement("div");

progressBar.className = "progressBar";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

});

/* =======================================================
   BUTTON RIPPLE EFFECT
=======================================================*/

document
.querySelectorAll(".primaryButton,.secondaryButton")
.forEach(button => {

    button.addEventListener("click", e => {

        const ripple = document.createElement("span");

        const rect = button.getBoundingClientRect();

        ripple.className = "ripple";

        ripple.style.left =
            e.clientX - rect.left + "px";

        ripple.style.top =
            e.clientY - rect.top + "px";

        button.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        },600);

    });

});

/* =======================================================
   PROJECT CARD ENTRANCE
=======================================================*/

const projectObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(!entry.isIntersecting) return;

        entry.target.animate([

            {

                opacity:0,

                transform:
                "translateY(80px)"

            },

            {

                opacity:1,

                transform:
                "translateY(0px)"

            }

        ],{

            duration:900,

            fill:"forwards",

            easing:"ease-out"

        });

        projectObserver.unobserve(entry.target);

    });

},{
    threshold:.2
});

projectCards.forEach(card=>{

    projectObserver.observe(card);

});

/* =======================================================
   NAV LINK HOVER MAGNET
=======================================================*/

navigationLinks.forEach(link=>{

    link.addEventListener("mousemove",e=>{

        const rect =
        link.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const moveX =
        (x-rect.width/2)/8;

        const moveY =
        (y-rect.height/2)/8;

        link.style.transform =
        `translate(${moveX}px,${moveY}px)`;

    });

    link.addEventListener("mouseleave",()=>{

        link.style.transform="translate(0,0)";

    });

});

/* =======================================================
   HERO PARALLAX
=======================================================*/

const heroSection =
document.querySelector(".hero");

window.addEventListener("mousemove",e=>{

    if(!heroSection) return;

    const x =
    (e.clientX/window.innerWidth-.5)*15;

    const y =
    (e.clientY/window.innerHeight-.5)*15;

    heroSection.style.transform=
    `translate(${x}px,${y}px)`;

});

/* =======================================================
   FLOATING BACKGROUND BLOBS
=======================================================*/

document
.querySelectorAll(".backgroundBlur")
.forEach((blob,index)=>{

    let angle=index*90;

    function animate(){

        angle+=0.002;

        const x=Math.cos(angle)*30;

        const y=Math.sin(angle)*30;

        blob.style.transform=
        `translate(${x}px,${y}px)`;

        requestAnimationFrame(animate);

    }

    animate();

});

/* =======================================================
   RANDOM GLOW
=======================================================*/

setInterval(()=>{

    document.body.classList.toggle("glow");

},5000);

/* =======================================================
   PRELOAD IMAGES
=======================================================*/

document
.querySelectorAll("img")
.forEach(img=>{

    const preload=new Image();

    preload.src=img.src;

});

/* =======================================================
   PERFORMANCE
=======================================================*/

window.addEventListener("resize",()=>{

    cancelAnimationFrame(window.resizeTimer);

    window.resizeTimer=requestAnimationFrame(()=>{

        console.log("Layout updated");

    });

});

/* =======================================================
   CONSOLE MESSAGE
=======================================================*/

console.log("%cWelcome 👋","font-size:24px;color:#3b82f6;font-weight:bold;");

console.log("%cPortfolio designed & developed by Shpat Gjoshi.","font-size:16px;color:white;");

console.log("%cThanks for checking the source code.","font-size:14px;color:#60a5fa;");

/* =======================================================
   END
=======================================================*/