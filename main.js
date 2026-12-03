// 1. Alternar Modo Claro / Escuro
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️ Modo Claro';
    } else {
        themeToggleBtn.textContent = '🌙 Modo Escuro';
    }
});

// 2. Testador de Força de Senha em Tempo Real
const passwordInput = document.getElementById('password-input');
const strengthBar = document.getElementById('strength-bar');
const strengthFeedback = document.getElementById('strength-feedback');

passwordInput.addEventListener('input', () => {
    const senha = passwordInput.value;
    let pontuacao = 0;

    if (senha.length === 0) {
        strengthBar.style.width = '0%';
        strengthFeedback.textContent = 'Aguardando digitação...';
        strengthFeedback.style.color = 'inherit';
        return;
    }

    // Critérios de segurança
    if (senha.length >= 8) pontuacao++;
    if (/[A-Z]/.test(senha)) pontuacao++;
    if (/[0-9]/.test(senha)) pontuacao++;
    if (/[^A-Za-z0-9]/.test(senha)) pontuacao++;

    // Atualiza a barra visual e o texto
    if (pontuacao <= 1) {
        strengthBar.style.width = '25%';
        strengthBar.style.backgroundColor = '#ef4444'; // Vermelho
        strengthFeedback.textContent = '🔴 Senha Fraca: Fácil de ser quebrada. Adicione números, símbolos e letras maiúsculas.';
        strengthFeedback.style.color = '#ef4444';
    } else if (pontuacao === 2 || pontuacao === 3) {
        strengthBar.style.width = '65%';
        strengthBar.style.backgroundColor = '#f59e0b'; // Amarelo/Laranja
        strengthFeedback.textContent = '🟡 Senha Média: Razoável, mas pode melhorar usando caracteres especiais (@, #, !) e mais de 8 dígitos.';
        strengthFeedback.style.color = '#d97706';
    } else {
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = '#10b981'; // Verde
        strengthFeedback.textContent = '🟢 Senha Forte: Excelente combinação de segurança!';
        strengthFeedback.style.color = '#10b981';
    }
});