// Initialize animation libraries (Simple version - no Locomotive Scroll)
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS (Animate On Scroll) - works with normal browser scroll
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        mirror: true,
        offset: 100
    });

    // Refresh AOS on normal scroll
    window.addEventListener('scroll', () => {
        AOS.refresh();
    });

    // Anime.js animations for buttons and cards
    animateButtons();
    animateCards();
    animateInputs();

    // Load stats and table
    loadStats();
    loadTable();
});

// Button hover animations with Anime.js
function animateButtons() {
    const buttons = document.querySelectorAll('.cta-btn, .action-btn, .nav-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            anime({
                targets: btn,
                scale: 1.05,
                duration: 300,
                easing: 'easeOutElastic(1, .6)'
            });
        });

        btn.addEventListener('mouseleave', () => {
            anime({
                targets: btn,
                scale: 1,
                duration: 300,
                easing: 'easeOutElastic(1, .6)'
            });
        });

        btn.addEventListener('click', () => {
            anime({
                targets: btn,
                scale: [1, 0.95, 1],
                duration: 400,
                easing: 'spring(1, 80, 10, 0)'
            });
        });
    });
}

// Card entrance animations
function animateCards() {
    const cards = document.querySelectorAll('.glass');

    anime({
        targets: cards,
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutExpo'
    });
}

// Input focus animations
function animateInputs() {
    const inputs = document.querySelectorAll('input');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            anime({
                targets: input,
                scale: [1, 1.02, 1],
                duration: 300,
                easing: 'easeInOutQuad'
            });
        });
    });
}

// Animate stat cards when they update
function animateStatUpdate(element) {
    anime({
        targets: element,
        scale: [1, 1.1, 1],
        duration: 500,
        easing: 'easeInOutQuad'
    });
}

// Animate table rows on load
function animateTableRows() {
    const rows = document.querySelectorAll('#data-table-body tr');

    anime({
        targets: rows,
        translateX: [-50, 0],
        opacity: [0, 1],
        delay: anime.stagger(50),
        duration: 600,
        easing: 'easeOutExpo'
    });
}

// Animate result card reveal
function animateResultReveal() {
    const resultCard = document.getElementById('result-card');

    anime({
        targets: resultCard,
        opacity: [0, 1],
        translateY: [-30, 0],
        scale: [0.9, 1],
        duration: 800,
        easing: 'easeOutElastic(1, .8)'
    });
}

// Export functions for use in other scripts
window.animateStatUpdate = animateStatUpdate;
window.animateTableRows = animateTableRows;
window.animateResultReveal = animateResultReveal;
