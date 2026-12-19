import test from "node:test";
import assert from "node:assert/strict";
import { TaskServiceError, taskService } from "../src/services/taskService.ts";

function installMockLocalStorage() {
  const store = new Map<string, string>();
  const mock = {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => store.clear(),
  };
  Object.defineProperty(globalThis, "localStorage", {
    value: mock,
    configurable: true,
    writable: true,
  });
  return mock;
}

test("taskService performs full CRUD lifecycle and persists in localStorage", () => {
  installMockLocalStorage();

  assert.deepEqual(taskService.list(), []);

  const created = taskService.create({
    title: "Write unit tests",
    description: "Cover query and storage",
    status: "todo",
    priority: "high",
  });

  assert.ok(created.id);
  assert.equal(taskService.list().length, 1);
  assert.equal(taskService.get(created.id)?.title, "Write unit tests");

  const updated = taskService.update(created.id, { status: "done" });
  assert.equal(updated.status, "done");
  assert.equal(taskService.get(created.id)?.status, "done");

  taskService.remove(created.id);
  assert.equal(taskService.list().length, 0);
});

test("taskService throws TaskServiceError on missing IDs or corrupted JSON", () => {
  const storage = installMockLocalStorage();

  assert.throws(() => taskService.update("missing", { status: "done" }), TaskServiceError);
  assert.throws(() => taskService.remove("missing"), TaskServiceError);

  storage.setItem("tm_tasks_v1", "{bad-json");
  assert.throws(() => taskService.list(), TaskServiceError);
});

test("taskService.seed populates sample tasks only when storage is empty", () => {
  installMockLocalStorage();

  taskService.seed("demo-user");
  const initialCount = taskService.list("demo-user").length;
  assert.equal(initialCount, 3);

  // Calling seed again should not duplicate tasks
  taskService.seed("demo-user");
  assert.equal(taskService.list("demo-user").length, initialCount);
});

test("taskService isolates storage cleanly per authenticated ownerId", () => {
  installMockLocalStorage();

  taskService.create({ title: "Alice task", status: "todo", priority: "high" }, "auth0|alice");
  taskService.create({ title: "Bob task", status: "done", priority: "low" }, "auth0|bob");

  assert.deepEqual(
    taskService.list("auth0|alice").map((t) => t.title),
    ["Alice task"]
  );
  assert.deepEqual(
    taskService.list("auth0|bob").map((t) => t.title),
    ["Bob task"]
  );
  assert.deepEqual(taskService.list(), []);
});
