const usuarios = [];

const formulario = document.getElementById("formCadastro");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoIdade = document.getElementById("idade");
const campoTelefone = document.getElementById("telefone");
const mensagem = document.getElementById("mensagem");
const listaUsuarios = document.getElementById("listaUsuarios");
const pesquisa = document.getElementById("pesquisa");

function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

function atualizarTabela(filtro = "") {
    listaUsuarios.innerHTML = "";

    const termo = filtro.toLowerCase();

    const usuariosFiltrados = usuarios.filter((usuario) => {
        return usuario.nome.toLowerCase().includes(termo) ||
               usuario.email.toLowerCase().includes(termo);
    });

    if (usuariosFiltrados.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.colSpan = 4;
        celula.textContent = usuarios.length === 0
            ? "Nenhum usuário cadastrado."
            : "Nenhum usuário encontrado.";
        linha.appendChild(celula);
        listaUsuarios.appendChild(linha);
        return;
    }

    usuariosFiltrados.forEach((usuario) => {
        const linha = document.createElement("tr");

        [usuario.nome, usuario.email, usuario.idade, usuario.telefone]
            .forEach((valor) => {
                const celula = document.createElement("td");
                celula.textContent = valor;
                linha.appendChild(celula);
            });

        listaUsuarios.appendChild(linha);
    });
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); 

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim().toLowerCase();
    const idade = Number(campoIdade.value);
    const telefone = campoTelefone.value.trim();

    if (!nome || !email || !campoIdade.value || !telefone) {
        mostrarMensagem("Preencha todos os campos.", "erro");
        return;
    }

    if (idade < 1 || idade > 120 || !Number.isInteger(idade)) {
        mostrarMensagem("Digite uma idade válida entre 1 e 120.", "erro");
        return;
    }

    if (telefone.replace(/\D/g, "").length < 10) {
        mostrarMensagem("Digite um telefone válido com DDD.", "erro");
        return;
    }

    const emailJaCadastrado = usuarios.some((usuario) => usuario.email === email);

    if (emailJaCadastrado) {
        mostrarMensagem("Este e-mail já foi cadastrado.", "erro");
        return;
    }

    usuarios.push({ nome, email, idade, telefone });

    atualizarTabela(pesquisa.value);
    mostrarMensagem("Usuário cadastrado com sucesso!", "sucesso");

    formulario.reset();
});

pesquisa.addEventListener("input", () => {
    atualizarTabela(pesquisa.value);
});
