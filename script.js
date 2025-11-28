// Initialize Lucide icons
lucide.createIcons();

// Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

// Toggle Menu Function
function toggleMenu(show) {
    const isHidden = mobileMenu.classList.contains('hidden');
    const shouldShow = show === undefined ? isHidden : show;

    if (shouldShow) {
        mobileMenu.classList.remove('hidden');
        menuIcon.setAttribute('data-lucide', 'x');
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
}

// Event Listeners
mobileMenuBtn.addEventListener('click', () => toggleMenu());

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Form submitted:', Object.fromEntries(new FormData(e.target)));
    alert('Message sent!');
    e.target.reset();
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeIn');
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section:not(#home)');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Skill cards animation
    const skillCards = document.querySelectorAll('.skill-card');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // Remove delay after animation so hover isn't delayed
                setTimeout(() => {
                    entry.target.style.transitionDelay = '0s';
                }, 1000);

                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Better approach: Use a class for the visible state
    skillCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.transitionDelay = `${index * 0.1}s`;
        skillObserver.observe(card);
    });
});

// Typing Effect
const textToType = "Suhani Kaleeshwaran";
const typingElement = document.getElementById('typing-text');
let charIndex = 0;

function typeText() {
    if (charIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 150);
    }
}

// Start typing when page loads
window.addEventListener('load', () => {
    setTimeout(typeText, 1000); // Start after 1s delay
});
