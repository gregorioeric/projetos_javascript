const enviar = document.querySelector("#btn");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const resultado = document.querySelector("#resultado");
const btnCancelarModal = document.querySelector("#btnCancelarModal");
const btnDeletarModal = document.querySelector("#btnDeletarModal");
const campoNome = document.querySelector("#campoNome span");
const campoEmail = document.querySelector("#campoEmail span");
const campoTelefone = document.querySelector("#campoTelefone span");
const msg = document.querySelector("#msg");
const modalDeletar = document.querySelector("#modalDeletar");
const btnAtualizar = document.querySelector("#btnAtualizar");
const btnCancelar = document.querySelector("#btnCancelar");

const regex_email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const usuarios = localStorage.getItem("usuarios")
  ? JSON.parse(localStorage.getItem("usuarios"))
  : [];

if (telefone !== null) {
  telefone.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D+/g, "");
    let value = e.target.value.replace(/\D+/g, "");
    const phoneArray = value.split("");

    if (phoneArray[2] == 9) {
      telefone.maxLength = 15;
    }

    if (phoneArray[2] != 9) {
      telefone.maxLength = 14;
    }

    value = value.replace(/^(\d{2})(\d)/, "($1) $2");
    value = value.replace(/(\d)(\d{4})$/, "$1-$2");

    return (e.target.value = value);
  });
}

enviar.addEventListener("click", (e) => {
  e.preventDefault();

  if (!nome.value || !email.value || !telefone.value) {
    msg.innerHTML = "Campos não podem ser vazios!";
    msg.classList.add("msg");
    nome.classList.add("msg-input");
    return;
  }

  if (!regex_email.test(email.value)) {
    msg.innerHTML = "Email invalido!";
    return;
  }

  const data = {
    id:
      usuarios.length === 0
        ? usuarios.length + 1
        : usuarios[usuarios.length - 1].id + 1,
    nome: nome.value,
    email: email.value,
    telefone: telefone.value,
  };

  usuarios.push(data);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  nome.value = "";
  email.value = "";
  telefone.value = "";
  location.reload();
});

nome.addEventListener("input", () => {
  nome.classList.remove("msg-input");
});

nome.addEventListener("focus", () => {
  console.log("focus");
});

const editar = (id) => {
  const getUserById = usuarios.find((usuario) => usuario.id === id);

  nome.value = getUserById.nome;
  email.value = getUserById.email;
  telefone.value = getUserById.telefone;
  btnAtualizar.setAttribute("data-id", id);
};

const updateUser = (id) => {
  const get_user = usuarios.find((user) => user.id === id);

  get_user.nome = nome.value;
  get_user.email = email.value;
  get_user.telefone = telefone.value;

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  enviar.classList.remove("hide-btn");
  btnAtualizar.classList.remove("show-btn");
  btnCancelar.classList.remove("show-btn");
  btnAtualizar.classList.add("hide-btn");
  btnCancelar.classList.add("hide-btn");

  location.reload();
};

const deletar = (id) => {
  const getUserById = usuarios.filter((usuario) => usuario.id !== id);
  localStorage.setItem("usuarios", JSON.stringify(getUserById));
};

const mostrarDados = () => {
  const titulo = `
        <div class="linha linha-topo">
            <div class="coluna col01">Nome</div>
            <div class="coluna col02">Email</div>
            <div class="coluna col03">Telefone</div>
            <div class="coluna col04">Ação Editar</div>
            <div class="coluna col05">Ação Deletar</div>
        </div>
    `;
  const users = usuarios.map((user) => user);

  users.sort((a, b) => b.id - a.id);

  const getUsuario = users
    .map((usuario) => {
      return `
            <div class="linha">
                <div class="coluna col01">${usuario.nome}</div>
                <div class="coluna col02">${usuario.email}</div>
                <div class="coluna col03">${usuario.telefone}</div>
                <div class="coluna col04">
                    <a href="#" id="editar" class="btn-editar" data-id="${usuario.id}">Editar</a>
                </div>
                <div class="coluna col05">
                    <a href="#" id="deletar" class="btn-deletar" data-id="${usuario.id}">Deletar</a>
                </div>
            </div>
        `;
    })
    .join("");

  resultado.innerHTML = titulo + getUsuario;
};

mostrarDados();

resultado.addEventListener("click", (e) => {
  e.preventDefault();

  const el = e.target;

  if (el.classList.contains("btn-deletar")) {
    const id = Number(el.getAttribute("data-id"));

    modalDeletar.classList.remove("hide");
    modalDeletar.classList.add("show");

    btnDeletarModal.onclick = () => {
      deletar(id);
      modalDeletar.classList.add("hide");
      modalDeletar.classList.remove("show");
      location.reload();
    };
  }

  if (el.classList.contains("btn-editar")) {
    const id = Number(el.getAttribute("data-id"));
    editar(id);

    enviar.classList.add("hide-btn");
    btnAtualizar.classList.remove("hide-btn");
    btnCancelar.classList.remove("hide-btn");
    btnAtualizar.classList.add("show-btn");
    btnCancelar.classList.add("show-btn");
  }
});

btnCancelarModal.addEventListener("click", () => {
  modalDeletar.classList.add("hide");
  modalDeletar.classList.remove("show");
});

btnAtualizar.addEventListener("click", (e) => {
  e.preventDefault();
  const el = e.target;

  const id = Number(el.getAttribute("data-id"));
  updateUser(id);
});

btnCancelar.addEventListener("click", (e) => {
  e.preventDefault();

  nome.value = "";
  email.value = "";
  telefone.value = "";

  enviar.classList.remove("hide-btn");
  btnAtualizar.classList.remove("show-btn");
  btnCancelar.classList.remove("show-btn");
  btnAtualizar.classList.add("hide-btn");
  btnCancelar.classList.add("hide-btn");
});
