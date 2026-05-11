const modalLogin = document.querySelector("#modal-login")
const modalLoginContent = document.querySelector("#modal-login-content")
const modalRegister = document.querySelector("#modal-register")
const modalRegisterContent = document.querySelector("#modal-register-content")
const btnLogin = document.querySelector("#btn-open-modal-login")
const btnRegister = document.querySelector("#btn-open-modal-register")
const btnCancelarLogin = document.querySelector("#btn-cancelar-login")
const btnCancelarRegister = document.querySelector("#btn-cancelar-register")
const closeModalLogin = document.querySelector("#close-modal-login")
const closeModalRegister = document.querySelector("#close-modal-register")

btnLogin.addEventListener("click", (e) => {
  e.preventDefault()
  modalLogin.classList.remove("hide-modal")
  modalLoginContent.classList.remove("hide-modal-content")
  modalLogin.classList.add("show-modal")
  modalLoginContent.classList.add("show-modal-content")
})

btnRegister.addEventListener("click", (e) => {
  e.preventDefault()
  modalRegister.classList.remove("hide-modal")
  modalRegister.classList.add("show-modal")
  modalRegisterContent.classList.remove("hide-modal-content")
  modalRegisterContent.classList.add("show-modal-content")
})

btnCancelarLogin.addEventListener("click", (e) => {
  e.preventDefault()
  modalLogin.classList.remove("show-modal")
  modalLoginContent.classList.remove("show-modal-content")
  modalLogin.classList.add("hide-modal")
  modalLoginContent.classList.add("hide-modal-content")
})

btnCancelarRegister.addEventListener("click", (e) => {
  e.preventDefault()
  modalRegister.classList.remove("show-modal")
  modalRegister.classList.add("hide-modal")
  modalRegisterContent.classList.remove("show-modal-content")
  modalRegisterContent.classList.add("hide-modal-content")
})