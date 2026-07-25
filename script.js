/* ==========================================
   WESTCOASTCONLEYCUSTOMZ - INTERACTIVE JS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');

    // Toggle Mobile Menu
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close Mobile Menu automatically when a link is clicked
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Simple Form Submission Feedback (Simulated for frontend setup)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thanks for reaching out to WestCoastConleyCustomz! Your message has been sent. Your pops will get back to you shortly.');
            contactForm.reset();
        });
    }
});
