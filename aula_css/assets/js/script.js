const tagContainer = document.querySelector("#container");
const tagButton = document.querySelector("#btnEntrar");
const tagInputEmail = document.querySelector('input[name="email"]');
const tagInputPassword = document.querySelector("#password");

tagContainer.classList.add("teste");

tagContainer.style.backgroundColor = "rgba(46, 124, 226, 1)";

function pegarValorEmail(parametroEmail) {
  if (!parametroEmail) {
    return console.log("Campo email precisa ser preenchido!");
  }

  if (parametroEmail.length < 3) {
    return console.log("é menor que 3 caracteres");
  }
  console.log("é maior que 3 caracteres");
}

const pegarSenha = (senha) => {
  const temMaiusculas = senha !== senha.toUpperCase();
  const temMinusculas = senha !== senha.toLowerCase();

  if (temMaiusculas && temMinusculas) {
    return console.log("Senha está Maiuscula e Minuscula");
  }

  console.log("Senha não está Maiusculae nem Minuscula");
};

// tagInputEmail.addEventListener("input", () => {
//   console.log(tagInputEmail.value);
// });

tagButton.addEventListener("click", () => {
  pegarValorEmail(tagInputEmail.value);
  pegarSenha(tagInputPassword.value);
});

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// Função simples sem parâmetro
// function mensagemBoasVindas() {
//   console.log("Bem-vindo ao sistema!");
// }
// mensagemBoasVindas();

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // Função um pouco mais complexa sem parâmetro
// function gerarNumeroAleatorio() {
//   return Math.floor(Math.random() * 100);
// }
// console.log(gerarNumeroAleatorio());
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// Função simples com parâmetros
// function somar(a, b) {
//   return a + b;
// }
// console.log(somar(5, 3));
// //
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // Função que usa parâmetros e condicionais
// function verificarMaioridade(idade) {
//   if (idade >= 18) {
//     return "Maior de idade";
//   } else {
//     return "Menor de idade";
//   }
// }
// console.log(verificarMaioridade(20));
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // Função que recebe um array como parâmetro
// function calcularMedia(notas) {
//   let soma = 0;
//   for (let nota of notas) {
//     soma += nota;
//   }
//   return soma / notas.length;
// }
// console.log(calcularMedia([7, 8, 9]));
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // Função que recebe objeto como parâmetro
// function apresentarPessoa(pessoa) {
//   return `Nome: ${pessoa.nome}, Idade: ${pessoa.idade}`;
// }
// console.log(apresentarPessoa({ nome: "Maria", idade: 25 }));
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
// // Função que recebe outra função como parâmetro (callback)
// function executarOperacao(a, b, operacao) {
//   return operacao(a, b);
// }

// function multiplicar(x, y) {
//   return x * y;
// }

// console.log(executarOperacao(5, 3, multiplicar));
