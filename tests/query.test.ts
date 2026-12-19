import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_QUERY,
  filterAndSortTasks,
  hasActiveFilters,
  parseQuery,
  toQueryString,
} from "../src/lib/query.ts";
import type { Task } from "../src/types/task.ts";

test("parseQuery validates enum params and falls back safely on invalid values", () => {
  const valid = parseQuery(
    new URLSearchParams("q=release&status=in_progress&priority=high&sort=dueDate&dir=asc")
  );
  assert.deepEqual(valid, {
    q: "release",
    status: "in_progress",
    priority: "high",
    sort: "dueDate",
    dir: "asc",
  });

  const tampered = parseQuery(
    new URLSearchParams("status=hacked&priority=urgent&sort=__proto__&dir=sideways")
  );
  assert.deepEqual(tampered, DEFAULT_QUERY);
});

test("toQueryString omits default values and preserves active filters", () => {
  assert.equal(toQueryString(DEFAULT_QUERY).toString(), "");
  assert.equal(
    toQueryString({ q: "  audit ", status: "done", priority: "all", sort: "title", dir: "asc" }).toString(),
    "q=audit&status=done&sort=title&dir=asc"
  );
});

test("hasActiveFilters detects defaults vs active filters", () => {
  assert.equal(hasActiveFilters(DEFAULT_QUERY), false);
  assert.equal(hasActiveFilters({ ...DEFAULT_QUERY, status: "todo" }), true);
  assert.equal(hasActiveFilters({ ...DEFAULT_QUERY, q: "auth0" }), true);
});

test("filterAndSortTasks filters by text, status, priority and sorts predictably", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Beta task",
      description: "Auth0 setup",
      status: "todo",
      priority: "high",
      createdAt: "2026-12-01T10:00:00.000Z",
      updatedAt: "2026-12-01T10:00:00.000Z",
      dueDate: "2026-12-25T10:00:00.000Z",
    },
    {
      id: "2",
      title: "Alpha task",
      description: "Zod validation",
      status: "done",
      priority: "low",
      createdAt: "2026-12-02T10:00:00.000Z",
      updatedAt: "2026-12-02T10:00:00.000Z",
    },
  ];

  const byText = filterAndSortTasks(tasks, { ...DEFAULT_QUERY, q: "zod" });
  assert.equal(byText.length, 1);
  assert.equal(byText[0].id, "2");

  const byTitleAsc = filterAndSortTasks(tasks, { ...DEFAULT_QUERY, sort: "title", dir: "asc" });
  assert.deepEqual(
    byTitleAsc.map((t) => t.id),
    ["2", "1"]
  );

  // Tasks with a due date appear before unscheduled tasks when sorting by dueDate
  const byDueAsc = filterAndSortTasks(tasks, { ...DEFAULT_QUERY, sort: "dueDate", dir: "asc" });
  assert.deepEqual(
    byDueAsc.map((t) => t.id),
    ["1", "2"]
  );
});
