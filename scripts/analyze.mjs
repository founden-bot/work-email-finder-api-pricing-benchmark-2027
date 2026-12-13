#!/usr/bin/env node
import fs from "node:fs";
const raw = JSON.parse(fs.readFileSync(new URL("../data/benchmark.json", import.meta.url), "utf8"));
console.log(raw.title + " (" + raw.version + ")");
console.log("Records:", raw.records.length);
console.log("Live Employee Finder:", raw.urls.employee_finder);
console.log("Live Pricing:", raw.urls.pricing);
console.table(raw.records.slice(0, 8));
