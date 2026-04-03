document.addEventListener("DOMContentLoaded", () => {
    const blackOut = document.getElementById("black-out");
    const terraceBg = document.getElementById("terrace-bg");
    const subtitleLines = document.querySelectorAll(".subtitle-line");
    const scrollIndicator = document.querySelector(".scroll-indicator");
    const starCanvas = document.getElementById("starfield");
    const fireworkCanvas = document.getElementById("fireworks-canvas");

    /* -------------------------------------
       Cinematic Intro Sequence
    -------------------------------------- */
    setTimeout(() => { terraceBg.classList.add("visible"); }, 800);
    setTimeout(() => { 
        blackOut.classList.add("removed"); 
        document.querySelector("h1.fade-in").classList.add("visible");
    }, 2200);

    let lineDelay = 4000;
    subtitleLines.forEach((line, index) => {
        setTimeout(() => { line.classList.add("visible"); }, lineDelay + (index * 2000));
    });

    setTimeout(() => {
        if (scrollIndicator) scrollIndicator.classList.add("visible");
    }, lineDelay + (subtitleLines.length * 2000) + 500);

    /* -------------------------------------
       Handwritten Typing Animation
    -------------------------------------- */
    const letterText = `My dearest Krishna,

On your special day, I wanted to create this private space just for you. You deserve all the happiness in the world, and I wish I could be there to celebrate this moment right beside you.

May this year bring you as much joy as you've brought into my life. Happy Birthday, my love.`;

    const letterContainer = document.getElementById("handwritten-letter");
    let isTypingStarted = false;

    function typeLetter() {
        if (isTypingStarted || !letterContainer) return;
        isTypingStarted = true;
        
        let i = 0;
        const cursor = document.createElement("span");
        cursor.className = "typing-cursor";
        letterContainer.appendChild(cursor);

        function type() {
            if (i < letterText.length) {
                const char = letterText.charAt(i);
                if (char === '\n') {
                    letterContainer.insertBefore(document.createElement("br"), cursor);
                } else {
                    const charNode = document.createTextNode(char);
                    letterContainer.insertBefore(charNode, cursor);
                }
                i++;
                setTimeout(type, 30 + Math.random() * 40);
            }
        }
        type();
    }

    /* -------------------------------------
       Love Coupons Logic
    -------------------------------------- */
    const couponCards = document.querySelectorAll(".coupon-card");
    couponCards.forEach(card => {
        card.addEventListener("click", () => {
            card.classList.toggle("redeemed");
        });
    });

    function createFirework(x, y) {
        const colors = ['#00c6ff', '#ffffff', '#ffafbd', '#ffce54', '#d4af37'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 80; i++) { 
            fireworks.push(new FireworkParticle(x, y, color));
        }
    }

    let isFireworksActive = false;
    function startFireworks() {
        if (isFireworksActive) return;
        isFireworksActive = true;
        // Faster launch frequency
        setInterval(() => {
            if (window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 600) {
                createFirework(Math.random() * fwidth, Math.random() * (fheight * 0.5));
            }
        }, 400); // 400ms instead of 800ms
    }

    /* -------------------------------------
       Scroll Reveal Logic & Triggers
    -------------------------------------- */
    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                if (entry.target.classList.contains("letter-section")) {
                    typeLetter();
                }
                if (entry.target.classList.contains("final-message") || entry.target.classList.contains("coupons-section")) {
                    startFireworks();
                }
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));

    /* -------------------------------------
       Twinkling Starfield Animation
    -------------------------------------- */
    const sctx = starCanvas.getContext("2d");
    let swidth, sheight, stars = [];

    function sresize() {
        swidth = window.innerWidth;
        sheight = window.innerHeight;
        starCanvas.width = swidth;
        starCanvas.height = sheight;
        stars = [];
        for (let i = 0; i < 120; i++) {
            stars.push({
                x: Math.random() * swidth,
                y: Math.random() * sheight,
                size: Math.random() * 1.5,
                alpha: Math.random(),
                speed: Math.random() * 0.01 + 0.005,
                dir: 1
            });
        }
    }
    window.addEventListener("resize", sresize);
    sresize();

    function animate() {
        sctx.clearRect(0, 0, swidth, sheight);
        fctx.clearRect(0, 0, fwidth, fheight);

        stars.forEach(s => {
            s.alpha += s.speed * s.dir;
            if (s.alpha > 0.8 || s.alpha < 0.1) s.dir *= -1;
            sctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
            sctx.beginPath();
            sctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            sctx.fill();
        });

        fireworks.forEach((f, index) => {
            f.update();
            f.draw();
            if (f.alpha <= 0) fireworks.splice(index, 1);
        });

        requestAnimationFrame(animate);
    }
    animate();

    /* -------------------------------------
       Floating Balloon Logic
    -------------------------------------- */
    const balloonContainer = document.getElementById("balloon-container");
    function createBalloon() {
        if (!balloonContainer || document.querySelectorAll(".balloon").length > 5) return;
        const balloon = document.createElement("div");
        balloon.className = "balloon";
        const size = Math.random() * 20 + 20;
        const color = Math.random() > 0.5 ? "rgba(255, 206, 84, 0.2)" : "rgba(0, 198, 255, 0.1)";
        balloon.style.cssText = `position: absolute; bottom: -100px; left: ${Math.random() * 100}%; width: ${size}px; height: ${size * 1.2}px; background: ${color}; border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%; box-shadow: inset -5px -5px 15px rgba(0,0,0,0.2); transition: transform 20s linear;`;
        balloonContainer.appendChild(balloon);
        requestAnimationFrame(() => {
            balloon.style.transform = `translate(${(Math.random() - 0.5) * 100}px, -${window.innerHeight + 200}px)`;
        });
        setTimeout(() => { balloon.remove(); }, 20000);
    }
    setInterval(createBalloon, 6000);
});