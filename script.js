// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeNavBtn = document.getElementById('closeNav');
const mobileNavOverlay = document.getElementById('mobileNavOverlay');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMobileMenu() {
    mobileNavOverlay.classList.toggle('active');
    document.body.style.overflow = mobileNavOverlay.classList.contains('active') ? 'hidden' : '';
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

if (closeNavBtn) {
    closeNavBtn.addEventListener('click', toggleMobileMenu);
}

// Close menu when clicking a link
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        toggleMobileMenu();
    });
});

// Close menu when clicking outside content
mobileNavOverlay.addEventListener('click', (e) => {
    if (e.target === mobileNavOverlay) {
        toggleMobileMenu();
    }
});

// Smooth Scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar'); // Note: index.html doesn't have id="navbar" on nav-top, checking...
// Wait, the original script had `const navbar = document.getElementById('navbar');` but looking at index.html, the nav class is `nav-top`.
// Let's check if I missed an ID in my rewrite.
// In Step 10 view_file, line 44: `<nav class="nav-top">`. No ID.
// But Step 11 script.js line 51: `const navbar = document.getElementById('navbar');`.
// This implies the original HTML might have had it or the script was buggy?
// Ah, looking at Step 10 again. Line 44 is just `<nav class="nav-top">`.
// Maybe I should add `id="navbar"` to the nav in index.html or fix the script selector.
// I'll fix the script selector to use `.nav-top`.

let lastScroll = 0;
const navElement = document.querySelector('.nav-top');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navElement.style.background = 'rgba(15, 23, 42, 0.3)';
        navElement.style.backdropFilter = 'blur(10px)';
        navElement.style.webkitBackdropFilter = 'blur(10px)';
        navElement.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    } else {
        navElement.style.background = 'transparent';
        navElement.style.backdropFilter = 'none';
        navElement.style.webkitBackdropFilter = 'none';
        navElement.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elements to animate
const animateElements = document.querySelectorAll(
    '.glass-card, .type-card, .conc-card, .property-card, .formula-category, .important-card, .azeotrope-card, .case-item, .app-card'
);

animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Copy Formula Feature
document.querySelectorAll('.formula-box code, .equations-list code').forEach(code => {
    code.style.cursor = 'pointer';
    code.title = 'Click to copy';

    code.addEventListener('click', function () {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = this.textContent;
            const originalColor = this.style.color;

            this.textContent = '✓ Copied!';
            this.style.color = '#06b6d4'; // Accent color

            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = originalColor;
            }, 1500);
        });
    });
});

// --- Language Toggle Logic ---
const langToggleBtn = document.getElementById('langToggle');
const langText = langToggleBtn.querySelector('.lang-text');
let currentLang = localStorage.getItem('preferredLang') || 'en';

function updateContent(lang) {
    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update button text
    langText.textContent = lang === 'en' ? 'HI' : 'EN';

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Save preference
    localStorage.setItem('preferredLang', lang);
    currentLang = lang;
}

// Initialize
updateContent(currentLang);

// Event Listener
langToggleBtn.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'hi' : 'en';
    updateContent(newLang);
});

console.log('Solutions Chemistry - Interactive features loaded! 🧪');
