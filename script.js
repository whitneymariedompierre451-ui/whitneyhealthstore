// Whitney Health Store - Main JavaScript File

// Offer Modal Functionality
function initOfferModal() {
    const modalOverlay = document.getElementById('offerModal');

    if (!modalOverlay) return; // Exit if modal doesn't exist on this page

    // Show modal after 1 second delay
    setTimeout(() => {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }, 1000);

    // Close modal function
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Close on overlay click (clicking outside modal)
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on close button click
    const closeBtn = modalOverlay.querySelector('.offer-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            closeModal();
        });
    }

    // Close on modal content click (anywhere on the modal)
    const modalContent = modalOverlay.querySelector('.offer-modal');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            // Only close if clicking directly on modal background, not on interactive elements
            if (e.target === modalContent || e.target.closest('.offer-modal-content')) {
                // Don't close if clicking on buttons
                if (!e.target.classList.contains('btn') && !e.target.closest('.btn')) {
                    closeModal();
                }
            }
        });
    }

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Countdown timer (24 hours from now)
    const countdownElement = modalOverlay.querySelector('.offer-modal-countdown');
    if (countdownElement) {
        function updateCountdown() {
            // Set countdown to 24 hours from now
            const now = new Date().getTime();
            const endTime = now + (24 * 60 * 60 * 1000); // 24 hours in milliseconds

            setInterval(() => {
                const currentTime = new Date().getTime();
                const distance = endTime - currentTime;

                if (distance < 0) {
                    countdownElement.textContent = "OFFER EXPIRED";
                    return;
                }

                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                countdownElement.textContent =
                    `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }, 1000);
        }

        updateCountdown();
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize offer modal
    initOfferModal();
    // Smooth scroll for all anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip empty anchors
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active state to navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

    function setActiveNavLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNavLink);

    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            // Basic validation
            if (!formData.name || !formData.email || !formData.message) {
                alert('すべてのフィールドを入力してください。');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('有効なメールアドレスを入力してください。');
                return;
            }

            // In production, this would send data to a server
            // For now, show success message
            alert('お問い合わせありがとうございます。2営業日以内にご連絡いたします。');
            contactForm.reset();
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInElements = document.querySelectorAll('.product-section, .benefit-card, .stat-card, .testimonial-card');

    const fadeInObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeInElements.forEach(element => {
        fadeInObserver.observe(element);
    });

    // Mobile menu toggle (if needed for responsive design)
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }

        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scrolling down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scrolling up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }

        lastScroll = currentScroll;
    });

    // FAQ accordion functionality (optional enhancement)
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            // Initially hide answers (optional)
            // answer.style.display = 'none';

            question.style.cursor = 'pointer';

            question.addEventListener('click', function() {
                const isOpen = answer.style.maxHeight;

                // Close all other items (optional)
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = null;
                            otherItem.classList.remove('active');
                        }
                    }
                });

                // Toggle current item
                if (isOpen) {
                    answer.style.maxHeight = null;
                    item.classList.remove('active');
                } else {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    item.classList.add('active');
                }
            });
        }
    });

    // Add to cart functionality (placeholder for future e-commerce)
    const productButtons = document.querySelectorAll('.btn-product');

    productButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Check if it's not a real link
            if (this.getAttribute('href') === '#') {
                e.preventDefault();

                // In future, this would add to cart
                // For now, show a message
                const productSection = this.closest('.product-section');
                const productName = productSection.querySelector('.product-header h3').textContent;

                // Create a temporary notification
                showNotification(`${productName}の詳細ページは準備中です。`);
            }
        });
    });

    // Notification function
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        .scroll-down {
            transform: translateY(-100%);
            transition: transform 0.3s ease;
        }

        .scroll-up {
            transform: translateY(0);
            transition: transform 0.3s ease;
        }

        .main-nav a.active {
            background-color: var(--primary-light);
            color: white;
        }
    `;
    document.head.appendChild(style);

    // Track scroll depth for analytics (Google Ads)
    let scrollDepths = [25, 50, 75, 100];
    let scrollDepthsReached = [];

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

        scrollDepths.forEach(depth => {
            if (scrollPercent >= depth && !scrollDepthsReached.includes(depth)) {
                scrollDepthsReached.push(depth);

                // Send to analytics (placeholder)
                console.log(`Scroll depth reached: ${depth}%`);

                // In production, send to Google Analytics or Google Ads
                // if (typeof gtag !== 'undefined') {
                //     gtag('event', 'scroll_depth', {
                //         'percent': depth
                //     });
                // }
            }
        });
    });

    // Page load time tracking
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime}ms`);

        // In production, send to analytics
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', 'timing_complete', {
        //         'name': 'page_load',
        //         'value': Math.round(loadTime)
        //     });
        // }
    });

    // Track button clicks for conversion tracking
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-product');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            const buttonLocation = this.closest('section')?.id || 'unknown';

            console.log(`Button clicked: ${buttonText} in section: ${buttonLocation}`);

            // In production, send to Google Ads conversion tracking
            // if (typeof gtag !== 'undefined') {
            //     gtag('event', 'conversion', {
            //         'send_to': 'AW-XXXXXXXXX/XXXXXX',
            //         'button_text': buttonText,
            //         'button_location': buttonLocation
            //     });
            // }
        });
    });
});

// Export functions for potential use in other scripts
window.WhitneyHealthStore = {
    showNotification: function(message) {
        // Function accessible globally if needed
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};