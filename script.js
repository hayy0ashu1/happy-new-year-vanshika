const bgm = document.getElementById("bgm");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];
let falling = [];

// random helper
function random(min, max) {
    return Math.random() * (max - min) + min;
}

/* ❤️ HEART FIREWORK (CLICK) */
function heartFirework(x, y) {
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: x,
            y: y,
            dx: random(-3, 3),
            dy: random(-3, 3),
            life: 80,
            color: "hotpink"
        });
    }
}

canvas.addEventListener("click", (e) => {

    // music play on first click
    if (bgm.paused) {
        bgm.play();
    }

    heartFirework(e.clientX, e.clientY);
});


/* 🌹 ROSE PETALS + HEART FALLING */
function createFalling() {
    falling.push({
        x: random(0, canvas.width),
        y: -20,
        speed: random(1, 3),
        size: random(12, 18),
        type: Math.random() > 0.5 ? "heart" : "rose"
    });
}

setInterval(createFalling, 300);

/* 🎬 ANIMATION LOOP */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Firework particles
    particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) particles.splice(i, 1);
    });

    // Falling hearts & roses
    falling.forEach((f, i) => {
        f.y += f.speed;

        ctx.font = `${f.size}px Arial`;
        ctx.fillText(f.type === "heart" ? "❤️" : "🌹", f.x, f.y);

        if (f.y > canvas.height) falling.splice(i, 1);
    });

    requestAnimationFrame(animate);
}

animate();
