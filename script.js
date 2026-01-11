document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Sticky Header Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.padding = '20px 0';
            header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        }
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => observer.observe(el));

    // Coupon Logic
    const couponTrigger = document.getElementById('coupon-trigger');
    const couponContainer = document.getElementById('coupon-container');
    const couponStatus = document.getElementById('coupon-status');
    const couponCode = "BYTEFIX10";
    const localStorageKey = "bytefix_coupon_used";

    // Check if coupon was already used
    if (localStorage.getItem(localStorageKey) === 'true') {
        markCouponAsUsed();
    }

    if (couponTrigger) {
        couponTrigger.addEventListener('click', () => {
            // If already used, do nothing
            if (couponContainer.classList.contains('used')) return;

            // Copy to clipboard
            navigator.clipboard.writeText(couponCode).then(() => {
                // UI Feedback
                couponStatus.textContent = "¡Código Copiado!";
                couponTrigger.style.borderColor = "#BFFF00";

                // Mark as used after short delay
                setTimeout(() => {
                    markCouponAsUsed();
                    localStorage.setItem(localStorageKey, 'true');
                }, 1000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
                couponStatus.textContent = "Error al copiar manual";
            });
        });
    }

    function markCouponAsUsed() {
        couponContainer.classList.add('used');
        couponStatus.textContent = "Cupón Canjeado / Guardado";
        const icon = couponTrigger.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-copy');
            icon.classList.add('fa-check');
        }
    }

    // Smooth scroll for anchor links (polyfill for older browsers if needed, but modern CSS handles it too)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
