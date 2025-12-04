lucide.createIcons();

const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

const contactForm = document.getElementById('contact-form');



const skillBars = document.querySelectorAll('.skill-progress');
const skillSection = document.getElementById('about');

const animateSkills = () => {
    const triggerBottom = window.innerHeight * 0.8;

    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;

        if (barTop < triggerBottom) {
            const width = bar.parentElement.parentElement.querySelector('.skill-header span:last-child').textContent;
            bar.style.width = width;
        }
    });
};

window.addEventListener('scroll', animateSkills);