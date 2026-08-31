
/* =========================================================
   MOBILE MENU
========================================================= */
function toggleMenu() { document.getElementById('navList').classList.toggle('open') }

/* =========================================================
   HEADER SCROLL
========================================================= */
window.addEventListener('scroll', () => { document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50) });

/* =========================================================
   ACTIVE NAV LINK
========================================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-list a');
window.addEventListener('scroll', () => { let current = ''; sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id') }); navLinks.forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === '#' + current) l.classList.add('active') }) });
navLinks.forEach(l => l.addEventListener('click', () => document.getElementById('navList').classList.remove('open')));

/* =========================================================
   INTERSECTION OBSERVER
========================================================= */
const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); e.target.querySelectorAll('.skill-fill').forEach(f => f.style.width = f.dataset.width + '%') } }) }, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

const skillsBars = document.querySelector('.skills-bars');
if (skillsBars) { new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.querySelectorAll('.skill-fill').forEach(f => f.style.width = f.dataset.width + '%') }) }, { threshold: 0.3 }).observe(skillsBars) }

/* =========================================================
   SMOOTH SCROLL
========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => { a.addEventListener('click', function (e) { e.preventDefault(); const t = document.querySelector(this.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }) }) });

/* =========================================================
   PARTICLES
========================================================= */
const particlesContainer = document.getElementById('particles');
function getPrimaryColor() { return getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() }
function createParticles() { if (!particlesContainer) return; particlesContainer.innerHTML = ''; for (let i = 0; i < 30; i++) { const p = document.createElement('div'); const s = Math.random() * 4 + 1; p.className = 'particle'; p.style.width = s + 'px'; p.style.height = s + 'px'; p.style.background = getPrimaryColor(); p.style.opacity = Math.random() * .5 + .2; p.style.left = Math.random() * 100 + '%'; p.style.top = Math.random() * 100 + '%'; p.style.animationDuration = Math.random() * 10 + 10 + 's'; p.style.animationDelay = Math.random() * 5 + 's'; particlesContainer.appendChild(p) } }
createParticles();

/* =========================================================
   REVIEWS CAROUSEL
========================================================= */
(function () {
    const carousel = document.getElementById('reviewsCarousel');
    const cards = carousel.querySelectorAll('.review-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    const totalCards = cards.length;
    let currentIndex = 0;
    let cardsPerView = 3;
    let autoPlayInterval;
    let totalSlides;

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    function initCarousel() {
        cardsPerView = getCardsPerView();
        totalSlides = Math.ceil(totalCards / cardsPerView);
        if (currentIndex >= totalSlides) currentIndex = 0;
        buildDots();
        goToSlide(currentIndex, false);
    }

    function buildDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            dot.addEventListener('click', () => { goToSlide(i); resetAutoPlay() });
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(index, animate = true) {
        currentIndex = index;
        const cardEl = cards[0];
        const gap = 24;
        const cardWidth = cardEl.offsetWidth + gap;
        const offset = currentIndex * cardsPerView * cardWidth;
        const maxOffset = carousel.scrollWidth - carousel.parentElement.offsetWidth;
        const finalOffset = Math.min(offset, maxOffset);
        carousel.style.transition = animate ? 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)' : 'none';
        carousel.style.transform = 'translateX(-' + finalOffset + 'px)';
        updateDots();
    }

    function updateDots() {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) => { d.classList.toggle('active', i === currentIndex) });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(currentIndex);
    }

    function startAutoPlay() { autoPlayInterval = setInterval(nextSlide, 4000) }
    function resetAutoPlay() { clearInterval(autoPlayInterval); startAutoPlay() }

    prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay() });
    nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay() });

    /* Touch / Swipe */
    let touchStartX = 0;
    let touchEndX = 0;
    carousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX }, { passive: true });
    carousel.addEventListener('touchend', e => { touchEndX = e.changedTouches[0].screenX; if (touchStartX - touchEndX > 50) { nextSlide(); resetAutoPlay() } else if (touchEndX - touchStartX > 50) { prevSlide(); resetAutoPlay() } }, { passive: true });

    /* Pause on hover */
    const wrap = carousel.parentElement;
    wrap.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    wrap.addEventListener('mouseleave', startAutoPlay);

    window.addEventListener('resize', () => { initCarousel(); resetAutoPlay() });
    initCarousel();
    startAutoPlay();
})();

/* =========================================================
   CONTACT FORM — DIRECT EMAIL
========================================================= */

