const botao_tema = document.getElementById("mudanca_tema");

lucide.createIcons(); // Carrega o ícone inicial da lua

botao_tema.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    
    const isLight = document.body.classList.contains("light-theme");
    botao_tema.innerHTML = `<i data-lucide="${isLight ? 'sun' : 'moon'}"></i>`;
    lucide.createIcons(); // Atualiza o ícone após a troca
});
document.getElementById("ano").textContent = new Date().getFullYear();