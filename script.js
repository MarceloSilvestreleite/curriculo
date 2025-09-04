// Botão de Impressão
document.getElementById('print-btn').addEventListener('click', function() {
    window.print();
});

// Efeito de hover nas seções (opcional)
document.querySelectorAll('section').forEach(section => {
    section.addEventListener('mouseenter', () => {
        section.style.boxShadow = '0 0 15px rgba(52, 152, 219, 0.2)';
    });
    section.addEventListener('mouseleave', () => {
        section.style.boxShadow = 'none';
    });
});