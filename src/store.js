// In-memory data store (no database needed for this project).
let users = [];
let tasks = [];
let nextUserId = 1;
let nextTaskId = 1;

function reset() {
  users = [];
  tasks = [];
  nextUserId = 1;
  nextTaskId = 1;
}

function seed() {
  reset();
  addUser({ name: "Shawal", email: "shawal@example.com" });
  addUser({ name: "Tayyaba", email: "tayyaba@example.com" });
  addTask({ title: "Set up GitHub repo", assigneeId: 1 });
  addTask({ title: "Write Dockerfile", assigneeId: 2 });
}

// ---- Users module ----
function listUsers() { return users; }
function addUser({ name, email }) {
  const user = { id: nextUserId++, name, email };
  users.push(user);
  return user;
}
function getUser(id) { return users.find((u) => u.id === id); }

// ---- Tasks module ----
function listTasks() { return tasks; }
function getTask(id) { return tasks.find((t) => t.id === id); }
function addTask({ title, assigneeId = null }) {
  const task = { id: nextTaskId++, title, assigneeId, done: false };
  tasks.push(task);
  return task;
}
function deleteTask(id) {
  const i = tasks.findIndex((t) => t.id === id);
  if (i === -1) return false;
  tasks.splice(i, 1);
  return true;
}

// ---- Dashboard module ----
function stats() {
  const done = tasks.filter((t) => t.done).length;
  return { users: users.length, tasks: tasks.length, done, pending: tasks.length - done };
}

module.exports = { reset, seed, listUsers, addUser, getUser, listTasks, getTask, addTask, deleteTask, stats };
