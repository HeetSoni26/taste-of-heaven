// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time)=>{
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Ensure DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Footer Reveal Spacer logic ---
    const footer = document.querySelector('.sec-footer');
    const smoothContent = document.querySelector('#smooth-content');
    function updateFooterSpacer() {
        if(smoothContent && footer) smoothContent.style.marginBottom = footer.offsetHeight + 'px';
    }
    updateFooterSpacer();
    window.addEventListener('resize', updateFooterSpacer);

    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0, ease: "none" });
        gsap.to(cursorOutline, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
    });
    
    document.querySelectorAll('a, button, .shuffle-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });

    // --- Intro Loader Sequence ---
    const tlLoader = gsap.timeline();
        tlLoader.to(".loader-text", {
            opacity: 1, duration: 1.5, ease: "power2.inOut"
        })
    .to(".loader-text", {
        opacity: 0, duration: 1, ease: "power2.inOut", delay: 0.5
    })
    .to(".loader", {
        yPercent: -100, duration: 1.2, ease: "expo.inOut"
    }, "-=0.2")
    .from(".hero-title .line", {
        y: 100, opacity: 0, duration: 1.2, stagger: 0.2, ease: "expo.out"
    }, "-=0.5")
    .from(".hero-subtitle", {
        y: 20, opacity: 0, duration: 1, ease: "power2.out"
    }, "-=0.8")
    .from(".btn-primary", {
        y: 20, opacity: 0, duration: 1, ease: "power2.out"
    }, "-=0.8")
    .from(".navbar", {
        y: -50, opacity: 0, duration: 1
    }, "-=1.2");

    // --- Hero Parallax ---
    gsap.to(".parallax-img", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: ".sec-hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // --- About Section Reveal ---
    gsap.from(".text-reveal", {
        scrollTrigger: {
            trigger: ".sec-about",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
    
    gsap.from(".text-reveal-p", {
        scrollTrigger: {
            trigger: ".sec-about",
            start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // About Image Parallax
    gsap.to(".split-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: ".split-img-wrapper",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Eyelid Mask Reveal
    gsap.to(".reveal-mask", {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".sec-about",
            start: "top 60%",
            end: "top 20%",
            scrub: true
        }
    });

    // --- Horizontal Scroll Section ---
    const horizontalSect = document.querySelector(".sec-signature");
    const horizontalWrapper = document.querySelector(".horizontal-scroll-content");
    
    // Calculate how far to move
    function getScrollAmount() {
        let horizontalWidth = horizontalWrapper.scrollWidth;
        return -(horizontalWidth - window.innerWidth + window.innerWidth * 0.1); 
    }

    const tween = gsap.to(horizontalWrapper, {
        x: getScrollAmount,
        ease: "none"
    });

    ScrollTrigger.create({
        trigger: horizontalSect,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: ".horizontal-scroll-wrapper",
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true
    });

    // --- Menu Cards Stagger ---
    gsap.from(".menu-card", {
        scrollTrigger: {
            trigger: ".sec-menu",
            start: "top 70%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    // --- Testimonial Reveal ---
    gsap.from(".sec-testimonials .quote", {
        scrollTrigger: {
            trigger: ".sec-testimonials",
            start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
    });

    // --- Gallery Reveal ---
    gsap.from(".gallery-text", {
        scrollTrigger: {
            trigger: ".sec-gallery",
            start: "top 75%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(".card-stack", {
        scrollTrigger: {
            trigger: ".sec-gallery",
            start: "top 75%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
    
});
