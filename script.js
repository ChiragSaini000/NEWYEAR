
const c = document.getElementById('c');
const x = c.getContext('2d');

const cols = [
    '#ffd166',
    '#ff5d8f',
    '#6ee7ff',
    '#9bff8a',
    '#fff8ea'
];

let W, H, p = [];

function size() {
    W = c.width = innerWidth;
    H = c.height = innerHeight;
}

size();
addEventListener('resize', size);

const pick = () => cols[Math.random() * cols.length | 0];

// Fireworks animation
function boom(a = Math.random() * W, b = Math.random() * H * 0.6) {
    const col = pick();

    for (let i = 0; i < 60; i++) {
        const t = Math.random() * 6.283;
        const s = Math.random() * 4 + 1;

        p.push({
            x: a,
            y: b,
            vx: Math.cos(t) * s,
            vy: Math.sin(t) * s,
            life: 80,
            col,
            r: 2.5,
            g: 0.04
        });
    }
}

// Confetti animation
function confetti() {
    for (let i = 0; i < 120; i++) {
        p.push({
            x: Math.random() * W,
            y: -Math.random() * H * 0.5,
            vx: Math.random() * 2 - 1,
            vy: Math.random() * 2 + 2,
            life: 300,
            col: pick(),
            r: 4,
            g: 0.01
        });
    }
}

// Animation loop
function loop() {
    x.clearRect(0, 0, W, H);

    p = p.filter(o => o.life-- > 0);

    for (const o of p) {
        o.x += o.vx;
        o.y += o.vy;
        o.vy += o.g;

        x.globalAlpha = Math.min(1, o.life / 40);
        x.fillStyle = o.col;
        x.fillRect(o.x, o.y, o.r * 1.6, o.r * 2);
    }

    requestAnimationFrame(loop);
}

loop();
confetti();

// Automatic fireworks
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    boom();

    setInterval(() => {
        if (!document.hidden) boom();
    }, 900);
}

// Fireworks on screen click
addEventListener('pointerdown', e => {
    if (e.target.id !== 'b') {
        boom(e.clientX, e.clientY);
    }
});

// Button click effect
document.getElementById('b').onclick = () => {
    confetti();
    boom();
    boom();
    boom();
};

// New Year countdown
//const end = new Date(2027, 0, 1);

//function tick() {
    //const s = Math.floor((end - Date.now()) / 1000);
  //  const el = document.getElementById('count');

    //el.textContent = s > 0
      //  ? `⏳ ${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s to midnight`
        //: '🎆 2027 is here! 🎆';
//}

tick();
setInterval(tick, 1000);
