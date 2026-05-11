const nome = document.querySelector("#nome");
const salvar = document.querySelector("#btn");

salvar.addEventListener("click", () => {
  console.log(nome.value);
});
