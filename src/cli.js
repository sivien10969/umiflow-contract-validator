#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { validateBatch } from "./index.js";

const [contractPath, recordsPath] = process.argv.slice(2);

if (!contractPath || !recordsPath) {
  console.error("Usage: umiflow-validate <contract.json> <records.json>");
  process.exit(2);
}

const contract = JSON.parse(await readFile(contractPath, "utf8"));
const records = JSON.parse(await readFile(recordsPath, "utf8"));
const result = validateBatch(contract, records);

console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);
