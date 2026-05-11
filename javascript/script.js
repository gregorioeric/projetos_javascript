const enviar = document.querySelector("#btn");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const resultado = document.querySelector("#resultado");
const editar = document.querySelector("#editar");
const deletar = document.querySelector("#btn-deletar");
const cancelar = document.querySelector("#cancelar");
const modalDeletar = document.querySelector("#modal__deletar");
const btnCancelEdit = document.querySelector("#btn-cancel-edit");
const btnUpdate = document.querySelector("#btn-update");

const usuarios = localStorage.getItem("usuarios")
  ? JSON.parse(localStorage.getItem("usuarios"))
  : [];

enviar.addEventListener("click", (e) => {
  e.preventDefault();
  const data = {
    id: usuarios.length + 1,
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

const update_user = (id) => {
  const get_user = usuarios.find((user) => user.id === id);

  nome.value = get_user.nome;
  email.value = get_user.email;
  telefone.value = get_user.telefone;

  btnUpdate.setAttribute("data-id", id);
};

const update_usuario = (id) => {
  const get_user = usuarios.find((usuario) => usuario.id === id);

  get_user.nome = nome.value;
  get_user.email = email.value;
  get_user.telefone = telefone.value;

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  btnCancelEdit.classList.add("hide_btn");
  btnCancelEdit.classList.remove("show_btn");
  btnUpdate.classList.add("hide_btn");
  btnUpdate.classList.remove("show_btn");
  enviar.classList.add("show_btn");
  enviar.classList.remove("hide_btn");

  location.reload();
};

const deletar_usuario = (id) => {
  const usuario_deletado = usuarios.filter((item) => item.id !== id);
  localStorage.setItem("usuarios", JSON.stringify(usuario_deletado));
};

const mostrarUsuarios = () => {
  const cabecalho = `
        <div class="linha linha-topo">
            <div class="coluna">Nome</div>
            <div class="coluna">Email</div>
            <div class="coluna">Telefone</div>
            <div class="coluna">Editar</div>
            <div class="coluna">Deletar</div>
        </div>
    `;

  const mostrar = usuarios
    .map((usuario) => {
      return `
        <div class="linha">
            <div class="coluna">${usuario.nome}</div>
            <div class="coluna">${usuario.email}</div>
            <div class="coluna">${usuario.telefone}</div>
            <div class="coluna"><a href="#" class="editar" data-id="${usuario.id}">Editar</a></div>
            <div class="coluna"><a href="#" class="deletar" data-id="${usuario.id}">Deletar</a></div>
        </div>
    `;
    })
    .join("");

  resultado.innerHTML = cabecalho + mostrar;
};

mostrarUsuarios();

resultado.addEventListener("click", (e) => {
  e.preventDefault();

  const elemento = e.target;

  if (elemento.classList.contains("editar")) {
    const id = Number(elemento.getAttribute("data-id"));

    update_user(id);

    btnCancelEdit.classList.remove("hide_btn");
    btnCancelEdit.classList.add("show_btn");
    btnUpdate.classList.remove("hide_btn");
    btnUpdate.classList.add("show_btn");
    enviar.classList.remove("show_btn");
    enviar.classList.add("hide_btn");
  }

  if (elemento.classList.contains("deletar")) {
    const id = Number(elemento.getAttribute("data-id"));
    modalDeletar.classList.remove("hide_modal");
    modalDeletar.classList.add("show_modal");

    deletar.onclick = () => {
      modalDeletar.classList.add("hide_modal");
      modalDeletar.classList.remove("show_modal");
      deletar_usuario(id);
      location.reload();
    };
  }
});

cancelar.addEventListener("click", () => {
  modalDeletar.classList.add("hide_modal");
  modalDeletar.classList.remove("show_modal");
});

btnCancelEdit.addEventListener("click", (e) => {
  e.preventDefault();
  btnCancelEdit.classList.add("hide_btn");
  btnCancelEdit.classList.remove("show_btn");
  btnUpdate.classList.add("hide_btn");
  btnUpdate.classList.remove("show_btn");
  enviar.classList.add("show_btn");
  enviar.classList.remove("hide_btn");

  nome.value = "";
  email.value = "";
  telefone.value = "";
});

btnUpdate.addEventListener("click", (e) => {
  e.preventDefault();

  const el = e.target;

  const get_id = Number(el.getAttribute("data-id"));

  update_usuario(get_id);
});
