// Desplazamiento Fluido con cálculo de altura de Navbar
document.querySelectorAll('.navbar a, .btn-capsule a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const target = document.getElementById(targetId.substring(1));
            if (target) {
                const offset = 60;
                const elementPos = target.getBoundingClientRect().top;
                const offsetPos = elementPos + window.scrollY - offset;
                window.scrollTo({ top: offsetPos, behavior: 'smooth' });
            }
        }
    });
});

// LÓGICA DE CONTROL DE ANIMACIÓN OPTIMIZADA PARA MOSTRAR AL INSTANTE
const fadeElements = document.querySelectorAll('.fade-up');

function checkVisibility() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 30) {
            el.classList.add('revealed');
        }
    });
}

window.addEventListener('DOMContentLoaded', checkVisibility);
window.addEventListener('load', checkVisibility);
window.addEventListener('scroll', checkVisibility);