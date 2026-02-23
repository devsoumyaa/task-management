let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value === "") return;

    tasks.push({ text: input.value, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    let search = document.getElementById("searchInput").value.toLowerCase();
    list.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "completed" && !task.completed) return false;
        if (filter === "pending" && task.completed) return false;
        return task.text.toLowerCase().includes(search);
    });

    filteredTasks.forEach((task, index) => {
        list.innerHTML += `
            <li class="${task.completed ? 'done' : ''}">
                <div class="task-left">
                    <input type="checkbox" ${task.completed ? "checked" : ""} 
                        onclick="toggleTask(${index})">
                    <span>${task.text}</span>
                </div>
                <div>
                    <button onclick="editTask(${index})">Edit</button>
                    <button onclick="deleteTask(${index})">Delete</button>
                </div>
            </li>
        `;
    });

    updateCounter();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function editTask(index) {
    let newTask = prompt("Edit Task", tasks[index].text);
    if (newTask) {
        tasks[index].text = newTask;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        displayTasks();
    }
}

function setFilter(type) {
    filter = type;
    displayTasks();
}

/* 📊 Task Counter */
function updateCounter() {
    let completed = tasks.filter(t => t.completed).length;
    document.getElementById("taskCounter").innerText =
        `Total: ${tasks.length} | Completed: ${completed} | Pending: ${tasks.length - completed}`;
}

/* 🌙 Dark Mode */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

displayTasks();
