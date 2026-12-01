"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "site/app.js"), "utf8");
const dataBoundary = source.indexOf("const list = document.querySelector");
const filterStart = source.indexOf("function getVisibleEntries()");
const filterEnd = source.indexOf("function renderDetail(", filterStart);
assert.ok(dataBoundary > 0 && filterStart > dataBoundary && filterEnd > filterStart);
const api = new Function(source.slice(0, dataBoundary) + `
const search = { value: "" };
let selectedCategory = "all";
let selectedSide = "all";
let selectedStatus = "all";
` + source.slice(filterStart, filterEnd) + `
return {
  entries: apiEntries,
  categories,
  entrySide,
  entryStatus,
  entryStatusLabel,
  errorText,
  select(query = "", category = "all", side = "all", status = "all") {
    search.value = query;
    selectedCategory = category;
    selectedSide = side;
    selectedStatus = status;
    return getVisibleEntries();
  }
};`)();
const byId = new Map(api.entries.map(entry => [entry.id, entry]));
assert.equal(byId.size, api.entries.length, "all reference IDs must be unique");
const sides = new Set(["server", "client", "both", "由模块清单限制", "按方法限制", "继承底层 API"]);
const statuses = new Set(["implemented", "ready", "partial", "planned"]);
for (const entry of api.entries) {
  assert.ok(api.categories[entry.category], entry.id + " must use an existing category");
  assert.ok(!entry.side || sides.has(entry.side), entry.id + " has an unknown execution side");
  assert.ok(!entry.status || statuses.has(entry.status), entry.id + " has an unknown status");
  assert.equal(typeof entry.signature, "string", entry.id + " requires a signature");
  assert.equal(typeof entry.errors, "string", entry.id + " requires error documentation");
  if (/server only|server-only|side server/.test(entry.async || ""))
    assert.equal(api.entrySide(entry), "server", entry.id + " server side must match its async label");
  if (/client only|client-only|side client/.test(entry.async || ""))
    assert.equal(api.entrySide(entry), "client", entry.id + " client side must match its async label");
}

const cancellationEntries = api.entries.filter(entry => entry.id.startsWith("events.")
  || entry.id.startsWith("mcpe.Events.") || ["mcpe.Events", "Game.command.register", "mcpe.Commands",
    "mcpe.Commands.register", "Game.system.sleep", "mcpe.System", "mcpe.System.sleep"].includes(entry.id));
for (const entry of cancellationEntries)
  assert.equal(api.errorText(entry), entry.errors, entry.id + " must retain its specific cancellation semantics");
const ordinary = byId.get("Game.world.setTime");
assert.ok(api.errorText(ordinary).includes("不会读取 options.signal"), "ordinary queued host requests must retain their documented behavior");
assert.equal(api.errorText(byId.get("NativeModule.call")), byId.get("NativeModule.call").errors,
  "Native business arguments must not receive generic RequestOptions documentation");
assert.equal(api.entrySide(byId.get("mcpe.Registry")), "mixed", "Registry overview includes both-side biome reads");
assert.equal(api.entrySide(byId.get("mcpe.Registry.getBiomeDefinition")), "both");
assert.equal(api.entrySide(byId.get("mcpe.Registry.registerBlock")), "server");
assert.ok(!byId.has("Game.command.unregister"), "internal host routes must not appear as public raw methods");
assert.ok(byId.has("RegistrationHandle.unregister"), "the actual public unregister handle must have a page");
assert.equal(byId.get("Game.player.getPosition").returns, "Promise<PlayerPositionSnapshot>");
assert.equal(byId.get("mcpe.Commands").returns, "Promise<CommandResult> / RegistrationHandle");
assert.equal(api.entryStatus(byId.get("Game.registry.registerCustom")), "partial", "descriptor-only custom kinds must retain partial status");
assert.equal(api.entryStatus({ status: "planned" }), "planned");
assert.equal(api.entryStatus({ status: "partial" }), "partial");
assert.equal(api.entryStatusLabel({ status: "implemented" }), "已接入契约");

const ids = entries => new Set(entries.map(entry => entry.id));
assert.equal(api.select().length, api.entries.length, "empty filters must include all entries");
assert.ok(ids(api.select("sToRaGe.CoMpArEaNdSeT")).has("Storage.compareAndSet"), "search must ignore case");
assert.ok(ids(api.select("STORAGE_COMMIT_FAILED")).has("Storage.set"), "error codes must be searchable");
assert.ok(ids(api.select("客户端表面")).has("Render.submit"), "Chinese side labels must be searchable");
assert.ok(ids(api.select("仅服务端")).has("Game.ui.broadcast"), "server side labels must be searchable");
assert.ok(ids(api.select("partial")).has("Game.registry.registerCustom"), "status keys must be searchable");
assert.ok(api.select("", "storage").every(entry => entry.category === "storage"));
assert.ok(api.select("", "all", "client").every(entry => api.entrySide(entry) === "client"));
assert.ok(api.select("", "all", "all", "partial").every(entry => api.entryStatus(entry) === "partial"));
assert.ok(ids(api.select("signal", "oop", "both", "ready")).has("mcpe.System.sleep"),
  "query, category, side and status filters must compose");
assert.equal(api.select("__no_matching_api__").length, 0, "unmatched queries must have an empty state");
const html = fs.readFileSync(path.join(root, "site/index.html"), "utf8");
assert.ok(html.includes("0.2 DRAFT") && html.includes("接口草案"), "implemented entries must keep the Draft product contract");
assert.ok(!html.includes("游戏内 UI 和 Render 适配器仍待接入"), "implemented UI/render adapters must not be described as pending");
console.log(api.entries.length + " entries pass search, side, status and cancellation-display checks.");
