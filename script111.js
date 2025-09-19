// ===== Calculator =====
function calculate() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let op = document.getElementById("operator").value;
  let result;

  if (isNaN(num1) || isNaN(num2)) {
    result = "Please enter valid numbers!";
  } else {
    switch(op) {
      case "+": result = num1 + num2; break;
      case "-": result = num1 - num2; break;
      case "*": result = num1 * num2; break;
      case "/": result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0"; break;
      default: result = "Invalid operator";
    }
  }
  document.getElementById("calc-result").innerText = result;
}

// ===== Task Tracker =====
let tasks = [];
function addTask() {
  let task = document.getElementById("task-input").value;
  if(task.trim() !== "") {
    tasks.push(task);
    displayTasks();
    document.getElementById("task-input").value = "";
  }
}
function removeTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}
function clearTasks() {
  tasks = [];
  displayTasks();
}
function displayTasks() {
  let list = document.getElementById("task-list");
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    list.innerHTML += `<li>${t} <button onclick="removeTask(${i})">X</button></li>`;
  });
  document.getElementById("task-count").innerText = tasks.length;
}

// ===== Random User API =====
async function generateUser() {
  try {
    document.getElementById("user-card").innerHTML = "Loading...";
    let res = await fetch("https://randomuser.me/api/");
    let data = await res.json();
    let user = data.results[0];
    document.getElementById("user-card").innerHTML = `
      <img src="${user.picture.large}" alt="User">
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>Email: ${user.email}</p>
      <button onclick="generateUser()">Generate New User</button>
    `;
  } catch (error) {
    document.getElementById("user-card").innerText = "Error loading user!";
  }
}

// ===== FAQ Accordion =====
function toggleFAQ(index) {
  let items = document.querySelectorAll(".faq-item");
  items.forEach((item, i) => {
    if(i === index) {
      item.classList.toggle("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// ===== Feedback Form Validation =====
function validateForm(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let error = "";

  if(name.trim() === "") error += "Name is required.\n";
  if(!email.includes("@")) error += "Valid email is required.\n";
  if(message.trim() === "") error += "Message cannot be empty.\n";

  if(error) {
    alert(error);
  } else {
    document.getElementById("form-msg").innerText = "✅ Thank you for your feedback!";
    document.getElementById("feedback-form").reset();
  }
}
