/* FLOATING HEARTS CANVAS ANIMATION */
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 15 + 8;
        this.speedY = Math.random() * 1.5 + 0.8;
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.8;
        this.opacity = Math.random() * 0.6 + 0.3;
        this.color = ['#ff4d6d', '#ff8fa3', '#c9184a', '#ffb703', '#ffb3c1'][Math.floor(Math.random() * 5)];
    }

    update() {
        this.y -= this.speedY;
        this.x += Math.sin(this.y * 0.02) * 0.5;

        if (this.y < -30) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        let topCurveHeight = this.size * 0.3;
        ctx.moveTo(this.x, this.y + topCurveHeight);
        ctx.bezierCurveTo(this.x, this.y, this.x - this.size / 2, this.y, this.x - this.size / 2, this.y + topCurveHeight);
        ctx.bezierCurveTo(this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2, this.x, this.y + this.size, this.x, this.y + this.size);
        ctx.bezierCurveTo(this.x, this.y + (this.size + topCurveHeight) / 2, this.x + this.size / 2, this.y + topCurveHeight, this.x + this.size / 2, this.y + topCurveHeight);
        ctx.bezierCurveTo(this.x + this.size / 2, this.y, this.x, this.y, this.x, this.y + topCurveHeight);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}

const hearts = Array.from({ length: 45 }, () => new Heart());

function animate() {
    ctx.clearRect(0, 0, width, height);
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    requestAnimationFrame(animate);
}
animate();

/* OPEN/CLOSE SECRET LOVE LETTER */
function openLetter() {
    document.getElementById('envelope-closed').style.display = 'none';
    document.getElementById('envelope-opened').style.display = 'block';
    createHeartExplosion();
}

/* LIGHTBOX MODAL FUNCTIONALITY */
function openLightbox(imgSrc, title, desc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    modal.style.display = 'flex';
    modalImg.src = imgSrc;
}

function closeLightbox() {
    document.getElementById('imageModal').style.display = 'none';
}

/* LOVE CALCULATOR FUNCTION */
function calculateLove() {
    const name = document.getElementById('partner-name').value.trim();
    const resultDisplay = document.getElementById('love-result');

    if (name === "") {
        resultDisplay.style.fontSize = "1.2rem";
        resultDisplay.innerHTML = "Please enter your name first! ❤️";
        return;
    }

    // Always gives 100% or Infinity Love Score
    resultDisplay.style.fontSize = "2.2rem";
    resultDisplay.innerHTML = `<i class="fa-solid fa-heart-pulse"></i> 100% Infinite Love! <i class="fa-solid fa-heart-pulse"></i>`;
    createHeartExplosion();
}

/* HEART EXPLOSION EFFECT ON CLICK */
function createHeartExplosion() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const h = new Heart();
            h.x = width / 2 + (Math.random() * 200 - 100);
            h.y = height / 2;
            h.speedY = Math.random() * 4 + 2;
            hearts.push(h);
            setTimeout(() => hearts.shift(), 3000);
        }, i * 50);
    }
}

/* SPAWN HEART ON SCREEN CLICK */
window.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && e.target.tagName !== 'INPUT') {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.color = '#ff4d6d';
        heart.style.fontSize = '24px';
        heart.style.pointerEvents = 'none';
        heart.style.transition = 'all 1s ease';
        heart.style.zIndex = '9999';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = 'translateY(-60px) scale(1.5)';
            heart.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 1050);
    }
});