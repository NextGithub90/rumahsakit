// Custom JavaScript for Puskesmas Wara Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavbar();
    initScrollAnimations();
    initLoadingAnimations();
    initSmoothScroll();
    initImageLazyLoading();
    initLightbox();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // Active nav link highlighting
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNavLink();
    
    // Mobile menu close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card, .service-card, .hero-content, .hero-image');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Loading animations
function initLoadingAnimations() {
    const loadingElements = document.querySelectorAll('.loading');
    
    setTimeout(() => {
        loadingElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('loaded');
            }, index * 100);
        });
    }, 300);
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Lazy loading for images
function initImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Utility functions
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    // Add to toast container or create one
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Initialize and show toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast element after it's hidden
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Form validation helper
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        }
    });
    
    return isValid;
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation (Indonesian format)
function validatePhone(phone) {
    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

// Loading spinner
function showLoading(element) {
    const spinner = document.createElement('div');
    spinner.className = 'spinner-border spinner-border-sm me-2';
    spinner.setAttribute('role', 'status');
    element.prepend(spinner);
    element.disabled = true;
}

function hideLoading(element) {
    const spinner = element.querySelector('.spinner-border');
    if (spinner) {
        spinner.remove();
    }
    element.disabled = false;
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle d-none';
    backToTopBtn.style.zIndex = '1050';
    backToTopBtn.style.width = '50px';
    backToTopBtn.style.height = '50px';
    
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('d-none');
        } else {
            backToTopBtn.classList.add('d-none');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top button
initBackToTop();

// Preloader
function initPreloader() {
    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.innerHTML = `
        <div class="d-flex justify-content-center align-items-center h-100">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `;
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    document.body.prepend(preloader);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }, 500);
    });
}

// Initialize preloader
initPreloader();

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Lightbox functionality
function initLightbox() {
    const lightboxImages = document.querySelectorAll('.lightbox-image');
    let currentImageIndex = 0;
    let lightboxOverlay = null;
    let lightboxContent = null;
    let lightboxImg = null;
    let lightboxTitle = null;
    let lightboxCounter = null;
    let allImages = [];

    // Create lightbox overlay
    function createLightboxOverlay() {
        lightboxOverlay = document.createElement('div');
        lightboxOverlay.className = 'lightbox-overlay';
        
        lightboxContent = document.createElement('div');
        lightboxContent.className = 'lightbox-content';
        
        lightboxImg = document.createElement('img');
        lightboxImg.className = 'lightbox-image';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.addEventListener('click', closeLightbox);
        
        const prevBtn = document.createElement('button');
        prevBtn.className = 'lightbox-nav lightbox-prev';
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.addEventListener('click', showPrevImage);
        
        const nextBtn = document.createElement('button');
        nextBtn.className = 'lightbox-nav lightbox-next';
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.addEventListener('click', showNextImage);
        
        lightboxTitle = document.createElement('div');
        lightboxTitle.className = 'lightbox-title';
        
        lightboxCounter = document.createElement('div');
        lightboxCounter.className = 'lightbox-counter';
        
        lightboxContent.appendChild(lightboxImg);
        lightboxContent.appendChild(closeBtn);
        lightboxContent.appendChild(prevBtn);
        lightboxContent.appendChild(nextBtn);
        lightboxContent.appendChild(lightboxTitle);
        lightboxContent.appendChild(lightboxCounter);
        
        lightboxOverlay.appendChild(lightboxContent);
        document.body.appendChild(lightboxOverlay);
        
        // Close on overlay click
        lightboxOverlay.addEventListener('click', function(e) {
            if (e.target === lightboxOverlay) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', handleKeydown);
    }
    
    // Open lightbox
    function openLightbox(imageSrc, imageTitle, imageIndex) {
        if (!lightboxOverlay) {
            createLightboxOverlay();
        }
        
        currentImageIndex = imageIndex;
        lightboxImg.src = imageSrc;
        lightboxTitle.textContent = imageTitle || '';
        updateCounter();
        
        // Show navigation buttons only if there are multiple images
        const prevBtn = lightboxOverlay.querySelector('.lightbox-prev');
        const nextBtn = lightboxOverlay.querySelector('.lightbox-next');
        
        if (allImages.length > 1) {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
        } else {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        }
        
        lightboxOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close lightbox
    function closeLightbox() {
        if (lightboxOverlay) {
            lightboxOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Show previous image
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
        const prevImage = allImages[currentImageIndex];
        lightboxImg.src = prevImage.src;
        lightboxTitle.textContent = prevImage.dataset.title || '';
        updateCounter();
    }
    
    // Show next image
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % allImages.length;
        const nextImage = allImages[currentImageIndex];
        lightboxImg.src = nextImage.src;
        lightboxTitle.textContent = nextImage.dataset.title || '';
        updateCounter();
    }
    
    // Update counter
    function updateCounter() {
        if (lightboxCounter && allImages.length > 1) {
            lightboxCounter.textContent = `${currentImageIndex + 1} / ${allImages.length}`;
            lightboxCounter.style.display = 'block';
        } else if (lightboxCounter) {
            lightboxCounter.style.display = 'none';
        }
    }
    
    // Handle keyboard navigation
    function handleKeydown(e) {
        if (!lightboxOverlay || !lightboxOverlay.classList.contains('active')) {
            return;
        }
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                if (allImages.length > 1) showPrevImage();
                break;
            case 'ArrowRight':
                if (allImages.length > 1) showNextImage();
                break;
        }
    }
    
    // Initialize lightbox for images
    lightboxImages.forEach((img, index) => {
        // Group images by data-lightbox attribute
        const lightboxGroup = img.dataset.lightbox || 'default';
        
        img.addEventListener('click', function() {
            // Get all images in the same lightbox group
            allImages = Array.from(document.querySelectorAll(`[data-lightbox="${lightboxGroup}"]`));
            const imageIndex = allImages.indexOf(img);
            
            openLightbox(
                img.src,
                img.dataset.title || img.alt,
                imageIndex
            );
        });
        
        // Add hover effect
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
    }
    
    function handleTouchEnd(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold && allImages.length > 1) {
            if (diff > 0) {
                // Swipe left - next image
                showNextImage();
            } else {
                // Swipe right - previous image
                showPrevImage();
            }
        }
    }
    
    // Add touch event listeners
    document.addEventListener('touchstart', function(e) {
        if (lightboxOverlay && lightboxOverlay.classList.contains('active')) {
            handleTouchStart(e);
        }
    });
    
    document.addEventListener('touchend', function(e) {
        if (lightboxOverlay && lightboxOverlay.classList.contains('active')) {
            handleTouchEnd(e);
        }
    });
}

// Console welcome message
console.log('%c🏥 Puskesmas Wara Website', 'color: #2c5aa0; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped with ❤️ for better healthcare services', 'color: #666; font-size: 12px;');