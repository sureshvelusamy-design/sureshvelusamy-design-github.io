// ========================================
// SMOOTH SCROLLING & NAVIGATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    
    let lastScroll = 0;
    const nav = document.querySelector('.nav');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow when scrolled
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================
    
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
    
    // Observe elements for fade-in animations
    const animatedElements = document.querySelectorAll('.project-card, .skill-card, .cert-card, .capability-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========================================
    // CONTACT FORM HANDLING
    // ========================================
    
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                company: document.getElementById('company').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Show success message (in a real implementation, you'd send this to a server)
            alert('Thank you for your message! This is a demo form. To make it functional, connect it to a backend service like Formspree, EmailJS, or your own server.');
            
            // Reset form
            contactForm.reset();
            
            console.log('Form data:', formData);
        });
    }

    // ========================================
    // SCROLL PROGRESS INDICATOR
    // ========================================
    
    function updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        // You can add a progress bar element if desired
        // document.getElementById('progressBar').style.width = scrolled + '%';
    }
    
    window.addEventListener('scroll', updateScrollProgress);

    // ========================================
    // STAT COUNTER ANIMATION
    // ========================================
    
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Animate numbers when they come into view
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(number) && number > 0) {
                    animateValue(entry.target, 0, number, 2000);
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.card-number, .stat-number').forEach(stat => {
        statObserver.observe(stat);
    });

    // ========================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ========================================
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    function highlightNavOnScroll() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    if (sections.length > 0) {
        window.addEventListener('scroll', highlightNavOnScroll);
    }

    // ========================================
    // PARALLAX EFFECT (SUBTLE)
    // ========================================
    
    function parallaxScroll() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-visual, .capabilities-visual');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
    
    window.addEventListener('scroll', () => {
        requestAnimationFrame(parallaxScroll);
    });

    // ========================================
    // CARD HOVER EFFECTS
    // ========================================
    
    const cards = document.querySelectorAll('.project-card, .skill-card, .visual-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // ========================================
    // MOBILE MENU TOGGLE (if needed)
    // ========================================
    
    // You can add a hamburger menu for mobile if desired
    // This is a basic structure you can expand
    
    const createMobileMenu = () => {
        if (window.innerWidth <= 768) {
            // Add mobile menu functionality here if needed
        }
    };
    
    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();

    // ========================================
    // LAZY LOADING IMAGES (if you add images)
    // ========================================
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // ========================================
    // ACCESSIBILITY IMPROVEMENTS
    // ========================================
    
    // Add keyboard navigation support
    document.querySelectorAll('.btn, .project-card, .skill-card').forEach(element => {
        element.setAttribute('tabindex', '0');
        
        element.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.click();
            }
        });
    });

    // ========================================
    // CONSOLE WELCOME MESSAGE
    // ========================================
    
    console.log('%c Welcome to Suresh Kumar Velusamy\'s Portfolio! ', 'background: #0f4c75; color: white; font-size: 20px; padding: 10px;');
    console.log('%c This portfolio was built with HTML, CSS, and vanilla JavaScript. ', 'color: #3282b8; font-size: 14px;');
    console.log('%c Feel free to customize this template for your own use! ', 'color: #616161; font-size: 12px;');

});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
