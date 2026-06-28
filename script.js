// =======================================
// Forever Starts With You 🤍
// script.js - Part 1
// =======================================

// Home
const home = document.getElementById("home");
const startBtn = document.getElementById("startBtn");

// Egg & Chick
const egg = document.getElementById("egg");
const chick = document.getElementById("chick");

// Envelope
const envelopePage = document.getElementById("envelopePage");
const openLetter = document.getElementById("openLetter");

// Letter
const letterPage = document.getElementById("letterPage");
const galleryBtn = document.getElementById("galleryBtn");

// Gallery
const galleryPage = document.getElementById("galleryPage");
const timerBtn = document.getElementById("timerBtn");

// Timer
const timerPage = document.getElementById("timerPage");
const reasonBtn = document.getElementById("reasonBtn");

// Reasons
const reasonPage = document.getElementById("reasonPage");
const dreamBtn = document.getElementById("dreamBtn");

// Dream
const dreamPage = document.getElementById("dreamPage");
const surpriseBtn = document.getElementById("surpriseBtn");

// Final
const finalPage = document.getElementById("finalPage");

// =======================================
// Egg → Chick Animation
// =======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        egg.style.display = "none";
        chick.style.display = "block";

    }, 2500);

});

// =======================================
// Home → Envelope
// =======================================

startBtn.addEventListener("click", () => {

    home.style.display = "none";

    envelopePage.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Envelope → Love Letter
// =======================================

openLetter.addEventListener("click", () => {

    envelopePage.style.display = "none";

    letterPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Love Letter → Gallery
// =======================================

galleryBtn.addEventListener("click", () => {

    letterPage.style.display = "none";

    galleryPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Gallery → Timer
// =======================================

timerBtn.addEventListener("click", () => {

    galleryPage.style.display = "none";

    timerPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// =======================================
// Timer → Reasons
// =======================================

reasonBtn.addEventListener("click", () => {

    timerPage.style.display = "none";

    reasonPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Reasons → Dream
// =======================================

dreamBtn.addEventListener("click", () => {

    reasonPage.style.display = "none";

    dreamPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Dream → Final
// =======================================

surpriseBtn.addEventListener("click", () => {

    dreamPage.style.display = "none";

    finalPage.style.display = "block";

    createFireworks();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =======================================
// Anniversary Timer
// =======================================

const years = document.getElementById("years");
const months = document.getElementById("months");
const days = document.getElementById("days");
const hours = document.getElementById("hours");

// Fixed Anniversary Display

years.innerHTML = "3";
months.innerHTML = "0";
days.innerHTML = "0";
hours.innerHTML = "0";

// =======================================
// Fireworks Hearts
// =======================================

function createFireworks(){

    const fireworks = document.querySelector(".fireworks");

    setInterval(()=>{

        const heart = document.createElement("span");

        heart.innerHTML = "🤍";

        heart.style.position = "absolute";

        heart.style.left = Math.random()*100 + "%";

        heart.style.top = "-30px";

        heart.style.fontSize = (20 + Math.random()*20) + "px";

        heart.style.animation = "fall 6s linear forwards";

        fireworks.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    },250);

}

// =======================================
// Photo Hover Effect
// =======================================

const photos = document.querySelectorAll(".photo img");

photos.forEach(photo=>{

    photo.addEventListener("click",()=>{

        photo.classList.toggle("zoom");

    });

});
// =======================================
// Cursor Sparkle ✨
// =======================================

document.addEventListener("mousemove",(e)=>{

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";
    sparkle.style.left=e.clientX+"px";
    sparkle.style.top=e.clientY+"px";
    sparkle.style.pointerEvents="none";
    sparkle.style.fontSize="18px";
    sparkle.style.zIndex="9999";
    sparkle.style.transition="all .8s ease";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.style.opacity="0";
        sparkle.style.transform="translateY(-25px) scale(1.5)";

    },50);

    setTimeout(()=>{

        sparkle.remove();

    },800);

});

// =======================================
// Floating Hearts 🤍
// =======================================

setInterval(()=>{

    const heart=document.createElement("div");

    heart.innerHTML="🤍";

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.bottom="-40px";
    heart.style.fontSize=(20+Math.random()*25)+"px";
    heart.style.pointerEvents="none";
    heart.style.zIndex="999";
    heart.style.transition="8s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform="translateY(-110vh)";
        heart.style.opacity="0";

    },50);

    setTimeout(()=>{

        heart.remove();

    },8000);

},700);

// =======================================
// Random Twinkle Stars ✨
// =======================================

setInterval(()=>{

    const star=document.createElement("div");

    star.innerHTML="✦";

    star.style.position="fixed";
    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";
    star.style.color="white";
    star.style.opacity=".8";
    star.style.fontSize=(10+Math.random()*20)+"px";
    star.style.pointerEvents="none";
    star.style.zIndex="-1";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

},500);

// =======================================
// Keyboard Shortcut
// Press H = Home
// =======================================

document.addEventListener("keydown",(event)=>{

    if(event.key.toLowerCase()=="h"){

        location.reload();

    }

});

// =======================================
// Console Message 🤍
// =======================================

console.log("🤍 Forever Starts With You 🤍");
console.log("🐣 Happy 3rd Love Anniversary ❤️");
console.log("Made with love for My Azhagu Kunjii 🐥🤍🧿");

// =======================================
// End ❤️
// =======================================