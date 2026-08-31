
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





// =========================
//      BLOG JAVASCRIPT
// =========================

const blogs = {

    1: {
        title: "5 Essential Web Development Skills Every Beginner Should Learn",
        meta: "By Morsalin | 01 Sep 2026",
        image: "https://image.qwenlm.ai/public_source/1478c08c-98ea-4581-a00a-6404f163d4aa/1b65f6080-846b-42fe-a110-a29a3b5247ce.png",

        article: `
            <p>
                Web development is one of the most valuable skills in today's
                digital world. If you are just starting your journey,
                learning the right skills can make your progress much easier.
            </p>

            <h3>1. HTML</h3>

            <p>
                HTML is the foundation of every website. It is used to create
                the structure and content of web pages.
            </p>

            <h3>2. CSS</h3>

            <p>
                CSS allows developers to design beautiful and responsive
                websites. You can control colors, layouts, spacing,
                animations and much more.
            </p>

            <h3>3. JavaScript</h3>

            <p>
                JavaScript makes websites interactive. From buttons and
                menus to complex web applications, JavaScript is an
                essential skill for modern frontend development.
            </p>

            <h3>4. Responsive Design</h3>

            <p>
                A professional website should work properly on mobile,
                tablet and desktop devices.
            </p>

            <h3>5. Git & GitHub</h3>

            <p>
                Git helps developers manage their code and GitHub makes it
                easy to store, share and collaborate on projects.
            </p>

            <p>
                Start with these fundamentals and build small projects.
                Consistent practice is the fastest way to improve.
            </p>
        `
    },



    2: {
        title: "Complete Roadmap to Learning JavaScript from HTML & CSS",
        meta: "By Morsalin | 28 Aug 2026",
        image: "https://image.qwenlm.ai/public_source/1478c08c-98ea-4581-a00a-6404f163d4aa/16bd34bf0-5747-4e2c-b1ab-2a406bc6160d.png",

        article: `
    < p >
    After learning HTML and CSS, JavaScript is the next important
            step for anyone who wants to become a modern frontend developer.
        </p >

        <p>
            JavaScript allows you to create interactive, dynamic and
            functional websites. However, beginners often feel confused
            about what to learn first.
        </p>

        <h3>Step 1 — Learn JavaScript Basics</h3>

        <p>
            Start by learning the fundamental concepts of JavaScript.
            These concepts will create a strong foundation for your
            development journey.
        </p>

        <ul>
            <li>Variables</li>
            <li>Data Types</li>
            <li>Operators</li>
            <li>Conditions</li>
            <li>Loops</li>
        </ul>

        <h3>Step 2 — Learn Functions</h3>

        <p>
            Functions are one of the most important concepts in JavaScript.
            Learn how to create, call and reuse functions in your projects.
        </p>

        <h3>Step 3 — Learn Arrays and Objects</h3>

        <p>
            Arrays and objects are essential for working with and organizing
            data in JavaScript applications.
        </p>

        <h3>Step 4 — Learn the DOM</h3>

        <p>
            The Document Object Model (DOM) allows JavaScript to interact
            with HTML elements. You can change text, styles, images and
            other elements dynamically.
        </p>

        <h3>Step 5 — Learn Events</h3>

        <p>
            Events allow your website to respond to user actions such as
            clicks, typing, form submissions and mouse movements.
        </p>

        <h3>Step 6 — Build Small Projects</h3>

        <p>
            The best way to improve your JavaScript skills is by building
            real projects.
        </p>

        <ul>
            <li>Calculator</li>
            <li>To-Do List App</li>
            <li>Digital Clock</li>
            <li>Weather App</li>
            <li>Expense Tracker</li>
        </ul>

        <h3>Step 7 — Move to Advanced JavaScript</h3>

        <p>
            Once you understand the fundamentals, you can start learning
            more advanced topics such as ES6, asynchronous JavaScript,
            promises, fetch API, modules and APIs.
        </p>

        <h3>Final Advice</h3>

        <p>
            Don't try to learn everything at once. Focus on one concept,
            practice it, and then use it in a small project.
        </p>

        <p>
            Remember: <strong>Learn, Practice, Build and Repeat.</strong>
            Consistent practice is the key to becoming a better JavaScript
            developer.
        </p>
`
    },




    3: {
        title: "How I Build Responsive Websites as a Beginner Developer",
        meta: "By Morsalin | 20 Aug 2026",
        image: "https://image.qwenlm.ai/public_source/1478c08c-98ea-4581-a00a-6404f163d4aa/14c3e27d5-87a9-469d-af46-ff2f5e42c452.png",

        article: `
            <p>
                Responsive design means creating websites that look good
                and work properly on different screen sizes.
            </p>

            <h3>Start With Mobile</h3>

            <p>
                I prefer thinking about the mobile layout first and then
                expanding the design for tablets and desktops.
            </p>

            <h3>Use CSS Grid and Flexbox</h3>

            <p>
                Flexbox is excellent for one-dimensional layouts while CSS
                Grid is useful for creating complex page structures.
            </p>

            <h3>Use Media Queries</h3>

            <p>
                Media queries allow the layout to change according to the
                screen size.
            </p>

            <h3>Test Everything</h3>

            <p>
                Always test your website on mobile, tablet and desktop
                screen sizes before publishing it.
            </p>

            <p>
                Responsive design is not only about making a website smaller.
                It is about creating a good experience for every user.
            </p>
        `
    }

};


function openBlog(id) {

    const blog = blogs[id];

    if (!blog) return;

    document.getElementById("modalTitle").textContent = blog.title;

    document.getElementById("modalMeta").textContent = blog.meta;

    document.getElementById("modalImage").src = blog.image;

    document.getElementById("modalArticle").innerHTML = blog.article;

    document.getElementById("blogModal").classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeBlog() {

    document.getElementById("blogModal").classList.remove("active");

    document.body.style.overflow = "";
}


/* ESC key দিয়ে Modal বন্ধ */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeBlog();
    }

});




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
