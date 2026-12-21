#!/usr/bin/env node
/**
 * Validate the diagnosis decision tree in src/data/diagnosis.json.
 *
 * Fails the build (via the prebuild script) if any option points to a missing
 * node, any node is unreachable from the start node, or a result node is
 * missing the fields required to render and date its page.
 */
import fs from "node:fs";
import path from "node:path";

const filePath = path.resolve(process.cwd(), "src/data/diagnosis.json");
const nodes = JSON.parse(fs.readFileSync(filePath, "utf8"));
const errors = [];

if (!nodes || typeof nodes !== "object" || Array.isArray(nodes)) {
  console.error("diagnosis.json must be an object keyed by node id");
  process.exit(1);
}

if (!nodes.start) errors.push('Missing "start" node');

for (const [id, node] of Object.entries(nodes)) {
  if (node.id !== id) errors.push(`Node key "${id}" does not match node.id "${node.id}"`);

  if (!node.isResult) {
    if (!node.question) errors.push(`Question node "${id}" is missing a question`);
    if (!Array.isArray(node.options) || node.options.length === 0) {
      errors.push(`Question node "${id}" has no options`);
    } else {
      for (const [index, option] of node.options.entries()) {
        if (!option.label) errors.push(`Option ${index} on "${id}" is missing a label`);
        if (!option.next) {
          errors.push(`Option ${index} on "${id}" is missing a next target`);
        } else if (!nodes[option.next]) {
          errors.push(`Option ${index} on "${id}" points to missing node "${option.next}"`);
        }
      }
    }
  } else {
    if (!node.title) errors.push(`Result node "${id}" is missing a title`);
    if (!node.cause) errors.push(`Result node "${id}" is missing a cause`);
    if (!Array.isArray(node.steps) || node.steps.length === 0) {
      errors.push(`Result node "${id}" has no steps`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(node.lastModified ?? "")) {
      errors.push(`Result node "${id}" is missing a YYYY-MM-DD lastModified date`);
    }
  }
}

// Traverse from start and confirm every node (including every result) is reachable.
const reachable = new Set();
const queue = nodes.start ? ["start"] : [];
while (queue.length > 0) {
  const id = queue.shift();
  if (reachable.has(id) || !nodes[id]) continue;
  reachable.add(id);
  for (const option of nodes[id].options ?? []) {
    if (option.next && !reachable.has(option.next)) queue.push(option.next);
  }
}

for (const id of Object.keys(nodes)) {
  if (!reachable.has(id)) errors.push(`Node "${id}" is unreachable from "start"`);
}

const resultIds = Object.keys(nodes).filter((id) => nodes[id].isResult);
if (errors.length > 0) {
  console.error("Diagnosis validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Diagnosis OK: ${Object.keys(nodes).length} nodes, ${resultIds.length} result nodes, all targets exist and all nodes are reachable from "start".`
);
