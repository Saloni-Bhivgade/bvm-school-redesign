function initAll() {
    initStickyNavbar();
    initCounterAnimation();
    initSegmentedShowcaseTabs();
    initBackToTop();
    initMobileNav();
    initSmoothScroll();
    initTestimonialCarousel();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

function initStickyNavbar() {
    const navbar = document.getElementById('siteNavbar');
    if (!navbar) return;
    const onScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-counter-number[data-target]');
    if (!counters.length) return;

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current) + suffix;
        }, 16);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(c => observer.observe(c));
}

function initSegmentedShowcaseTabs() {
    const pillBtns = document.querySelectorAll('.seg-pill-btn');
    const tabPanes = document.querySelectorAll('.showcase-tab-pane');
    if (!pillBtns.length) return;

    pillBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.tab;

            pillBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            tabPanes.forEach(pane => {
                if (pane.id === targetId) {
                    pane.classList.remove('d-none');
                    pane.classList.add('active');
                    void pane.offsetWidth;
                    pane.classList.add('tab-fade-in');
                } else {
                    pane.classList.remove('active', 'tab-fade-in');
                    pane.classList.add('d-none');
                }
            });
        });
    });
}

function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function initMobileNav() {
    const navbarCollapse = document.getElementById('mainNavContent');
    const toggler = document.querySelector('.modern-nav-toggler');
    const siteNavbar = document.getElementById('siteNavbar');

    if (!navbarCollapse || !toggler) return;

    navbarCollapse.addEventListener('show.bs.collapse', () => {
        toggler.setAttribute('aria-expanded', 'true');
        toggler.classList.add('is-active');
        document.body.classList.add('mobile-nav-open');
    });

    navbarCollapse.addEventListener('hide.bs.collapse', () => {
        toggler.setAttribute('aria-expanded', 'false');
        toggler.classList.remove('is-active');
        document.body.classList.remove('mobile-nav-open');
    });

    document.addEventListener('click', (e) => {
        if (navbarCollapse.classList.contains('show')) {
            if (siteNavbar && !siteNavbar.contains(e.target)) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        }
    });

    const dropdownToggles = navbarCollapse.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => e.stopPropagation());
    });
}

function initSmoothScroll() {
    const navLinks = document.querySelectorAll(
        '.navbar-nav .nav-link:not(.dropdown-toggle), .navbar-nav .dropdown-item, .btn-nav-admission'
    );
    const navbarCollapse = document.getElementById('mainNavContent');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });
}

function initTestimonialCarousel() {
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const wrapper = document.getElementById('testimonialsCarousel');
    if (!track) return;

    const originalCards = Array.from(track.children);
    const count = originalCards.length;
    if (count === 0) return;

    if (!track.dataset.cloned) {
        originalCards.forEach(c => {
            const clone = c.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        });
        track.dataset.cloned = 'true';
    }

    function updateCardSizes() {
        if (!wrapper) return;
        const wrapperWidth = wrapper.clientWidth;
        const gap = 24;
        const isSingle = wrapperWidth < 860;
        const cardWidth = isSingle ? wrapperWidth : Math.floor((wrapperWidth - gap) / 2);

        track.querySelectorAll('.testimonial-slide-card').forEach(card => {
            card.style.width = `${cardWidth}px`;
            card.style.minWidth = `${cardWidth}px`;
            card.style.maxWidth = `${cardWidth}px`;
        });
    }

    let currentIndex = 0;
    let autoTimer = null;
    let isTransitioning = false;
    let isHovered = false;

    function getCardStep() {
        const firstCard = track.firstElementChild;
        if (!firstCard) return 300;
        const gap = 24;
        return firstCard.offsetWidth + gap;
    }

    function updateDots(index) {
        if (!dotsContainer) return;
        const activeIdx = index % count;
        dotsContainer.querySelectorAll('.t-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIdx);
        });
    }

    function goTo(index, animated = true) {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex = index;

        const offset = currentIndex * getCardStep();
        if (animated) {
            track.style.transition = 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)';
        } else {
            track.style.transition = 'none';
        }
        track.style.transform = `translateX(-${offset}px)`;
        updateDots(currentIndex);

        if (animated) {
            setTimeout(() => {
                if (currentIndex >= count) {
                    track.style.transition = 'none';
                    currentIndex = currentIndex % count;
                    track.style.transform = `translateX(-${currentIndex * getCardStep()}px)`;
                    updateDots(currentIndex);
                    void track.offsetWidth;
                }
                isTransitioning = false;
            }, 680);
        } else {
            isTransitioning = false;
        }
    }

    function next() {
        if (isTransitioning) return;
        goTo(currentIndex + 1, true);
    }

    function prev() {
        if (isTransitioning) return;
        if (currentIndex === 0) {
            track.style.transition = 'none';
            currentIndex = count;
            track.style.transform = `translateX(-${currentIndex * getCardStep()}px)`;
            void track.offsetWidth;
            setTimeout(() => {
                goTo(count - 1, true);
            }, 20);
        } else {
            goTo(currentIndex - 1, true);
        }
    }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => {
            if (!isHovered) {
                next();
            }
        }, 3200);
    }

    function stopAuto() {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            next();
            startAuto();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prev();
            startAuto();
        });
    }

    if (dotsContainer) {
        dotsContainer.querySelectorAll('.t-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.index, 10);
                goTo(idx, true);
                startAuto();
            });
        });
    }

    if (wrapper) {
        wrapper.addEventListener('mouseenter', () => { isHovered = true; });
        wrapper.addEventListener('mouseleave', () => { isHovered = false; });
    }

    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        isHovered = true;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        isHovered = false;
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            diff > 0 ? next() : prev();
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        updateCardSizes();
        goTo(currentIndex % count, false);
    }, { passive: true });

    updateCardSizes();
    goTo(0, false);
    startAuto();
}
