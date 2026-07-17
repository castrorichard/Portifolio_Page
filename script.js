
// BOTÃO TEMA CLARO / ESCURO

const botaoTema = document.getElementById("tema");
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const icone = botaoTema.querySelector("i");

    if(document.body.classList.contains("dark")){
        icone.classList.remove("fa-moon");
        icone.classList.add("fa-sun");
    } else{
        icone.classList.remove("fa-sun");
        icone.classList.add("fa-moon");
    }
});

// FORMULÁRIO

const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // VALIDA NOME

    if(nome === ""){
        alert("Digite seu nome.");
        return;
    }

    // VALIDA EMAIL

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email === ""){
        alert("Digite seu e-mail.");
        return;
    }

    if(!regexEmail.test(email)){
        alert("Digite um e-mail válido.");
        return;
    }

    // VALIDA MENSAGEM

    if(mensagem === ""){
        alert("Digite sua mensagem.");
        return;
    }

    // ENVIO SIMULADO

    alert("Mensagem enviada com sucesso!");
    formulario.reset();
});

// DESTACAR MENU DURANTE A ROLAGEM

const secoes = document.querySelectorAll("section");
const links = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let atual = "";

    secoes.forEach(secao => {
        const topo = secao.offsetTop - 120;
        const altura = secao.clientHeight;

        if(window.scrollY >= topo){
            atual = secao.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("ativo");

        if(link.getAttribute("href") === "#" + atual){
            link.classList.add("ativo");
        }
    });

});

// ANIMAÇÃO AO CARREGAR

window.addEventListener("load", () => {
    document.body.style.opacity = "1";

});

// MENSAGEM NO CONSOLE

console.log("Portfólio carregado com sucesso!");