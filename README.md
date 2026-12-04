# To-Do App

A to-do app built with HTML, CSS and plain JavaScript (no framework, no library). It loads tasks from an API and lets you add, complete and delete tasks. It also shows a count like "2 of 5 completed" and handles loading, error and empty states.

API used: https://jsonplaceholder.typicode.com/todos?_limit=5

The task structure (`id`, `completed`) comes from the API. The titles and the completed status of some tasks are set by me.

## What each file does

- `js/api.js`: talks to the API only (fetch). It never touches the page.
- `js/ui.js`: builds and updates the HTML only. It never calls fetch.
- `js/main.js`: connects api.js and ui.js, and keeps the task data.

## How to run

Open the folder in VS Code and use Live Server (ES modules do not work on file://).

## Live demo

https://mubassirmahbub.github.io/To-Do-List/