const nome = document.querySelector("#nome");
const email = document.getElementById("email");
const btnEnviar = document.querySelector("#btn button");
const resultado = document.querySelector("#resultado");
const msg_nome = document.querySelector("#input_nome span")

// arrow function =>
btnEnviar.addEventListener("click", (e) => {
    e.preventDefault();

    if (!nome.value) {
        nome.classList.add("msg_nome");
        msg_nome.innerHTML = "O campo nome está vazio, informe seu nome.";

        return
    }
});

nome.addEventListener("input", () => {
    nome.classList.remove("msg_nome");
    msg_nome.innerHTML = "";

});