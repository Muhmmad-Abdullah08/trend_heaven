// ========================================
// TREND HEAVEN - SUNSET THEME WITH CURSOR TRAIL
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // ======================
    // MAGICAL CURSOR TRAIL
    // ======================
    const cursorTrail = document.querySelector('.cursor-trail');
    const trailParticles = [];
    const particleCount = 15; // Number of particles in the trail
    const particleSizeBase = 8; // Base size of particles
    const particleLifetime = 800; // How long particles live (ms)
    const particleSpread = 15; // How spread out the particles are
    
    // Create trail particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'trail-particle';
        particle.style.zIndex = 10000 - i; // Ensure proper layering
        cursorTrail.appendChild(particle);
        trailParticles.push({
            element: particle,
            x: 0,
            y: 0,
            size: particleSizeBase - (i * 0.3),
            opacity: 1 - (i * 0.05),
            age: 0,
            maxAge: particleLifetime + (i * 30)
        });
    }
    
    // Track mouse position
    let mouseX = 0;
    let mouseY = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    
    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create a new particle at the cursor position
        createParticle(mouseX, mouseY);
    });
    
    // Touch move event for mobile/tablet (limited support)
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
            createParticle(mouseX, mouseY);
        }
    }, { passive: true });
    
    // Create a new particle at the specified position
    function createParticle(x, y) {
        // Find the oldest particle to reuse
        const oldestParticle = trailParticles.reduce((oldest, current) => 
            current.age > oldest.age ? current : oldest
        );
        
        // Reset the oldest particle to the new position
        if (oldestParticle.age > oldestParticle.maxAge * 0.7) {
            oldestParticle.x = x;
            oldestParticle.y = y;
            oldestParticle.age = 0;
            oldestParticle.element.style.opacity = oldestParticle.opacity;
            oldestParticle.element.style.transform = `translate(${x}px, ${y}px) scale(1)`;
        }
    }
    
    // Animation loop for particles
    function animateParticles() {
        trailParticles.forEach(particle => {
            if (particle.age < particle.maxAge) {
                particle.age += 16; // Approximate ms per frame
                
                // Calculate size and opacity based on age
                const lifeRatio = 1 - (particle.age / particle.maxAge);
                const size = particle.size * lifeRatio * 1.5;
                const opacity = lifeRatio * particle.opacity;
                
                // Apply styles
                particle.element.style.width = `${size}px`;
                particle.element.style.height = `${size}px`;
                particle.element.style.opacity = opacity;
                particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px) scale(${lifeRatio})`;
            }
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    // Start the animation loop
    animateParticles();
    
    // Update particle positions to follow the mouse with delay
    function updateParticlePositions() {
        let currentX = mouseX;
        let currentY = mouseY;
        
        // Make particles follow the mouse with decreasing delay
        for (let i = trailParticles.length - 1; i >= 0; i--) {
            const particle = trailParticles[i];
            
            if (i === trailParticles.length - 1) {
                // First particle follows mouse directly
                particle.x = currentX;
                particle.y = currentY;
            } else {
                // Subsequent particles follow the previous particle with offset
                const prevParticle = trailParticles[i + 1];
                particle.x = prevParticle.x + (Math.random() - 0.5) * particleSpread;
                particle.y = prevParticle.y + (Math.random() - 0.5) * particleSpread;
            }
        }
        
        requestAnimationFrame(updateParticlePositions);
    }
    
    // Start position updates
    updateParticlePositions();
    
    // Hide cursor trail on mobile devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursorTrail.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // ======================
    // HERO SLIDER FUNCTIONALITY
    // ======================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    let currentSlide = 0;
    let slideInterval;
    const totalSlides = slides.length;

    // Initialize slider
    function initSlider() {
        // Clear any existing interval
        clearInterval(slideInterval);
        
        // Set up auto-rotation
        slideInterval = setInterval(() => {
            goToSlide((currentSlide + 1) % totalSlides);
        }, 5000);
        
        // Set up event listeners
        prevBtn.addEventListener('click', () => {
            goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
            resetInterval();
        });
        
        nextBtn.addEventListener('click', () => {
            goToSlide((currentSlide + 1) % totalSlides);
            resetInterval();
        });
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                goToSlide(index);
                resetInterval();
            });
        });
    }

    // Navigate to specific slide
    function goToSlide(index) {
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        // Update current slide index
        currentSlide = index;
        
        // Add active class to new slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        // Update slide content animation
        const activeSlideContent = slides[currentSlide].querySelector('.slide-content');
        activeSlideContent.style.animation = 'none';
        setTimeout(() => {
            activeSlideContent.style.animation = 'fadeInUp 1s ease-out';
        }, 10);
    }

    // Reset auto-rotation interval
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            goToSlide((currentSlide + 1) % totalSlides);
        }, 5000);
    }

    // Initialize the slider
    initSlider();

    // ======================
    // MOBILE NAVIGATION
    // ======================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'rotate(0deg) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0deg) translate(0, 0)';
        }
    });
    
    // Close mobile menu when link is clicked
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Reset hamburger icon
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'rotate(0deg) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0deg) translate(0, 0)';
        });
    });

    // ======================
    // ADD TO CART FUNCTIONALITY
    // ======================
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let itemCount = 0;
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Get product info
            const product = button.getAttribute('data-product');
            const price = parseFloat(button.getAttribute('data-price'));
            
            // Update cart count
            itemCount++;
            cartCount.textContent = itemCount;
            cartCount.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 300);
            
            // Visual feedback on button
            const originalText = button.querySelector('.button-text').textContent;
            button.querySelector('.button-text').textContent = 'ADDED!';
            button.style.background = 'linear-gradient(135deg, #10b981, #0ea5e9)';
            button.style.color = 'white';
            
            // Show cart icon pulse
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.style.transform = 'scale(1.3)';
            cartIcon.style.color = '#10b981';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
                cartIcon.style.color = '';
            }, 400);
            
            // Reset button after delay
            setTimeout(() => {
                button.querySelector('.button-text').textContent = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 1500);
            
            // Show confirmation toast (simulated)
            showNotification(`${product} added to cart! ($${price.toFixed(2)})`);
        });
    });
    
    // ======================
    // SCROLL EFFECTS
    // ======================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        // Navbar scroll effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Product card scroll animation
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Initialize product cards with animation delay
    document.querySelectorAll('.product-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease-out, transform 0.6s ease-out ${index * 0.1}s`;
    });

    // ======================
    // UTILITY FUNCTIONS
    // ======================
    // Notification system (simulated cart confirmation)
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div class="notification">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${message}</span>
            </div>
        `;
        
        // Style notification
        notification.style.position = 'fixed';
        notification.style.bottom = '25px';
        notification.style.right = '25px';
        notification.style.zIndex = '9999';
        notification.style.background = 'rgba(255, 255, 255, 0.95)';
        notification.style.color = '#0ea5e9';
        notification.style.border = '1px solid rgba(249, 115, 22, 0.3)';
        notification.style.borderRadius = '50px';
        notification.style.padding = '12px 25px';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.gap = '10px';
        notification.style.boxShadow = '0 0 20px rgba(249, 115, 22, 0.25)';
        notification.style.fontFamily = "'Orbitron', sans-serif";
        notification.style.fontSize = '0.95rem';
        notification.style.transform = 'translateY(100px) scale(0.8)';
        notification.style.opacity = '0';
        notification.style.transition = 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)';
        
        // Add to body
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0) scale(1)';
            notification.style.opacity = '1';
        }, 10);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateY(-20px) scale(0.95)';
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 400);
        }, 2500);
    }
    
    // Initialize scroll effects on load
    setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
    }, 300);
});