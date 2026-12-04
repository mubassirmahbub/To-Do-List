# To-Do App

A to-do app built with HTML, CSS and plain JavaScript. It loads tasks from an API and lets you add, complete and delete tasks.

API used: https://jsonplaceholder.typicode.com/todos?_limit=10

- `js/api.js`: talks to the API only (fetch). It never touches the page.
- `js/ui.js`: builds and updates the HTML only. It never calls fetch.
- `js/main.js`: connects api.js and ui.js, and keeps the task data.
API used: https://jsonplaceholder.typicode.com/todos?_limit=5 (task structure comes from the API, titles and the completed status of some tasks are set by me).