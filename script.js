// ========== DONUT DATA ==========
const donuts = [
    {
        name: 'Classic',
        subtitle: 'Glazed Donut',
        image: 'images/1.png',
        desc: 'Glaçage vanille classique avec sprinkles arc-en-ciel pour une explosion de couleurs et de saveurs à chaque bouchée.',
        price: '3.50€',
        theme: 'theme-classic',
        sprinkleColors: ['#FF6B9D', '#4CAF50', '#FFC107', '#2196F3', '#9C27B0', '#FF5722', '#FFFFFF']
    },
    {
        name: 'Sweet',
        subtitle: 'Pastel Donut',
        image: 'images/2.png',
        desc: 'Glaçage blanc onctueux avec des sprinkles pastel rose, bleu et orange. La douceur incarnée pour les amateurs de raffinement.',
        price: '3.80€',
        theme: 'theme-pink',
        sprinkleColors: ['#FFB6C1', '#FFC8DD', '#FFAFCC', '#BDE0FE', '#A2D2FF', '#FFD6E0']
    },
    {
        name: 'Honey',
        subtitle: 'Sunshine Donut',
        image: 'images/3.png',
        desc: 'Glaçage miel doré intense avec pépites de chocolat noir et blanc. Une explosion de saveurs gourmandes et ensoleillées.',
        price: '3.90€',
        theme: 'theme-yellow',
        sprinkleColors: ['#6B3410', '#3D1F09', '#FFFFFF', '#8B4513', '#FFB800', '#D2691E']
    }
];

// ========== NAVIGATION SCROLL EFFECT ==========
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== ACTIVE LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ========== MOBILE MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinksMenu.classList.remove('open');
    });
});

// ========== THEME SWITCHER ==========
const thumbnails = document.querySelectorAll('.thumb');
const mainDonut = document.getElementById('mainDonut');
const donutName = document.getElementById('donutName');
const donutDesc = document.getElementById('donutDesc');
const donutPrice = document.getElementById('donutPrice');
const heroSubtitle = document.querySelector('.hero-title .line2');
const body = document.body;

let currentTheme = 'theme-classic';
let currentDonutIndex = 0;

function switchTheme(index, event) {
    if (index === currentDonutIndex) return;

    const donut = donuts[index];
    currentDonutIndex = index;

    // Ripple effect from click point
    if (event) {
        createRipple(event.clientX, event.clientY);
    }

    // Update active thumbnail
    thumbnails.forEach(t => t.classList.remove('active'));
    thumbnails[index].classList.add('active');

    // Spin animation on main donut
    mainDonut.classList.add('spinning');

    // After half of animation, swap content
    setTimeout(() => {
        mainDonut.src = donut.image;
        donutName.textContent = donut.name;
        heroSubtitle.textContent = donut.subtitle;
        donutDesc.textContent = donut.desc;
        donutPrice.textContent = donut.price;
    }, 300);

    setTimeout(() => {
        mainDonut.classList.remove('spinning');
    }, 600);

    // Switch body theme (smooth color transition via CSS variables)
    body.classList.remove(currentTheme);
    body.classList.add(donut.theme);
    currentTheme = donut.theme;

    // Update sprinkles colors
    sprinkleColors = donut.sprinkleColors;
}

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'theme-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    document.body.appendChild(ripple);

    requestAnimationFrame(() => {
        ripple.classList.add('active');
    });

    setTimeout(() => ripple.remove(), 1000);
}

thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', (e) => switchTheme(index, e));
});

// Also clicking a menu card switches the hero theme
document.querySelectorAll('.menu-card').forEach((card) => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add')) return;
        const theme = card.dataset.theme;
        const index = donuts.findIndex(d => d.theme === theme);
        if (index !== -1) {
            switchTheme(index, e);
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== SPRINKLES CANVAS ANIMATION ==========
const canvas = document.getElementById('sprinkles');
const ctx = canvas.getContext('2d');
let sprinkles = [];
let sprinkleColors = donuts[0].sprinkleColors;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Sprinkle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 6 + 3;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
        this.color = sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)];
        this.length = Math.random() * 8 + 6;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height + 20) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.roundRect(-this.size / 2, -this.length / 2, this.size, this.length, this.size / 2);
        ctx.fill();
        ctx.restore();
    }
}

