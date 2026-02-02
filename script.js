const tarefaInput = document.getElementById("tarefa-input");
const tarefaLista = document.getElementById("tarefa-lista");

function addTask() {
    if (tarefaInput.value === '') {
        alert("Por favor, insira uma tarefa.");
    } else {
        let li = document.createElement("li");
        li.innerHTML = tarefaInput.value;
        tarefaLista.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        
    }
    tarefaInput.value = '';
    saveTasks();
}
tarefaLista.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveTasks();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveTasks();
    }
}, false);

function saveTasks() {
    localStorage.setItem("tasks", tarefaLista.innerHTML);
}
function loadTasks() {
    tarefaLista.innerHTML = localStorage.getItem("tasks");
}
loadTasks();