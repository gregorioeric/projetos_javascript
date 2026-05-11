const openLoginBtn = document.getElementById('btn-open-login');
const openRegisterBtn = document.getElementById('btn-open-register');
const containerModal = document.getElementById('container');

const modalLogin = document.querySelector("#modal-login")
const modalRegister = document.querySelector("#modal-register")
const closeModal = document.querySelector("#close-modal")

const data = [
  {
    nome: "Eric Gregorio",
    idade: 45,
    email: "eric@eric.com"
  },
  {
    nome: "Eric Aquino",
    idade: 45,
    email: "gregorio@eric.com"
  },
  {
    nome: "Aquino Gregorio",
    idade: 45,
    email: "aquino@eric.com"
  }
]

const getData = [...data]

console.log(data);
console.log(getData);


modalLogin.addEventListener("click", (e) => {
  e.preventDefault();

  if (e.target.matches("#close-modal")) {
    modalLogin.classList.add("hide__login");
  }

  if (e.target.matches("#modal-login")) {
    modalLogin.classList.add("hide__login");
  }
})

modalRegister.addEventListener("click", (e) => {
  e.preventDefault();

  if (e.target.matches("#close-modal")) {
    modalRegister.classList.add("hide__register");
  }

  if (e.target.matches("#modal-register")) {
    modalRegister.classList.add("hide__register");
  }
})

containerModal.addEventListener("click", (e) => {
  e.preventDefault()

  if (e.target.matches("#btn-open-login")) {
    modalLogin.classList.remove("hide__login");
  }

  if (e.target.matches("#btn-open-register")) {
    modalRegister.classList.remove("hide__register")
  }
})