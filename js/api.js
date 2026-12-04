const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const MY_TITLES = [
  "Solving Math",
  "Codeforces Problem Practice",
  "Web Development Practice",
  "Having a Haircut",
  "Playing Cricket at the Morning"
];

export async function fetchTodos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load tasks");
  }

  const data = await response.json();

  return data.map(function (todo, index) {
    return {
      ...todo,
      title: MY_TITLES[index],
      completed: index === 1 || index === 4
    };
  });
}