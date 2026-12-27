/*========================================================
Edit this block to make the site yours
=============================================================*/
const CONFIG = {
    birthdayMonth: 4,    //April
    birthdayDay: 14,
    songTitle: "Crowned song",
    reasons: [
        "The way you laugh and smile with your whole face.",
        "You make me want to be a better man.",
        "You remember the little things I forget I said.",
        "Home feels like wherever you are.",
        "Your kindness, loyalty and honesty even when nobody is watching",
        "You are beautiful in the mornings, noons, afternoons, evenings and everyday, too.",
        "You believe in me when I doubt myself, when noone else does.",
        "Every day with you is my favourite day.",
        "The way you say my name.",
        "Because you are simply you, everything in you is paradise to me.",
    ],
    wish: "May every wish you make come true. I love you, baby."
};

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*================================================================================
Falling hearts and petals (canvas)
====================================================================================*/
const canvas = $("sky");
const ctx = canvas.getContext("2d");
let W = 0, H = 0, particles = [];
const COLORS = ["#e8607a", "#f6d3da", "#e6c07b", "#ff8fa6", "#fff0f3"];

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

function makeParticle(burst, x, y) {
    const heart = Math.random() < 0.6;
    return {
        x: burst ? x : Math.random() * W,
        y: burst ? y : H + 20,
        size: burst ? 8 + Math.random() * 14 : 6 + Math.random() * 12,
        vx: burst ? (Math.random() - 0.5) * 9 :(Math.random() - 0.5) * 0.6,
        vy: burst ? -4 - Math.random() * 8 : -(0.4 + Math.random() * 0.9),
        gravity: burst ? 0.16 : 0,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.04,
        sway: Math.random() * Math.PI * 2,
        heart,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: burst ? 1 : 0.25 + Math.random() * 0.45,
        life: burst ? 150 : Infinity
    };
}

function drawShape(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    const s = p.size;
    ctx.beginPath();
    if (p.heart) {
        ctx.moveTo(0, s * 0.35);
        ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s, 0, -s * 0.45);
        ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.4, 0, s * 0.35);
    } else {
        ctx.ellipse(0, 0, s * 0.5, s * 0.9, 0, 0, Math.PI * 2); //petal
    }
    ctx.fill();
    ctx.restore();
}

function tick() {
    ctx.clearRect(0, 0, W, H);
    if (!reduceMotion && particles.filter(p => p.life === Infinity).length < 38 && Math.random() < 0.08) {
        particles.push(makeParticle(false));
    }
    particles = particles.filter(p => p.y > -40 && p.y < H + 60 && p.life > 0);
    for (const p of particles) {
        p.sway += 0.02;
        p.x += p.vx + Math.sin(p.sway) * 0.4;
        p.vy += p.gravity;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.life !== Infinity) { p.life--; p.alpha = Math.max(0, p.life / 150); }
        drawShape(p);
    }
    requestAnimationFrame(tick);
}
tick();
function burst(x, y, count = 90) {
    for (let i = 0; i < count; i++) particles.push(makeParticle(true, x, y));
}
/*==========================================================
Opening Music
=============================================================*/
const song = $("song");
const musicBtn = $("musicBtn");

function setMusicUI(playing) {
    musicBtn.setAttribute("aria-pressed", String(playing));
    $("musicLabel").textContent = playing ? "Playing: " + CONFIG.songTitle : "Play " + CONFIG.songTitle;
}

$("openBtn").addEventListener("click", (e) => {
    $("gate").classList.add("leaving");
    setTimeout(() => $("gate").classList.add("hidden"), 1000);

    $("site").classList.remove("hidden");
    requestAnimationFrame(() => $("site").classList.add("show"));
    musicBtn.classList.remove("hidden");

    song.volume = 0.8;
    song.play().them(() => setMusicUI(true)).catch(() => setMusicUI(false));

    burst(e.clientX || W / 2, e.clientY || H / 2, 70);
});

musicBtn.addEventListener("click", () => {
    if (song.paused) { song.play().then(() => setMusicUI(true)).catch(() => {}); }
    else { song.pause(); setMusicUI(false); }
});
setMusicUI(false);

/*==============================================================
Birthday countdown
==================================================================*/
 function nextBirthday() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let target = new Date(now.getFullYear(), CONFIG.birthdayMonth - 1, CONFIG.birthdayDay);
    if (target < today) target = new Date(now.getFullYear() + 1, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay);
    return target;
 }

 function updateCountdown() {
    const now = new Date();
    const isToday = now.getMonth() === CONFIG.birthdayMonth - 1 && now.getDate() === CONFIG.birthdayDay;
    if (isToday) {
        $("countdown").classList.add("hidden");
        $("countdownNote").textContent = "Today is your day. Enjoy every second of it my pretty princess.";
        return;
    }
    $("countdown").classList.remove("hidden");
    $("countdownNote").textContent = "until your next birthday Chimum💞";
    const diff = Math.max(0, nextBirthday() - now);
    $("cdDays").textContent = Math.floor(diff / 864e5);
    $("cdHours").textContent = Math.floor(diff / 36e5) % 24;
    $("cdMins").textContent = Math.floor(diff / 6e4) % 60;
    $("cdSecs").textContent = Math.floor(diff / 1e3) % 60;
 }
 updateCountdown();
 setInterval (updateCountdown, 1000);

/*=========================================================================
Letter lines appear as you scroll
============================================================================*/
const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => {
        if (en.isIntersecting) {
            setTimeout(() => en.target.classList.add("in"), i * 250);
            io.unobserve(en.target);
        }
    });
}, { threshold: 0.35 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/*==================================================================
Photos: missing-file fallback and viewer
=====================================================================*/
document.querySelectorAll(".polaroid").forEach((fig) => {
    const img = fig.querySelector("img");
    const markMissing = () => fig.classList.add("missing");
    img.addEventListener("error",markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();

    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    const open = () => {
        if (fig.classList.contains("missing")) return;
        $("lightboxImg").src = img.src;
        $("lightboxImg").alt = img.alt = img.alt;
        $("lightboxCap").textContent = fig.querySelector("figcaption").textContent;
        $("lightbox").classList.remove("hidden");
        $("lightboxClose").focus();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === "") { e.preventDefault(); } });
});
const closeLightbox = () => $("lightbox").classList.add("hidden");
$("lightboxClose").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key ==="Escape") closeLightbox(); });

/*==================================================================================
Reasons I love you
===================================================================================*/
let reasonIndex = -1;
$("reasonBtn").addEventListener("click", (e) => {
    reasonIndex = (reasonIndex + 1) % CONFIG.reasons.length;
    const card = $("reasonText");
    card.classList.remove("swap");
    void card.offsetWidth; //restart the fade
    card.textContent = CONFIG.reasons[reasonIndex];
    card.classList.add("swap");
    $("reasonCount").textContent = (reasonIndex + 1) + " of " + CONFIG.reasons.length;

    const btn = $("reasonBtn");
    btn.classList.remove("beat");
    void btn.offsetWidth;
    btn.classList.add("beat");

    const r = btn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 14);
});

/*==========================================================================
Make a wish
=============================================================================*/
$("wishBtn").addEventListener("click", (e) => {
    $("wishResult").textContent = CONFIG.wish;
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 140);
    setTimeout(() => burst(W * 0.25, H * 0.7, 60), 300);
    setTimeout(() => burst(W * 0.75, H * 0.7, 60), 500);
});
