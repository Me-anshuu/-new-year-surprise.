
// =====================================
// NEW YEAR 2027 - BESTIE WEBSITE
// JavaScript interactions and animations
// =====================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// 2. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.35
});

sections.forEach(section => observer.observe(section));


// 3. FLOATING HEARTS

const heartsContainer = document.getElementById("hearts");

const heartSymbols = ["♡", "♥", "💕", "✧", "✨"];

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 22) + "px";

    const duration = 8 + Math.random() * 10;

    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 900);


// 4. SECRET SURPRISE BUTTON

const surpriseBtn = document.getElementById("surpriseBtn");
const hiddenMessage = document.getElementById("hiddenMessage");

surpriseBtn.addEventListener("click", () => {

    const isHidden = hiddenMessage.hidden;

    hiddenMessage.hidden = !isHidden;

    surpriseBtn.textContent = isHidden
        ? "You are so special! 💗"
        : "One Last Surprise ♡";

    if (isHidden) {
        hiddenMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        launchConfetti();
    }
});


// 5. FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationRunning = true;

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


// Create firework explosion

function createFirework(x, y) {

    const colors = [
        "#ffafd5",
        "#f7d78a",
        "#c9a8ff",
        "#ffffff",
        "#f6a8c8"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            size: Math.random() * 2.5 + 1,
            color: color,
            gravity: 0.035
        });
    }
}


// Animate fireworks

function animateFireworks() {

    if (!animationRunning) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += particle.gravity;
        particle.alpha -= 0.014;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;
        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


// Fireworks appear at random positions

function automaticFireworks() {

    if (document.hidden) return;

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.65);

    createFirework(x, y);
}

setInterval(automaticFireworks, 1800);


// 6. CONFETTI FOR THE FINAL SURPRISE

function launchConfetti() {

    const colors = [
        "#ffafd5",
        "#f7d78a",
        "#c9a8ff",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-15px";
        piece.style.width = "8px";
        piece.style.height = "12px";
        piece.style.borderRadius = "2px";
        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.zIndex = "100";
        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        const duration = 2000 + Math.random() * 2000;

        const horizontalMovement = (Math.random() - 0.5) * 250;

        const animation = piece.animate([
            {
                transform: "translate(0, 0) rotate(0deg)",
                opacity: 1
            },
            {
                transform: `translate(${horizontalMovement}px, 105vh) rotate(${Math.random() * 900}deg)`,
                opacity: 0.8
            }
        ], {
            duration: duration,
            easing: "ease-in",
            fill: "forwards"
        });

        animation.onfinish = () => piece.remove();
    }
}


// 7. INITIAL WELCOME FIREWORKS

window.addEventListener("load", () => {

    setTimeout(() => {
        createFirework(
            window.innerWidth * 0.25,
            window.innerHeight * 0.3
        );

        createFirework(
            window.innerWidth * 0.75,
            window.innerHeight * 0.25
        );
    }, 500);

});
