document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade dos Botões de Curtida
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        let count = 0;
        const countSpan = button.querySelector('.like-count');

        button.addEventListener('click', () => {
            count++;
            countSpan.textContent = count;
            
            // Efeito visual rápido ao clicar
            button.style.transform = 'scale(1.05)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Funcionalidade do Formulário de Newsletter
    const newsForm = document.getElementById('news-form');  