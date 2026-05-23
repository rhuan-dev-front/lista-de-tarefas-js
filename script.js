const input = document.getElementById("tarefa");

const botaoAdicionar = document.getElementById("btnadicionar");

const botaoExcluir = document.getElementById("btnexcluir");

const lista = document.getElementById("lista");


// adicionar tarefa
function adicionarTarefas() {

    const texto = input.value.trim();

    if (texto === "") {
        return;
    }

    const item = document.createElement("li");

    item.textContent = texto;

    lista.appendChild(item);

    input.value = "";
}


// excluir última tarefa
function excluirTarefas() {

    const ultimoItem = lista.lastElementChild;

    if (ultimoItem) {
        lista.removeChild(ultimoItem);
    }
}


botaoAdicionar.addEventListener("click", adicionarTarefas);
botaoExcluir.addEventListener("click", excluirTarefas);
