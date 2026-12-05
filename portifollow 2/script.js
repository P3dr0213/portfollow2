document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // THEME SYSTEM (DARK / LIGHT MODE)
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    // Toggle theme function
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        
        // Re-trigger icon updates (Lucide)
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    });

    // Decorative mouse follow parallax for glow circles (only on non-touch screens)
    if (window.matchMedia('(pointer: fine)').matches) {
        const glow1 = document.getElementById('glow1');
        const glow2 = document.getElementById('glow2');
        
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
            // Move glows slightly based on mouse position (inertia effect)
            glow1.style.transform = `translate(${mouseX * 0.05}px, ${mouseY * 0.05}px)`;
            glow2.style.transform = `translate(${-mouseX * 0.03}px, ${-mouseY * 0.03}px)`;
        });
    }

    // ==========================================================================
    // HERO DYNAMIC TYPING EFFECT
    // ==========================================================================
    const typingSpan = document.getElementById('typing-text');
    const roles = ['Pedro Miguel', 'Estudante de DSM', '4º semestre', 'Desenvolvedor em formação'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeRole() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Typing speed
        }

        // Handle states
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeRole, typingSpeed);
    }
    
    // Start typing animation
    if (typingSpan) {
        typeRole();
    }

    // ==========================================================================
    // NAVIGATION SCROLL EFFECTS & ACTIVE HIGHLIGHTS
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Shrink navbar on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlight on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for navbar height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // MOBILE DRAWER MENU
    // ==========================================================================
    const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
    const mobileDropdown = document.getElementById('mobile-dropdown');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        const isExpanded = mobileMenuTrigger.getAttribute('aria-expanded') === 'true';
        mobileMenuTrigger.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
            mobileDropdown.style.display = 'block';
            mobileMenuTrigger.querySelector('.menu-open-icon').style.display = 'none';
            mobileMenuTrigger.querySelector('.menu-close-icon').style.display = 'block';
        } else {
            mobileDropdown.style.display = 'none';
            mobileMenuTrigger.querySelector('.menu-open-icon').style.display = 'block';
            mobileMenuTrigger.querySelector('.menu-close-icon').style.display = 'none';
        }
    }

    mobileMenuTrigger.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close menu when navigating
            mobileMenuTrigger.setAttribute('aria-expanded', 'false');
            mobileDropdown.style.display = 'none';
            mobileMenuTrigger.querySelector('.menu-open-icon').style.display = 'block';
            mobileMenuTrigger.querySelector('.menu-close-icon').style.display = 'none';
        });
    });

    // Close mobile menu on resize to desktop view
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileMenuTrigger.setAttribute('aria-expanded', 'false');
            mobileDropdown.style.display = 'none';
            mobileMenuTrigger.querySelector('.menu-open-icon').style.display = 'block';
            mobileMenuTrigger.querySelector('.menu-close-icon').style.display = 'none';
        }
    });

    // ==========================================================================
    // SKILLS TABS TOGGLING
    // ==========================================================================
    const skillTabBtns = document.querySelectorAll('.skills-tab-btn');
    const skillTabContents = document.querySelectorAll('.skills-tab-content');

    skillTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            skillTabBtns.forEach(b => b.classList.remove('active'));
            skillTabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetElement = document.getElementById(`skills-${targetTab}`);
            targetElement.classList.add('active');

            // Trigger soft skills bar animations if toggled
            if (targetTab === 'soft') {
                animateSoftSkillsBars();
            }
        });
    });

    function animateSoftSkillsBars() {
        const fillBars = document.querySelectorAll('.soft-skill-bar-fill');
        fillBars.forEach(bar => {
            // Restore width using inline styles (resets the transition trigger)
            const targetWidth = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = targetWidth;
            }, 50);
        });
    }

    // ==========================================================================
    // PROJECTS GALLERY CATEGORY FILTER
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');

            // Toggle active filter button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-categories').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    // Fade-in effect
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // matches CSS animation duration
                }
            });
        });
    });

    // ==========================================================================
    // DETAILED MODALS SYSTEM (PROJECTS INFO)
    // ==========================================================================
    const modalTriggerBtns = document.querySelectorAll('.open-modal-btn');
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    const modalCloseBtns = document.querySelectorAll('.modal-close-btn');

    // Open Modal
    modalTriggerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetModalId = btn.getAttribute('data-modal');
            const targetModal = document.getElementById(targetModalId);
            
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // disable page scroll
            }
        });
    });

    // Close Modal via Close button
    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-overlay').classList.remove('active');
            document.body.style.overflow = 'auto'; // restore page scroll
        });
    });

    // Close Modal via click outside container
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Modal Close and Scroll to Link (academic work button inside modal)
    const closeToLinkBtns = document.querySelectorAll('.close-to-link-btn');
    closeToLinkBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSelector = btn.getAttribute('data-target');
            const currentModal = btn.closest('.modal-overlay');
            
            if (currentModal) {
                currentModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            setTimeout(() => {
                const targetElement = document.querySelector(targetSelector);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300);
        });
    });

    // ==========================================================================
    // INTERSECTION OBSERVER FOR SCROLL REVEAL & RADIAL PROGRESS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate progress bars
                if (entry.target.classList.contains('skills-card')) {
                    animateSoftSkillsBars();
                }
                
                // Once animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is in full view
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================================================
    // EMAIL TO CLIPBOARD COPY FEATURE
    // ==========================================================================
    const btnCopyEmail = document.getElementById('btn-copy-email');
    const emailText = document.getElementById('email-text');

    if (btnCopyEmail && emailText) {
        btnCopyEmail.addEventListener('click', () => {
            const rawEmail = emailText.textContent.trim();
            
            navigator.clipboard.writeText(rawEmail).then(() => {
                // Success feedback UI
                const originalContent = btnCopyEmail.innerHTML;
                btnCopyEmail.innerHTML = `<i data-lucide="check" class="btn-copy-icon"></i> Copiado!`;
                btnCopyEmail.style.borderColor = 'var(--accent-secondary)';
                btnCopyEmail.style.color = 'var(--accent-secondary)';
                
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                setTimeout(() => {
                    btnCopyEmail.innerHTML = originalContent;
                    btnCopyEmail.style.borderColor = '';
                    btnCopyEmail.style.color = '';
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }, 2000);
            }).catch(err => {
                console.error('Falha ao copiar texto: ', err);
            });
        });
    }

});
