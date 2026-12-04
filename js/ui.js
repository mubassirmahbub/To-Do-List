const statusEl = document.getElementById("status");
const listEl = document.getElementById("todo-list");
const formEl = document.getElementById("todo-form");
const inputEl = document.getElementById("todo-input");
const formErrorEl = document.getElementById("form-error");
const countEl = document.getElementById("count");

export function showLoading() {
  statusEl.textContent = "Loading tasks...";
  listEl.innerHTML = "";
  countEl.textContent = "";
}

export function showError(message) {
  statusEl.textContent = message;
  listEl.innerHTML = "";
  countEl.textContent = "";
}

export function renderTodos(todos, onToggle, onDelete) {
  listEl.innerHTML = "";

  const completedCount = todos.filter(function (todo) {
    return todo.completed;
  }).length;
  countEl.textContent = completedCount + " of " + todos.length + " completed";

  if (todos.length === 0) {
    statusEl.textContent = "No tasks yet. Add one!";
    return;
  }

  statusEl.textContent = "";

  todos.forEach(function (todo) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", function () {
      onToggle(todo.id);
    });

    const span = document.createElement("span");
    span.textContent = todo.title;
    if (todo.completed) {
      span.classList.add("done");
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function () {
      onDelete(todo.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    listEl.appendChild(li);
  });
}

export function onFormSubmit(handler) {
  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    handler(inputEl.value);
  });
}

export function showFormError(message) {
  formErrorEl.textContent = message;
}

export function clearForm() {
  inputEl.value = "";
  formErrorEl.textContent = "";
}