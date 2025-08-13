document.getElementById('adicionarBtn').addEventListener('click', adicionarTarefa);

function adicionarTarefa() {
    const input = document.getElementById('tarefaInput');
    const texto = input.value.trim();

    if (texto === '') {
    alert('Digite uma tarefa!');
    return;
    }

    const li = document.createElement('li');
    li.textContent = texto;

    const botaoConcluir = document.createElement('button');
    botaoConcluir.textContent = 'Concluída';
    botaoConcluir.classList.add('concluir-btn');
    botaoConcluir.onclick = () => li.remove();

    li.appendChild(botaoConcluir);
    document.getElementById('listaTarefas').appendChild(li);

    input.value = '';
}
