// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents the page from refreshing
            
            // Visual feedback: Hide form and show success message
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.style.display = 'none';
                successMessage.style.display = 'block';
                successMessage.style.animation = 'fadeIn 0.5s ease-in';
            }, 300);
        });
    }

    // 2. Navigation Link Highlighting
    // This automatically highlights the page you are currently on
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.style.color = '#0984e3';
            link.style.fontWeight = '600';
            link.style.borderBottom = '2px solid #0984e3';
        }
    });

    console.log("EduSupport Script Loaded Successfully!");
});