const API_URL = "https://bakcend-fecaf-render.onrender.com/contatos";

const form = document.getElementById("form-contato");
const listaContatos = document.getElementById("lista-contatos");

const id = document.getElementById("id");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const celular = document.getElementById("celular");
const endereco = document.getElementById("endereco");
const cidade = document.getElementById("cidade");
const foto = document.getElementById("foto");

document.addEventListener("DOMContentLoaded", listarContatos);

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const contato = {
        nome: nome.value,
        email: email.value,
        celular: celular.value,
        endereco: endereco.value,
        cidade: cidade.value,
        foto: foto.value
    };

    if (id.value === "") {
        await cadastrarContato(contato);
    } else {
        await atualizarContato(id.value, contato);
    }

    form.reset();
    id.value = "";
    listarContatos();
});

async function cadastrarContato(contato) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contato)
        });

        if (response.ok) {
            alert("Contato cadastrado com sucesso!");
        } else {
            alert("Erro ao cadastrar contato.");
        }

    } catch (error) {
        console.log(error);
        alert("Erro na API.");
    }
}

async function listarContatos() {
    try {
        const response = await fetch(API_URL);
        const contatos = await response.json();

        listaContatos.innerHTML = "";

        contatos.forEach(function(contato) {
            listaContatos.innerHTML += `
                <div class="card-contato">

                    <img 
                        src="${contato.foto || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'}"
                        alt="Foto do contato"
                        class="foto-contato"
                    >

                    <div class="info-contato">
                        <h3>${contato.nome}</h3>
                        <p><strong>Email:</strong> ${contato.email}</p>
                        <p><strong>Celular:</strong> ${contato.celular}</p>
                        <p><strong>Endereço:</strong> ${contato.endereco}</p>
                        <p><strong>Cidade:</strong> ${contato.cidade}</p>
                    </div>

                    <div class="acoes-contato">
                        <button class="btn-editar" onclick="editarContato('${contato.id}')">
                            Atualizar
                        </button>

                        <button class="btn-deletar" onclick="deletarContato('${contato.id}')">
                            Deletar
                        </button>
                    </div>

                </div>
            `;
        });

    } catch (error) {
        console.log(error);
        alert("Erro ao listar contatos.");
    }
}

async function deletarContato(idContato) {
    try {
        const response = await fetch(`${API_URL}/${idContato}`, {
            method: "DELETE"
        });

        if (response.ok) {
            alert("Contato deletado com sucesso!");
            listarContatos();
        } else {
            alert("Erro ao deletar contato.");
        }

    } catch (error) {
        console.log(error);
        alert("Erro na API.");
    }
}

async function editarContato(idContato) {
    try {
        const response = await fetch(`${API_URL}/${idContato}`);
        const contato = await response.json();

        id.value = contato.id;
        nome.value = contato.nome;
        email.value = contato.email;
        celular.value = contato.celular;
        endereco.value = contato.endereco;
        cidade.value = contato.cidade;
        foto.value = contato.foto;

    } catch (error) {
        console.log(error);
        alert("Erro ao buscar contato.");
    }
}

async function atualizarContato(idContato, contato) {
    try {
        const response = await fetch(`${API_URL}/${idContato}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contato)
        });

        if (response.ok) {
            alert("Contato atualizado com sucesso!");
        } else {
            alert("Erro ao atualizar contato.");
        }

    } catch (error) {
        console.log(error);
        alert("Erro na API.");
    }
}