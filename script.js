const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const clearAllBtn = document.getElementById("clearAllBtn");
const errorMsg = document.getElementById("error");

let tasks = [];

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <button onclick="removeTask(${index})">
        <span class="material-icons">delete</span>
      </button>
    `;
    taskList.appendChild(li);
  });
  taskCounter.textContent = `Total Tasks: ${tasks.length}`;
}

// Add task
addTaskBtn.addEventListener("click", () => {
  let taskText = taskInput.value.trim();
  if (taskText === "") {
    errorMsg.textContent = "⚠️ Please enter a task!";
    return;
  }
  errorMsg.textContent = "";
  tasks.push(taskText);
  taskInput.value = "";
  renderTasks();
});

// Remove single task
function removeTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Clear all tasks
clearAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

// Validation for empty input
taskInput.addEventListener("input", () => {
  addTaskBtn.disabled = taskInput.value.trim() === "";
});

// Initialize
addTaskBtn.disabled = true;
renderTasks();
