import test from "node:test";
import assert from "node:assert/strict";
import { taskSchema } from "../src/validation/taskSchema.ts";
import { toInputDateValue } from "../src/lib/date.ts";

test("taskSchema validates required fields and converts local datetime to UTC ISO", () => {
  const parsed = taskSchema.parse({
    title: "Deploy v2",
    description: "Verify Vercel build",
    status: "in_progress",
    priority: "high",
    dueDate: "2026-12-24T14:30",
  });

  assert.equal(parsed.title, "Deploy v2");
  assert.equal(parsed.status, "in_progress");
  assert.ok(parsed.dueDate?.endsWith("Z"));
});

test("taskSchema accepts blank dueDate and rejects invalid titles or dates", () => {
  const parsed = taskSchema.parse({
    title: "No due date",
    status: "todo",
    priority: "low",
    dueDate: "",
  });
  assert.equal(parsed.dueDate, undefined);

  assert.throws(() =>
    taskSchema.parse({
      title: "",
      status: "todo",
      priority: "low",
    })
  );

  assert.throws(() =>
    taskSchema.parse({
      title: "Bad date",
      status: "todo",
      priority: "low",
      dueDate: "not-a-date",
    })
  );
});

test("toInputDateValue formats valid ISO dates and returns empty string for invalid input", () => {
  const formatted = toInputDateValue("2026-12-24T18:30:00.000Z");
  assert.match(formatted, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
  assert.equal(toInputDateValue(undefined), "");
  assert.equal(toInputDateValue("invalid"), "");
});
