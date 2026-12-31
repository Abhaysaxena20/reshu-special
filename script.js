
const welcomeScreen = document.getElementById("welcomeScreen");
const mainContent = document.getElementById("mainContent");

const startBtn = document.getElementById("startBtn");
const fireworkBtn = document.getElementById("fireworkBtn");

const messageBox = document.getElementById("messageBox");
const messageIcon = document.getElementById("messageIcon");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const closeMessage = document.getElementById("closeMessage");

const cards = document.querySelectorAll(".surprise-card");


// All special messages for Reshu

const messages = {

    blessing: {
        icon: "🙏✨",
        title: "God Bless You, Reshu",
        text: "My heartfelt prayer is that God always keeps you protected, healthy and happy. May He remove every difficulty from your path, give you courage during tough times and fill your life with peace, prosperity and endless blessings. May you always be surrounded by love and kindness."
    },

    smile: {
        icon: "🌸❤️",
        title: "Never Stop Smiling",
        text: "Your smile deserves to stay forever. I wish that nothing ever takes away your happiness. Whenever you feel low, remember that you are stronger than you think, more beautiful than you realise and more precious than words can explain."
    },

    dreams: {
        icon: "🌟🦋",
        title: "Dream Big, Reshu",
        text: "May every dream in your heart get a chance to become real. May your hard work bring success, your efforts bring rewards and your journey take you to places you have always imagined. Never doubt yourself. You are capable of wonderful things."
    },

    secret: {
        icon: "💌",
        title: "A Little Secret",
        text: "Here is a little secret: I genuinely want to see you happy. Not just today, not just on New Year's Day, but every single day. Your happiness is something I sincerely pray for, and I hope life gives you countless beautiful surprises."
    },

    promise: {
        icon: "❤️",
        title: "A Special Promise",
        text: "I cannot promise that every day will be perfect, but I can always wish the very best for you. I promise to respect your dreams, appreciate your smile and never stop wishing happiness, strength and success for you."
    },

    future: {
        icon: "🦋✨",
        title: "Your Beautiful Future",
        text: "May 2027 open doors you never imagined. May new opportunities find you, may your confidence grow and may every challenge make you stronger. I hope this year becomes a chapter full of achievements, unforgettable memories and wonderful beginnings."
    },

    love: {
        icon: "💖🌹",
        title: "You Are Special",
        text: "Reshu, you are a special person and you deserve to be treated with kindness, care and respect. Never settle for less than the happiness and goodness you deserve. Keep shining in your own beautiful way."
    },

    final: {
        icon: "🎁❤️",
        title: "One Last Thing...",
        text: "If I could make one wish for you this New Year, it would be that you never lose your hope, your beautiful smile or your belief in yourself. May God write the most beautiful stories in your life. Happy New Year 2027, Reshu! Sending you lots of love and warm wishes."
    }
};


// Opening the magical world

startBtn.addEventListener("click", () => {

    welcomeScreen.style.display = "none";

    mainContent.classList.add("show");

    window.scrollTo(0, 0);

    launchFireworks(25);

});


// Open individual surprise cards

cards.forEach(card => {

    card.addEventListener("click", () => {

        const key = card.dataset.message;

        const message = messages[key];

        messageIcon.textContent = message.icon;
        messageTitle.textContent = message.title;
        messageText.textContent = message.text;

        messageBox.classList.remove("show");

        // Restart the reveal animation
        void messageBox.offsetWidth;

        messageBox.classList.add("show");

        cards.forEach(item => {
            item.classList.remove("opened");
        });

        card.classList.add("opened");

        launchFireworks(5);

        setTimeout(() => {
            messageBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);

    });

});


// Close message

closeMessage.addEventListener("click", () => {
    messageBox.classList.remove("show");
});


// Fireworks canvas

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let rockets = [];
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Rocket

class Rocket {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = canvas.height;

        this.targetY = 60 + Math.random() * canvas.height * 0.55;

        this.speed = 5 + Math.random() * 4;

        this.color = `hsl(${Math.random() * 360},100%,65%)`;

    }

    update() {

        this.y -= this.speed;

        if (this.y <= this.targetY) {
            this.explode();
            return true;
        }

        return false;
    }

    explode() {

        for (let i = 0; i < 75; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 1;

            particles.push(
                new Particle(
                    this.x,
                    this.y,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    this.color
                )
            );

        }

    }

    draw() {

        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

        ctx.fillStyle = this.color;
        ctx.fill();

    }

}


// Explosion particle

class Particle {

    constructor(x, y, vx, vy, color) {

        this.x = x;
        this.y = y;

        this.vx = vx;
        this.vy = vy;

        this.color = color;

        this.alpha = 1;
        this.gravity = 0.04;

        this.size = Math.random() * 2 + 1;

    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vy += this.gravity;

        this.vx *= 0.99;
        this.vy *= 0.99;

        this.alpha -= 0.012;

    }

    draw() {

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

    }

}


// Create fireworks

function launchFireworks(count) {

    for (let i = 0; i < count; i++) {

        setTimeout(() => {
            rockets.push(new Rocket());
        }, i * 120);

    }

}


// Main animation loop

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = rockets.length - 1; i >= 0; i--) {

        const exploded = rockets[i].update();

        if (exploded) {
            rockets.splice(i, 1);
        } else {
            rockets[i].draw();
        }

    }

    for (let i = particles.length - 1; i >= 0; i--) {

        const particle = particles[i];

        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(i, 1);
        }

    }

    requestAnimationFrame(animate);

}

animate();


// Final fireworks button

fireworkBtn.addEventListener("click", () => {

    launchFireworks(35);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
