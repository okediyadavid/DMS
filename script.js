// Dynamic Year Update
function updateYear() {
    const yearElement = document.getElementById('year');
    const currentYear = new Date().getFullYear();
    yearElement.textContent = currentYear;
}

// Call on page load
updateYear();

// Newsletter Form Handling
const newsletterForm = document.getElementById('newsletterForm');
const formMessage = document.getElementById('formMessage');

newsletterForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    const submitBtn = this.querySelector('.newsletter-btn');

    // Validate email
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Subscribing...';
    showMessage('Processing your subscription...', 'info');

    try {
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email })
        });

        const data = await response.json();

        if (data.success) {
            // Show success message
            showMessage('🎉 ' + data.message, 'success');

            // Reset form
            emailInput.value = '';

            // Clear message after 8 seconds
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.classList.remove('success', 'error', 'info');
            }, 8000);

        } else {
            // Show error message
            showMessage('❌ ' + data.message, 'error');
        }

    } catch (error) {
        console.error('Newsletter subscription error:', error);
        showMessage('❌ Network error. Please check your connection and try again.', 'error');
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Subscribe';
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('success', 'error', 'info');
    if (type) {
        formMessage.classList.add(type);
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and other elements
document.querySelectorAll('.service-card, .goal-icon, .contact-item').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    const currentScrollPosition = window.pageYOffset;

    if (currentScrollPosition > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScrollPosition = currentScrollPosition;
});

// Contact button functionality
const contactBtn = document.querySelector('.contact-btn');
if (contactBtn) {
    contactBtn.addEventListener('click', function () {
        const mailtoLink = 'mailto:info@dmsconsult.ng?subject=Inquiry%20from%20Website';
        window.location.href = mailtoLink;
    });
}

// Parallax effect on hero section (optional enhancement)
const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        const heroBgImage = hero.querySelector('.hero-bg-image');

        if (heroBgImage && scrollPosition < hero.offsetHeight) {
            heroBgImage.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
}

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');

    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = event.clientX - button.offsetLeft - radius + 'px';
    circle.style.top = event.clientY - button.offsetTop - radius + 'px';
    circle.classList.add('ripple');

    const ripple = button.querySelector('.ripple');
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

// Add event listeners to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add ripple styles
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Lazy load images if any
const images = document.querySelectorAll('img[loading="lazy"]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Form input focus animation
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', function () {
        this.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function () {
        this.style.transform = 'scale(1)';
    });
});

// Add smooth transition to form inputs
const inputStyle = document.createElement('style');
inputStyle.textContent = `
    input, textarea {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(inputStyle);

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const closeSidebar = document.querySelector('.close-sidebar');
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');

    if (hamburger && sidebar) {
        // Toggle sidebar when hamburger is clicked
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            sidebar.classList.toggle('active');
            document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
        });

        // Close sidebar when close button is clicked
        closeSidebar.addEventListener('click', () => {
            hamburger.classList.remove('active');
            sidebar.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close sidebar when a link is clicked
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                sidebar.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active') &&
                !sidebar.contains(e.target) &&
                !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                sidebar.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

window.addEventListener('resize', setupMobileMenu);
setupMobileMenu();

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Prevent flash on load
document.body.style.opacity = '0';
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease-out';
});