(function () {

    const form = document.getElementById('contactForm');

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');

    const submitBtn = document.getElementById('submitBtn');

    const toast = document.getElementById('formToast');
    const toastMsg = document.getElementById('toastMsg');


    /* =========================
       TOAST
    ========================= */

    function showToast(message, type) {

        toast.className = 'form-toast ' + type;

        toastMsg.textContent = message;

        const icon = toast.querySelector('i');

        if (type === 'success') {
            icon.className = 'fas fa-check-circle';
        } else {
            icon.className = 'fas fa-times-circle';
        }

        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }


    /* =========================
       EMAIL VALIDATION
    ========================= */

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }


    /* =========================
       FIELD STATE
    ========================= */

    function setFieldState(groupId, state) {

        const group = document.getElementById(groupId);

        group.classList.remove('error', 'success');

        if (state) {
            group.classList.add(state);
        }
    }


    /* =========================
       REAL-TIME VALIDATION
    ========================= */

    nameInput.addEventListener('input', () => {

        if (nameInput.value.trim()) {
            setFieldState('nameGroup', 'success');
        } else {
            setFieldState('nameGroup', '');
        }

    });


    emailInput.addEventListener('input', () => {

        const email = emailInput.value.trim();

        if (validateEmail(email)) {
            setFieldState('emailGroup', 'success');
        } else if (email) {
            setFieldState('emailGroup', 'error');
        } else {
            setFieldState('emailGroup', '');
        }

    });


    subjectInput.addEventListener('input', () => {

        if (subjectInput.value.trim()) {
            setFieldState('subjectGroup', 'success');
        } else {
            setFieldState('subjectGroup', '');
        }

    });


    messageInput.addEventListener('input', () => {

        if (messageInput.value.trim()) {
            setFieldState('messageGroup', 'success');
        } else {
            setFieldState('messageGroup', '');
        }

    });


    /* =========================
       SUBMIT
    ========================= */

    form.addEventListener('submit', async function (e) {

        e.preventDefault();

        let valid = true;


        /* Name */

        if (!nameInput.value.trim()) {

            setFieldState('nameGroup', 'error');

            valid = false;

        } else {

            setFieldState('nameGroup', 'success');

        }


        /* Email */

        if (!validateEmail(emailInput.value.trim())) {

            setFieldState('emailGroup', 'error');

            valid = false;

        } else {

            setFieldState('emailGroup', 'success');

        }


        /* Subject */

        if (!subjectInput.value.trim()) {

            setFieldState('subjectGroup', 'error');

            valid = false;

        } else {

            setFieldState('subjectGroup', 'success');

        }


        /* Message */

        if (!messageInput.value.trim()) {

            setFieldState('messageGroup', 'error');

            valid = false;

        } else {

            setFieldState('messageGroup', 'success');

        }


        /* Stop if invalid */

        if (!valid) {

            showToast(
                'Please fill in all fields correctly.',
                'error-toast'
            );

            return;
        }


        /* =========================
           LOADING
        ========================= */

        submitBtn.disabled = true;

        submitBtn.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Sending...';


        try {

            const formData = new FormData(form);

            const response = await fetch(
                form.action,
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                }
            );


            /* =========================
               SUCCESS
            ========================= */

            if (response.ok) {

                showToast(
                    "Message sent successfully! I'll get back to you soon.",
                    'success'
                );

                form.reset();

                [
                    'nameGroup',
                    'emailGroup',
                    'subjectGroup',
                    'messageGroup'
                ].forEach(id => {
                    setFieldState(id, '');
                });


            } else {

                throw new Error('Message sending failed');

            }


        } catch (error) {

            console.error('Form error:', error);

            showToast(
                'Unable to send message. Please try again.',
                'error-toast'
            );

        }


        /* =========================
           RESTORE BUTTON
        ========================= */

        submitBtn.disabled = false;

        submitBtn.innerHTML =
            'Send Message <i class="fas fa-paper-plane"></i>';

    });

})();
/* =========================================================
   THEME SWITCHER
========================================================= */
const themeBtn = document.getElementById('themeBtn');
const themeMenu = document.getElementById('themeMenu');
const themeOptions = document.querySelectorAll('.theme-option');

themeBtn.addEventListener('click', e => { e.stopPropagation(); themeMenu.classList.toggle('show') });

themeOptions.forEach(opt => {
    opt.addEventListener('click', e => {
        e.stopPropagation();
        const t = opt.dataset.theme;
        if (t === 'gold') document.documentElement.removeAttribute('data-theme');
        else document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem('portfolioTheme', t);
        themeOptions.forEach(i => i.classList.remove('active'));
        opt.classList.add('active');
        setTimeout(createParticles, 100);
        themeMenu.classList.remove('show');
    });
});

document.addEventListener('click', () => { if (themeMenu) themeMenu.classList.remove('show') });

const savedTheme = localStorage.getItem('portfolioTheme');
if (savedTheme) {
    if (savedTheme === 'gold') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', savedTheme);
    themeOptions.forEach(o => { if (o.dataset.theme === savedTheme) o.classList.add('active') });
} else {
    const goldOpt = document.querySelector('[data-theme="gold"]');
    if (goldOpt) goldOpt.classList.add('active');
}
