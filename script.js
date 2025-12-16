// DARK MODE TOGGLE
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.className = 'fas fa-sun';
}

// VISIT COUNTER
let visitCount = localStorage.getItem('visitCount') || 1;
document.getElementById('visit-count').textContent = `Pengunjung: ${visitCount}`;
localStorage.setItem('visitCount', parseInt(visitCount) + 1);

// CURRENT DATE
const now = new Date();
const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
};
document.getElementById('current-date').textContent += now.toLocaleDateString('id-ID', options);

// FORM SUBMISSION
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulasi pengiriman
    alert(`Terima kasih ${name}! Pesan Anda telah dikirim. Saya akan membalas ke ${email} segera.`);
    
    // Reset form
    contactForm.reset();
    
    // Log ke console (untuk debugging)
    console.log('Form submitted:', { name, email, message });
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ANIMATE SKILL BARS ON SCROLL
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe skill bars
document.querySelectorAll('.progress').forEach(progress => {
    observer.observe(progress);
});

// PROJECT CARDS INTERACTION
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        if (this.querySelector('.coming-soon')) {
            alert('Proyek ini sedang dalam pengembangan! Stay tuned!');
        }
    });
});

// RANDOM TIP GENERATOR
const tips = [
    "Coding adalah skill yang dipelajari dengan praktek, bukan hanya teori.",
    "Jangan takut membuat error - itu cara terbaik untuk belajar!",
    "Mulai dengan proyek kecil, selesaikan, lalu tingkatkan kompleksitas.",
    "Konsistensi lebih penting daripada durasi. 30 menit setiap hari lebih baik daripada 5 jam sekali seminggu.",
    "Baca kode orang lain, tapi pahami logikanya, bukan hanya copy-paste."
];

// Set random tip setiap refresh
const tipElement = document.querySelector('.contact-tip p');
tipElement.textContent = tips[Math.floor(Math.random() * tips.length)];

// CONSOLE WELCOME MESSAGE
console.log('%c🎉 Selamat datang di Portfolio Saya!', 'color: #4a6cf7; font-size: 16px; font-weight: bold;');
console.log('%cWebsite ini dibuat dengan HTML, CSS, dan JavaScript murni.', 'color: #666;');
console.log('%cCek kode sumbernya untuk belajar!', 'color: #4a6cf7;');