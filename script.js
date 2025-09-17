// script.js

// Seleciona todos os botões de toggle
const toggleButtons = document.querySelectorAll('.toggle-btn');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Pega o card pai
        const card = button.parentElement;
        const details = card.querySelector('.pc-details');
        
        // Alterna exibição
        if (details.style.display === 'block') {
            details.style.display = 'none';
            button.textContent = 'Ver Detalhes';
        } else {
            details.style.display = 'block';
            button.textContent = 'Ocultar Detalhes';
        }
    });
});
