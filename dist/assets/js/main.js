// Main JavaScript for Progress Computer Education

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // GSAP Registration
    gsap.registerPlugin(ScrollTrigger);

    // Navbar Scroll Effect
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from("#hero-content > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
    })
    .from("#hero-image-container", {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    }, "-=1");

    // Scroll Reveal Animations
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Counter Animation Logic
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const updateCount = () => {
            const current = +counter.innerText;
            const inc = target / 50;

            if (current < target) {
                counter.innerText = Math.ceil(current + inc);
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = target + "+";
            }
        };

        ScrollTrigger.create({
            trigger: counter,
            start: "top 90%",
            onEnter: updateCount
        });
    });

    // Form Handling
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Submitting effect
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                form.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                successMsg.classList.remove('hidden');
                
                setTimeout(() => {
                    successMsg.classList.add('hidden');
                }, 5000);
            }, 1500);
        });
    }

    // Helper for Course selection from cards
    window.openEnquiry = (courseName) => {
        const select = document.getElementById('course-select');
        const formSection = document.getElementById('enquiry');
        
        if (select) {
            select.value = courseName.includes('CCC') ? 'CCC' : 
                          courseName.includes('DCA') ? 'DCA' :
                          courseName.includes('ADCA') ? 'ADCA' :
                          courseName.includes('Tally') ? 'Tally' :
                          courseName.includes('Graphic') ? 'Graphic' :
                          courseName.includes('Programming') ? 'Programming' : 'English';
        }
        
        formSection.scrollIntoView({ behavior: 'smooth' });
    };

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
