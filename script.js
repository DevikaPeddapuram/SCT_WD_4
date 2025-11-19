const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-text");
    taskInfo.innerHTML = `
      <strong>${task.text}</strong>
      <div class="task-date">${task.date ? task.date : ""}</div>
    `;

    const actions = document.createElement("div");
    actions.classList.add("task-actions");
    actions.innerHTML = `
      <button onclick="toggleComplete(${index})">✔</button>
      <button onclick="editTask(${index})">✏️</button>
      <button onclick="deleteTask(${index})">🗑️</button>
    `;

    li.appendChild(taskInfo);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const newTask = { text, date, completed: false };
  tasks.push(newTask);
  taskInput.value = "";
  taskDate.value = "";
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

function searchTasks() {
  const keyword = searchInput.value.toLowerCase();
  document.querySelectorAll("li").forEach(li => {
    const text = li.textContent.toLowerCase();
    li.style.display = text.includes(keyword) ? "" : "none";
  });
}

addTaskBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", searchTasks);

renderTasks();
