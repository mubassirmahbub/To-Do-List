import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  renderTodos,
  onFormSubmit,
  showFormError,
  clearForm
} from "./ui.js";

let todos = [];

function render() {
  renderTodos(todos, handleToggle, handleDelete);
}

async function start() {
  showLoading();

  try {
    todos = await fetchTodos();
    render();
  } catch (error) {
    showError("Sorry, we could not load your tasks. Please try again.");
  }
}

function handleAdd(title) {
  const trimmed = title.trim();

  if (trimmed === "") {
    showFormError("Please enter a task title.");
    return;
  }

  todos.push({
    id: Date.now(),
    title: trimmed,
    completed: false
  });

  render();
  clearForm();
}

function handleToggle(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  render();
}

function handleDelete(id) {
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });
  render();
}

onFormSubmit(handleAdd);
start();