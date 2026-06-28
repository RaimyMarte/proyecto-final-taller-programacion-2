document.addEventListener('DOMContentLoaded', () => {
    // Manejo del menú responsive (Mobile Toggle)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});
