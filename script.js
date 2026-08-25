document.addEventListener("DOMContentLoaded", function () {
    // Atualização automática do ano no rodapé
    const anoElemento = document.getElementById("ano");
    if (anoElemento) {
        anoElemento.textContent = new Date().getFullYear();
    }

    // Toggle para o menu mobile
    const menuToggle = document.getElementById("menuToggle");
    const menuNavegacao = document.getElementById("menuNavegacao");

    if (menuToggle && menuNavegacao) {
        menuToggle.addEventListener("click", function () {
            menuNavegacao.classList.toggle("aberto");
        });
    }

    // Marca o link ativo e fecha o menu mobile ao clicar
    const linksMenu = document.querySelectorAll(".menu a");
    linksMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            linksMenu.forEach(function (item) {
                item.classList.remove("ativo");
            });
            link.classList.add("ativo");

            if (menuNavegacao && menuNavegacao.classList.contains("aberto")) {
                menuNavegacao.classList.remove("aberto");
            }
        });
    });
});
