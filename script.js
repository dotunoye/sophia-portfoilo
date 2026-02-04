/* ================================================================
   PORTFOLIO WEBSITE - AMARA OKONKWO
   Vanilla JavaScript for Interactivity & Animation
   ================================================================ */

// ================================================================
// 1. MOBILE NAVIGATION
// ================================================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ================================================================
// 2. STICKY NAVBAR WITH SCROLL EFFECT
// ================================================================

const navbar = document.getElementById('navbar');
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    // Add shadow when scrolled
    if (scrollPosition > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollPosition = scrollPosition;
});

// ================================================================
// 3. ACTIVE NAVIGATION LINK DETECTION
// ================================================================

const observerOptions = {
    threshold: 0.3,
    rootMargin: '-60px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            // Add active class to current section link
            const activeLink = document.querySelector(
                `.nav-link[href="#${entry.target.id}"]`
            );
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

// ================================================================
// 4. SCROLL ANIMATIONS WITH INTERSECTION OBSERVER
// ================================================================

const fadeInElements = document.querySelectorAll('.fade-in-on-scroll');
const slideInElements = document.querySelectorAll('.slide-in-on-scroll');
const allAnimatedElements = [...fadeInElements, ...slideInElements];

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once animated
            animationObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

allAnimatedElements.forEach(element => {
    animationObserver.observe(element);
});

// ================================================================
// 5. SMOOTH SCROLLING FOR ANCHOR LINKS
// ================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();

            const target = document.querySelector(href);
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ================================================================
// 6. CONTACT FORM HANDLING
// ================================================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    // Validation
    if (!name || !email || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Simulate form submission (in production, this would send to a server)
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate delay
    setTimeout(() => {
        // Success message
        showFormMessage(
            `Thank you, ${name}! Your message has been received. I'll get back to you within 24 hours.`,
            'success'
        );

        // Reset form
        contactForm.reset();

        // Restore button
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Log form data (in production, this would be sent to server)
        console.log('Form submitted:', { name, email, subject, message });
    }, 1500);
});

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// ================================================================
// 7. HOVER EFFECTS ON PROJECT CARDS
// ================================================================

const projectItems = document.querySelectorAll('.project-item');

projectItems.forEach(item => {
    const image = item.querySelector('.project-image img');

    item.addEventListener('mouseenter', () => {
        if (image) {
            image.style.transform = 'scale(1.1)';
        }
    });

    item.addEventListener('mouseleave', () => {
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// ================================================================
// 8. LAZY LOADING FOR IMAGES
// ================================================================

// Use native lazy loading where supported
const images = document.querySelectorAll('img[loading="lazy"]');

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Image loading is handled by browser with loading="lazy"
                // This is a fallback for custom behavior if needed
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ================================================================
// 9. STAT COUNTERS (ANIMATED COUNT UP)
// ================================================================

const statsSection = document.querySelector('.about-stats');
const statCards = document.querySelectorAll('.stat-card h3');

let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

function animateStats() {
    statCards.forEach(card => {
        const targetValue = parseInt(card.textContent.replace(/\D/g, ''));
        const suffix = card.textContent.replace(/\d/g, '').trim();
        let currentValue = 0;
        const increment = Math.ceil(targetValue / 30);
        const duration = 30;

        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counter);
            }
            card.textContent = currentValue + suffix;
        }, duration);
    });
}

// ================================================================
// 10. TIMELINE ANIMATION (SEQUENTIAL)
// ================================================================

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Stagger animation for timeline items
            const index = Array.from(timelineItems).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.1}s`;
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

timelineItems.forEach(item => {
    timelineObserver.observe(item);
});

// ================================================================
// 11. BUTTON RIPPLE EFFECT
// ================================================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Remove existing ripple
        const existingRipple = this.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        this.appendChild(ripple);
    });
});

// ================================================================
// 12. KEYBOARD NAVIGATION SUPPORT
// ================================================================

// Add keyboard support for navigation links
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ================================================================
// 13. SCROLL TO TOP FUNCTIONALITY
// ================================================================

// Create scroll-to-top button
const createScrollToTop = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Scroll to top');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--color-primary);
        color: var(--color-text-dark);
        border: none;
        border-radius: 50%;
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 99;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-lg);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.display = 'flex';
        } else {
            button.style.opacity = '0';
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseover', () => {
        button.style.transform = 'translateY(-5px)';
        button.style.boxShadow = 'var(--shadow-xl)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = 'var(--shadow-lg)';
    });
};

// Initialize scroll-to-top button when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createScrollToTop);
} else {
    createScrollToTop();
}

// ================================================================
// 14. PERFORMANCE: Debounce function for scroll events
// ================================================================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ================================================================
// 15. ACCESSIBILITY: Focus management
// ================================================================

// Add visible focus indicator
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.style.outlineOffset = '2px';
    }
});

document.addEventListener('mousedown', () => {
    document.body.style.outlineOffset = '-4px';
});

// ================================================================
// 16. DYNAMIC YEAR IN FOOTER
// ================================================================

const footerYearElement = document.querySelector('.footer-bottom p');
if (footerYearElement) {
    const currentYear = new Date().getFullYear();
    footerYearElement.textContent = footerYearElement.textContent.replace(/2025/, currentYear.toString());
}

// ================================================================
// 17. PREFETCH PERFORMANCE - Link prefetching hints
// ================================================================

function addPrefetchHints() {
    const links = [
        { rel: 'prefetch', href: 'portfolio.pdf' }
    ];

    links.forEach(link => {
        const linkElement = document.createElement('link');
        linkElement.rel = link.rel;
        linkElement.href = link.href;
        document.head.appendChild(linkElement);
    });
}

addPrefetchHints();

// ================================================================
// 18. FORM FIELD REAL-TIME VALIDATION
// ================================================================

const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });

    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            validateField(input);
        }
    });
});

function validateField(field) {
    let isValid = true;
    const errorClass = 'error';

    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
    }

    if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(field.value);
    }

    if (isValid) {
        field.classList.remove(errorClass);
    } else {
        field.classList.add(errorClass);
    }

    return isValid;
}

// ================================================================
// 19. ANALYTICS & TRACKING (Placeholder)
// ================================================================

// Track section views
function trackSectionView(sectionId) {
    console.log(`User viewed section: ${sectionId}`);
    // In production, send to analytics service
}

const trackingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            trackSectionView(entry.target.id);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('section').forEach(section => {
    trackingObserver.observe(section);
});

// ================================================================
// 20. INIT - Log Performance Metrics
// ================================================================

window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
});

// ================================================================
// 21. PRINT OPTIMIZATION
// ================================================================

function setupPrintStyles() {
    window.addEventListener('beforeprint', () => {
        document.body.style.backgroundColor = 'white';
    });

    window.addEventListener('afterprint', () => {
        document.body.style.backgroundColor = '';
    });
}

setupPrintStyles();

// ================================================================
// 22. MEMORY CLEANUP & OPTIMIZATION
// ================================================================

window.addEventListener('unload', () => {
    // Clean up observers
    sectionObserver.disconnect();
    animationObserver.disconnect();
    statsObserver.disconnect();
    timelineObserver.disconnect();
    trackingObserver.disconnect();
});

console.log('✓ Portfolio website initialized successfully');
