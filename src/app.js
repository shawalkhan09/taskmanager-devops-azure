const express = require("express");
const path = require("path");
const store = require("./store");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const VERSION = process.env.APP_VERSION || "1.0.0";
const ENV = process.env.APP_ENV || "development";

// ---- System ----
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.get("/api/version", (req, res) => res.json({ version: VERSION, environment: ENV }));
app.get("/api/info", (req, res) => res.json({ name: "taskmanager", version: VERSION, environment: ENV, release: "1.1" }));

// ---- Dashboard module ----
app.get("/api/stats", (req, res) => res.json(store.stats()));

// ---- Users module ----
app.get("/api/users", (req, res) => res.json(store.listUsers()));
app.post("/api/users", (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: "name and email are required" });
  res.status(201).json(store.addUser({ name, email }));
});

// ---- Tasks module ----
app.get("/api/tasks", (req, res) => res.json(store.listTasks()));
app.post("/api/tasks", (req, res) => {
  const { title, assigneeId } = req.body || {};
  if (!title) return res.status(400).json({ error: "title is required" });
  if (assigneeId != null && !store.getUser(assigneeId)) {
    return res.status(400).json({ error: "assignee not found" });
  }
  res.status(201).json(store.addTask({ title, assigneeId }));
});
app.patch("/api/tasks/:id/toggle", (req, res) => {
  const task = store.getTask(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "task not found" });
  task.done = !task.done;
  res.json(task);
});
app.delete("/api/tasks/:id", (req, res) => {
  if (!store.deleteTask(Number(req.params.id))) return res.status(404).json({ error: "task not found" });
  res.status(204).end();
});

module.exports = app;
