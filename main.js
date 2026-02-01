import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- 1. LOADER ANIMATION ---
const loaderTimeline = gsap.timeline({
    onComplete: () => {
        document.querySelector('.loader').style.display = 'none';
        document.querySelector('main').classList.remove('hidden');
        document.body.classList.remove('loading');
        initScrollAnimations();
    }
});

loaderTimeline
    .to('.loader-text', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
    .to('.loader-line', { width: '100px', duration: 0.8, ease: 'power2.inOut' }, '-=0.5')
    .to('.loader-status', { opacity: 1, duration: 0.5 }, '-=0.3')
    .to('.loader-status', { opacity: 0, duration: 0.5, delay: 0.5 })
    .to('.loader-line', { width: '100vw', height: '100vh', backgroundColor: '#050505', duration: 1, ease: 'expo.in' })
    .to('.loader', { opacity: 0, duration: 0.5 }, '-=0.2');


// --- 2. SCROLL ANIMATIONS ---
function initScrollAnimations() {

    // Pin Background
    ScrollTrigger.create({
        trigger: ".gallery-section",
        start: "top top",
        end: "bottom bottom",
        pin: ".bg-container",
    });

    const items = document.querySelectorAll('.gallery-item');
    const bgs = document.querySelectorAll('.bg-image');
    let currentIndex = -1;

    items.forEach((item, index) => {
        ScrollTrigger.create({
            trigger: item,
            start: "top center",
            end: "bottom center",
            onEnter: () => updateGallery(index),
            onEnterBack: () => updateGallery(index),
        });
    });

    function updateGallery(index) {
        if (index === currentIndex) return;
        currentIndex = index;

        // Active State for Items
        items.forEach((el, i) => {
            if (i === index) el.classList.add('active');
            else el.classList.remove('active');
        });

        // Background Animation: Simple Crossfade
        bgs.forEach((bg, i) => {
            if (i === index) {
                // Determine if we need to reset style props from previous GSAP animations
                bg.style.clipPath = 'none';
                bg.style.zIndex = '';
                bg.style.opacity = ''; // Let CSS handle it
                bg.classList.add('active');
            } else {
                bg.classList.remove('active');
            }
        });
    }
}
