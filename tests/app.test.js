const request = require("supertest");
const app = require("../src/app");
const store = require("../src/store");

beforeEach(() => store.seed());

describe("System", () => {
  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
  test("GET /api/version returns version", async () => {
    const res = await request(app).get("/api/version");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("version");
  });
});

describe("Tasks module", () => {
  test("lists seeded tasks", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.body.length).toBe(2);
  });
  test("creates a task", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "New task", assigneeId: 1 });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("New task");
  });
  test("rejects task without title", async () => {
    const res = await request(app).post("/api/tasks").send({});
    expect(res.status).toBe(400);
  });
  test("rejects unknown assignee", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "x", assigneeId: 99 });
    expect(res.status).toBe(400);
  });
  test("toggles a task", async () => {
    const res = await request(app).patch("/api/tasks/1/toggle");
    expect(res.body.done).toBe(true);
  });
  test("deletes a task", async () => {
    const res = await request(app).delete("/api/tasks/1");
    expect(res.status).toBe(204);
  });
  test("404 on missing task", async () => {
    const res = await request(app).patch("/api/tasks/999/toggle");
    expect(res.status).toBe(404);
  });
});

describe("Users module", () => {
  test("lists seeded users", async () => {
    const res = await request(app).get("/api/users");
    expect(res.body.length).toBe(2);
  });
  test("creates a user", async () => {
    const res = await request(app).post("/api/users").send({ name: "Omar", email: "o@example.com" });
    expect(res.status).toBe(201);
  });
  test("rejects user without email", async () => {
    const res = await request(app).post("/api/users").send({ name: "NoEmail" });
    expect(res.status).toBe(400);
  });
});

describe("Dashboard module", () => {
  test("returns correct stats", async () => {
    await request(app).patch("/api/tasks/1/toggle");
    const res = await request(app).get("/api/stats");
    expect(res.body).toEqual({ users: 2, tasks: 2, done: 1, pending: 1 });
  });
});

describe("Release 1.1", () => {
  test("GET /api/info returns release info", async () => {
    const res = await request(app).get("/api/info");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("taskmanager");
    expect(res.body.release).toBe("1.1");
  });
});
