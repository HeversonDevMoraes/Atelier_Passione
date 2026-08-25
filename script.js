// ATUALIZAÇÃO AUTOMÁTICA DO ANO
const anoElemento = document.getElementById("ano");
if (anoElemento) {
    anoElemento.textContent = new Date().getFullYear();
}

// DESTACAR LINK ATIVO NO MENU
const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        linksMenu.forEach((item) => item.classList.remove("ativo"));
        link.classList.add("ativo");
    });
});