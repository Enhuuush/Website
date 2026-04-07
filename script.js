/* =============================================
   MRT GROUP - INTERACTIVE SCRIPTS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // PARTICLES
    // =============================================
    const particleContainer = document.getElementById('particles');
    if (particleContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            const colors = ['#6c5ce7', '#a855f7', '#818cf8', '#38bdf8'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particleContainer.appendChild(particle);
        }
    }

    // =============================================
    // CURSOR GLOW
    // =============================================
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        if (cursorGlow) {
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
        }
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // =============================================
    // NAVBAR
    // =============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });

        // Close on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveLink);

    // =============================================
    // COUNTER ANIMATION
    // =============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeProgress * target);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    // =============================================
    // SCROLL REVEAL
    // =============================================
    const revealElements = [];

    // Add reveal class to elements
    document.querySelectorAll('.section-header, .about-card, .company-card, .stat-card, .service-card, .team-card, .timeline-item, .contact-item, .contact-form').forEach(el => {
        el.classList.add('reveal');
        revealElements.push(el);
    });

    // Add stagger to grids
    document.querySelectorAll('.about-grid, .companies-grid, .stats-grid, .services-grid, .team-grid').forEach(el => {
        el.classList.add('reveal-stagger');
    });

    // Counter elements tracking
    const counterElements = document.querySelectorAll('.stat-number, .hero-stat-number');
    const countedElements = new Set();

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.about-grid, .companies-grid, .stats-grid, .services-grid, .team-grid').forEach(el => {
        revealObserver.observe(el);
    });

    // Counter observer
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countedElements.has(entry.target)) {
                countedElements.add(entry.target);
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));

    // =============================================
    // CONTACT FORM
    // =============================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Gat form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Construct mailto link
            const mailtoSubject = encodeURIComponent(`[Website Inquiry] ${subject} - ${name}`);
            const mailtoBody = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone || 'Not provided'}\n\n` +
                `Message:\n${message}`
            );

            // Button state
            submitBtn.innerHTML = '<span>Илгээж байна...</span><i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Open mailto link
            window.location.href = `mailto:info@mrt.mn?subject=${mailtoSubject}&body=${mailtoBody}`;

            // Reset button state after a short delay
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Амжилттай!</span><i class="fas fa-check"></i>';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = '<span>Илгээх</span><i class="fas fa-paper-plane"></i>';
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 2000);
            }, 1000);
        });
    }

    // =============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // =============================================
    // TILT EFFECT FOR COMPANY CARDS
    // =============================================
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // =============================================
    // TYPING EFFECT (optional enhancement)
    // =============================================
    // Already handled by CSS animations for the hero section

    // =============================================
    // HORIZONTAL AUTO-SCROLL SLIDERS (Team & Partners)
    // =============================================
    function initHorizontalSlider(slider) {
        if (!slider) return;

        let isHovered = false;
        let isDown = false;
        let startX;
        let scrollLeft;
        let scrollSpeed = 1; // pixels per frame

        slider.addEventListener('mouseenter', () => isHovered = true);
        slider.addEventListener('mouseleave', () => {
            isHovered = false;
            isDown = false;
            slider.classList.remove('grabbing');
        });

        // Mouse Down
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            isHovered = true; // Pause auto-scroll
            slider.classList.add('grabbing');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        // Mouse Up
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('grabbing');
        });

        // Mouse Move
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // scroll-fast factor
            slider.scrollLeft = scrollLeft - walk;
        });

        // Touch handling for mobile
        slider.addEventListener('touchstart', () => isHovered = true);
        slider.addEventListener('touchend', () => isHovered = false);

        function autoScroll() {
            if (!isHovered && !isDown) {
                slider.scrollLeft += scrollSpeed;
                // If scrolled to the end, reset to the beginning
                if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 1) {
                    slider.scrollLeft = 0;
                }
            }
            requestAnimationFrame(autoScroll);
        }
        
        // Add a slight delay before auto-scrolling starts
        setTimeout(() => requestAnimationFrame(autoScroll), 2000);
    }

    // Initialize all sliders with the .team-grid class
    document.querySelectorAll('.team-grid').forEach(slider => {
        initHorizontalSlider(slider);
    });

    console.log('MRT Group website loaded successfully! \uD83D\uDE80');
});
