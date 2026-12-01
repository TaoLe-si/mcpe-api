"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "site/app.js"), "utf8");
const boundary = source.indexOf("const list = document.querySelector");
if (boundary < 0) throw new Error("Cannot locate the static reference data.");
const entries = vm.runInNewContext(source.slice(0, boundary) + "\napiEntries;", Object.create(null));
const ids = new Set();
const failures = [];
const prelude = [
  'import { events, Game, Java, Android, Native, Render, Storage, Runtime, mcpe } from "@mcpe/api";',
  'declare function require(id: "@mcpe/api"): typeof import("@mcpe/api") & import("@mcpe/api").McpeApi;',
  "declare function require(id: string): unknown;",
  "export async function example() {",
].join("\n") + "\n";
const examples = new Map();
const owners = new Map();
for (const [index, entry] of entries.entries()) {
  if (ids.has(entry.id)) failures.push("Duplicate API ID " + entry.id);
  ids.add(entry.id);
  if (typeof entry.example !== "string" || !entry.example.trim()) {
    failures.push("Missing example for " + entry.id);
    continue;
  }
  const file = path.join(root, "site", "__example_" + index + ".ts");
  examples.set(file, prelude + entry.example + "\n}\n");
  owners.set(file, entry.id);
}

const options = {
  target: ts.ScriptTarget.ES2020,
  module: ts.ModuleKind.CommonJS,
  strict: true,
  skipLibCheck: false,
  noEmit: true,
  lib: ["lib.es2020.d.ts", "lib.dom.d.ts"],
  types: [],
};
const host = ts.createCompilerHost(options);
const readFile = host.readFile.bind(host);
const fileExists = host.fileExists.bind(host);
host.readFile = file => examples.get(path.normalize(file)) ?? readFile(file);
host.fileExists = file => examples.has(path.normalize(file)) || fileExists(file);
host.getSourceFile = (file, languageVersion, onError) => {
  const text = host.readFile(file);
  if (text === undefined) {
    if (onError) onError("Cannot read " + file);
    return undefined;
  }
  return ts.createSourceFile(file, text, languageVersion, true);
};
const program = ts.createProgram([
  path.join(root, "site/mcpe-api.d.ts"),
  path.join(root, "site/mcpe-mod-schema.d.ts"),
  ...examples.keys(),
], options, host);
let documentedParameters = 0;
for (const relative of ["site/mcpe-api.d.ts", "site/mcpe-mod-schema.d.ts"]) {
  const declaration = program.getSourceFile(path.join(root, relative));
  if (!declaration) throw new Error("Cannot read declaration " + relative);
  function checkParameters(node) {
    if (ts.isMethodSignature(node) || ts.isConstructSignatureDeclaration(node)
        || ts.isConstructorTypeNode(node)) {
      const owner = ts.isConstructorTypeNode(node) ? node.parent : node;
      const tags = (owner.jsDoc || []).flatMap(doc => Array.from(doc.tags || []))
        .filter(tag => tag.tagName.text === "param");
      for (const parameter of node.parameters) {
        const name = parameter.name.getText(declaration);
        const tag = tags.find(candidate => candidate.name?.getText(declaration) === name);
        const comment = typeof tag?.comment === "string" ? tag.comment
          : (tag?.comment || []).map(part => part.text).join("");
        if (!/[\u3400-\u9fff]/.test(comment)) {
          const line = declaration.getLineAndCharacterOfPosition(parameter.getStart(declaration)).line + 1;
          failures.push(relative + " line " + line + " missing Chinese @param " + name);
        } else {
          documentedParameters++;
        }
      }
    }
    ts.forEachChild(node, checkParameters);
  }
  checkParameters(declaration);
}
for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
  const file = diagnostic.file;
  const owner = file ? owners.get(path.normalize(file.fileName)) : undefined;
  const location = file && diagnostic.start !== undefined
    ? file.getLineAndCharacterOfPosition(diagnostic.start) : undefined;
  const line = location ? location.line + 1 - (owner ? prelude.split("\n").length - 1 : 0) : undefined;
  const label = owner || (file ? path.relative(root, file.fileName) : "TypeScript");
  failures.push(label + (line === undefined ? "" : " line " + line)
    + " TS" + diagnostic.code + " " + ts.flattenDiagnosticMessageText(diagnostic.messageText, " "));
}
if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  console.log(entries.length + " unique API entries have examples that pass strict TypeScript checking.");
  console.log(documentedParameters + " method and constructor parameters have Chinese @param documentation.");
}
