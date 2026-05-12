// Generate starry sky in the hero section
function generateStars() {
    const starfield = document.getElementById('starfield');
    if (!starfield) return;

    const count = 160;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.75 + 0.2;
        const size = Math.random() * 2.4 + 0.8;
        star.style.width = star.style.height = size + 'px';
        const twinkleDuration = Math.random() * 2 + 2.5;
        const driftDuration = Math.random() * 8 + 10;
        const delay = Math.random() * 4;
        star.style.animation = `star-twinkle ${twinkleDuration}s infinite ease-in-out alternate ${delay}s, star-drift ${driftDuration}s infinite ease-in-out alternate ${delay}s`;
        starfield.appendChild(star);
    }
}

// Reveal sections on scroll
function initScrollReveal() {
    const items = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });

    items.forEach(item => observer.observe(item));
}

// Floating hover interaction for headings and buttons
function applyFloatingAnimation() {
    const targets = document.querySelectorAll('h1, h2, .btn, .project-card, .achievement-card');
    targets.forEach(el => {
        el.addEventListener('mousemove', (event) => {
            const rect = el.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            el.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

// Contact button scroll to contact section
function initContactButton() {
    const contactButton = document.getElementById('contact-button');
    if (!contactButton) return;

    contactButton.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

function initTaglineLoop() {
    const tagline = document.getElementById('hero-tagline');
    if (!tagline) return;

    const phrases = [
        '"Sáng tạo không bao giờ có giới hạn và thành công của mỗi người là khác nhau."',
        'Tôi Yêu Thích Sáng Tạo.'
    ];
    let index = 0;

    tagline.textContent = phrases[index];

    setInterval(() => {
        tagline.classList.add('fade-out');
        setTimeout(() => {
            index = (index + 1) % phrases.length;
            tagline.textContent = phrases[index];
            tagline.classList.remove('fade-out');
            tagline.classList.add('fade-in');
            setTimeout(() => tagline.classList.remove('fade-in'), 500);
        }, 500);
    }, 4200);
}

// Upload avatar image and save in localStorage
function uploadAvatar() {
    const fileInput = document.getElementById('avatar-input');
    if (fileInput) {
        fileInput.click();
    }
}

function initAvatarUpload() {
    const fileInput = document.getElementById('avatar-input');
    const avatar = document.getElementById('avatar');
    if (!fileInput || !avatar) return;

    fileInput.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            avatar.src = e.target.result;
            localStorage.setItem('userAvatar', e.target.result);
        };
        reader.readAsDataURL(file);
    });

    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
        avatar.src = savedAvatar;
    }
}

window.addEventListener('DOMContentLoaded', function () {
    generateStars();
    initScrollReveal();
    applyFloatingAnimation();
    initContactButton();
    initTaglineLoop();
    initAvatarUpload();
});
