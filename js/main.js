document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 500,
        easing: 'ease-in-out',
        once: true
    });

    const burger = document.getElementById('burger');
    const navMobile = document.createElement('nav');
    navMobile.className = 'nav__mobile';
    navMobile.innerHTML = `
        <ul class="nav__mobile-list">
            <li><a href="#hero" class="nav__mobile-link">ГЛАВНАЯ</a></li>
            <li><a href="#about" class="nav__mobile-link">О НАС</a></li>
            <li><a href="#features" class="nav__mobile-link">УСЛУГИ</a></li>
            <li><a href="#contact" class="nav__mobile-link">КОНТАКТЫ</a></li>
        </ul>
        <div class="nav__mobile-lang">
            <a href="#" class="lang-switcher" title="Change language to English">
                <img src="images/language.svg" alt="Language">
            </a>
        </div>
        <a href="#contact" class="btn btn--primary nav__mobile-btn">Получить консультацию</a>
    `;
    document.body.appendChild(navMobile);

    burger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMobile.classList.toggle('active');
    });

    document.querySelectorAll('.nav__mobile-link, .nav__mobile-btn').forEach(link => {
        link.addEventListener('click', function() {
            burger.classList.remove('active');
            navMobile.classList.remove('active');
        });
    });

    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const track = document.getElementById('track');
    const dotsContainer = document.getElementById('dots');
    const testimonials = track.querySelectorAll('.testimonial');
    let currentSlide = 0;
    let autoplayInterval;

    testimonials.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'testimonials__dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.testimonials__dot');

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        goToSlide(currentSlide);
    }

    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    startAutoplay();

    const slider = document.getElementById('slider');
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                currentSlide = (currentSlide + 1) % testimonials.length;
            } else {
                currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
            }
            goToSlide(currentSlide);
        }
    }

    const contactForm = document.querySelector('.contact__form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (input.required && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
            } else {
                input.style.borderColor = '#eee';
            }
        });

        if (isValid) {
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Отправка...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = 'Отправлено!';
                btn.style.background = '#4CAF50';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    inputs.forEach(input => {
                        input.value = '';
                    });
                }, 2000);
            }, 1500);
        }
    });

    const counters = document.querySelectorAll('.stat__number, .metric__value');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));

    document.querySelectorAll('.feature, .step, .stat, .metric').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    const observerOptionsFade = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptionsFade);

    document.querySelectorAll('.contact__item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        fadeObserver.observe(item);
    });
});

window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});
