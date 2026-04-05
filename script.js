document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Functionality
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    // 2. Smooth Scrolling for Anchor Links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default behavior if link is not just '#'
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Offset for fixed header
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    // (Assuming we build mobile menu logic later, this is a placeholder hook)
                }
            }
        });
    });

    // 3. Scroll Reveal Animation using Intersection Observer
    // Select both classes used for animation
    const revealElements = document.querySelectorAll('.reveal, .reveal-up');
    
    // Observer options
    const observerOptions = {
        root: null, // use viewport
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before the element comes into view
        threshold: 0.1 // 10% of the element is visible
    };
    
    // Create observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Check which animation class to add
                if (entry.target.classList.contains('reveal')) {
                    entry.target.classList.add('reveal-visible');
                } else if (entry.target.classList.contains('reveal-up')) {
                    entry.target.classList.add('reveal-up-visible');
                }
                
                // Unobserve after animating once for performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Initialize observer on all elements
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

});
