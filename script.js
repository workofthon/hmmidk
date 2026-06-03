let stars = document.getElementById('stars');
let meteorid = document.getElementById('meteorid');
let rocket = document.getElementById('rocket');
let text = document.getElementById('text');
let button = document.getElementById('button');

window.addEventListener('scroll', function(){
    let value = window.scrollY;
    stars.style.left = value * 0.25 + 'px';
    rocket.style.top = value * -0.5 + 'px';
    text.style.marginBottom = value * 1 + 'px';
    button.style.marginBottom = value * 1 + 'px';
});

/* ============================================================
   museum.js — HANYA untuk section museum tambahan
   Tidak menyentuh apapun dari script.js original
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ── Link CSS museum dari sini biar index.html bersih ── */
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'museum.css';
    document.head.appendChild(link);

    /* ── Pintu museum: buka otomatis saat masuk viewport ── */
    const door = document.getElementById('museumDoor');
    const doorStatus = door ? door.querySelector('.door-status') : null;
    let doorOpened = false;

    const doorObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !doorOpened) {
                doorOpened = true;
                setTimeout(() => {
                    door.classList.add('open');
                    if (doorStatus) {
                        setTimeout(() => {
                            doorStatus.textContent = 'SELAMAT DATANG ·';
                            doorStatus.style.color = 'rgba(0, 229, 204, 0.9)';
                        }, 1400);
                    }
                }, 300);
            }
        });
    }, { threshold: 0.5 });

    if (door) doorObserver.observe(door);

    /* ── Reveal exhibit saat scroll ── */
    const exhibits = document.querySelectorAll('.exhibit');

    const exhibitObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Delay kecil biar berasa satu-satu muncul
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, 80);
                exhibitObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    exhibits.forEach(ex => exhibitObserver.observe(ex));

    /* ── Sparkle hover di area museum ── */
    // Inject keyframe sekali
    const styleTag = document.createElement('style');
    styleTag.textContent = `
        @keyframes sparkleOut {
            0%   { opacity: 1; transform: translate(-50%,-50%) scale(1); }
            100% { opacity: 0; transform: translate(
                calc(-50% + ${0}px),
                calc(-50% - 18px)
            ) scale(0); }
        }
    `;
    document.head.appendChild(styleTag);

    function spawnSparkle(x, y) {
        const colors = ['#4fc3f7','#9c6bff','#ffd580','#ff6bb5','#00e5cc'];
        const el = document.createElement('span');
        const dx = (Math.random() - 0.5) * 36;
        const dy = -(10 + Math.random() * 22);

        el.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 99999;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation: none;
            transition: opacity 0.7s, transform 0.7s;
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        `;
        document.body.appendChild(el);

        requestAnimationFrame(() => {
            el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`;
            el.style.opacity = '0';
        });

        setTimeout(() => el.remove(), 750);
    }

    const sparkleTargets = document.querySelectorAll('.exhibit, .ending-card, .entrance-door');
    sparkleTargets.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.88) spawnSparkle(e.clientX, e.clientY);
        });
    });

    /* ── Typing effect untuk bridge-text ── */
    const bridgePs = document.querySelectorAll('.bridge-text p');
    const bridgeObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bridgePs.forEach((p, i) => {
                    const original = p.textContent;
                    p.textContent = '';
                    p.style.opacity = '1';
                    setTimeout(() => typeWriter(p, original, 40), i * 700);
                });
                bridgeObs.disconnect();
            }
        });
    }, { threshold: 0.6 });

    if (bridgePs.length) bridgeObs.observe(bridgePs[0].parentElement);

    function typeWriter(el, text, speed) {
        let i = 0;
        const iv = setInterval(() => {
            if (i < text.length) {
                el.textContent += text[i++];
            } else {
                clearInterval(iv);
            }
        }, speed);
    }

});