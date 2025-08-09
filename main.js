// Main JavaScript file for BELOVED portfolio
console.log('BELOVED portfolio script loaded');

// Loading screen handling
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Initialize loading screen
window.addEventListener('load', function() {
    setTimeout(hideLoadingScreen, 800);
});

// Fallback to ensure loading screen always hides
setTimeout(hideLoadingScreen, 3000);

// DOM ready handling
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded for BELOVED');
    
    // Page transitions with smooth animations
    const pageLinks = document.querySelectorAll('.page-link');
    if (pageLinks.length > 0) {
        pageLinks.forEach(function(link) {
            if (link) {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const href = this.getAttribute('href');
                    
                    // Add fade out effect
                    document.body.style.transition = 'opacity 0.3s ease-out';
                    document.body.style.opacity = '0';
                    
                    setTimeout(function() {
                        window.location.href = href;
                    }, 300);
                });
            }
        });
    }

    // Contact form handling (only if form exists)
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('BELOVED contact form submitted');
            
            // Simulate form processing
            const submitBtn = contactForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                if (successMessage) {
                    successMessage.classList.add('show');
                    contactForm.reset();
                    
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    
                    setTimeout(function() {
                        successMessage.classList.remove('show');
                    }, 5000);
                }
            }, 1000);
        });
    }

    // Enhanced typing animation for BELOVED (only for home page)
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const texts = [
            'Creative Excellence & Innovation',
            'Beautiful Digital Experiences',
            'Modern Web Solutions',
            'Passionate Design & Development',
            'Where Dreams Become Reality'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeWriter() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                setTimeout(() => isDeleting = true, 2500);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
            
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeWriter, speed);
        }

        setTimeout(typeWriter, 1000);
    }

    // Enhanced project filtering with smooth animations
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button with animation
                filterBtns.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                
                // Filter projects with staggered animation
                const projectCards = document.querySelectorAll('.project-card');
                projectCards.forEach(function(card, index) {
                    const category = card.getAttribute('data-category');
                    
                    setTimeout(function() {
                        if (filter === 'all' || category === filter) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    }, index * 50);
                });
            });
        });
    }

    // Skill bar animations (only if skill bars exist)
    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length > 0) {
        // Intersection Observer for skill bar animations
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const skillObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const width = skillBar.getAttribute('data-width');
                    setTimeout(function() {
                        skillBar.style.width = width;
                    }, 200);
                }
            });
        }, observerOptions);

        skillBars.forEach(function(bar) {
            skillObserver.observe(bar);
        });
    }

    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll-based animations
    const animatedElements = document.querySelectorAll('.contact-card, .project-card, .skill-category');
    if (animatedElements.length > 0) {
        const animationObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(function(element) {
            animationObserver.observe(element);
        });
    }

    // Enhanced button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add parallax effect to hero section (if exists)
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = 	ranslateY(px);
        });
    }

    // Console welcome message
    console.log('%c Welcome to BELOVED Portfolio! ', 'color: #3498db; font-size: 16px; font-weight: bold;');
    console.log('%cBuilt with love, passion, and modern web technologies.', 'color: #2c3e50; font-size: 12px;');
});

// Service Worker registration (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('./sw.js')
            .then(function(registration) {
                console.log('BELOVED SW registered successfully:', registration.scope);
            })
            .catch(function(error) {
                console.log('BELOVED SW registration failed:', error);
            });
    });
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('BELOVED Portfolio Error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    setTimeout(function() {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('BELOVED Portfolio Load Time:', Math.round(perfData.loadEventEnd - perfData.fetchStart) + 'ms');
    }, 0);
});
