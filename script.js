// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.classList.add("hide");

        setTimeout(() => {

            loader.style.display = "none";

        },600);

    }

});

// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});

// ===============================
// MOBILE MENU
// ===============================

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

if(menu && nav){

    menu.addEventListener("click", () => {

        nav.classList.toggle("active");

        const icon = menu.querySelector("i");

        if(nav.classList.contains("active")){

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        }else{

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}

// ===============================
// CLOSE MENU AFTER CLICK
// ===============================

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",()=>{

        nav.classList.remove("active");

        const icon = menu.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});// ===============================
// SCROLL ANIMATION
// ===============================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

hiddenElements.forEach((el)=>observer.observe(el));

// ===============================
// TYPING ANIMATION
// ===============================

const typingElement = document.getElementById("typing");

const text = "Creating Viral Content";

let index = 0;

function typeText(){

    if(typingElement && index < text.length){

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText,80);

    }

}

window.addEventListener("load",()=>{

    setTimeout(typeText,800);

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});// ===============================
// ANIMATED COUNTER
// ===============================

const counters = document.querySelectorAll(".stat-card h3");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            const counter = entry.target;
            const target = parseInt(counter.innerText);

            let count = 0;

            const updateCounter = () => {

                count += Math.ceil(target / 60);

                if(count < target){

                    counter.innerText = count + "+";

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => counterObserver.observe(counter));

// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn = document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 300){

            topBtn.style.display = "flex";

        }else{

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

// ===============================
// CURSOR GLOW
// ===============================

const glow = document.querySelector(".cursor-glow");

if(glow){

    document.addEventListener("mousemove",(e)=>{

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}// ===============================
// FLOATING SHAPES PARALLAX
// ===============================

const shapes = document.querySelectorAll(".shape");

if(shapes.length){

    document.addEventListener("mousemove",(e)=>{

        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        shapes.forEach((shape,index)=>{

            const speed = (index + 1) * 15;

            shape.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;

        });

    });

}

// ===============================
// ACTIVE NAV LINK
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ===============================
// PORTFOLIO VIDEO EFFECT
// ===============================

const videos = document.querySelectorAll(".portfolio-card video");

videos.forEach(video=>{

    video.addEventListener("mouseenter",()=>{

        video.play();

    });

    video.addEventListener("mouseleave",()=>{

        video.pause();
        video.currentTime = 0;

    });

});

// ===============================
// END OF SCRIPT
// ===============================// 