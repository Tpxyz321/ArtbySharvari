// Art by Sharvari - Premium Portfolio Website JavaScript
// Professional, sophisticated interactions and functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 Art by Sharvari website initializing...');
    
    // =================================
    // GLOBAL VARIABLES & CONSTANTS
    // =================================
    
    const state = {
        isMenuOpen: false,
        currentFilter: 'all',
        lightboxOpen: false,
        scrollPosition: 0
    };
    
    const elements = {
        // Navigation elements
        mobileToggle: document.getElementById('mobile-toggle'),
        navMenu: document.getElementById('nav-menu'),
        navLinks: document.querySelectorAll('.nav-link'),
        mainNav: document.getElementById('main-nav'),
        
        // Promotional banner
        promoBanner: document.getElementById('promo-banner'),
        promoClose: document.getElementById('promo-close'),
        
        // Gallery elements
        filterButtons: document.querySelectorAll('.filter-btn'),
        galleryItems: document.querySelectorAll('.gallery-item'),
        galleryGrid: document.getElementById('gallery-grid'),
        
        // Lightbox elements
        lightboxModal: document.getElementById('lightbox-modal'),
        lightboxClose: document.getElementById('lightbox-close'),
        lightboxImg: document.getElementById('lightbox-img'),
        lightboxTitle: document.getElementById('lightbox-title'),
        lightboxDescription: document.getElementById('lightbox-description'),
        lightboxMedium: document.getElementById('lightbox-medium'),
        lightboxDimensions: document.getElementById('lightbox-dimensions'),
        lightboxYear: document.getElementById('lightbox-year'),
        
        // Forms
        contactForm: document.getElementById('contact-form'),
        newsletterForm: document.getElementById('newsletter-form'),
        
        // Shop elements
        addToCollectionButtons: document.querySelectorAll('.btn-add-to-collection'),
        quickViewButtons: document.querySelectorAll('.quick-view'),
        sortSelect: document.getElementById('sort-select')
    };
    
    // Artwork data for lightbox functionality
    const artworkData = {
        'tranquil-shore': {
            title: 'Tranquil Shore',
            description: 'A serene coastal painting capturing the peaceful essence of ocean shores with gentle waves and warm sunlight',
            medium: 'Acrylic on canvas',
            dimensions: '6" × 6" × 1.5"',
            year: '2024',
            image: 'https://pplx-res.cloudinary.com/image/upload/v1755275856/pplx_project_search_images/b8f83bb352e79f77e738ffccd070313b99247ee7.png'
        },
        'ocean-stillness': {
            title: 'Ocean Stillness',
            description: 'Deep blue abstract seascape evoking the profound calm of still waters',
            medium: 'Acrylic on canvas',
            dimensions: '8" × 10" × 1.5"',
            year: '2024',
            image: 'https://pplx-res.cloudinary.com/image/upload/v1755275856/pplx_project_search_images/f726a59cd58f19519e00dff0221e8b570407a1f6.png'
        },
        'tropical-dreamscape': {
            title: 'Tropical Dreamscape II',
            description: 'Vibrant tropical scene with palm trees and sailboats in warm sunset colors',
            medium: 'Acrylic on canvas',
            dimensions: '6" × 12" × 1.5"',
            year: '2024',
            image: 'https://pplx-res.cloudinary.com/image/upload/v1755275857/pplx_project_search_images/5c65ad8d9f9b6a34564c7b8b18ffff2b16de5291.png'
        },
        'abstract-landscape': {
            title: 'Abstract Landscape',
            description: 'Expressive landscape with earthy tones and textured brushwork',
            medium: 'Acrylic on canvas',
            dimensions: '9" × 12" × 1.5"',
            year: '2024',
            image: 'https://pplx-res.cloudinary.com/image/upload/v1755275857/pplx_project_search_images/5cee652e4d48c951830488660849b55068825f61.png'
        },
        'palm-dreamscape': {
            title: 'Palm Dreamscape',
            description: 'Tropical paradise featuring vibrant palms in an abstract dreamlike composition',
            medium: 'Acrylic on canvas',
            dimensions: '6" × 8" × 1.5"',
            year: '2024',
            image: 'https://pplx-res.cloudinary.com/image/upload/v1755275857/pplx_project_search_images/5c65ad8d9f9b6a34564c7b8b18ffff2b16de5291.png'
        }
    };
    
    // =================================
    // UTILITY FUNCTIONS
    // =================================
    
    function debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(this, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(this, args);
        };
    }
    
    function smoothScrollTo(element, offset = 0) {
        if (!element) return;
        
        const targetPosition = element.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    function showNotification(message, type = 'success', duration = 4000) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
            max-width: 300px;
            font-size: 14px;
            font-weight: 400;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Trigger slide-in animation
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto-remove after duration
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
    
    // =================================
    // PROMOTIONAL BANNER
    // =================================
    
    function initPromoBanner() {
        if (!elements.promoBanner || !elements.promoClose) return;
        
        // Check if banner was previously dismissed (skip localStorage for sandbox)
        elements.promoClose.addEventListener('click', function() {
            elements.promoBanner.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                elements.promoBanner.style.display = 'none';
            }, 300);
        });
    }
    
    // =================================
    // MOBILE NAVIGATION
    // =================================
    
    function initMobileNavigation() {
        if (!elements.mobileToggle || !elements.navMenu) return;
        
        elements.mobileToggle.addEventListener('click', function() {
            state.isMenuOpen = !state.isMenuOpen;
            
            elements.mobileToggle.classList.toggle('active', state.isMenuOpen);
            elements.navMenu.classList.toggle('active', state.isMenuOpen);
            
            // Prevent body scroll when menu is open
            if (state.isMenuOpen) {
                state.scrollPosition = window.pageYOffset;
                document.body.style.position = 'fixed';
                document.body.style.top = `-${state.scrollPosition}px`;
                document.body.style.width = '100%';
            } else {
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                window.scrollTo(0, state.scrollPosition);
            }
        });
        
        // Close menu when clicking nav links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (state.isMenuOpen) {
                    state.isMenuOpen = false;
                    elements.mobileToggle.classList.remove('active');
                    elements.navMenu.classList.remove('active');
                    document.body.style.position = '';
                    document.body.style.top = '';
                    document.body.style.width = '';
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (state.isMenuOpen && 
                !elements.mobileToggle.contains(e.target) && 
                !elements.navMenu.contains(e.target)) {
                state.isMenuOpen = false;
                elements.mobileToggle.classList.remove('active');
                elements.navMenu.classList.remove('active');
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
            }
        });
    }
    
    // =================================
    // SMOOTH SCROLLING NAVIGATION
    // =================================
    
    function initSmoothScrolling() {
        // Handle navigation links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        const navHeight = elements.mainNav ? elements.mainNav.offsetHeight : 80;
                        smoothScrollTo(targetElement, navHeight + 20);
                        
                        // Update active nav link
                        elements.navLinks.forEach(navLink => navLink.classList.remove('active'));
                        this.classList.add('active');
                    }
                }
            });
        });
        
        // Handle hero buttons and other internal links
        const internalLinks = document.querySelectorAll('a[href^="#"]');
        internalLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const navHeight = elements.mainNav ? elements.mainNav.offsetHeight : 80;
                    smoothScrollTo(targetElement, navHeight + 20);
                }
            });
        });
    }
    
    // =================================
    // SCROLL ANIMATIONS (AOS Alternative)
    // =================================
    
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-aos-delay') || 0;
                    
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, parseInt(delay));
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    // =================================
    // GALLERY FILTERING
    // =================================
    
    function initGalleryFiltering() {
        if (elements.filterButtons.length === 0 || elements.galleryItems.length === 0) return;
        
        elements.filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                elements.filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter gallery items with animation
                elements.galleryItems.forEach((item, index) => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        
                        // Stagger animation
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, index * 100);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
                
                state.currentFilter = filter;
                console.log(`Gallery filtered by: ${filter}`);
            });
        });
    }
    
    // =================================
    // LIGHTBOX FUNCTIONALITY
    // =================================
    
    function initLightbox() {
        if (!elements.lightboxModal) return;
        
        // Open lightbox when clicking gallery items
        elements.galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                openLightboxFromGallery(this);
            });
        });
        
        // Open lightbox for quick view buttons
        elements.quickViewButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const artworkId = this.getAttribute('data-artwork');
                openLightboxFromData(artworkId);
            });
        });
        
        // Close lightbox
        if (elements.lightboxClose) {
            elements.lightboxClose.addEventListener('click', closeLightbox);
        }
        
        elements.lightboxModal.addEventListener('click', function(e) {
            if (e.target === this || e.target.classList.contains('lightbox-backdrop')) {
                closeLightbox();
            }
        });
        
        // Close with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && state.lightboxOpen) {
                closeLightbox();
            }
        });
    }
    
    function openLightboxFromGallery(galleryItem) {
        const img = galleryItem.querySelector('img');
        const titleElement = galleryItem.querySelector('.gallery-info h3');
        const descriptionElement = galleryItem.querySelector('.gallery-info p');
        
        if (!img || !titleElement) return;
        
        const title = titleElement.textContent;
        const description = descriptionElement ? descriptionElement.textContent : '';
        
        if (elements.lightboxImg) elements.lightboxImg.src = img.src;
        if (elements.lightboxTitle) elements.lightboxTitle.textContent = title;
        if (elements.lightboxDescription) elements.lightboxDescription.textContent = description;
        
        // Try to find artwork data for additional details
        const artworkKey = title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        const artwork = Object.values(artworkData).find(art => 
            art.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') === artworkKey
        );
        
        if (artwork) {
            if (elements.lightboxMedium) elements.lightboxMedium.textContent = artwork.medium;
            if (elements.lightboxDimensions) elements.lightboxDimensions.textContent = artwork.dimensions;
            if (elements.lightboxYear) elements.lightboxYear.textContent = artwork.year;
        }
        
        elements.lightboxModal.classList.remove('hidden');
        state.lightboxOpen = true;
        
        // Prevent body scroll
        state.scrollPosition = window.pageYOffset;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${state.scrollPosition}px`;
        document.body.style.width = '100%';
        
        console.log(`Lightbox opened for: ${title}`);
    }
    
    function openLightboxFromData(artworkId) {
        const artwork = artworkData[artworkId];
        if (!artwork) {
            console.error(`Artwork not found: ${artworkId}`);
            return;
        }
        
        if (elements.lightboxImg) elements.lightboxImg.src = artwork.image;
        if (elements.lightboxTitle) elements.lightboxTitle.textContent = artwork.title;
        if (elements.lightboxDescription) elements.lightboxDescription.textContent = artwork.description;
        if (elements.lightboxMedium) elements.lightboxMedium.textContent = artwork.medium;
        if (elements.lightboxDimensions) elements.lightboxDimensions.textContent = artwork.dimensions;
        if (elements.lightboxYear) elements.lightboxYear.textContent = artwork.year;
        
        elements.lightboxModal.classList.remove('hidden');
        state.lightboxOpen = true;
        
        // Prevent body scroll
        state.scrollPosition = window.pageYOffset;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${state.scrollPosition}px`;
        document.body.style.width = '100%';
        
        console.log(`Lightbox opened for: ${artwork.title}`);
    }
    
    function closeLightbox() {
        elements.lightboxModal.classList.add('hidden');
        state.lightboxOpen = false;
        
        // Restore body scroll
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, state.scrollPosition);
        
        console.log('Lightbox closed');
    }
    
    // =================================
    // CONTACT FORM HANDLING
    // =================================
    
    function initContactForm() {
        if (!elements.contactForm) return;
        
        elements.contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                firstName: formData.get('firstName')?.trim(),
                lastName: formData.get('lastName')?.trim(),
                email: formData.get('email')?.trim(),
                subject: formData.get('subject'),
                message: formData.get('message')?.trim()
            };
            
            // Validation
            const errors = [];
            if (!data.firstName) errors.push('First name is required');
            if (!data.lastName) errors.push('Last name is required');
            if (!data.email) errors.push('Email is required');
            if (!validateEmail(data.email)) errors.push('Please enter a valid email');
            if (!data.message) errors.push('Message is required');
            
            if (errors.length > 0) {
                showNotification(errors.join(', '), 'error');
                return;
            }
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                showNotification(`Thank you ${data.firstName}! Your message has been sent. I'll get back to you within 24 hours.`, 'success', 6000);
                elements.contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
            
            // Log form data (in production, this would be sent to server)
            console.log('Contact form submitted:', data);
        });
        
        // Real-time email validation
        const emailInput = elements.contactForm.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('input', function() {
                if (this.value && !validateEmail(this.value)) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = '';
                }
            });
        }
    }
    
    // =================================
    // NEWSLETTER FORM HANDLING
    // =================================
    
    function initNewsletterForm() {
        if (!elements.newsletterForm) return;
        
        elements.newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Subscribing...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                showNotification('Welcome to the Art by Sharvari family! Check your email for a special welcome gift.', 'success', 6000);
                emailInput.value = '';
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1000);
            
            console.log('Newsletter subscription:', { email });
        });
    }
    
    // =================================
    // SHOP FUNCTIONALITY
    // =================================
    
    function initShopFunctionality() {
        // Add to collection buttons
        elements.addToCollectionButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const productCard = this.closest('.product-card') || this.closest('.artwork-card');
                const titleElement = productCard.querySelector('h3');
                const priceElement = productCard.querySelector('.product-price') || productCard.querySelector('.artwork-price');
                
                if (!titleElement) return;
                
                const title = titleElement.textContent;
                const price = priceElement ? priceElement.textContent : 'Price on request';
                
                // Visual feedback
                const originalText = this.textContent;
                this.textContent = 'Added!';
                this.style.background = '#10b981';
                this.style.color = 'white';
                
                showNotification(`"${title}" added to your collection!`, 'success');
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                    this.style.color = '';
                }, 2000);
                
                console.log('Added to collection:', { title, price });
            });
        });
        
        // Sort functionality
        if (elements.sortSelect) {
            elements.sortSelect.addEventListener('change', function() {
                const sortValue = this.value;
                
                console.log('Sorting products by:', sortValue);
                
                // Simple sort simulation (in real app, this would sort actual data)
                if (sortValue === 'price-low' || sortValue === 'price-high') {
                    showNotification(`Products sorted by ${sortValue === 'price-low' ? 'lowest' : 'highest'} price`, 'info', 2000);
                } else if (sortValue === 'newest') {
                    showNotification('Products sorted by newest first', 'info', 2000);
                } else {
                    showNotification('Products sorted by featured', 'info', 2000);
                }
            });
        }
    }
    
    // =================================
    // STICKY NAVIGATION
    // =================================
    
    function initStickyNavigation() {
        if (!elements.mainNav) return;
        
        const handleScroll = debounce(() => {
            const scrollTop = window.pageYOffset;
            
            if (scrollTop > 100) {
                elements.mainNav.style.background = 'rgba(255, 255, 255, 0.98)';
                elements.mainNav.style.backdropFilter = 'blur(20px)';
                elements.mainNav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                elements.mainNav.style.background = 'var(--color-cream-warm)';
                elements.mainNav.style.backdropFilter = 'none';
                elements.mainNav.style.boxShadow = 'none';
            }
            
            // Update active nav link based on scroll position
            updateActiveNavLink();
        }, 10);
        
        window.addEventListener('scroll', handleScroll);
    }
    
    function updateActiveNavLink() {
        const sections = ['home', 'gallery', 'shop', 'about', 'contact'];
        const scrollTop = window.pageYOffset + 100;
        
        let activeSection = 'home';
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section && scrollTop >= section.offsetTop) {
                activeSection = sectionId;
            }
        });
        
        // Update nav links
        elements.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // =================================
    // LAZY LOADING IMAGES
    // =================================
    
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.style.opacity = '0';
                        
                        const newImg = new Image();
                        newImg.onload = function() {
                            img.src = this.src;
                            img.style.transition = 'opacity 0.3s ease-out';
                            img.style.opacity = '1';
                        };
                        newImg.src = img.src;
                        
                        observer.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }
    
    // =================================
    // UTILITY FUNCTIONS
    // =================================
    
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // =================================
    // KEYBOARD ACCESSIBILITY
    // =================================
    
    function initKeyboardAccessibility() {
        // Gallery items
        elements.galleryItems.forEach(item => {
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', 'View artwork details');
            
            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
        
        // Product cards
        const productCards = document.querySelectorAll('.product-card, .artwork-card');
        productCards.forEach(card => {
            const button = card.querySelector('.btn-add-to-collection');
            if (button) {
                card.setAttribute('tabindex', '0');
                
                card.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        button.click();
                    }
                });
            }
        });
        
        // Focus management
        document.addEventListener('keydown', function(e) {
            // Escape key handling
            if (e.key === 'Escape') {
                if (state.lightboxOpen) {
                    closeLightbox();
                } else if (state.isMenuOpen) {
                    elements.mobileToggle.click();
                }
            }
        });
    }
    
    // =================================
    // PERFORMANCE MONITORING
    // =================================
    
    function initPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', function() {
            if ('performance' in window) {
                const navigation = performance.getEntriesByType('navigation')[0];
                const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
                console.log(`🚀 Page loaded in ${loadTime.toFixed(2)}ms`);
            }
        });
        
        // Monitor image loading
        const images = document.querySelectorAll('img');
        let loadedImages = 0;
        
        images.forEach(img => {
            if (img.complete) {
                loadedImages++;
            } else {
                img.addEventListener('load', () => {
                    loadedImages++;
                    if (loadedImages === images.length) {
                        console.log('🖼️ All images loaded successfully');
                    }
                });
            }
        });
    }
    
    // =================================
    // ERROR HANDLING
    // =================================
    
    function initErrorHandling() {
        window.addEventListener('error', function(e) {
            console.error('JavaScript error:', e.error);
        });
        
        window.addEventListener('unhandledrejection', function(e) {
            console.error('Unhandled promise rejection:', e.reason);
        });
    }
    
    // =================================
    // INITIALIZATION
    // =================================
    
    function init() {
        console.log('🎨 Initializing Art by Sharvari website...');
        
        try {
            initPromoBanner();
            initMobileNavigation();
            initSmoothScrolling();
            initScrollAnimations();
            initGalleryFiltering();
            initLightbox();
            initContactForm();
            initNewsletterForm();
            initShopFunctionality();
            initStickyNavigation();
            initLazyLoading();
            initKeyboardAccessibility();
            initPerformanceMonitoring();
            initErrorHandling();
            
            console.log('✨ Art by Sharvari website initialized successfully!');
            
            // Show a subtle welcome message for first-time visitors
            setTimeout(() => {
                showNotification('Welcome to Art by Sharvari! Explore original paintings that bring tranquility to your world.', 'info', 5000);
            }, 2000);
            
        } catch (error) {
            console.error('Error initializing website:', error);
        }
    }
    
    // Start the application
    init();
    
    // =================================
    // ADDITIONAL PROFESSIONAL FEATURES
    // =================================
    
    // Add some subtle interactive enhancements
    const artworkCards = document.querySelectorAll('.artwork-card, .product-card');
    artworkCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Smooth reveal for sections as they come into view
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        sectionObserver.observe(section);
    });
    
    // Add a subtle loading animation for the page
    const body = document.body;
    body.style.opacity = '0';
    body.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        body.style.transition = 'all 0.6s ease-out';
        body.style.opacity = '1';
        body.style.transform = 'translateY(0)';
    }, 100);
});

// =================================
// EXPORT FOR TESTING (if needed)
// =================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Export any functions that might need to be tested
    };
}