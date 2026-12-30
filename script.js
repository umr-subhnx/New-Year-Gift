
const gift = document.querySelector(".gift-box");
const openButton = document.getElementById("openGift");
const message = document.getElementById("message");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Open Gift
function openGift() {

    gift.classList.add("open");

    message.classList.remove("hidden");

    openButton.textContent = "Gift Opened ❤️";

    fireworks();

    message.scrollIntoView({
        behavior: "smooth"
    });
}

openButton.addEventListener("click", openGift);

gift.addEventListener("click", openGift);

// Background Music
musicBtn.addEventListener("click", async function () {

    if (music.paused) {

        try {
            await music.play();
            musicBtn.textContent = "♫ Music On";
        } catch (error) {
            musicBtn.textContent = "Add music.mp3 first";
        }

    } else {

        music.pause();
        musicBtn.textContent = "♫ Music Off";

    }

});

// Fireworks
function fireworks() {

    for (let i = 0; i < 100; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.6,

            size: Math.random() * 4 + 2,

            speedX: (Math.random() - 0.5) * 6,
            speedY: (Math.random() - 0.5) * 6,

            life: 80,

            color: ["#ffd700", "#ffffff", "#e7c477", "#ffb6c1"][
                Math.floor(Math.random() * 4)
            ]

        });

    }

}

// Animate Fireworks
function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {

        p.x += p.speedX;
        p.y += p.speedY;
        p.life--;

        ctx.globalAlpha = p.life / 80;
        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animate);

}

animate();

// Celebrate Again
document.getElementById("celebrate")
    .addEventListener("click", function () {

        fireworks();

    });