// Initialize sprinkles
for (let i = 0; i < 40; i++) {
    sprinkles.push(new Sprinkle());
}

function animateSprinkles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sprinkles.forEach(s => {
        s.update();
        s.draw();
    });
    requestAnimationFrame(animateSprinkles);
}
animateSprinkles();

// ========== SCROLL REVEAL ANIMATION ==========
const revealElements = document.querySelectorAll(
    '.menu-card, .review-card, .feature, .story-image, .story-content, .section-header'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => observer.observe(el));

// ========== ADD TO CART NOTIFICATION ==========
const addButtons = document.querySelectorAll('.btn-add');
let cartCount = 0;

addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        cartCount++;
        showNotification(`Donut ajouté au panier ! (${cartCount})`);

        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#4CAF50';

        // burst animation
        burstAt(btn);

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
        }, 1500);
    });
});

function burstAt(element) {
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${cx}px;
            top: ${cy}px;
            width: 8px;
            height: 8px;
            background: ${sprinkleColors[i % sprinkleColors.length]};
            border-radius: 2px;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / 12;
        const distance = 80;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        requestAnimationFrame(() => {
            particle.style.transform = `translate(${tx}px, ${ty}px) rotate(${360}deg)`;
            particle.style.opacity = '0';
        });

        setTimeout(() => particle.remove(), 800);
    }
}

function showNotification(message) {
    let notif = document.querySelector('.notification');
    if (!notif) {
        notif = document.createElement('div');
        notif.className = 'notification';
        document.body.appendChild(notif);

        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 30px;
                background: #fff;
                color: #1a1a2e;
                padding: 18px 25px;
                border-radius: 15px;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
                z-index: 9999;
                font-weight: 500;
                transform: translateX(420px);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                border-left: 4px solid var(--primary, #FF5C8A);
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification::before {
                content: '\\f00c';
                font-family: 'Font Awesome 6 Free';
                font-weight: 900;
                color: #4caf50;
                font-size: 1.2rem;
            }
            @media (max-width: 768px) {
                .notification {
                    right: 15px;
                    left: 15px;
                    top: 85px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    notif.textContent = message;
    notif.classList.add('show');

    clearTimeout(notif.timeoutId);
    notif.timeoutId = setTimeout(() => {
        notif.classList.remove('show');
    }, 2500);
}

// ========== PARALLAX EFFECT ON HERO ==========
const heroImage = document.querySelector('.hero-image');
const floatingItems = document.querySelectorAll('.floating-item');

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 992) return;

    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    if (heroImage) {
        heroImage.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    }

    floatingItems.forEach((item, i) => {
        const factor = (i + 1) * 8;
        item.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
});

// ========== AUTO-ROTATE THEMES (optional showcase) ==========
let autoRotateInterval = null;
let userInteracted = false;

function startAutoRotate() {
    if (userInteracted) return;
    autoRotateInterval = setInterval(() => {
        if (userInteracted) {
            clearInterval(autoRotateInterval);
            return;
        }
        const nextIndex = (currentDonutIndex + 1) % donuts.length;
        switchTheme(nextIndex);
    }, 5000);
}

// Stop auto-rotate on any interaction
['click', 'touchstart', 'wheel'].forEach(evt => {
    document.addEventListener(evt, () => {
        userInteracted = true;
        if (autoRotateInterval) clearInterval(autoRotateInterval);
    }, { once: true });
});

// Start auto-rotate after 4 seconds
setTimeout(startAutoRotate, 4000);

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Polyfill for roundRect (Safari older)
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
        if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
        else r = Object.assign({ tl: 0, tr: 0, br: 0, bl: 0 }, r);
        this.beginPath();
        this.moveTo(x + r.tl, y);
        this.lineTo(x + w - r.tr, y);
        this.quadraticCurveTo(x + w, y, x + w, y + r.tr);
        this.lineTo(x + w, y + h - r.br);
        this.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
        this.lineTo(x + r.bl, y + h);
        this.quadraticCurveTo(x, y + h, x, y + h - r.bl);
        this.lineTo(x, y + r.tl);
        this.quadraticCurveTo(x, y, x + r.tl, y);
        this.closePath();
        return this;
    };
}
