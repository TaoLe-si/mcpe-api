"use strict";
const categories = {
  events: "事件",
  game: "游戏世界",
  java: "Java",
  android: "Android",
  native: "Native",
  commands: "指令",
  registry: "注册",
  ui: "界面",
  math: "计算",
  render: "渲染",
  storage: "存储",
  oop: "面向对象",
  runtime: "运行时",
  network: "模组通信",
};
const serverOnlyApis = new Set([
  "Render.publishScene",
  "Render.removePublishedScene",
  "mcpe.Render.publishScene",
  "mcpe.Render.removePublishedScene",
  "Game.entity.getFallingBlock",
  "Game.entity.setFallingBlock",
  "mcpe.Entity.getFallingBlock",
  "mcpe.Entity.setFallingBlock",
  "Game.entity.getCarryingBlock",
  "Game.entity.setCarryingBlock",
  "mcpe.Entity.getCarryingBlock",
  "mcpe.Entity.setCarryingBlock",
  "Game.entity.getOffers",
  "Game.entity.setOffers",
  "mcpe.Entity.getOffers",
  "mcpe.Entity.setOffers",
  "Game.entity.setRotation",
  "mcpe.Entity.setRotation",
  "Game.world.setBlockData",
  "mcpe.World.setBlockData",
  "Game.world.setFluid",
  "mcpe.World.setFluid",
  "Game.entity.extinguish",
  "mcpe.Entity.extinguish",
  "Game.entity.primeExplosion",
  "mcpe.Entity.primeExplosion",
  "Game.entity.setExplosionFuseTicks",
  "mcpe.Entity.setExplosionFuseTicks",
  "Game.entity.setCreeperPowered",
  "mcpe.Entity.setCreeperPowered",
  "Game.entity.bindLeashToFence",
  "mcpe.Entity.bindLeashToFence",
  "Game.entity.changeDimension",
  "mcpe.Entity.changeDimension",
  "Game.entity.startRiding",
  "Game.entity.stopRiding",
  "mcpe.Entity.startRiding",
  "mcpe.Entity.stopRiding",
  "Game.entity.getControls",
  "Game.entity.setLookTarget",
  "Game.entity.setMoveTarget",
  "Game.entity.requestJump",
  "mcpe.Entity.getControls",
  "mcpe.Entity.setLookTarget",
  "mcpe.Entity.setMoveTarget",
  "mcpe.Entity.requestJump",
  "Game.entity.getNavigation",
  "Game.entity.navigateTo",
  "Game.entity.stopNavigation",
  "Game.entity.configureNavigation",
  "Game.entity.addAttributeModifier",
  "Game.entity.removeAttributeModifier",
  "Game.entity.getEffects",
  "Game.entity.addEffect",
  "Game.entity.removeEffect",
  "Game.entity.hurt",
  "mcpe.Entity.hurt",
  "mcpe.Entity.getEffects",
  "mcpe.Entity.addEffect",
  "mcpe.Entity.removeEffect",
  "mcpe.Entity.addAttributeModifier",
  "mcpe.Entity.removeAttributeModifier",
  "mcpe.Entity.getNavigation",
  "mcpe.Entity.navigateTo",
  "mcpe.Entity.stopNavigation",
  "mcpe.Entity.configureNavigation",
  "mcpe.World.scheduleBlockTick",
  "mcpe.World.cancelBlockTicks",
  "mcpe.World.getCircuitState",
  "mcpe.World.setCircuitStrength",
  "Game.world.getCircuitState",
  "Game.world.setCircuitStrength",
  "Game.world.scheduleBlockTick",
  "Game.world.cancelBlockTicks",
  "Game.world.getDefaultGameType",
  "Game.world.setDefaultGameType",
  "Game.world.getForceGameType",
  "Game.world.setForceGameType",
  "Game.world.setAdventureSettings",
  "Game.world.getName",
  "Game.world.setName",
  "Game.world.setDifficulty",
  "Game.world.setSpawnPosition",
  "Game.world.setDayCycleActive",
  "Game.world.setSpawnEntities",
  "Game.world.setNaturalMobSpawning",
  "Game.world.getNaturalMobSpawning",
  "Game.world.getHostileMobSpawning",
  "Game.world.setHostileMobSpawning",
  "Game.world.spawnExperienceOrb",
  "Game.world.spawnItem",
  "Game.entity.setItemPickupDelay",
  "Game.entity.getItemState",
  "Game.entity.setItemStack",
  "mcpe.Entity.setItemStack",
  "Game.entity.getRestriction",
  "Game.entity.setRestriction",
  "mcpe.Entity.getRestriction",
  "mcpe.Entity.setRestriction",
  "Game.entity.setItemAgeTicks",
  "Game.entity.setItemLifetimeTicks",
  "mcpe.Entity.getItemState",
  "mcpe.Entity.setItemAgeTicks",
  "mcpe.Entity.setItemLifetimeTicks",
  "Game.player.stopUsingItem",
  "Game.player.wake",
  "Game.player.sleepAt",
  "Game.player.addNutrition",
  "Game.player.addExhaustion",
  "Game.player.closeContainer",
  "Game.player.setPermissions",
  "Game.player.setExperience",
  "Game.player.setXpTakeDelay",
  "Game.player.openContainerAt",
  "Game.world.createDimension",
  "Game.world.changeDimension",
  "Game.world.placeStructure",
  "Game.command.execute",
  "Game.command.register",
  "Game.registry.registerBlock",
  "Game.registry.registerItem",
  "Game.registry.registerEntity",
  "Game.registry.registerFluid",
  "Game.registry.registerEnchantment",
  "Game.registry.registerEffect",
  "Game.registry.registerRecipe",
  "Game.registry.registerParticle",
  "Game.registry.registerSound",
  "Game.registry.registerLootTable",
  "Game.registry.registerCustom",
  "Game.registry.get",
  "Game.registry.getEffectDefinition",
  "Game.registry.getEnchantmentDefinition",
  "Game.registry.getEnchantmentCosts",
  "Game.registry.find",
  "Game.registry.list",
  "Game.registry.materializeCustom",
  "Game.ui.broadcast",
  "Game.ui.showTip",
  "Game.ui.showPopup",
  "Game.ui.showSystemMessage",
  "Game.blockEntity.transaction",
  "mcpe.Command",
  "mcpe.Registry",
]);
const clientOnlyApis = new Set([
  "Game.player.getGameModeString",
  "Game.player.getJumpRidingScale",
  "Game.player.getLoadingState",
  "Game.player.getPreloadingProgress",
  "Game.player.getViewBlockRadius",
  "Game.player.isAutoJumpEnabled",

  "Game.ui.toast",
  "Game.ui.playSound",
  "Game.ui.showDialog",
  "Game.ui.openScreen",
  "Game.ui.updateScreen",
  "Game.ui.closeScreen",
  "mcpe.ui.openScreen",
  "mcpe.ui.updateScreen",
  "mcpe.ui.closeScreen",
  "Android.getActivity",
  "Android.ui.call",
  "Android.permissions.request",
  "Render.submit",
  "Render.setLayer",
  "Render.removeLayer",
  "Render.submitWorld",
  "Render.updateScene",
  "Render.removeScene",
]);
const signalAwareApis = new Set([
  "Game.system.sleep",
  "Game.command.register",
  "mcpe.System",
  "mcpe.System.sleep",
  "mcpe.Commands",
  "mcpe.Commands.register",
  "mcpe.Events",
]);
const sideLabels = {
  server: "仅服务端",
  client: "客户端表面",
  both: "两端",
  manifest: "按清单限制",
  mixed: "按方法限制",
  inherited: "继承底层 API",
};
function executionSideFor(apiId) {
  if (serverOnlyApis.has(apiId)) return "server";
  if (clientOnlyApis.has(apiId)) return "client";
  if (apiId.startsWith("Game.")) return "both";
  if (
    apiId.startsWith("events.") ||
    apiId.startsWith("Storage.") ||
    apiId.startsWith("Runtime.") ||
    apiId.startsWith("Game.math.") ||
    apiId.startsWith("Game.system.")
  ) {
    return "both";
  }
  if (apiId.startsWith("Native.") || apiId.startsWith("Java.")) {
    return "由模块清单限制";
  }
  if (apiId.startsWith("mcpe.")) return "继承底层 API";
  return "both";
}
function entrySide(entry) {
  const side = entry.side || executionSideFor(entry.id);
  if (side === "server" || side === "client" || side === "both") return side;
  if (side === "由模块清单限制") return "manifest";
  if (side === "按方法限制") return "mixed";
  if (side === "继承底层 API") return "inherited";
  return "both";
}
function entryStatus(entry) {
  if (entry.status === "partial") return "partial";
  if (entry.status === "planned") return "planned";
  return entry.async && entry.async.includes("planned") ? "planned" : "ready";
}
function entryStatusLabel(entry) {
  const status = entryStatus(entry);
  if (status === "partial") return "部分接入";
  if (status === "planned") return "planned";
  return "已接入契约";
}
function errorText(entry) {
  if (
    entry.id.startsWith("events.") ||
    entry.id.startsWith("mcpe.Events.") ||
    signalAwareApis.has(entry.id)
  )
    return entry.errors;
  if (!entry.signature || !entry.signature.includes("options?"))
    return entry.errors;
  return (
    entry.errors +
    " 普通宿主请求当前不会读取 options.signal 或 options.timeoutMs 来中断已提交操作。世界关闭、模组卸载会以生命周期错误结束在途请求。"
  );
}
const apiEntries = [
  {
    "id": "Game.entity.getFallingBlock",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.getFallingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityFallingBlockSnapshot>",
    "description": "读取 FallingBlock 的原生方块资料与生命周期值副本，包含 block、fallingBlockAvailable、下落时间、移除状态和冲击状态。已创建内建或自定义维度均可使用。未知 Tile/Data/Time 继续保留，返回 fallingBlockAvailable=false 和 block=null。",
    "returns": "Promise<EntityFallingBlockSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.read",
    "errors": "需要 world.read。其他实体和显式 Player 返回 ENTITY_NOT_FALLING_BLOCK，维度不存在、实体已消失、权限与 side 按对应错误拒绝。读取不会推进下落。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [falling] = await Game.entity.query(connection.worldId, { type: \"minecraft:falling_block\", limit: 1 });\nif (falling) {\n  const state = await Game.entity.getFallingBlock(connection.worldId, falling.id, falling.dimensionId);\n  console.log(state.fallingBlockAvailable, state.block, state.fallTimeTicks, state.removalState);\n}"
  },
  {
    "id": "Game.entity.setFallingBlock",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.setFallingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, block: EntityFallingBlockDescriptor, options?: RequestOptions): Promise<EntityFallingBlockMutationResult>",
    "description": "替换尚在下落的 FallingBlock 原生方块资料，完整预检后通过 20 游戏 tick 可取消门禁。输入只接受非 AIR 命名空间 ID 与 0..255 aux，写入保留当前下落时间、位置和运动，并按原生 HeavyBlock 更新冲击派生值。",
    "returns": "Promise<EntityFallingBlockMutationResult>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write。FALLING_BLOCK_DATA_UNRESOLVED 拒绝覆盖未知原值，FALLING_BLOCK_REMOVAL_PENDING 拒绝已经落地等待移除的实体。null 或额外字段返回 INVALID_FALLING_BLOCK，AIR 返回 FALLING_BLOCK_AIR_UNSUPPORTED，aux 越界返回 BLOCK_DATA_OUT_OF_RANGE。恢复时原实例、原区块、旧方块、资料代次、定义或冲击状态变化返回 ENTITY_FALLING_BLOCK_STATE_CHANGED。after 按实际 current/changed/writeInvoked 报告原生异常结果。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [falling] = await Game.entity.query(connection.worldId, { type: \"minecraft:falling_block\", limit: 1 });\nif (falling && falling.fallingBlockAvailable !== false) {\n  const state = await Game.entity.getFallingBlock(connection.worldId, falling.id, falling.dimensionId);\n  if (state.removalState === 0) {\n    const result = await Game.entity.setFallingBlock(connection.worldId, falling.id, falling.dimensionId,\n      { id: \"minecraft:sand\", aux: 1 });\n    console.log(result.changed, result.current.block, result.current.fallTimeTicks);\n  }\n}"
  },
  {
    "id": "mcpe.Entity.getFallingBlock",
    "category": "oop",
    "side": "server",
    "signature": "entity.getFallingBlock(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityFallingBlockSnapshot>",
    "description": "使用绑定的世界和实体 ID 读取 FallingBlock 资料。游戏线程重新解析目标与显式维度，返回原生方块、可用性和生命周期状态。",
    "returns": "Promise<EntityFallingBlockSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.read",
    "errors": "需要 world.read。显式 Player 继承调用返回 ENTITY_NOT_FALLING_BLOCK，隐式空 ID 句柄返回 ENTITY_ID_REQUIRED。未知资料允许读取 false/null，其他错误沿 Game.entity.getFallingBlock。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [falling] = await world.queryEntities({ type: \"minecraft:falling_block\", limit: 1 });\nif (falling) {\n  const state = await world.entity(falling.id).getFallingBlock(falling.dimensionId);\n  console.log(state.block, state.brokenOnImpact, state.hurtEntities);\n}"
  },
  {
    "id": "mcpe.Entity.setFallingBlock",
    "category": "oop",
    "side": "server",
    "signature": "entity.setFallingBlock(dimensionId: DimensionId, block: EntityFallingBlockDescriptor, options?: RequestOptions): Promise<EntityFallingBlockMutationResult>",
    "description": "通过 before/after 门禁写入 FallingBlock 的方块资料，包装层先复制 ID/aux。自然同区块下落可以继续，写入保持当前 timer、位置和速度，已落地等待清理时拒绝修改。",
    "returns": "Promise<EntityFallingBlockMutationResult>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write。未知原值拒覆盖，AIR/null/额外字段拒绝。显式 Player 返回 ENTITY_NOT_FALLING_BLOCK，隐式空 ID 返回 ENTITY_ID_REQUIRED。定义和原实例/区块/资料/移除/冲击状态的恢复检查沿 Game.entity.setFallingBlock。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [falling] = await world.queryEntities({ type: \"minecraft:falling_block\", limit: 1 });\nif (falling && falling.fallingBlockAvailable !== false) {\n  const entity = world.entity(falling.id);\n  const state = await entity.getFallingBlock(falling.dimensionId);\n  if (state.removalState === 0) {\n    const result = await entity.setFallingBlock(falling.dimensionId, { id: \"minecraft:gravel\", aux: 0 });\n    console.log(result.previous.block, result.current.block, result.writeInvoked);\n  }\n}"
  },
  {
    "id": "entity.fallingBlock.set.before",
    "category": "events",
    "side": "server",
    "signature": "events.before(\"entity.fallingBlock.set.before\", handler): unsubscribe",
    "description": "FallingBlock 方块资料写入前的可取消事件，提供源模组、世界/实体/维度、previous 实际快照和请求 block。任一监听器取消即拒绝，最多等待 20 游戏 tick。",
    "returns": "取消订阅函数",
    "thread": "游戏线程挂起写入 -> Node 监听器 -> 后续游戏 tick",
    "async": "异步 · 可取消",
    "errors": "event.cancel() 拒绝动作。未知资料和已落地实体可在 before 开始前拒绝。自然时间推进允许，资料或落地/冲击状态改变时旧请求拒绝。",
    "example": "const unsubscribe = events.before(\"entity.fallingBlock.set.before\", event => {\n  if (event.data.block.id === \"minecraft:anvil\" && event.data.previous.fallTimeTicks > 80) event.cancel();\n});\nconsole.log(typeof unsubscribe);"
  },
  {
    "id": "entity.fallingBlock.set.after",
    "category": "events",
    "side": "server",
    "signature": "events.after(\"entity.fallingBlock.set.after\", handler): unsubscribe",
    "description": "FallingBlock 写入完成或拒绝后的真实结算，accepted/reason、changed、writeInvoked 和 current 报告实际结果。原生部分写入或标脏异常时仍提供可读取的当前资料。",
    "returns": "取消订阅函数",
    "thread": "游戏线程 -> Node 监听器",
    "async": "异步 · 只读观察",
    "errors": "after 无取消入口。世界或宿主关闭时 current 可以为 null，资料写入尚未执行则 changed=false、writeInvoked=false。已经发生的原生变化继续保留。",
    "example": "const unsubscribe = events.after(\"entity.fallingBlock.set.after\", event => {\n  const result = event.data;\n  console.log(result.entityId, result.accepted, result.reason, result.changed, result.writeInvoked);\n  if (result.current) console.log(result.current.block, result.current.removalState);\n});\nconsole.log(typeof unsubscribe);"
  },
  {
    "id": "Game.entity.getCarryingBlock",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.getCarryingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityCarryingBlockSnapshot>",
    "description": "读取 EnderMan 原生携带槽，返回命名空间方块 ID、aux 和 carryingBlockAvailable。空槽的 block 为 null，未知原资料的 carryingBlockAvailable=false 且 block=null，原始存档值继续保留。支持以 EnderMan 为基础的自定义实体。",
    "returns": "Promise<EntityCarryingBlockSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.read",
    "errors": "需要 world.read。非 EnderMan 返回 ENTITY_NOT_ENDERMAN，Player 继承调用也遵循此错误。世界、已创建维度、实体、权限及 side 使用对应错误。未知携带资料允许读取可用性，不会暴露无法解析的方块为可用内容。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [enderman] = await Game.entity.query(connection.worldId, { type: \"minecraft:enderman\", limit: 1 });\nif (enderman) {\n  const state = await Game.entity.getCarryingBlock(connection.worldId, enderman.id, enderman.dimensionId);\n  console.log(state.carryingBlockAvailable, state.block?.id, state.block?.aux);\n}"
  },
  {
    "id": "Game.entity.setCarryingBlock",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.setCarryingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, block: EntityCarryingBlockDescriptor | null, options?: RequestOptions): Promise<EntityCarryingBlockMutationResult>",
    "description": "设置或清空 EnderMan 的原生携带槽，block 仅支持命名空间 ID 和 0..255 aux，null 清空。minecraft:air 仅允许 aux=0 并按清空处理。完整预检后进入 20 游戏 tick 可取消门禁，恢复时复核原实例、原可写区块、携带变更代次、相关定义、权限和世界世代。",
    "returns": "Promise<EntityCarryingBlockMutationResult>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write。未知原资料返回 CARRYING_BLOCK_DATA_UNRESOLVED 并拒绝覆盖。非法字段、states 或方块实体值返回 INVALID_CARRYING_BLOCK，aux 越界返回 BLOCK_DATA_OUT_OF_RANGE，目标资源未注册返回 BLOCK_NOT_FOUND。等待期间状态改变返回 ENTITY_CARRYING_BLOCK_STATE_CHANGED。原生异常通过 after 提供实际 current/changed/writeInvoked。调用只修改携带槽，原生 AI 后续仍可放置，死亡仍可掉落。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [enderman] = await Game.entity.query(connection.worldId, { type: \"minecraft:enderman\", limit: 1 });\nif (enderman && enderman.carryingBlockAvailable !== false) {\n  const result = await Game.entity.setCarryingBlock(connection.worldId, enderman.id,\n    enderman.dimensionId, { id: \"minecraft:dirt\", aux: 0 });\n  console.log(result.changed, result.writeInvoked, result.current.block);\n}"
  },
  {
    "id": "mcpe.Entity.getCarryingBlock",
    "category": "oop",
    "side": "server",
    "signature": "entity.getCarryingBlock(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityCarryingBlockSnapshot>",
    "description": "使用冻结的世界和实体标识读取 EnderMan 携带槽。游戏线程重新解析实体与显式维度，返回方块和可用性值副本。原生携带槽保存 ID/aux，方块实体内容与命名 states 无对应存储。",
    "returns": "Promise<EntityCarryingBlockSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.read",
    "errors": "需要 world.read。实体必须为 EnderMan 或以其为基础的自定义实体，其他实体与使用显式 ID 的 Player 返回 ENTITY_NOT_ENDERMAN。隐式空 ID 句柄返回 ENTITY_ID_REQUIRED。未知原资料可读取 false/null。其他错误沿 Game.entity.getCarryingBlock。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [enderman] = await world.queryEntities({ type: \"minecraft:enderman\", limit: 1 });\nif (enderman) {\n  const state = await world.entity(enderman.id).getCarryingBlock(enderman.dimensionId);\n  console.log(state.entityId, state.carryingBlockAvailable, state.block);\n}"
  },
  {
    "id": "mcpe.Entity.setCarryingBlock",
    "category": "oop",
    "side": "server",
    "signature": "entity.setCarryingBlock(dimensionId: DimensionId, block: EntityCarryingBlockDescriptor | null, options?: RequestOptions): Promise<EntityCarryingBlockMutationResult>",
    "description": "通过可取消门禁修改 EnderMan 携带槽。包装层先复制 ID/aux，再进入宿主值队列。null 清空，不会从玩家库存支付或向地面放置方块。原生后续取放与掉落继续执行。",
    "returns": "Promise<EntityCarryingBlockMutationResult>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write。使用显式 ID 的 Player 返回 ENTITY_NOT_ENDERMAN，隐式空 ID 返回 ENTITY_ID_REQUIRED。CARRYING_BLOCK_DATA_UNRESOLVED 拒绝覆盖未知原资料，其他参数、维度、定义、权限和门禁错误沿 Game.entity.setCarryingBlock。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [enderman] = await world.queryEntities({ type: \"minecraft:enderman\", limit: 1 });\nif (enderman && enderman.carryingBlockAvailable !== false) {\n  const result = await world.entity(enderman.id).setCarryingBlock(enderman.dimensionId, null);\n  console.log(result.previous.block, result.current.block, result.changed);\n}"
  },
  {
    "id": "entity.carryingBlock.set.before",
    "category": "events",
    "side": "server",
    "signature": "events.before(\"entity.carryingBlock.set.before\", handler): unsubscribe",
    "description": "EnderMan 携带槽写入前的可取消事件，包含 sourceModId、世界/实体/维度、previous 快照和请求 block。任一监听器取消即拒绝，最多等待 20 游戏 tick。原生实例与定义身份仅在宿主内部保存并重验。",
    "returns": "取消订阅函数",
    "thread": "游戏线程挂起动作 -> Node 监听器 -> 后续游戏 tick",
    "async": "异步 · 可取消",
    "errors": "event.cancel() 拒绝动作，超时或代次失效也会拒绝。自然 AI 取放改变携带槽会使旧请求失效。事件不提供覆盖未知原资料的入口。",
    "example": "const unsubscribe = events.before(\"entity.carryingBlock.set.before\", event => {\n  if (event.data.block?.id === \"minecraft:tnt\") event.cancel();\n});\nconsole.log(typeof unsubscribe);"
  },
  {
    "id": "entity.carryingBlock.set.after",
    "category": "events",
    "side": "server",
    "signature": "events.after(\"entity.carryingBlock.set.after\", handler): unsubscribe",
    "description": "携带槽写入完成或拒绝后的真实结算。accepted/reason 报告结果，changed 与 writeInvoked 报告实际变化及原生调用，current 为当前快照或 null。原生写入后异常也保留已发生的实际状态。",
    "returns": "取消订阅函数",
    "thread": "游戏线程 -> Node 监听器",
    "async": "异步 · 只读观察",
    "errors": "after 无取消入口。世界或宿主退出取消时 current=null，changed=false、writeInvoked=false。原生异常不承诺撤销已经发生的携带槽变化。",
    "example": "const unsubscribe = events.after(\"entity.carryingBlock.set.after\", event => {\n  const result = event.data;\n  console.log(result.entityId, result.accepted, result.reason, result.changed, result.writeInvoked);\n  if (result.current) console.log(result.current.carryingBlockAvailable, result.current.block);\n});\nconsole.log(typeof unsubscribe);"
  },
  {
    id: "Game.entity.getOffers",
    category: "game",
    side: "server",
    signature: "Game.entity.getOffers(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityOffersSnapshot>",
    description: "读取 Villager 的完整交易资料值副本，保留记录顺序，包含 buyA、可选 buyB、sell、uses、maxUses 和 rewardExp。物品包含命名空间 ID、数量、aux 和 typed userData。支持以 Villager 为原生基础的自定义实体。",
    returns: "Promise<EntityOffersSnapshot>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.read",
    errors: "需要 world.read。非 Villager 返回 ENTITY_NOT_VILLAGER，原始交易资料尚未解析返回 MERCHANT_OFFERS_UNRESOLVED，原 Tag 继续保存，可从 Entity.get 的 offersAvailable 发现。物品 userData 无法完整编码返回 ITEM_SNAPSHOT_UNAVAILABLE。世界、维度、实体、权限和 side 按对应错误返回。读取反映原生资料，交易菜单、支付和网络会话待接入。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [villager] = await Game.entity.query(connection.worldId, { type: \"minecraft:villager\", limit: 1 });\nif (villager && villager.offersAvailable !== false) {\n  const snapshot = await Game.entity.getOffers(connection.worldId, villager.id, villager.dimensionId);\n  for (const offer of snapshot.offers) {\n    console.log(offer.buyA.id, offer.buyA.count, offer.sell.id, offer.uses, offer.maxUses);\n  }\n}",
  },
  {
    id: "Game.entity.setOffers",
    category: "game",
    side: "server",
    signature: "Game.entity.setOffers(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, offers: readonly EntityTradeOfferDescriptor[], options?: RequestOptions): Promise<EntityOffersMutationResult>",
    description: "完整预检后一次替换 Villager 的交易资料，空数组清空。buyA/sell 必填，buyB 可省略或 null，uses/maxUses 默认 0/7，rewardExp 默认 true。所有输入值进入宿主副本。entity.offers.set.before 可取消，20 游戏 tick 超时拒绝，恢复时复核原实例、原可写区块、原交易代次与完整资料、相关物品定义和权限。成功回执提供实际 previous/current、changed 与 writeInvoked。",
    returns: "Promise<EntityOffersMutationResult>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.write",
    errors: "需要 world.write。未知原交易资料返回 MERCHANT_OFFERS_UNRESOLVED 并保留原 Tag。资料或使用次数无效返回 INVALID_TRADE_OFFERS、INVALID_TRADE_OFFER、TRADE_USAGE_OUT_OF_RANGE，物品和 typed NBT 沿 ITEM_*/NBT_* 校验。等待期间状态变化返回 ENTITY_OFFERS_STATE_CHANGED，取消/超时/失效返回 EVENT_GATE_*。原生异常返回 ENTITY_OFFERS_NATIVE_EXCEPTION，after 保留已发生的实际整表替换结果。只更新资料和使用次数，交易菜单、支付和网络会话待接入。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [villager] = await Game.entity.query(connection.worldId, { type: \"minecraft:villager\", limit: 1 });\nif (villager && villager.offersAvailable !== false) {\n  const result = await Game.entity.setOffers(connection.worldId, villager.id, villager.dimensionId, [{\n    buyA: { id: \"minecraft:emerald\", count: 4 },\n    sell: { id: \"minecraft:apple\", count: 2, userData: { type: \"compound\", value: {\n      tradeOrigin: { type: \"string\", value: \"sample:villager\" }\n    } } },\n    uses: 0, maxUses: 12, rewardExp: true\n  }]);\n  console.log(result.changed, result.writeInvoked, result.current);\n}",
  },
  {
    id: "mcpe.Entity.getOffers",
    category: "oop",
    side: "server",
    signature: "entity.getOffers(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityOffersSnapshot>",
    description: "使用冻结的世界/实体标识读取 Villager 交易资料。每次由游戏线程重新解析目标与显式维度，返回原生顺序的物品和使用计数值副本。",
    returns: "Promise<EntityOffersSnapshot>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.read",
    errors: "需要 world.read。非 Villager 返回 ENTITY_NOT_VILLAGER，未知原 Offers 返回 MERCHANT_OFFERS_UNRESOLVED；Entity.get 的 offersAvailable=false 可发现保留状态。其他校验沿 Game.entity.getOffers。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [villager] = await world.queryEntities({ type: \"minecraft:villager\", limit: 1 });\nif (villager && villager.offersAvailable !== false) {\n  const entity = world.entity(villager.id);\n  const snapshot = await entity.getOffers(villager.dimensionId);\n  console.log(snapshot.offers.map(offer => ({ output: offer.sell.id, remaining: Math.max(0, offer.maxUses - offer.uses) })));\n}",
  },
  {
    id: "mcpe.Entity.setOffers",
    category: "oop",
    side: "server",
    signature: "entity.setOffers(dimensionId: DimensionId, offers: readonly EntityTradeOfferDescriptor[], options?: RequestOptions): Promise<EntityOffersMutationResult>",
    description: "完整替换 Villager 交易资料。OOP 包装复制每个物品和 typed userData，支持将 getOffers 返回列表直接映射后重用。未知原资料拒绝覆盖，独立配方数不另设上限，每个物品仍受原生堆叠与既有 NBT 表示边界约束。",
    returns: "Promise<EntityOffersMutationResult>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.write",
    errors: "需要 world.write。实体、维度、资料、物品定义、权限、before 取消与20游戏tick超时沿 Game.entity.setOffers。自然交易用量变化、重载或外部替换使旧门禁返回 ENTITY_OFFERS_STATE_CHANGED，原始未知资料返回 MERCHANT_OFFERS_UNRESOLVED。当前原生资料 API 可用，交易菜单、支付和网络会话待接入。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [villager] = await world.queryEntities({ type: \"minecraft:villager\", limit: 1 });\nif (villager && villager.offersAvailable !== false) {\n  const entity = world.entity(villager.id);\n  const snapshot = await entity.getOffers(villager.dimensionId);\n  const offers = snapshot.offers.map(offer => ({ ...offer, uses: 0, maxUses: 20 }));\n  const result = await entity.setOffers(villager.dimensionId, offers);\n  console.log(result.previous.length, result.current.length, result.changed);\n}",
  },
  {
    id: "entity.offers.set.before",
    category: "events",
    side: "server",
    signature: "events.before(\"entity.offers.set.before\", handler): unsubscribe",
    description: "Villager 交易资料整表替换前的可取消事件。载荷包含 sourceModId、世界/实体/维度、旧列表 previous 和完整新列表 offers，物品为值副本。所有加载模组参与，任一监听器取消即拒绝，最多等待20游戏tick。",
    returns: "取消订阅函数",
    thread: "游戏线程挂起动作 -> Node 监听器 -> 后续游戏 tick",
    async: "异步 · 可取消",
    errors: "监听器通过 event.cancel() 取消。原始 NBT 和原生实例标识保存在宿主内部重验。输入校验或目标不可用可在 before 开始前拒绝，入队后的写入结算由 after 报告。",
    example: "const unsubscribe = events.before(\"entity.offers.set.before\", event => {\n  if (event.data.offers.some(offer => offer.sell.id === \"minecraft:diamond\" && offer.buyA.count < 8)) {\n    event.cancel();\n  }\n});\nconsole.log(typeof unsubscribe);",
  },
  {
    id: "entity.offers.set.after",
    category: "events",
    side: "server",
    signature: "events.after(\"entity.offers.set.after\", handler): unsubscribe",
    description: "交易资料写入完成或拒绝后的实际结算事件。accepted/reason 报告结果，changed 与 writeInvoked 区分实际资料变化及原生调用，current 为可重新读取的当前列表或 null。原生调用后异常也报告实际当前值。",
    returns: "取消订阅函数",
    thread: "游戏线程 -> Node 监听器",
    async: "异步 · 只读观察",
    errors: "after 无取消入口。世界关闭或原生状态不可再读取时 current 为 null，生命周期拒绝写入时 changed=false、writeInvoked=false。",
    example: "const unsubscribe = events.after(\"entity.offers.set.after\", event => {\n  const result = event.data;\n  console.log(result.entityId, result.accepted, result.reason, result.changed, result.writeInvoked);\n  if (result.current) console.log(result.current.map(offer => ({ uses: offer.uses, maxUses: offer.maxUses })));\n});\nconsole.log(typeof unsubscribe);",
  },
  {
    id: "events.hostedLocalActions",
    category: "events",
    side: "server",
    signature: "entity.interact.before/after; block.break.before/after; block.use.before/after",
    description: "托管本地 GameMode 的实体交互、挖掘和点击方块在第一个原生副作用前进入门禁，与认证远程动作共用事件。source 标识 local 或 remote，本地挖掘 face 保留实际 0..5，远程为 -1。复核原玩家与目标实例、完整物品 NBT、热栏链接、原区块及权限后，调用原生 GameMode 结算。方块使用若继续进入普通或门床放置门禁，外层 use.after 等待真实放置及物品消耗，并在 place.after 后派发一次。",
    returns: "before 可取消，after 报告实际 accepted 与可选 reason。",
    thread: "游戏线程 -> Node before -> 游戏线程原生提交 -> Node after",
    async: "异步 · server only",
    errors: "20 游戏 tick 未决时拒绝。实例、完整物品、槽位、区块或权限变化拒绝旧动作。普通原生最大距离 12 格，mLongPickRange 为 1000 格，提交时重新核对当前模式上界。客户端预测沿原有执行路径。",
    example: "events.before(\"block.break.before\", event => {\n  if (event.data.source === \"local\" && event.data.block.id === \"example:protected\") {\n    event.cancel(\"protected block\");\n  }\n});\nevents.after(\"block.break.after\", event => {\n  console.log(event.data.source, event.data.face, event.data.accepted, event.data.reason);\n});\nevents.after(\"block.use.after\", event => {\n  console.log(event.data.source, event.data.accepted);\n});",
  },
  {
    id: "Game.entity.changeDimension",
    category: "game",
    signature: "Game.entity.changeDimension(worldId, entityId, fromDimensionId, toDimensionId, position, options?): Promise<EntityDimensionTransferResult>",
    description: "将非玩家实体搬到已创建的另一维度，保留 ID、对象实例、装备和效果。存在骑乘、乘客或拴绳时必须明确选择 relations。preserve 搬移完整双向关系连通图并保留相对位置，detach 原生解除主体关系、掉落对应 lead 并只搬主体，旧空拴绳结保留。Mob 清除来源区域中的寻路、AI 目标和待消费控制请求。",
    returns: "Promise<EntityDimensionTransferResult>，members 是搬移后全部成员的权威 EntitySnapshot 值副本，包含来源、目标、关系策略、tick 与 revision。",
    thread: "游戏线程 → Node before → 游戏线程整组预检与搬移 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。fromDimensionId/toDimensionId 是内建或已创建自定义维度，position 为有限世界坐标。成员、来源区块、目标区块和附着支持区块须有效且可写。绘画与拴绳结须整数格平移并满足目标原生 survives。before 可取消且20游戏tick超时拒绝。等待期间自然移动、关系、区块或注册资料变化可返回 ENTITY_TRANSFER_STATE_CHANGED，整组不搬移。Player 主体用 World.changeDimension，preserve 含 Player 或全局实体时准确拒绝。此版本 ItemFrame 属于方块实体。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst worldId = connection.worldId;\nconst cows = await Game.entity.query(worldId, { type: \"minecraft:cow\", limit: 256 });\nconst cow = cows.find(entity => entity.dimensionId === \"overworld\");\n// 用另一维度中的在线玩家位置选择已有加载区块。\nconst players = await Game.entity.query(worldId, { type: \"minecraft:player\", limit: 256 });\nconst target = players.find(entity => entity.dimensionId === \"nether\");\nif (cow && target) {\n  const result = await Game.entity.changeDimension(worldId, cow.id, cow.dimensionId, target.dimensionId, target.position, { relations: \"preserve\" });\n  console.log(result.members.map(member => [member.id, member.dimensionId]));\n}",
  },
  {
    id: "mcpe.Entity.changeDimension",
    category: "oop",
    signature: "entity.changeDimension(fromDimensionId, toDimensionId, position, options?): Promise<EntityDimensionTransferResult>",
    description: "通过冻结的 Entity 值句柄请求权威跨维度搬移。options.relations 支持 preserve 与 detach，独立实体可省略。调用时复制位置，事件返回后重新解析实体实例、完整关系、维度定义与区块代次。附着实体按原生目标生存条件预检，成功后沿目标区块存档。",
    returns: "Promise<EntityDimensionTransferResult>，保留同一实体 ID，返回真实搬移成员快照及 navigationReset。",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write，复用 Game.entity.changeDimension 的整组预检与20游戏tick门禁。自然位置或关系变化也可能导致 ENTITY_TRANSFER_STATE_CHANGED。Player 句柄返回 PLAYER_TARGET_REQUIRES_PLAYER_API，目标维度区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst cows = await world.queryEntities({ type: \"minecraft:cow\", limit: 256 });\nconst cow = cows.find(entity => entity.dimensionId === \"overworld\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst target = players.find(entity => entity.dimensionId === \"nether\");\nevents.before(\"entity.dimension.change.before\", event => {\n  if (event.data.members.some(member => member.type === \"example:protected\")) event.cancel(\"protected-member\");\n});\nif (cow && target) {\n  const result = await world.entity(cow.id).changeDimension(cow.dimensionId, target.dimensionId, target.position, { relations: \"detach\" });\n  console.log(result.entityId, result.toDimensionId, result.members.length);\n}",
  },
  {
    id: "Game.entity.bindLeashToFence",
    category: "game",
    side: "server",
    signature: "Game.entity.bindLeashToFence(worldId, entityId, dimensionId, position, options?): Promise<EntityLeashFenceMutationResult>",
    description: "将可拴绳非玩家Mob绑定到同维度原生围栏，支持从已有Player或knot holder迁移，创建或复用原生LeashFenceKnotEntity。before保存主体/旧holder/目标knot的完整双向拴绳和骑乘连通关系，提交前重验所有实体实例、类型、维度、区块身份与围栏方块。自然位置移动允许在同一有效区块内继续，关系变化会拒绝。原本已在同一围栏knot时成功返回changed=false。knot新建后还会再次复核旧关系，创建成功但后续失败时after通过createdKnot和knotEntityId报告真实部分结果。原生距离牵引与过远自动断绳继续运行。",
    returns: "Promise<EntityLeashFenceMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write。非可拴绳Mob返回ENTITY_NOT_LEASHABLE，目标非围栏返回LEASH_FENCE_REQUIRED，等待期间实例/关系/围栏/区块变化返回ENTITY_LEASH_FENCE_STATE_CHANGED，原生添加失败返回LEASH_KNOT_CREATE_FAILED。20游戏tick超时拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [cow] = await Game.entity.query(connection.worldId, { type: "minecraft:cow", limit: 1 });\nif (cow) {\n  const result = await Game.entity.bindLeashToFence(connection.worldId, cow.id, cow.dimensionId, { x: 10, y: 64, z: 12 });\n  console.log(result.createdKnot, result.changed, result.knotEntityId);\n}',
  },
  {
    id: "mcpe.Entity.bindLeashToFence",
    category: "oop",
    side: "server",
    signature: "entity.bindLeashToFence(dimensionId, position, options?): Promise<EntityLeashFenceMutationResult>",
    description: "让实体值句柄指向的可拴绳Mob绑定到围栏。复用过程式接口的原生knot创建/复用、完整关系门禁与真实结果，允许迁移已有holder。世界写入权限直接控制原生关系，后续距离牵引与断绳规则继续运行。",
    returns: "Promise<EntityLeashFenceMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write，错误与过程式接口一致，position必须为整数坐标。创建后拒绝的部分结果由after事件报告。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [cow] = await world.queryEntities({ type: "minecraft:cow", limit: 1 });\nif (cow) {\n  const result = await world.entity(cow.id).bindLeashToFence(cow.dimensionId, { x: 10, y: 64, z: 12 });\n  console.log(result.current.isLeashed, result.current.leashHolderEntityId);\n}',
  },
  {
    id: "events.entityLeashFenceBind",
    category: "events",
    side: "server",
    signature: 'events.before("entity.leash.fence.bind.before", listener) / events.after("entity.leash.fence.bind.after", listener)',
    description: "检查模组API将Mob绑定到围栏。before提供目标方块坐标、已有knot ID、主体previous和完整relations图，允许取消。after报告accepted、changed、createdKnot、实际knotEntityId及成功的current。创建knot后再遇到复核失败时accepted=false且createdKnot=true，已生成实体继续存在。",
    returns: "before可取消该次关系提交，after只观察实际结果。",
    thread: "Node回调，游戏线程异步复核后提交",
    async: "before可取消，after观察",
    errors: "门禁超时、关系或区块变化会拒绝提交。",
    example: 'events.before("entity.leash.fence.bind.before", event => {\n  if (event.data.position.x === 0 && event.data.position.z === 0) event.cancel("protected fence");\n});\nevents.after("entity.leash.fence.bind.after", event => {\n  console.log(event.data.accepted, event.data.createdKnot, event.data.knotEntityId);\n});',
  },
  {
    id: "Game.entity.setCreeperPowered",
    category: "game",
    side: "server",
    signature: "Game.entity.setCreeperPowered(worldId, entityId, dimensionId, powered, options?): Promise<EntityCreeperPoweredMutationResult>",
    description: "调用原生Creeper充能setter设置或清除充能标志，支持以Creeper为基础的自定义实体。before保存完整原生点燃/膨胀/充能状态，恢复后核对实例、组件、变更代次、配置、维度与区块。合法自然膨胀继续推进，等待期间另一次点燃、充能变更或载入会拒绝。成功立即同步实体metadata，current报告实际powered和按原生2倍系数计算的power，原值相同返回changed=false。",
    returns: "Promise<EntityCreeperPoweredMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write。其他类型返回ENTITY_CREEPER_REQUIRED，等待期间变更返回ENTITY_EXPLOSION_STATE_CHANGED。before可取消，20游戏tick超时拒绝，实体已爆炸或移除会按不可用拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [creeper] = await Game.entity.query(connection.worldId, { type: "minecraft:creeper", limit: 1 });\nif (creeper) {\n  const result = await Game.entity.setCreeperPowered(connection.worldId, creeper.id, creeper.dimensionId, true);\n  console.log(result.changed, result.current.powered, result.current.power);\n}',
  },
  {
    id: "mcpe.Entity.setCreeperPowered",
    category: "oop",
    side: "server",
    signature: "entity.setCreeperPowered(dimensionId, powered, options?): Promise<EntityCreeperPoweredMutationResult>",
    description: "通过实体值句柄设置或清除Creeper充能。复用过程式接口的可取消门禁、自然膨胀判定、原生状态代次和metadata同步。成功返回实际充能与爆炸状态，重复设置同值返回changed=false。",
    returns: "Promise<EntityCreeperPoweredMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write，错误与过程式接口一致。非布尔powered在OOP层同步抛出TypeError。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [creeper] = await world.queryEntities({ type: "minecraft:creeper", limit: 1 });\nif (creeper) {\n  const result = await world.entity(creeper.id).setCreeperPowered(creeper.dimensionId, false);\n  console.log(result.changed, result.current.powered);\n}',
  },
  {
    id: "events.entityCreeperPowered",
    category: "events",
    side: "server",
    signature: 'events.before("entity.creeper.powered.set.before", listener) / events.after("entity.creeper.powered.set.after", listener)',
    description: "检查模组API发起的Creeper充能写入。before含powered请求与previous实际原生状态，允许取消。after观察accepted、changed和成功后的current，后续原生爆炸继续按实际充能状态计算。",
    returns: "before可取消该次充能变更，after只观察实际结果。",
    thread: "Node回调，游戏线程异步复核后提交",
    async: "before可取消，after观察",
    errors: "20游戏tick未决或原生状态变化时拒绝提交。",
    example: 'events.before("entity.creeper.powered.set.before", event => {\n  if (event.data.powered && event.data.previous.primed) event.cancel("already ignited");\n});\nevents.after("entity.creeper.powered.set.after", event => {\n  if (event.data.accepted) console.log(event.data.changed, event.data.current?.power);\n});',
  },
  {
    id: "Game.entity.setExplosionFuseTicks",
    category: "game",
    side: "server",
    signature: "Game.entity.setExplosionFuseTicks(worldId, entityId, dimensionId, ticks|null, options?): Promise<EntityExplosionFuseMutationResult>",
    description: "设置已存在TNT或TNT矿车的原生剩余引信，支持对应原生基础类型的自定义实体。ticks为0..2147483647整数，从before获准后的实际提交时开始计算；null解除点燃并停止倒计时，0在下一原生tick起爆。保留原生初始引信时长，解除后primeExplosion会按该时长重新点燃。矿车新点燃保留原生声音与免火设置，解除恢复点燃前免火状态。等待期间真实原生倒计时允许继续，实例、组件、配置或点燃代次变化会拒绝。结果current报告实际状态。Fuse/FuseLength以int存档，兼容旧byte Fuse。",
    returns: "Promise<EntityExplosionFuseMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write。Creeper返回ENTITY_EXPLOSION_FUSE_UNSUPPORTED，其他实体返回ENTITY_EXPLOSION_UNSUPPORTED，状态变化返回ENTITY_EXPLOSION_STATE_CHANGED。新协商客户端通过bit16/packet73同步剩余与解除，旧客户端保留原生表现，自定义引信视觉可能与服务端不同。before可取消，20游戏tick超时拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await Game.entity.query(connection.worldId, { limit: 128 });\nconst tnt = entities.find(entity => entity.explosion?.kind === "tnt");\nif (tnt) {\n  const result = await Game.entity.setExplosionFuseTicks(connection.worldId, tnt.id, tnt.dimensionId, 200);\n  console.log(result.changed, result.current.remainingFuseTicks);\n}',
  },
  {
    id: "mcpe.Entity.setExplosionFuseTicks",
    category: "oop",
    side: "server",
    signature: "entity.setExplosionFuseTicks(dimensionId, ticks|null, options?): Promise<EntityExplosionFuseMutationResult>",
    description: "通过实体值句柄修改TNT或TNT矿车的实际剩余引信。复用过程式接口的可取消门禁、原生计时/变更代次复核、整数存档和协商客户端同步。null解除点燃，0下一原生tick起爆，Creeper膨胀使用其独立原生流程。",
    returns: "Promise<EntityExplosionFuseMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write，错误与过程式接口相同。ticks必须为null或0..2147483647整数，OOP输入不符时同步抛出RangeError。旧端自定义引信视觉可能与权威结算不同。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await world.queryEntities({ limit: 128 });\nconst minecart = entities.find(entity => entity.explosion?.kind === "tntMinecart");\nif (minecart) {\n  const result = await world.entity(minecart.id).setExplosionFuseTicks(minecart.dimensionId, null);\n  console.log(result.changed, result.current.primed, result.current.fireImmune);\n}',
  },
  {
    id: "events.entityExplosionFuse",
    category: "events",
    side: "server",
    signature: 'events.before("entity.explosion.fuse.set.before", listener) / events.after("entity.explosion.fuse.set.after", listener)',
    description: "检查模组API修改TNT或TNT矿车剩余引信。before含fuseTicks请求值和previous完整原生引信状态，null表示解除点燃。after只观察accepted、changed和成功后的current；后续伤害、方块破坏和连锁爆炸由原生世界tick实际执行。",
    returns: "before可取消该次引信修改，after报告实际提交结果。",
    thread: "Node回调，游戏线程异步复核后提交",
    async: "before可取消，after观察",
    errors: "门禁超时或状态变更分别按EVENT_GATE_*、ENTITY_EXPLOSION_STATE_CHANGED拒绝。",
    example: 'events.before("entity.explosion.fuse.set.before", event => {\n  if (event.data.fuseTicks === 0) event.cancel("instant fuse disabled");\n});\nevents.after("entity.explosion.fuse.set.after", event => {\n  if (event.data.accepted) console.log(event.data.changed, event.data.current?.remainingFuseTicks);\n});',
  },
  {
    id: "Game.entity.primeExplosion",
    category: "game",
    side: "server",
    signature: "Game.entity.primeExplosion(worldId, entityId, dimensionId, options?): Promise<EntityExplosionPrimeMutationResult>",
    description: "点燃已存在且活动的 PrimedTnt、MinecartTNT 或 Creeper，支持这些基础原生类型的自定义实体。TNT 调用组件 triggerFuse，TNT矿车调用 primeFuse 保留免火设置、声音和点燃事件，Creeper 调用 _ignite 后继续原生30 tick膨胀流程。before允许取消，恢复时重验实体/组件实例、变更代次、维度、区块和爆炸配置。等待期间原生引信倒计时与Creeper AI膨胀可继续，点燃或充能配置变化会拒绝。已点燃时返回changed=false并保留剩余时长。Creeper primed 表示强制点燃，AI自主膨胀另由swellTicks/swellDirection报告。",
    returns: "Promise<EntityExplosionPrimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。其他实体返回ENTITY_EXPLOSION_UNSUPPORTED，引信或配置损坏返回ENTITY_EXPLOSION_STATE_INVALID，等待期间变更返回ENTITY_EXPLOSION_STATE_CHANGED。before可取消，20游戏tick超时拒绝，已在等待期间爆炸或移除会按实体不可用拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [creeper] = await Game.entity.query(connection.worldId, { type: "minecraft:creeper", limit: 1 });\nif (creeper) {\n  const result = await Game.entity.primeExplosion(connection.worldId, creeper.id, creeper.dimensionId);\n  console.log(result.changed, result.current.primed, result.current.remainingFuseTicks);\n}',
  },
  {
    id: "mcpe.Entity.primeExplosion",
    category: "oop",
    side: "server",
    signature: "entity.primeExplosion(dimensionId, options?): Promise<EntityExplosionPrimeMutationResult>",
    description: "让实体句柄指向的 TNT、TNT矿车或 Creeper 使用其原生点燃入口。复用 Game.entity.primeExplosion 的类型、维度、区块、自然计时和变更代次复核，成功返回实际爆炸组件或Creeper膨胀状态。重复点燃成功返回changed=false。",
    returns: "Promise<EntityExplosionPrimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要world.write。错误及20游戏tick门禁与过程式接口一致，EntitySnapshot.explosion可用于预先检查支持类型。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await world.queryEntities({ limit: 128 });\nconst minecart = entities.find(entity => entity.explosion?.kind === "tntMinecart");\nif (minecart) {\n  const result = await world.entity(minecart.id).primeExplosion(minecart.dimensionId);\n  console.log(result.changed, result.current.kind, result.current.remainingFuseTicks);\n}',
  },
  {
    id: "events.entityExplosionPrime",
    category: "events",
    side: "server",
    signature: 'events.before("entity.explosion.prime.before", listener) / events.after("entity.explosion.prime.after", listener)',
    description: "检查模组API发起的三类原生爆炸实体点燃。before提供previous的kind、primed、剩余进度、初始时长、强度及起火配置，Creeper另有膨胀与充能字段。after观察accepted、changed和成功后的current，表示该次点燃提交结果。实际后续爆炸沿原生世界结算。",
    returns: "before可取消该次API点燃，after只观察真实结果。",
    thread: "Node回调，游戏线程异步复核后提交",
    async: "before可取消，after观察",
    errors: "门禁超时或状态变化按EVENT_GATE_* / ENTITY_EXPLOSION_STATE_CHANGED拒绝。",
    example: 'events.before("entity.explosion.prime.before", event => {\n  if (event.data.previous.kind === "creeper" && event.data.previous.powered) event.cancel("charged creeper protected");\n});\nevents.after("entity.explosion.prime.after", event => {\n  if (event.data.accepted) console.log(event.data.changed, event.data.current?.remainingFuseTicks);\n});',
  },
  {
    id: "Game.entity.extinguish",
    category: "game",
    side: "server",
    signature: "Game.entity.extinguish(worldId, entityId, dimensionId, options?): Promise<EntityExtinguishMutationResult>",
    description: "调用原生熄灭入口，将活动 Entity（含玩家）的燃烧 tick 和燃烧同步标志清零。before 保存实际燃烧状态，异步等待后复核宿主/世界代数、实体实例/类型、当前维度和区块实例。普通自然倒计时和免火实体每次减少4 tick的过程可以继续，重新点燃、环境熄灭、载入或相关身份变更会拒绝。成功同步实体数据并返回真实 changed/current，已熄灭实体可成功返回 changed=false。后续环境与原生逻辑仍可再次点燃。",
    returns: "Promise<EntityExtinguishMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。ENTITY_FIRE_STATE_CHANGED 表示等待期间出现非自然倒计时变化。实体失效、区块不可写/未加载、维度不符与玩家过维度分别返回 ENTITY_NOT_AVAILABLE、CHUNK_NOT_LOADED、ENTITY_DIMENSION_MISMATCH、PLAYER_NOT_AVAILABLE。before 可取消，20游戏tick超时拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await Game.entity.query(connection.worldId, { limit: 32 });\nconst target = entities.find(entity => entity.onFire);\nif (target) {\n  const result = await Game.entity.extinguish(connection.worldId, target.id, target.dimensionId);\n  console.log(result.changed, result.current.remainingFireTicks, result.current.onFire);\n}',
  },
  {
    id: "mcpe.Entity.extinguish",
    category: "oop",
    side: "server",
    signature: "entity.extinguish(dimensionId, options?): Promise<EntityExtinguishMutationResult>",
    description: "通过实体值句柄调用原生熄灭，支持活动玩家。复用 Game.entity.extinguish 的可取消门禁、自然倒计时判定、实例/维度/区块复核和实际结果。句柄保存世界与实体标识，每次提交重新查找实例。",
    returns: "Promise<EntityExtinguishMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write，错误与过程式接口一致。entity.fire.extinguish.before 可取消，后续世界环境可重新点燃。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await world.queryEntities({ limit: 32 });\nconst target = entities.find(entity => entity.onFire);\nif (target) {\n  const result = await world.entity(target.id).extinguish(target.dimensionId);\n  console.log(result.changed, result.current.remainingFireTicks);\n}',
  },
  {
    id: "events.entityFireExtinguish",
    category: "events",
    side: "server",
    signature: 'events.before("entity.fire.extinguish.before", listener) / events.after("entity.fire.extinguish.after", listener)',
    description: "检查模组API发起的熄灭操作。before 提供 previous 的原始燃烧tick、实际着火状态与免火标志，允许取消。after 只观察 accepted、changed、实际 current 和可选 reason。自然水雨熄灭、燃烧倒计时和原版点燃继续使用原生流程。",
    returns: "取消 before 可阻止该次 API 原生熄灭提交。",
    thread: "Node回调，游戏线程异步复核后提交",
    async: "before可取消，after观察",
    errors: "门禁超时或状态复核失败返回对应 EVENT_GATE_* / ENTITY_FIRE_STATE_CHANGED。",
    example: 'events.before("entity.fire.extinguish.before", event => {\n  if (event.data.entityId === "42") event.cancel("protected fire");\n});\nevents.after("entity.fire.extinguish.after", event => {\n  if (event.data.accepted) console.log(event.data.changed, event.data.current?.remainingFireTicks);\n});',
  },
  {
    id: "Game.entity.startRiding",
    category: "game",
    side: "server",
    signature: "Game.entity.startRiding(worldId, entityId, dimensionId, mountEntityId, options?): Promise<EntityRidingMutationResult>",
    description: "让非玩家 Mob 使用原生 startRiding 挂载同维度实体，可替换旧坐骑。目标可为原生 canAddRider 接受的玩家、载具或其他实体，种类与容量沿用原生判断。主体、目标、旧坐骑和全部关联乘员的双向关系、实例与区块经过 before 保存和提交复核，自身与后代循环会拒绝。同一坐骑请求成功返回 changed=false。",
    returns: "Promise<EntityRidingMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。玩家主体返回 PLAYER_ENTITY_NOT_SUPPORTED，其他非 Mob 返回 ENTITY_NOT_MOB。关系无效、循环或等待期间变化分别返回 ENTITY_RIDING_RELATION_INVALID、ENTITY_RIDING_CYCLE、ENTITY_RIDING_RELATION_CHANGED。原生容量/种类拒绝返回 ENTITY_MOUNT_CANNOT_ADD_RIDER。before 可取消，20 游戏 tick 超时拒绝。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nconst [boat] = await Game.entity.query(connection.worldId, { type: "minecraft:boat", limit: 1 });\nif (pig && boat && pig.dimensionId === boat.dimensionId) {\n  const receipt = await Game.entity.startRiding(connection.worldId, pig.id, pig.dimensionId, boat.id);\n  console.log(receipt.changed, receipt.current.rideEntityId);\n}',
  },
  {
    id: "Game.entity.stopRiding",
    category: "game",
    side: "server",
    signature: "Game.entity.stopRiding(worldId, entityId, dimensionId, options?): Promise<EntityRidingMutationResult>",
    description: "让非玩家 Mob 通过原生下车流程解除当前骑乘，并保留它承载的乘员。未骑乘时仍经过 before 并成功返回 changed=false。恢复时重验完整连通关系图、实体实例和区块，原生下车后返回真实位置、当前坐骑和全部关系。",
    returns: "Promise<EntityRidingMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。玩家主体、不同维度、未加载区块和不一致骑乘关系会拒绝。entity.riding.stop.before 可取消，超时返回 EVENT_GATE_TIMEOUT，原生结算未解除关系时返回 ENTITY_RIDING_NOT_STOPPED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const receipt = await Game.entity.stopRiding(connection.worldId, pig.id, pig.dimensionId);\n  console.log(receipt.changed, receipt.current.rideEntityId, receipt.current.position);\n}',
  },
  {
    id: "mcpe.Entity.startRiding",
    category: "oop",
    side: "server",
    signature: "entity.startRiding(dimensionId, mountEntityId, options?): Promise<EntityRidingMutationResult>",
    description: "让实体值句柄指向的非玩家 Mob 挂载同维度目标。复用 Game.entity.startRiding 的原生种类/容量规则、循环检查、关系图快照和可取消 gate，句柄仅保存世界与实体标识。",
    returns: "Promise<EntityRidingMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。主体必须为活跃非玩家 Mob，目标与全部关联节点所在区块须已加载可写。before 可取消，等待期间关系变化时拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await world.queryEntities({ type: "minecraft:pig", limit: 1 });\nconst [boat] = await world.queryEntities({ type: "minecraft:boat", limit: 1 });\nif (pig && boat && pig.dimensionId === boat.dimensionId) {\n  const receipt = await world.entity(pig.id).startRiding(pig.dimensionId, boat.id);\n  console.log(receipt.current.rideEntityId, receipt.changed);\n}',
  },
  {
    id: "mcpe.Entity.stopRiding",
    category: "oop",
    side: "server",
    signature: "entity.stopRiding(dimensionId, options?): Promise<EntityRidingMutationResult>",
    description: "让实体值句柄指向的非玩家 Mob 解除当前骑乘。复用 Game.entity.stopRiding 的完整关系复核、可取消 gate 与原生下车位置选择，已有乘员保留。无当前坐骑时返回 changed=false。",
    returns: "Promise<EntityRidingMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.write。玩家主体、实例失效、不同维度、区块不可用和关系变化按过程式接口同一错误契约拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await world.queryEntities({ type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const receipt = await world.entity(pig.id).stopRiding(pig.dimensionId);\n  console.log(receipt.changed, receipt.current.rideEntityId);\n}',
  },
  {
    id: "events.entityRiding",
    category: "events",
    side: "server",
    signature: 'events.before("entity.riding.start.before" | "entity.riding.stop.before", listener) / events.after("entity.riding.start.after" | "entity.riding.stop.after", listener)',
    description: "检查模组 API 发起的非玩家 Mob 挂载或下车。previous 提供按实体 ID 排序的完整连通关系图，包含实体实例、原生维度、坐骑、按原序乘员、乘员 ID 与区块实例。mountEntityId 是请求目标，stop 请求为 null。after 的 changed 与 current 报告实际关系和位置，current.relations 还包含已离开的旧坐骑。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "20 游戏 tick 未决时拒绝。任一实例、关系、乘员次序或相关区块变化都会拒绝旧意图。实际提交前再次调用原生 canAddRider，原生自动骑乘与玩家网络下车沿用各自事件入口。",
    example: 'events.before("entity.riding.start.before", event => {\n  if (event.data.previous.some(state => state.passengerIds.length > 0\n      && state.entity.entityId === event.data.mountEntityId)) event.cancel("occupied mount protected");\n});\nmcpe.events.after("entity.riding.stop.after", event => {\n  console.log(event.data.changed, event.data.current?.rideEntityId, event.data.reason);\n});',
  },
  {
    id: "Game.entity.getControls",
    category: "game",
    signature: "Game.entity.getControls(worldId, entityId, dimensionId, options?): Promise<EntityControlState>",
    description: "读取非玩家 Mob 原生朝向、直接移动和跳跃控制器的值副本。look/move 的 pending 表示等待下次原生控制 tick 消费，target 保留控制器最后目标。",
    returns: "Promise<EntityControlState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read。worldId 为当前世界，entityId 为非玩家 Mob 唯一 ID，dimensionId 为其当前维度。无控制器返回 ENTITY_NAVIGATION_UNAVAILABLE。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.getControls(connection.worldId, mob.id, mob.dimensionId));',
  },
  {
    id: "Game.entity.setLookTarget",
    category: "game",
    signature: "Game.entity.setLookTarget(worldId, entityId, dimensionId, target, yawLimit, pitchLimit, options?): Promise<EntityControlMutationResult>",
    description: "向 Mob 的 LookControl 提交一次世界坐标目标。yawLimit 和 pitchLimit 是下一次控制 tick 的最大水平/俯仰转角，单位度。before 可取消，after 报告控制器收到请求的状态，后续 AI 可以覆盖。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。两个转角为非负有限 float，目标 x/z ±30000000、y 0 到小于 128。等待期间控制器目标或配置变化返回 ENTITY_CONTROL_CHANGED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.setLookTarget(connection.worldId, mob.id, mob.dimensionId, { x: 10, y: 65, z: 10 }, 30, 20));',
  },
  {
    id: "Game.entity.setMoveTarget",
    category: "game",
    signature: "Game.entity.setMoveTarget(worldId, entityId, dimensionId, target, speedModifier, options?): Promise<EntityControlMutationResult>",
    description: "向原生 MoveControl 提交一次直接移动目标，speedModifier 相对于 Mob 的 MOVEMENT_SPEED 属性。该方法不计算路线，适合需要直接控制的行为，原生寻路器和 AI 可在后续 tick 覆盖目标。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。目标区块须已加载，x/z ±30000000、y 0 到小于 128，速度倍率是正的有限 float，乘积溢出返回 NAVIGATION_SPEED_OVERFLOW。before 可取消。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.setMoveTarget(connection.worldId, mob.id, mob.dimensionId, { x: 10, y: 64, z: 10 }, 1));',
  },
  {
    id: "Game.entity.requestJump",
    category: "game",
    signature: "Game.entity.requestJump(worldId, entityId, dimensionId, options?): Promise<EntityControlMutationResult>",
    description: "向非玩家 Mob 的 JumpControl 提交一次跳跃请求。entity.control.jump.before 可以取消，queued=true 表示请求进入控制器，实际动作受原生物理与生物状态影响。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。worldId/entityId/dimensionId 必须定位当前可用的非玩家 Mob。20 个游戏 tick 超时拒绝，实体被替换时不会向新实例提交。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.requestJump(connection.worldId, mob.id, mob.dimensionId));',
  },
  {
    id: "mcpe.Entity.getControls",
    category: "oop",
    signature: "entity.getControls(dimensionId, options?): Promise<EntityControlState>",
    description: "通过 Entity 句柄读取非玩家 Mob 的原生控制状态，包含朝向、直接移动与跳跃的待消费请求。dimensionId 是实体当前维度。",
    returns: "Promise<EntityControlState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read。复用 Game.entity.getControls 的权限、实例和维度校验。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).getControls(mob.dimensionId));',
  },
  {
    id: "mcpe.Entity.setLookTarget",
    category: "oop",
    signature: "entity.setLookTarget(dimensionId, target, yawLimit, pitchLimit, options?): Promise<EntityControlMutationResult>",
    description: "使用 Entity 句柄提交一次朝向请求。target 为世界坐标，两个非负角度限制原生下一次控制 tick 的水平与俯仰转动，输入坐标在入队时复制。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write，before 可取消。角度必须是有限 float，实体被移除、切维度或控制目标被替换时拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).setLookTarget(mob.dimensionId, { x: 10, y: 65, z: 10 }, 30, 20));',
  },
  {
    id: "mcpe.Entity.setMoveTarget",
    category: "oop",
    signature: "entity.setMoveTarget(dimensionId, target, speedModifier, options?): Promise<EntityControlMutationResult>",
    description: "通过 Entity 句柄提交一次原生直接移动请求，速度相对于生物属性。原生 AI 和寻路器可在后续 tick 设置新目标，返回值确认本次控制请求已入队。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write，目标区块须已加载，倍率为正的有限 float。entity.control.move.before 可取消。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).setMoveTarget(mob.dimensionId, { x: 10, y: 64, z: 10 }, 1));',
  },
  {
    id: "mcpe.Entity.requestJump",
    category: "oop",
    signature: "entity.requestJump(dimensionId, options?): Promise<EntityControlMutationResult>",
    description: "通过 Entity 句柄向非玩家 Mob 提交一次跳跃请求。queued=true 确认控制器接收，真实跳跃由下一次原生控制和物理更新处理。",
    returns: "Promise<EntityControlMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write，显式传入实体当前维度。before 可取消，卸载后的句柄返回 MOD_UNLOADED。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).requestJump(mob.dimensionId));',
  },
  {
    id: "mcpe.World.getBlockTickSchedule",
    category: "oop",
    side: "both",
    signature: "world.getBlockTickSchedule(dimensionId, position, options?): Promise<BlockTickSchedule>",
    description: "读取 World 句柄中指定维度与方块位置的原生计划刻。position 使用整数方块坐标，dueTicks 按升序返回，所有 tick 时间均以十进制字符串保留 64 位精度。",
    returns: "Promise<BlockTickSchedule>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors: "需要 world.read，区块必须已加载。客户端读取本地队列，宿主在真正执行时复核世界与维度。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst schedule = await world.getBlockTickSchedule("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(schedule.worldTick, schedule.dueTicks);',
  },
  {
    id: "mcpe.World.scheduleBlockTick",
    category: "oop",
    signature: "world.scheduleBlockTick(dimensionId, position, delayTicks, options?): Promise<BlockTickMutationResult>",
    description: "通过 World 句柄为当前非空气方块添加计划刻。delayTicks 从可取消 before 获准的实际提交时开始计算，执行仍由原生方块 tick 负责。",
    returns: "Promise<BlockTickMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。delayTicks 为 1 到 2147483647 的整数，目标区块必须已加载，等待期间区块或方块变化会拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await world.scheduleBlockTick("overworld", { x: 8, y: 64, z: 8 }, 20);\nconsole.log(receipt.scheduledForTick, receipt.changed);',
  },
  {
    id: "mcpe.World.cancelBlockTicks",
    category: "oop",
    signature: "world.cancelBlockTicks(dimensionId, position, options?): Promise<BlockTickMutationResult>",
    description: "通过 World 句柄撤销该位置当前方块类型的全部待执行计划刻。dimensionId 显式指定内建或自定义维度，取消完成后返回实际剩余计划。",
    returns: "Promise<BlockTickMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。before 可取消，等待期间计划列表变化返回 BLOCK_TICK_SCHEDULE_CHANGED。后续原生逻辑可以再次创建计划。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await world.cancelBlockTicks("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(receipt.changed, receipt.dueTicks);',
  },
  {
    id: "mcpe.World.getCircuitState",
    category: "oop",
    signature: "world.getCircuitState(dimensionId, position, options?): Promise<CircuitState>",
    description: "通过 World 句柄读取原生电路组件的当前强度、生产者待应用强度、方向与直接供电标记。dimensionId 是目标维度，position 为整数方块坐标。",
    returns: "Promise<CircuitState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read。区块必须已加载，无原生组件时 available=false，强度与方向为空。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst state = await world.getCircuitState("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(state.available, state.strength, state.pendingStrength);',
  },
  {
    id: "mcpe.World.setCircuitStrength",
    category: "oop",
    signature: "world.setCircuitStrength(dimensionId, position, strength, options?): Promise<CircuitStrengthResult>",
    description: "通过可取消 before 调用已存在电路组件的原生强度 setter。strength 是 0 到 15 的整数，生产者可能到下一次原生求值才应用。",
    returns: "Promise<CircuitStrengthResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。计算图忙时返回 CIRCUIT_BUSY，等待期间组件或旧状态变化返回 CIRCUIT_STATE_CHANGED。原生电路后续仍可重新计算。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await world.setCircuitStrength("overworld", { x: 8, y: 64, z: 8 }, 15);\nconsole.log(receipt.requestedStrength, receipt.strength, receipt.pendingStrength);',
  },
  {
    id: "Game.entity.getNavigation",
    category: "game",
    signature: "Game.entity.getNavigation(worldId, entityId, dimensionId, options?): Promise<EntityNavigationState>",
    description: "读取非玩家 Mob 的原生寻路配置、完整路径节点、下一节点索引和攀爬备用目标。结果是游戏线程复制的值，路径随后可被 AI 更新。",
    returns: "Promise<EntityNavigationState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read。worldId 为当前世界，entityId 为 Mob 十进制唯一 ID，dimensionId 为其当前维度。玩家返回 PLAYER_ENTITY_NOT_SUPPORTED，无寻路器返回 ENTITY_NAVIGATION_UNAVAILABLE。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.getNavigation(connection.worldId, mob.id, mob.dimensionId));',
  },
  {
    id: "Game.entity.navigateTo",
    category: "game",
    signature: "Game.entity.navigateTo(worldId, entityId, dimensionId, target, speedModifier, options?): Promise<EntityNavigationMutationResult>",
    description: "在 entity.navigation.move.before 获准后使用原生寻路器计算并开始路线。target 是目标世界坐标，speedModifier 是相对于生物移动属性的正数倍率。started 表示原生取得路线或攀爬目标，抵达情况由后续 AI 与地形决定。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。目标区块须已加载，x/z 在 ±30000000，y 为 0 到小于 128，倍率须为正的有限 float。等待期间实体、路线或配置被替换返回 ENTITY_NAVIGATION_CHANGED。before 最多等待 20 个游戏 tick。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.navigateTo(connection.worldId, mob.id, mob.dimensionId, { x: 10, y: 64, z: 10 }, 1);\n  console.log(result.started, result.path);\n}',
  },
  {
    id: "Game.entity.stopNavigation",
    category: "game",
    signature: "Game.entity.stopNavigation(worldId, entityId, dimensionId, options?): Promise<EntityNavigationMutationResult>",
    description: "通过 entity.navigation.stop.before/after 停止非玩家 Mob 当前路线，清除蜘蛛类攀爬备用目标及未消费的移动请求。原生 AI 可在后续 tick 再次启动寻路。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。worldId/entityId/dimensionId 指定当前世界内的非玩家 Mob。复核失败返回 ENTITY_NAVIGATION_CHANGED，before 取消返回 EVENT_GATE_CANCELED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:spider", limit: 1 });\nif (mob) console.log(await Game.entity.stopNavigation(connection.worldId, mob.id, mob.dimensionId));',
  },
  {
    id: "Game.entity.configureNavigation",
    category: "game",
    signature: "Game.entity.configureNavigation(worldId, entityId, dimensionId, configuration, options?): Promise<EntityNavigationMutationResult>",
    description: "通过可取消 before 修改原生寻路选项。configuration 可提供 avoidWater、avoidSun、canPassDoors、canOpenDoors、canFloat 或 speedModifier，省略字段保留现值。配置作用于后续寻路，当前路径保留到原生逻辑更新。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。配置至少含一个已知字段，五个开关为 boolean，speedModifier 为正的有限 float。非法字段返回 INVALID_NAVIGATION_CONFIGURATION。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await Game.entity.configureNavigation(connection.worldId, mob.id, mob.dimensionId, { avoidWater: true, canOpenDoors: true, speedModifier: 1.2 }));',
  },
  {
    id: "mcpe.Entity.getNavigation",
    category: "oop",
    signature: "entity.getNavigation(dimensionId, options?): Promise<EntityNavigationState>",
    description: "使用默认顶层 Entity 句柄读取非玩家 Mob 寻路状态。dimensionId 必须是实体当前维度，句柄只保存世界与实体 ID。",
    returns: "Promise<EntityNavigationState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read，与 Game.entity.getNavigation 共用宿主错误。卸载后返回 MOD_UNLOADED。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).getNavigation(mob.dimensionId));',
  },
  {
    id: "mcpe.Entity.navigateTo",
    category: "oop",
    signature: "entity.navigateTo(dimensionId, target, speedModifier, options?): Promise<EntityNavigationMutationResult>",
    description: "使用 Entity 句柄设置原生寻路目标。复制 target 后入队，speedModifier 指定移动速度倍率。复用 entity.navigation.move.before/after 和路线复核。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。目标区块须已加载，实体必须为非玩家 Mob。started=false 时应根据原生寻路结果调整目标。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).navigateTo(mob.dimensionId, { x: 10, y: 64, z: 10 }, 1));',
  },
  {
    id: "mcpe.Entity.stopNavigation",
    category: "oop",
    signature: "entity.stopNavigation(dimensionId, options?): Promise<EntityNavigationMutationResult>",
    description: "停止 Entity 句柄指向的非玩家 Mob 寻路及攀爬目标。dimensionId 显式定位当前维度，before 获准后复核原路线。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。调用后原生 AI 仍能发起新路线，复用 Game.entity.stopNavigation 的稳定错误。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:spider", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).stopNavigation(mob.dimensionId));',
  },
  {
    id: "mcpe.Entity.configureNavigation",
    category: "oop",
    signature: "entity.configureNavigation(dimensionId, configuration, options?): Promise<EntityNavigationMutationResult>",
    description: "部分修改非玩家 Mob 寻路选项。configuration 至少提供一个开关或速度倍率，未传字段沿用现值。输入配置在入队时复制，写入经过 before/after。",
    returns: "Promise<EntityNavigationMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write。未知字段、非 boolean 开关、非正数速度倍率会被拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) console.log(await world.entity(mob.id).configureNavigation(mob.dimensionId, { avoidWater: true, canFloat: true }));',
  },
  {
    id: "mcpe.oop",
    category: "oop",
    side: "按方法限制",
    signature:
      "mcpe.runtime.currentWorld(options?): Promise<World | null>; mcpe.runtime.currentPlayer(options?): Promise<Player | null>; mcpe.world(worldId): World; mcpe.commands.execute/register(...); mcpe.compute.<MathApi methods>; mcpe.system.defer/sleep/now/monotonic/cpuCount/architecture; World.getDayCycleActive/setDayCycleActive/getSpawnEntities/setSpawnEntities/getNaturalMobSpawning/setNaturalMobSpawning/setDifficulty/setSpawnPosition",
    description:
      "面向对象的值句柄 API。Runtime.currentWorld() 和 Runtime.currentPlayer() 根据 Runtime.connection() 异步创建当前连接世界及本地玩家句柄，无活动世界时返回 null。可传 RequestOptions，但普通宿主请求不会因 signal 或 timeoutMs 中断已入队操作。它们只绑定快照中的 worldId，不在 Node 层探测原生玩家指针，后续方法仍由宿主校验当前连接和本地玩家。World.seed() 返回 0.15.10 Level::getSeed 的数值副本，setTime() 复用 Game.world.setTime 路由，setWeather() 复用可取消的世界级 Game.world.setWeather 路由。方块读取与方块实体句柄必须显式指定 dimensionId，支持 overworld、nether 和已创建的自定义维度。queryEntities() 和 spawnEntity() 复用 Game.entity.query/spawn，spawnEntity() 自动使用当前 World 的 worldId；实体查询当前支持类型、空间范围和数量限制，支持 all-of 标签筛选，标签先于数量限制应用。weather() 和 dimensionInfo() 读取时要求维度标识；setWeather() 不接收维度标识，因为 MCPE 0.15.10 天气计时与广播是世界级。坐标会复制为冻结值，非法参数立即以 TypeError 拒绝。省略 world.player 的 playerId 或传入空字符串会绑定本地玩家；玩家状态写方法可用于该句柄，get 与 teleport 可使用本机玩家句柄，remove 始终拒绝删除玩家。",
    returns: "World / Entity / Player / BlockEntity / Command handles",
    thread: "Node 线程 -> 宿主异步队列",
    async: "异步 · handle 同步创建",
    errors:
      "没有活动世界时 Runtime.currentWorld() 返回 null。模组卸载后调用以 MOD_UNLOADED 失败。已创建句柄在连接变化后继续由 Game.world 路由校验，可能返回 WORLD_NOT_CONNECTED、WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'const { mcpe, Runtime } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nconst world = await mcpe.runtime.currentWorld();\nconst local = await mcpe.runtime.currentPlayer();\nif (connection.worldId && world && local) {\n  const seed = await world.seed();\n  const position = await local.position();\n  await local.sendMessage("hello");\n  const experience = await local.addExperience(10);\n  await local.setVitals({ hunger: 20, saturation: 5, exhaustion: 0 });\n  await world.setTime(6000);\n  const weather = await world.setWeather({ rain: { level: 1 }, lightning: { level: 0.4 } });\n  if (await Runtime.isServer()) {\n    await world.setDayCycleActive(false);\n    await world.setSpawnEntities(false);\n    await world.setNaturalMobSpawning(true);\n    await world.setDifficulty("hard");\n    await world.setSpawnPosition({ x: 0, y: 64, z: 0 });\n  }\n  const nearby = await world.queryEntities({ within: { center: position, radius: 32 }, limit: 32 });\n  const doubled = await mcpe.compute.multiply(2, 2);\n  await mcpe.system.sleep(25);\n  console.log(seed, weather.current.rainLevel, experience.playerId, nearby.length, doubled);\n}',
  },
  {
id: "mcpe.Entity.get",
    category: "oop",
    side: "both",
    signature: "entity.get(options?: RequestOptions): Promise<EntitySnapshot | null>",
    description: "读取值句柄指向的实体快照。游戏线程复制位置、生命、状态、原生类型、资源 ID、关系和实例等可公开字段，结果经 JSON 传回当前模组。实体已消失时返回 null。 EnderMan 提供 carryingBlockAvailable，false 表示原始 carried/carriedData 尚未解析，携带方块不激活且拾取/放置 AI 暂停。 FallingBlock 提供 fallingBlockAvailable，false 表示 Tile/Data/Time 原值尚未解析，暂停原生重力、落地、超时移除和冲击伤害，兼容定义恢复后重新载入可恢复。HumanoidMonster 的 carriedItemAvailable 和 Mob 的 armorAvailable 分别表示独立手持与护甲资料是否已完整解析。 Villager 的 offersAvailable=false 表示原 Offers 含未知或非法交易资料，整份原值保留；true 表示已完成原生解码或无待解析资料。原生数据层支持配方匹配、保存和用量，交易菜单、支付与网络会话待接入。",
    returns: "Promise<EntitySnapshot | null>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界关闭或已卸载模组按生命周期错误拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const snapshot = await entity.get();\n  console.log(snapshot?.id, snapshot?.position, snapshot?.dimensionId);\n}",
  },
  {
    id: "mcpe.Entity.getEquipment",
    category: "oop",
    side: "server",
    signature: "entity.getEquipment(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEquipmentSnapshot>",
    description: "读取非玩家 Mob 的手持及四个护甲槽快照。包含原生槽索引和完整物品值副本，不支持的装备槽为 null。",
    returns: "Promise<EntityEquipmentSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。玩家目标返回 PLAYER_ENTITY_NOT_SUPPORTED，非 Mob、目标不可用、维度不符或装备快照失效按对应 ENTITY_* 错误拒绝。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。 手持 ItemInHand 尚未完整解析时返回 CARRIED_ITEM_DATA_UNRESOLVED；Entity.get 的 carriedItemAvailable=false 可发现该状态，原始 NBT 继续保存。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject && subject.armorAvailable !== false && subject.carriedItemAvailable !== false) {\n  const entity = world.entity(subject.id);\n  const state = await entity.getEquipment(subject.dimensionId);\n  console.log(state.equipment.slots, state.equipment.slotIndices);\n}",
  },
  {
    id: "mcpe.Entity.setEquipmentSlot",
    category: "oop",
    side: "server",
    signature: "entity.setEquipmentSlot(dimensionId: DimensionId, slot: EntityEquipmentSlot, item: ItemDescriptor | null, options?: RequestOptions): Promise<EntityEquipmentMutationResult>",
    description: "通过 entity.equipment.slot.set.before/after 替换 HumanoidMonster 的手持或指定护甲槽，null 清空。提交前核对原实体/可写区块、完整装备和 replacement NBT，并重验原生 wearable 槽与最大堆叠数。同区块内移动允许继续，成功后经原生 setter 同步实际装备。",
    returns: "Promise<EntityEquipmentMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。非 HumanoidMonster 返回 ENTITY_EQUIPMENT_UNSUPPORTED，槽位或物品不匹配返回对应装备错误，等待期间状态变化返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。 手持 ItemInHand 尚未完整解析时 hand 写入返回 CARRIED_ITEM_DATA_UNRESOLVED，独立护甲槽仍可写，回执 carriedItemAvailable=false 表示手持未激活。正常保存保留显式空手，骷髅参数刷新不会覆盖脚本手持。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject && subject.armorAvailable !== false && subject.carriedItemAvailable !== false) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setEquipmentSlot(subject.dimensionId, \"helmet\", {\n    id: \"minecraft:iron_helmet\", count: 1\n  });\n  console.log(result.current.equipment.armor.helmet?.id);\n}",
  },
  {
    id: "mcpe.Entity.setAirSupply",
    category: "oop",
    side: "server",
    signature: "entity.setAirSupply(dimensionId: DimensionId, airSupply: number, options?: RequestOptions): Promise<EntityAirSupplyMutationResult>",
    description: "写入非玩家 Entity 的原生有符号 short 空气计数，支持掉落物和 Mob，范围 -32768..32767，负值原样保留。before 后复核原实例、可写区块、旧空气值和 short metadata，自然呼吸改变旧值会拒绝，同区块内移动允许继续。current.airSupply 返回服务端实际写入值。",
    returns: "Promise<EntityAirSupplyMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。非法整数、目标缺失或维度不符按对应参数或 ENTITY_* 错误拒绝。玩家返回 PLAYER_ENTITY_NOT_SUPPORTED，原区块失效返回 CHUNK_NOT_LOADED，metadata 类型无效返回 ENTITY_AIR_SUPPLY_STATE_INVALID，相关旧态变化返回 ENTITY_STATE_CHANGED。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setAirSupply(subject.dimensionId, 300);\n  console.log(result.current.airSupply);\n}",
  },
  {
    id: "mcpe.Entity.setSitting",
    category: "oop",
    side: "server",
    signature: "entity.setSitting(dimensionId: DimensionId, sitting: boolean, options?: RequestOptions): Promise<EntitySittingMutationResult>",
    description: "调用可驯服动物原生 setSitting，更新 SitGoal 坐下意图和实体标志。before 后复核原实体、可写区块、SitGoal 身份/所属动物、旧标志和旧意图，原生 AI 单独改变意图也会拒绝旧请求。同一区块内正常移动允许继续，成功返回实际坐下状态。",
    returns: "Promise<EntitySittingMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。主体须为具有有效 SitGoal 的 TamableAnimal，否则返回 UNSUPPORTED_SIT_GOAL。原区块不可写或未处理返回 CHUNK_NOT_LOADED。实例、区块、SitGoal 或旧坐下标志/意图变化返回 ENTITY_STATE_CHANGED。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:wolf\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setSitting(subject.dimensionId, true);\n  console.log(result.current.sitting);\n}",
  },
  {
    id: "mcpe.Entity.healMob",
    category: "oop",
    side: "server",
    signature: "entity.healMob(dimensionId: DimensionId, amount: number, options?: RequestOptions): Promise<EntityHealResult>",
    description: "通过 entity.health.heal.before/after 调用非玩家 Mob 的原生治疗。提交前核对完整生命属性、默认值、modifier、delegate、属性附加代数和伤害变更代数，以及原实体和可写区块。生命 delegate 继续裁剪或拒绝增量，满血时 healed 可为 0。方法名称与 Player.heal 的继承签名兼容。",
    returns: "Promise<EntityHealResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。amount 为 1..2147483647 整数，死亡或不可用实体拒绝。玩家使用 Player.heal，玩家目标返回 PLAYER_TARGET_REQUIRES_PLAYER_API。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.healMob(subject.dimensionId, 6);\n  console.log(result.healed, result.previous.healthValue, result.current.healthValue);\n}",
  },
  {
    id: "mcpe.Entity.setTarget",
    category: "oop",
    side: "server",
    signature: "entity.setTarget(dimensionId: DimensionId, targetEntityId: EntityId | null, options?: RequestOptions): Promise<EntityTargetMutationResult>",
    description: "设置同维度 Mob 的 AI 目标，null 清除。提交前核对主体、旧目标和请求目标的原实例、可写区块及目标写入代数，Wolf 另核对主人代数、驯服和愤怒状态。PigZombie 与凋灵骷髅核对完整速度属性并预检原生 modifier 移除与新增的有限计算，Skeleton 同时核对亚型。成功继续原生虚方法，同一区块内正常移动允许继续。",
    returns: "Promise<EntityTargetMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。主体和非空目标必须是可用 Mob。目标类型、维度错误按 TARGET_* 返回，原区块失效返回 CHUNK_NOT_LOADED。相关速度属性无效返回 ENTITY_TARGET_STATE_INVALID，原生 modifier 计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW。旧态、目标写入代数或原实例/区块变化返回 ENTITY_STATE_CHANGED。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst mobs = await world.queryEntities({ type: \"minecraft:zombie\", limit: 2 });\nif (mobs.length === 2 && mobs[0].dimensionId === mobs[1].dimensionId) {\n  const result = await world.entity(mobs[0].id).setTarget(mobs[0].dimensionId, mobs[1].id);\n  console.log(result.current.targetEntityId);\n}",
  },
  {
    id: "mcpe.Entity.setPersistenceRequired",
    category: "oop",
    side: "server",
    signature: "entity.setPersistenceRequired(dimensionId: DimensionId, persistent: boolean, options?: RequestOptions): Promise<EntityPersistenceRequiredMutationResult>",
    description: "设置或清除 Mob 的原生 persistenceRequired，影响后续 despawn 和正常 Persistent NBT 保存。before 后复核原实体、维度、可写区块与旧标志，允许同区块内正常移动。true/false 两种写入共用 markPersistent 的原生状态守卫。",
    returns: "Promise<EntityPersistenceRequiredMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。非 Mob 或维度不符按对应 ENTITY_* 错误拒绝，原区块不可写或未处理返回 CHUNK_NOT_LOADED，原实例/区块或旧标志变化返回 ENTITY_STATE_CHANGED。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setPersistenceRequired(subject.dimensionId, true);\n  console.log(result.current.persistent);\n}",
  },
  {
    id: "mcpe.Entity.setLeashHolder",
    category: "oop",
    side: "server",
    signature: "entity.setLeashHolder(dimensionId: DimensionId, holderEntityId: EntityId | null, options?: RequestOptions & { dropItem?: boolean }): Promise<EntityLeashHolderMutationResult>",
    description: "将可拴绳 Mob 交给同维度 Player 或 LeashKnot，null 解除并支持悬空旧 holder 清理。门禁复核双向拴绳和骑乘完整图、全部原可写区块及拴绳变更代数，其他成员变化或关系改后还原会拒绝，同区块内移动允许继续。dropItem 默认 false 保留 knot，true 沿原生掉绳和最后成员清理 knot 流程结算，已有非空 holder 时须先解除。",
    returns: "Promise<EntityLeashHolderMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。已有拴绳返回 ENTITY_ALREADY_LEASHED，目标不支持或不可用按 HOLDER_* 返回。原区块失效返回 CHUNK_NOT_LOADED，实例或关系变化返回 ENTITY_STATE_CHANGED，非法悬空/骑乘图按关系错误拒绝。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [mob] = await world.queryEntities({ type: \"minecraft:wolf\", limit: 1 });\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst holder = players.find(player => player.dimensionId === mob?.dimensionId);\nif (mob && holder && !mob.isLeashed) {\n  const result = await world.entity(mob.id).setLeashHolder(mob.dimensionId, holder.id);\n  console.log(result.current.leashHolderEntityId);\n}",
  },
  {
    id: "mcpe.Entity.setOwner",
    category: "oop",
    side: "server",
    signature: "entity.setOwner(dimensionId: DimensionId, ownerPlayerId: PlayerId, options?: RequestOptions): Promise<EntityOwnerMutationResult>",
    description: "调用 TamableAnimal 的多态 setOwner，将同维度在线 Player 设为主人并保留物种副作用，允许换主人。门禁核对主体、旧主人/新主人、主人写入代数和原可写区块。Wolf 另保存完整生命/攻击属性及默认值、modifier、delegate、附加和伤害代数，以及被移除目标 goal。Ocelot 核对其被移除 goal 身份、成员顺序和优先级，允许 AI running/pending 自然推进。",
    returns: "Promise<EntityOwnerMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。ownerPlayerId 必须非空，主体须为 TamableAnimal，错误按 ENTITY_NOT_TAMABLE 或 OWNER_* 返回。原区块不可写或未处理返回 CHUNK_NOT_LOADED，Wolf 属性无效返回 ENTITY_OWNER_STATE_INVALID。实例或相关原生旧态变化返回 ENTITY_STATE_CHANGED，同一主人重复写入和改值后还原也会使旧请求失效。before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [animal] = await world.queryEntities({ type: \"minecraft:wolf\", limit: 1 });\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst owner = players.find(player => player.dimensionId === animal?.dimensionId);\nif (animal && owner) {\n  const result = await world.entity(animal.id).setOwner(animal.dimensionId, owner.id);\n  console.log(result.current.ownerEntityId, result.current.isTame);\n}",
  },
  {
    id: "mcpe.Entity.getAttributes",
    category: "oop",
    side: "both",
    signature: "entity.getAttributes(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAttributesSnapshot>",
    description: "读取该 Entity 的 BaseAttributeMap 值副本，包含内建和已附加的自定义属性、当前值、范围及 modifier。参数使用实体当前内建或自定义维度。",
    returns: "Promise<EntityAttributesSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标或维度不可用按实体读取错误拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const state = await entity.getAttributes(subject.dimensionId);\n  console.log(state);\n}",
  },
  {
    id: "mcpe.Entity.getAttribute",
    category: "oop",
    side: "both",
    signature: "entity.getAttribute(dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityAttributeSnapshot>",
    description: "按已附加的属性名称读取范围、当前值和 modifier。游戏线程复制状态，后续原生 tick 可继续改变该属性。",
    returns: "Promise<EntityAttributeSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。未附加的名称返回 ATTRIBUTE_NOT_FOUND。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const state = await entity.getAttribute(subject.dimensionId, \"generic.health\");\n  console.log(state.name, state.current, state.min, state.max);\n}",
  },
  {
    id: "mcpe.Entity.setRotation",
    category: "oop",
    side: "server",
    signature: "entity.setRotation(dimensionId: DimensionId, rotation: Vec3, options?: RequestOptions): Promise<EntityRotationMutationResult>",
    description: "修改实体存储朝向，并将 Mob/Player 头部偏航角对齐 y。x 为 -90..90 俯仰角，y 为有限偏航角并规范到 [-180,180)，z 为 0。坐骑可向 effectiveRotation 附加朝向。Player 继承此方法并使用显式稳定 ID。",
    returns: "Promise<EntityRotationMutationResult>",
    thread: "Node -> 权威游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。20 游戏 tick 的 before 可取消。等待期间实例、原区块、存储朝向或头部角度变化会拒绝。通用 signal/timeoutMs 不取消已入队请求。原生同步失败会报告实际 changed/writeInvoked，不回滚已发生的旋转。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (world && await Runtime.isServer()) {\n  const [target] = await world.queryEntities({ limit: 1 });\n  if (target) {\n    const result = await world.entity(target.id).setRotation(target.dimensionId, { x: 15, y: 90, z: 0 });\n    console.log(result.current.rotation, result.current.effectiveRotation);\n  }\n}',
  },
  {
    id: "mcpe.Entity.setVelocity",
    category: "oop",
    side: "both",
    signature: "entity.setVelocity(dimensionId: DimensionId, velocity: Vec3, options?: RequestOptions): Promise<EntityVelocityMutationResult>",
    description: "设置每个原生 tick 的世界位移向量，每分量为绝对值不超过 10 的有限数。支持当前 Level 持有的玩家。entity.velocity.set.before/after 会复核原实体和区块实例、维度和旧速度，玩家过维度时拒绝旧请求，权威端通过 SetEntityMotionPacket 同步。",
    returns: "Promise<EntityVelocityMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。向量非法返回 VELOCITY_OUT_OF_RANGE，等待期间原速度改变返回 ENTITY_STATE_CHANGED。客户端结果描述当前世界的本地副本。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setVelocity(subject.dimensionId, { x: 0, y: 0.3, z: 0 });\n  console.log(result.current);\n}",
  },
  {
    "id": "mcpe.Entity.getRestriction",
    "category": "oop",
    "side": "server",
    "signature": "entity.getRestriction(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRestrictionState>",
    "description": "读取 PathfinderMob 的原生活动范围。返回当前中心、原生 float 半径、restricted 和主体当前方块坐标的 withinRestriction 判断。原生按三维距离平方严格小于半径平方计算，半径 -1 表示未限制，清除后仍保留旧中心。",
    "returns": "Promise<EntityRestrictionState>",
    "thread": "Node -> 游戏线程 -> Node",
    "async": "异步 · server only",
    "errors": "需要 world.read。普通 Mob 和玩家返回 ENTITY_NOT_PATHFINDER_MOB，目标、维度和区块不可用时按对应错误拒绝。客户端返回 SERVER_ONLY_API。",
    "example": "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const state = await world.entity(subject.id).getRestriction(subject.dimensionId);\n  console.log(state.restricted, state.center, state.radius, state.withinRestriction);\n}"
  },
  {
    "id": "mcpe.Entity.setRestriction",
    "category": "oop",
    "side": "server",
    "signature": "entity.setRestriction(dimensionId: DimensionId, restriction: EntityRestriction | null, options?: RequestOptions): Promise<EntityRestrictionMutationResult>",
    "description": "调用 PathfinderMob 原生 restrictTo 或 clearRestriction。传入整数中心与非负有限半径，半径转换为原生 float 后保存，传 null 清除并保留旧中心。entity.restriction.set.before/after 复核旧中心和半径、原实体与可写区块实例，再报告实际 changed 与 current。原生 AI、拴绳和村庄逻辑后续仍可修改此运行期范围。",
    "returns": "Promise<EntityRestrictionMutationResult>",
    "thread": "Node -> 游戏线程 -> Node",
    "async": "异步 · server only · before 最多 20 游戏 tick",
    "errors": "需要 world.write。中心须位于世界坐标范围和当前维度高度内，中心区块可以未加载。半径为 0 时原生范围内没有合法位置。参数无效、旧态变化和门禁取消按对应错误拒绝。",
    "example": "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const result = await world.entity(subject.id).setRestriction(subject.dimensionId, {\n    center: { x: 8, y: 64, z: 8 }, radius: 12\n  });\n  console.log(result.changed, result.current.radius);\n}"
  },
  {
    id: "Game.entity.getAge",
    category: "game",
    side: "server",
    signature: "Game.entity.getAge(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAgeSnapshot>",
    description: "读取 AgableMob 子类的实际 Age、ForcedAge、强制成长粒子计时、幼年状态和碰撞宽高。猪、牛、羊、鸡和村民等沿此原生基类工作，自定义实体沿基础原生类型支持。负 Age 为幼年，正 Age 为繁殖冷却。当前服务器原生 aiStep 通常向 0 推进两次，结果使用实际原值。客户端年龄未完整同步，因此此方法要求服务端。",
    returns: "Promise<EntityAgeSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。目标不属于 AgableMob 返回 ENTITY_NOT_AGABLE_MOB，目标、维度、实例或区块不可用时按对应 ENTITY_*、DIMENSION_*、CHUNK_NOT_LOADED 错误拒绝。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await Game.entity.query(worldId, { type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const age = await Game.entity.getAge(worldId, pig.id, pig.dimensionId);\n  console.log(age.ageTicks, age.baby, age.width, age.forcedAgeTicks);\n}',
  },
  {
    id: "Game.entity.setAge",
    category: "game",
    side: "server",
    signature: "Game.entity.setAge(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ageTicks: number, options?: RequestOptions): Promise<EntityAgeMutationResult>",
    description: "对 AgableMob 子类调用原生 setAge，接受完整有符号 32 位整数。负数为幼年，正数为繁殖冷却，0 为成年且无年龄冷却。setter 更新幼年同步标志和原生尺寸，保留 ForcedAge，Age/ForcedAge 随原生 NBT 保存。沿原 setter 的回调语义运行，村民成年职业 AI 仍由原来的成长路径触发。before 等待期间按实际原生倒计时 ledger 复核，显式同值改写也使旧批准失效。",
    returns: "Promise<EntityAgeMutationResult> · changed/writeInvoked/current",
    thread: "Node -> 游戏线程 before -> Node -> 游戏线程提交 -> Node",
    async: "异步 · before 最多 20 游戏 tick",
    errors: "需要 world.write。非整数或超出 -2147483648..2147483647 返回 ENTITY_AGE_OUT_OF_RANGE，格式错误返回 INVALID_ENTITY_AGE_REQUEST。原实体、维度、区块、ForcedAge 或基础尺寸变化返回 ENTITY_AGE_STATE_CHANGED 或对应生命周期错误。before 可取消，超时拒绝。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await Game.entity.query(worldId, { type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const result = await Game.entity.setAge(worldId, pig.id, pig.dimensionId, -24000);\n  console.log(result.changed, result.current.ageTicks, result.current.baby);\n}',
  },
  {
    id: "mcpe.Entity.getAge",
    category: "oop",
    side: "server",
    signature: "entity.getAge(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAgeSnapshot>",
    description: "读取此实体的原生 AgableMob 年龄和实际尺寸快照。句柄保存 worldId/id，维度在每次调用时显式提供。自定义实体是否支持由原生基础类型决定，Player 和 Zombie 不属于 AgableMob。",
    returns: "Promise<EntityAgeSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。模组卸载返回 MOD_UNLOADED，非 AgableMob 返回 ENTITY_NOT_AGABLE_MOB，目标或世界生命周期变化按原生读取错误拒绝。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await world.queryEntities({ type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const state = await world.entity(pig.id).getAge(pig.dimensionId);\n  console.log(state.ageTicks, state.baby, state.width, state.height);\n}',
  },
  {
    id: "mcpe.Entity.setAge",
    category: "oop",
    side: "server",
    signature: "entity.setAge(dimensionId: DimensionId, ageTicks: number, options?: RequestOptions): Promise<EntityAgeMutationResult>",
    description: "设置此 AgableMob 的原生年龄，复用 Game.entity.setAge 的服务端门禁、实际倒计时和实例旧态检查。负数为幼年，正数为繁殖冷却，setter 保留 ForcedAge 并更新幼年标志和尺寸。",
    returns: "Promise<EntityAgeMutationResult>",
    thread: "Node -> 游戏线程 before -> Node -> 游戏线程提交 -> Node",
    async: "异步 · before 最多 20 游戏 tick",
    errors: "需要 world.write。OOP 对非整数或超出有符号 32 位范围同步抛 TypeError。实际目标、维度、区块和年龄状态重验失败拒绝，before 可取消，超时拒绝。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [pig] = await world.queryEntities({ type: "minecraft:pig", limit: 1 });\nif (pig) {\n  const result = await world.entity(pig.id).setAge(pig.dimensionId, 6000);\n  console.log(result.current.ageTicks, result.current.forcedAgeTicks, result.writeInvoked);\n}',
  },
  {
    id: "Game.entity.setBaby",
    category: "game",
    side: "server",
    signature: "Game.entity.setBaby(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, baby: boolean, options?: RequestOptions): Promise<EntityBabyMutationResult>",
    description: "对 Zombie 及其原生派生实体调用 setBaby，包括沿 Zombie 基础类型的自定义实体。原生 setter 更新同步幼年标志、burnsInDaylight 和实际尺寸，IsBaby 沿原生 NBT 保存。幼年速度 modifier 在原生生成阶段另行添加，属性 API 可独立控制其状态。AgableMob 动物与村民使用 setAge 控制年龄和繁殖冷却。",
    returns: "Promise<EntityBabyMutationResult> · actual current/changed/writeInvoked",
    thread: "Node -> 游戏线程 before -> Node -> 游戏线程提交 -> Node",
    async: "异步 · before 最多 20 游戏 tick",
    errors: "需要 world.write。非 boolean 请求返回 INVALID_ENTITY_BABY_REQUEST，非 Zombie 子类返回 ENTITY_NOT_ZOMBIE。显式同值改写、原实例/区块、维度、幼年标志、尺寸或日光策略变化拒绝旧批准。before 可取消，超时拒绝。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [zombie] = await Game.entity.query(worldId, { type: "minecraft:zombie", limit: 1 });\nif (zombie) {\n  const result = await Game.entity.setBaby(worldId, zombie.id, zombie.dimensionId, true);\n  console.log(result.current.baby, result.current.burnsInDaylight, result.current.width);\n}',
  },
  {
    id: "mcpe.Entity.setBaby",
    category: "oop",
    side: "server",
    signature: "entity.setBaby(dimensionId: DimensionId, baby: boolean, options?: RequestOptions): Promise<EntityBabyMutationResult>",
    description: "复用 Game.entity.setBaby 对 Zombie 派生类型执行原生写入。句柄提供冻结的 worldId/id，参数必须为 boolean，提交前重新检查原实体、原区块、维度和相关原生旧态。返回实际幼年标志、日光燃烧策略与尺寸。",
    returns: "Promise<EntityBabyMutationResult>",
    thread: "Node -> 游戏线程 before -> Node -> 游戏线程提交 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。OOP 对非 boolean 同步抛 TypeError，模组卸载返回 MOD_UNLOADED。非 Zombie 子类返回 ENTITY_NOT_ZOMBIE，旧态改变返回 ENTITY_BABY_STATE_CHANGED。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [zombie] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (zombie) {\n  const result = await world.entity(zombie.id).setBaby(zombie.dimensionId, false);\n  console.log(result.changed, result.current.baby, result.current.height);\n}',
  },
  {
    id: "events.entity.baby.set",
    category: "events",
    side: "server",
    signature: "events.before(\"entity.baby.set.before\", listener); events.after(\"entity.baby.set.after\", listener)",
    description: "在 Zombie 原生 setBaby 前进入服务端门禁。before 包含请求 baby 和实际 previous，after 返回 accepted、changed、writeInvoked、current 与失败 reason。相关原生旧态与修改代次变化使旧批准失效。",
    returns: "Subscription",
    thread: "游戏线程 -> Node before -> 游戏线程提交 -> Node after",
    async: "异步 · before 可取消",
    errors: "20 游戏 tick 超时默认拒绝。初次预检失败可省略 previous，失败 current 为 null；世界关闭和宿主停止以 writeInvoked:false 结算。",
    example: 'events.before("entity.baby.set.before", event => {\n  if (event.data.baby && event.data.previous.wantsToBeJockey) {\n    event.cancel("保留当前骑乘策略");\n  }\n});\nevents.after("entity.baby.set.after", event => {\n  console.log(event.data.accepted, event.data.current?.baby, event.data.current?.burnsInDaylight);\n});',
  },
  {
    id: "events.entity.age.set",
    category: "events",
    side: "server",
    signature: "events.before(\"entity.age.set.before\", listener); events.after(\"entity.age.set.after\", listener)",
    description: "在原生 setAge 前挂起写入，before 包含请求 ageTicks 和实际 previous 快照。after 报告 accepted、changed、writeInvoked、current 和失败 reason。自然倒计时可继续，外部同值改写、实体/区块替换、维度、ForcedAge 或基础尺寸改变会拒绝旧批准。普通原生自然成长继续按原始路径执行。",
    returns: "Subscription",
    thread: "游戏线程 -> Node before -> 游戏线程提交 -> Node after",
    async: "异步 · before 可取消",
    errors: "20 游戏 tick 超时默认拒绝。初次目标预检失败时 previous 可省略，失败 current 为 null。世界关闭和宿主停止均以 writeInvoked:false 结算。",
    example: 'events.before("entity.age.set.before", event => {\n  if (event.data.previous.baby && event.data.ageTicks >= 0) {\n    event.cancel("保留幼年状态");\n  }\n});\nevents.after("entity.age.set.after", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.current?.ageTicks, event.data.reason);\n});',
  },
  {
    id: "mcpe.Entity.getItemState",
    category: "oop",
    side: "server",
    signature: "entity.getItemState(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityItemState>",
    description: "读取活动 ItemEntity 的真实服务端状态，包含完整物品、年龄、寿命、剩余寿命、拾取延迟、抛出计时、来源和健康值。维度使用资源 ID，并保留 nativeDimensionId。remainingLifetimeTicks 为 max(lifetimeTicks - ageTicks, 0)，可能超过 INT_MAX。新版客户端等待服务端移除包，旧客户端可能按本地默认 6000 tick 提前消失。 历史 Item 未解析时返回 itemAvailable=false、item=null，原始 NBT 保留；自然 tick、年龄/拾取计时、伤害与客户端生成暂停，兼容定义恢复后重新载入恢复原值。",
    returns: "Promise<EntityItemState>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。非 ItemEntity 返回 ITEM_ENTITY_REQUIRED，目标、维度、区块及完整物品快照不可用时按对应错误拒绝。客户端返回 SERVER_ONLY_API。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [drop] = await world.queryEntities({ type: \"minecraft:item\", limit: 1 });\nif (drop) {\n  const item = await world.entity(drop.id).getItemState(drop.dimensionId);\n  console.log(item.itemAvailable, item.item?.id, item.ageTicks, item.remainingLifetimeTicks);\n}",
  },
  {
    id: "mcpe.Entity.setItemStack",
    category: "oop",
    side: "server",
    signature: "entity.setItemStack(dimensionId: DimensionId, item: ItemDescriptor, options?: RequestOptions): Promise<EntityItemStackMutationResult>",
    description: "原位替换已解析 ItemEntity 的完整物品堆叠。count 默认 1，范围 1..254 且不超过实际原生最大堆叠；aux 默认 0，范围 -32768..32767；userData 使用完整 typed compound NBT。entity.item.stack.set.before 可取消，20 游戏 tick 超时拒绝，提交前重验完整旧物品、定义、实体和原可写区块，以及观察者的会话和追踪代次。年龄、寿命、拾取延迟、抛出计时及来源保留，Item NBT 随实体保存。",
    returns: "Promise<EntityItemStackMutationResult>，包含实际 changed、writeInvoked、synchronized 和完整 current。",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · before 最多 20 游戏 tick",
    errors: "需要 world.write。历史 Item 未解析返回 ITEM_DATA_UNRESOLVED。当前相关远程观察者均须协商 bit18 ItemEntityStackUpdates，否则 ITEM_STACK_PROTOCOL_UNSUPPORTED 在写入前拒绝。原生异常或同步提交失败时 Promise 拒绝，after 的 changed/writeInvoked/current 保留实际状态，未发送 revision 在后续游戏 tick 重试。清除实体使用 remove。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await world.queryEntities({ type: "minecraft:item", limit: 1 });\nif (drop) {\n  const result = await world.entity(drop.id).setItemStack(drop.dimensionId, {\n    id: "minecraft:apple", count: 2, aux: 0\n  });\n  console.log(result.changed, result.current.item?.id, result.current.ageTicks);\n}',
  },
  {
    id: "mcpe.Entity.setItemAgeTicks",
    category: "oop",
    side: "server",
    signature: "entity.setItemAgeTicks(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>",
    description: "设置此掉落物的有符号原生年龄，范围 -2147483648..2147483647。entity.item.age.set.before/after 允许实际年龄自然推进，并复核计时变更代数、完整物品和原实体及可写区块实例。Age 使用 Int NBT 保存，兼容读取旧 Short。年龄达到寿命后由下一实体 tick 移除，结果报告实际 changed 和 current。",
    returns: "Promise<EntityItemLifetimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · before 最多 20 游戏 tick",
    errors: "需要 world.write。OOP 对非整数或超出 int 范围的 ticks 同步抛 RangeError。目标和原生状态变化按对应 ITEM_ENTITY_REQUIRED、ENTITY_*、CHUNK_NOT_LOADED 或 ITEM_SNAPSHOT_UNAVAILABLE 错误拒绝，before 可取消，超时拒绝。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [drop] = await world.queryEntities({ type: \"minecraft:item\", limit: 1 });\nif (drop) {\n  const result = await world.entity(drop.id).setItemAgeTicks(drop.dimensionId, 0);\n  console.log(result.changed, result.current.ageTicks);\n}",
  },
  {
    id: "mcpe.Entity.setItemLifetimeTicks",
    category: "oop",
    side: "server",
    signature: "entity.setItemLifetimeTicks(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>",
    description: "设置此掉落物的原生寿命阈值，范围 0..2147483647。entity.item.lifetime.set.before/after 按实际年龄推进与计时变更代数重验旧态，小于等于当前年龄的阈值在下一实体 tick 移除，显式负年龄仍须先推进到阈值。Lifetime 使用 Int NBT 保存并在重载时恢复，结果报告实际 changed 和完整 current。",
    returns: "Promise<EntityItemLifetimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · before 最多 20 游戏 tick",
    errors: "需要 world.write。OOP 对非整数、负数或超出 INT_MAX 的 ticks 同步抛 RangeError。等待期间改值后还原、重载、完整物品、实体或区块变化会拒绝，before 可取消，超时拒绝。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [drop] = await world.queryEntities({ type: \"minecraft:item\", limit: 1 });\nif (drop) {\n  const result = await world.entity(drop.id).setItemLifetimeTicks(drop.dimensionId, 120000);\n  console.log(result.changed, result.current.remainingLifetimeTicks);\n}",
  },
  {
    id: "mcpe.Entity.setItemPickupDelay",
    category: "oop",
    side: "server",
    signature: "entity.setItemPickupDelay(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityPickupDelayMutationResult>",
    description: "修改掉落物 ItemEntity 的临时玩家拾取延迟。entity.pickupDelay.set.before/after 按实体真正减少的次数校验旧值，允许未 tick、自然递减和归零。中途改值后还原、NBT 重载、完整物品或原可写区块实例变化会拒绝旧请求。设置值从实际提交时开始，current 为延迟、完整物品、原生整数维度及采样 tick 的紧凑副本。",
    returns: "Promise<EntityPickupDelayMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。ticks 为 0..2147483647 整数，非 ItemEntity 返回 ITEM_ENTITY_REQUIRED，相关状态变化返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:item\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setItemPickupDelay(subject.dimensionId, 40);\n  console.log(result.current.pickupDelayTicks);\n}",
  },
  {
    id: "mcpe.Entity.setNameTag",
    category: "oop",
    side: "both",
    signature: "entity.setNameTag(dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityWriteResult>",
    description: "通过 entity.nameTag.set.before/after 写入实体名称文本。before.current.nameTag 提供旧名称，提交前复核旧名称、关联容器名称及原实体和区块实例。dimensionId 显式指定原版或已创建的自定义维度，成功的 current 返回实际标签和状态值副本。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。UTF-8 名称最多 32766 字节，超出返回 NAME_TAG_TOO_LARGE。实例或维度变化按对应实体错误拒绝。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setNameTag(subject.dimensionId, \"示例生物\");\n  console.log(result.current.nameTag);\n}",
  },
  {
    id: "mcpe.Entity.setNameTagVisible",
    category: "oop",
    side: "both",
    signature: "entity.setNameTagVisible(dimensionId: DimensionId, visible: boolean, options?: RequestOptions): Promise<EntityWriteResult>",
    description: "通过 entity.nameTagVisible.set.before/after 单独修改名称标签可见状态。before.current.nameTagVisible 提供旧标志，游戏线程重验旧可见状态、原实体和区块实例及当前维度后提交。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。缺失实体、维度不符和门禁取消按对应 ENTITY_* 或 EVENT_GATE_* 错误拒绝。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setNameTagVisible(subject.dimensionId, true);\n  console.log(result.current.nameTagVisible);\n}",
  },
  {
    id: "mcpe.Entity.setSneaking",
    category: "oop",
    side: "both",
    signature: "entity.setSneaking(dimensionId: DimensionId, sneaking: boolean, options?: RequestOptions): Promise<EntitySneakingMutationResult>",
    description: "设置 Mob 或 Player 的潜行标志。entity.sneaking.set.before/after 在异步检查后核对主体实例、维度和旧标志，返回实际写后状态。",
    returns: "Promise<EntitySneakingMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob 返回 ENTITY_NOT_MOB，等待期间旧状态改变返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setSneaking(subject.dimensionId, true);\n  console.log(result.current.sneaking, result.authoritative);\n}",
  },
  {
    id: "mcpe.Entity.setSprinting",
    category: "oop",
    side: "both",
    signature: "entity.setSprinting(dimensionId: DimensionId, sprinting: boolean, options?: RequestOptions): Promise<EntitySprintingMutationResult>",
    description: "设置 Mob 或 Player 的疾跑状态。entity.sprinting.set.before/after 复核原实体和区块实例、当前维度、旧标志，以及移动速度属性的附加代数、默认值、范围、当前值与完整 modifier。原生疾跑 modifier 增删计算通过有限值预检后再调用 Mob::setSprinting，保留原生速度效果。",
    returns: "Promise<EntitySprintingMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob、维度或可用性不符按对应实体错误拒绝，区块不可用返回 CHUNK_NOT_LOADED，旧状态或移动速度属性变化返回 ENTITY_STATE_CHANGED。计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW，before 可取消，20 游戏 tick 超时拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setSprinting(subject.dimensionId, true);\n  console.log(result.current.sprinting, result.authoritative);\n}",
  },
  {
    id: "mcpe.Entity.setJumping",
    category: "oop",
    side: "both",
    signature: "entity.setJumping(dimensionId: DimensionId, jumping: boolean, options?: RequestOptions): Promise<EntityJumpingMutationResult>",
    description: "写入 Mob 的瞬时 jumping 意图。entity.jumping.set.before/after 核对原状态，实际物理运动由原生 tick 处理，后续 AI 或 JumpControl 可更新该意图。",
    returns: "Promise<EntityJumpingMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob 返回 ENTITY_NOT_MOB，等待期间意图变化返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setJumping(subject.dimensionId, true);\n  console.log(result.current.jumping);\n}",
  },
  {
    id: "mcpe.Entity.setInvisible",
    category: "oop",
    side: "both",
    signature: "entity.setInvisible(dimensionId: DimensionId, invisible: boolean, options?: RequestOptions): Promise<EntityInvisibleMutationResult>",
    description: "调用 Mob 的原生隐身 setter，同时改变 nameTagVisible。entity.invisible.set.before/after 在恢复时核对原隐身和名称可见状态，效果与游戏模式后续可重新计算标志。",
    returns: "Promise<EntityInvisibleMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob 返回 ENTITY_NOT_MOB，等待期间两个相关状态任一变化返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setInvisible(subject.dimensionId, true);\n  console.log(result.current.isInvisible, result.current.nameTagVisible);\n}",
  },
  {
    id: "mcpe.Entity.setCanPickUpLoot",
    category: "oop",
    side: "both",
    signature: "entity.setCanPickUpLoot(dimensionId: DimensionId, canPickUpLoot: boolean, options?: RequestOptions): Promise<EntityCanPickUpLootMutationResult>",
    description: "修改 Mob 拾取掉落物的开关。entity.canPickUpLoot.set.before/after 核对原状态，拾取行为继续由权威 Mob tick 判断和执行。",
    returns: "Promise<EntityCanPickUpLootMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob 返回 ENTITY_NOT_MOB，旧开关变化返回 ENTITY_STATE_CHANGED。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setCanPickUpLoot(subject.dimensionId, true);\n  console.log(result.current.canPickUpLoot);\n}",
  },
  {
    id: "mcpe.Entity.markPersistent",
    category: "oop",
    side: "both",
    signature: "entity.markPersistent(dimensionId: DimensionId, options?: RequestOptions): Promise<PersistentEntityMutationResult>",
    description: "将 Mob 的 persistenceRequired 设为 true，后续沿原生 Persistent NBT 保存。entity.persistent.mark.before/after 核对主体实例、维度和原标志，重复标记仍可成功。",
    returns: "Promise<PersistentEntityMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非 Mob、维度不符或门禁期间状态变化按对应实体错误拒绝。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.markPersistent(subject.dimensionId);\n  console.log(result.current.persistent);\n}",
  },
  {
    id: "mcpe.Entity.setOnFire",
    category: "oop",
    side: "both",
    signature: "entity.setOnFire(dimensionId: DimensionId, seconds: number, options?: RequestOptions): Promise<EntityWriteResult>",
    description: "经 entity.onFire.set.before/after 调用原生 setOnFire。seconds 为 1..1638 整数，原生保留更长的既有燃烧时间。基础 Entity 在水或雨中忽略点燃，Mob 按护甲火焰保护缩短时间。before.current 提供实际旧火计时，等待时允许自然倒计时，提交前复核其他火状态变更、原生输入及实体和区块实例，current 报告实际结果。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。秒数非法返回 INVALID_FIRE_DURATION，实例或维度不符按实体错误拒绝。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.setOnFire(subject.dimensionId, 5);\n  console.log(result.current.isOnFire);\n}",
  },
  {
    id: "mcpe.Entity.setAttribute",
    category: "oop",
    side: "both",
    signature: "entity.setAttribute(dimensionId: DimensionId, name: string, value: number, options?: RequestOptions): Promise<EntityWriteResult>",
    description: "经 entity.attribute.set.before/after 写入该 Entity 已附加属性的当前值。值必须为当前 min/max 范围内的有限数，自定义属性由服务端写入后沿协商路径同步。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。未附加的属性返回 ATTRIBUTE_NOT_FOUND，越界返回 ATTRIBUTE_VALUE_OUT_OF_RANGE，自定义属性客户端写入返回 SERVER_ONLY_API。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const state = await entity.getAttribute(subject.dimensionId, \"generic.health\");\n  const result = await entity.setAttribute(subject.dimensionId, state.name, Math.min(state.max, state.current + 1));\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Entity.remove",
    category: "oop",
    side: "both",
    signature: "entity.remove(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRemovalResult>",
    description: "通过 entity.remove.before/after 请求原生删除。dimensionId 为显式当前维度，提交前核对相同实例和目标状态，结果 removed 报告真实删除结算。",
    returns: "Promise<EntityRemovalResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家返回 PLAYER_REMOVE_FORBIDDEN，实体替换返回 ENTITY_STATE_CHANGED，等待期间维度或状态变化拒绝提交。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:item\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.remove(subject.dimensionId);\n  console.log(result.removed, result.dimensionId);\n}",
  },
  {
    id: "mcpe.Entity.teleport",
    category: "oop",
    side: "both",
    signature: "entity.teleport(position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>",
    description: "在实体当前维度内移动，调用时复制 position。entity.teleport.before/after 提交前重新核对同一原生实例、当前位置及维度，返回实际传送结果。",
    returns: "Promise<EntityTeleportResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家使用 Player.teleport，实体接口的玩家目标返回 PLAYER_TARGET_REQUIRES_PLAYER_API。坐标非法或等待期间实体移动、替换及维度变化会拒绝。 before 取消、20 游戏 tick 超时和生命周期失效沿对应门禁错误返回。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (subject) {\n  const entity = world.entity(subject.id);\n  const result = await entity.teleport({\n    x: subject.position.x + 1, y: subject.position.y, z: subject.position.z\n  });\n  console.log(result.entityId);\n}",
  },
  {
    id: "mcpe.Entity",
    category: "oop",
    side: "both",
    signature:
      "mcpe.world(worldId).entity(entityId): Entity; get(options?): Promise<EntitySnapshot | null>; getAttributes(dimensionId, options?): Promise<EntityAttributesSnapshot>; getAttribute(dimensionId, name, options?): Promise<EntityAttributeSnapshot>; getEquipment(dimensionId, options?): Promise<EntityEquipmentSnapshot>; setEquipmentSlot(dimensionId, slot, item|null, options?): Promise<EntityEquipmentMutationResult>; setAirSupply(dimensionId, airSupply, options?): Promise<EntityAirSupplyMutationResult>; setSitting(dimensionId, sitting, options?): Promise<EntitySittingMutationResult>; setAttribute(dimensionId, name, value, options?): Promise<EntityWriteResult>; setVelocity(dimensionId, velocity, options?): Promise<EntityVelocityMutationResult>; healMob(dimensionId, amount, options?): Promise<EntityHealResult>; setTarget(dimensionId, targetEntityId|null, options?): Promise<EntityTargetMutationResult>; setPersistenceRequired(dimensionId, persistent, options?): Promise<EntityPersistenceRequiredMutationResult>; setLeashHolder(dimensionId, holderEntityId|null, options?: { dropItem?: boolean }): Promise<EntityLeashHolderMutationResult>; setOwner(dimensionId, ownerPlayerId, options?): Promise<EntityOwnerMutationResult>; setItemPickupDelay(dimensionId, ticks, options?): Promise<EntityPickupDelayMutationResult>; setNameTag(dimensionId, name, options?): Promise<EntityWriteResult>; setNameTagVisible(dimensionId, visible, options?): Promise<EntityWriteResult>; setSneaking(dimensionId, sneaking, options?): Promise<EntitySneakingMutationResult>; setSprinting(dimensionId, sprinting, options?): Promise<EntitySprintingMutationResult>; setJumping(dimensionId, jumping, options?): Promise<EntityJumpingMutationResult>; setInvisible(dimensionId, invisible, options?): Promise<EntityInvisibleMutationResult>; setCanPickUpLoot(dimensionId, canPickUpLoot, options?): Promise<EntityCanPickUpLootMutationResult>; markPersistent(dimensionId, options?): Promise<PersistentEntityMutationResult>; setOnFire(dimensionId, seconds, options?): Promise<EntityWriteResult>; remove(dimensionId, options?): Promise<EntityRemovalResult>",
    description:
      "Entity 是冻结的 worldId/entityId 值句柄，只保存标识值，不保留游戏对象指针。Mob/Player 可通过 setSneaking/setSprinting/setInvisible 修改同步状态并使用对应 before/after gate；setJumping 设置可被 AI/JumpControl 覆写的瞬时跳跃意图，不保证物理起跳。setInvisible 还会影响 nameTagVisible，非 Mob 会返回 ENTITY_NOT_MOB。setVelocity 设置有限的每 tick 世界位移向量，每轴绝对值最多 10，并触发可取消 gate；服务端用 SetEntityMotionPacket 同步。setItemPickupDelay 仅服务端 ItemEntity 可用，修改临时拾取倒计时，gate 按实体实际递减累计和计时变更代数复核旧值，该值不写入存档或单独发包。实体快照保留 Mob target、驯服主人、骑乘关系、AgeableMob 年龄与实例生命周期字段，所有 EntityUniqueID 均为字符串值副本。getAttributes/getAttribute 返回所有 Entity 共用 BaseAttributeMap 的值副本，setAttribute 通过 entity.attribute.set.before/after gate 写入有限且位于 min/max 范围内的属性值。remove(dimensionId) 显式要求当前维度，并由 entity.remove.before/after gate 复核目标维度与实体类型后删除。",
    returns: "Entity handle / Promise results",
    thread: "Node -> 游戏队列或游戏 tick -> Node",
    async: "异步 · handle 同步创建，普通宿主调用不支持中断已入队请求",
    errors:
      "工厂或坐标输入无效时同步抛出 TypeError。模组卸载后调用返回 MOD_UNLOADED。世界关闭或标识不匹配时返回 WORLD_NOT_AVAILABLE 或 WORLD_NOT_FOUND。get 遇到已消失实体返回 null，remove/teleport/setNameTag/setNameTagVisible/setOnFire 遇到已消失实体返回 ENTITY_NOT_FOUND。remove 还会校验 dimensionId，拒绝删除 Player，gate 恢复时复核原实体类型；相关错误包括 DIMENSION_NOT_FOUND、ENTITY_DIMENSION_MISMATCH、PLAYER_REMOVE_FORBIDDEN、ENTITY_NOT_AVAILABLE、EVENT_GATE_STATE_CHANGED 和 EVENT_GATE_STALE。setItemPickupDelay 仅接受 ItemEntity，ticks 必须为 0..2147483647 的非负整数，并通过 entity.pickupDelay.set.before/after gate 更新服务器临时延迟，其他错误包括 ITEM_ENTITY_REQUIRED 和 ENTITY_STATE_CHANGED。before gate 取消返回 EVENT_GATE_CANCELED，等待 20 个游戏 tick 后返回 EVENT_GATE_TIMEOUT。",
    example:
      'const { mcpe } = require("@mcpe/api");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [candidate] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (candidate) {\n  const entity = world.entity(candidate.id);\n  const snapshot = await entity.get();\n  if (snapshot) {\n    const tag = await entity.setNameTag(snapshot.dimensionId, "Example Entity");\n    const visible = await entity.setNameTagVisible(snapshot.dimensionId, true);\n    const burning = await entity.setOnFire(snapshot.dimensionId, 5);\n    console.log(tag.current.nameTag, visible.current.nameTagVisible, burning.current.isOnFire);\n    await entity.teleport({ x: 12, y: 65, z: 12 });\n    const removed = await entity.remove(snapshot.dimensionId);\n    console.log(removed.removed, removed.dimensionId);\n  }\n}',
  },
  {
    id: "mcpe.World.spawnEntity",
    category: "oop",
    side: "both",
    signature: "world.spawnEntity(request: Omit<SpawnEntityRequest, 'worldId'>, options?): Promise<EntityMutationResult>",
    description: "通过 World 值句柄生成原版或已登记的自定义实体，worldId 来自当前句柄。request 可显式提供 dimensionId，省略时在门禁前固定当前本地玩家 region 的维度。rotation 设置初始俯仰与水平角，velocity 设置初始每 tick 位移，两者在 addEntity 前应用并进入首次生成包。复用 Game.entity.spawn 的 entity.spawn.before/after、区块与注册快照复核和实际生成结果。 tags 在创建后、addEntity 前应用，按集合合并重复项并持久化，客户端通过已协商 bit17 获取权威值。",
    returns: "Promise<EntityMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · side both",
    errors: "需要 world.write。区块必须已加载且可写，目标y必须位于维度高度内。门禁取消、超时、注册或区块变化和原生创建失败按同一错误契约拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await world.spawnEntity({\n  entityId: "minecraft:pig", dimensionId: "overworld", position: { x: 8, y: 65, z: 8 },\n  rotation: { x: 0, y: 90, z: 0 }, velocity: { x: 0, y: 0.1, z: 0 }\n});\nconsole.log(receipt.entityId, receipt.executedOn, receipt.authoritative);',
  },
  {
    id: "mcpe.World",
    category: "oop",
    side: "both",
    signature:
      "mcpe.world(worldId: WorldId): World; new mcpe.World(worldId: WorldId): World",
    description:
      "创建持有冻结世界标识的 World 值句柄。构造在 Node isolate 同步完成，后续方法通过句柄补入 worldId，由宿主重新检查当前世界与执行侧。读取返回值副本，写入遵循各方法的权限、服务端权威和可取消事件。",
    returns: "World",
    thread: "Node isolate，同步创建值句柄",
    async: "同步构造",
    errors:
      "worldId 为空或不是字符串时同步抛 TypeError。构造不读取游戏状态，后续方法按各自契约检查世界连接、可用性与权限。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = mcpe.world(connection.worldId);\nconsole.log(world.id);",
  },
  {
    id: "mcpe.Commands",
    category: "oop",
    side: "server",
    signature:
      "mcpe.commands.execute(worldId: WorldId, command: string, options?: RequestOptions): Promise<CommandResult>; mcpe.commands.register(declaration: CommandDeclaration, handler: (context: CommandContext) => CommandResult | Promise<CommandResult>, options?: ListenerOptions): RegistrationHandle",
    description:
      "OOP 指令服务门面，复用 Game.command.execute/register。execute 在服务端游戏线程执行，需要 command.execute。register 需要 command.register 并返回本地注册句柄，ready 表示宿主注册结果，unregister() 幂等注销指令；回调异步返回 Node isolate。",
    returns: "Promise<CommandResult> / RegistrationHandle",
    thread: "Node -> 服务端游戏线程或 command callback queue -> Node",
    async: "异步 · server only",
    errors:
      "客户端调用返回 SERVER_ONLY_API。缺少 command.execute 或 command.register 时返回 PERMISSION_NOT_DECLARED。未连接世界、同名指令或注销状态错误分别返回 WORLD_NOT_CONNECTED、COMMAND_NAME_TAKEN、COMMAND_REGISTRATION_NOT_FOUND 或 COMMAND_REGISTRATION_STALE。execute 的 RequestOptions 不取消已入队请求，register 的 ListenerOptions.signal 会触发句柄注销并取消待处理调用。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() !== "server" || !connection.worldId) throw new Error("SERVER_ONLY_API");\nconst registration = mcpe.commands.register(\n  { name: "greet", usage: "s", description: "问候玩家" },\n  async context => ({ success: true, message: `你好，${context.args[0]}` })\n);\nawait registration.ready;\nconst command = await mcpe.commands.execute(connection.worldId, "greet Alex");\nconsole.log(command.success, registration.active);\nawait registration.unregister();',
  },
  {
    id: "mcpe.Compute",
    category: "oop",
    side: "both",
    signature:
      "mcpe.compute: Compute; new mcpe.Compute(): Compute",
    description:
      "创建冻结的计算门面，已有 mcpe.compute 实例可直接使用。它继承 MathApi 的逐方法参数和返回类型。向量与 AABB 运算在当前 Node isolate 同步处理纯值，数值方法异步提交 Compute worker。",
    returns: "Compute",
    thread: "Node isolate，同步创建计算门面",
    async: "同步构造",
    errors:
      "构造无需参数和权限。后续计算方法按各自契约检查有限值、边界、参数数量与数值域。",
    example:
      "const compute = new mcpe.Compute();\nconst direction = compute.vec3Normalize({ x: 0, y: 3, z: 4 });\nconst product = await compute.multiply(2, 3, 4);\nconsole.log(direction, product);",
  },
  {
    id: "mcpe.System",
    category: "oop",
    side: "both",
    signature:
      "mcpe.system.defer(callback: () => void | Promise<void>): void; sleep(milliseconds: number, options?: RequestOptions): Promise<void>; now/monotonic/cpuCount/architecture(): Promise<...>",
    description:
      "OOP Node 调度服务。defer 将回调排入当前 Node isolate 的后续微任务，排队后没有取消句柄；sleep 以毫秒计时且可通过 options.signal 取消。now 返回 Unix 毫秒，monotonic 返回适合测时长的单调毫秒值，cpuCount 与 architecture 返回宿主信息。",
    returns: "void / Promise<void | number | string>",
    thread: "Node isolate / Runtime worker -> Node",
    async: "异步 · both",
    errors:
      "不需要权限。sleep 的 signal 中止时以 ABORTED 拒绝；timeoutMs 当前不控制休眠时长。引擎停止或模组卸载时异步查询按生命周期错误结束。",
    example:
      "mcpe.system.defer(() => console.log(\"下一轮 Node 微任务\"));\nconst controller = new AbortController();\nconst pending = mcpe.system.sleep(1000, { signal: controller.signal });\ncontroller.abort();\ntry { await pending; } catch (error) { console.log(error instanceof Error ? error.message : String(error)); }\nconsole.log(await mcpe.system.monotonic(), await mcpe.system.cpuCount(), await mcpe.system.architecture());",
  },
  {
    id: "mcpe.Player.setInventorySlot",
    category: "oop",
    side: "both",
    signature: "player.setInventorySlot(slot: number, item: ItemDescriptor | null, options?: RequestOptions): Promise<PlayerInventorySlotMutationResult>",
    description: "替换玩家背包或热栏映射后的物品槽，null 清空。支持托管本地和远程玩家，原生 Player 同步会刷新目标库存界面，并向相关观察者发送完整手持装备数据。",
    returns: "Promise<PlayerInventorySlotMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。槽位越界返回 INVENTORY_SLOT_OUT_OF_RANGE。非法命名空间格式返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。堆叠数或辅助值非法返回 ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE。typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家。player.inventory.slot.set.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.setInventorySlot(0, { id: \"minecraft:apple\", count: 8 });\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.selectHotbarSlot",
    category: "oop",
    side: "both",
    signature: "player.selectHotbarSlot(slot: number, options?: RequestOptions): Promise<PlayerHotbarMutationResult>",
    description: "选择玩家活动热栏槽，slot 为 0..8 整数。托管本地和远程玩家共用 Player 同步器，更新目标玩家的选择和观察者手持装备。player.hotbar.select.before/after 可取消和观察实际写入。",
    returns: "Promise<PlayerHotbarMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，槽位越界返回 PLAYER_HOTBAR_SLOT_OUT_OF_RANGE，目标玩家不存在返回 PLAYER_NOT_FOUND。客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。同步器不可用返回 PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。before gate 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT，世界或宿主失效返回 EVENT_GATE_STALE 或 GAME_COMMAND_REJECTED。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.selectHotbarSlot(0);\n  console.log(result);\n}",
  },
  {
    id: "mcpe.Player.setEnchantments",
    category: "oop",
    side: "both",
    signature: "player.setEnchantments(slot: number, enchantments: readonly PlayerEnchantmentInput[], options?: RequestOptions): Promise<PlayerEnchantmentsMutationResult>",
    description: "完整替换槽中物品的原版或动态附魔，空数组清空附魔。玩家句柄必须含稳定 ID，宿主核对原物品的完整 NBT 后一次性写入。托管本地与远程目标沿同一 Player 库存和装备同步路径结算。 句柄需要稳定玩家 ID，空 ID 返回 PLAYER_ID_REQUIRED。",
    returns: "Promise<PlayerEnchantmentsMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  await player.setInventorySlot(9, { id: \"minecraft:diamond_sword\", count: 1 });\n  const result = await player.setEnchantments(9, [{ id: \"minecraft:sharpness\", level: 1 }]);\n  console.log(result);\n}",
  },
  {
    id: "mcpe.Player.giveItem",
    category: "oop",
    side: "both",
    signature: "player.giveItem(item: GiveItemDescriptor, options?: RequestOptions): Promise<PlayerGiveItemMutationResult>",
    description: "将物品按原生堆叠规则尽可能放入可见背包，返回 requested、accepted 和 remainder。托管本地与远程玩家共用库存和手持装备同步，count 使用正安全整数且无额外总数上限。",
    returns: "Promise<PlayerGiveItemMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非法命名空间格式返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。count 不是正安全整数返回 ITEM_COUNT_OUT_OF_RANGE，辅助值非法返回 ITEM_AUX_OUT_OF_RANGE。typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家。player.inventory.item.give.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.giveItem({ id: \"minecraft:apple\", count: 100 });\n  console.log(result.requested, result.accepted, result.remainder);\n}",
  },
  {
    id: "mcpe.Player.setArmorSlot",
    category: "oop",
    side: "both",
    signature: "player.setArmorSlot(slot: number, item: ItemDescriptor | null, options?: RequestOptions): Promise<PlayerArmorSlotMutationResult>",
    description: "替换玩家护甲槽，0..3 依次为头、躯干、腿和脚，null 清空。物品必须可穿戴且匹配槽位。托管本地与远程目标均更新目标护甲界面，并向观察者发送完整护甲数据。",
    returns: "Promise<PlayerArmorSlotMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。槽位越界返回 ARMOR_SLOT_OUT_OF_RANGE，不能穿戴或不匹配槽位返回 ITEM_NOT_VALID_FOR_ARMOR_SLOT。非法命名空间返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。堆叠数或辅助值非法返回 ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE。typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家，服务端同步器不可用返回 PLAYER_INVENTORY_SYNC_UNAVAILABLE。player.armor.slot.set.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject && subject.armorAvailable !== false) {\n  const player = world.player(subject.id);\n  const result = await player.setArmorSlot(0, { id: \"minecraft:diamond_helmet\", count: 1 });\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.linkHotbarSlot",
    category: "oop",
    side: "server",
    signature: "player.linkHotbarSlot(dimensionId: DimensionId, slot: number, inventorySlot: number | null, options?: RequestOptions): Promise<PlayerHotbarLinkMutationResult>",
    description: "将指定玩家的热栏索引重新链接到物理背包槽。slot 必须为 0..8，inventorySlot 为 9..44 的整数或 null（取消链接）。目标物理槽已被其他热栏索引占用时，宿主会交换链接关系。该写入只改变热栏映射，不修改物品堆叠。所有已加载模组均可通过 player.hotbar.link.before/after 观察或取消。Gate 恢复时复核玩家连接与维度、物品使用会话代数、整个热栏快照和目标物品，成功后同步背包及手持装备。 句柄需要稳定玩家 ID，dimensionId 为当前维度。目标物理槽已被其他热栏引用时按原生支持交换两个链接。",
    returns: "Promise<PlayerHotbarLinkMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。热栏索引不在 0..8 返回 PLAYER_HOTBAR_SLOT_OUT_OF_RANGE，物理索引不在 9..44 返回 INVENTORY_SLOT_OUT_OF_RANGE。维度、玩家、可用性和背包错误分别按请求校验返回 DIMENSION_NOT_FOUND、PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE、PLAYER_DIMENSION_MISMATCH、PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。物品使用期间返回 PLAYER_USING_ITEM。Gate 取消、超时或热栏/物品/会话在等待期间改变分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STATE_CHANGED。options 接受 signal/timeoutMs 仅作兼容，不会中断已入队操作，其他字段拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.linkHotbarSlot(subject.dimensionId, 0, 9);\n  console.log(result.changed, result.current);\n}",
  },
  {
    id: "mcpe.Player.swapInventorySlots",
    category: "oop",
    side: "server",
    signature: "player.swapInventorySlots(dimensionId: DimensionId, firstSlot: number, secondSlot: number, options?: RequestOptions): Promise<PlayerInventorySwapMutationResult>",
    description: "交换指定玩家的两个逻辑背包槽。worldId 为当前世界，playerId 必须为非空玩家名或十进制唯一 ID，dimensionId 必须与玩家当前维度一致。firstSlot 与 secondSlot 为 0..44 整数，0..8 按当前热栏链接解析，9..44 直接定位物理背包槽。交换物品时保留 typed NBT，热栏链接保持原值。两个逻辑槽解析到同一物理槽，或两端指向同一物品对象时，成功返回 changed=false。 句柄需要稳定玩家 ID，dimensionId 为当前维度。",
    returns: "Promise<PlayerInventorySwapMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。player.inventory.slots.swap.before/after 对所有模组派发，20 游戏 tick 超时默认拒绝。玩家需存活、区域有效且没有使用物品。未链接热栏槽返回 INVENTORY_HOTBAR_SLOT_UNLINKED，映射无效返回 INVENTORY_HOTBAR_MAPPING_INVALID，正在使用物品返回 PLAYER_USING_ITEM，缺少同步发送器返回 PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。恢复时复核玩家/连接/维度、背包对象、两端物品、热栏、会话/容器代数与权限，变化返回 EVENT_GATE_STATE_CHANGED。实际交换后发送背包与包含完整 userData 的 MobEquipmentPacket。未变化时两个发送标志均为 false。options 仅接受 signal 与有限非负 timeoutMs，作为兼容字段接收，未知字段拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.swapInventorySlots(subject.dimensionId, 9, 10);\n  console.log(result.changed, result.current);\n}",
  },
  {
    id: "mcpe.Player.dropInventoryItem",
    category: "oop",
    side: "server",
    signature: "player.dropInventoryItem(slot: number, count: number, randomly?: boolean, options?: RequestOptions): Promise<PlayerDropInventoryItemResult>",
    description: "服务端从玩家槽位丢弃物品并生成原版 ItemEntity，成功后才扣除背包堆叠并同步。快捷栏逻辑槽 0..8 会映射至 backing slot，物理槽还支持 9..44。dropper 会获得原版 40 tick 拾取延迟。randomly=false 按玩家朝向抛出，true 使用随机方向。所有已加载模组可观察并取消 player.inventory.item.drop.before，恢复时会复核玩家、槽位映射及物品快照。",
    returns: "Promise<PlayerDropInventoryItemResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。slot 必须为 0..44，count 必须是 1..255 的正整数且不超过堆叠数量。错误包括 PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_SNAPSHOT_UNAVAILABLE、PLAYER_TARGET_CHANGED、EVENT_GATE_STATE_CHANGED 和 ITEM_DROP_FAILED。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const inventory = await player.getInventory();\n  const item = inventory.slots.find(slot => slot.slot >= 9 && slot.slot <= 44);\n  if (item) console.log(await player.dropInventoryItem(item.slot, 1, false));\n}",
  },
  {
    id: "mcpe.Player.setPermissions",
    category: "oop",
    side: "server",
    signature: "player.setPermissions(userLevel: 0 | 1 | 2 | 3, options?: RequestOptions): Promise<PlayerPermissionsMutationResult>",
    description: "设置玩家存档中的 user permission level，不修改 globalLevel。0..3 为原版数值等级，2 是默认，3 使原版 super-user 判定成立。服务端通过 ServerPlayer::setPermissions 与 AdventureSettingsPacket 同步。所有已加载模组均可观察和拦截 player.permissions.set.before/after，任一取消、失败或等待中的模组卸载即立即拒绝且只结算一次。恢复执行时复核玩家身份和修改前等级。",
    returns: "Promise<PlayerPermissionsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家不存在返回 PLAYER_NOT_FOUND，越界等级返回 INVALID_PLAYER_WRITE_REQUEST，gate 期间身份或旧等级变化返回 EVENT_GATE_STATE_CHANGED。任一模组取消或失败返回 EVENT_GATE_CANCELED，等待中模组卸载也立即拒绝且不会重复派发 after，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.setPermissions(2);\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.setGlobalPermissions",
    category: "oop",
    side: "server",
    signature: "player.setGlobalPermissions(globalLevel: number, options?: RequestOptions): Promise<PlayerGlobalPermissionsMutationResult>",
    description: "修改指定玩家在当前会话中的原生全局权限数值。playerId 必填，接受玩家名或十进制唯一 ID。globalLevel 为原生 signed int32。远端玩家实际值变化时会发送 AdventureSettingsPacket。原生玩家存档只持久化个人权限。 句柄需要稳定玩家 ID，空 ID 返回 PLAYER_ID_REQUIRED。",
    returns: "Promise<PlayerGlobalPermissionsMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。player.permissions.global.set.before 可取消。等待后复核玩家身份、连接、维度、权限、能力与 AdventureSettings。相同值返回 changed=false。通用 options 为兼容字段。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const current = await player.getPermissions();\n  const result = await player.setGlobalPermissions(current.globalLevel);\n  console.log(result.changed, result.current);\n}",
  },
  {
    id: "mcpe.Player.setRespawnPoint",
    category: "oop",
    side: "server",
    signature: "player.setRespawnPoint(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerRespawnPointMutationResult>",
    description: "为稳定玩家句柄保存个人复活维度和整数位置。dimensionId 支持当前世界已创建的内建或自定义维度，负 y 沿用原生未设置个人坐标语义。原生 setter 保存字段并准备相应区块，后续复活继续遵守床和世界规则。 句柄需要稳定玩家 ID，空 ID 返回 PLAYER_ID_REQUIRED。",
    returns: "Promise<PlayerRespawnPointMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。通过 player.respawnPoint.set.before/after 派发。等待后复核玩家身份、当前维度、旧复活字段、床/睡眠状态和权限。坐标会校验原生预加载的 float/int 转换和半径加减溢出。保留后续原生死亡/床检查规则，不保证实际复活落点。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.setRespawnPoint(subject.dimensionId, {\n    x: Math.floor(subject.position.x), y: Math.floor(subject.position.y), z: Math.floor(subject.position.z)\n  });\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.stopUsingItem",
    category: "oop",
    side: "server",
    signature: "player.stopUsingItem(dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerStopUsingItemResult>",
    description: "停止稳定玩家句柄当前的原生使用会话。dimensionId 显式指定当前维度，options 接收兼容的 signal/timeoutMs。调用原生 stopUsingItem 清理使用物品、计时与标志，并保留地图 aux 回写。空闲时成功返回 stopped=false。门禁复核玩家实例、使用会话代次、完整物品 NBT、热栏和权限，允许自然倒计时继续。",
    returns: "Promise<PlayerStopUsingItemResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。空句柄返回 PLAYER_ID_REQUIRED，未知选项或非法参数返回 INVALID_PLAYER_WRITE_REQUEST。目标、维度、使用会话或完整物品状态变化按 PLAYER_*、ITEM_SNAPSHOT_UNAVAILABLE、HOST_STATE_INCONSISTENT 或 EVENT_GATE_STATE_CHANGED 拒绝。20 游戏 tick 超时拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.stopUsingItem(subject.dimensionId);\n  console.log(result.stopped, result.current);\n}",
  },
  {
    id: "mcpe.Player.releaseUsingItem",
    category: "oop",
    side: "server",
    signature: "player.releaseUsingItem(dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerReleaseUsingItemResult>",
    description: "通过原生 GameMode 释放稳定玩家句柄正在使用的物品。dimensionId 显式指定当前维度，options 为兼容调用选项。保留弓等物品原生释放、消耗和耐久行为，空闲时返回 released=false。门禁复核玩家实例、维度、会话、完整物品 NBT、背包与权限。",
    returns: "Promise<PlayerReleaseUsingItemResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。空句柄返回 PLAYER_ID_REQUIRED，客户端返回 SERVER_ONLY_API。身份或原使用状态变化拒绝，before 取消和20游戏 tick超时返回对应 EVENT_GATE_* 错误。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.releaseUsingItem(subject.dimensionId);\n  console.log(result.released, result.current);\n}",
  },
  {
    id: "mcpe.Player.setRequestedChunkRadius",
    category: "oop",
    side: "server",
    signature: "player.setRequestedChunkRadius(radius: number, options?: RequestOptions): Promise<PlayerChunkRadiusMutationResult>",
    description: "修改显式指定的 ServerPlayer 原生请求区块半径，需 world.write。radius 为 signed int32，按原值写入 requestedChunkRadius。原生有效半径在请求大于 mMaxChunkRadius 时取 mMaxChunkRadius，否则取 max(4, request)。宿主仅额外拒绝实际半径或预加载坐标计算不安全的情况。成功调用原生 setter 更新 chunkSource 并发送 ChunkRadiusUpdatedPacket，后续客户端请求仍可能覆盖本次设置。 仅 ServerPlayer 支持写入，托管本地 LocalPlayer 返回 PLAYER_NOT_SERVER_PLAYER。",
    returns: "Promise<PlayerChunkRadiusMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。player.chunkRadius.requested.set.before/after 对所有模组派发，20 游戏 tick 超时默认拒绝。非 ServerPlayer 返回 PLAYER_NOT_SERVER_PLAYER，无发送器返回 PLAYER_CHUNK_RADIUS_SYNC_UNAVAILABLE，半径算术不安全返回 PLAYER_CHUNK_RADIUS_OUT_OF_RANGE。恢复时复核玩家与连接及完整旧状态。chunkRadiusPacketSent 表示已提交发送。原生客户端收到包后先加 2 再调用 setChunkRadius，两端 getChunkRadius 不保证相同。sourceRadiusBlocks 是块半径。options 只允许 signal 与有限非负 timeoutMs，作为兼容字段接收，未知字段拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nfor (const subject of players) {\n  const player = world.player(subject.id);\n  if (!(await player.getRequestedChunkRadius()).available) continue;\n  const result = await player.setRequestedChunkRadius(8);\n  console.log(result.current);\n  break;\n}",
  },
  {
    id: "mcpe.Player.setExperience",
    category: "oop",
    side: "server",
    signature: "player.setExperience(level: number, progress: number, options?: RequestOptions): Promise<PlayerExperienceMutationResult>",
    description: "精确设置玩家原生等级和经验进度并通知属性监听器。level 为 0..24791 整数，progress 为 [0,1) 有限数。player.experience.set.before 可取消，20 游戏 tick 超时拒绝。提交前比较等级和进度的完整属性、默认值、modifier、delegate 与附加代数，并复核原玩家、连接、维度与区块实例，原生 setter 成功后返回实际 current。",
    returns: "Promise<PlayerExperienceMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。参数无效返回 INVALID_PLAYER_WRITE_REQUEST，原生范围错误返回 PLAYER_EXPERIENCE_OUT_OF_RANGE，玩家不可用/连接变化返回 PLAYER_NOT_AVAILABLE/PLAYER_TARGET_CHANGED，gate 前后经验变化返回 EVENT_GATE_STATE_CHANGED。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.setExperience(3, 0.5);\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.setXpTakeDelay",
    category: "oop",
    side: "server",
    signature: "player.setXpTakeDelay(ticks: number, options?: RequestOptions): Promise<PlayerExperiencePickupDelayResult>",
    description: "设置服务端玩家的经验拾取延迟，ticks 为 0..2147483647 整数，0 立即解除冷却。before 提供建立门禁时的旧值，提交时按玩家实际递减累计和计时变更代数复核。中途改值后恢复相同值、经验球重新设置冷却、等级重置、重载或原玩家和区块变化会拒绝旧请求。延迟保持临时运行期状态，请求值从实际提交时生效。",
    returns: "Promise<PlayerExperiencePickupDelayResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端返回 SERVER_ONLY_API，参数无效返回 INVALID_PLAYER_WRITE_REQUEST，玩家或连接改变返回 PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。区块不可用返回 CHUNK_NOT_LOADED，冷却变更代数或旧态变化返回 EVENT_GATE_STATE_CHANGED。所有已加载模组可取消 player.experience.pickupDelay.set.before，超时等门禁错误按 EVENT_GATE_* 返回。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.setXpTakeDelay(0);\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.addExperience",
    category: "oop",
    side: "both",
    signature: "player.addExperience(amount: number, options?: RequestOptions): Promise<PlayerMutationResult>",
    description: "在游戏 tick 增加玩家经验点。amount 必须是整数，允许范围为 0 到 1000000。客户端调用只修改当前连接 Level 的本地玩家状态，结果包含执行端和 authoritative 标志。before 保存 playerInstanceId，提交前复核同一 Player 实例，玩家 ID 和连接被新实例复用时返回 PLAYER_TARGET_CHANGED。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，超出数值范围返回 PLAYER_EXPERIENCE_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.experience.add.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。普通 RequestOptions.signal/timeoutMs 不会取消已入队操作。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.addExperience(10));\n}",
  },
  {
    id: "mcpe.Player.addLevels",
    category: "oop",
    side: "both",
    signature: "player.addLevels(levels: number, options?: RequestOptions): Promise<PlayerMutationResult>",
    description: "在游戏 tick 增加或扣除玩家经验等级。levels 必须是 -10000 到 10000 之间的整数。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，超出范围返回 PLAYER_LEVELS_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.experience.addLevels.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。客户端执行结果只描述本地 Level。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.addLevels(1));\n}",
  },
  {
    id: "mcpe.Player.setHealth",
    category: "oop",
    side: "both",
    signature: "player.setHealth(health: number, options?: RequestOptions): Promise<PlayerHealthSetResult>",
    description: "在游戏线程设置玩家整数生命值，范围为 0 到目标 maxHealth。before 提供旧整数和实际浮点生命值，提交前复核完整生命属性、默认值、modifier、delegate、附加代数及原玩家、维度与区块。实际提交保留原生 buff 的回血/受伤效果，结果的 current 报告实际 health 与 maxHealth。",
    returns: "Promise<PlayerHealthSetResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，生命值超出范围返回 PLAYER_HEALTH_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.health.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"PLAYER_NOT_FOUND\");\nconst vitals = await player.getVitals();\nconst result = await player.setHealth(vitals.maxHealth);\nconsole.log(result.current.health, result.current.maxHealth);",
  },
  {
    id: "mcpe.Player.heal",
    category: "oop",
    side: "server",
    signature: "player.heal(amount: number, options?: RequestOptions): Promise<PlayerDamageMutationResult>",
    description: "服务端调用原生 Mob::heal 治疗玩家，保留生命属性 buff 与 delegate 及上界裁剪。治疗量为 1..1000000 整数。before 后复核完整生命/吸收属性、装备、效果和伤害变更代数、玩家能力、原实例和区块，允许实际效果与冷却自然倒计时。原生结算可保持生命值不变，结果报告真实 current。",
    returns: "Promise<PlayerDamageMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家找不到返回 PLAYER_NOT_FOUND，不可用/死亡/断连返回 PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。amount 非法返回 INVALID_PLAYER_WRITE_REQUEST。所有已加载模组均可取消 player.health.heal.before，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.heal(4));\n}",
  },
  {
    id: "mcpe.Player.hurt",
    category: "oop",
    side: "server",
    signature: "player.hurt(amount: number, cause?: PlayerDamageCause, options?: RequestOptions): Promise<PlayerDamageMutationResult>",
    description: "服务端调用 Player::hurt(EntityDamageSource(cause), amount)，cause 使用原生类别。before 后复核完整生命/吸收属性、装备 NBT、效果与伤害代数、玩家能力及原实例和区块，允许实际效果与冷却自然倒计时。睡眠床和起身位置也在提交前重验，原生唤醒和头盔耐久效果保留。结果遵循原生免疫、护甲与冷却规则，报告实际生命和 absorption。",
    returns: "Promise<PlayerDamageMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家找不到返回 PLAYER_NOT_FOUND，不可用/死亡/断连返回 PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。amount 必须为 1..1000000 整数，cause 默认 0，取值 0..19 且排除 13。输入错误返回 INVALID_PLAYER_WRITE_REQUEST。所有已加载模组均可取消 player.health.hurt.before，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.hurt(1, 0);\n  console.log(result.current);\n}",
  },
  {
    id: "mcpe.Player.setGameType",
    category: "oop",
    side: "both",
    signature: "player.setGameType(gameType: PlayerGameType, options?: RequestOptions): Promise<PlayerGameTypeMutationResult>",
    description: "在游戏 tick 设置玩家游戏类型。gameType 0 为 Survival、1 为 Creative、2 为 SurvivalViewer、3 为 CreativeViewer。服务端可指定玩家并通过 SetPlayerGameTypePacket 同步。客户端只允许更改本地玩家。",
    returns: "Promise<PlayerGameTypeMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，gameType 非 0..3 返回 INVALID_PLAYER_WRITE_REQUEST，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，trial 模式玩家返回 PLAYER_TRIAL_MODE。恢复执行时旧游戏类型改变返回 EVENT_GATE_STATE_CHANGED。所有已加载模组都会收到 player.gameType.set.before/after，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。普通 RequestOptions.signal/timeoutMs 不取消已入队写入。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.setGameType(0));\n}",
  },
  {
    id: "mcpe.Player.setVitals",
    category: "oop",
    side: "both",
    signature: "player.setVitals(vitals: PlayerVitalsUpdate, options?: RequestOptions): Promise<PlayerMutationResult>",
    description: "在游戏 tick 设置饥饿、饱和度和 exhaustion。对象字段会在 Node 侧复制后提交，饥饿和饱和度范围为 0 到 20，exhaustion 范围为 0 到 4。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，属性不可用返回 PLAYER_VITALS_UNAVAILABLE，值超出范围返回 PLAYER_VITALS_OUT_OF_RANGE。player.vitals.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.setVitals({ hunger: 20, saturation: 5, exhaustion: 0 }));\n}",
  },
  {
    id: "mcpe.Player.addNutrition",
    category: "oop",
    side: "server",
    signature: "player.addNutrition(nutrition: number, saturationModifier: number, options?: RequestOptions): Promise<PlayerVitalsMutationResult>",
    description: "在服务端按原版 eat(nutrition, saturationModifier) 增加玩家饥饿和饱和度，无需消费物品。nutrition 为非负 int32，saturationModifier 为非负有限 float。饱和度增量为 nutrition × saturationModifier × 2 并按当前饥饿上限裁剪。0 nutrition 为空操作。",
    returns: "Promise<PlayerVitalsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。输入或乘积超出 float 范围返回 INVALID_PLAYER_WRITE_REQUEST。目标必须存活，否则返回 PLAYER_NOT_ALIVE。属性不可用返回 PLAYER_VITALS_UNAVAILABLE。所有已加载模组都会收到 player.vitals.nutrition.add.before/after，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.addNutrition(2, 0.6));\n}",
  },
  {
    id: "mcpe.Player.addExhaustion",
    category: "oop",
    side: "server",
    signature: "player.addExhaustion(amount: number, options?: RequestOptions): Promise<PlayerVitalsMutationResult>",
    description: "在服务端通过原版 causeFoodExhaustion 增加玩家 exhaustion。amount 必须为非负有限 float，0 为空操作。创造模式由原版逻辑忽略，累计达到阈值后的饱和度或饥饿消耗由后续游戏 tick 结算。",
    returns: "Promise<PlayerVitalsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。输入不是非负有限 float 返回 INVALID_PLAYER_WRITE_REQUEST。目标必须存活，否则返回 PLAYER_NOT_ALIVE。属性不可用返回 PLAYER_VITALS_UNAVAILABLE。所有已加载模组都会收到 player.vitals.exhaustion.add.before/after，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.addExhaustion(0.5));\n}",
  },
  {
    id: "mcpe.Player.addEffect",
    category: "oop",
    side: "both",
    signature: "player.addEffect(effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, options?: RequestOptions): Promise<PlayerEffectMutationResult>",
    description: "添加或合并玩家原版或动态效果，时长 1..1728000，强度 0..255。before 保存 previous 效果，并复核原玩家/连接/区块、定义、效果代数和实际 tick，允许自然递减与到期。服务端按合并后强度预检属性并调用原生回调，客户端只更新当前 LocalPlayer 效果副本。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。数据瞬时效果可以 applied=true 且没有持续效果项，实际变化由 changed 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<PlayerEffectMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，效果未注册返回 PLAYER_EFFECT_NOT_FOUND，时长或强度超出范围返回 PLAYER_EFFECT_OUT_OF_RANGE。player.effect.add.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:player\", limit: 1 });\nif (subject) {\n  const result = await world.player(subject.id).addEffect(1, 200, 0, true);\n  console.log(result.applied, result.changed, result.instantaneous);\n  console.log(result.previousAttributes, result.currentAttributes);\n}",
  },
  {
    id: "mcpe.Player.removeEffect",
    category: "oop",
    side: "both",
    signature: "player.removeEffect(effectId: EffectIdentifier, options?: RequestOptions): Promise<PlayerEffectMutationResult>",
    description: "移除玩家原版或动态效果，before 后复核原玩家/连接/区块、效果定义、变更代数和实际 tick。服务端预检属性移除并保留原生效果包，客户端只更新当前 LocalPlayer 副本。效果缺失或自然到期仍可成功，current 保留既有玩家回执字段。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。移除操作的 applied 为 false，实际移除或属性变化由 changed 与 current 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<PlayerEffectMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，效果未注册返回 PLAYER_EFFECT_NOT_FOUND，命令无法提交返回 GAME_COMMAND_REJECTED。player.effect.remove.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:player\", limit: 1 });\nif (subject) {\n  const result = await world.player(subject.id).removeEffect(1);\n  console.log(result.applied, result.changed, result.instantaneous);\n  console.log(result.previousAttributes, result.currentAttributes);\n}",
  },
  {
    id: "mcpe.Player.setAbilities",
    category: "oop",
    side: "both",
    signature: "player.setAbilities(abilities: PlayerAbilitiesUpdate, options?: RequestOptions): Promise<PlayerAbilitiesMutationResult>",
    description: "在游戏 tick 设置 flying、mayfly、invulnerable、instabuild、noclip 和 lightning 六个布尔能力。对象字段会在 Node 侧复制后提交。服务端 ServerPlayer 有 packetSender 时会发送 AdventureSettingsPacket，结果 adventureSettingsSent=true。旧协议包只包含 mayfly/noclip 及世界设置，不代表所有字段都已同步或收到客户端确认。",
    returns: "Promise<PlayerAbilitiesMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，flying=true 且 mayfly=false 时返回 PLAYER_ABILITIES_INVALID_COMBINATION。player.abilities.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。客户端执行结果只描述本地 Level。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const current = await player.getAbilities();\n  console.log(await player.setAbilities({\n    flying: false, mayfly: true,\n    invulnerable: current.invulnerable, instabuild: current.instabuild,\n    noclip: current.noclip, lightning: current.lightning\n  }));\n}",
  },
  {
    id: "mcpe.Player.swingArm",
    category: "oop",
    side: "both",
    signature: "player.swingArm(options?: RequestOptions): Promise<PlayerSwingArmMutationResult>",
    description: "调用原版玩家挥手动画。客户端仅允许本地玩家。服务端请求会广播给相关观察者，普通服务端动画包不会强制本地客户端呈现自身视角动画。动画冷却期间调用成功但 started=false。",
    returns: "Promise<PlayerSwingArmMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，死亡玩家返回 PLAYER_NOT_ALIVE。所有已加载模组均可取消 player.arm.swing.before，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const result = await player.swingArm();\n  console.log(result.started);\n}",
  },
  {
    id: "mcpe.Player.sleepAt",
    category: "oop",
    side: "server",
    signature: "player.sleepAt(position: Vec3i, options?: RequestOptions): Promise<PlayerSleepMutationResult>",
    description: "让服务端玩家在其当前维度的床开始睡眠。position 可为完整双格床的头部或脚部，宿主规范化为床头坐标。玩家必须存活、未骑乘、未睡眠且区域有效。不支持睡眠的维度会在前置检查拒绝。player.sleep.start.before/after 会广播给所有已加载模组，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    returns: "Promise<PlayerSleepMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。前置检查错误包括 PLAYER_NOT_FOUND、PLAYER_REGION_UNAVAILABLE、PLAYER_TRIAL_MODE、PLAYER_SLEEP_UNAVAILABLE、BED_NOT_FOUND、BED_INCOMPLETE、BED_OCCUPIED、BED_SLEEP_DIMENSION_UNSUPPORTED、CHUNK_NOT_LOADED 和 BLOCK_POSITION_OUT_OF_RANGE。gate 重放期间身份、维度、床头或两格床 aux 改变会返回 EVENT_GATE_STATE_CHANGED。原版拒绝返回 BED_SLEEP_UNAVAILABLE_NOW、BED_TOO_FAR、BED_UNSAFE 或 PLAYER_SLEEP_UNAVAILABLE。只有实际调用 startSleepInBed 时 after.bedSleepingResult 才为原版枚举 0..5，否则为 null。取消和拒绝通过 Promise 错误返回。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  // 指定位置须为玩家附近已放置且可用的床。\n  console.log(await player.sleepAt({ x: 8, y: 64, z: 8 }));\n}",
  },
  {
    id: "mcpe.Player.wake",
    category: "oop",
    side: "server",
    signature: "player.wake(options?: RequestOptions): Promise<PlayerWakeMutationResult>",
    description: "在服务端唤醒正在睡眠的玩家。省略 playerId、空字符串或 null 时选择当前 Level 的本地玩家，显式玩家标识可用玩家名或 EntityUniqueID 十进制字符串。操作调用原版 stopSleepInBed 更新床占用、重生点与睡眠状态，服务端发送 AnimatePacket。所有已加载模组都可观察并取消 player.sleep.wake.before/after，任一取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<PlayerWakeMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。玩家不存在返回 PLAYER_NOT_FOUND，未睡眠返回 PLAYER_NOT_SLEEPING，区域无效返回 PLAYER_REGION_UNAVAILABLE。恢复执行时身份、维度、床位或睡眠状态改变返回 EVENT_GATE_STATE_CHANGED，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  if ((await player.getSleepStatus()).isSleeping) console.log(await player.wake());\n}",
  },
  {
    id: "mcpe.Player.openContainerAt",
    category: "oop",
    side: "server",
    signature: "player.openContainerAt(position: Vec3i, options?: RequestOptions): Promise<PlayerContainerOpenResult>",
    description: "请求打开目标玩家当前维度的原生容器。position 是已加载方块坐标，目标中心距离最多 8 格。支持箱/陷阱箱（含双箱）、熔炉、酿造台、漏斗、发射器、投掷器、铁砧和附魔台。本地玩家与协商工作台能力的远程玩家可打开经典工作台，远程回执含 workbenchSessionId。协商客户端的工作台食材与产物由服务端计算，界面物品栏用于浏览。本地玩家与已协商自定义容器能力的远程玩家可打开具有 1..54 个原生槽位的自定义方块容器。远程界面只发送来源侧、槽号和数量，服务端按玩家实例、容器世代、库存修订、方块实体实例和槽位旧值验证后转移，并同步完整状态。回执 openRequested=true 表示请求已提交，本地 UI 可能延后设置 manager。",
    returns: "Promise<PlayerContainerOpenResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。错误包括 PLAYER_CONTAINER_UNAVAILABLE、PLAYER_NOT_AVAILABLE、PLAYER_CONTAINER_TOO_FAR、PLAYER_CONTAINER_PROTOCOL_UNSUPPORTED、PLAYER_CONTAINER_UNSUPPORTED_BLOCK、PLAYER_CONTAINER_BLOCK_ENTITY_NOT_FOUND、PLAYER_CONTAINER_BLOCKED、PLAYER_CONTAINER_OPEN_FAILED、CHUNK_NOT_LOADED 和 BLOCK_POSITION_OUT_OF_RANGE。远程工作台和自定义容器各需客户端协商对应能力。所有已加载模组可取消 player.container.open.before，gate 后复核目标身份、维度、容器世代、区块、方块和方块实体。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  // 指定位置须为玩家附近已有的容器或工作台。\n  console.log(await player.openContainerAt({ x: 8, y: 64, z: 8 }));\n}",
  },
  {
    id: "mcpe.Player.closeContainer",
    category: "oop",
    side: "server",
    signature: "player.closeContainer(options?: RequestOptions): Promise<PlayerContainerCloseResult>",
    description: "请求关闭服务端玩家当前原生容器或协商工作台会话。player.container.close.before/after 带 containerId、containerType 和十进制字符串 containerGeneration，工作台另含 workbenchSessionId。恢复时复核玩家身份与原容器或会话，迟到的关闭请求无法关闭新工作台。成功回执 closeRequested=true，current.open 表示回执时的活动状态。远程服务端会关闭模型或会话并发送关闭包。",
    returns: "Promise<PlayerContainerCloseResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API，未打开容器返回 PLAYER_CONTAINER_NOT_OPEN，玩家不存在返回 PLAYER_NOT_FOUND，gate 期间容器或身份改变返回 EVENT_GATE_STATE_CHANGED。单机顶层界面与容器不匹配时返回 PLAYER_CONTAINER_SCREEN_UNAVAILABLE。所有已加载模组都可取消 before，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  if ((await player.getOpenContainer()).open) console.log(await player.closeContainer());\n}",
  },
  {
    id: "mcpe.Player.sendMessage",
    category: "oop",
    side: "both",
    signature: "player.sendMessage(text: string, options?: RequestOptions): Promise<void>",
    description: "通过宿主向目标玩家发送普通消息。服务端主机使用回环，已加载远程玩家使用原版 Raw TextPacket，客户端仅允许本地玩家。playerId 接受玩家名或 EntityUniqueID，省略/null/空字符串使用本地玩家。所有已加载模组可观察并取消 player.message.send.before，gate 后重新校验目标唯一 ID、Player 实例代次与连接。相同名称、ID 和连接被新实例复用时返回 PLAYER_TARGET_CHANGED。",
    returns: "Promise<void>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。文本须非空且不含 NUL，无效返回 INVALID_MESSAGE_TEXT，UTF-8 超过 32768 字节返回 MESSAGE_TOO_LARGE。目标不可用返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED，本地 GUI 不可用返回 UI_UNAVAILABLE。取消/超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  await player.sendMessage(\"任务完成\");\n}",
  },
  {
    id: "mcpe.Player.teleport",
    category: "oop",
    side: "both",
    signature: "player.teleport(position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>",
    description: "在玩家当前维度内传送，调用时复制目标位置。player.teleport.before/after 提交前复核同一玩家实例、唯一 ID、连接、当前位置和维度，返回真实结果。",
    returns: "Promise<EntityTeleportResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。玩家离线返回 PLAYER_NOT_FOUND，实例或连接被替换返回 PLAYER_TARGET_CHANGED 或 ENTITY_STATE_CHANGED，等待期间位置或维度改变拒绝。非法坐标返回 POSITION_OUT_OF_RANGE。客户端结果描述当前连接的本地副本。 模组 before 门禁保存并重验 Player 实例代次，同 ID 和连接下的新实例返回 PLAYER_TARGET_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.teleport({\n    x: subject.position.x + 1, y: subject.position.y, z: subject.position.z\n  }));\n}",
  },
  {
    id: "mcpe.Player.remove",
    category: "oop",
    side: "both",
    signature: "player.remove(dimensionId: DimensionId, options?: RequestOptions): Promise<never>",
    description: "Player 的覆盖方法始终拒绝删除玩家。稳定玩家句柄返回 PLAYER_REMOVE_FORBIDDEN，空 ID 的本地占位句柄返回 PLAYER_ID_REQUIRED。",
    returns: "Promise<never>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "返回 Promise<never>。PLAYER_REMOVE_FORBIDDEN、PLAYER_ID_REQUIRED 或 MOD_UNLOADED 会拒绝 Promise。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  try {\n    await player.remove(subject.dimensionId);\n  } catch (error) {\n    console.log(error instanceof Error ? error.message : String(error));\n  }\n}",
  },
  {
    id: "mcpe.Player.position",
    category: "oop",
    side: "both",
    signature: "player.position(options?: RequestOptions): Promise<PlayerPositionSnapshot>",
    description: "读取指定玩家或本地玩家的位置，返回独立的数值对象。省略 playerId 或传入空字符串时由游戏线程选择 Level::getLocalPlayer()。",
    returns: "Promise<PlayerPositionSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。省略或传入空 playerId 时读取当前实例的本地玩家，服务端无本地玩家或指定玩家离开世界时返回 PLAYER_NOT_FOUND。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.position());\n}",
  },
  {
    id: "mcpe.Player.getInventory",
    category: "oop",
    side: "both",
    signature: "player.getInventory(options?: RequestOptions): Promise<PlayerInventorySnapshot>",
    description: "读取指定玩家背包的值快照，不暴露 Inventory 或 ItemInstance 指针。slots 只包含非空物品，每个槽位以 slot、命名空间 id、count、aux 和可选 userData 扁平表示。自定义物品原生实例化处于部分接入阶段，客户端和服务端必须运行兼容的模组引擎并注册一致定义。",
    returns: "Promise<PlayerInventorySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。未找到玩家或背包时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地数据，不能表示远程服务端状态。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getInventory());\n}",
  },
  {
    id: "mcpe.Player.getHotbar",
    category: "oop",
    side: "both",
    signature: "player.getHotbar(options?: RequestOptions): Promise<PlayerHotbarSnapshot>",
    description: "在游戏线程读取完整热栏映射与实际手持物品。slots 正常固定 9 项，包含空槽与未链接槽。每项 slot 是热栏索引，inventorySlot 是链接的物理背包索引，原生 -1 未链接时为 null。已链接但物理槽为空时保留 inventorySlot，item 为 null。有效背包索引按当前 Inventory 容量校验，不能假定上界为 44。selectedSlot 是选中热栏索引，selectedInventorySlot 是对应物理槽。selectedItem 来自 Player::getSelectedItem()，selectionSuppressed=true 时为 null，而 slots 中原始链接物品不受抑制。无写入事件，返回跨线程值副本与 observedOn/authoritative。",
    returns: "Promise<PlayerHotbarSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。参数格式错误返回 INVALID_GAME_READ_REQUEST，玩家不存在返回 PLAYER_NOT_FOUND，客户端显式指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，背包缺失返回 PLAYER_INVENTORY_UNAVAILABLE。选中槽、链接越界或热栏数量不一致返回 HOST_STATE_INCONSISTENT。普通 signal/timeoutMs 不取消已入队读取。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getHotbar());\n}",
  },
  {
    id: "mcpe.Player.getArmor",
    category: "oop",
    side: "both",
    signature: "player.getArmor(options?: RequestOptions): Promise<PlayerArmorSnapshot>",
    description: "读取玩家护甲的只读值快照。slots 固定按头部、躯干、腿部、脚部排列，空装备位置为 null。非空条目使用 slot、命名空间 id、count、aux 和可选 userData 扁平表示。",
    returns: "Promise<PlayerArmorSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。未找到玩家或护甲数据时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地数据，不能表示远程服务端状态。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject && subject.armorAvailable !== false) {\n  const player = world.player(subject.id);\n  console.log(await player.getArmor());\n}",
  },
  {
    id: "mcpe.Player.getExperience",
    category: "oop",
    side: "both",
    signature: "player.getExperience(options?: RequestOptions): Promise<PlayerExperienceSnapshot>",
    description: "在游戏线程读取玩家经验等级、当前等级进度、升级所需经验与拾取延迟的数值副本，不暴露玩家指针。",
    returns: "Promise<PlayerExperienceSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getExperience());\n}",
  },
  {
    id: "mcpe.Player.getExperienceReward",
    category: "oop",
    side: "both",
    signature: "player.getExperienceReward(options?: RequestOptions): Promise<PlayerExperienceRewardSnapshot>",
    description: "直接读取 Player::getExperienceReward() 原生死亡经验奖励值，不从等级和进度重新计算，也不修改玩家状态。客户端只读取本地玩家。",
    returns: "Promise<PlayerExperienceRewardSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getExperienceReward());\n}",
  },
  {
    id: "mcpe.Player.hasResource",
    category: "oop",
    side: "both",
    signature: "player.hasResource(resourceId: ItemIdentifier, options?: RequestOptions): Promise<PlayerHasResourceSnapshot>",
    description: "查询玩家背包中是否存在指定命名空间物品资源 ID。当前宿主按资源 ID 扫描背包值副本，客户端只读取本地玩家。",
    returns: "Promise<PlayerHasResourceSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "参数错误返回 INVALID_GAME_READ_REQUEST，世界未连接/不匹配返回 WORLD_NOT_CONNECTED/WORLD_NOT_FOUND，玩家不存在返回 PLAYER_NOT_FOUND。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.hasResource(\"minecraft:stone\"));\n}",
  },
  {
    id: "mcpe.Player.getVitals",
    category: "oop",
    side: "both",
    signature: "player.getVitals(options?: RequestOptions): Promise<PlayerVitalsSnapshot>",
    description: "在游戏线程读取玩家整数生命值与最大生命值，以及浮点饥饿值、饱和度和 exhaustion，返回可安全跨线程传递的数值快照。",
    returns: "Promise<PlayerVitalsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND，玩家属性快照不可用时返回 PLAYER_VITALS_UNAVAILABLE。客户端仅读取当前连接 Level 的本地状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getVitals());\n}",
  },
  {
    id: "mcpe.Player.getHurtStatus",
    category: "oop",
    side: "both",
    signature: "player.getHurtStatus(options?: RequestOptions): Promise<PlayerHurtStatusSnapshot>",
    description: "读取玩家 Mob/Entity 受伤计时、伤害冷却、最近伤害值、受伤前生命值和攻击计时的原生字段副本。客户端只能读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerHurtStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。普通 signal/timeoutMs 不取消已入队读取。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getHurtStatus());\n}",
  },
  {
    id: "mcpe.Player.getGameType",
    category: "oop",
    side: "both",
    signature: "player.getGameType(options?: RequestOptions): Promise<PlayerGameTypeSnapshot>",
    description: "读取原生游戏类型数值、survival/creative 映射与 viewer 标志。保留 0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer 的 numericId，并单独返回 viewer。未定义或未知类型的 gameMode 为 null。客户端只可读取本地玩家。",
    returns: "Promise<PlayerGameTypeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。请求执行前复核宿主和世界代数。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getGameType());\n}",
  },
  {
    id: "mcpe.Player.getChunkRadius",
    category: "oop",
    side: "both",
    signature: "player.getChunkRadius(options?: RequestOptions): Promise<PlayerChunkRadiusSnapshot>",
    description: "读取 Player::getChunkRadius() 原生请求值，不裁剪到协议建议范围。返回服务端/客户端本地观察标志和玩家身份副本，客户端只允许本地玩家。",
    returns: "Promise<PlayerChunkRadiusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。普通请求选项不取消已入队读取。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getChunkRadius());\n}",
  },
  {
    id: "mcpe.Player.getRequestedChunkRadius",
    category: "oop",
    side: "both",
    signature: "player.getRequestedChunkRadius(options?: RequestOptions): Promise<PlayerRequestedChunkRadiusSnapshot>",
    description: "读取 ServerPlayer::getRequestedChunkRadius() 原始请求值。客户端本地玩家或非 ServerPlayer 返回 available=false、requestedChunkRadius=null。它表示请求值，不等同 getChunkRadius 的有效视距。",
    returns: "Promise<PlayerRequestedChunkRadiusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getRequestedChunkRadius());\n}",
  },
  {
    id: "mcpe.Player.getMaxChunkRadius",
    category: "oop",
    side: "both",
    signature: "player.getMaxChunkRadius(options?: RequestOptions): Promise<PlayerMaxChunkRadiusSnapshot>",
    description: "读取 ServerPlayer 的原生最大区块半径字段，用于解释请求区块半径与有效半径之间的服务器限制。",
    returns: "Promise<PlayerMaxChunkRadiusSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · side both",
    errors: "非 ServerPlayer 返回 available=false 与 null。需要 world.read 且必须连接目标世界。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getMaxChunkRadius());\n}",
  },
  {
    id: "mcpe.Player.getViewBlockRadius",
    category: "oop",
    side: "client",
    signature: "player.getViewBlockRadius(options?: RequestOptions): Promise<PlayerViewBlockRadiusSnapshot>",
    description: "仅对 LocalPlayer 读取原生 getViewBlockRadius 世界方块半径。该值是块数，不是 chunk 数。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerViewBlockRadiusSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "非 LocalPlayer 返回 available=false 与 null。需要 world.read 且必须连接当前世界。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.getViewBlockRadius());",
  },
  {
    id: "mcpe.Player.isAutoJumpEnabled",
    category: "oop",
    side: "client",
    signature: "player.isAutoJumpEnabled(options?: RequestOptions): Promise<PlayerAutoJumpSnapshot>",
    description: "仅对 LocalPlayer 直接读取 isAutoJumpEnabled 原生输入状态。服务端及非本地 Player 返回 unavailable/null。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerAutoJumpSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "需要 world.read。没有 LocalPlayer 时返回 available=false、isAutoJumpEnabled=null。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.isAutoJumpEnabled());",
  },
  {
    id: "mcpe.Player.supportsNamespacedContainerData",
    category: "oop",
    side: "both",
    signature: "player.supportsNamespacedContainerData(options?: RequestOptions): Promise<PlayerNamespacedContainerDataSnapshot>",
    description: "读取 ServerPlayer 是否协商支持 namespaced container data 扩展包。该标志决定服务端是否向玩家发送命名空间容器附加数据包。",
    returns: "Promise<PlayerNamespacedContainerDataSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · side both",
    errors: "非 ServerPlayer 返回 available=false 与 null。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.supportsNamespacedContainerData());\n}",
  },
  {
    id: "mcpe.Player.isWaitingForSpawn",
    category: "oop",
    side: "both",
    signature: "player.isWaitingForSpawn(options?: RequestOptions): Promise<PlayerWaitingForSpawnSnapshot>",
    description: "读取 ServerPlayer 的 mWaitingForSpawn 原生状态。其他玩家类型返回 available=false、isWaitingForSpawn=null，不把客户端 loading 状态转译成该字段。",
    returns: "Promise<PlayerWaitingForSpawnSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isWaitingForSpawn());\n}",
  },
  {
    id: "mcpe.Player.getLoadingState",
    category: "oop",
    side: "client",
    signature: "player.getLoadingState(options?: RequestOptions): Promise<PlayerLoadingStateSnapshot>",
    description: "只读取 LocalPlayer::getLoadingState() 原生状态。仅 LocalPlayer 返回 available=true 和整数 loadingState，其他 Player 类型返回 available=false、loadingState=null，不把 ServerPlayer 状态转换成客户端 loading 值。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerLoadingStateSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND。客户端指定非本地玩家返回 PLAYER_TARGET_NOT_LOCAL。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.getLoadingState());",
  },
  {
    id: "mcpe.Player.getGameModeString",
    category: "oop",
    side: "client",
    signature: "player.getGameModeString(options?: RequestOptions): Promise<PlayerGameModeStringSnapshot>",
    description: "仅对 LocalPlayer 读取客户端原生游戏模式显示字符串，返回 flat、creative 或 survival。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerGameModeStringSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "非 LocalPlayer 返回 available=false 与 null。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.getGameModeString());",
  },
  {
    id: "mcpe.Player.getPreloadingProgress",
    category: "oop",
    side: "client",
    signature: "player.getPreloadingProgress(options?: RequestOptions): Promise<PlayerPreloadingProgressSnapshot>",
    description: "读取 LocalPlayer 的原生预加载进度 float。worldId 为当前世界。playerId 省略或 null 时选本地玩家，显式字符串选稳定玩家标识。结果不夹取为百分比，不重新计算。非 LocalPlayer 返回 available=false、preloadingProgress=null。options 为兼容调用选项。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerPreloadingProgressSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND。客户端指定非本地玩家返回 PLAYER_TARGET_NOT_LOCAL。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.getPreloadingProgress());",
  },
  {
    id: "mcpe.Player.getJumpRidingScale",
    category: "oop",
    side: "client",
    signature: "player.getJumpRidingScale(options?: RequestOptions): Promise<PlayerJumpRidingScaleSnapshot>",
    description: "读取 LocalPlayer 的原生骑乘跳跃蓄力 float。worldId 为当前世界，playerId 省略或 null 时选本地玩家。不附加骑乘条件、不夹取和重算。其他 Player 类型返回 available=false、jumpRidingScale=null。options 为兼容调用选项。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerJumpRidingScaleSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND。客户端仅允许读取本地玩家。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "if (!await Runtime.hasClientSurface()) throw new Error(\"CLIENT_ONLY_API\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconsole.log(await player.getJumpRidingScale());",
  },
  {
    id: "mcpe.Player.isEntityRelevant",
    category: "oop",
    side: "server",
    signature: "player.isEntityRelevant(entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerEntityRelevantSnapshot>",
    description: "直接调用 ServerPlayer::isEntityRelevant(Entity)。只有 ServerPlayer 的实体跟踪集合提供 available=true 与 relevant 布尔值。其他 Player 类型返回 available=false、relevant=null。entityType 为命名空间实体类型字符串。",
    returns: "Promise<PlayerEntityRelevantSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。playerId 必须显式指定，目标玩家或实体不存在返回 PLAYER_NOT_FOUND/ENTITY_NOT_FOUND，实体维度不匹配返回 ENTITY_DIMENSION_MISMATCH，维度无效返回 DIMENSION_NOT_FOUND。客户端调用返回 SERVER_ONLY_API。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const candidates = await world.queryEntities({ type: \"minecraft:zombie\", limit: 16 });\n  const target = candidates.find(entity => entity.dimensionId === subject.dimensionId);\n  if (target) console.log(await player.isEntityRelevant(target.id, target.dimensionId));\n}",
  },
  {
    id: "mcpe.Player.isPositionRelevant",
    category: "oop",
    side: "server",
    signature: "player.isPositionRelevant(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerPositionRelevantSnapshot>",
    description: "直接调用 ServerPlayer::isPositionRelevant 判断方块位置是否位于该服务端玩家的跟踪区域。",
    returns: "Promise<PlayerPositionRelevantSnapshot>",
    thread: "Node -> 服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors: "playerId 必须指向有效 ServerPlayer。维度或位置无效、玩家不在有效 region 时返回对应世界、坐标或玩家错误。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isPositionRelevant(subject.dimensionId, {\n    x: Math.floor(subject.position.x), y: Math.floor(subject.position.y), z: Math.floor(subject.position.z)\n  }));\n}",
  },
  {
    id: "mcpe.Player.getEnchantmentSeed",
    category: "oop",
    side: "both",
    signature: "player.getEnchantmentSeed(options?: RequestOptions): Promise<PlayerEnchantmentSeedSnapshot>",
    description: "读取 Player::getEnchantmentSeed() 原生整数快照，不设置种子、不消耗共享 RNG，也不预抽或改变后续附魔结果。客户端与服务端的 seed 视角可能不同。",
    returns: "Promise<PlayerEnchantmentSeedSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getEnchantmentSeed());\n}",
  },
  {
    id: "mcpe.Player.isBouncing",
    category: "oop",
    side: "both",
    signature: "player.isBouncing(options?: RequestOptions): Promise<PlayerBouncingSnapshot>",
    description: "直接读取 Player::isBouncing() 原生条件（bounceBlock 不等于 FullBlock::AIR），不从 onGround 或 velocity 推算。客户端只允许本地玩家。",
    returns: "Promise<PlayerBouncingSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isBouncing());\n}",
  },
  {
    id: "mcpe.Player.canUseCarriedItemWhileMoving",
    category: "oop",
    side: "both",
    signature: "player.canUseCarriedItemWhileMoving(options?: RequestOptions): Promise<PlayerMovingItemUseSnapshot>",
    description: "直接读取 Player::canUseCarriedItemWhileMoving() 原生谓词。当前手持物品为弓或带 FoodItemComponent 时按原生逻辑判断。API 不从物品快照重新推导。客户端只允许本地玩家。",
    returns: "Promise<PlayerMovingItemUseSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.canUseCarriedItemWhileMoving());\n}",
  },
  {
    id: "mcpe.Player.isHungry",
    category: "oop",
    side: "both",
    signature: "player.isHungry(options?: RequestOptions): Promise<PlayerHungrySnapshot>",
    description: "直接调用 Player::isHungry() 读取原生饥饿布尔值，不由 API 层从 hunger 属性重新推导。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerHungrySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isHungry());\n}",
  },
  {
    id: "mcpe.Player.isHurt",
    category: "oop",
    side: "both",
    signature: "player.isHurt(options?: RequestOptions): Promise<PlayerHurtSnapshot>",
    description: "直接读取 Player::isHurt() 原生状态。此谓词表示玩家存活且当前生命低于最大生命，不表示伤害动画计时。客户端只读取本地玩家。",
    returns: "Promise<PlayerHurtSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isHurt());\n}",
  },
  {
    id: "mcpe.Player.isHiddenFrom",
    category: "oop",
    side: "both",
    signature: "player.isHiddenFrom(entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerHiddenFromSnapshot>",
    description: "在游戏线程解析指定 Mob 并调用 Player::isHiddenFrom(*mob)。服务端与客户端本地判断只代表各自视角。保留原生对 skeleton/zombie/creeper 头部物品与 aux 的特殊规则，不支持的 Mob 类型会返回原生 false。",
    returns: "Promise<PlayerHiddenFromSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，目标 ID 错误返回 INVALID_ENTITY_ID，目标不存在返回 ENTITY_NOT_FOUND，目标非 Mob 返回 ENTITY_NOT_MOB，维度无效/不匹配及目标不可用返回对应 ENTITY_* 错误。客户端仅允许本地玩家。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const candidates = await world.queryEntities({ type: \"minecraft:cow\", limit: 16 });\n  const target = candidates.find(entity => entity.dimensionId === subject.dimensionId);\n  if (target) console.log(await player.isHiddenFrom(target.id, target.dimensionId));\n}",
  },
  {
    id: "mcpe.Player.isInTrialMode",
    category: "oop",
    side: "both",
    signature: "player.isInTrialMode(options?: RequestOptions): Promise<PlayerTrialModeSnapshot>",
    description: "直接调用 Player::isInTrialMode()。客户端 LocalPlayer 读取 GameMode 的 trial 状态。服务端沿用原生 Player 基类结果。客户端只读取本地玩家。",
    returns: "Promise<PlayerTrialModeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isInTrialMode());\n}",
  },
  {
    id: "mcpe.Player.isInCreativeMode",
    category: "oop",
    side: "both",
    signature: "player.isInCreativeMode(options?: RequestOptions): Promise<PlayerCreativeModeSnapshot>",
    description: "直接调用 Player::isInCreativeMode() 原生谓词，不从 getGameType numericId 重新映射。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerCreativeModeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.isInCreativeMode());\n}",
  },
  {
    id: "mcpe.Player.canStartSleepInBed",
    category: "oop",
    side: "both",
    signature: "player.canStartSleepInBed(options?: RequestOptions): Promise<PlayerCanStartSleepSnapshot>",
    description: "直接调用 Player::canStartSleepInBed() 原生谓词，不从睡眠状态、天气或床位快照自行推导。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerCanStartSleepSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.canStartSleepInBed());\n}",
  },
  {
    id: "mcpe.Player.getEffects",
    category: "oop",
    side: "both",
    signature: "player.getEffects(options?: RequestOptions): Promise<PlayerEffectsSnapshot>",
    description: "在游戏线程读取玩家有效状态效果的标量/字符串副本，不暴露 MobEffectInstance 指针。过滤 ID 0 sentinel、越界或未注册效果，以及 duration 小于等于 0 的已结束效果。每项同时返回数值 id 和稳定命名空间 resourceId，descriptionId 是未本地化的稳定描述键。",
    returns: "Promise<PlayerEffectsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getEffects());\n}",
  },
  {
    id: "mcpe.Player.getSleepStatus",
    category: "oop",
    side: "both",
    signature: "player.getSleepStatus(options?: RequestOptions): Promise<PlayerSleepStatusSnapshot>",
    description: "在游戏线程读取玩家睡眠标志、原始计数器与已睡够标志。sleepingLongEnough 精确等价于 isSleeping 且 sleepTimer 大于 99。睡眠中 sleepDimensionId 是当前维度原版整数，sleepBedPosition 是 Player::bedPosition 的整数坐标值副本。未睡眠时两者均为 null，不回退到个人重生点。停止睡眠后 sleepTimer 可能按底层 resetTimer 规则保留 100，判断当前睡眠状态应结合 isSleeping。",
    returns: "Promise<PlayerSleepStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getSleepStatus());\n}",
  },
  {
    id: "mcpe.Player.getProfile",
    category: "oop",
    side: "both",
    signature: "player.getProfile(options?: RequestOptions): Promise<PlayerProfileSnapshot>",
    description: "在游戏线程复制玩家名称、分数、原始游戏类型和观察者状态。gameType 保留 -1 未定义、0 生存、1 创造、2 生存观察者、3 创造观察者的原生枚举值。",
    returns: "Promise<PlayerProfileSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getProfile());\n}",
  },
  {
    id: "mcpe.Player.getRespawnPoint",
    category: "oop",
    side: "both",
    signature: "player.getRespawnPoint(options?: RequestOptions): Promise<PlayerRespawnPointSnapshot>",
    description: "读取玩家个人重生点的值副本。dimensionId 为原生维度数值，0 为主世界、1 为下界、2 为未定义，自定义维度保留当前世界的数值。没有个人重生点时 position 为 null。",
    returns: "Promise<PlayerRespawnPointSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端读取当前连接 Level 中的本地玩家状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getRespawnPoint());\n}",
  },
  {
    id: "mcpe.Player.getItemUseStatus",
    category: "oop",
    side: "both",
    signature: "player.getItemUseStatus(options?: RequestOptions): Promise<PlayerItemUseStatusSnapshot>",
    description: "读取玩家当前物品使用状态的值副本。using=false 时 item 为 null，totalDuration、usedTicks、remainingTicks 都为 0。非空 item 是含命名空间 id、count、aux 和可选 userData 的扁平物品快照。",
    returns: "Promise<PlayerItemUseStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND，使用标志与物品实例不一致时返回 HOST_STATE_INCONSISTENT。客户端读取当前连接 Level 的本地玩家状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getItemUseStatus());\n}",
  },
  {
    id: "mcpe.Player.getAbilities",
    category: "oop",
    side: "both",
    signature: "player.getAbilities(options?: RequestOptions): Promise<PlayerAbilitiesSnapshot>",
    description: "读取 Player::abilities 的六个布尔字段值副本。需要修改时可调用 Game.player.setAbilities，该方法仍需 world.write。",
    returns: "Promise<PlayerAbilitiesSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端读取当前连接 Level 的本地玩家状态。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getAbilities());\n}",
  },
  {
    id: "mcpe.Player.getOpenContainer",
    category: "oop",
    side: "both",
    signature: "player.getOpenContainer(options?: RequestOptions): Promise<PlayerOpenContainerSnapshot>",
    description: "读取玩家当前打开的原生容器或协商工作台会话。容器的 items 按原生模型顺序排列。活动工作台返回 open=true、containerType=1、containerId=null、items=[]，并提供 workbenchSessionId 与 workbenchPosition。客户端只允许读取本地玩家。",
    returns: "Promise<PlayerOpenContainerSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。普通宿主请求的 signal/timeoutMs 不会中止已入队操作。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getOpenContainer());\n}",
  },
  {
    id: "mcpe.Player.canOpenContainerScreen",
    category: "oop",
    side: "both",
    signature: "player.canOpenContainerScreen(options?: RequestOptions): Promise<PlayerCanOpenContainerScreenSnapshot>",
    description: "直接调用 Player::canOpenContainerScreen()，保留原生骑乘已驯服 Equine 与 containerManager 判定，不从 getOpenContainer 结果反推。客户端只读取本地玩家。",
    returns: "Promise<PlayerCanOpenContainerScreenSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.canOpenContainerScreen());\n}",
  },
  {
    id: "mcpe.Player.getPermissions",
    category: "oop",
    side: "both",
    signature: "player.getPermissions(options?: RequestOptions): Promise<PlayerPermissionsSnapshot>",
    description: "读取玩家 userLevel 与 globalLevel 原版整数等级，不做名称映射。客户端只允许读取本地玩家。",
    returns: "Promise<PlayerPermissionsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  console.log(await player.getPermissions());\n}",
  },
  {
    id: "mcpe.Player.getEnchantments",
    category: "oop",
    side: "both",
    signature: "player.getEnchantments(slot: number, options?: RequestOptions): Promise<PlayerEnchantmentsSnapshot>",
    description: "读取指定玩家背包槽位上的原版或动态附魔快照。槽位允许 0..44，返回命名空间 itemId、enchantments、observedOn、authoritative、tick 和 revision。附魔 ID 为 minecraft:<name> 或模组命名空间资源 ID。动态定义双方需兼容，旧 ShortTag NBT 仍可读。 句柄需要稳定玩家 ID，空 ID 返回 PLAYER_ID_REQUIRED。",
    returns: "Promise<PlayerEnchantmentsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。槽位越界返回 INVENTORY_SLOT_OUT_OF_RANGE，玩家不存在返回 PLAYER_NOT_FOUND，附魔表未初始化返回 ENCHANTMENTS_UNAVAILABLE，物品对象无效返回 ITEM_NOT_FOUND。客户端只读取当前连接 Level 的本地状态。 背包历史物品未解析时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 保存并等待兼容定义恢复。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst players = await world.queryEntities({ type: \"minecraft:player\", limit: 256 });\nconst subject = players[0];\nif (subject) {\n  const player = world.player(subject.id);\n  const inventory = await player.getInventory();\n  const item = inventory.slots.find(slot => slot.slot >= 9 && slot.slot <= 44);\n  if (item) console.log(await player.getEnchantments(item.slot));\n}",
  },
  {
    id: "mcpe.Player.get",
    category: "oop",
    side: "both",
    signature: "player.get(options?: RequestOptions): Promise<EntitySnapshot | null>",
    description: "读取玩家句柄的完整实体快照。显式玩家名或唯一 ID 在游戏线程重新解析，空 ID 句柄使用当前执行侧的本机玩家。本地集成服返回权威 ServerPlayer 的值快照，客户端读取本机副本。目标缺失或当前不可用时返回 null。",
    returns: "Promise<EntitySnapshot | null>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。没有本机玩家、显式玩家已消失、已移除或 region 不可用时返回 null。客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，模组卸载后以 MOD_UNLOADED 拒绝。",
    example: "const player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await player.get();\nif (snapshot) console.log(snapshot.id, snapshot.nameTag, snapshot.position);",
  },
  {
    id: "mcpe.Player",
    category: "oop",
    side: "both",
    signature:
      "mcpe.world(worldId).player(playerId?).position(options?): Promise<Vec3>; sendMessage(text, options?): Promise<void>; addExperience/addLevels/setExperience/setXpTakeDelay/setHealth(...); get/setEnchantments(slot, list?, options?); get/setPermissions(...); swingArm/wake/sleepAt(...); addNutrition/addExhaustion(...); stopUsingItem(dimensionId, options?); linkHotbarSlot(dimensionId, slot, inventorySlot|null, options?); getOpenContainer/closeContainer/openContainerAt(...); setVitals/addEffect/removeEffect/setAbilities/selectHotbarSlot(...); setInventorySlot/giveItem/setArmorSlot/dropInventoryItem(...); getInventory/getHotbar/getArmor/getExperience/getExperienceReward/hasResource/getGameType/getChunkRadius/getRequestedChunkRadius/isWaitingForSpawn/getLoadingState/getEnchantmentSeed/isBouncing/isHungry/isHurt/isInTrialMode/isInCreativeMode/canStartSleepInBed/canOpenContainerScreen/isHiddenFrom/isEntityRelevant/canUseCarriedItemWhileMoving/getHurtStatus/getVitals/getEffects/getSleepStatus/getProfile/getRespawnPoint/getItemUseStatus/getAbilities(...); get(options?): Promise<EntitySnapshot | null>; teleport(position, options?): Promise<EntityMutationResult>",
    description:
      "Player 是冻结的 worldId/playerId 值句柄，只保存标识值。省略 playerId 或传空字符串表示本地玩家，position、sendMessage 和多数状态写入可使用该句柄。继承的 Entity 路由需要十进制 EntityUniqueID 和显式维度。setExperience、setXpTakeDelay、heal、hurt、sleepAt、wake、openContainerAt、closeContainer、setPermissions 和 dropInventoryItem 为服务端写方法。openContainerAt 请求打开当前维度的原生容器，回执可能早于本地 UI 完成切换。玩家方法复用 Game.player 的权限、身份复核和可取消 gate，get/setEnchantments 要求句柄保留非空玩家 ID。物品和附魔使用命名空间字符串 ID，已注册动态附魔可通过同一接口读写，联机双方须加载兼容定义。玩家快照包括热栏、游戏类型、请求区块视距、附魔 seed、受伤、弹跳和移动中使用手持物品等原生值。读取 enchantment seed 不消耗 RNG，也不保证 client/server seed 视角相同。stopUsingItem 和 linkHotbarSlot 都是 server-only，要求非空稳定玩家 ID 与显式维度。stopUsingItem 的 idle 请求成功返回 stopped=false，linkHotbarSlot 修改映射并在目标槽冲突时交换链接。 Player 自身声明的79个方法均有独立条目，另44个未覆写的实体方法沿 mcpe.Entity 对应方法页查询，调用时仍遵守该方法对 Player 的原生支持边界。",
    returns: "Promise snapshots / mutations",
    thread: "Node -> 游戏队列或游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "省略玩家 ID 时，get 与 teleport 使用当前执行侧的本机玩家。指定玩家不可见时 get 返回 null，position/sendMessage/teleport/状态写入按对应路由返回 PLAYER_NOT_FOUND。玩家状态边界错误包括 PLAYER_EXPERIENCE_OUT_OF_RANGE、PLAYER_LEVELS_OUT_OF_RANGE、PLAYER_HEALTH_OUT_OF_RANGE、PLAYER_VITALS_OUT_OF_RANGE、PLAYER_EFFECT_NOT_FOUND、PLAYER_EFFECT_OUT_OF_RANGE、PLAYER_ABILITIES_INVALID_COMBINATION 和 PLAYER_HOTBAR_SLOT_OUT_OF_RANGE。setGameType 还可能返回 PLAYER_TRIAL_MODE、PLAYER_TARGET_NOT_LOCAL 或 EVENT_GATE_STATE_CHANGED。背包写入还可能返回 INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_NOT_VALID_FOR_ARMOR_SLOT、ARMOR_SLOT_OUT_OF_RANGE、INVENTORY_SLOT_OUT_OF_RANGE 和 PLAYER_INVENTORY_SYNC_UNAVAILABLE。客户端指定其他玩家选择快捷栏或写入返回 PLAYER_TARGET_NOT_LOCAL。对应 player.*.before 事件可取消写入，任一已加载模组取消时 Promise 以 EVENT_GATE_CANCELED 拒绝，等待 20 个游戏 tick 后以 EVENT_GATE_TIMEOUT 拒绝。卸载后调用返回 MOD_UNLOADED。",
    example:
      'const { mcpe, Runtime } = require("@mcpe/api");\nconst world = await mcpe.runtime.currentWorld();\nconst player = await mcpe.runtime.currentPlayer();\nif (!world || !player) throw new Error("WORLD_NOT_CONNECTED");\nconsole.log(await player.getInventory(), await player.getHotbar(), await player.getArmor(), await player.getExperience());\nconsole.log(await player.getGameType(), await player.getExperienceReward(), await player.hasResource("minecraft:stone"), await player.getChunkRadius(), await player.getLoadingState(), await player.getEnchantmentSeed());\nconsole.log(await player.isBouncing(), await player.isInCreativeMode(), await player.isHungry(), await player.canStartSleepInBed(), await player.isHurt(), await player.isInTrialMode(), await player.canUseCarriedItemWhileMoving());\nconsole.log(await player.getVitals(), await player.getHurtStatus(), await player.getEffects(), await player.getSleepStatus());\nconsole.log(await player.getProfile(), await player.getRespawnPoint(), await player.getItemUseStatus(), await player.getAbilities());\nif (await Runtime.isServer()) {\n  await player.setExperience(30, 0.5);\n  await player.setXpTakeDelay(0);\n  await player.setPermissions(2);\n  await player.addNutrition(4, 0.6);\n  await player.addExhaustion(0.5);\n  await player.heal(4);\n  await player.hurt(2, 0);\n  await player.openContainerAt({ x: 8, y: 64, z: 8 });\n  if ((await player.getOpenContainer()).open) await player.closeContainer();\n  console.log(await player.dropInventoryItem(0, 1, false));\n}\nconsole.log((await player.swingArm()).started);\nconst snapshot = await world.snapshot();\nif (snapshot.playerIds[0]) {\n  const namedPlayer = world.player(snapshot.playerIds[0]);\n  console.log(await namedPlayer.getEnchantments(0));\n  await namedPlayer.setEnchantments(0, [{ id: "minecraft:unbreaking", level: 3 }]);\n  const namedSnapshot = await namedPlayer.get();\n  if (namedSnapshot) await namedPlayer.linkHotbarSlot(namedSnapshot.dimensionId, 0, null);\n}',
  },
  {
    id: "mcpe.BlockEntity",
    category: "oop",
    side: "both",
    signature:
      "mcpe.world(worldId).blockEntity(dimensionId, position): BlockEntity; get(options?): Promise<BlockEntitySnapshot>; set(data: BlockEntityUpdate, options?): Promise<BlockEntitySnapshot>; getModData(options?): Promise<BlockEntityModData>; setModData(data: BlockEntityModData, options?): Promise<BlockEntityModDataMutationResult>",
    description:
      "BlockEntity 是冻结的 worldId/dimensionId/position 值句柄。读取和写入都通过游戏线程定位指定维度的方块实体并返回值副本，不暴露原生指针。getModData 读取当前模组私有的 ModData compound，setModData 完整替换当前模组的数据，传空 compound 清除此模组数据，且不影响其他模组。服务端写成功后同步完整 BlockEntityDataPacket；客户端只修改本地副本。dimensionId 必须显式传入，支持 overworld、nether 和已创建的自定义维度。typed NBT 的 encoding=bytes 字符串保留任意原始字节，encoding=entries Compound 保留字节字段名，encoding=ieee754le 保留有限浮点数的完整位模式。读取时按 encoding 区分 value 的形状。",
    returns:
      "BlockEntity handle / Promise snapshots / Promise<BlockEntityModDataMutationResult>",
    thread: "Node -> 游戏队列或游戏 tick -> Node",
    async: "异步 · handle 同步创建，普通宿主调用不支持中断已入队请求",
    errors:
      "dimensionId 必须是非空字符串，position 必须是由有限整数 x/y/z 构成的对象，否则工厂同步抛出 TypeError。模组卸载后调用返回 MOD_UNLOADED。ModData 读取需要 world.read，写入需要 world.write。维度未创建返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，世界或方块实体失效时返回 WORLD_NOT_FOUND、BLOCK_ENTITY_WORLD_NOT_AVAILABLE 或 BLOCK_ENTITY_NOT_FOUND。typed NBT 无效返回 BLOCK_ENTITY_INVALID_MOD_DATA，before gate 任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT，重放时方块实体或旧数据变化返回 EVENT_GATE_STATE_CHANGED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst chest = mcpe.world(connection.worldId).blockEntity("overworld", { x: 8, y: 64, z: 8 });\nconst state = await chest.get();\nawait chest.set({ isMovable: true });\nawait chest.setModData({ type: "compound", value: { energy: { type: "int", value: 1200 }, binaryText: { type: "string", encoding: "bytes", value: [65, 0, 66] }, negativeZero: { type: "double", encoding: "ieee754le", value: [0, 0, 0, 0, 0, 0, 0, 128] } } });\nconst data = await chest.getModData();\nconsole.log(state.type);\nif (data.encoding === "entries") console.log(data.value.map(entry => entry.name));\nelse console.log(data.value.energy);',
  },
  {
    id: "mcpe.Command",
    category: "oop",
    signature:
      "mcpe.world(worldId).command(command): Command; execute(options?): Promise<CommandResult>",
    description:
      "Command 是冻结的 worldId/command 值句柄。execute 透明调用已接入的 Game.command.execute 游戏线程路由，不在 Node 线程同步等待。",
    returns: "Command handle / Promise<CommandResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors:
      "worldId 与 command 必须为非空字符串，否则工厂同步抛出 TypeError。客户端调用返回 SERVER_ONLY_API。当前路由已接入，指令表不可用时返回 COMMAND_NOT_REGISTERED。模组卸载后返回 MOD_UNLOADED。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst command = mcpe.world(connection.worldId).command(\"timeset 6000\");\nconst result = await command.execute();\nconsole.log(result.success, result.message);",
  },
  {
    "id": "mcpe.Registry.registerBlock",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerBlock(definition: BlockRegistryDefinition): Promise<RegistryResult>",
    "description": "通过当前模组的 Registry 对象登记动态方块和对应 BlockItem。definition 提供命名空间 ID、terrain 纹理、硬度和爆炸抗性，可配置材质、形状、放置规则、掉落和原生属性。注册应在内容冻结前完成，联机两端加载一致定义。",
    "returns": "Promise<RegistryResult>",
    "thread": "内容注册线程 -> Node",
    "async": "异步 · server 注册，client/server 需兼容引擎 · 部分接入",
    "errors": "需要 registry.block。命名空间或定义非法、形状/纹理/原生属性无效、ID 冲突和注册冻结按 Game.registry.registerBlock 的契约拒绝，分别可返回 REGISTRY_MOD_NAMESPACE、REGISTRY_INVALID_DEFINITION、BLOCK_SHAPE_INVALID、BLOCK_TEXTURES_INVALID、BLOCK_PROPERTIES_INVALID、REGISTRY_ID_CONFLICT 或 REGISTRY_FROZEN。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在 id 为 example 的模组注册阶段运行，清单声明 registry.block。\nconst registry = new mcpe.Registry();\nconst tile = await registry.registerBlock({\n  id: \"example:signal_tile\", name: \"信号砖\", texture: \"stone\",\n  hardness: 2, explosionResistance: 6, comparatorSignal: 9\n});\nconsole.log(tile.id, tile.revision);"
  },
  {
    "id": "mcpe.Registry.registerItem",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerItem(definition: ItemRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记动态 Item。definition 可配置堆叠、耐久、图标、原生食物、种子、燃料、工具、护甲或投射物行为。资源初始化时解析引用并创建物品，联网两端加载一致定义。",
    "returns": "Promise<RegistryResult>",
    "thread": "内容注册线程 -> Node",
    "async": "异步 · server 注册，client/server 需兼容引擎 · 部分接入",
    "errors": "需要 registry.item。定义、组件、工具、护甲或投射物无效时返回对应 ITEM_* 错误。引用缺失会使物化失败，注册冻结或 ID 冲突返回 REGISTRY_FROZEN 或 REGISTRY_ID_CONFLICT。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.item。\nconst item = await mcpe.registry.registerItem({\n  id: \"example:iron_plate\", name: \"铁板\", maxStackSize: 16,\n  icon: \"example_iron_plate\", category: \"miscellaneous\"\n});\nconsole.log(item.id, item.definition);"
  },
  {
    "id": "mcpe.Registry.registerEntity",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "mcpe.registry.registerEntity(definition: EntityRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记以原版实体为基础的命名空间类型。data.base 选择原生 AI、碰撞和模型行为，外观配置提供资源包纹理、几何、视觉缩放与行走动画速度。initialAttributes 按精确属性名设置新实例的 base 与可选 current，保留原 min/max，全部预检后才入场。原生和预先登记的自定义属性均可用，NBT 恢复使用已保存值。世界连接后可由 World.spawnEntity 使用返回的 ID。",
    "returns": "Promise<RegistryResult>",
    "thread": "内容注册线程 -> Node",
    "async": "异步 · server only · registry.entity",
    "errors": "需要 registry.entity。基础类型、初值或外观字段非法，以及 maxHealth 与 generic.health 初值同时配置，返回 ENTITY_INVALID_DEFINITION。初值属性未登记返回 ENTITY_INITIAL_ATTRIBUTE_NOT_FOUND。生成时目标未附加原生属性、数值超范围或计算溢出分别返回 ENTITY_INITIAL_ATTRIBUTE_NOT_ATTACHED、ENTITY_INITIAL_ATTRIBUTE_OUT_OF_RANGE、ENTITY_INITIAL_ATTRIBUTE_CALCULATION_OVERFLOW。命名空间不匹配、ID 冲突或注册冻结按注册表错误拒绝。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 入口订阅 engine.init，清单声明 registry.entity 和 registry.attribute。\nevents.on(\"engine.init\", async () => {\n  await mcpe.registry.registerCustom(\"attribute\", {\n    id: \"example:energy\", data: { min: 0, default: 20, max: 100 }\n  });\n  await mcpe.registry.registerEntity({\n    id: \"example:pack_pig\", name: \"驮猪\",\n    data: {\n      base: \"minecraft:pig\", maxHealth: 32, persistent: true,\n      initialAttributes: {\n        \"generic.movementSpeed\": { base: 0.35 },\n        \"example:energy\": { base: 60, current: 40 }\n      },\n      appearance: { texture: \"textures/entity/pack_pig.png\", geometry: \"geometry.example.pack_pig\", scale: 1.15, walkAnimationSpeed: 0.9 }\n    }\n  });\n});\n// 世界连接并完成物化后，在已加载区块通过 World.spawnEntity 生成。"
  },
  {
    "id": "mcpe.Registry.registerFluid",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerFluid(definition: FluidRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记命名空间流体。初始化阶段创建动态与静态流体方块、BlockItem 和可选桶物品。data.materialProfile 使用 water 或 lava，textures 提供 flowing 与 still，flow 调整对应的原生流动参数。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server 注册 · 部分接入",
    "errors": "需要 registry.fluid。流体、桶或流动字段非法分别返回 FLUID_INVALID_DEFINITION、FLUID_INVALID_BUCKET 或 FLUID_INVALID_FLOW。引用冲突或物化失败按实际原生错误拒绝。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.fluid。\nconst descriptor = await mcpe.registry.registerFluid({\n  id: \"example:brine\",\n  name: \"盐水\",\n  data: {\n    materialProfile: \"water\",\n    textures: { flowing: \"example_brine_flowing\", still: \"example_brine_still\" },\n    flow: { tickDelay: 5, dropOff: 1, infiniteSources: false, solidifiesWater: false },\n    bucket: { id: \"example:brine_bucket\", name: \"盐水桶\" }\n  }\n});\nconsole.log(descriptor.kind, descriptor.id, descriptor.definition);\n// 资源加载后会创建流体方块对及 example:brine_bucket，桶 aux 使用 0。"
  },
  {
    "id": "mcpe.Registry.registerBiome",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.registry.registerBiome(definition: BiomeRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记命名空间生物群系，在资源加载时物化。definition.data 提供温度、降水、积雪、颜色及原生地形参数，之后可由 World.setBiome 更新已加载区块列。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 宿主注册表 -> 资源加载时物化",
    "async": "异步 · registry.biome",
    "errors": "需要 registry.biome。命名空间、数据字段、ID 冲突或注册冻结按实际注册表错误拒绝。联网双方须加载一致定义。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.biome。\n// 当前模组的 mod.json 使用 id \"example\"，并声明 registry.biome。\nconst biome = await mcpe.registry.registerBiome({\n  id: \"example:glacial_valley\",\n  name: \"冰川谷\",\n  data: {\n    temperature: 0.1, downfall: 0.85, rain: true,\n    foliageColor: 0x73b6ae, waterColor: 0xff43859b,\n    snowAccumulationMin: 0, snowAccumulationMax: 0.75,\n  },\n});\nconsole.log(biome.id, biome.revision);"
  },
  {
    "id": "mcpe.Registry.getBiomeDefinition",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.registry.getBiomeDefinition(resourceId: BiomeIdentifier, options?: RequestOptions): Promise<BiomeDefinitionSnapshot>",
    "description": "通过 Registry 对象读取当前世界中已物化的生物群系。resourceId 接受规范命名空间 ID 或原版别名，返回规范 ID、气候、颜色、地形参数及执行端信息的值副本。",
    "returns": "Promise<BiomeDefinitionSnapshot>",
    "thread": "Node -> 游戏队列 -> Node",
    "async": "异步 · registry.read",
    "errors": "需要 registry.read 和已连接世界。空 resourceId 在 OOP 层同步抛 TypeError，未物化的 ID 返回 BIOME_NOT_FOUND。已入队请求的 signal 和 timeoutMs 保留兼容形状。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const definition = await mcpe.registry.getBiomeDefinition(\"minecraft:plains\");\nconsole.log(definition.id, definition.temperature, definition.foliageColor, definition.observedOn);"
  },
  {
    "id": "mcpe.Registry.listBiomes",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.registry.listBiomes(options?: RequestOptions): Promise<readonly BiomeDefinitionSnapshot[]>",
    "description": "通过 Registry 对象枚举当前世界中已物化的原版与模组生物群系。结果按规范 ID 排序，每项带有执行端和权威标志。需要当前存在连接世界。",
    "returns": "Promise<readonly BiomeDefinitionSnapshot[]>",
    "thread": "Node -> 游戏队列 -> Node",
    "async": "异步 · registry.read",
    "errors": "需要 registry.read 和已连接世界。宿主或世界生命周期失效按实际桥接错误拒绝，signal 和 timeoutMs 保留兼容形状。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const definitions = await mcpe.registry.listBiomes();\nconsole.log(definitions.map(biome => `${biome.id} (${biome.name})`));"
  },
  {
    "id": "mcpe.Registry.registerEnchantment",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerEnchantment(definition: EnchantmentRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记命名空间附魔。data 指定激活方式、权重、槽位、等级和成本，并可定义冲突、伤害加成及保护。原生附魔表、物品 NBT、槽位校验与伤害计算使用物化后的定义。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server 注册 · 部分接入",
    "errors": "需要 registry.enchantment。定义、等级或槽位非法返回 REGISTRY_INVALID_DEFINITION，冲突目标缺失返回 ENCHANT_CONFLICT_NOT_FOUND，自指冲突返回 ENCHANT_INVALID_DEFINITION。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.enchantment。\n// 注册阶段执行；mod.json 的 id 须为 example，并声明 registry.enchantment。\nconst enchantment = await mcpe.registry.registerEnchantment({\n  id: \"example:momentum\",\n  name: \"动能\",\n  data: {\n    activation: \"held\",\n    frequency: \"uncommon\",\n    primarySlots: [\"sword\"],\n    secondarySlots: [\"axe\"],\n    minLevel: 1,\n    maxLevel: 3,\n    minCost: { base: 1, perLevel: 10 },\n    maxCost: { base: 6, perLevel: 10 },\n    compatibilityGroup: 7,\n    conflicts: [\"minecraft:smite\"],\n    damageBonusPerLevel: 1.5,\n    damageProtectionPerLevel: 1\n  }\n});\n// smite 是已注册原版附魔，示例不依赖额外动态定义。\nconsole.log(enchantment.kind, enchantment.id, enchantment.definition);"
  },
  {
    "id": "mcpe.Registry.registerEffect",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerEffect(definition: EffectRegistryDefinition): Promise<RegistryResult>",
    "description": "登记命名空间 MobEffect，支持颜色、图标、持续时间系数、属性修改器，以及独立 instant/temporal 属性 buff。buff 可引用实际原生属性名或已登记的自定义属性。valueAmplifier 配置数量随等级变化，durationAmplifier 配置周期。instantaneous=true 直接结算属性，要求非空 instant buffs 且无 modifiers。注册可在 engine.init 的异步监听器中完成，宿主等待初始化结束后再物化自定义效果和食物。",
    "returns": "Promise<RegistryResult>，含效果资源 ID 与注册定义值副本。",
    "thread": "Node -> 线程安全注册表 -> Node；实际效果与属性结算在游戏线程",
    "async": "异步 · server 注册 · 内容物化前调用",
    "errors": "需要 registry.effect。未知字段、非法数值或不支持的类型返回 EFFECT_INVALID_DEFINITION，buff 本地 ID 非法或重复返回 EFFECT_BUFF_ID_INVALID。登记时要求原生属性已存在或自定义属性定义已登记，物化时要求实际原生 Attribute 已存在，两阶段缺失均返回 EFFECT_ATTRIBUTE_NOT_FOUND。冻结后返回 REGISTRY_FROZEN，重复资源 ID 返回 REGISTRY_ID_CONFLICT 或 EFFECT_ID_CONFLICT。值、等级与 scale 的实际计算溢出会拒绝施加。兼容客户端需预载相同定义。",
    "example": "// 在入口中订阅，mod.json 声明 registry.effect。\nevents.on(\"engine.init\", async () => {\n  const effect = await mcpe.registry.registerEffect({\n    id: \"example:pulse\", name: \"生命脉冲\",\n    data: { color: 0x6ea9bf, buffs: [{\n      id: \"pulse\", attribute: \"generic.health\",\n      mode: \"temporal\", buffType: \"poison\", baseAmount: 1,\n      durationAmplifier: { kind: \"shifted\", baseTickInterval: 50 }\n    }] }\n  });\n  console.log(effect.id, effect.definition);\n});\n// poison 沿原生枚举，对普通生物执行治疗，亡灵沿原生规则反转。\n// 世界连接并完成内容物化后，再通过 Entity.addEffect 或 Player.addEffect 施加。"
  },
  {
    "id": "mcpe.Registry.getEffectDefinition",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "mcpe.registry.getEffectDefinition(resourceId: ItemIdentifier): Promise<EffectDefinitionSnapshot>",
    "description": "在游戏线程读取已物化原版或动态 MobEffect 的值快照，包含资源 ID、当前数值 ID、图标、持续时间系数、瞬时标志、属性修改器及 buffs。每个 buff 提供目标属性、原生类型、instant/temporal 模式、基础数量、operand、可序列化标记和实际生效的数量/周期 amplifier。amplifier 优先取 buff 自有配置，再取效果全局配置。无 amplifier 返回 null，无法映射的原生扩展保留 native 描述。",
    "returns": "Promise<EffectDefinitionSnapshot>，buffs 无内容时为空数组。",
    "thread": "Node -> 游戏线程复制值 -> Node",
    "async": "异步 · server only · registry.read",
    "errors": "需要 registry.read 和已连接世界。客户端调用返回 SERVER_ONLY_API，未连接世界返回 WORLD_NOT_CONNECTED，效果未注册返回 EFFECT_NOT_FOUND。模组卸载后返回 MOD_UNLOADED。",
    "example": "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst effect = await mcpe.registry.getEffectDefinition(\"minecraft:regeneration\");\nconsole.log(effect.id, effect.numericId, effect.instantaneous, effect.modifiers);\nfor (const buff of effect.buffs) {\n  console.log(buff.attribute, buff.mode, buff.buffType, buff.baseAmount);\n  console.log(buff.valueAmplifier?.kind, buff.durationAmplifier?.kind);\n}\n// 无 buff 的效果返回空数组。amplifier 的 native 类型表示原生扩展实现。"
  },
  {
    "id": "mcpe.Registry.getEnchantmentDefinition",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.registry.getEnchantmentDefinition(resourceId: EnchantmentIdentifier): Promise<EnchantmentDefinitionSnapshot>",
    "description": "通过 Registry 对象读取原版或动态附魔的值快照。结果包含原生激活方式、槽位、权重、等级范围和显式冲突。numericId 供当前会话诊断，持久化和网络引用使用返回的资源 ID。",
    "returns": "Promise<EnchantmentDefinitionSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · registry.read",
    "errors": "需要 registry.read 和已连接世界。空资源 ID 在 OOP 层同步抛 TypeError，未注册附魔返回 ENCHANT_NOT_FOUND，客户端调用返回 SERVER_ONLY_API。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const definition = await mcpe.registry.getEnchantmentDefinition(\"minecraft:sharpness\");\nconsole.log(definition.id, definition.name, definition.primarySlots);\nconsole.log(definition.minLevel, definition.maxLevel, definition.conflicts);"
  },
  {
    "id": "mcpe.Registry.getEnchantmentCosts",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.registry.getEnchantmentCosts(resourceId: EnchantmentIdentifier, level: number): Promise<EnchantmentCostsSnapshot>",
    "description": "通过 Registry 对象调用附魔的原生 getMinCost 与 getMaxCost，读取指定等级的随机附魔成本区间。level 必须处于定义的 minLevel 到 maxLevel。结果包含实际计算所在 tick。",
    "returns": "Promise<EnchantmentCostsSnapshot>",
    "thread": "Node -> 服务端游戏线程 -> Node",
    "async": "异步 · server only · registry.read",
    "errors": "需要 registry.read 和已连接世界。资源 ID 为空或 level 不是 1 到 32767 的整数时同步抛 TypeError。附魔缺失或等级超出定义范围分别返回 ENCHANT_NOT_FOUND 或 ENCHANT_LEVEL_OUT_OF_RANGE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const costs = await mcpe.registry.getEnchantmentCosts(\"minecraft:sharpness\", 3);\nconsole.log(costs.level, costs.minCost, costs.maxCost, costs.tick);"
  },
  {
    "id": "mcpe.Registry.registerRecipe",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerRecipe(definition: RecipeRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记有序、无序或熔炉配方。工作台配方最多使用 3×3 格，每格消耗一件原料并产生单一结果。资源初始化时解析原料与产物，成功后使用原生配方表。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 注册表 -> Recipes/FurnaceRecipes -> CraftingDataPacket",
    "async": "异步 · server only · registry.recipe · 部分接入",
    "errors": "需要 registry.recipe。结构、输入或产物非法返回 RECIPE_INVALID_DEFINITION，物化时缺少原料或产物返回 RECIPE_ITEM_NOT_FOUND。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.recipe。\nconst recipe = await mcpe.registry.registerRecipe({\n  id: \"example:quick_compass\",\n  data: { type: \"shapeless\", ingredients: [\"minecraft:iron_ingot\", \"minecraft:redstone\"],\n    result: { id: \"minecraft:compass\", count: 1 } }\n});\nconsole.log(recipe.id, recipe.definition);"
  },
  {
    "id": "mcpe.Registry.registerParticle",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "mcpe.registry.registerParticle(definition: ParticleRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记命名空间粒子。data 可配置生命周期、大小、重力、颜色与纹理，世界连接后使用 World.spawnParticle 按资源 ID 发出。联机相关客户端须支持对应的粒子协议和资源。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 内容注册队列 -> Node",
    "async": "异步 · server only · registry.particle",
    "errors": "需要 registry.particle。粒子属性或纹理键非法返回 PARTICLE_INVALID_DEFINITION，注册冻结或 ID 冲突按对应注册表错误拒绝。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.particle。\n// 服务端内容注册阶段。\nawait mcpe.registry.registerParticle({\n  id: \"example:spark\",\n  name: \"火花\",\n  data: { lifetimeTicks: 12, size: 0.25, gravity: -0.15, color: { r: 1, g: 0.6, b: 0.1 } }\n});\n// 世界连接完成后，在已加载区块调用。\n// await Game.world.spawnParticle(worldId, \"overworld\", \"example:spark\", { x: 8.5, y: 65, z: 8.5 });"
  },
  {
    "id": "mcpe.Registry.registerSound",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "mcpe.registry.registerSound(definition: SoundRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记声音资源。客户端按 ID 从活动资源包清单解析文件并交给 FMOD 播放。资源包须提供匹配音频，之后可由本地 Ui.playSound 或方块声音配置引用。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 内容注册队列 -> Node",
    "async": "异步 · server only · registry.sound",
    "errors": "需要 registry.sound。资源键或声音参数非法返回 SOUND_INVALID_DEFINITION，注册冻结或 ID 冲突按对应注册表错误拒绝。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.sound。\n// 服务端内容注册阶段，资源包 resources.sounds 中须提供相同的资源键。\nawait mcpe.registry.registerSound({\n  id: \"example:machine_hum\",\n  name: \"机器运转\",\n  data: { files: [\"sounds/example/machine_hum.ogg\"], volume: 0.8, pitch: 1 }\n});\n// 已连接客户端的脚本：await Game.ui.playSound(\"example:machine_hum\");"
  },
  {
    "id": "mcpe.Registry.registerLootTable",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "mcpe.registry.registerLootTable(definition: LootTableRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记加权掉落表。每个池按 rolls 有放回抽取物品或空结果，自定义方块通过 loot.table 引用表 ID。资源初始化时解析物品，掉落时遵循实际物品堆叠上限。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 内容注册队列 -> Node",
    "async": "异步 · server only · registry.lootTable",
    "errors": "需要 registry.lootTable。掉落结构非法返回 LOOT_TABLE_INVALID，物化时缺少物品返回 LOOT_TABLE_ITEM_NOT_FOUND。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.lootTable。\nconst table = await mcpe.registry.registerLootTable({\n  id: \"example:relic_ore_drops\",\n  data: { pools: [{ rolls: 2, entries: [\n    { item: \"minecraft:iron_ingot\", count: 2, weight: 3 }, { empty: true }\n  ] }] }\n});\nconsole.log(table.id, table.definition);\n// 自定义方块的 loot.table 可以引用 example:relic_ore_drops。"
  },
  {
    "id": "mcpe.Registry.registerCustom",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.registerCustom(kind: string, definition: ExtensibleRegistryDefinition): Promise<RegistryResult>",
    "description": "通过 Registry 对象登记扩展类型。attribute 使用原生属性生命周期，block_entity 提供原生方块实体状态与容器，dimension、structure、terrain_rule 和 structure_generation 使用各自已接入的流程。其他类型保存可查询的 JSON 定义，执行能力取决于对应原生适配器。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server 注册 · 可扩展类型",
    "errors": "attribute 需要 registry.attribute，其余类型需要 registry.custom。类型名、资源 ID、命名空间或专用数据不合法按对应解析器拒绝。注册冻结、ID 冲突分别返回 REGISTRY_FROZEN、REGISTRY_ID_CONFLICT。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 在注册阶段运行，清单声明 registry.custom。\nconst type = await mcpe.registry.registerCustom(\"block_entity\", {\n  id: \"example:counter_state\",\n  data: { defaultState: { type: \"compound\", value: { count: { type: \"int\", value: 0 } } },\n    container: { size: 9 } }\n});\nconsole.log(type.id, type.definition);"
  },
  {
    "id": "mcpe.Registry.get",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.get(kind: string, id: string): Promise<RegistryResult>",
    "description": "通过 Registry 对象读取当前模组可见的内置或扩展类型定义副本。kind 选择类型，id 使用完整命名空间资源 ID。成功返回所有者、修订号及登记数据，缺失时拒绝 Promise。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server only",
    "errors": "需要 registry.read。类型名或 ID 无效返回 INVALID_OPERATION_ARGUMENTS，定义缺失返回 REGISTRY_NOT_FOUND，客户端调用返回 SERVER_ONLY_API。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const result = await mcpe.registry.list(\"block\");\nconst first = result.entries[0];\nif (first) {\n  const definition = await mcpe.registry.get(\"block\", first.id);\n  console.log(definition.owner, definition.revision, definition.definition);\n}"
  },
  {
    "id": "mcpe.Registry.find",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.find(kind: string, id: string): Promise<RegistryResult>",
    "description": "通过 Registry 对象查找当前模组可见的登记定义。找到时返回 found 为 true 及定义副本，未找到时返回 found 为 false，可直接用于存在性分支。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server only · registry.read",
    "errors": "需要 registry.read。类型名或 ID 无效返回 INVALID_OPERATION_ARGUMENTS，注册表不可用返回 REGISTRY_UNAVAILABLE，客户端调用返回 SERVER_ONLY_API。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "const result = await mcpe.registry.find(\"block\", \"example:signal_tile\");\nif (result.found) console.log(result.id, result.definition);\nelse console.log(\"尚未登记该方块\");"
  },
  {
    "id": "mcpe.Registry.list",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.list(kind?: string): Promise<RegistryListResult>",
    "description": "通过 Registry 对象读取定义条目与注册表修订号。kind 可筛选一种内容类型，省略时枚举当前模组可见的全部类型。结果采用 RegistryListResult 的 entries 数组。",
    "returns": "Promise<RegistryListResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server only · registry.read · 部分接入",
    "errors": "需要 registry.read。类型名无效返回 REGISTRY_INVALID_DEFINITION，注册表已关闭返回 REGISTRY_CLOSED，客户端调用返回 SERVER_ONLY_API。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await mcpe.registry.list(\"recipe\");\nconsole.log(\"revision\", result.revision);\nfor (const definition of result.entries) console.log(definition.id, definition.definition);"
  },
  {
    "id": "mcpe.Registry.materializeCustom",
    "category": "oop",
    "side": "server",
    "status": "partial",
    "signature": "mcpe.registry.materializeCustom(kind: string): Promise<RegistryMaterializeResult>",
    "description": "通过 Registry 对象冻结整个注册表，并返回指定自定义 kind 的定义快照。应在全部注册写入完成后调用。fluid 的方块对与桶物品由资源加载阶段物化，本方法返回其 JSON 定义。",
    "returns": "Promise<RegistryMaterializeResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server only · registry.read · 部分接入",
    "errors": "需要 registry.read。空 kind 或内置 block、item、entity、enchantment、effect 返回 REGISTRY_INVALID_DEFINITION。成功后注册表整体冻结，后续写入返回 REGISTRY_FROZEN。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await mcpe.registry.materializeCustom(\"component\");\nconsole.log(result.kind, result.frozen, result.revision, result.entries.length);"
  },
  {
    "id": "mcpe.Registry",
    "category": "oop",
    "side": "按方法限制",
    "status": "partial",
    "signature": "mcpe.registry.registerBlock(definition: BlockRegistryDefinition): Promise<RegistryResult>; registerItem(definition: ItemRegistryDefinition): Promise<RegistryResult>; registerEntity(definition: EntityRegistryDefinition): Promise<RegistryResult>; registerFluid(definition: FluidRegistryDefinition): Promise<RegistryResult>; registerEnchantment(definition: EnchantmentRegistryDefinition): Promise<RegistryResult>; registerEffect(definition: EffectRegistryDefinition): Promise<RegistryResult>; registerRecipe(definition: RecipeRegistryDefinition): Promise<RegistryResult>; registerParticle(definition: ParticleRegistryDefinition): Promise<RegistryResult>; registerSound(definition: SoundRegistryDefinition): Promise<RegistryResult>; registerLootTable(definition: LootTableRegistryDefinition): Promise<RegistryResult>; registerCustom(kind: string, definition: ExtensibleRegistryDefinition): Promise<RegistryResult>; get(kind: string, id: string): Promise<RegistryResult>; find(kind: string, id: string): Promise<RegistryResult>; list(kind?: string): Promise<RegistryListResult>; materializeCustom(kind: string): Promise<RegistryMaterializeResult>; getEnchantmentDefinition(resourceId): Promise<EnchantmentDefinitionSnapshot>; getEnchantmentCosts(resourceId, level): Promise<EnchantmentCostsSnapshot>",
    "description": "冻结的内容注册 facade。方法复用 Game.registry 路由并返回 RegistryResult，list 返回带 revision 和 entries 的 RegistryListResult。除专用内置类型外，可登记任意小写类型名及 JSON 定义。流体、附魔、效果、配方、粒子、声音和战利品表使用各自专用定义类型。配方支持 shaped/shapeless 3×3 与 smelting 并物化到原生配方表；流体注册物化动态/静态方块对及可选桶物品，客户端和服务端需加载一致定义；战利品表通过自定义方块的 loot.table 执行原生加权掉落，注册的声音由客户端活动资源包解析播放。其他尚无原生适配器的内容保留为线程安全注册表描述。",
    "returns": "Promise<RegistryResult> / Promise<RegistryListResult> / Promise<RegistryMaterializeResult>",
    "thread": "Node -> 宿主注册队列 -> Node",
    "async": "异步 · 按方法限制",
    "errors": "专用类型分别需要对应的 registry 权限，attribute 需要 registry.attribute，其余自定义类型需要 registry.custom，读取需要 registry.read。所有写入定义都要求资源 ID 属于当前模组命名空间。未实现适配器的类型只保存 JSON 定义，客户端和服务端需运行兼容引擎并加载匹配定义。",
    "example": "const slab = await mcpe.registry.registerBlock({\n  id: \"example:slab\", name: \"半砖\", texture: \"example_slab_side\",\n  textures: { up: \"example_slab_top\", down: \"example_slab_bottom\" },\n  hardness: 2, explosionResistance: 6, loot: { table: \"example:slab_drops\" },\n  shape: { boxes: [{ min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 0.5, z: 1 } }], variants: [{ stateMask: 0x80, stateValue: 0x80, rotateYQuarterTurns: 1, scale: { x: 1, y: 0.8, z: 1 }, translation: { x: 0, y: 0.1, z: 0 } }] }\n});\nawait mcpe.registry.registerItem({ id: \"example:iron_plate\", name: \"铁板\", maxStackSize: 16 });\nconst recipe = await mcpe.registry.registerRecipe({ id: \"example:iron_plate_from_ingots\", name: \"铁板配方\", data: { type: \"shaped\", pattern: [\"II\", \"II\"], key: { I: \"minecraft:iron_ingot\" }, result: { id: \"example:iron_plate\", count: 1 } } });\nconst particle = await mcpe.registry.registerParticle({ id: \"example:spark\", name: \"火花\", data: { lifetimeTicks: 12 } });\nconst sound = await mcpe.registry.registerSound({ id: \"example:machine_hum\", name: \"机器运转\", data: { files: [\"sounds/example/machine_hum.ogg\"] } });\nconst loot = await mcpe.registry.registerLootTable({ id: \"example:slab_drops\", data: { pools: [{ rolls: 1, entries: [{ item: \"example:iron_plate\", weight: 1 }] }] } });\nconst customDefinition = await mcpe.registry.registerCustom(\"component\", { id: \"example:heat_sensor\", name: \"热量传感器\", data: { range: 12 } });\nconsole.log(slab.id, recipe.id, particle.id, sound.id, loot.id, customDefinition.id);"
  },
  {
    "id": "mcpe.Ui",
    "category": "oop",
    "side": "按方法限制",
    "signature": "mcpe.ui.toast(text, options?): Promise<void>; playSound(soundId, options?): Promise<UiSoundResult>; showDialog(definition, options?): Promise<UiDialogChoice>; broadcast(worldId, text, options?): Promise<UiTextResult>; showTip(worldId, text, playerId?, options?): Promise<UiTargetTextResult>; showPopup(worldId, title, subtitle?, playerId?, options?): Promise<UiTargetTextResult>; showSystemMessage(worldId, text, playerId?, options?): Promise<UiTargetTextResult>",
    "description": "Ui 是冻结的消息与界面 facade。toast、playSound 和 showDialog 需要客户端表面与活动世界，本地 both 房主可在服务端默认上下文调用。broadcast、showTip、showPopup 和 showSystemMessage 由权威服务端发送，各方法的独立页面提供完整示例。",
    "returns": "Promise<void> / Promise<UiTextResult> / Promise<UiTargetTextResult> / Promise<UiSoundResult> / Promise<UiDialogChoice>",
    "thread": "Node -> UI queue -> Node",
    "async": "异步 · 按方法限制 client/server",
    "errors": "所有方法需要 ui.message。客户端表面方法在表面不可用或清单为 server 时返回 CLIENT_ONLY_API，服务端消息在客户端世界返回 SERVER_ONLY_API。世界关闭、模组卸载、事件门禁取消或超时按实际生命周期与门禁错误拒绝。",
    "example": "const ui = new mcpe.Ui();\nconst connection = await Runtime.connection();\nif (connection.connected && await Runtime.hasClientSurface()) {\n  await ui.toast(\"加载完成\");\n}\nif (connection.worldId && await Runtime.isServer()) {\n  const result = await ui.broadcast(connection.worldId, \"服务器通知\");\n  console.log(result.playerCount);\n}"
  },
  {
    "id": "mcpe.Storage",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.storage.get<T>(key, options?): Promise<T | null>; set<T>(key, value, options?): Promise<void>; remove(key, options?): Promise<void>; clear(options?): Promise<void>; compareAndSet(key, expected, replacement, options?): Promise<StorageCompareAndSetResult>; batch(operations, options?): Promise<StorageBatchResult>",
    "description": "冻结的模组私有存储 facade。所有值按 JSON 复制并在 Storage worker 执行，每个模组使用独立命名空间。compareAndSet 原子比较一个键，batch 一次提交结构化 set/remove。结果中的 found 区分缺失键与实际保存的 null。键 UTF-8 编码后最多 512 字节且不能含 NUL，单值序列化后最多 1 MiB，存储文档最多 4 MiB。 mcpe.Storage 是过程式 API 门面，StorageClass 是现有 OOP 构造器别名，mcpe.storage 是已创建的包装实例。对过程式 proxy 使用 new 会得到缺少包装方法的空对象。",
    "returns": "Promise<T | null> / Promise<void> / Promise<StorageCompareAndSetResult | StorageBatchResult>",
    "thread": "Node -> Storage worker -> Node",
    "async": "异步 · server / client",
    "errors": "需要 storage.read 或 storage.write。键无效返回 STORAGE_INVALID_KEY，值超过 1 MiB 返回 STORAGE_VALUE_TOO_LARGE，文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE；文件读写、提交或 JSON 损坏分别返回 STORAGE_OPEN_FAILED、STORAGE_WRITE_FAILED、STORAGE_COMMIT_FAILED、STORAGE_DOCUMENT_CORRUPT。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。队列容量不设上限。",
    "example": "await mcpe.storage.set(\"settings\", { sound: true });\nconst settings = await mcpe.storage.get(\"settings\");\nconst created = await mcpe.storage.compareAndSet(\"selection\", undefined, null);\nconsole.log(created.applied, created.current.found, created.current.value);\nconst saved = await mcpe.storage.batch([{ op: \"set\", key: \"settings\", value: { sound: false } }, { op: \"remove\", key: \"temporary-cache\" }]);\nconsole.log(saved.applied, saved.current);"
  },
  {
    "id": "mcpe.Render",
    "category": "oop",
    "side": "client",
    "signature": "mcpe.render.submit(\"hud\", commands, options?): Promise<RenderReceipt>; setLayer(layerId, commands, options?): Promise<RenderLayerReceipt>; removeLayer(layerId, options?): Promise<RenderLayerRemovalReceipt>; submitWorld(dimensionId, commands, options?): Promise<WorldRenderReceipt>",
    "description": "通过面向对象入口提交单帧 HUD 批次，或设置与移除每帧绘制的持久层。命令包括文本、矩形、进度条和资源包纹理。 mcpe.Render 是过程式 API 门面，RenderClass 是现有 OOP 构造器别名，mcpe.render 是已创建的包装实例。对过程式 proxy 使用 new 会得到缺少包装方法的空对象。 submitWorld 在客户端当前视角维度绘制单帧线段和线框盒。",
    "returns": "Promise<RenderReceipt>",
    "thread": "HUD render thread -> Node completion queue",
    "async": "异步入队 · client only",
    "errors": "采用 Render.submit 的参数和生命周期校验。纹理缺失时整批以 RENDER_TEXTURE_NOT_FOUND 拒绝。",
    "example": "if ((await Runtime.connection()).connected && await Runtime.hasClientSurface()) {\n  const receipt = await mcpe.render.setLayer(\"quest\", [\n    { op: \"rect\", x: 8, y: 8, width: 88, height: 14, color: \"#00000080\" },\n    { op: \"text\", text: \"任务进行中\", x: 12, y: 11, color: \"#ffffff\" }\n  ]);\n  console.log(receipt.frameId, receipt.commandCount);\n}\n// 任务结束时调用 await mcpe.render.removeLayer(\"quest\");"
  },
  {
    id: "mcpe.Events",
    category: "oop",
    side: "both",
    signature:
      "mcpe.events.before/on/once/after(name, listener, options?): Subscription; dispatch<T>(name, data, options?): Promise<EventDispatchResult>",
    description:
      "冻结的事件 facade。before/on/once/after 订阅和 dispatch 都在当前 Node isolate 排队，before 支持 waitUntil 和取消。卸载时订阅失效，排队派发以 MOD_UNLOADED 拒绝。",
    returns: "Subscription / Promise<EventDispatchResult>",
    thread: "Node event queue",
    async: "异步 · before/after listener",
    errors:
      "事件按 Node isolate 队列顺序处理。运行中的 JS 回调不会被强制终止，但事件 signal 会在卸载时 abort。",
    example:
      'mcpe.events.before("world.setBlock.before", event => {\n  if (event.data.previousBlock.id === "minecraft:bedrock" || event.data.blockEntityId !== null) {\n    event.cancel("保留受保护方块或已有方块实体");\n  }\n});\nmcpe.events.after("world.setBlock.after", event => {\n  console.log(event.data.block.id, event.data.currentBlock?.id);\n  console.log(event.data.accepted, event.data.changed, event.data.writeInvoked, event.data.reason);\n});',
  },
  {
    "id": "mcpe.Runtime",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.current/side/isServer/isClient/hasClientSurface/connection/capabilities/hasCapability/checkCapability/resolveLibrary(...); currentWorld(options?): Promise<World | null>; currentPlayer(options?): Promise<Player | null>",
    "description": "冻结的运行时 facade。查询当前模组、当前模组默认世界执行侧、连接快照、能力和依赖元数据，不保存 Level 或 Java 原生指针。 mcpe.Runtime 是过程式 API 门面，RuntimeClass 是现有 OOP 构造器别名，mcpe.runtime 是已创建的包装实例。对过程式 proxy 使用 new 会得到缺少包装方法的空对象。",
    "returns": "Promise<runtime snapshot/result>",
    "thread": "Node -> Runtime bridge -> Node",
    "async": "异步 · server / client",
    "errors": "模组卸载后查询返回 MOD_UNLOADED，未连接世界时 side 为 none 且 isServer/isClient 均为 false。",
    "example": "const side = await mcpe.runtime.side();\nconst hasUi = await mcpe.runtime.hasClientSurface();\nconst check = await mcpe.runtime.checkCapability(\"world.read\");\nconsole.log(side, hasUi, check.state);"
  },
  {
    id: "events.on",
    category: "events",
    signature:
      "events.on<T>(name: string, listener: (event: T) => void | Promise<void>, options?: ListenerOptions): Subscription",
    description:
      "订阅引擎或游戏事件。默认按模组串行处理事件回调，监听器可以异步等待 API 结果。engine.init 在脚本入口加载后、内容注册冻结与原生物化前执行，宿主等待 before/on/after 监听器返回的 Promise 和 before.waitUntil 后继续初始化。该阶段尚无连接世界，world/player/entity/blockEntity/command API 立即以 WORLD_NOT_CONNECTED 拒绝。init 监听器异常、取消或等待拒绝使 Host 启动失败，未完成的监听器保持初始化等待。world.created、world.tick 和 world.stopping 是宿主通知，回调不能回滚已完成的生命周期动作。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。卸载模组时订阅会自动清理。",
    example:
      'events.on("world.tick", async event => {\n  const snapshot = await Game.world.snapshot(event.worldId);\n  console.log(snapshot.tick);\n});',
  },
  {
    id: "events.once",
    category: "events",
    signature:
      "events.once<T>(name: string, listener: (event: T) => void | Promise<void>, options?: ListenerOptions): Subscription",
    description:
      "订阅一次事件后自动取消。回调仍在 Node 线程执行，engine.init 的返回 Promise 同样参与内容冻结前的启动等待，失败由 Host 启动失败处理。生命周期通知的迟到事件可能因模组卸载而丢弃。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。模组卸载会取消尚未触发的订阅。",
    example:
      'events.once("world.created", async event => {\n  console.log("world", event.worldId);\n});',
  },
  {
    id: "events.nativeWorld",
    category: "events",
    side: "server",
    signature: "events.on(name, listener, options?) / events.after(name, listener, options?)",
    description:
      "观察权威世界的原生实体生成、受伤、死亡、方块实体创建与移除、区块加载与卸载、玩家加入与断开，以及托管世界本地玩家实际完成的背包与工作台合成。entity.move 每 5 个原生 tick 采样权威玩家位置，只在同维度位置改变时通知。区块加载和卸载共享 chunkInstanceId。自定义方块的原生随机刻和计划刻通过 block.tick 异步通知。事件使用递归冻结的值快照。",
    returns: "Subscription",
    thread: "游戏线程 -> Node 线程",
    async: "同步注册 · 异步通知",
    errors: "事件只支持 on、once、after 观察阶段。世界关闭时跳过仍在排队的旧世界观察。",
    example:
      'events.on("entity.death", event => {\n  console.log(event.worldId, event.entityId, event.cause, event.sourceId);\n});\nevents.on("world.chunk.load", event => {\n  console.log(event.dimensionId, event.chunkPosition, event.chunkInstanceId);\n});\nevents.after("player.craft", event => {\n  console.log(event.data.recipeUuid, event.data.input, event.data.output);\n});',
  },
  {
    id: "events.world.structure.generate",
    category: "events",
    side: "server",
    status: "implemented",
    signature: 'events.on("world.structure.generate.after", listener)',
    description: "观察自然生成富结构的原生安装与存档恢复。载荷包含规则、模板、维度、区块实例、原点、安装进度、地图来源 ID、实际补入地图数、completed 和错误。摘要不含完整 typed NBT、像素和 ModData。原生生成不等待 Node。",
    returns: "Subscription",
    thread: "游戏线程 -> Node 线程",
    async: "同步注册 · 异步观察",
    errors: "缺模组或定义变化时保留原始计划与进度，恢复相同定义后继续。未完成区块暂不参与正常读取、tick 和发送。中途异常保留已发生效果，partialEffects 表示本次失败已进入原生写入或创建地图。相同错误且无新进度时不重复通知。",
    example: 'events.on("world.structure.generate.after", event => {\n  console.log(event.ruleId, event.dimensionId, event.chunkPosition);\n  console.log(event.blocksInstalled, event.blockEntitiesInstalled, event.mapsCreated);\n  if (!event.completed) console.log(event.error, event.partialEffects);\n});',
  },
  {
    id: "events.blockEntity.set",
    category: "events",
    side: "server",
    signature: 'events.before("blockEntity.set.before", listener) / events.after("blockEntity.set.after", listener)',
    description:
      "监听 Game.blockEntity.set 的自定义状态或容器槽位写入。before 报告旧值与请求值，任一模组取消即拒绝。宿主提交前复核世界、区块、目标方块、实体实例与被写入字段的原始值。after 报告是否接受，成功时含实际写入字段。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "门禁最多等待 20 个游戏 tick。目标或旧值变化时返回 EVENT_GATE_STATE_CHANGED。",
    example:
      'events.before("blockEntity.set.before", event => {\n  if (event.data.blockEntityType === "example:counter_state"\n      && event.data.requested.containerSlots?.some(entry => entry.slot === 0 && entry.item === null)) {\n    event.cancel("保留第 0 槽");\n  }\n});\nevents.after("blockEntity.set.after", event => {\n  console.log(event.data.blockEntityId, event.data.accepted, event.data.reason);\n});',
  },
  {
    id: "events.itemUseInAir",
    category: "events",
    side: "server",
    signature: 'events.before("item.use.before", listener) / events.after("item.use.after", listener)',
    description:
      "异步检查本地即时空中使用和远程投掷。雪球、鸡蛋、经验瓶使用原投掷能力，末影珍珠与喷溅药水使用独立协商能力。协商客户端停止消耗预测，服务端按真实选中物品生成原生实体后才扣物品。喷溅药水保留真实 aux、图标与效果，自定义物品保留其命名空间身份和原生投掷 profile。position 报告门禁创建时的位置，launched 报告实际生成结果。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "20 游戏 tick 无结果时拒绝。选中槽、快捷栏链接、完整物品堆叠、游戏模式、维度或原区块实例变化时拒绝。投射物未加入世界时保留物品。",
    example:
      'events.before("item.use.before", event => {\n  if (event.data.item.id === "example:restricted_projectile") event.cancel("restricted projectile");\n});\nevents.after("item.use.after", event => {\n  console.log(event.data.accepted, event.data.launched, event.data.itemChanged, event.data.reason);\n});',
  },
  {
    id: "events.pairedPlacement",
    category: "events",
    side: "server",
    signature: 'events.before("block.place.before", listener) / events.after("block.place.after", listener)',
    description:
      "本地玩家或协商支持的远程玩家将门或床放入两个空位置时，block.place.before 提供两格计划。远程客户端停止放置和扣物品预测，服务端先检查点击门禁，再检查两格门禁。整组获准后复核玩家实例、支撑、区块、方向和完整选中物品，写入两格后才扣除物品，并向远程玩家同步两格与物品栏。替换已有方块使用原生移除与放置流程。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "等待期间任一目标格、支撑、门的铰链相邻格或选中物品发生变化时，会拒绝整组。",
    example:
      'events.before("block.place.before", event => {\n  if (event.data.placementKind === "bed" && event.data.blocks?.some(({ position }) => position.x >= 20)) {\n    event.cancel("restricted side of the room");\n  }\n});\nevents.after("block.place.after", event => {\n  if (event.data.placementKind) console.log(event.data.source, event.data.accepted, event.data.currentBlocks);\n});',
  },
  {
    id: "events.heldItemUse",
    category: "events",
    side: "server",
    signature: 'events.on("item.use.start" | "item.use.release" | "item.use.complete", listener)',
    description:
      "观察权威持用状态的开始、释放和计时完成。本地与协商支持的远程弓箭使用 item.use.release.before/after。客户端保留拉弓动画，服务端从收到持弓请求后计算蓄力，释放包只表示松开按键。服务端立即结束持用并保存当时的位置、姿态、速度和剩余 tick，获准并成功生成箭后才扣弹药与耐久。",
    returns: "Subscription",
    thread: "游戏线程 -> Node 线程",
    async: "同步注册 · 异步通知",
    errors: "门禁超时、玩家实例或权限改变、快捷栏或完整物品栏改变、开始新持用、发射区块替换时拒绝发射。远程接受和拒绝均同步权威物品栏。",
    example:
      'events.on("item.use.start", event => {\n  console.log(event.item.id, event.remainingTicks);\n});\nevents.before("item.use.release.before", event => {\n  console.log(event.data.playerKind, event.data.position);\n  if (event.data.durationTicks - event.data.remainingTicks < 12) event.cancel("shot needs more charge");\n});\nevents.after("item.use.release.after", event => {\n  console.log(event.data.playerKind, event.data.launched, event.data.reason);\n});',
  },
  {
    id: "events.apiEntitySpawn",
    category: "events",
    side: "both",
    signature: 'events.before("entity.spawn.before", listener) / events.after("entity.spawn.after", listener)',
    description:
      "检查 Game.entity.spawn、World.spawnEntity 与含 spawnEntity 的 enqueue 批次。整批先验证目标维度、可写已加载区块与自定义实体注册记录，再共同等待一次 before。requests 按原顺序报告生成和同批消息，生成项含 entityType、position、dimensionId、chunkInstanceId 和 registration。恢复时整批重验，获准后逐条调用原生工厂和 addEntity。after 的 results 逐项报告 spawned、failed 或 notSubmitted，spawnedCount 记录实际成功数。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "20 游戏 tick 未决时拒绝。generation、注册资料、目标维度或区块改变会在整批提交前拒绝。原生构造或 addEntity 失败通过 after 逐项报告，部分已生成实体保留在世界，Promise 以实际失败码拒绝。",
    example:
      'events.before("entity.spawn.before", event => {\n  if (event.data.requests.some(request => request.operation === "spawnEntity"\n      && request.dimensionId === "example:protected")) event.cancel("protected dimension");\n});\nmcpe.events.after("entity.spawn.after", event => {\n  for (const result of event.data.results) console.log(result.batchIndex, result.status, result.entityId, result.reason);\n});',
  },
  {
    id: "events.consumableComplete",
    category: "events",
    side: "server",
    signature: 'events.before("item.use.complete.before", listener) / events.after("item.use.complete.after", listener)',
    description:
      "食物、牛奶与饮用药水在服务端计时结束后进入完成门禁，覆盖托管本地玩家和协商支持的远程玩家。before 提供原物品、服务端 durationTicks、remainingTicks=0 与结束位置，恢复时复核玩家实例、持用代数、完整库存 NBT、快捷栏、区块和权限。获准后统一执行原生效果、消耗和容器返回。after 的 completed 报告实际结算，提交后 resultItem 提供选中槽结果，item.use.complete 继续观察实际完成。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "20 游戏 tick 未决时拒绝。开始新持用、库存或区块改变时拒绝旧完成意图。容器放不下返回 ITEM_USE_REMAINDER_FULL，转换物品未解析返回 ITEM_USE_REMAINDER_UNAVAILABLE。拒绝发生在消耗与效果之前，远程结算同步权威库存。",
    example:
      'events.before("item.use.complete.before", event => {\n  if (event.data.item.id === "example:restricted_food") event.cancel("food restricted here");\n});\nmcpe.events.after("item.use.complete.after", event => {\n  console.log(event.data.playerKind, event.data.completed, event.data.resultItem, event.data.reason);\n});',
  },
  {
    id: "events.personalCraft",
    category: "events",
    side: "server",
    signature: 'events.before("player.craft.before", listener) / events.after("player.craft.after", listener)',
    description:
      "协商支持的远程客户端可请求经典背包 2×2 配方，或服务端活动工作台会话中的 3×3 配方。服务端查找实际静态配方，计算食材、产物与完整物品栏结果。工作台事件还提供 craftingType=2、workbenchSessionId 和 workbenchPosition。门禁获准前双方保留原槽位，恢复时复核同一玩家、会话、工作台、区块、权限和完整物品 NBT。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "配方、物品栏、快捷栏链接、工作台会话或世界状态改变时拒绝。关闭工作台、离开 12 格或切换维度会使会话失效。产物需要放得进背包，结算后同步权威物品栏。",
    example:
      'events.before("player.craft.before", event => {\n  if (event.data.craftingType === 2) console.log(event.data.workbenchSessionId, event.data.workbenchPosition);\n  if (event.data.output.some(item => item.id === "example:restricted")) event.cancel("recipe blocked");\n});\nevents.after("player.craft.after", event => {\n  console.log(event.data.accepted, event.data.recipeUuid, event.data.reason);\n});',
  },
  {
    id: "events.commandExecute",
    category: "events",
    side: "server",
    signature: 'events.on("command.execute", listener, options?)',
    description:
      "观察托管世界本地玩家或已认证的远程管理员在聊天框执行的模组指令。指令回调在服务端游戏线程结算后派发，参数沿用解析器传给模组回调的值。",
    returns: "Subscription",
    thread: "游戏线程 -> Node 线程",
    async: "同步注册 · 异步通知",
    errors: "世界或对应玩家实例失效时跳过迟到通知。远程斜杠指令要求原生管理员权限。",
    example:
      'events.on("command.execute", event => {\n  console.log(event.playerId, event.source, event.command, event.args, event.success);\n});',
  },
  {
    id: "events.before",
    category: "events",
    signature:
      "events.before<T>(name: string, listener: (event: BeforeEvent<T>) => void | Promise<void>, options?: EventListenerOptions): Subscription",
    description:
      "在宿主默认写入前运行监听器。Host before gate 使用独立可重入调度，不会因同模组普通事件 FIFO 中的监听器等待 Game API 写入而自锁。载荷为每个模组单独创建的递归冻结副本。所有已加载模组都能观察并拦截已接入动作，任一模组取消、失败或卸载即立即且仅拒绝一次，不等待其他挂起监听器。由模组 Game API 发起的 world/setBlock/player/entity 写入事件在载荷根部含 sourceModId；网络玩家动作事件不含该字段。当前挂点包括单条 setBlock、玩家状态/游戏类型/床上睡眠与唤醒/营养和 exhaustion/快捷栏/背包/护甲/附魔写入、模组私有方块实体 ModData、认证玩家聊天、实体字段/属性与交互动作、方块 break/use，以及世界天气、出生点、昼夜循环、普通实体生成、自然生物生成和敌对生物生成设置。监听器可用 waitUntil 等待异步检查，再调用 cancel/preventDefault 取消。聊天 before 仅在服务端有效玩家消息广播前派发，不含不可信 packet source；空消息、无效 UTF-8 或超限消息不派发 before。游戏 gate 最多等待 20 个游戏 tick，超时默认拒绝。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "异步串行",
    errors:
      "before 监听器失败或任一已加载模组取消都会拒绝默认阶段。游戏 before gate 最多等待 20 个游戏 tick，超时以 EVENT_GATE_TIMEOUT 拒绝。聊天校验失败 CHAT_EMPTY、CHAT_INVALID_UTF8、CHAT_TOO_LARGE 不派发 before，而由 after 报告。options.signal 只解除订阅，dispatch 的 RequestOptions.signal 才会取消自定义事件默认阶段。超时不会强制停止正在运行的 JS 回调。不可取消事件调用 cancel 返回 false。",
    example:
      "events.before(\"block.break.before\", event => {\n  if (event.data.block.id === \"example:protected\") event.cancel(\"protected block\");\n});\nevents.after(\"block.break.after\", event => {\n  console.log(event.data.accepted, event.data.reason, event.data.face);\n});\n// block.break is authoritative-server only. Client prediction does not dispatch it.\nevents.before('block.use.before', event => {\n  if (event.data.adjacentBlock.id === 'example:protected') event.cancel('protected target');\n});\nevents.after('block.use.after', event => {\n  console.log(event.data.accepted, event.data.reason, event.data.selectedItem);\n});\n// block.use is server-authoritative for UseItemPacket face 0..5 only.\nevents.before('block.place.before', event => {\n  if (event.data.block.id === 'example:restricted_block') event.cancel('restricted block');\n});\nevents.after('block.place.after', event => {\n  if (event.data.accepted) console.log(event.data.currentBlock);\n  else console.log(event.data.reason);\n});\n// block.place covers ordinary BlockItem placement in hosted and negotiated remote sessions.\nevents.before('player.chat.before', event => {\n  if (event.data.message.startsWith('!blocked')) event.cancel('chat blocked');\n});\nevents.after('player.chat.after', event => {\n  if (event.data.accepted) console.log(event.data.playerName, event.data.message);\n  else console.log(event.data.playerName, event.data.reason);\n});\n// Chat hooks use authenticated server player identity and never expose packet source.\nevents.before('entity.dismount.before', event => {\n  if (event.data.targetEntityId === 'example:protected_mount') event.cancel('dismount blocked');\n});\nevents.after('entity.dismount.after', event => {\n  console.log(event.data.accepted, event.data.targetEntityId, event.data.reason);\n});\nevents.before('entity.attack.before', event => {\n  if (event.data.targetType === 'Zombie') event.cancel('do not attack zombies');\n});\nevents.before('entity.interact.before', event => {\n  if (event.data.targetType === 'Villager') event.cancel('interaction disabled');\n});",
  },
  {
    id: "events.after",
    category: "events",
    signature:
      "events.after<T>(name: string, listener: (event: AfterEvent<T>) => void | Promise<void>, options?: EventListenerOptions): Subscription",
    description:
      "在模组事件默认行为完成、取消或失败后运行监听器。Host after 与 before 使用独立可重入调度，不受普通事件 FIFO 阻塞。载荷按模组独立递归冻结后广播，已接入的游戏 after 事件发给所有已加载模组。模组 Game API 发起的 world/setBlock/player/entity 写入事件根部含 sourceModId，网络玩家动作事件不含该字段。事件覆盖单条 setBlock、玩家状态/游戏类型/床上睡眠与唤醒/营养和 exhaustion/容器/权限/挥手/背包/护甲/附魔写入、模组私有方块实体 ModData、服务端认证玩家聊天、实体字段/属性写入、实体动作，以及世界天气、出生点、昼夜循环、生成设置。player.chat.after 对每个已认证聊天尝试恰好派发一次，包括空消息、无效 UTF-8、超限、before 取消和 gate 超时。校验失败时 accepted=false，并用 CHAT_EMPTY、CHAT_INVALID_UTF8 或 CHAT_TOO_LARGE 说明拒绝原因；无效 UTF-8 的 message 省略。聊天载荷使用认证的 playerId/playerName，不包含不可信 packet source。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "异步串行",
    errors:
      "dispatch 完成后事件作用域 signal 进入 aborted 状态。解除订阅不会中断已在运行的 JS 回调。",
    example:
      "events.after(\"entity.onFire.set.after\", event => {\n  if (event.data.accepted) {\n    console.log(event.data.entityId, event.data.current?.isOnFire);\n  } else {\n    console.log(event.data.reason);\n  }\n});\nevents.after('player.chat.after', event => {\n  if (event.data.accepted) {\n    console.log(event.data.playerName, event.data.message);\n  } else {\n    console.log(event.data.playerName, event.data.reason);\n  }\n});\nevents.after('entity.attack.after', event => {\n  console.log(event.data.targetType, event.data.accepted, event.data.reason);\n});\nevents.after('entity.interact.after', event => {\n  console.log(event.data.targetEntityId, event.data.accepted);\n});",
  },
  {
    id: "events.dispatch",
    category: "events",
    signature:
      "events.dispatch<T>(name: string, data: T, options?: RequestOptions): Promise<EventDispatchResult>",
    description:
      "派发模组自定义事件并等待 before、默认处理和 after 阶段完成。事件处理始终回到当前模组的 Node isolate。",
    returns: "Promise<EventDispatchResult>",
    thread: "Node 线程 -> 事件队列",
    async: "异步",
    errors:
      "模组上下文失效时 Promise 会拒绝。before 取消、AbortSignal 取消和 waitUntil 失败会在 EventDispatchResult 中返回 canceled 与 cancellationReason。",
    example:
      'const result = await events.dispatch("example.ready", {\n  source: "startup"\n});\nconsole.log(result.canceled);',
  },
  {
    id: "Game.world.snapshot",
    category: "game",
    signature:
      "Game.world.snapshot(worldId: WorldId, options?: RequestOptions): Promise<WorldSnapshot>",
    description:
      "服务端读取权威世界数据，客户端读取当前连接世界的本地可见副本。当前宿主返回 worldId、tick、revision、playerIds、observedOn 和 authoritative。revision 是宿主请求序列，不是存档版本或远程确认版本。",
    returns: "Promise<WorldSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。世界关闭时以 WORLD_CLOSED 结束。调用方取消和超时选项当前不由普通宿主请求处理。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconsole.log(snapshot.tick, snapshot.revision, snapshot.observedOn, snapshot.authoritative);',
  },
  {
    id: "Game.math.add",
    category: "runtime",
    signature: "Game.math.add(...values: number[]): Promise<number>",
    description:
      "把数值计算排入 Compute worker。输入按值复制，结果回到当前模组的 Node isolate，worker 队列容量不设上限。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors:
      "参数非数值或非有限值时返回稳定错误。输入批次限制为最多 64 个数值，计算队列容量不设上限。",
    example: "const total = await Game.math.add(1, 2, 3);",
  },
  {
    id: "Game.math.subtract",
    category: "runtime",
    signature: "Game.math.subtract(...values: number[]): Promise<number>",
    description:
      "把多个有限数值按从左到右的顺序相减，输入和结果都只在 Compute worker 间传递数值副本。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example:
      "const remaining = await Game.math.subtract(100, 25, 5);\nconsole.log(remaining); // 70",
  },
  {
    id: "Game.math.multiply",
    category: "math",
    signature: "Game.math.multiply(...values: number[]): Promise<number>",
    description: "计算有限数值的乘积，输入按值复制到 Compute worker。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example:
      "const area = await Game.math.multiply(4, 6);\nconsole.log(area); // 24",
  },
  {
    id: "Game.math.divide",
    category: "math",
    signature: "Game.math.divide(left: number, right: number): Promise<number>",
    description: "用 left 除以 right，并在计算 worker 校验除数和有限数值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "参数必须是有限数值，除数不能为 0。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example:
      "const ratio = await Game.math.divide(21, 3);\nconsole.log(ratio); // 7",
  },
  {
    id: "Game.math.min",
    category: "math",
    signature: "Game.math.min(...values: number[]): Promise<number>",
    description: "从有限数值列表中返回最小值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example:
      "const lowest = await Game.math.min(8, 3, 12, -1);\nconsole.log(lowest); // -1",
  },
  {
    id: "Game.math.max",
    category: "math",
    signature: "Game.math.max(...values: number[]): Promise<number>",
    description: "从有限数值列表中返回最大值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example:
      "const highest = await Game.math.max(8, 3, 12, -1);\nconsole.log(highest); // 12",
  },
  {
    id: "Game.math.lerp",
    category: "math",
    signature:
      "Game.math.lerp(left: number, right: number, amount: number): Promise<number>",
    description:
      "按 left + (right - left) * amount 计算线性插值，不会自动限制 amount 的范围。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "三个参数都必须是有限数值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example:
      "const midpoint = await Game.math.lerp(10, 30, 0.5);\nconsole.log(midpoint); // 20",
  },
  {
    id: "Game.math.abs",
    category: "math",
    signature: "Game.math.abs(value: number): Promise<number>",
    description: "在计算 worker 返回有限数值的绝对值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "参数必须是有限数值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example:
      "const magnitude = await Game.math.abs(-12);\nconsole.log(magnitude); // 12",
  },
  {
    id: "Game.math.sqrt",
    category: "math",
    signature: "Game.math.sqrt(value: number): Promise<number>",
    description: "在计算 worker 计算有限非负数值的平方根。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "负数返回 COMPUTE_SQRT_DOMAIN，非有限参数或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const root = await Game.math.sqrt(81);\nconsole.log(root); // 9",
  },
  {
    id: "Game.math.sin",
    category: "math",
    signature: "Game.math.sin(value: number): Promise<number>",
    description: "计算以弧度为单位的正弦值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "参数必须是有限弧度值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example:
      "const value = await Game.math.sin(Math.PI / 2);\nconsole.log(value); // 1",
  },
  {
    id: "Game.math.cos",
    category: "math",
    signature: "Game.math.cos(value: number): Promise<number>",
    description: "计算以弧度为单位的余弦值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors:
      "参数必须是有限弧度值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const value = await Game.math.cos(0);\nconsole.log(value); // 1",
  },
  {
    id: "Game.world.getBlock",
    category: "game",
    signature:
      "Game.world.getBlock(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockState | null>",
    description:
      "在游戏线程读取指定世界与维度的方块状态，并把副本返回给脚本。dimensionId 必须显式传入，支持 overworld、nether 和已创建的自定义维度。坐标 x/z 范围为 ±30000000，y 范围为 0 到 127。客户端仅能读取当前连接世界可见数据。",
    returns: "Promise<BlockState | null>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度不存在或尚未创建时返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。世界关闭时返回 WORLD_CLOSED。调用方取消和超时选项当前不由普通宿主请求处理。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst block = await Game.world.getBlock(connection.worldId, "overworld", {\n  x: 8,\n  y: 64,\n  z: 8\n});',
  },
  {
    id: "Game.world.getLighting",
    category: "game",
    signature:
      "Game.world.getLighting(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldLightingSnapshot>",
    description:
      "在游戏线程读取指定维度坐标的天空光、方块光、原始光、亮度、天空可见性和天空暗化等级。所有结果是值副本，客户端返回当前连接世界的本地可见数据。",
    returns: "Promise<WorldLightingSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst light = await Game.world.getLighting(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(light.sky, light.block, light.raw, light.canSeeSky, light.authoritative);',
  },
  {
    id: "Game.world.getClimate",
    category: "game",
    signature:
      "Game.world.getClimate(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldClimateSnapshot>",
    description:
      "在游戏线程读取指定维度坐标的雪温、湿润状态、草颜色和水/冰/火环境标记。结果是不可变值副本，客户端返回当前连接世界的本地可见数据。",
    returns: "Promise<WorldClimateSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst climate = await Game.world.getClimate(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(climate.snowTemperature, climate.humid, climate.grassColor, climate.water);',
  },
  {
    id: "Game.world.getBiome",
    category: "game",
    signature:
      "Game.world.getBiome(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BiomeSnapshot>",
    description:
      "在游戏线程读取请求位置所属生物群系的值快照。biomeId 是规范命名空间 ID，name 是显示名称，runtimeId 是当前进程中的数字句柄，type 是 Biome::getBiomeType() 原始枚举整数，temperature/downfall 来自原版 Biome，grassColor 在精确 BlockPos 采样，waterColor 是源 Biome 的 ARGB，underwaterColor 是 underwaterColor.toARGB()，foliageColor 保留 getFoliageColor() 原始整数。rainEnabled/isHumid/snowCovered 是原版布尔值，雪累积与 depth/scale 保留原始值，不附加单位推断。客户端读取当前连接 Level 的本地副本。",
    returns: "Promise<BiomeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。参数形状无效返回 INVALID_GAME_READ_REQUEST，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。世界为空或 ID 错误分别返回 WORLD_NOT_AVAILABLE、WORLD_NOT_FOUND；不支持或缺失维度返回 DIMENSION_NOT_FOUND；目标区块未加载返回 CHUNK_NOT_LOADED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst biome = await Game.world.getBiome(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(biome.biomeId, biome.name, biome.type, biome.temperature, biome.grassColor, biome.waterColor, biome.underwaterColor, biome.rainEnabled, biome.isHumid, biome.snowCovered, biome.snowAccumulationLayers);',
  },
  {
    id: "Game.world.getBlockGeometry",
    category: "game",
    status: "partial",
    signature:
      "Game.world.getBlockGeometry(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockGeometrySnapshot>",
    description:
      "在游戏线程读取指定方块的几何快照，包括碰撞、选取、视觉、遮挡盒和附加三角面数量。根据当前 aux 选择旋转、缩放和平移后的盒子坐标值副本，坐标可以超出 0..1，不包含变体声明元数据，也不暴露原生 Block 指针。",
    returns: "Promise<BlockGeometrySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · 部分接入",
    errors:
      "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst geometry = await Game.world.getBlockGeometry(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(geometry.id, geometry.custom, geometry.visualBoxes.length, geometry.triangleCount);',
  },
  {
    id: "Game.world.getBlockProperties",
    category: "game",
    signature:
      "Game.world.getBlockProperties(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockPropertiesSnapshot>",
    description:
      "在游戏线程读取指定方块的原始材质行为、破坏硬度、爆炸抗性、摩擦、阻光与发光、渲染层、属性位掩码、方块实体类型及行为 flags。快照还包含 hurtable、waterSpreadCausesSpawn、thickness、canHaveExtraData、extraRenderLayers、canBeSilkTouched、seasonTinted、canSurvive、iconYOffset、variant、calculatedVariant、color、particleColor 和 6 面 directSignals。variant 与 calculatedVariant 是不同的原生 getter 结果；颜色保留原生打包整数，不推断通道顺序。",
    returns: "Promise<BlockPropertiesSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · world.read",
    errors:
      "需要 world.read。世界不可用返回 WORLD_NOT_FOUND 或 WORLD_CLOSED，维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst properties = await Game.world.getBlockProperties(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(properties.material, properties.hardness, properties.lightBlock, properties.isSolid, properties.obstructsChests, properties.waterBlocking);\nconsole.log(properties.hurtable, properties.waterSpreadCausesSpawn, properties.thickness, properties.canHaveExtraData, properties.extraRenderLayers);\nconsole.log(properties.canBeSilkTouched, properties.seasonTinted, properties.canSurvive, properties.iconYOffset);\nconsole.log(properties.variant, properties.calculatedVariant, properties.color, properties.particleColor);\nconst faceNames = ["down", "up", "north", "south", "west", "east"];\nconst directSignalByFace = Object.fromEntries(faceNames.map((face, index) => [face, properties.directSignals[index]]));\nconsole.log(directSignalByFace);',
  },
  {
    id: "Game.world.enqueue",
    category: "game",
    signature:
      "Game.world.enqueue(worldId: WorldId, commands: readonly GameCommand[], options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "把有序命令批次排入当前 Level 的游戏 tick。支持 setBlock、spawnEntity、sendMessage，以及单条 removeEntity/teleportEntity。方块和实体移除/传送使用显式 dimensionId。spawnEntity 可显式定位内建或已创建的自定义维度，省略时在门禁前固定当前本地玩家 region 的维度。含生成的批次统一经过 entity.spawn.before/after，整批预检与重验后逐条原生生成和发送消息。含 setBlock、removeEntity 或 teleportEntity 的批次只能包含该一条命令。单条 setBlock 在门禁后重验完整原目标资料、定义及区块，未解析 BE 资料拒绝覆盖，同值为成功空操作。成功结果保留数值 accepted、tick、revision，并为 setBlock 提供 previousBlock/currentBlock、changed 和 writeInvoked。currentBlock 重读原生回调后的实际目标，客户端结果表示当前 Level 的执行。",
    returns: "Promise<CommandBatchResult>",
    thread: "游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。命令格式错误返回 INVALID_GAME_COMMAND_BATCH。多命令批次包含 setBlock 时返回 SET_BLOCK_BATCH_UNSUPPORTED，包含 removeEntity 或 teleportEntity 时返回 ENTITY_BATCH_UNSUPPORTED。方块 ID 无效返回 BLOCK_NOT_FOUND，维度未创建返回 DIMENSION_NOT_FOUND，区块未加载返回 CHUNK_NOT_LOADED。setBlock 只读区块返回 CHUNK_READ_ONLY，未解析 BE 资料为 BLOCK_ENTITY_DATA_UNRESOLVED，完整保存失败为 BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_NBT_ENCODE_FAILED，等待期间旧态变化为 EVENT_GATE_STATE_CHANGED，原生异常为 BLOCK_NATIVE_EXCEPTION 或 BLOCK_STATE_CAPTURE_FAILED。生成还可能返回 CHUNK_READ_ONLY、SPAWN_ENTITY_OUT_OF_RANGE、PLAYER_SPAWN_FORBIDDEN、ENTITY_CREATE_FAILED、ENTITY_ADD_FAILED 和门禁取消/超时/状态变化错误。实体移除和传送保留其身份、维度与玩家限制错误。队列容量不设上限，世界关闭或宿主停止时按生命周期错误结算。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await Game.world.enqueue(connection.worldId, [{\n  op: "setBlock",\n  dimensionId: "overworld",\n  position: { x: 8, y: 64, z: 8 },\n  block: { id: "minecraft:stone", aux: 0 }\n}]);\nconsole.log(receipt.accepted, receipt.tick, receipt.revision);\nconsole.log(receipt.previousBlock?.id, receipt.currentBlock?.id);\nconsole.log(receipt.changed, receipt.writeInvoked, receipt.authoritative);',
  },
  {
    id: "Game.world.getCircuitState",
    category: "game",
    signature: "Game.world.getCircuitState(worldId, dimensionId, position, options?): Promise<CircuitState>",
    description: "读取服务端原生电路组件的强度、方向和直接供电标记。pendingStrength 是生产者下一次原生求值待应用的强度，其他组件为 null。未创建组件时 available=false。",
    returns: "Promise<CircuitState>",
    thread: "游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.read。区块未加载返回 CHUNK_NOT_LOADED。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst circuit = await world.getCircuitState("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(circuit.available, circuit.strength);',
  },
  {
    id: "Game.world.setCircuitStrength",
    category: "game",
    signature: "Game.world.setCircuitStrength(worldId, dimensionId, position, strength, options?): Promise<CircuitStrengthResult>",
    description: "通过 world.circuit.strength.set.before/after 调用原生组件强度 setter。批准后复核组件实例、区块与旧状态。生产者可能在下一次原生求值才应用强度，result.requestedStrength 为请求值，strength 和 pendingStrength 分别报告当前与待应用值。后续原生电路可重新计算。",
    returns: "Promise<CircuitStrengthResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.write。strength 为 0 到 15。无组件返回 CIRCUIT_COMPONENT_NOT_FOUND，组件计算锁定时返回 CIRCUIT_BUSY，等待期间状态变化返回 CIRCUIT_STATE_CHANGED。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await world.setCircuitStrength("overworld", { x: 8, y: 64, z: 8 }, 15);\nconsole.log(result.requestedStrength, result.strength, result.pendingStrength, result.changed);',
  },
  {
    id: "Game.world.getBlockTickSchedule",
    category: "game",
    side: "both",
    signature: "Game.world.getBlockTickSchedule(worldId, dimensionId, position, options?): Promise<BlockTickSchedule>",
    description: "读取当前方块类型在已加载区块中的计划刻。dueTicks 与 worldTick 用十进制字符串保留 64 位精度，dueTicks 按到期时间排序。",
    returns: "Promise<BlockTickSchedule>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors: "需要 world.read。缺少已加载区块时返回 CHUNK_NOT_LOADED。客户端结果来自本地队列。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst state = await world.getBlockTickSchedule("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(state.pending, state.dueTicks);',
  },
  {
    id: "Game.world.scheduleBlockTick",
    category: "game",
    signature: "Game.world.scheduleBlockTick(worldId, dimensionId, position, delayTicks, options?): Promise<BlockTickMutationResult>",
    description: "为当前非空气方块新增原生计划刻。world.blockTick.schedule.before 可以取消。批准后复核区块实例与方块状态，从实际提交时开始计算延迟。",
    returns: "Promise<BlockTickMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.write。delayTicks 为 1 到 2147483647。空气或缺失定义返回 BLOCK_TICK_TARGET_UNAVAILABLE。原版方块沿用原生 tick 行为，自定义计划刻方块会产生 block.tick 观察。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await world.scheduleBlockTick("overworld", { x: 8, y: 64, z: 8 }, 40);\nconsole.log(result.scheduledForTick);',
  },
  {
    id: "Game.world.cancelBlockTicks",
    category: "game",
    signature: "Game.world.cancelBlockTicks(worldId, dimensionId, position, options?): Promise<BlockTickMutationResult>",
    description: "撤销当前方块类型在指定位置的全部待执行计划刻。world.blockTick.cancel.before 可取消。批准前队列内容发生变化时拒绝请求。",
    returns: "Promise<BlockTickMutationResult>",
    thread: "游戏线程 → Node before → 游戏线程 → Node",
    async: "异步 · server only",
    errors: "需要 world.write 和有效的非空气方块。等待期间队列变化返回 BLOCK_TICK_SCHEDULE_CHANGED。后续原生逻辑仍可创建新计划刻。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await world.cancelBlockTicks("overworld", { x: 8, y: 64, z: 8 });\nconsole.log(result.changed, result.pending);',
  },
  {
    id: "Game.world.raycastBlocks",
    category: "game",
    side: "both",
    signature: "Game.world.raycastBlocks(worldId, dimensionId, start, end, options?): Promise<BlockRaycastHit | null>",
    description:
      "沿起点到终点的线段查询首个命中的方块。使用原生选取形状，能识别自定义方块的组合选取盒。includeLiquids 允许选取原版规则可命中的流体面，requireCollisionShape 跳过无碰撞形状的方块。未命中返回 null。",
    returns: "Promise<BlockRaycastHit | null>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors:
      "需要 world.read。两点必须是维度高度内的有限坐标。路径遇到未加载区块时返回 CHUNK_NOT_LOADED，步数超过 4096 格跨度或受数值精度影响而无法完成时返回 RAYCAST_TRAVERSAL_LIMIT。",
    example:
      'const { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst hit = await Game.world.raycastBlocks(worldId, "overworld", { x: 8.5, y: 70, z: 8.5 }, { x: 8.5, y: 60, z: 8.5 }, { includeLiquids: true });\nif (hit) console.log(hit.block.id, hit.blockPosition, hit.face);',
  },
  {
    id: "mcpe.World.raycastBlocks",
    category: "oop",
    side: "both",
    signature: "world.raycastBlocks(dimensionId, start, end, options?): Promise<BlockRaycastHit | null>",
    description: "使用当前 World 句柄查询一条线段上的首个方块命中。",
    returns: "Promise<BlockRaycastHit | null>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors: "遵循 Game.world.raycastBlocks 的区块加载、权限和范围检查。",
    example:
      'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst hit = await world.raycastBlocks("overworld", { x: 8.5, y: 70, z: 8.5 }, { x: 8.5, y: 60, z: 8.5 });\nconsole.log(hit?.distance);',
  },
  {
    id: "Game.world.raycastEntities",
    category: "game",
    side: "both",
    signature: "Game.world.raycastEntities(worldId, dimensionId, start, end, options?): Promise<EntityRaycastHit | null>",
    description:
      "使用原生方块形状判断遮挡，并查询首个可选取实体。options.excludeEntityId 可排除发出射线的玩家或其他实体。返回命中位置、距离和实体值副本。",
    returns: "Promise<EntityRaycastHit | null>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors: "需要 world.read。遇到未加载区块时返回 CHUNK_NOT_LOADED，最大原生格跨度为 512。排除 ID 为稳定实体标识。",
    example:
      'const { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst hit = await Game.world.raycastEntities(worldId, "overworld", { x: 8.5, y: 65, z: 8.5 }, { x: 14.5, y: 65, z: 8.5 });\nif (hit) console.log(hit.entity.id, hit.entity.type);',
  },
  {
    id: "mcpe.World.raycastEntities",
    category: "oop",
    side: "both",
    signature: "world.raycastEntities(dimensionId, start, end, options?): Promise<EntityRaycastHit | null>",
    description: "通过 World 句柄查询实体命中。可将结果的稳定 ID 传给 world.entity。",
    returns: "Promise<EntityRaycastHit | null>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors: "遵循 Game.world.raycastEntities 的权限、范围和区块加载校验。",
    example:
      'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst hit = await world.raycastEntities("overworld", { x: 8.5, y: 65, z: 8.5 }, { x: 14.5, y: 65, z: 8.5 });\nif (hit) console.log(await world.entity(hit.entity.id).get());',
  },
  {
    id: "Game.world.playSound",
    category: "game",
    side: "both",
    signature: "Game.world.playSound(worldId, dimensionId, soundId, position, options?): Promise<WorldSoundResult>",
    description:
      "在指定维度和位置分发空间音效。soundId 接受原版名称或已注册的命名空间 ID。服务端向跟踪该位置且协商支持的客户端发送，客户端请求只分发到本地。before 可取消，after 给出本地分发状态和远程包数量。能否听见声音取决于客户端音量和资源。",
    returns: "Promise<WorldSoundResult>",
    thread: "游戏线程 → Node before → 游戏线程分发 → Node",
    async: "异步 · 双端",
    errors:
      "需要 world.write。volume 为 0 到 1，pitch 为有限正数，均默认 1。声源坐标必须在维度高度内。未注册的命名空间音效返回 WORLD_SOUND_NOT_FOUND，事件取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'const { worldId } = await Runtime.connection();\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nevents.before("world.sound.play.before", event => {\n  if (event.data.volume === 0) event.cancel("静音请求");\n});\nconst result = await Game.world.playSound(worldId, "overworld", "random.pop", { x: 8.5, y: 65, z: 9.5 }, { volume: 0.5, pitch: 1.2 });\nconsole.log(result.localDispatched, result.packetCount);',
  },
  {
    id: "mcpe.World.playSound",
    category: "oop",
    side: "both",
    signature: "world.playSound(dimensionId, soundId, position, options?): Promise<WorldSoundResult>",
    description: "通过 World 句柄在具体位置分发声音。自定义声音由匹配的客户端从活动资源包加载。",
    returns: "Promise<WorldSoundResult>",
    thread: "游戏线程 → Node before → 游戏线程分发 → Node",
    async: "异步 · 双端",
    errors: "沿用 Game.world.playSound 的维度、权限、资源和事件校验。",
    example:
      'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nawait world.playSound("overworld", "random.pop", { x: 8.5, y: 65, z: 9.5 }, { volume: 0.5 });',
  },
  {
    id: "Game.world.captureStructure",
    category: "game",
    signature: "Game.world.captureStructure(worldId, dimensionId, min, max, options?): Promise<WorldStructure>",
    description:
      "采集已加载长方体的完整存档式模板，包含空气、方块 ID/aux、typed 方块实体资料、容器 Items、物品 tag、自定义 CustomState、全部 ModData 与地图像素及父地图闭包。min/max 均包含，min 是模板原点。内部双箱和静态活塞连接使用相对坐标，选区外连接断开，运动活塞拒绝。地图保留像素、中心、缩放和原地理维度，模板外装饰引用断开。",
    returns: "Promise<WorldStructure>",
    thread: "游戏线程 → Node",
    async: "异步 · 双端",
    errors:
      "需要 world.read，复制其他模组 ModData 另需显式 world.modData.readAny，缺声明拒绝且不裁剪。包含 BE 时要求权威服务端，客户端返回 STRUCTURE_BLOCK_ENTITY_AUTHORITY_REQUIRED。坐标为整数，x/z ±30000000、y 0..127，最多 4096 格。区块缺失返回 CHUNK_NOT_LOADED，运动活塞返回 STRUCTURE_MOVING_PISTON_UNSUPPORTED，缺地图返回 STRUCTURE_MAP_NOT_FOUND。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId || !await Runtime.isServer()) throw new Error("SERVER_WORLD_REQUIRED");\n// 清单声明 world.read，包含其他模组资料时另声明 world.modData.readAny。\nconst structure = await Game.world.captureStructure(\n  connection.worldId, "overworld", { x: 8, y: 64, z: 8 }, { x: 11, y: 67, z: 11 }\n);\nconsole.log(structure.blocks.filter(cell => cell.blockEntity).length, structure.maps?.map(map => map.sourceMapId));\n// 若已声明 storage.write，可用 Storage.set 保存完整 typed 模板。',
  },
  {
    id: "Game.world.placeStructure",
    category: "game",
    signature: "Game.world.placeStructure(worldId, dimensionId, origin, structure, options?): Promise<WorldStructurePlacementResult>",
    description:
      "依据原点放置完整存档式模板，支持捕获结果、自行定义的结构或注册 ID。原生 factory/load/save 在提交前核对 BE 类型、物品注册及自定义 schema，恢复后重验目标 BE 实例/内容、区块与注册资料。内部连接重定位，外链断开，地图每次分配全新 ID 组，同模板同源地图复用新 ID。before.structure 仅广播数量、范围和地图来源摘要，完整 typed NBT 与私有 ModData 保留在宿主。回执包含 blockEntitiesInstalled、mapsCreated、completed 和 mismatches。",
    returns: "Promise<WorldStructurePlacementResult>",
    thread: "游戏线程 → Node before → 游戏线程提交 → Node",
    async: "异步 · server only",
    errors:
      "需要 world.write，模板或覆盖目标含其他模组 ModData 时另需 world.modData.writeAny。每次1..4096格，偏移唯一，区块已加载且可写。目标BE变化返回 STRUCTURE_BLOCK_ENTITY_CHANGED，块变化返回 STRUCTURE_TARGET_CHANGED，注册变化返回 STRUCTURE_REGISTRATION_CHANGED，运动活塞拒绝。目标打开容器会关闭，同种BE替换内容，变更方块种类保留原生移除/掉落副作用。提交后异常按Promise拒绝，after.result仍给真实部分结果，已发生行为保留。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId || !await Runtime.isServer()) throw new Error("SERVER_WORLD_REQUIRED");\n// 清单声明 world.read/world.write，复制其他模组资料时另声明两项 world.modData.*Any。\nconst structure = await Game.world.captureStructure(connection.worldId, "overworld", { x: 8, y: 64, z: 8 }, { x: 11, y: 67, z: 11 });\nevents.before("world.structure.place.before", event => {\n  if (event.data.structure.bounds.min.y < 10) event.cancel("protected-range");\n});\nevents.after("world.structure.place.after", event => {\n  console.log(event.data.accepted, event.data.result?.mapsCreated, event.data.reason);\n});\nconst result = await Game.world.placeStructure(connection.worldId, "overworld", { x: 24, y: 64, z: 8 }, structure);\nconsole.log(result.completed, result.blockEntitiesInstalled, result.mismatches);',
  },
  {
    id: "mcpe.World.captureStructure",
    category: "oop",
    side: "both",
    signature: "world.captureStructure(dimensionId, min, max, options?): Promise<WorldStructure>",
    description: "通过 World 值句柄捕获完整存档式模板。复用原生 save 和 typed NBT，包含容器、CustomState、受权限控制的全部 ModData 及地图数据。内部连接转相对坐标，断外链，运动活塞拒绝。",
    returns: "Promise<WorldStructure>",
    thread: "游戏线程 → Node 值副本",
    async: "异步 · both，BE需权威服务端",
    errors: "需要 world.read，其他模组 ModData 另需 world.modData.readAny。包含BE的客户端捕获明确拒绝，复用原始API的边界与加载检查。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world || !await Runtime.isServer()) throw new Error("SERVER_WORLD_REQUIRED");\nconst template = await world.captureStructure("overworld", { x: 8, y: 64, z: 8 }, { x: 11, y: 67, z: 11 });\nconsole.log(template.blocks.filter(cell => cell.blockEntity), template.maps?.length ?? 0);',
  },
  {
    id: "mcpe.World.placeStructure",
    category: "oop",
    side: "server",
    signature: "world.placeStructure(dimensionId, origin, structure, options?): Promise<WorldStructurePlacementResult>",
    description: "通过 World 值句柄放置完整模板。复用原生预检、摘要before和实际after，每次为地图创建新ID组，保留模板内部关系并解除外部连接。结果描述最终方块/BE匹配和真实地图创建量，原生副作用保留。",
    returns: "Promise<WorldStructurePlacementResult>",
    thread: "游戏线程 → Node before摘要 → 游戏线程 → Node after",
    async: "异步 · server only",
    errors: "需要 world.write，其他模组 ModData 另需 world.modData.writeAny。before可取消且20游戏tick超时拒绝，恢复时复核目标实体、资料、区块和注册表。提交中异常仍在after.result提供部分结算。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world || !await Runtime.isServer()) throw new Error("SERVER_WORLD_REQUIRED");\nconst template = await world.captureStructure("overworld", { x: 8, y: 64, z: 8 }, { x: 11, y: 67, z: 11 });\nconst result = await world.placeStructure("overworld", { x: 24, y: 64, z: 8 }, template);\nconsole.log(result.completed, result.mapsCreated, result.blockEntitiesInstalled);',
  },
  {
    id: "Game.world.getTime",
    category: "game",
    signature:
      "Game.world.getTime(worldId: WorldId, options?: RequestOptions): Promise<number>",
    description:
      "读取 0.15.10 世界时间 tick。该方法只返回游戏线程复制出的数值，适用于服务端和当前连接世界的客户端副本。",
    returns: "Promise<number>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst time = await Game.world.getTime(connection.worldId);',
  },
  {
    id: "Game.world.getSeed",
    category: "game",
    signature:
      "Game.world.getSeed(worldId: WorldId, options?: RequestOptions): Promise<number>",
    description:
      "在游戏线程读取 Level::getSeed() 并返回无符号世界种子的数值副本。",
    returns: "Promise<number>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。世界未连接或关闭时返回 WORLD_NOT_AVAILABLE，worldId 不匹配时返回 WORLD_NOT_FOUND。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst seed = await Game.world.getSeed(connection.worldId);\nconsole.log(seed);',
  },
  {
    id: "Game.world.setTime",
    category: "game",
    signature:
      "Game.world.setTime(worldId: WorldId, time: number, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在游戏线程调用 Level::setTime()。服务端随后广播 SetTimePacket，客户端只修改当前连接世界的本地副本。revision 是宿主请求序列，executedOn 和 authoritative 表示当前本地 Level 的执行端与权威属性。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。非有限或非整数时间返回 INVALID_TIME，世界关闭时返回 WORLD_CLOSED。命令队列容量不设上限。客户端结果 authoritative 为 false。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.world.setTime(connection.worldId, 6000);\nconsole.log(result.tick, result.executedOn, result.authoritative);',
  },
  {
    id: "Game.world.getDifficulty",
    category: "game",
    signature:
      'Game.world.getDifficulty(worldId: WorldId, options?: RequestOptions): Promise<"peaceful" | "easy" | "normal" | "hard">',
    description:
      "读取游戏线程中的世界难度。返回值来自 Level::getDifficulty，客户端返回当前连接世界的本地副本。",
    returns: 'Promise<"peaceful" | "easy" | "normal" | "hard">',
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst difficulty = await Game.world.getDifficulty(connection.worldId);',
  },
  {
    id: "Game.world.getWeather",
    category: "game",
    signature:
      "Game.world.getWeather(worldId: WorldId, dimensionId: DimensionId, options?: RequestOptions): Promise<WorldWeatherSnapshot>",
    description:
      "在游戏线程复制指定维度的当前雨量和闪电强度。客户端结果来自连接世界本地维度，包含 observedOn 与 authoritative。",
    returns: "Promise<WorldWeatherSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。支持 overworld、nether 和已创建的自定义维度。维度尚未创建时返回 DIMENSION_NOT_FOUND，世界关闭时返回 WORLD_NOT_AVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst weather = await Game.world.getWeather(connection.worldId, "overworld");\nconsole.log(weather.raining, weather.rainLevel, weather.authoritative);',
  },
  {
    id: "Game.world.listDimensions",
    category: "game",
    side: "both",
    signature: "Game.world.listDimensions(worldId: WorldId, options?: RequestOptions): Promise<readonly WorldDimensionInfo[]>; World.listDimensions(options?)",
    description: "在游戏线程枚举当前 Level 已创建的维度。每项包含命名空间 dimensionId、原生 numericId、名称、基础 generator、自动下界门的生效 portalTarget、custom 标志、维度属性和加载状态。自定义来源未配置路由时 portalTarget 为 null。loadedChunkCount 统计已达到 PostProcessed 状态的驻留区块，loaded 表示该数量大于零。目录中尚未创建的槽位在创建实例后进入结果。",
    returns: "Promise<readonly WorldDimensionInfo[]>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · world.read",
    permission: "world.read",
    errors: "需要 world.read。世界不可用或标识不匹配时返回 WORLD_NOT_AVAILABLE 或 WORLD_NOT_FOUND。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst dimensions = await world.listDimensions();\nfor (const dimension of dimensions) {\n  console.log(dimension.dimensionId, dimension.numericId, dimension.generator, dimension.custom, dimension.loaded, dimension.loadedChunkCount);\n}\nconst snapshots = await Game.world.listDimensions(world.id);\nconsole.log(snapshots.length);',
  },
  {
    id: "Game.world.getDimensionInfo",
    category: "game",
    signature:
      "Game.world.getDimensionInfo(worldId: WorldId, dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>",
    description:
      "在游戏队列读取 Dimension 的数字 ID、名称、高度、基础生成器、自动下界门生效目标 portalTarget、custom 标志、当前已完成区块数量及维度属性，返回独立值快照。portalTarget 为 null 表示该来源停用自动跨维。支持 overworld、nether 和当前世界已创建的自定义命名空间维度。",
    returns: "Promise<WorldDimensionInfo>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。未连接或世界关闭时返回 WORLD_NOT_AVAILABLE，世界标识不匹配时返回 WORLD_NOT_FOUND，未创建或不存在的维度返回 DIMENSION_NOT_FOUND。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst dimension = await Game.world.getDimensionInfo(connection.worldId, "overworld");\nconsole.log(dimension.numericId, dimension.name, dimension.generator, dimension.loaded, dimension.loadedChunkCount, dimension.authoritative);',
  },
  {
    id: "Game.world.setDifficulty",
    category: "game",
    signature:
      'Game.world.setDifficulty(worldId: WorldId, difficulty: "peaceful" | "easy" | "normal" | "hard", options?: RequestOptions): Promise<CommandBatchResult>',
    description:
      "在服务端游戏线程调用 Level::setDifficulty 设置世界难度。宿主已接入，结果返回 accepted、worldId、tick、revision、executedOn 和 authoritative。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端请求返回 SERVER_ONLY_API，非法难度返回 INVALID_DIFFICULTY，世界关闭时返回 WORLD_CLOSED。命令队列容量不设上限。",
    example:
      'const side = await Runtime.side();\nconst connection = await Runtime.connection();\nif (side === "server" && connection.worldId) {\n  const result = await Game.world.setDifficulty(connection.worldId, "hard");\n  console.log(result.executedOn, result.authoritative);\n}',
  },
  {
    id: "Game.world.getDefaultGameType",
    category: "game",
    side: "server",
    signature:
      "Game.world.getDefaultGameType(worldId: WorldId, options?: RequestOptions): Promise<WorldDefaultGameType>",
    description:
      "读取 LevelData 中持久化的世界默认模式，值为 survival 或 creative。在线玩家个人模式仍由各自 Player.setGameType 管理。",
    returns: "Promise<WorldDefaultGameType>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API；存档数据不可用返回 WORLD_DATA_UNAVAILABLE，存档模式无法识别返回 WORLD_GAME_TYPE_UNKNOWN。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst mode = await Game.world.getDefaultGameType(connection.worldId);\nconsole.log(mode);',
  },
  {
    id: "Game.world.setDefaultGameType",
    category: "game",
    side: "server",
    signature:
      "Game.world.setDefaultGameType(worldId: WorldId, gameType: WorldDefaultGameType, options?: RequestOptions): Promise<WorldDefaultGameTypeResult>",
    description:
      "更新并持久化 LevelData.GameType。保留原版创造标记和新玩家默认/个人模式优先顺序，已在线玩家由 Player.setGameType 单独设置。所有已加载模组可观察并取消，20 个游戏 tick 超时拒绝。",
    returns: "Promise<WorldDefaultGameTypeResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API；gameType 非 survival/creative 返回 INVALID_WORLD_GAME_TYPE，存档不可用返回 WORLD_DATA_UNAVAILABLE，应用期间旧值变化返回 WORLD_GAME_TYPE_CHANGED，保存失败返回 WORLD_GAME_TYPE_SAVE_FAILED 并恢复旧值。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  const result = await Game.world.setDefaultGameType(connection.worldId, "creative");\n  console.log(result.current.gameType);\n}',
  },
  {
    id: "Game.world.getForceGameType",
    category: "game",
    side: "server",
    signature:
      "Game.world.getForceGameType(worldId: WorldId, options?: RequestOptions): Promise<boolean>",
    description: "读取 LevelData.ForceGameType 持久化开关。",
    returns: "Promise<boolean>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API；LevelData 不可用返回 WORLD_DATA_UNAVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() === "server" && connection.worldId) {\n  console.log(await Game.world.getForceGameType(connection.worldId));\n}',
  },
  {
    id: "Game.world.setForceGameType",
    category: "game",
    side: "server",
    signature:
      "Game.world.setForceGameType(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<WorldForceGameTypeResult>",
    description:
      "保存 LevelData.ForceGameType。仅新建远程玩家时将其个人模式覆盖为世界默认模式，已有在线玩家不变；显式启动强制选项可覆盖存档值。所有已加载模组可拦截，20 个游戏 tick 超时拒绝。",
    returns: "Promise<WorldForceGameTypeResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API；布尔值无效返回 INVALID_FORCE_GAME_TYPE，旧值变化返回 FORCE_GAME_TYPE_CHANGED，存档写入失败返回 FORCE_GAME_TYPE_SAVE_FAILED，数据不可用返回 WORLD_DATA_UNAVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() === "server" && connection.worldId) {\n  await Game.world.setForceGameType(connection.worldId, true);\n}',
  },
  {
    id: "Game.world.getAdventureSettings",
    category: "game",
    side: "both",
    signature:
      "Game.world.getAdventureSettings(worldId: WorldId, options?: RequestOptions): Promise<AdventureSettings>",
    description:
      "读取当前 Level AdventureSettings 的五项布尔值副本。客户端读取连接世界的本地状态。",
    returns: "Promise<AdventureSettings>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。客户端须连接世界；世界不存在或不可用返回 WORLD_NOT_FOUND/WORLD_NOT_AVAILABLE。",
    example:
      "const connection = await Runtime.connection();\nif (connection.worldId) {\n  const settings = await Game.world.getAdventureSettings(connection.worldId);\n  console.log(settings.noPvP, settings.autoJump);\n}",
  },
  {
    id: "Game.world.setAdventureSettings",
    category: "game",
    side: "server",
    signature:
      "Game.world.setAdventureSettings(worldId: WorldId, settings: AdventureSettingsUpdate, options?: RequestOptions): Promise<AdventureSettingsMutationResult>",
    description:
      "更新 Level 的 noPvP、noPvM、noMvP、immutableWorld 或 autoJump 布尔字段。运行期设置不持久化，成功后向已握手玩家分别发送 AdventureSettingsPacket。所有已加载模组可取消，20 个游戏 tick 超时拒绝。",
    returns: "Promise<AdventureSettingsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API；空对象、未知字段或非布尔值返回 INVALID_ADVENTURE_SETTINGS，gate 后字段旧值变化返回 ADVENTURE_SETTINGS_CHANGED。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() === "server" && connection.worldId) {\n  const result = await Game.world.setAdventureSettings(connection.worldId, { noPvP: true, autoJump: false });\n  console.log(result.current.noPvP, result.packetCount);\n}',
  },
  {
    id: "Game.world.getName",
    category: "game",
    side: "server",
    signature:
      "Game.world.getName(worldId: WorldId, options?: RequestOptions): Promise<string>",
    description:
      "读取 LevelData.LevelName 显示名称，不读取 worldId 或局域网发现名称。",
    returns: "Promise<string>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API；LevelData 不可用返回 WORLD_DATA_UNAVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() === "server" && connection.worldId) {\n  console.log(await Game.world.getName(connection.worldId));\n}',
  },
  {
    id: "Game.world.setName",
    category: "game",
    side: "server",
    signature:
      "Game.world.setName(worldId: WorldId, name: string, options?: RequestOptions): Promise<WorldNameResult>",
    description:
      "持久化更新 LevelData.LevelName，不改变 worldId 或局域网发现名称。名称按输入保存，UTF-8 最多 32767 字节，ASCII trim 后非空，拒绝控制字符及 Unicode 行/段分隔符。levelname.txt 是尽力更新的可读副本。",
    returns: "Promise<WorldNameResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API；无效名称返回 INVALID_WORLD_NAME，gate 后名称变化返回 WORLD_NAME_CHANGED，level.dat 写入失败返回 WORLD_NAME_SAVE_FAILED 并恢复旧内存名称，存档不可用返回 WORLD_DATA_UNAVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (await Runtime.side() === "server" && connection.worldId) {\n  const result = await Game.world.setName(connection.worldId, "我的模组世界");\n  console.log(result.current.name);\n}',
  },
  {
    id: "Game.world.getSpawnPosition",
    category: "game",
    signature:
      "Game.world.getSpawnPosition(worldId: WorldId, options?: RequestOptions): Promise<Vec3i>",
    description:
      "在游戏线程读取 Level::getDefaultSpawn 的出生点副本，不传递 LevelData 或 BlockPos 指针。",
    returns: "Promise<Vec3i>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。客户端只能读取当前连接世界的出生点副本。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst spawn = await Game.world.getSpawnPosition(connection.worldId);',
  },
  {
    id: "Game.world.setSpawnPosition",
    category: "game",
    signature:
      "Game.world.setSpawnPosition(worldId: WorldId, position: Vec3i, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在服务端游戏 tick 设置世界默认出生点并持久化到 LevelData。position 必须是整数方块坐标，x/z 范围为 -30000000..30000000，y 范围为 -2048..2048。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。已连接客户端不会即时收到世界默认出生点更新，新连接会从 StartGamePacket 读取更新后的点。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API，越界或非整数坐标返回 POSITION_OUT_OF_RANGE。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example:
      'const side = await Runtime.side();\nconst connection = await Runtime.connection();\nif (side === "server" && connection.worldId) {\n  await Game.world.setSpawnPosition(connection.worldId, { x: 0, y: 64, z: 0 });\n}',
  },
  {
    id: "Game.world.getDayCycleActive",
    category: "game",
    signature:
      "Game.world.getDayCycleActive(worldId: WorldId, options?: RequestOptions): Promise<boolean>",
    description:
      "在游戏线程读取 Level::isDayCycleActive 的当前值副本。客户端读取连接世界的本地可见状态，返回值不代表远程服务端确认。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。客户端必须处于已连接世界。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst active = await Game.world.getDayCycleActive(connection.worldId);\nconsole.log(active);',
  },
  {
    id: "Game.world.setDayCycleActive",
    category: "game",
    signature:
      "Game.world.setDayCycleActive(worldId: WorldId, active: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在服务端游戏 tick 调用 Level::setDayCycleActive。active 为 true 时启用昼夜循环，为 false 时停止循环并保留当前时间；服务端通过 SetTimePacket 同步时间与循环状态。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example:
      'const side = await Runtime.side();\nconst connection = await Runtime.connection();\nif (side === "server" && connection.worldId) {\n  const result = await Game.world.setDayCycleActive(connection.worldId, false);\n  console.log(result.authoritative);\n}',
  },
  {
    id: "Game.world.getSpawnEntities",
    category: "game",
    signature:
      "Game.world.getSpawnEntities(worldId: WorldId, options?: RequestOptions): Promise<boolean>",
    description:
      "读取 Level::getSpawnEntities 当前运行期的实体生成开关。该值属于活动 Level 状态，不代表存档中的自然生物生成设置。客户端读取连接世界的本地副本。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。客户端必须处于已连接世界。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst enabled = await Game.world.getSpawnEntities(connection.worldId);\nconsole.log(enabled);',
  },
  {
    id: "Game.world.setSpawnEntities",
    category: "game",
    signature:
      "Game.world.setSpawnEntities(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在服务端游戏 tick 设置 Level 运行期实体生成开关。此设置不写入存档。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example:
      'const side = await Runtime.side();\nconst connection = await Runtime.connection();\nif (side === "server" && connection.worldId) {\n  await Game.world.setSpawnEntities(connection.worldId, false);\n}',
  },
  {
    id: "Game.world.getNaturalMobSpawning",
    category: "game",
    side: "server",
    signature:
      "Game.world.getNaturalMobSpawning(worldId: WorldId, options?: RequestOptions): Promise<boolean>",
    description:
      "在服务端读取 LevelData::getSpawnMobs 的持久化自然生物生成开关。该字段表示自然生物生成设置，不等同于 Level 的运行期实体生成开关。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconsole.log(await Game.world.getNaturalMobSpawning(connection.worldId));',
  },
  {
    id: "Game.world.setNaturalMobSpawning",
    category: "game",
    side: "server",
    signature:
      "Game.world.setNaturalMobSpawning(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在服务端设置 LevelData.spawnMobs 并保存世界数据。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  await Game.world.setNaturalMobSpawning(connection.worldId, true);\n}',
  },
  {
    id: "Game.world.getHostileMobSpawning",
    category: "game",
    side: "server",
    signature:
      "Game.world.getHostileMobSpawning(worldId: WorldId, options?: RequestOptions): Promise<boolean>",
    description:
      "在服务端读取当前 MobFactory 的敌对生物生成 flag。此值为运行期状态，不代表自然生物生成存档设置，也不改变世界难度。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API。MobFactory 不可用时返回 MOB_SPAWNER_UNAVAILABLE，世界不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst enabled = await Game.world.getHostileMobSpawning(connection.worldId);\nconsole.log(enabled);',
  },
  {
    id: "Game.world.setHostileMobSpawning",
    category: "game",
    side: "server",
    signature:
      "Game.world.setHostileMobSpawning(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description:
      "在服务端设置 Level::getMobSpawner()->setSpawnEnemies 的运行期 flag。此操作不改难度、不清除已有怪物，也不持久化到存档。所有已加载模组都会收到 world.hostileMobSpawning.set.before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。参数不是布尔值返回 INVALID_HOSTILE_MOB_SPAWNING_STATE，MobFactory 不可用时返回 MOB_SPAWNER_UNAVAILABLE。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  const result = await Game.world.setHostileMobSpawning(connection.worldId, false);\n  console.log(result.accepted, result.revision);\n}",
  },
  {
    id: "Game.world.setWeather",
    category: "game",
    signature:
      "Game.world.setWeather(worldId: WorldId, weather: WorldWeatherUpdate, options?: RequestOptions): Promise<WorldWeatherMutationResult>",
    description:
      "写入世界级天气。rain 与 lightning 是各自独立的可选对象，每项包含 level 和可选 durationSeconds；未提供的分量保持不变。雨量和闪电计时保存在世界级 LevelData，天气事件广播到整个 Level，不能按维度分别修改。before 事件可取消，20 个游戏 tick 超时默认拒绝。",
    returns: "Promise<WorldWeatherMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · both",
    errors:
      "需要 world.write。至少提供 rain 或 lightning 之一，level 范围为 0 到 1，durationSeconds 必须是 0 到 107374182 的整数。省略时长分别沿用原版雨量 300..899 秒、闪电 30..44 秒的随机时长。参数结构错误返回 INVALID_WEATHER_UPDATE，未提供天气分量返回 EMPTY_WEATHER_UPDATE，强度或时长无效返回 INVALID_WEATHER_VALUE，命令不能入队返回 GAME_COMMAND_REJECTED。gate 或世界生命周期错误包括 EVENT_GATE_INVALID_REQUEST、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE、WORLD_NOT_FOUND 和 WORLD_DATA_UNAVAILABLE。客户端只写本地 Level，authoritative=false。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.world.setWeather(connection.worldId, {\n  rain: { level: 1 },\n  lightning: { level: 0.4, durationSeconds: 35 }\n});\nconsole.log(result.current.rainLevel, result.current.lightningTimeTicks, result.authoritative);',
  },
  {
    id: "Game.world.spawnParticle",
    category: "game",
    side: "both",
    signature:
      "Game.world.spawnParticle(worldId: WorldId, dimensionId: DimensionId, particleType: ParticleType | ItemIdentifier, position: Vec3, options?: ParticleOptions): Promise<WorldParticleSpawnResult>",
    description:
      "在指定维度创建原版数字粒子或通过 registerParticle 登记的自定义粒子。客户端在本地渲染，服务端向位置相关且支持对应协议的玩家发送粒子 ID，接收方按自己的同名定义渲染。原版数字类型使用引擎编号 1..36，10、16、33 除外。只有 Bubble、FallingDust、MobSpell、MobSpellAmbient、Spell 和 WitchSpell 接受整数 options.data。所有调用均经过 world.particle.spawn.before/after。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。无效数字类型返回 INVALID_PARTICLE_TYPE，无效自定义 ID 返回 INVALID_PARTICLE_RESOURCE，缺少定义返回 PARTICLE_NOT_FOUND，非法 data/aux 返回 INVALID_PARTICLE_OPTIONS。位置越界、区块未加载或本地维度不符分别返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或 20 个游戏 tick 超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.world.spawnParticle(connection.worldId, "overworld", 6, { x: 8.5, y: 65, z: 8.5 });\nconsole.log(result.renderedLocally, result.packetCount, result.authoritative);',
  },
  {
    id: "Game.world.spawnBlockParticle",
    category: "game",
    side: "both",
    signature:
      "Game.world.spawnBlockParticle(worldId: WorldId, dimensionId: DimensionId, blockId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>",
    description:
      "用已加载的命名空间方块资源 ID 创建原版 ParticleTerrain 方块粒子。options.aux 为方块辅助值 0..255。服务端仅向支持命名空间粒子的相关客户端广播，客户端只在本地渲染。所有已加载模组都可通过 world.particle.spawn.before/after 观察或取消。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。资源 ID 格式错误返回 INVALID_PARTICLE_RESOURCE，方块未注册返回 BLOCK_NOT_FOUND，aux 非整数或不在 0..255 返回 INVALID_PARTICLE_OPTIONS。位置、区块和客户端维度错误返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.world.spawnBlockParticle(connection.worldId, "overworld", "minecraft:stone", { x: 8.5, y: 65, z: 8.5 }, { aux: 0 });\nconsole.log(result.renderedLocally, result.packetCount);',
  },
  {
    id: "Game.world.spawnItemParticle",
    category: "game",
    side: "both",
    signature:
      "Game.world.spawnItemParticle(worldId: WorldId, dimensionId: DimensionId, itemId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>",
    description:
      "用已加载的命名空间物品资源 ID 创建原版 ParticleItemBreak 物品粒子。options.aux 为物品辅助值 0..32767。服务端仅向支持命名空间粒子的相关客户端广播，客户端只在本地渲染。所有已加载模组都可通过 world.particle.spawn.before/after 观察或取消。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。资源 ID 格式错误返回 INVALID_PARTICLE_RESOURCE，物品未注册返回 ITEM_NOT_FOUND，aux 非整数或不在 0..32767 返回 INVALID_PARTICLE_OPTIONS。位置、区块和客户端维度错误返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.world.spawnItemParticle(connection.worldId, "overworld", "minecraft:apple", { x: 8.5, y: 65, z: 8.5 }, { aux: 0 });\nconsole.log(result.renderedLocally, result.packetCount);',
  },
  {
    id: "Game.world.spawnExperienceOrb",
    category: "game",
    side: "server",
    signature:
      "Game.world.spawnExperienceOrb(worldId: WorldId, dimensionId: DimensionId, position: Vec3, amount: number, options?: RequestOptions): Promise<WorldExperienceOrbSpawnResult>",
    description:
      "在服务端指定维度与位置生成经验球并返回实体 ID。amount 是单个经验球的经验值，范围 1..2477。world.experienceOrb.spawn.before/after 向所有已加载模组广播，before 可取消并最多等待 20 个游戏 tick。",
    returns: "Promise<WorldExperienceOrbSpawnResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 world.write。amount 非整数或不在 1..2477 返回 EXPERIENCE_ORB_AMOUNT_OUT_OF_RANGE。坐标超出世界/维度高度返回 EXPERIENCE_ORB_POSITION_OUT_OF_RANGE，维度不存在返回 DIMENSION_NOT_FOUND，区块未加载返回 CHUNK_NOT_LOADED，实体创建失败返回 ENTITY_ADD_FAILED。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst orb = await Game.world.spawnExperienceOrb(connection.worldId, "overworld", { x: 8.5, y: 65, z: 8.5 }, 7);\nconsole.log(orb.entityId, orb.amount, orb.position);',
  },
  {
    id: "Game.world.spawnItem",
    category: "game",
    side: "server",
    signature:
      "Game.world.spawnItem(worldId: WorldId, dimensionId: DimensionId, position: Vec3, item: ItemDescriptor, options?: WorldItemSpawnOptions): Promise<WorldItemSpawnResult>",
    description:
      "在服务端指定维度和位置生成物品掉落实体。所在区块必须已加载且可写，gate 等待期间会复核同一 chunk 实例与物品 canonical namespaced ID，避免目标区块/物品被替换后使用陈旧引用。默认拾取延迟为 10 tick，options.pickupDelayTicks 可修改；可用 options.velocity 指定各分量 -10..10 的有限初速度，options.lifetimeTicks 可将新实体寿命设为 1..2147483647 tick，省略为原版 6000，使用 Int NBT 随实体保存并在重载时恢复。成功回执返回实际 velocity 与 lifetimeTicks。所有已加载模组可通过 world.item.spawn.before/after 观察或取消。",
    returns: "Promise<WorldItemSpawnResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 world.write。物品命名空间格式错误或未注册分别返回 INVALID_ITEM_ID、ITEM_NOT_FOUND，数量超出 1..254 或 maxStackSize 返回 ITEM_COUNT_OUT_OF_RANGE，aux 非法返回 ITEM_AUX_OUT_OF_RANGE，延迟不是非负整数返回 ITEM_PICKUP_DELAY_OUT_OF_RANGE。options 结构错误返回 INVALID_ITEM_SPAWN_OPTIONS，lifetimeTicks 不在 1..2147483647 返回 ITEM_LIFETIME_OUT_OF_RANGE，velocity 结构/分量类型错误返回 INVALID_ITEM_VELOCITY，速度非有限或分量超出 -10..10 返回 ITEM_VELOCITY_OUT_OF_RANGE。位置/区块错误返回 ITEM_SPAWN_POSITION_OUT_OF_RANGE 或 CHUNK_NOT_LOADED；gate 后 chunk 实例改变返回 CHUNK_IDENTITY_CHANGED，物品 canonical namespaced ID 改变返回 ITEM_IDENTITY_CHANGED。实体创建失败返回 ENTITY_ADD_FAILED。before 取消或 20 个游戏 tick 超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst drop = await Game.world.spawnItem(connection.worldId, "overworld", { x: 8.5, y: 65, z: 8.5 }, { id: "minecraft:apple", count: 2 }, { pickupDelayTicks: 20, velocity: { x: 0.1, y: 0.3, z: 0 }, lifetimeTicks: 12000 });\nconsole.log(drop.entityId, drop.item.id, drop.pickupDelayTicks, drop.velocity, drop.lifetimeTicks);',
  },
  {
    id: "Game.world.createDimension",
    category: "game",
    side: "server",
    signature: "Game.world.createDimension(worldId: WorldId, dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>; World.createDimension(dimensionId, options?)",
    description: "在游戏线程创建已登记的维度，重复调用返回同一维度的元数据。注册使用 registerCustom(\"dimension\", { id, name?, data: { generator, portalTarget? } })。portalTarget 可为内建或本次已注册自定义维度，省略时该自定义来源停用原版下界门自动跨维。内建维度保留原版目标。相同生成器不缩放，主世界类与下界类之间复用原版 x/z 的 1/8、8 倍换算和目标转向规则。路由可升级更改或删除，未注册的历史维度清空旧路由，槽位、生成器和存档数据保留。多人双方须登记同名、同生成器及同 portalTarget，版本 2 目录包逐条核验。",
    returns: "Promise<WorldDimensionInfo>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    permission: "world.write",
    errors: "需要 world.write。ID 未登记返回 DIMENSION_NOT_FOUND，创建失败返回 DIMENSION_CREATE_FAILED，客户端调用返回 SERVER_ONLY_API。世界打开时目录损坏或生成器变更分别返回 DIMENSION_CATALOG_INVALID、DIMENSION_GENERATOR_CHANGED，保存失败返回 DIMENSION_CATALOG_SAVE_FAILED。portalTarget 引用本次未注册的自定义目标返回 DIMENSION_PORTAL_TARGET_NOT_REGISTERED。多人目录路由不匹配返回 DIMENSION_PORTAL_TARGET_MISMATCH，缺少定义或名称/生成器不符分别返回对应目录错误。",
    example: "await mcpe.registry.registerCustom(\"dimension\", {\n  id: \"example:highlands\", name: \"高地\",\n  data: { generator: \"overworld\", portalTarget: \"example:deep\" }\n});\nawait mcpe.registry.registerCustom(\"dimension\", {\n  id: \"example:deep\", name: \"深境\",\n  data: { generator: \"nether\", portalTarget: \"example:highlands\" }\n});\n// 两项定义都在世界打开前登记，注册顺序不限。\nevents.once(\"world.created\", async event => {\n  const dimension = await Game.world.createDimension(event.worldId, \"example:highlands\");\n  console.log(dimension.dimensionId, dimension.numericId, dimension.portalTarget);\n});",
  },
  {
    id: "Game.world.changeDimension",
    category: "game",
    side: "server",
    signature: "Game.world.changeDimension(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, options?: WorldDimensionChangeOptions): Promise<WorldDimensionChangeResult>; World.changeDimension(playerId, dimensionId, options?)",
    description: "提交玩家维度切换请求。playerId 是非空玩家名或十进制唯一 ID，目标须已创建且与当前维度不同。options.position 指定目标位置并跳过传送门换算。内建维度之间省略 position 时使用原版传送门流程。涉及自定义维度时必须给出 position。远端玩家需要协商维度同步协议，双方在连接时核验目录中的命名空间 ID、名称和生成器。开局、切换和重生点使用整型维度 ID，确认包绑定当前连接会话与切换序号。",
    returns: "Promise<WorldDimensionChangeResult>。queued 为 true 表示服务端已提交原生请求，区块加载与玩家就绪继续由游戏处理。",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    permission: "world.write",
    errors: "客户端调用返回 SERVER_ONLY_API。before 可取消，20 个游戏 tick 后超时拒绝。恢复后复核宿主及世界代际、玩家实例及 ID、当前维度和目标维度。目标不可用返回 DIMENSION_NOT_FOUND，相同维度返回 PLAYER_ALREADY_IN_DIMENSION。正在切换或其他不可用状态返回 PLAYER_NOT_AVAILABLE。涉及自定义维度但未提供 position 返回 DIMENSION_POSITION_REQUIRED，未协商维度同步协议的远端玩家返回 CUSTOM_DIMENSION_NETWORK_UNSUPPORTED，目标坐标超界返回 DIMENSION_POSITION_OUT_OF_RANGE。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world || !(await Runtime.isServer())) throw new Error("SERVER_WORLD_REQUIRED");\nawait world.createDimension("example:highlands");\nconst player = await mcpe.runtime.currentPlayer();\nconst snapshot = player && await player.get();\nif (snapshot) {\n  const result = await world.changeDimension(snapshot.id, "example:highlands", { position: { x: 8.5, y: 80, z: 8.5 } });\n  console.log(result.queued, result.fromDimensionId, result.dimensionId, result.position);\n}',
  },
  {
    id: "Game.player.getPosition",
    category: "game",
    signature:
      "Game.player.getPosition(worldId: WorldId, playerId?: PlayerId, options?: RequestOptions): Promise<PlayerPositionSnapshot>",
    description:
      "读取指定玩家或本地玩家的位置，返回独立的数值对象。省略 playerId 或传入空字符串时由游戏线程选择 Level::getLocalPlayer()。",
    returns: "Promise<PlayerPositionSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。省略或传入空 playerId 时读取当前实例的本地玩家，服务端无本地玩家或指定玩家离开世界时返回 PLAYER_NOT_FOUND。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst position = await Game.player.getPosition(connection.worldId);',
  },
  {
    id: "Game.player.getInventory",
    category: "game",
    side: "both",
    signature:
      "Game.player.getInventory(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerInventorySnapshot>",
    description:
      "读取指定玩家背包的值快照，不暴露 Inventory 或 ItemInstance 指针。slots 只包含非空物品，每个槽位以 slot、命名空间 id、count、aux 和可选 userData 扁平表示。自定义物品原生实例化处于部分接入阶段，客户端和服务端必须运行兼容的模组引擎并注册一致定义。",
    returns: "Promise<PlayerInventorySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。未找到玩家或背包时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地数据，不能表示远程服务端状态。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const inventory = await Game.player.getInventory(connection.worldId, playerId);\n  for (const item of inventory.slots) {\n    console.log(item.slot, item.id, item.count, item.aux, item.userData);\n  }\n}',
  },
  {
    id: "Game.player.getHotbar",
    category: "game",
    side: "both",
    signature:
      "Game.player.getHotbar(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHotbarSnapshot>",
    description:
      "在游戏线程读取完整热栏映射与实际手持物品。slots 正常固定 9 项，包含空槽与未链接槽；每项 slot 是热栏索引，inventorySlot 是链接的物理背包索引，原生 -1 未链接时为 null。已链接但物理槽为空时保留 inventorySlot，item 为 null；有效背包索引按当前 Inventory 容量校验，不能假定上界为 44。selectedSlot 是选中热栏索引，selectedInventorySlot 是对应物理槽。selectedItem 来自 Player::getSelectedItem()，selectionSuppressed=true 时为 null，而 slots 中原始链接物品不受抑制。无写入事件，返回跨线程值副本与 observedOn/authoritative。",
    returns: "Promise<PlayerHotbarSnapshot>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。参数格式错误返回 INVALID_GAME_READ_REQUEST，玩家不存在返回 PLAYER_NOT_FOUND，客户端显式指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，背包缺失返回 PLAYER_INVENTORY_UNAVAILABLE；选中槽、链接越界或热栏数量不一致返回 HOST_STATE_INCONSISTENT。普通 signal/timeoutMs 不取消已入队读取。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst hotbar = await Game.player.getHotbar(connection.worldId);\nconsole.log(hotbar.selectedSlot, hotbar.selectedInventorySlot, hotbar.selectedItem);\nfor (const link of hotbar.slots) console.log(link.slot, link.inventorySlot, link.item?.id);\nconst player = await mcpe.runtime.currentPlayer();\nif (player) console.log((await player.getHotbar()).selectionSuppressed);',
  },
  {
    id: "Game.player.linkHotbarSlot",
    category: "game",
    side: "server",
    signature:
      "Game.player.linkHotbarSlot(worldId: WorldId, slot: number, inventorySlot: number | null, playerId: PlayerId, options: PlayerHotbarLinkOptions): Promise<PlayerHotbarLinkMutationResult>",
    description:
      "将指定玩家的热栏索引重新链接到物理背包槽。slot 必须为 0..8，inventorySlot 为 9..44 的整数或 null（取消链接）；目标物理槽已被其他热栏索引占用时，宿主会交换链接关系。该写入只改变热栏映射，不修改物品堆叠。所有已加载模组均可通过 player.hotbar.link.before/after 观察或取消。Gate 恢复时复核玩家连接与维度、物品使用会话代数、整个热栏快照和目标物品，成功后同步背包及手持装备。",
    returns: "Promise<PlayerHotbarLinkMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。热栏索引不在 0..8 返回 PLAYER_HOTBAR_SLOT_OUT_OF_RANGE，物理索引不在 9..44 返回 INVENTORY_SLOT_OUT_OF_RANGE；维度、玩家、可用性和背包错误分别按请求校验返回 DIMENSION_NOT_FOUND、PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE、PLAYER_DIMENSION_MISMATCH、PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。物品使用期间返回 PLAYER_USING_ITEM。Gate 取消、超时或热栏/物品/会话在等待期间改变分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STATE_CHANGED。options 接受 signal/timeoutMs 仅作兼容，不会中断已入队操作，其他字段拒绝。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nconst snapshot = playerId ? await Game.player.get(connection.worldId, playerId) : null;\nif (snapshot) {\n  const result = await Game.player.linkHotbarSlot(\n    connection.worldId,\n    0,\n    12,\n    snapshot.id,\n    { dimensionId: snapshot.dimensionId }\n  );\n  console.log(result.changed, result.current.selectedInventorySlot);\n  // inventorySlot 传 null 可取消链接；Player OOP 需使用带稳定 ID 的句柄。\n  const player = mcpe.world(connection.worldId).player(snapshot.id);\n  await player.linkHotbarSlot(snapshot.dimensionId, 0, null);\n}",
  },
  {
    id: "Game.player.getArmor",
    category: "game",
    side: "both",
    signature:
      "Game.player.getArmor(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerArmorSnapshot>",
    description:
      "读取玩家护甲的只读值快照。slots 固定按头部、躯干、腿部、脚部排列，空装备位置为 null；非空条目使用 slot、命名空间 id、count、aux 和可选 userData 扁平表示。",
    returns: "Promise<PlayerArmorSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。未找到玩家或护甲数据时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地数据，不能表示远程服务端状态。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nconst player = playerId ? await Game.player.get(connection.worldId, playerId) : null;\nif (player && player.armorAvailable !== false) {\n  const armor = await Game.player.getArmor(connection.worldId, playerId);\n  const [head, torso, legs, feet] = armor.slots;\n  console.log(armor.slotCount, head, torso, legs, feet);\n}",
  },
  {
    id: "Game.player.getExperience",
    category: "game",
    side: "both",
    signature:
      "Game.player.getExperience(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceSnapshot>",
    description:
      "在游戏线程读取玩家经验等级、当前等级进度、升级所需经验与拾取延迟的数值副本，不暴露玩家指针。",
    returns: "Promise<PlayerExperienceSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const experience = await Game.player.getExperience(connection.worldId, playerId);\n  console.log(experience.level, experience.progress, experience.xpNeededForNextLevel);\n}',
  },
  {
    id: "Game.player.getVitals",
    category: "game",
    side: "both",
    signature:
      "Game.player.getVitals(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsSnapshot>",
    description:
      "在游戏线程读取玩家整数生命值与最大生命值，以及浮点饥饿值、饱和度和 exhaustion，返回可安全跨线程传递的数值快照。",
    returns: "Promise<PlayerVitalsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND，玩家属性快照不可用时返回 PLAYER_VITALS_UNAVAILABLE。客户端仅读取当前连接 Level 的本地状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const vitals = await Game.player.getVitals(connection.worldId, playerId);\n  console.log(vitals.health, vitals.maxHealth, vitals.hunger, vitals.saturation, vitals.exhaustion);\n}',
  },
  {
    id: "Game.player.getEffects",
    category: "game",
    side: "both",
    signature:
      "Game.player.getEffects(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectsSnapshot>",
    description:
      "在游戏线程读取玩家有效状态效果的标量/字符串副本，不暴露 MobEffectInstance 指针。过滤 ID 0 sentinel、越界或未注册效果，以及 duration 小于等于 0 的已结束效果。每项同时返回数值 id 和稳定命名空间 resourceId，descriptionId 是未本地化的稳定描述键。",
    returns: "Promise<PlayerEffectsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const { effects } = await Game.player.getEffects(connection.worldId, playerId);\n  for (const effect of effects) {\n    console.log(effect.resourceId, effect.id, effect.descriptionId, effect.duration, effect.amplifier, effect.showParticles);\n  }\n}',
  },
  {
    id: "Game.player.getHurtStatus",
    category: "game",
    side: "both",
    signature:
      "Game.player.getHurtStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHurtStatusSnapshot>",
    description:
      "读取玩家 Mob/Entity 受伤计时、伤害冷却、最近伤害值、受伤前生命值和攻击计时的原生字段副本。客户端只能读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerHurtStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL；普通 signal/timeoutMs 不取消已入队读取。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst status = await Game.player.getHurtStatus(connection.worldId);\nconsole.log(status.hurtTimeTicks, status.hurtDurationTicks, status.damageCooldownTicks, status.lastDamageAmount, status.healthBeforeLastDamage, status.attackTicks);',
  },
  {
    id: "Game.player.getGameType",
    category: "game",
    side: "both",
    signature:
      "Game.player.getGameType(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameTypeSnapshot>",
    description:
      "读取原生游戏类型数值、survival/creative 映射与 viewer 标志。保留 0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer 的 numericId，并单独返回 viewer；未定义或未知类型的 gameMode 为 null。客户端只可读取本地玩家。",
    returns: "Promise<PlayerGameTypeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL；请求执行前复核宿主和世界代数。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst type = await Game.player.getGameType(connection.worldId);\nconsole.log(type.numericId, type.gameMode, type.viewer, type.observedOn, type.authoritative);\nconst player = await mcpe.runtime.currentPlayer();\nif (player) console.log(await player.getGameType());',
  },
  {
    id: "Game.player.getExperienceReward",
    category: "game",
    side: "both",
    signature:
      "Game.player.getExperienceReward(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceRewardSnapshot>",
    description:
      "直接读取 Player::getExperienceReward() 原生死亡经验奖励值，不从等级和进度重新计算，也不修改玩家状态。客户端只读取本地玩家。",
    returns: "Promise<PlayerExperienceRewardSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst reward = await Game.player.getExperienceReward(connection.worldId);\nconsole.log(reward.experienceReward, reward.playerUniqueId);',
  },
  {
    id: "Game.player.hasResource",
    category: "game",
    side: "both",
    signature:
      "Game.player.hasResource(worldId: WorldId, resourceId: ItemIdentifier, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHasResourceSnapshot>",
    description:
      "查询玩家背包中是否存在指定命名空间物品资源 ID。当前宿主按资源 ID 扫描背包值副本，客户端只读取本地玩家。",
    returns: "Promise<PlayerHasResourceSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "参数错误返回 INVALID_GAME_READ_REQUEST，世界未连接/不匹配返回 WORLD_NOT_CONNECTED/WORLD_NOT_FOUND，玩家不存在返回 PLAYER_NOT_FOUND。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.hasResource(connection.worldId, "minecraft:stone");\nconsole.log(result.resourceId, result.hasResource, result.playerUniqueId);',
  },
  {
    id: "Game.player.getChunkRadius",
    category: "game",
    side: "both",
    signature:
      "Game.player.getChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerChunkRadiusSnapshot>",
    description:
      "读取 Player::getChunkRadius() 原生请求值，不裁剪到协议建议范围。返回服务端/客户端本地观察标志和玩家身份副本，客户端只允许本地玩家。",
    returns: "Promise<PlayerChunkRadiusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL；普通请求选项不取消已入队读取。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst radius = await Game.player.getChunkRadius(connection.worldId);\nconsole.log(radius.chunkRadius, radius.observedOn, radius.authoritative);',
  },
  {
    id: "Game.player.getRequestedChunkRadius",
    category: "game",
    side: "both",
    signature:
      "Game.player.getRequestedChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerRequestedChunkRadiusSnapshot>",
    description:
      "读取 ServerPlayer::getRequestedChunkRadius() 原始请求值。客户端本地玩家或非 ServerPlayer 返回 available=false、requestedChunkRadius=null。它表示请求值，不等同 getChunkRadius 的有效视距。",
    returns: "Promise<PlayerRequestedChunkRadiusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst radius = await Game.player.getRequestedChunkRadius(connection.worldId);\nconsole.log(radius.available, radius.requestedChunkRadius);',
  },
  {
    id: "Game.player.isWaitingForSpawn",
    category: "game",
    side: "both",
    signature:
      "Game.player.isWaitingForSpawn(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerWaitingForSpawnSnapshot>",
    description:
      "读取 ServerPlayer 的 mWaitingForSpawn 原生状态。其他玩家类型返回 available=false、isWaitingForSpawn=null，不把客户端 loading 状态转译成该字段。",
    returns: "Promise<PlayerWaitingForSpawnSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst spawn = await Game.player.isWaitingForSpawn(connection.worldId);\nconsole.log(spawn.available, spawn.isWaitingForSpawn);',
  },
  {
    id: "Game.player.getLoadingState",
    category: "game",
    side: "client",
    signature:
      "Game.player.getLoadingState(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerLoadingStateSnapshot>",
    description:
      "只读取 LocalPlayer::getLoadingState() 原生状态。仅 LocalPlayer 返回 available=true 和整数 loadingState，其他 Player 类型返回 available=false、loadingState=null，不把 ServerPlayer 状态转换成客户端 loading 值。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerLoadingStateSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND；客户端指定非本地玩家返回 PLAYER_TARGET_NOT_LOCAL。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst loading = await Game.player.getLoadingState(connection.worldId);\nconsole.log(loading.available, loading.loadingState, loading.playerUniqueId);',
  },
  {
    id: "Game.player.isEntityRelevant",
    category: "game",
    side: "server",
    signature:
      "Game.player.isEntityRelevant(worldId: WorldId, playerId: PlayerId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerEntityRelevantSnapshot>",
    description:
      "直接调用 ServerPlayer::isEntityRelevant(Entity)。只有 ServerPlayer 的实体跟踪集合提供 available=true 与 relevant 布尔值；其他 Player 类型返回 available=false、relevant=null。entityType 为命名空间实体类型字符串。",
    returns: "Promise<PlayerEntityRelevantSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only · world.read",
    errors:
      "需要 world.read。playerId 必须显式指定，目标玩家或实体不存在返回 PLAYER_NOT_FOUND/ENTITY_NOT_FOUND，实体维度不匹配返回 ENTITY_DIMENSION_MISMATCH，维度无效返回 DIMENSION_NOT_FOUND。客户端调用返回 SERVER_ONLY_API。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst players = await Game.world.snapshot(connection.worldId);\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (players.playerIds[0] && entity) {\n  const result = await Game.player.isEntityRelevant(connection.worldId, players.playerIds[0], entity.id, entity.dimensionId);\n  console.log(result.available, result.relevant, result.entityType);\n  const player = mcpe.world(connection.worldId).player(players.playerIds[0]);\n  console.log(await player.isEntityRelevant(entity.id, entity.dimensionId));\n}',
  },
  {
    id: "Game.player.getEnchantmentSeed",
    category: "game",
    side: "both",
    signature:
      "Game.player.getEnchantmentSeed(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEnchantmentSeedSnapshot>",
    description:
      "读取 Player::getEnchantmentSeed() 原生整数快照，不设置种子、不消耗共享 RNG，也不预抽或改变后续附魔结果。客户端与服务端的 seed 视角可能不同。",
    returns: "Promise<PlayerEnchantmentSeedSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst seed = await Game.player.getEnchantmentSeed(connection.worldId);\nconsole.log(seed.enchantmentSeed, seed.playerUniqueId, seed.observedOn);',
  },
  {
    id: "Game.player.isBouncing",
    category: "game",
    side: "both",
    signature:
      "Game.player.isBouncing(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerBouncingSnapshot>",
    description:
      "直接读取 Player::isBouncing() 原生条件（bounceBlock 不等于 FullBlock::AIR），不从 onGround 或 velocity 推算。客户端只允许本地玩家。",
    returns: "Promise<PlayerBouncingSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst state = await Game.player.isBouncing(connection.worldId);\nconsole.log(state.bouncing, state.authoritative);',
  },
  {
    id: "Game.player.canUseCarriedItemWhileMoving",
    category: "game",
    side: "both",
    signature:
      "Game.player.canUseCarriedItemWhileMoving(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMovingItemUseSnapshot>",
    description:
      "直接读取 Player::canUseCarriedItemWhileMoving() 原生谓词。当前手持物品为弓或带 FoodItemComponent 时按原生逻辑判断；API 不从物品快照重新推导。客户端只允许本地玩家。",
    returns: "Promise<PlayerMovingItemUseSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst useRule = await Game.player.canUseCarriedItemWhileMoving(connection.worldId);\nconsole.log(useRule.canUseCarriedItemWhileMoving, useRule.playerUniqueId);',
  },
  {
    id: "Game.player.isHungry",
    category: "game",
    side: "both",
    signature:
      "Game.player.isHungry(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHungrySnapshot>",
    description:
      "直接调用 Player::isHungry() 读取原生饥饿布尔值，不由 API 层从 hunger 属性重新推导。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerHungrySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst state = await Game.player.isHungry(connection.worldId);\nconsole.log(state.hungry, state.playerUniqueId, state.authoritative);',
  },
  {
    id: "Game.player.isHurt",
    category: "game",
    side: "both",
    signature:
      "Game.player.isHurt(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHurtSnapshot>",
    description:
      "直接读取 Player::isHurt() 原生状态。此谓词表示玩家存活且当前生命低于最大生命，不表示伤害动画计时。客户端只读取本地玩家。",
    returns: "Promise<PlayerHurtSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst state = await Game.player.isHurt(connection.worldId);\nconsole.log(state.hurt, state.playerUniqueId, state.observedOn);',
  },
  {
    id: "Game.player.isInTrialMode",
    category: "game",
    side: "both",
    signature:
      "Game.player.isInTrialMode(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerTrialModeSnapshot>",
    description:
      "直接调用 Player::isInTrialMode()。客户端 LocalPlayer 读取 GameMode 的 trial 状态；服务端沿用原生 Player 基类结果。客户端只读取本地玩家。",
    returns: "Promise<PlayerTrialModeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst trial = await Game.player.isInTrialMode(connection.worldId);\nconsole.log(trial.inTrialMode, trial.playerUniqueId);',
  },
  {
    id: "Game.player.isInCreativeMode",
    category: "game",
    side: "both",
    signature:
      "Game.player.isInCreativeMode(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCreativeModeSnapshot>",
    description:
      "直接调用 Player::isInCreativeMode() 原生谓词，不从 getGameType numericId 重新映射。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerCreativeModeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst mode = await Game.player.isInCreativeMode(connection.worldId);\nconsole.log(mode.isInCreativeMode, mode.playerUniqueId);',
  },
  {
    id: "Game.player.canOpenContainerScreen",
    category: "game",
    side: "both",
    signature:
      "Game.player.canOpenContainerScreen(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCanOpenContainerScreenSnapshot>",
    description:
      "直接调用 Player::canOpenContainerScreen()，保留原生骑乘已驯服 Equine 与 containerManager 判定，不从 getOpenContainer 结果反推。客户端只读取本地玩家。",
    returns: "Promise<PlayerCanOpenContainerScreenSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst canOpen = await Game.player.canOpenContainerScreen(connection.worldId);\nconsole.log(canOpen.canOpenContainerScreen, canOpen.playerUniqueId);',
  },
  {
    id: "Game.player.canStartSleepInBed",
    category: "game",
    side: "both",
    signature:
      "Game.player.canStartSleepInBed(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCanStartSleepSnapshot>",
    description:
      "直接调用 Player::canStartSleepInBed() 原生谓词，不从睡眠状态、天气或床位快照自行推导。客户端只读取当前连接世界的本地玩家。",
    returns: "Promise<PlayerCanStartSleepSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。目标玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst canSleep = await Game.player.canStartSleepInBed(connection.worldId);\nconsole.log(canSleep.canStartSleepInBed, canSleep.observedOn, canSleep.authoritative);',
  },
  {
    id: "Game.player.isHiddenFrom",
    category: "game",
    side: "both",
    signature:
      "Game.player.isHiddenFrom(worldId: WorldId, playerId: PlayerId | null, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerHiddenFromSnapshot>",
    description:
      "在游戏线程解析指定 Mob 并调用 Player::isHiddenFrom(*mob)。服务端与客户端本地判断只代表各自视角；保留原生对 skeleton/zombie/creeper 头部物品与 aux 的特殊规则，不支持的 Mob 类型会返回原生 false。",
    returns: "Promise<PlayerHiddenFromSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors:
      "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，目标 ID 错误返回 INVALID_ENTITY_ID，目标不存在返回 ENTITY_NOT_FOUND，目标非 Mob 返回 ENTITY_NOT_MOB，维度无效/不匹配及目标不可用返回对应 ENTITY_* 错误；客户端仅允许本地玩家。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const player = await mcpe.runtime.currentPlayer();\n  if (player) {\n    const result = await Game.player.isHiddenFrom(connection.worldId, null, mob.id, mob.dimensionId);\n    console.log(result.hidden, result.entityType, result.authoritative);\n    console.log(await player.isHiddenFrom(mob.id, mob.dimensionId));\n  }\n}',
  },
  {
    id: "Game.player.getEnchantments",
    category: "game",
    side: "both",
    signature:
      "Game.player.getEnchantments(worldId: WorldId, playerId: PlayerId, slot: number, options?: RequestOptions): Promise<PlayerEnchantmentsSnapshot>",
    description:
      "读取指定玩家背包槽位上的原版或动态附魔快照。槽位允许 0..44，返回命名空间 itemId、enchantments、observedOn、authoritative、tick 和 revision。附魔 ID 为 minecraft:<name> 或模组命名空间资源 ID；动态定义双方需兼容，旧 ShortTag NBT 仍可读。",
    returns: "Promise<PlayerEnchantmentsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。槽位越界返回 INVENTORY_SLOT_OUT_OF_RANGE，玩家不存在返回 PLAYER_NOT_FOUND，附魔表未初始化返回 ENCHANTMENTS_UNAVAILABLE，物品对象无效返回 ITEM_NOT_FOUND。客户端只读取当前连接 Level 的本地状态。 背包历史物品未解析时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 保存并等待兼容定义恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst player = await mcpe.runtime.currentPlayer();\nif (player) {\n  const snapshot = await Game.player.getEnchantments(connection.worldId, player.id, 0);\n  console.log(snapshot.itemId, snapshot.enchantments.map(enchant => [enchant.id, enchant.level, enchant.activation]));\n}',
  },
  {
    id: "Game.player.getSleepStatus",
    category: "game",
    side: "both",
    signature:
      "Game.player.getSleepStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSleepStatusSnapshot>",
    description:
      "在游戏线程读取玩家睡眠标志、原始计数器与已睡够标志。sleepingLongEnough 精确等价于 isSleeping 且 sleepTimer 大于 99。睡眠中 sleepDimensionId 是当前维度原版整数，sleepBedPosition 是 Player::bedPosition 的整数坐标值副本；未睡眠时两者均为 null，不回退到个人重生点。停止睡眠后 sleepTimer 可能按底层 resetTimer 规则保留 100，判断当前睡眠状态应结合 isSleeping。",
    returns: "Promise<PlayerSleepStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端仅读取当前连接 Level 的本地状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst status = await Game.player.getSleepStatus(connection.worldId);\nconsole.log(status.isSleeping, status.sleepingLongEnough);\nif (status.sleepBedPosition !== null) {\n  console.log(status.sleepDimensionId, status.sleepBedPosition);\n}\nconst player = await mcpe.runtime.currentPlayer();\nif (player) console.log((await player.getSleepStatus()).sleepBedPosition);',
  },
  {
    id: "Game.player.getProfile",
    category: "game",
    side: "both",
    signature:
      "Game.player.getProfile(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerProfileSnapshot>",
    description:
      "在游戏线程返回玩家 name、score、原始数值 gameType 和 IsViewer() 值副本。gameType 保留 MCPE 0.15.10 枚举值：-1 Undefined、0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer。",
    returns: "Promise<PlayerProfileSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端只读当前连接 Level 的本地状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const profile = await Game.player.getProfile(connection.worldId, playerId);\n  console.log(profile.name, profile.score, profile.gameType, profile.isViewer);\n}',
  },
  {
    id: "Game.player.getRespawnPoint",
    category: "game",
    side: "both",
    signature:
      "Game.player.getRespawnPoint(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerRespawnPointSnapshot>",
    description:
      "读取玩家个人重生点值副本，不回退到世界默认出生点。dimensionId 保留原始数值：0 Overworld、1 Nether、2 Undefined；没有个人重生点时 position 为 null。",
    returns: "Promise<PlayerRespawnPointSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端读取当前连接 Level 中的本地玩家状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const respawn = await Game.player.getRespawnPoint(connection.worldId, playerId);\n  console.log(respawn.hasRespawnPosition, respawn.dimensionId, respawn.position);\n}',
  },
  {
    id: "Game.player.getItemUseStatus",
    category: "game",
    side: "both",
    signature:
      "Game.player.getItemUseStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerItemUseStatusSnapshot>",
    description:
      "读取玩家当前物品使用状态的值副本。using=false 时 item 为 null，totalDuration、usedTicks、remainingTicks 都为 0。非空 item 是含命名空间 id、count、aux 和可选 userData 的扁平物品快照。",
    returns: "Promise<PlayerItemUseStatusSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND，使用标志与物品实例不一致时返回 HOST_STATE_INCONSISTENT。客户端读取当前连接 Level 的本地玩家状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const use = await Game.player.getItemUseStatus(connection.worldId, playerId);\n  console.log(use.using, use.item, use.usedTicks, use.remainingTicks);\n}',
  },
  {
    id: "Game.player.getAbilities",
    category: "game",
    side: "both",
    signature:
      "Game.player.getAbilities(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAbilitiesSnapshot>",
    description:
      "读取 Player::abilities 的六个布尔字段值副本。需要修改时可调用 Game.player.setAbilities，该方法仍需 world.write。",
    returns: "Promise<PlayerAbilitiesSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · both",
    errors:
      "需要 world.read。玩家不存在时返回 PLAYER_NOT_FOUND。客户端读取当前连接 Level 的本地玩家状态。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const abilities = await Game.player.getAbilities(connection.worldId, playerId);\n  console.log(abilities.flying, abilities.mayfly, abilities.invulnerable, abilities.instabuild, abilities.noclip, abilities.lightning);\n}',
  },
  {
    id: "Game.player.stopUsingItem",
    category: "game",
    side: "server",
    signature:
      "Game.player.stopUsingItem(worldId: WorldId, playerId: PlayerId, options: PlayerStopUsingItemOptions): Promise<PlayerStopUsingItemResult>",
    description:
      "在权威服务端停止显式指定玩家的原生物品使用会话。options.dimensionId 指定玩家当前内建或自定义维度，signal/timeoutMs 作为兼容字段接收。调用原生 stopUsingItem 清理使用物品、计时与标志，保留地图 aux 回写，物品变化时同步背包。空闲请求成功返回 stopped=false。player.itemUse.stop.before/after 在恢复时复核世界、玩家实例、连接、维度、使用会话代次、完整物品 NBT 和热栏状态，允许原生自然倒计时继续。",
    returns: "Promise<PlayerStopUsingItemResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write · 可取消 before gate",
    errors:
      "需要 world.write。客户端返回 SERVER_ONLY_API，未知选项或非法参数返回 INVALID_PLAYER_WRITE_REQUEST，无效维度返回 DIMENSION_NOT_FOUND。OOP 空玩家 ID 返回 PLAYER_ID_REQUIRED，非对象 options 同步抛 TypeError。目标、维度和会话变化分别按 PLAYER_*、ITEM_SNAPSHOT_UNAVAILABLE、HOST_STATE_INCONSISTENT 或 EVENT_GATE_STATE_CHANGED 拒绝。20 游戏 tick 超时拒绝。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nconst snapshot = playerId ? await Game.player.get(connection.worldId, playerId) : null;\nif (snapshot) {\n  const result = await Game.player.stopUsingItem(connection.worldId, snapshot.id, { dimensionId: snapshot.dimensionId });\n  console.log(result.stopped, result.previous.remainingTicks, result.current.using);\n  // OOP 必须使用有稳定 ID 的句柄；第二次 idle 请求可成功并返回 stopped=false。\n  const player = mcpe.world(connection.worldId).player(snapshot.id);\n  console.log((await player.stopUsingItem(snapshot.dimensionId)).stopped);\n}",
  },
  {
    id: "Game.player.getOpenContainer",
    category: "game",
    side: "both",
    signature:
      "Game.player.getOpenContainer(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerOpenContainerSnapshot>",
    description:
      "读取玩家当前打开的原生容器或协商工作台会话。容器的 items 按原生模型顺序排列。活动工作台返回 open=true、containerType=1、containerId=null、items=[]，并提供 workbenchSessionId 与 workbenchPosition。客户端只允许读取本地玩家。",
    returns: "Promise<PlayerOpenContainerSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。普通宿主请求的 signal/timeoutMs 不会中止已入队操作。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst opened = await Game.player.getOpenContainer(connection.worldId);\nif (opened.open) console.log(opened.containerId, opened.containerType, opened.items, opened.workbenchSessionId);\nconst player = await mcpe.runtime.currentPlayer();\nif (player) console.log(await player.getOpenContainer());',
  },
  {
    id: "Game.player.openContainerAt",
    category: "game",
    side: "server",
    signature:
      "Game.player.openContainerAt(worldId: WorldId, position: Vec3i, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerContainerOpenResult>",
    description:
      "请求打开目标玩家当前维度的原生容器。position 是已加载方块坐标，目标中心距离最多 8 格。支持箱/陷阱箱（含双箱）、熔炉、酿造台、漏斗、发射器、投掷器、铁砧和附魔台。本地玩家与协商工作台能力的远程玩家可打开经典工作台，远程回执含 workbenchSessionId。协商客户端的工作台食材与产物由服务端计算，界面物品栏用于浏览。本地玩家与已协商自定义容器能力的远程玩家可打开具有 1..54 个原生槽位的自定义方块容器。远程界面只发送来源侧、槽号和数量，服务端按玩家实例、容器世代、库存修订、方块实体实例和槽位旧值验证后转移，并同步完整状态。回执 openRequested=true 表示请求已提交，本地 UI 可能延后设置 manager。",
    returns: "Promise<PlayerContainerOpenResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。错误包括 PLAYER_CONTAINER_UNAVAILABLE、PLAYER_NOT_AVAILABLE、PLAYER_CONTAINER_TOO_FAR、PLAYER_CONTAINER_PROTOCOL_UNSUPPORTED、PLAYER_CONTAINER_UNSUPPORTED_BLOCK、PLAYER_CONTAINER_BLOCK_ENTITY_NOT_FOUND、PLAYER_CONTAINER_BLOCKED、PLAYER_CONTAINER_OPEN_FAILED、CHUNK_NOT_LOADED 和 BLOCK_POSITION_OUT_OF_RANGE。远程工作台和自定义容器各需客户端协商对应能力。所有已加载模组可取消 player.container.open.before，gate 后复核目标身份、维度、容器世代、区块、方块和方块实体。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  const world = await Game.world.snapshot(connection.worldId);\n  const playerId = world.playerIds[0];\n  if (playerId) {\n    const position = { x: 8, y: 64, z: 8 };\n    const result = await Game.player.openContainerAt(connection.worldId, position, playerId);\n    console.log(result.openRequested, result.containerId, result.workbenchSessionId);\n    const player = mcpe.world(connection.worldId).player(playerId);\n    console.log(await player.getOpenContainer());\n    await player.closeContainer();\n    const reopened = await player.openContainerAt(position);\n    console.log(reopened.openRequested, reopened.workbenchSessionId);\n  }\n}',
  },
  {
    id: "Game.player.closeContainer",
    category: "game",
    side: "server",
    signature:
      "Game.player.closeContainer(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerContainerCloseResult>",
    description:
      "请求关闭服务端玩家当前原生容器或协商工作台会话。player.container.close.before/after 带 containerId、containerType 和十进制字符串 containerGeneration，工作台另含 workbenchSessionId。恢复时复核玩家身份与原容器或会话，迟到的关闭请求无法关闭新工作台。成功回执 closeRequested=true，current.open 表示回执时的活动状态。远程服务端会关闭模型或会话并发送关闭包。",
    returns: "Promise<PlayerContainerCloseResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API，未打开容器返回 PLAYER_CONTAINER_NOT_OPEN，玩家不存在返回 PLAYER_NOT_FOUND，gate 期间容器或身份改变返回 EVENT_GATE_STATE_CHANGED。单机顶层界面与容器不匹配时返回 PLAYER_CONTAINER_SCREEN_UNAVAILABLE。所有已加载模组都可取消 before，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst player = await mcpe.runtime.currentPlayer();\nif (player) {\n  const opened = await player.getOpenContainer();\n  if (opened.open) {\n    const result = await player.closeContainer();\n    console.log(result.closeRequested, result.current.open);\n  }\n}',
  },
  {
    id: "Game.player.getPermissions",
    category: "game",
    side: "both",
    signature:
      "Game.player.getPermissions(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPermissionsSnapshot>",
    description:
      "读取玩家 userLevel 与 globalLevel 原版整数等级，不做名称映射。客户端只允许读取本地玩家。",
    returns: "Promise<PlayerPermissionsSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst permissions = await Game.player.getPermissions(connection.worldId);\nconsole.log(permissions.userLevel, permissions.globalLevel);',
  },
  {
    id: "Game.player.setPermissions",
    category: "game",
    side: "server",
    signature:
      "Game.player.setPermissions(worldId: WorldId, userLevel: 0 | 1 | 2 | 3, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPermissionsMutationResult>",
    description:
      "设置玩家存档中的 user permission level，不修改 globalLevel。0..3 为原版数值等级，2 是默认，3 使原版 super-user 判定成立。服务端通过 ServerPlayer::setPermissions 与 AdventureSettingsPacket 同步。所有已加载模组均可观察和拦截 player.permissions.set.before/after，任一取消、失败或等待中的模组卸载即立即拒绝且只结算一次；恢复执行时复核玩家身份和修改前等级。",
    returns: "Promise<PlayerPermissionsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家不存在返回 PLAYER_NOT_FOUND，越界等级返回 INVALID_PLAYER_WRITE_REQUEST，gate 期间身份或旧等级变化返回 EVENT_GATE_STATE_CHANGED。任一模组取消或失败返回 EVENT_GATE_CANCELED，等待中模组卸载也立即拒绝且不会重复派发 after，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.setPermissions(connection.worldId, 2);\nconsole.log(result.current.userLevel, result.current.globalLevel);',
  },
  {
    id: "Game.player.swingArm",
    category: "game",
    side: "both",
    signature:
      "Game.player.swingArm(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSwingArmMutationResult>",
    description:
      "调用原版玩家挥手动画。客户端仅允许本地玩家；服务端请求会广播给相关观察者，普通服务端动画包不会强制本地客户端呈现自身视角动画。动画冷却期间调用成功但 started=false。",
    returns: "Promise<PlayerSwingArmMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，死亡玩家返回 PLAYER_NOT_ALIVE。所有已加载模组均可取消 player.arm.swing.before，20 个游戏 tick 超时默认拒绝。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.swingArm(connection.worldId);\nconsole.log(result.started);',
  },
  {
    id: "Game.player.addExperience",
    category: "game",
    side: "both",
    signature:
      "Game.player.addExperience(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>",
    description:
      "在游戏 tick 增加玩家经验点。amount 必须是整数，允许范围为 0 到 1000000。客户端调用只修改当前连接 Level 的本地玩家状态，结果包含执行端和 authoritative 标志。before 保存 playerInstanceId，提交前复核同一 Player 实例，玩家 ID 和连接被新实例复用时返回 PLAYER_TARGET_CHANGED。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，超出数值范围返回 PLAYER_EXPERIENCE_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.experience.add.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。普通 RequestOptions.signal/timeoutMs 不会取消已入队操作。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.addExperience(connection.worldId, 10);\nconsole.log(result.playerId, result.tick, result.authoritative);',
  },
  {
    id: "Game.player.addLevels",
    category: "game",
    side: "both",
    signature:
      "Game.player.addLevels(worldId: WorldId, levels: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>",
    description:
      "在游戏 tick 增加或扣除玩家经验等级。levels 必须是 -10000 到 10000 之间的整数。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，超出范围返回 PLAYER_LEVELS_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.experience.addLevels.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。客户端执行结果只描述本地 Level。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.addLevels(connection.worldId, 1);\nconsole.log(result.playerId, result.accepted);',
  },
  {
    id: "Game.player.setExperience",
    category: "game",
    side: "server",
    signature:
      "Game.player.setExperience(worldId: WorldId, level: number, progress: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceMutationResult>",
    description:
      "精确设置玩家原生等级和经验进度并通知属性监听器。level 为 0..24791 整数，progress 为 [0,1) 有限数。before 可取消，提交前复核两个完整属性、默认值、modifier、delegate 和附加代数，以及原玩家、连接、维度和区块实例。20 游戏 tick 超时拒绝，成功结果报告实际等级与进度。",
    returns: "Promise<PlayerExperienceMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API；参数无效返回 INVALID_PLAYER_WRITE_REQUEST，原生范围错误返回 PLAYER_EXPERIENCE_OUT_OF_RANGE，玩家不可用/连接变化返回 PLAYER_NOT_AVAILABLE/PLAYER_TARGET_CHANGED，gate 前后经验变化返回 EVENT_GATE_STATE_CHANGED。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  const result = await Game.player.setExperience(connection.worldId, 30, 0.5);\n  console.log(result.current.level, result.current.progress, result.current.xpNeededForNextLevel);\n}',
  },
  {
    id: "Game.player.setXpTakeDelay",
    category: "game",
    side: "server",
    signature:
      "Game.player.setXpTakeDelay(worldId: WorldId, ticks: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperiencePickupDelayResult>",
    description:
      "设置服务端玩家的经验拾取延迟，ticks 为 0..2147483647 整数，0 立即解除冷却。player.experience.pickupDelay.set.before 提供门禁旧值，恢复时只允许玩家真正递减的计时变化，并复核原玩家、维度、连接、原可写区块和计时变更代数。经验球重新设置冷却、改值后还原、等级重置或重载也会使旧请求失效。延迟保持临时运行期状态，after 和成功结果报告实际提交值。",
    returns: "Promise<PlayerExperiencePickupDelayResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端返回 SERVER_ONLY_API，参数无效返回 INVALID_PLAYER_WRITE_REQUEST，玩家或连接改变返回 PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。区块不可用返回 CHUNK_NOT_LOADED，冷却变更代数或旧态变化返回 EVENT_GATE_STATE_CHANGED。所有已加载模组可取消 before，超时等门禁错误按 EVENT_GATE_* 返回。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  const result = await Game.player.setXpTakeDelay(connection.worldId, 0);\n  console.log(result.current.xpTakeDelay);\n}',
  },
  {
    id: "Game.player.setHealth",
    category: "game",
    side: "both",
    signature:
      "Game.player.setHealth(worldId: WorldId, health: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHealthSetResult>",
    description:
      "在游戏线程设置玩家整数生命值，范围为 0 到目标 maxHealth。player.health.set.before 提供 previous.health、maxHealth 和实际 healthValue。提交前复核完整生命属性、默认值、modifier、delegate、附加代数及原玩家、维度和可写区块实例，客户端保持本地副本写入。实际提交保留原生 buff/delegate 的回血或受伤效果，成功 current 报告真实 health 与 maxHealth。",
    returns: "Promise<PlayerHealthSetResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，生命值超出范围返回 PLAYER_HEALTH_OUT_OF_RANGE，命令无法提交返回 GAME_COMMAND_REJECTED。player.health.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst vitals = await Game.player.getVitals(connection.worldId);\nconst result = await Game.player.setHealth(connection.worldId, vitals.maxHealth);\nconsole.log(result.current.health, result.current.maxHealth, result.authoritative);',
  },
  {
    id: "Game.player.heal",
    category: "game",
    side: "server",
    signature:
      "Game.player.heal(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDamageMutationResult>",
    description:
      "服务端调用原生 Mob::heal 治疗玩家，保留生命属性 buff、delegate 与上界裁剪，治疗量为 1..1000000 整数。before 后复核完整生命/吸收属性、装备、效果及伤害变更代数、玩家能力、原实例和区块，允许实际效果和冷却自然倒计时。其他原生变更使旧请求失效，成功结果报告实际生命值。",
    returns: "Promise<PlayerDamageMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家找不到返回 PLAYER_NOT_FOUND，不可用/死亡/断连返回 PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。amount 非法返回 INVALID_PLAYER_WRITE_REQUEST。所有已加载模组均可取消 player.health.heal.before，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst healed = await Game.player.heal(connection.worldId, 6);\nconsole.log(healed.previousHealth, healed.current.health);',
  },
  {
    id: "Game.player.hurt",
    category: "game",
    side: "server",
    signature:
      "Game.player.hurt(worldId: WorldId, amount: number, cause?: PlayerDamageCause, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDamageMutationResult>",
    description:
      "服务端调用 Player::hurt(EntityDamageSource(cause), amount)，cause 使用原生伤害类别。before 后复核完整生命/吸收属性、装备 NBT、效果和伤害变更代数、玩家能力及原实例和区块，允许实际效果和冷却自然倒计时。睡眠时额外重验床和起身位置，原生唤醒、头盔耐久、护甲、效果与免疫路径继续结算，结果报告实际生命与 absorption。",
    returns: "Promise<PlayerDamageMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API，玩家找不到返回 PLAYER_NOT_FOUND，不可用/死亡/断连返回 PLAYER_NOT_AVAILABLE 或 PLAYER_TARGET_CHANGED。amount 必须为 1..1000000 整数，cause 默认 0，取值 0..19 且排除 13。输入错误返回 INVALID_PLAYER_WRITE_REQUEST。所有已加载模组均可取消 player.health.hurt.before，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst hurt = await Game.player.hurt(connection.worldId, 4, 5);\nconsole.log(hurt.current.health, hurt.current.absorption);',
  },
  {
    id: "Game.player.dropInventoryItem",
    category: "game",
    side: "server",
    signature:
      "Game.player.dropInventoryItem(worldId: WorldId, slot: number, count: number, randomly?: boolean, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDropInventoryItemResult>",
    description:
      "服务端从玩家槽位丢弃物品并生成原版 ItemEntity，成功后才扣除背包堆叠并同步。快捷栏逻辑槽 0..8 会映射至 backing slot，物理槽还支持 9..44；dropper 会获得原版 40 tick 拾取延迟。randomly=false 按玩家朝向抛出，true 使用随机方向。所有已加载模组可观察并取消 player.inventory.item.drop.before，恢复时会复核玩家、槽位映射及物品快照。",
    returns: "Promise<PlayerDropInventoryItemResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。slot 必须为 0..44，count 必须是 1..255 的正整数且不超过堆叠数量。错误包括 PLAYER_NOT_FOUND、PLAYER_NOT_AVAILABLE、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_SNAPSHOT_UNAVAILABLE、PLAYER_TARGET_CHANGED、EVENT_GATE_STATE_CHANGED 和 ITEM_DROP_FAILED。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst dropped = await Game.player.dropInventoryItem(connection.worldId, 0, 1, false);\nconsole.log(dropped.entityId, dropped.droppedCount, dropped.current.item);',
  },
  {
    id: "Game.player.setGameType",
    category: "game",
    side: "both",
    signature:
      "Game.player.setGameType(worldId: WorldId, gameType: 0 | 1 | 2 | 3, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameTypeMutationResult>",
    description:
      "在游戏 tick 设置玩家游戏类型。gameType 0 为 Survival、1 为 Creative、2 为 SurvivalViewer、3 为 CreativeViewer。服务端可指定玩家并通过 SetPlayerGameTypePacket 同步；客户端只允许更改本地玩家。",
    returns: "Promise<PlayerGameTypeMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，gameType 非 0..3 返回 INVALID_PLAYER_WRITE_REQUEST，客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，trial 模式玩家返回 PLAYER_TRIAL_MODE。恢复执行时旧游戏类型改变返回 EVENT_GATE_STATE_CHANGED。所有已加载模组都会收到 player.gameType.set.before/after，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。普通 RequestOptions.signal/timeoutMs 不取消已入队写入。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.setGameType(connection.worldId, 1);\nconsole.log(result.playerId, result.current?.gameType, result.current?.isViewer, result.authoritative);',
  },
  {
    id: "Game.player.wake",
    category: "game",
    side: "server",
    signature:
      "Game.player.wake(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerWakeMutationResult>",
    description:
      "在服务端唤醒正在睡眠的玩家。省略 playerId、空字符串或 null 时选择当前 Level 的本地玩家，显式玩家标识可用玩家名或 EntityUniqueID 十进制字符串。操作调用原版 stopSleepInBed 更新床占用、重生点与睡眠状态，服务端发送 AnimatePacket。所有已加载模组都可观察并取消 player.sleep.wake.before/after，任一取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<PlayerWakeMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。玩家不存在返回 PLAYER_NOT_FOUND，未睡眠返回 PLAYER_NOT_SLEEPING，区域无效返回 PLAYER_REGION_UNAVAILABLE。恢复执行时身份、维度、床位或睡眠状态改变返回 EVENT_GATE_STATE_CHANGED，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst player = await mcpe.runtime.currentPlayer();\nif (player && (await player.getSleepStatus()).isSleeping) {\n  const result = await player.wake();\n  console.log(result.current.isSleeping, result.current.sleepTimer);\n}',
  },
  {
    id: "Game.player.sleepAt",
    category: "game",
    side: "server",
    signature:
      "Game.player.sleepAt(worldId: WorldId, position: Vec3i, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSleepMutationResult>",
    description:
      "让服务端玩家在其当前维度的床开始睡眠。position 可为完整双格床的头部或脚部，宿主规范化为床头坐标。玩家必须存活、未骑乘、未睡眠且区域有效；不支持睡眠的维度会在前置检查拒绝。player.sleep.start.before/after 会广播给所有已加载模组，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    returns: "Promise<PlayerSleepMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。前置检查错误包括 PLAYER_NOT_FOUND、PLAYER_REGION_UNAVAILABLE、PLAYER_TRIAL_MODE、PLAYER_SLEEP_UNAVAILABLE、BED_NOT_FOUND、BED_INCOMPLETE、BED_OCCUPIED、BED_SLEEP_DIMENSION_UNSUPPORTED、CHUNK_NOT_LOADED 和 BLOCK_POSITION_OUT_OF_RANGE。gate 重放期间身份、维度、床头或两格床 aux 改变会返回 EVENT_GATE_STATE_CHANGED。原版拒绝返回 BED_SLEEP_UNAVAILABLE_NOW、BED_TOO_FAR、BED_UNSAFE 或 PLAYER_SLEEP_UNAVAILABLE。只有实际调用 startSleepInBed 时 after.bedSleepingResult 才为原版枚举 0..5，否则为 null；取消和拒绝通过 Promise 错误返回。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nevents.after("player.sleep.start.after", event => {\n  console.log(event.data.bedSleepingResult, event.data.isSleeping, event.data.reason);\n});\nconst result = await Game.player.sleepAt(connection.worldId, { x: 8, y: 64, z: 8 });\nconsole.log(result.bedPosition, result.current.isSleeping);',
  },
  {
    id: "Game.player.addNutrition",
    category: "game",
    side: "server",
    signature:
      "Game.player.addNutrition(worldId: WorldId, nutrition: number, saturationModifier: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsMutationResult>",
    description:
      "在服务端按原版 eat(nutrition, saturationModifier) 增加玩家饥饿和饱和度，无需消费物品。nutrition 为非负 int32，saturationModifier 为非负有限 float；饱和度增量为 nutrition × saturationModifier × 2 并按当前饥饿上限裁剪。0 nutrition 为空操作。",
    returns: "Promise<PlayerVitalsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。输入或乘积超出 float 范围返回 INVALID_PLAYER_WRITE_REQUEST。目标必须存活，否则返回 PLAYER_NOT_ALIVE。属性不可用返回 PLAYER_VITALS_UNAVAILABLE。所有已加载模组都会收到 player.vitals.nutrition.add.before/after，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.addNutrition(connection.worldId, 4, 0.6);\nconsole.log(result.current.hunger, result.current.saturation);',
  },
  {
    id: "Game.player.addExhaustion",
    category: "game",
    side: "server",
    signature:
      "Game.player.addExhaustion(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsMutationResult>",
    description:
      "在服务端通过原版 causeFoodExhaustion 增加玩家 exhaustion。amount 必须为非负有限 float，0 为空操作。创造模式由原版逻辑忽略，累计达到阈值后的饱和度或饥饿消耗由后续游戏 tick 结算。",
    returns: "Promise<PlayerVitalsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 world.write。输入不是非负有限 float 返回 INVALID_PLAYER_WRITE_REQUEST。目标必须存活，否则返回 PLAYER_NOT_ALIVE。属性不可用返回 PLAYER_VITALS_UNAVAILABLE。所有已加载模组都会收到 player.vitals.exhaustion.add.before/after，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.addExhaustion(connection.worldId, 0.5);\nconsole.log(result.current.hunger, result.current.saturation, result.current.exhaustion);',
  },
  {
    id: "Game.player.setVitals",
    category: "game",
    side: "both",
    signature:
      "Game.player.setVitals(worldId: WorldId, vitals: PlayerVitalsUpdate, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>",
    description:
      "在游戏 tick 设置饥饿、饱和度和 exhaustion。对象字段会在 Node 侧复制后提交，饥饿和饱和度范围为 0 到 20，exhaustion 范围为 0 到 4。",
    returns: "Promise<PlayerMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，属性不可用返回 PLAYER_VITALS_UNAVAILABLE，值超出范围返回 PLAYER_VITALS_OUT_OF_RANGE。player.vitals.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.setVitals(connection.worldId, {\n  hunger: 20,\n  saturation: 5,\n  exhaustion: 0\n});\nconsole.log(result.playerId, result.tick);',
  },
  {
    id: "Game.player.addEffect",
    category: "game",
    side: "both",
    signature:
      "Game.player.addEffect(worldId: WorldId, effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectMutationResult>",
    description:
      "添加或合并玩家原版或动态效果，时长 1..1728000，强度 0..255。before 保存 previous、resourceId 和当前维度，提交前复核原玩家/连接/区块、定义、效果代数和实际 tick。服务端按合并后强度和 remove→apply 顺序预检属性，再调用原生回调。客户端仅更新当前 LocalPlayer 效果副本并跳过原生属性回调。自然递减、到期和原生无变化结果继续支持。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。数据瞬时效果可以 applied=true 且没有持续效果项，实际变化由 changed 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<PlayerEffectMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家缺失或更换返回 PLAYER_NOT_FOUND/PLAYER_TARGET_CHANGED，客户端其他玩家返回 PLAYER_TARGET_NOT_LOCAL。参数错误返回 INVALID_PLAYER_WRITE_REQUEST/PLAYER_EFFECT_OUT_OF_RANGE，效果未注册返回 PLAYER_EFFECT_NOT_FOUND，原区块失效返回 CHUNK_NOT_LOADED，远程效果发包上下文失效返回 PLAYER_EFFECT_SYNC_UNAVAILABLE。属性预检溢出返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW，旧效果刷新或重建返回 EVENT_GATE_STATE_CHANGED，20 tick 未决默认拒绝。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await Game.player.addEffect(connection.worldId, 1, 200, 0, true);\nconsole.log(result.playerId, result.applied, result.changed, result.writeInvoked);\nconsole.log(result.previousAttributes, result.currentAttributes);",
  },
  {
    id: "Game.player.removeEffect",
    category: "game",
    side: "both",
    signature:
      "Game.player.removeEffect(worldId: WorldId, effectId: EffectIdentifier, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectMutationResult>",
    description:
      "移除玩家原版或动态效果，before 后核对原玩家/连接/区块、定义、效果代数和实际 tick。服务端预检属性移除并继续原生回调及效果发包，客户端只更新当前 LocalPlayer 副本。缺失或自然到期仍可成功，current 保留 effectPresent/durationTicks/amplifier 等既有玩家结果字段。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。移除操作的 applied 为 false，实际移除或属性变化由 changed 与 current 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<PlayerEffectMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家缺失或更换返回 PLAYER_NOT_FOUND/PLAYER_TARGET_CHANGED，客户端其他玩家返回 PLAYER_TARGET_NOT_LOCAL，效果未注册返回 PLAYER_EFFECT_NOT_FOUND。原区块失效返回 CHUNK_NOT_LOADED，远程发包上下文失效返回 PLAYER_EFFECT_SYNC_UNAVAILABLE，属性移除预检溢出返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW，旧效果刷新或重建返回 EVENT_GATE_STATE_CHANGED。20 tick 未决默认拒绝。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await Game.player.removeEffect(connection.worldId, 1);\nconsole.log(result.playerId, result.applied, result.changed, result.writeInvoked);\nconsole.log(result.previousAttributes, result.currentAttributes);",
  },
  {
    id: "Game.player.setAbilities",
    category: "game",
    side: "both",
    signature:
      "Game.player.setAbilities(worldId: WorldId, abilities: PlayerAbilitiesUpdate, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAbilitiesMutationResult>",
    description:
      "在游戏 tick 设置 flying、mayfly、invulnerable、instabuild、noclip 和 lightning 六个布尔能力。对象字段会在 Node 侧复制后提交。服务端 ServerPlayer 有 packetSender 时会发送 AdventureSettingsPacket，结果 adventureSettingsSent=true；旧协议包只包含 mayfly/noclip 及世界设置，不代表所有字段都已同步或收到客户端确认。",
    returns: "Promise<PlayerAbilitiesMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家不存在返回 PLAYER_NOT_FOUND，参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，flying=true 且 mayfly=false 时返回 PLAYER_ABILITIES_INVALID_COMBINATION。player.abilities.set.before 可取消写入，gate 等待 20 个游戏 tick 后默认拒绝并返回 EVENT_GATE_TIMEOUT。客户端执行结果只描述本地 Level。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.setAbilities(connection.worldId, {\n  flying: false,\n  mayfly: false,\n  invulnerable: false,\n  instabuild: false,\n  noclip: false,\n  lightning: false\n});\nconsole.log(result.playerId, result.executedOn, result.adventureSettingsSent);',
  },
  {
    id: "Game.player.selectHotbarSlot",
    category: "game",
    side: "both",
    signature:
      "Game.player.selectHotbarSlot(worldId: WorldId, slot: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHotbarMutationResult>",
    description:
      "选择玩家快捷栏的活动槽位。slot 是 0 到 8 的整数。客户端只能选择本地玩家，服务端支持托管本地和远程玩家。服务端通过 MobEquipmentPacket 更新目标热栏选择和观察者手持装备。player.hotbar.select.before 可取消，20 个游戏 tick 超时默认拒绝，提交前复核同一玩家实例。",
    returns: "Promise<PlayerHotbarMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。参数格式错误返回 INVALID_PLAYER_WRITE_REQUEST，槽位越界返回 PLAYER_HOTBAR_SLOT_OUT_OF_RANGE，目标玩家不存在返回 PLAYER_NOT_FOUND；客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。同步器不可用返回 PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。before gate 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT，世界或宿主失效返回 EVENT_GATE_STALE 或 GAME_COMMAND_REJECTED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.player.selectHotbarSlot(connection.worldId, 2);\nconsole.log(result.playerId, result.selectedSlot, result.authoritative);',
  },
  {
    id: "Game.player.setEnchantments",
    category: "game",
    side: "both",
    signature:
      "Game.player.setEnchantments(worldId: WorldId, playerId: PlayerId, slot: number, enchantments: readonly PlayerEnchantmentInput[], options?: RequestOptions): Promise<PlayerEnchantmentsMutationResult>",
    description:
      "整体替换指定物品槽位的原版或动态附魔列表。API 始终使用 namespaced string ID，宿主先完整校验，再在游戏线程一次性写入 NBT；内置附魔保留原版 ShortTag 数值 ID 格式，动态附魔使用资源 ID StringTag，旧 ShortTag 存档仍可读取。空数组清除全部附魔。动态定义已接入本机运行时；EnchantList 的 type 7 使用 NamespacedEnchantList capability，纯内置选项仍走旧 type 4 格式。服务端含动态定义时拒绝不支持该 capability 的旧客户端，但不会比较两端实际定义，双方须人工配置兼容定义。联机双方须安装相同模组版本及兼容定义；NamespacedEnchantList capability 只确认协议格式支持，不比较实际定义或注册表指纹。",
    returns: "Promise<PlayerEnchantmentsMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。槽位必须为 0..44，越界返回 INVENTORY_SLOT_OUT_OF_RANGE，空槽返回 ITEM_NOT_FOUND，附魔结构非法返回 ENCHANTMENT_LIST_INVALID 或 ENCHANTMENT_ENTRY_INVALID。未注册、重复、等级越界、不适用或冲突分别返回 ENCHANT_NOT_FOUND、ENCHANT_DUPLICATE_ID、ENCHANT_LEVEL_OUT_OF_RANGE、ENCHANT_NOT_APPLICABLE 或 ENCHANT_INCOMPATIBLE。门禁等待期间物品 NBT 或玩家实例变化返回 EVENT_GATE_STATE_CHANGED 或 PLAYER_TARGET_CHANGED。客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL，服务端同步不可用返回 PLAYER_INVENTORY_SYNC_UNAVAILABLE。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      '// 需要 world.read 和 world.write；仅对实际持有的耐久物品设置原版耐久附魔。\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error("PLAYER_NOT_FOUND");\nconst inventory = await player.getInventory();\nconst slot = inventory.slots.find(entry => entry.id === "minecraft:diamond_sword");\nif (slot) {\n  const result = await Game.player.setEnchantments(player.worldId, player.id, slot.slot, [\n    { id: "minecraft:unbreaking", level: 3 }\n  ]);\n  console.log(result.slot, result.current?.item.id, result.current?.enchantments);\n}',
  },
  {
    id: "Game.player.setInventorySlot",
    category: "game",
    side: "both",
    signature:
      "Game.player.setInventorySlot(worldId: WorldId, slot: number, item: ItemDescriptor | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerInventorySlotMutationResult>",
    description:
      "在游戏 tick 替换指定玩家的背包槽位。支持快捷栏逻辑槽 0..8 和可见背包物理槽 9..44。物品 id 使用命名空间字符串，原版物品以 minecraft: 开头。服务端支持托管本地和远程玩家，通过 Player 原生同步更新目标背包界面和观察者手持装备。读取快照和 current 物品采用扁平字段。",
    returns: "Promise<PlayerInventorySlotMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。槽位越界返回 INVENTORY_SLOT_OUT_OF_RANGE。非法命名空间格式返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。堆叠数或辅助值非法返回 ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE；typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家。player.inventory.slot.set.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error("PLAYER_NOT_FOUND");\nconst result = await Game.player.setInventorySlot(connection.worldId, 0, {\n  id: "minecraft:apple",\n  count: 8,\n  aux: 0\n}, player.id);\nconsole.log(result.slot, result.current?.item?.id, result.current?.item?.count);',
  },
  {
    id: "Game.player.giveItem",
    category: "game",
    side: "both",
    signature:
      "Game.player.giveItem(worldId: WorldId, item: GiveItemDescriptor, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGiveItemMutationResult>",
    description:
      "尽可能将请求数量加入玩家物品栏。先合并符合原版堆叠规则的现有物品，再按物品最大堆叠数填入空槽。API 不设置物品总数上限，数量按堆叠批次处理，返回 requested、accepted 与 remainder。服务端支持托管本地和远程玩家，同步目标库存与观察者手持装备。命名空间 id 的原版物品使用 minecraft: 前缀。",
    returns: "Promise<PlayerGiveItemMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。非法命名空间格式返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。count 不是正安全整数返回 ITEM_COUNT_OUT_OF_RANGE，辅助值非法返回 ITEM_AUX_OUT_OF_RANGE；typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家。player.inventory.item.give.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 历史背包物品与当前注册或槽布局不兼容时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 仍保存，恢复兼容定义后重新载入可恢复。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error("PLAYER_NOT_FOUND");\nconst result = await Game.player.giveItem(connection.worldId, {\n  id: "minecraft:apple",\n  count: 1000\n}, player.id);\nconsole.log(result.requested, result.accepted, result.remainder);',
  },
  {
    id: "Game.player.setArmorSlot",
    category: "game",
    side: "both",
    signature:
      "Game.player.setArmorSlot(worldId: WorldId, slot: number, item: ItemDescriptor | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerArmorSlotMutationResult>",
    description:
      "替换玩家护甲槽。slot 0、1、2、3 依次表示头部、躯干、腿部、脚部。item 必须是可穿戴并符合目标槽位的物品，传 null 可清空。服务端支持托管本地和远程玩家，更新目标护甲界面并向观察者发送完整护甲数据。原版和已注册物品均使用命名空间资源 ID。",
    returns: "Promise<PlayerArmorSlotMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。槽位越界返回 ARMOR_SLOT_OUT_OF_RANGE，不能穿戴或不匹配槽位返回 ITEM_NOT_VALID_FOR_ARMOR_SLOT。非法命名空间返回 INVALID_ITEM_ID，未知物品路径返回 ITEM_NOT_FOUND。堆叠数或辅助值非法返回 ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE；typed userData 无效时返回对应 NBT_* 错误。客户端只能写本地玩家，服务端可指定玩家，服务端同步器不可用返回 PLAYER_INVENTORY_SYNC_UNAVAILABLE。player.armor.slot.set.before 可取消，before gate 最多等待 20 个游戏 tick，取消和超时分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"PLAYER_NOT_FOUND\");\nconst snapshot = await player.get();\nif (snapshot?.armorAvailable === false) throw new Error(\"ARMOR_DATA_UNRESOLVED\");\nconst result = await Game.player.setArmorSlot(connection.worldId, 0, {\n  id: \"minecraft:diamond_helmet\",\n  count: 1\n}, player.id);\nconsole.log(result.slot, result.current?.item?.id);",
  },
  {
    id: "Game.entity.get",
    category: "game",
    signature:
      "Game.entity.get(worldId: WorldId, entityId: EntityId, options?: RequestOptions): Promise<EntitySnapshot | null>",
    description:
      "读取实体的跨线程安全快照。当前宿主在游戏线程复制名称标签、存活、着地、头部高度、原始 fallDistance、portalCooldownTicks 与 portalWaitTimeTicks、着火、入水、熔岩、在实体位置加头部高度处查询单个方块是否实心（不代表完整碰撞箱检测）、眼睛高度、头部 headHeight、实体自身 ridingHeight、作为坐骑时 rideHeight、幼体、潜行、可推动状态、isRiding/rideEntityId、isLeashed/leashHolderEntityId 和 airSupply/maxAirSupply。动态类型为 Mob 的快照另提供 targetEntityId，表示当前 Mob::getTarget() 经 Level::getMob() 可解析到的存活 Mob 十进制 EntityUniqueID，否则为 null；非 Mob 不含该字段。rideEntityId 是十进制 EntityUniqueID 字符串，无座驾时为 null。eyeHeight 是 Entity::getEyeHeight() 返回的世界坐标高度偏移，保留 Villager、Witch 和 LeashFenceKnot 等实体的虚函数覆写。leashHolderEntityId 在未拴绳时为 null，拴绳时是十进制 EntityUniqueID 字符串。airSupply 是 Entity::getAirSupply() 的原始有符号整数，溺水倒计时期间可能为负；maxAirSupply=300 是参考常量而非限制范围。Mob 还提供生命值、睡眠、疾跑、受伤和死亡计时、attackTimeTicks/damageCooldownTicks/lastDamageAmount/healthBeforeLastDamage、最近伤害来源与目标 ID/计时、immobile/shootable/pickable/canBeControlledByRider/canBeLeashed，Node 只接收值副本。 dimensionId 对当前支持维度返回 overworld/nether，可直接用于同维度写入；nativeDimensionId 始终保留原生维度枚举整数。未知维度的 dimensionId 才保留数值字符串用于诊断。快照还包含 TamableAnimal 的 ownerEntityId、isRide/riderEntityIds、AgableMob 的 ageTicks（客户端为 null），以及 removed/inWorld/ticksExisted 实例状态。",
    returns: "Promise<EntitySnapshot | null>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。实体不存在时返回 null，世界关闭时返回 WORLD_CLOSED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [candidate] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (candidate) {\n  const entity = await Game.entity.get(connection.worldId, candidate.id);\n  if (entity) console.log(entity.type, entity.position, entity.eyeHeight, entity.headHeight, entity.ridingHeight, entity.rideHeight, entity.isInWall, entity.fallDistance, entity.portalCooldownTicks, entity.portalWaitTimeTicks, entity.airSupply, entity.maxAirSupply, entity.inLava, entity.isRiding, entity.rideEntityId, entity.isLeashed, entity.leashHolderEntityId, entity.observedOn, entity.authoritative);\n}',
  },
  {
    id: "Game.entity.heal",
    category: "game",
    side: "server",
    signature:
      "Game.entity.heal(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, amount: number, options?: RequestOptions): Promise<EntityHealResult>",
    description:
      "调用原生 Mob::heal(amount) 治疗非玩家 Mob，保留生命 delegate 的范围裁剪和拒绝行为，不直接设置生命值，也不复活实体。玩家目标返回 PLAYER_TARGET_REQUIRES_PLAYER_API，应使用 Game.player.heal 或 Player.heal。满血或 delegate 未实际增加生命时请求仍可成功，healed 为 0。所有已加载模组通过 entity.health.heal.before/after 参与可取消 gate。",
    returns: "Promise<EntityHealResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。amount 必须是 1..2147483647 的整数。无效实体 ID、维度、缺失目标、非 Mob、玩家目标、实体不可用、生命属性缺失或实体死亡分别返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、PLAYER_TARGET_REQUIRES_PLAYER_API、ENTITY_NOT_AVAILABLE、ENTITY_HEALTH_UNAVAILABLE、ENTITY_NOT_ALIVE。原区块不可写或未处理返回 CHUNK_NOT_LOADED。提交前复核完整生命属性、默认值、modifier、delegate、属性附加代数和伤害变更代数及原实体和区块，变化返回 ENTITY_TARGET_CHANGED 或 EVENT_GATE_STATE_CHANGED。取消与 20 个游戏 tick 超时默认拒绝。options 兼容 signal/timeoutMs 但不取消已入队操作，其他字段拒绝。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.heal(connection.worldId, mob.id, mob.dimensionId, 6);\n  console.log(result.healed, result.previous.healthValue, result.current.healthValue);\n  // OOP Entity.healMob 使用此名称以避开 Player.heal 的继承冲突。\n  console.log(await mcpe.world(connection.worldId).entity(mob.id).healMob(mob.dimensionId, 6));\n}',
  },
  {
    id: "Game.entity.hurt",
    category: "game",
    side: "server",
    signature: "Game.entity.hurt(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, amount: number, cause?: PlayerDamageCause, options?: EntityHurtOptions): Promise<EntityHurtResult>",
    description: "对非玩家 Mob 调用原生虚函数 hurt，保留具体物种、无敌帧、护甲、附魔、效果、受伤和死亡回调。amount 是 1..1000000 整数，cause 沿用玩家原因代码，省略默认 0。options.sourceEntityId 是归因实体，例如发射者，options.damagingEntityId 是直接致伤实体，例如箭，设置直接实体时须同时设置归因实体。所有实体须在显式指定的同一维度。",
    returns: "Promise<EntityHurtResult>，hurt 为原生布尔结果，actualDamage 为实际生命减少量，healthChange 为实际生命增量，previous/current 保留浮点生命状态。仅提供 sourceEntityId 时直接致伤实体也为该实体。原生回调令最终生命属性无效时 current/actualDamage/healthChange 为 null。",
    thread: "Node -> 服务端游戏线程 -> Node before -> 服务端游戏线程 -> Node after",
    async: "异步 · server only · world.write",
    errors: "需要 world.write，玩家目标使用 Game.player.hurt。非法请求、点数或原因返回 INVALID_ENTITY_HURT_REQUEST、ENTITY_HURT_AMOUNT_OUT_OF_RANGE、ENTITY_DAMAGE_CAUSE_OUT_OF_RANGE。实体缺失、非 Mob、死亡、不可用和维度不符按对应 ENTITY_* 错误拒绝。伤害源缺失或不同维度返回 ENTITY_DAMAGE_SOURCE_NOT_FOUND 或 ENTITY_DAMAGE_SOURCE_DIMENSION_MISMATCH。目标和伤害源区块不可写或未处理返回 CHUNK_NOT_LOADED。门禁恢复时复核原实例、维度、区块、生命/吸收属性及附加代数、装备、效果外部变更代次和伤害状态，允许实际 Mob tick 的自然效果与冷却倒计时，其他变化返回 EVENT_GATE_STATE_CHANGED。20 游戏 tick 超时拒绝。普通 signal/timeoutMs 不取消已入队操作。",
    example: 'const { Game, Runtime } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const players = await Game.entity.query(connection.worldId, { type: "minecraft:player", limit: 256 });\n  const source = players.find(player => player.dimensionId === mob.dimensionId);\n  const options = source ? { sourceEntityId: source.id } : {};\n  const result = await Game.entity.hurt(connection.worldId, mob.id, mob.dimensionId, 4, source ? 2 : 0, options);\n  console.log(result.hurt, result.actualDamage, result.current?.healthValue);\n}',
  },
  {
    id: "mcpe.Entity.hurt",
    category: "oop",
    side: "server",
    signature: "mcpe.world(worldId).entity(entityId).hurt(dimensionId: DimensionId, amount: number, cause?: PlayerDamageCause, options?: EntityHurtOptions): Promise<EntityHurtResult>",
    description: "对实体值句柄绑定的非玩家 Mob 请求原生伤害，显式提供当前维度。amount 为 1..1000000 整数，cause 默认 0，options 可提供同维度归因实体与直接致伤实体。提交前复核所有相关实体的原实例、可写区块和生命/吸收属性附加代数。Player.hurt(amount, cause?, options?) 保留现有玩家签名。",
    returns: "Promise<EntityHurtResult>，返回原生 hurt 结果、实际生命变化和调用前后快照。",
    thread: "Node -> 服务端游戏线程与可取消 gate -> Node",
    async: "异步 · server only · world.write",
    errors: "沿用 Game.entity.hurt 的目标、伤害源、权限、范围和门禁错误。模组卸载后返回 MOD_UNLOADED。",
    example: 'const { Runtime, mcpe } = require("@mcpe/api");\nif (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await world.entity(mob.id).hurt(mob.dimensionId, 2);\n  console.log(result.actualDamage, result.previous.healthValue, result.current?.healthValue);\n}',
  },
  {
    id: "events.entityHurt",
    category: "events",
    side: "server",
    signature: 'events.before("entity.health.hurt.before", listener) / events.after("entity.health.hurt.after", listener)',
    description: "拦截 Game.entity.hurt 与 Entity.hurt 发起的非玩家 Mob 伤害。before 在实际原生伤害前派发，含 amount、cause、entityInstanceId、归因/直接致伤实体 ID 及 previous 生命快照。所有已加载模组均可取消。after 含 accepted、原生 hurt 布尔结果、actualDamage、healthChange 和 current，拒绝时含 reason。",
    returns: "Subscription",
    thread: "服务端游戏线程 -> Node -> 服务端游戏线程",
    async: "同步注册 · 异步门禁，20 游戏 tick 超时拒绝",
    errors: "事件等待期间，实体实例、维度、生命、装备、效果外部代次或伤害状态改变会拒绝旧请求。效果时长和伤害冷却可按各 Mob 实际 tick 自然减少。",
    example: 'const { mcpe } = require("@mcpe/api");\nmcpe.events.before("entity.health.hurt.before", event => {\n  if (event.data.amount > 50) event.cancel("damage-limit");\n});\nmcpe.events.after("entity.health.hurt.after", event => {\n  if (event.data.accepted) {\n    console.log(event.data.entityId, event.data.hurt, event.data.actualDamage, event.data.current?.healthValue);\n  } else {\n    console.log(event.data.entityId, event.data.reason);\n  }\n});',
  },
  {
    id: "Game.entity.setTarget",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setTarget(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, targetEntityId: EntityId | null, options?: RequestOptions): Promise<EntityTargetMutationResult>",
    description:
      "设置或清除 Mob 的 AI 目标，targetEntityId 传 null 时清除，主体和非空目标须是同维度可用 Mob。entity.target.set.before/after 提交前复核三者原实例/可写区块、目标写入代数，Wolf 的主人代数/驯服/愤怒状态，以及 PigZombie/凋灵骷髅完整速度属性和 Skeleton 亚型。速度 modifier 按各原生 UUID 预检移除后中间值与新增后最终值，成功继续原生虚方法。目标改后还原、同值 setter 或 NBT 重载使旧请求失效，同一区块内正常移动允许继续。",
    returns: "Promise<EntityTargetMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。客户端调用返回 SERVER_ONLY_API。主体或目标 ID/维度/类型/可用性不符分别返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH、TARGET_NOT_FOUND、TARGET_NOT_MOB、TARGET_DIMENSION_MISMATCH、TARGET_NOT_AVAILABLE。原区块失效返回 CHUNK_NOT_LOADED，相关速度属性无效返回 ENTITY_TARGET_STATE_INVALID，原生 modifier 计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW。相关旧态、写入代数或实例/区块变化返回 ENTITY_STATE_CHANGED，before 取消、超时或代数失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst mobs = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 2 });\nif (mobs.length === 2) {\n  const result = await Game.entity.setTarget(connection.worldId, mobs[0].id, mobs[0].dimensionId, mobs[1].id);\n  console.log(result.current.targetEntityId);\n  await mcpe.world(connection.worldId).entity(mobs[0].id).setTarget(mobs[0].dimensionId, null);\n}',
  },
  {
    id: "Game.entity.setPersistenceRequired",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setPersistenceRequired(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, persistent: boolean, options?: RequestOptions): Promise<EntityPersistenceRequiredMutationResult>",
    description:
      "设置或清除 Mob 的 persistenceRequired 标志，参与后续 despawn 判断和正常 Persistent NBT 保存。所有已加载模组可通过 entity.persistent.set.before/after 观察或取消。提交前复核原实体、维度、可写区块和旧标志，复用 markPersistent 的状态守卫，true/false 均可写，同区块内正常移动允许继续。",
    returns: "Promise<EntityPersistenceRequiredMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。客户端在 before 前返回 SERVER_ONLY_API。参数结构错误返回 INVALID_OPERATION_ARGUMENTS，目标错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB 或 ENTITY_DIMENSION_MISMATCH。原区块不可写或未处理返回 CHUNK_NOT_LOADED，原实例/区块或旧标志变化返回 ENTITY_STATE_CHANGED。before 取消、20 tick 超时、代数失效和队列拒绝返回 EVENT_GATE_* 或 GAME_COMMAND_REJECTED。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setPersistenceRequired(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.persistent);\n  await mcpe.world(connection.worldId).entity(mob.id).setPersistenceRequired(mob.dimensionId, false);\n}',
  },
  {
    id: "Game.entity.setLeashHolder",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setLeashHolder(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, holderEntityId: EntityId | null, options?: RequestOptions & { dropItem?: boolean }): Promise<EntityLeashHolderMutationResult>",
    description:
      "设置或清除可拴绳 Mob 的 holder，目标仅允许同维度可用 Player 或 LeashKnot。null 清除保留原生悬空旧 holder 清理能力。before 后复核双向拴绳及骑乘完整图、全部原可写区块和拴绳变更代数，其他成员变化、关系改后还原或原实例/区块替换会拒绝，同区块自然移动允许继续。dropItem 默认 false 保留 knot，true 沿原生 dropLeash 结算，最后一只解除会清理 knot，多只共用时保留其他关系。已有 leash 时须先解除再绑定非空 holder。",
    returns: "Promise<EntityLeashHolderMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。主体错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_NOT_LEASHABLE 或 ENTITY_NOT_AVAILABLE。holder 错误返回 HOLDER_NOT_FOUND、HOLDER_NOT_SUPPORTED、HOLDER_DIMENSION_MISMATCH 或 HOLDER_NOT_AVAILABLE。已有拴绳返回 ENTITY_ALREADY_LEASHED，原区块失效返回 CHUNK_NOT_LOADED，相关图或实例变化返回 ENTITY_STATE_CHANGED，非法悬空/骑乘图按关系错误拒绝。取消、超时和代数失效返回 EVENT_GATE_*。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [mob] = await Game.entity.query(connection.worldId, { type: \"minecraft:wolf\", limit: 1 });\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nconst player = playerId ? await Game.player.get(connection.worldId, playerId) : null;\nif (mob && player) {\n  const result = await Game.entity.setLeashHolder(connection.worldId, mob.id, mob.dimensionId, player.id);\n  console.log(result.current.isLeashed, result.current.leashHolderEntityId);\n  await mcpe.world(connection.worldId).entity(mob.id).setLeashHolder(mob.dimensionId, null);\n}",
  },
  {
    id: "Game.entity.setAirSupply",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setAirSupply(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, airSupply: number, options?: RequestOptions): Promise<EntityAirSupplyMutationResult>",
    description:
      "写入非玩家 Entity 的原生 airSupply 与 index 1 short metadata，支持掉落物和 Mob。参数是 -32768..32767 有符号 short 计数，负值原样保留，NBT Air 按原生 short 保存。before 后复核原实例、维度、可写区块、旧空气值和 metadata，实际呼吸改变旧值会拒绝，同区块内移动允许继续。Mob 通过原生脏数据路径同步，current.airSupply 报告服务端实际值。",
    returns: "Promise<EntityAirSupplyMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。参数错误返回 INVALID_OPERATION_ARGUMENTS，目标错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE。玩家返回 PLAYER_ENTITY_NOT_SUPPORTED，原区块失效返回 CHUNK_NOT_LOADED，metadata 类型无效返回 ENTITY_AIR_SUPPLY_STATE_INVALID。相关旧态或实例变化返回 ENTITY_STATE_CHANGED，取消、超时、代数失效和队列拒绝返回 EVENT_GATE_* 或 GAME_COMMAND_REJECTED。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setAirSupply(connection.worldId, mob.id, mob.dimensionId, -20);\n  console.log(result.current.airSupply);\n  await mcpe.world(connection.worldId).entity(mob.id).setAirSupply(mob.dimensionId, 300);\n}',
  },
  {
    id: "Game.entity.setSitting",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setSitting(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sitting: boolean, options?: RequestOptions): Promise<EntitySittingMutationResult>",
    description:
      "调用 TamableAnimal::setSitting，同时更新原生 SitGoal 坐下意图和 entityData 坐下标志。提交前复核原实体和可写区块、SitGoal 身份与所属动物、旧坐下标志和旧意图。Wolf 受伤或 Ocelot AI 只改变意图时也使旧请求失效，同一区块内正常移动允许继续。主体必须有有效 SitGoal。",
    returns: "Promise<EntitySittingMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。主体错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、UNSUPPORTED_SIT_GOAL、ENTITY_NOT_AVAILABLE 或 ENTITY_DIMENSION_MISMATCH。原区块不可写或未处理返回 CHUNK_NOT_LOADED。状态变化、取消、超时、代数失效和队列拒绝返回 ENTITY_STATE_CHANGED、EVENT_GATE_* 或 GAME_COMMAND_REJECTED。客户端在 before 派发前返回 SERVER_ONLY_API。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [wolf] = await Game.entity.query(connection.worldId, { type: "minecraft:wolf", limit: 1 });\nif (wolf) {\n  const result = await Game.entity.setSitting(connection.worldId, wolf.id, wolf.dimensionId, true);\n  console.log(result.current.sitting);\n  await mcpe.world(connection.worldId).entity(wolf.id).setSitting(wolf.dimensionId, false);\n}',
  },
  {
    id: "Game.entity.setOwner",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setOwner(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ownerPlayerId: PlayerId, options?: RequestOptions): Promise<EntityOwnerMutationResult>",
    description:
      "把同维度在线 Player 设为 TamableAnimal 主人，允许更换主人，调用原生多态 setter。Wolf 会重新配置生命/攻击属性并移除羊/兔目标 goal，Ocelot 会移除避让玩家和鸡目标 goal。before 后复核原实体、主人关系与写入代数、原可写区块，Wolf 完整属性/默认值/modifier/delegate/附加和伤害代数，以及受影响 goal 身份、成员顺序和优先级。AI running/pending 自然推进允许继续，同一主人重复写入或改值后还原会使旧请求失效。",
    returns: "Promise<EntityOwnerMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。主体错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_NOT_TAMABLE、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE。owner 错误返回 OWNER_NOT_FOUND、OWNER_NOT_PLAYER、OWNER_DIMENSION_MISMATCH 或 OWNER_NOT_AVAILABLE。原区块不可写或未处理返回 CHUNK_NOT_LOADED，Wolf 属性无效返回 ENTITY_OWNER_STATE_INVALID。Gate 状态改变、取消、超时、失效或队列拒绝返回 ENTITY_STATE_CHANGED、EVENT_GATE_* 或 GAME_COMMAND_REJECTED。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [animal] = await Game.entity.query(connection.worldId, { type: \"minecraft:wolf\", limit: 1 });\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nconst owner = playerId ? await Game.player.get(connection.worldId, playerId) : null;\nif (animal && owner) {\n  const result = await Game.entity.setOwner(connection.worldId, animal.id, animal.dimensionId, owner.id);\n  console.log(result.current.isTame, result.current.ownerEntityId);\n  await mcpe.world(connection.worldId).entity(animal.id).setOwner(animal.dimensionId, owner.id);\n}",
  },
  {
    id: "Game.entity.getEquipment",
    category: "game",
    side: "server",
    signature:
      "Game.entity.getEquipment(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEquipmentSnapshot>",
    description:
      "读取非玩家 Mob 的原生装备槽快照，返回 hand、helmet、chestplate、leggings、boots 五槽、原生 slotIndices 及常用别名，不暴露 Mob 或 ItemInstance 指针。所有 Mob 返回统一 JSON 形状，不支持的原生槽为 null。",
    returns: "Promise<EntityEquipmentSnapshot>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.read",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API。目标无效返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、PLAYER_ENTITY_NOT_SUPPORTED、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH、ENTITY_NOT_AVAILABLE 或 ENTITY_EQUIPMENT_STATE_INVALID。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。 手持 ItemInHand 尚未完整解析时返回 CARRIED_ITEM_DATA_UNRESOLVED；Entity.get 的 carriedItemAvailable=false 可发现该状态，原始 NBT 继续保存。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [mob] = await Game.entity.query(connection.worldId, { type: \"minecraft:zombie\", limit: 1 });\nif (mob && mob.armorAvailable !== false && mob.carriedItemAvailable !== false) {\n  const equipment = await Game.entity.getEquipment(connection.worldId, mob.id, mob.dimensionId);\n  console.log(equipment.equipment.slots, equipment.equipment.slotIndices);\n}",
  },
  {
    id: "Game.entity.setEquipmentSlot",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setEquipmentSlot(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, slot: EntityEquipmentSlot, item: ItemDescriptor | null, options?: RequestOptions): Promise<EntityEquipmentMutationResult>",
    description:
      "在 HumanoidMonster 上替换手持或护甲槽，item 传 null 清空。before 后重验原实体/类型/维度、原可写区块、完整装备快照与 replacement NBT，以及原生 wearable 槽和最大堆叠数。同区块内正常移动允许继续，区块失效在 setter 和发包前拒绝。成功后同步 MobEquipmentPacket 或 MobArmorEquipmentPacket，完整物品值随原生装备包发送。",
    returns: "Promise<EntityEquipmentMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。slot 只允许 hand、helmet、chestplate、leggings、boots。主体错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、PLAYER_ENTITY_NOT_SUPPORTED、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE；非 HumanoidMonster 返回 ENTITY_EQUIPMENT_UNSUPPORTED。物品描述、护甲槽或数量错误返回 INVALID_ITEM_DESCRIPTOR、ITEM_NOT_FOUND、ITEM_NOT_VALID_FOR_ARMOR_SLOT 或 ITEM_COUNT_OUT_OF_RANGE。装备快照错误/等待期变化返回 ENTITY_EQUIPMENT_STATE_INVALID/ENTITY_STATE_CHANGED；before 取消、20 tick 超时或队列拒绝返回 EVENT_GATE_* 或 GAME_COMMAND_REJECTED。 独立 Armor 存档尚未完整解析时返回 ARMOR_DATA_UNRESOLVED，原始 Tag 继续保存。一般实体或玩家快照的 armorAvailable=false 可发现该状态，恢复兼容定义后重新载入可恢复。 手持 ItemInHand 尚未完整解析时 hand 写入返回 CARRIED_ITEM_DATA_UNRESOLVED，独立护甲槽仍可写，回执 carriedItemAvailable=false 表示手持未激活。正常保存保留显式空手，骷髅参数刷新不会覆盖脚本手持。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [mob] = await Game.entity.query(connection.worldId, { type: \"minecraft:zombie\", limit: 1 });\nif (mob && mob.armorAvailable !== false && mob.carriedItemAvailable !== false) {\n  const result = await Game.entity.setEquipmentSlot(connection.worldId, mob.id, mob.dimensionId, \"helmet\", { id: \"minecraft:iron_helmet\", count: 1 });\n  console.log(result.current.equipment.armor.helmet?.id);\n  await mcpe.world(connection.worldId).entity(mob.id).setEquipmentSlot(mob.dimensionId, \"hand\", null);\n}",
  },
  {
    id: "Game.entity.query",
    category: "game",
    signature:
      "Game.entity.query(worldId: WorldId, filter?: EntityFilter, options?: RequestOptions): Promise<readonly EntitySnapshot[]>",
    description:
      "按可选 dimensionId、类型和空间范围查询实体快照。显式维度必须是已创建的 overworld、nether 或自定义命名空间，省略时使用本地玩家维度，无本地玩家时使用 overworld。省略 within 时以本地玩家坐标或原点为中心，半径 64，显式维度保留相同坐标范围。无 type 时查询 Mob 分类，包含 Player，每个玩家只出现一次。minecraft:player 与原生 Player 名称均可筛选玩家，自定义类型按完整 ID 精确匹配，结果保持原生遍历顺序。快照包含名称、坐标、生命周期、骑乘/拴绳、空气值及适用的 Mob/动物字段，dimensionId 返回内建名称或自定义资源 ID，nativeDimensionId 保留原生整数。标签过滤暂不支持。",
    returns: "Promise<readonly EntitySnapshot[]>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度字段类型或格式错误返回 INVALID_DIMENSION_ID，未知或尚未创建维度返回 DIMENSION_NOT_FOUND。tags 使用 all-of 集合筛选，参数非法返回 INVALID_ENTITY_TAGS 或 INVALID_ENTITY_TAG，客户端未协商或副本未同步返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED 或 ENTITY_TAGS_NOT_AVAILABLE。非法筛选条件分别返回 INVALID_QUERY_TYPE、INVALID_QUERY_RANGE 或 INVALID_QUERY_LIMIT。limit 默认为 64，合法整数 1..256，结果数量超过 limit 时返回 QUERY_LIMIT_EXCEEDED。未知原生实体类型返回 ENTITY_NOT_FOUND。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst players = await Game.entity.query(connection.worldId, {\n  dimensionId: "example:highlands",\n  type: "minecraft:player",\n  within: { center: { x: 8, y: 64, z: 8 }, radius: 32 },\n  limit: 32\n});\nfor (const player of players) console.log(player.id, player.dimensionId, player.position);',
  },
  {
    id: "mcpe.World.queryEntities",
    category: "oop",
    side: "both",
    signature: "world.queryEntities(filter?: EntityFilter, options?: RequestOptions): Promise<readonly EntitySnapshot[]>",
    description: "通过 World 值句柄复用 Game.entity.query 的完整筛选。filter.dimensionId 可指定已创建自定义维度，省略时使用本地玩家维度或 overworld。无类型默认查询 Mob 分类并包含 Player，结果保持原生顺序。空间坐标和筛选参数在桥接时复制为值，读取只描述当前执行端的可见世界。",
    returns: "Promise<readonly EntitySnapshot[]>",
    thread: "Node → 游戏线程 → Node",
    async: "异步 · side both",
    permission: "world.read",
    errors: "需要 world.read。filter 必须是对象，dimensionId 必须是非空字符串且指向已创建维度。复用原生类型/空间检查和 limit 默认 64、整数 1..256 及 QUERY_LIMIT_EXCEEDED 规则，tags 使用 all-of 集合筛选，客户端未知标签状态时明确拒绝。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst entities = await world.queryEntities({\n  dimensionId: "example:highlands",\n  type: "example:guard",\n  within: { center: { x: 8, y: 64, z: 8 }, radius: 32 },\n  limit: 16\n});\nfor (const entity of entities) console.log(entity.id, entity.type, entity.dimensionId);',
  },
  {
    id: "Game.entity.getAttributes",
    category: "game",
    signature:
      "Game.entity.getAttributes(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAttributesSnapshot>",
    description:
      "在游戏线程读取任意 Entity 共用 BaseAttributeMap 的值副本。快照包含属性当前值、范围、默认值、客户端同步标志和修改器，不暴露原生属性指针。",
    returns: "Promise<EntityAttributesSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。实体不存在返回 ENTITY_NOT_FOUND，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  const attributes = await Game.entity.getAttributes(connection.worldId, entity.id, entity.dimensionId);\n  console.log(attributes.attributes.map(attribute => [attribute.name, attribute.current]));\n}",
  },
  {
    id: "Game.entity.getAttribute",
    category: "game",
    signature:
      "Game.entity.getAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityAttributeSnapshot>",
    description:
      "在游戏线程读取任意 Entity 已附加的单个原生属性快照。name 使用内建 Attribute 名称或命名空间自定义属性 ID。",
    returns: "Promise<EntityAttributeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。未知实体返回 ENTITY_NOT_FOUND，属性不存在返回 ATTRIBUTE_NOT_FOUND，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [player] = await Game.entity.query(connection.worldId, { type: \"minecraft:player\", limit: 1 });\nif (player) console.log(await Game.entity.getAttribute(connection.worldId, player.id, player.dimensionId, \"generic.health\"));",
  },
  {
    id: "Game.entity.spawn",
    category: "game",
    signature:
      "Game.entity.spawn(request: SpawnEntityRequest, options?: RequestOptions): Promise<EntityMutationResult>",
    description:
      "在目标已加载可写区块生成原版或已登记命名空间实体，经过 entity.spawn.before/after。dimensionId 可显式指定已创建的内建或自定义维度，省略时在启动门禁前保存当前本地玩家 region 的维度。恢复时复核世界代数、目标维度、区块实例和完整自定义注册记录，再原生构造与 addEntity。可选 rotation 使用 x 俯仰 -90..90 度、y 水平角度、z=0，水平角归一到 [-180,180)。可选 velocity 为每游戏 tick 位移向量，每轴 -10..10，省略时保留原生构造初速度。这些值进入不可变 before 载荷，在 addEntity 前应用并由首次生成包同步。成功保留 entityId、worldId、tick、accepted、revision，并提供 executedOn、authoritative 与 gated。客户端结果表示当前 Level 的实际执行。 tags 在创建后、addEntity 前应用，按集合合并重复项并持久化，客户端通过已协商 bit17 获取权威值。",
    returns: "Promise<EntityMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。未知类型返回 ENTITY_NOT_FOUND，玩家类型返回 PLAYER_SPAWN_FORBIDDEN，坐标越界返回 POSITION_OUT_OF_RANGE 或 SPAWN_ENTITY_OUT_OF_RANGE，目标维度或区块不可用返回 DIMENSION_NOT_FOUND、CHUNK_NOT_LOADED 或 CHUNK_READ_ONLY。门禁取消、超时或目标变化分别拒绝。初始向量格式无效返回 INVALID_SPAWN_ROTATION 或 INVALID_SPAWN_VELOCITY，俯仰或非零roll返回 SPAWN_ROTATION_OUT_OF_RANGE，初速度越界返回 VELOCITY_OUT_OF_RANGE。原生工厂返回空为 ENTITY_CREATE_FAILED，addEntity 失败为 ENTITY_ADD_FAILED。队列容量不设上限，世界关闭按生命周期错误结束。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst receipt = await Game.entity.spawn({\n  worldId: connection.worldId, dimensionId: "overworld",\n  entityId: "minecraft:zombie", position: { x: 8, y: 65, z: 8 },\n  rotation: { x: -15, y: 90, z: 0 }, velocity: { x: 0.1, y: 0.2, z: 0 }\n});\nconsole.log(receipt.entityId, receipt.executedOn, receipt.authoritative);\nconst world = mcpe.world(connection.worldId);\nconst custom = await world.spawnEntity({\n  entityId: "example:pack_pig", dimensionId: "overworld", position: { x: 9, y: 65, z: 8 }\n});\nconsole.log(custom.entityId);',
  },
  {
    id: "Game.entity.setNameTag",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setNameTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityWriteResult>",
    description:
      "在游戏 tick 写入实体名称标签文本。目标 ID 使用十进制 EntityUniqueID 字符串，dimensionId 显式指定实体当前所在的原版或已创建自定义维度。entity.nameTag.set.before 的 current.nameTag 提供旧名称，可取消写入，提交前复核旧名称、关联容器名称及原实体和区块实例。成功结果的 current 包含实际名称标签、可见状态和燃烧状态值副本，after 观察结果。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。entityId 不能解析时返回 INVALID_ENTITY_ID，维度不支持返回 DIMENSION_NOT_FOUND，实体不存在返回 ENTITY_NOT_FOUND，实体与维度不符返回 ENTITY_DIMENSION_MISMATCH。名称 UTF-8 编码超过 32766 字节返回 NAME_TAG_TOO_LARGE。before gate 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。generation 失效或命令不能排队时返回 GAME_COMMAND_STALE 或 GAME_COMMAND_REJECTED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  const result = await Game.entity.setNameTag(\n    connection.worldId,\n    entity.id,\n    entity.dimensionId,\n    "Example Entity"\n  );\n  console.log(result.current.nameTag, result.current.nameTagVisible, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setNameTagVisible",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setNameTagVisible(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, visible: boolean, options?: RequestOptions): Promise<EntityWriteResult>",
    description:
      "在游戏 tick 单独设置实体名称标签的可见标志。目标 ID 使用十进制 EntityUniqueID 字符串，dimensionId 显式指定实体当前所在的原版或已创建自定义维度。entity.nameTagVisible.set.before 的 current.nameTagVisible 提供旧标志，可取消写入，提交前复核旧可见状态及原实体和区块实例。成功结果的 current 包含实际名称、可见状态和燃烧状态值副本，after 观察结果。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。entityId 不能解析时返回 INVALID_ENTITY_ID，维度不支持返回 DIMENSION_NOT_FOUND，实体不存在返回 ENTITY_NOT_FOUND，实体与维度不符返回 ENTITY_DIMENSION_MISMATCH。before gate 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。generation 失效或命令不能排队时返回 GAME_COMMAND_STALE 或 GAME_COMMAND_REJECTED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  const result = await Game.entity.setNameTagVisible(\n    connection.worldId,\n    entity.id,\n    entity.dimensionId,\n    true\n  );\n  console.log(result.current.nameTag, result.current.nameTagVisible, result.current.isOnFire);\n}',
  },
  {
    id: "Game.entity.setSneaking",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setSneaking(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sneaking: boolean, options?: RequestOptions): Promise<EntitySneakingMutationResult>",
    description:
      "在游戏 tick 设置 Mob/Player 的潜行状态。目标必须是 Mob 子类，包含 Player。有效目标会派发 entity.sneaking.set.before，payload 含请求值及 current.sneaking，after 观察结果；Node gate 放行后游戏线程按世界代数、实体、维度和旧状态重新校验。",
    returns: "Promise<EntitySneakingMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。维度错误返回 DIMENSION_NOT_FOUND，实体缺失返回 ENTITY_NOT_FOUND，非 Mob 返回 ENTITY_NOT_MOB，实体维度不符返回 ENTITY_DIMENSION_MISMATCH。gate 期间旧状态变化返回 ENTITY_STATE_CHANGED；取消/超时/失效分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setSneaking(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.sneaking, result.executedOn, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setSprinting",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setSprinting(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sprinting: boolean, options?: RequestOptions): Promise<EntitySprintingMutationResult>",
    description:
      "在游戏 tick 设置 Mob/Player 疾跑状态，支持 Level 持有的玩家。entity.sprinting.set.before 提供请求值和 current.sprinting，恢复时复核世界代数、原实体和区块实例、维度、旧标志与完整移动速度属性。属性附加代数、默认值、范围、当前值或 modifier 变化都会使旧请求失效。原生疾跑 modifier 计算通过有限值预检后调用 Mob::setSprinting，保留原生速度效果，after 报告实际结果。",
    returns: "Promise<EntitySprintingMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。无效维度、目标缺失、非 Mob 或维度不符按对应实体错误拒绝。区块不可用返回 CHUNK_NOT_LOADED，旧标志或完整移动速度属性变化返回 ENTITY_STATE_CHANGED，原生 modifier 计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW。before 取消或超时返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setSprinting(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.sprinting, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setInvisible",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setInvisible(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, invisible: boolean, options?: RequestOptions): Promise<EntityInvisibleMutationResult>",
    description:
      "在游戏 tick 设置 Mob/Player 隐身标志。Mob::setInvisible 同时同步 nameTagVisible。有效 Mob 目标会派发 entity.invisible.set.before，载荷含请求值和旧的 isInvisible/nameTagVisible；恢复执行时复核两者，避免覆盖并发更改。活动隐身效果和玩家模式切换之后仍可能重算该状态。",
    returns: "Promise<EntityInvisibleMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。维度错误返回 DIMENSION_NOT_FOUND，实体缺失返回 ENTITY_NOT_FOUND，非 Mob 返回 ENTITY_NOT_MOB，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。gate 期间旧隐身或 nameTagVisible 状态变化返回 ENTITY_STATE_CHANGED；before 取消/超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setInvisible(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.isInvisible, result.current.nameTagVisible, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setJumping",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setJumping(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, jumping: boolean, options?: RequestOptions): Promise<EntityJumpingMutationResult>",
    description:
      "写入 Mob 的瞬时 jumping 状态。该本地意图未做网络同步，可能被 AI/JumpControl 在后续 tick 覆盖，accepted 只代表字段写入，不保证角色已经产生物理跳跃。调用经过 entity.jumping.set.before/after gate，并在游戏线程复核实体、维度及旧状态。",
    returns: "Promise<EntityJumpingMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。目标不存在返回 ENTITY_NOT_FOUND，目标不是 Mob 返回 ENTITY_NOT_MOB，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。gate 等待期间状态变化返回 ENTITY_STATE_CHANGED；before 取消/超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setJumping(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.jumping, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setCanPickUpLoot",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setCanPickUpLoot(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, canPickUpLoot: boolean, options?: RequestOptions): Promise<EntityCanPickUpLootMutationResult>",
    description:
      "设置 Mob/Player 是否允许拾取物品。此 setter 只更改 Mob 标志，不会直接改背包；仅服务端 Mob tick 会依据此标志执行掉落物拾取。before/after 事件携带请求值及 current.canPickUpLoot，恢复执行时复核旧值。",
    returns: "Promise<EntityCanPickUpLootMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。目标实体不存在返回 ENTITY_NOT_FOUND，目标不是 Mob 返回 ENTITY_NOT_MOB，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。状态在 gate 等待期间变化返回 ENTITY_STATE_CHANGED；before 取消或超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。客户端结果 authoritative=false，只影响本地副本。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.setCanPickUpLoot(connection.worldId, mob.id, mob.dimensionId, true);\n  console.log(result.current.canPickUpLoot, result.authoritative);\n}',
  },
  {
    id: "Game.entity.markPersistent",
    category: "game",
    side: "both",
    signature:
      "Game.entity.markPersistent(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PersistentEntityMutationResult>",
    description:
      "将 Mob/Player 的 persistenceRequired 设为 true。操作幂等，无法通过此 API 清除，状态写入 Mob NBT Persistent 并能随存档保存。before/after gate 携带 persistent=true 与旧状态，恢复执行时复核旧值。",
    returns: "Promise<PersistentEntityMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。实体缺失返回 ENTITY_NOT_FOUND，目标不是 Mob 返回 ENTITY_NOT_MOB，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。旧状态变化返回 ENTITY_STATE_CHANGED；取消、超时或 gate 失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。客户端写入只标记本地副本，authoritative=false。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });\nif (mob) {\n  const result = await Game.entity.markPersistent(connection.worldId, mob.id, mob.dimensionId);\n  console.log(result.current.persistent, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setOnFire",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setOnFire(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, seconds: number, options?: RequestOptions): Promise<EntityWriteResult>",
    description:
      "在游戏 tick 调用原生 setOnFire。目标 ID 使用十进制 EntityUniqueID 字符串，dimensionId 显式指定实体当前所在的原版或已创建自定义维度，seconds 为 1 到 1638 的整数。基础 Entity 在水雨中忽略点燃，Mob 按护甲火焰保护缩短时间，均保留更长的既有火计时。entity.onFire.set.before 的 current 提供 remainingFireTicks、isOnFire 和 fireImmune，可取消写入。等待时允许自然倒计时，其他火状态变更、原生输入及实体和区块实例变化会拒绝旧请求。成功结果的 current 报告实际燃烧与名称状态，after 观察结果。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。entityId 不能解析时返回 INVALID_ENTITY_ID，维度不支持返回 DIMENSION_NOT_FOUND，实体不存在返回 ENTITY_NOT_FOUND，实体与维度不符返回 ENTITY_DIMENSION_MISMATCH，秒数非整数或不在 1 到 1638 时返回 INVALID_FIRE_DURATION。before gate 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。generation 失效或命令不能排队时返回 GAME_COMMAND_STALE 或 GAME_COMMAND_REJECTED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  const result = await Game.entity.setOnFire(\n    connection.worldId,\n    entity.id,\n    entity.dimensionId,\n    5\n  );\n  console.log(result.current.isOnFire, result.executedOn, result.authoritative);\n}',
  },
  {
    id: "Game.entity.setAttribute",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, value: number, options?: RequestOptions): Promise<EntityWriteResult>",
    description:
      "在游戏 tick 写入任意 Entity BaseAttributeMap 的当前属性值。自定义属性仅服务端可写，客户端通过协商同步观察。值必须是有限数并位于属性当前 min/max 范围内，写入经过 entity.attribute.set.before/after gate。",
    returns: "Promise<EntityWriteResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。属性不存在返回 ATTRIBUTE_NOT_FOUND，值越界返回 ATTRIBUTE_VALUE_OUT_OF_RANGE。before 取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。",
    example:
      "const { Game, Runtime } = require(\"@mcpe/api\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [entity] = await Game.entity.query(connection.worldId, { type: \"minecraft:player\", limit: 1 });\nif (entity) {\n  const attribute = await Game.entity.getAttribute(connection.worldId, entity.id, entity.dimensionId, \"generic.health\");\n  const value = Math.min(attribute.max, attribute.current + 1);\n  console.log(await Game.entity.setAttribute(connection.worldId, entity.id, entity.dimensionId, attribute.name, value));\n}",
  },
  {
    id: "Game.entity.getEffects",
    category: "game",
    side: "server",
    signature:
      "Game.entity.getEffects(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEffectsSnapshot>",
    description:
      "在权威服务端读取 Mob/Player 的有效状态效果，字段与玩家 getEffects 相同，包含 id、resourceId、descriptionId、duration、amplifier、ambient 和 showParticles。过滤 sentinel、未注册与已结束项，动态效果使用命名空间资源 ID。结果还包含 entityInstanceId、维度、tick、revision 与服务端权威标记。",
    returns: "Promise<EntityEffectsSnapshot>",
    thread: "Node -> 服务端游戏 tick 复制 -> Node",
    async: "异步 · server only · world.read",
    errors:
      "需要 world.read。客户端调用返回 SERVER_ONLY_API，实体不存在、不是 Mob 或不可用分别返回 ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_NOT_AVAILABLE，维度不匹配返回 ENTITY_DIMENSION_MISMATCH。普通 signal/timeoutMs 不取消已入队请求。",
    example:
      'const { Game, Runtime } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) {\n  const result = await Game.entity.getEffects(connection.worldId, mob.id, mob.dimensionId);\n  for (const effect of result.effects) console.log(effect.resourceId, effect.duration, effect.amplifier);\n}',
  },
  {
    id: "Game.entity.addEffect",
    category: "game",
    side: "server",
    signature:
      "Game.entity.addEffect(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, options?: RequestOptions): Promise<EntityEffectMutationResult>",
    description:
      "调用 Mob::addEffect 添加或合并效果，保留原生可受影响判断、等级/持续时间合并、属性、粒子、NBT 与同步行为。effectId 接受原版整数 1..23 或已注册命名空间 ID，durationTicks 为 1..1728000，amplifier 为 0..255。before 后复核原实例、维度、可写区块、效果定义身份与权限，以及效果变更代数和实际效果 tick。自然递减、自然到期与同区块移动允许继续，同效果刷新或移除后重加会拒绝旧请求。成功返回 previous 和实际 current.effect，合并已有项时 added:false。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。数据瞬时效果可以 applied=true 且没有持续效果项，实际变化由 changed 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<EntityEffectMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。效果未注册返回 ENTITY_EFFECT_NOT_FOUND，时长或强度超出既有范围返回 ENTITY_EFFECT_OUT_OF_RANGE，原生物种规则拒绝返回 ENTITY_EFFECT_NOT_APPLICABLE。按实际合并强度和原生 remove→apply 顺序检查每一步属性计算，溢出返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW，并保留原效果与属性。原区块失效返回 CHUNK_NOT_LOADED，其他目标/维度错误沿用 getEffects，取消、超时和旧态变化按 gate 错误返回。",
    example:
      'const { Game, Runtime } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) {\n  const result = await Game.entity.addEffect(connection.worldId, mob.id, mob.dimensionId, "minecraft:speed", 200, 0, true);\n  console.log(result.added, result.current.effect);\n  // 动态效果传入已注册的资源 ID，例如 example:chill。\n}',
  },
  {
    id: "Game.entity.removeEffect",
    category: "game",
    side: "server",
    signature:
      "Game.entity.removeEffect(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, effectId: EffectIdentifier, options?: RequestOptions): Promise<EntityEffectMutationResult>",
    description:
      "在服务端调用 Mob::removeEffect 并保留原生属性、粒子与同步回调。before 后复核原实例、维度、可写区块、效果定义身份和权限，以及效果变更代数和实际效果 tick。自然递减与到期允许继续，执行时不存在效果返回 removed:false。成功结果包含 previous 和实际 current.effectPresent/current.effect。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。移除操作的 applied 为 false，实际移除或属性变化由 changed 与 current 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<EntityEffectMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。效果未注册返回 ENTITY_EFFECT_NOT_FOUND，原区块失效返回 CHUNK_NOT_LOADED，其他实体/维度错误与 getEffects 一致。移除 modifier 或 Absorption 重置的属性预检溢出返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW，在原生状态改变前拒绝。before 取消、超时和旧态变化返回 gate 错误，不存在效果通过 removed:false 返回。",
    example:
      'const { Game, Runtime } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) {\n  const result = await Game.entity.removeEffect(connection.worldId, mob.id, mob.dimensionId, "minecraft:speed");\n  console.log(result.removed, result.current.effectPresent);\n}',
  },
  {
    id: "mcpe.Entity.getEffects",
    category: "oop",
    side: "server",
    signature: "mcpe.world(worldId).entity(entityId).getEffects(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEffectsSnapshot>",
    description: "读取值句柄绑定的 Mob/Player 的有效效果快照，需要显式传当前维度。Player.getEffects(options) 继续使用玩家接口参数。",
    returns: "Promise<EntityEffectsSnapshot>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.read",
    errors: "沿用 Game.entity.getEffects 的实体、维度和权限错误。模组卸载后返回 MOD_UNLOADED。",
    example: 'const { Game, Runtime, mcpe } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) console.log((await mcpe.world(connection.worldId).entity(mob.id).getEffects(mob.dimensionId)).effects);',
  },
  {
    id: "mcpe.Entity.addEffect",
    category: "oop",
    side: "server",
    signature: "mcpe.world(worldId).entity(entityId).addEffect(dimensionId: DimensionId, effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, options?: RequestOptions): Promise<EntityEffectMutationResult>",
    description: "向绑定的 Mob/Player 添加或合并原版或动态效果，复用原生行为及 before/after。按实际合并强度和 remove→apply 顺序预检 modifier、buff 及 Absorption 重置，计算溢出在状态改变前拒绝。提交前仍复核原实例、可写区块、定义与权限，保留自然递减和到期。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。数据瞬时效果可以 applied=true 且没有持续效果项，实际变化由 changed 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<EntityEffectMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors: "沿用 Game.entity.addEffect 的范围、可应用性、目标和门禁错误。模组卸载后返回 MOD_UNLOADED。",
    example: 'const { Game, Runtime, mcpe } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) {\n  const entity = mcpe.world(connection.worldId).entity(mob.id);\n  console.log((await entity.addEffect(mob.dimensionId, "minecraft:speed", 200, 0, true)).current.effect);\n}',
  },
  {
    id: "mcpe.Entity.removeEffect",
    category: "oop",
    side: "server",
    signature: "mcpe.world(worldId).entity(entityId).removeEffect(dimensionId: DimensionId, effectId: EffectIdentifier, options?: RequestOptions): Promise<EntityEffectMutationResult>",
    description: "移除绑定实体的指定效果，预检原生 modifier 移除与 Absorption 重置的属性计算，再复核原实例、可写区块、定义与权限。自然到期或原本缺失可成功返回 removed:false，效果刷新或重建使旧请求失效，同区块移动允许继续。 回执提供 changed、writeInvoked、applied、instantaneous 及前后属性值副本。移除操作的 applied 为 false，实际移除或属性变化由 changed 与 current 报告。原生调用抛异常时 after 仍报告当时实际状态。",
    returns: "Promise<EntityEffectMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors: "沿用 Game.entity.removeEffect 的错误，模组卸载后返回 MOD_UNLOADED。",
    example: 'const { Game, Runtime, mcpe } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });\nif (mob) console.log((await mcpe.world(connection.worldId).entity(mob.id).removeEffect(mob.dimensionId, "minecraft:speed")).removed);',
  },
  {
    id: "Game.entity.addAttributeModifier",
    category: "game",
    side: "server",
    signature:
      "Game.entity.addAttributeModifier(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, modifier: EntityAttributeModifierDefinition, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>",
    description:
      "在权威服务端向任意 Entity 的已存在属性添加原生 AttributeModifier。modifier 包含 id/name/amount/operation/operand/serializable 六字段，id 为标准 8-4-4-4-12 UUID，大小写统一后在同一属性内必须唯一。operation 0 加值、1 按加值后的基值累加比例、2 连续乘以 1+amount。operand 0 修改 min、1 修改 max、2 修改 current 的默认基值。金额转 float 后须有限，每一步计算都拒绝非有限结果，最终 current 沿用原生 min/max 钳位。添加会依原生逻辑从默认基值重新计算，serializable 控制随属性 NBT 保存。before/after 事件为 entity.attribute.modifier.add.before/after。gate 后复核实体实例、完整属性旧值和三个原生 defaultValues，成功返回 previous/current.attribute。",
    returns: "Promise<EntityAttributeModifierMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。UUID 格式或保留哨兵返回 ATTRIBUTE_MODIFIER_INVALID_ID，定义字段或 operation/operand 范围错误返回 ATTRIBUTE_MODIFIER_INVALID_DEFINITION，金额超出有限 float 返回 ATTRIBUTE_MODIFIER_AMOUNT_OUT_OF_RANGE，同 UUID 已存在返回 ATTRIBUTE_MODIFIER_DUPLICATE_ID，中间计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW，生命属性超出原生整数转换范围返回 ENTITY_HEALTH_OUT_OF_RANGE。实体或属性不可用、维度不符分别返回 ENTITY_NOT_FOUND/ENTITY_NOT_AVAILABLE、ENTITY_ATTRIBUTES_UNAVAILABLE/ATTRIBUTE_NOT_FOUND、ENTITY_DIMENSION_MISMATCH。任一模组取消或 20 个游戏 tick 超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT，实例/旧值变化返回 EVENT_GATE_STATE_CHANGED。普通 signal/timeoutMs 不取消已入队操作。",
    example:
      "const { Game, Runtime, mcpe } = require(\"@mcpe/api\");\nif (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [target] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (target) {\n  const all = await Game.entity.getAttributes(connection.worldId, target.id, target.dimensionId);\n  const attribute = all.attributes.find(value => value.name === \"generic.movementSpeed\");\n  if (attribute) {\n    const result = await Game.entity.addAttributeModifier(connection.worldId, target.id, target.dimensionId, attribute.name, {\n      id: \"fd02f3ce-b10d-4e1f-8d1e-7770b286ea21\", name: \"example.speed\", amount: 0.1, operation: 0, operand: 2, serializable: true\n    });\n    console.log(result.previous.current, result.current.attribute.current);\n  }\n}",
  },
  {
    id: "Game.entity.removeAttributeModifier",
    category: "game",
    side: "server",
    signature:
      "Game.entity.removeAttributeModifier(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, modifierId: string, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>",
    description:
      "在权威服务端按 UUID 删除任意 Entity 的指定属性修饰器。UUID 不存在也通过 entity.attribute.modifier.remove.before/after，并成功返回 removed:false。删除存在的修饰器会按原生默认基值重新计算属性，继续检查每个中间 float，删除造成计算溢出时拒绝。gate 后复核实体实例、完整属性快照和原始默认基值。成功结果含 previous、current.attribute、modifierId、被删除的 modifier 或 null，以及 removed。原生 dirty 标记、属性同步和 delegate 行为继续生效。",
    returns: "Promise<EntityAttributeModifierMutationResult>",
    thread: "Node -> 服务端游戏 tick 与 gate -> Node",
    async: "异步 · server only · world.write",
    errors:
      "需要 world.write。UUID 无效返回 ATTRIBUTE_MODIFIER_INVALID_ID，计算溢出返回 ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW。目标实体、属性、维度和 before gate 错误与 addAttributeModifier 一致。删除不存在 UUID 返回 removed:false。普通 signal/timeoutMs 不取消已入队操作。",
    example:
      'const { Game, Runtime, mcpe } = require("@mcpe/api");\nif (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [target] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (target) {\n  const entity = mcpe.world(connection.worldId).entity(target.id);\n  const result = await entity.removeAttributeModifier(target.dimensionId, "generic.movementSpeed", "fd02f3ce-b10d-4e1f-8d1e-7770b286ea21");\n  console.log(result.removed, result.current.attribute.modifiers);\n  // raw 同名方法依次传 worldId、entityId、dimensionId、属性名、UUID。\n}',
  },
  {
    id: "mcpe.Entity.addAttributeModifier",
    category: "oop",
    side: "server",
    signature:
      "mcpe.world(worldId).entity(entityId).addAttributeModifier(dimensionId: DimensionId, name: string, modifier: EntityAttributeModifierDefinition, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>",
    description:
      "在值句柄绑定的实体上添加属性修饰器。modifier 在调用时复制，字段与 Game.entity.addAttributeModifier 相同。需要活动权威世界和已存在属性，原生计算按 defaultValues 与 operation/operand 运行，同一属性内 UUID 必须唯一。所有已加载模组可取消 entity.attribute.modifier.add.before。",
    returns: "Promise<EntityAttributeModifierMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "沿用 Game.entity.addAttributeModifier 的参数、UUID、重复、float 计算与门禁错误。句柄所属模组卸载后返回 MOD_UNLOADED。",
    example:
      'const { Game, Runtime, mcpe } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [target] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (target) {\n  const entity = mcpe.world(connection.worldId).entity(target.id);\n  const result = await entity.addAttributeModifier(target.dimensionId, "generic.movementSpeed", {\n    id: "e2e25782-3e20-48b5-b1c7-c6419fc1d62b", name: "example.speed", amount: 0.1, operation: 0, operand: 2, serializable: true\n  });\n  console.log(result.current.attribute);\n}',
  },
  {
    id: "mcpe.Entity.removeAttributeModifier",
    category: "oop",
    side: "server",
    signature:
      "mcpe.world(worldId).entity(entityId).removeAttributeModifier(dimensionId: DimensionId, name: string, modifierId: string, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>",
    description:
      "按 UUID 删除绑定实体的属性修饰器，返回 removed 与 current.attribute。UUID 不存在时仍经过 before/after 并成功返回 removed:false，删除后的原生计算出现非有限中间值时拒绝。",
    returns: "Promise<EntityAttributeModifierMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "沿用 Game.entity.removeAttributeModifier 的目标、UUID、float 计算和门禁错误。句柄所属模组卸载后返回 MOD_UNLOADED。",
    example:
      'const { Game, Runtime, mcpe } = require("@mcpe/api");\nconst connection = await Runtime.connection();\nif (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");\nconst [target] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (target) {\n  const entity = mcpe.world(connection.worldId).entity(target.id);\n  const result = await entity.removeAttributeModifier(target.dimensionId, "generic.movementSpeed", "e2e25782-3e20-48b5-b1c7-c6419fc1d62b");\n  console.log(result.removed, result.current.attribute.current);\n}',
  },
  {
    "id": "Game.entity.getRestriction",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.getRestriction(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRestrictionState>",
    "description": "在服务端游戏线程读取 PathfinderMob 原生活动范围，需要显式实体唯一 ID 和当前维度。结果提供真实中心、原生 float 半径、是否限制以及主体当前方块坐标的范围判断。范围为三维严格球形，清除状态保留半径 -1 和旧中心。",
    "returns": "Promise<EntityRestrictionState>",
    "thread": "Node -> 游戏线程 -> Node",
    "async": "异步 · server only · world.read",
    "errors": "客户端返回 SERVER_ONLY_API，普通 Mob 或玩家返回 ENTITY_NOT_PATHFINDER_MOB。世界、实体、维度或区块不可用时按 WORLD_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 CHUNK_NOT_LOADED 等错误拒绝。",
    "example": "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await Game.entity.query(connection.worldId, { type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const state = await Game.entity.getRestriction(connection.worldId, subject.id, subject.dimensionId);\n  console.log(state.center, state.radius, state.withinRestriction);\n}"
  },
  {
    "id": "Game.entity.setRestriction",
    "category": "game",
    "side": "server",
    "signature": "Game.entity.setRestriction(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, restriction: EntityRestriction | null, options?: RequestOptions): Promise<EntityRestrictionMutationResult>",
    "description": "设置 PathfinderMob 原生活动范围或传 null 清除。中心为整数方块坐标，半径为可表示成原生 float 的非负有限数。原生通过 dx²+dy²+dz² < radius² 判断位置，半径 0 没有合法位置。before 获准后复核原实体、维度、可写区块实例和旧中心半径，再调用原生方法。清除保留旧中心，结果和 after 报告实际 changed 与 current。既有 AI 可继续覆写此运行期范围。",
    "returns": "Promise<EntityRestrictionMutationResult>",
    "thread": "Node -> 游戏线程 -> Node",
    "async": "异步 · server only · world.write",
    "errors": "中心、半径无效分别返回 RESTRICTION_POSITION_OUT_OF_RANGE 和 RESTRICTION_RADIUS_OUT_OF_RANGE。目标须为活动 PathfinderMob，旧态变化返回 ENTITY_STATE_CHANGED。before 可取消，20 游戏 tick 超时拒绝。",
    "example": "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await Game.entity.query(connection.worldId, { type: \"minecraft:zombie\", limit: 1 });\nif (subject) {\n  const result = await Game.entity.setRestriction(connection.worldId, subject.id, subject.dimensionId, null);\n  console.log(result.changed, result.current.restricted, result.current.center);\n}"
  },
  {
    "id": "events.entityRestriction",
    "category": "events",
    "side": "server",
    "signature": "events.before(\"entity.restriction.set.before\", listener); events.after(\"entity.restriction.set.after\", listener)",
    "description": "模组活动范围写入在原生 restrictTo 或 clearRestriction 前等待所有 before listener。previous 提供旧范围值副本，restriction 为目标配置或 null，恢复时核对原实体、区块和旧范围。after 只观察实际 accepted、changed、成功 current 或失败 reason。",
    "returns": "Subscription",
    "thread": "游戏线程 -> Node -> 游戏线程 -> Node",
    "async": "异步 · 20 游戏 tick 超时拒绝",
    "errors": "订阅的 signal 负责解除订阅，取消本次写入通过 event.cancel(reason)。after 的取消不改变已完成的原生结果。",
    "example": "events.before(\"entity.restriction.set.before\", event => {\n  if (event.data.restriction?.radius === 0) event.cancel(\"范围不能为空\");\n});\nevents.after(\"entity.restriction.set.after\", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.current?.radius, event.data.reason);\n});"
  },
  {
    id: "Game.entity.getItemState",
    category: "game",
    side: "server",
    signature: "Game.entity.getItemState(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityItemState>",
    description: "在服务端游戏线程读取活动 ItemEntity 的完整物品、原生年龄与寿命、剩余寿命、拾取延迟、抛出计时、来源和健康值。目标维度须显式传入，可使用原版或已创建自定义维度。返回服务端实际状态，remainingLifetimeTicks 为 max(lifetimeTicks - ageTicks, 0)，原生 sourceEntityId 的 0 等哨兵值原样保留。新版客户端等待服务端移除包，旧客户端可能按本地默认 6000 tick 提前消失。 历史 Item 未解析时返回 itemAvailable=false、item=null，原始 NBT 保留；自然 tick、年龄/拾取计时、伤害与客户端生成暂停，兼容定义恢复后重新载入恢复原值。",
    returns: "Promise<EntityItemState>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · world.read",
    errors: "客户端返回 SERVER_ONLY_API。需要 world.read 和已连接世界。目标不存在、类型不符、维度不符或未加载分别返回 ENTITY_NOT_FOUND、ITEM_ENTITY_REQUIRED、ENTITY_DIMENSION_MISMATCH 或 CHUNK_NOT_LOADED。完整物品快照不可用返回 ITEM_SNAPSHOT_UNAVAILABLE。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await Game.entity.query(connection.worldId, { type: "minecraft:item", limit: 1 });\nif (drop) {\n  const item = await Game.entity.getItemState(connection.worldId, drop.id, drop.dimensionId);\n  console.log(item.ageTicks, item.lifetimeTicks, item.pickupDelayTicks);\n}',
  },
  {
    id: "Game.entity.setItemStack",
    category: "game",
    side: "server",
    signature: "Game.entity.setItemStack(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, item: ItemDescriptor, options?: RequestOptions): Promise<EntityItemStackMutationResult>",
    description: "在服务端原位替换活动 ItemEntity 的完整堆叠，客户端通过 S2C packet75 更新同一实体对象。item 为非空描述，id 必须是已注册命名空间物品；count 默认 1，范围 1..254 且不超过实际最大堆叠；aux 默认 0，为有符号 short；userData 为完整 typed NBT。保留年龄、寿命、拾取延迟、抛出计时及来源，完整 Item NBT 随实体存档。entity.item.stack.set.before/after 复核原实例、原可写区块、完整旧物品、旧新注册定义及相关观察者会话和追踪代次，允许独立计时继续推进。",
    returns: "Promise<EntityItemStackMutationResult>，成功时 accepted/gated/synchronized 为 true，changed 和 writeInvoked 报告实际替换，current 为完整服务端状态。",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · world.write · before 最多 20 游戏 tick",
    errors: "未知历史 Item 返回 ITEM_DATA_UNRESOLVED。当前相关远程观察者缺少 bit18 协商时返回 ITEM_STACK_PROTOCOL_UNSUPPORTED，写入前拒绝。状态变化返回 ENTITY_STATE_CHANGED，取消、超时和生命周期失效沿 EVENT_GATE_* 拒绝。原生异常或发包失败时 after 仍报告实际 changed/writeInvoked/current，未发送 revision 会继续重试；synchronized 表示可靠有序同步包已提交发送。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await Game.entity.query(connection.worldId, { type: "minecraft:item", limit: 1 });\nif (drop) {\n  const result = await Game.entity.setItemStack(connection.worldId, drop.id, drop.dimensionId, {\n    id: "minecraft:apple", count: 2\n  });\n  console.log(result.changed, result.synchronized, result.current.item?.count);\n}\nevents.before("entity.item.stack.set.before", event => {\n  if (event.data.item.count && event.data.item.count > 32) event.cancel("保留小堆叠");\n});\nevents.after("entity.item.stack.set.after", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.writeInvoked, event.data.current?.item, event.data.reason);\n});',
  },
  {
    id: "Game.entity.setItemAgeTicks",
    category: "game",
    side: "server",
    signature: "Game.entity.setItemAgeTicks(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>",
    description: "设置掉落物有符号原生年龄，ticks 为 -2147483648..2147483647 整数。entity.item.age.set.before 提供完整 previous 并可取消，游戏线程按该实体真实年龄递增累计复核旧态，中途修改后恢复相同值、重新载入 NBT 或完整物品、实体和区块变化仍会拒绝。Age 写入 Int NBT 并兼容旧 Short，达到寿命后由下一原生 tick 移除。after 和成功回执报告实际 changed 与 current。",
    returns: "Promise<EntityItemLifetimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · world.write",
    errors: "年龄非法返回 ITEM_AGE_OUT_OF_RANGE。目标、维度、权限及区块错误沿对应实体错误拒绝，旧态变化返回 ENTITY_STATE_CHANGED。before 取消、20 游戏 tick 超时或生命周期失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await Game.entity.query(connection.worldId, { type: "minecraft:item", limit: 1 });\nif (drop) {\n  const result = await Game.entity.setItemAgeTicks(connection.worldId, drop.id, drop.dimensionId, 0);\n  console.log(result.changed, result.current.ageTicks);\n}',
  },
  {
    id: "Game.entity.setItemLifetimeTicks",
    category: "game",
    side: "server",
    signature: "Game.entity.setItemLifetimeTicks(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>",
    description: "设置掉落物原生寿命阈值，ticks 为 0..2147483647 整数。entity.item.lifetime.set.before/after 允许实际年龄继续递增，并复核计时变更代数、完整物品及原实体和可写区块实例。小于等于当前年龄的阈值由下一原生 tick 移除，显式负年龄仍须先推进到阈值。Lifetime 写入 Int NBT 并在重载时恢复，未配置的旧存档使用原版 6000。成功结果报告实际 changed、previous 和 current。",
    returns: "Promise<EntityItemLifetimeMutationResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only · world.write",
    errors: "寿命非法返回 ITEM_LIFETIME_OUT_OF_RANGE。目标必须为活动 ItemEntity，客户端返回 SERVER_ONLY_API。完整物品快照不可用返回 ITEM_SNAPSHOT_UNAVAILABLE，相关旧态变化返回 ENTITY_STATE_CHANGED。before 可取消，20 游戏 tick 超时拒绝。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example: 'if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await Game.entity.query(connection.worldId, { type: "minecraft:item", limit: 1 });\nif (drop) {\n  const result = await Game.entity.setItemLifetimeTicks(connection.worldId, drop.id, drop.dimensionId, 120000);\n  console.log(result.changed, result.current.remainingLifetimeTicks);\n}',
  },
  {
    id: "Game.entity.setItemPickupDelay",
    category: "game",
    side: "server",
    signature:
      "Game.entity.setItemPickupDelay(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityPickupDelayMutationResult>",
    description:
      "设置 ItemEntity 服务端拾取延迟。ticks 是 0..2147483647 的非负整数，延迟随该实体实际 normalTick 递减，before gate 等待时允许未 tick、正常递减和自然归零。提交前复核计时变更代数、完整物品 NBT、原实体和可写区块实例，中途改值后恢复相同数值或重新载入 NBT 仍会拒绝旧请求。请求值从实际提交时开始，结果包含 pickupDelayTicks 与 current.tick。current 的 dimensionId 保留原生整数，外层 dimensionId 使用 API 资源 ID。该值仅存在于服务端运行时，掉落物拾取由服务端判定。",
    returns: "Promise<EntityPickupDelayMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 world.write。参数格式错误返回 INVALID_OPERATION_ARGUMENTS，ticks 非非负整数或超出 0..2147483647 返回 INVALID_PICKUP_DELAY。目标不存在、类型或维度不符、region 不可用按对应 ENTITY_*、ITEM_ENTITY_REQUIRED 或 DIMENSION_NOT_FOUND 错误拒绝。区块未加载、只读或未完成后处理返回 CHUNK_NOT_LOADED，完整物品快照不可用返回 ITEM_SNAPSHOT_UNAVAILABLE。旧值、计时变更代数或原实例变化返回 ENTITY_STATE_CHANGED。取消、超时和生命周期失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。 历史 Item 未解析时返回 ITEM_DATA_UNRESOLVED，保留原值直到兼容定义恢复。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [drop] = await Game.entity.query(connection.worldId, { type: "minecraft:item", limit: 1 });\nif (drop) {\n  const result = await Game.entity.setItemPickupDelay(connection.worldId, drop.id, drop.dimensionId, 40);\n  console.log(result.pickupDelayTicks, result.current.item, result.current.tick);\n}',
  },
  {
    id: "Game.entity.setRotation",
    category: "game",
    side: "server",
    signature: "Game.entity.setRotation(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, rotation: Vec3, options?: RequestOptions): Promise<EntityRotationMutationResult>",
    description: "在权威游戏线程调用 Entity.setRot，并对 Mob/Player 同步头部偏航角。x 为 -90..90 俯仰角，y 为有限偏航角并规范到 [-180,180)，z 必须为 0。等待期间复核世界代次、实体实例、区块、原存储朝向与头部角度，同区块内移动和火焰倒计时允许继续。实体通过原生移动包同步，玩家向观察者发送 Normal、向自身发送 Reset。原生 AI 和后续玩家输入可以继续改变朝向。",
    returns: "Promise<EntityRotationMutationResult>",
    thread: "Node -> 权威游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。INVALID_ENTITY_ROTATION_ARGUMENTS/INVALID_ENTITY_ROTATION/ENTITY_ROTATION_OUT_OF_RANGE 表示输入错误，ENTITY_ROTATION_STATE_CHANGED 表示相关旧态改变。客户端返回 SERVER_ONLY_API，目标不可用返回 ENTITY_NOT_AVAILABLE，区块不可用返回 CHUNK_NOT_LOADED。取消/超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT，原生提交或同步异常返回 ENTITY_ROTATION_NATIVE_EXCEPTION。after.current 返回实际状态，changed/writeInvoked 描述本次副作用。",
    example: 'const connection = await Runtime.connection();\nif (connection.worldId && await Runtime.isServer()) {\n  const [target] = await Game.entity.query(connection.worldId, { limit: 1 });\n  if (target) {\n    const result = await Game.entity.setRotation(connection.worldId, target.id, target.dimensionId, { x: 0, y: 270, z: 0 });\n    console.log(result.current.rotation.y, result.changed);\n  }\n}',
  },
  {
    id: "entity.rotation.set.before/after",
    category: "events",
    side: "server",
    signature: 'events.before("entity.rotation.set.before", listener); events.after("entity.rotation.set.after", listener)',
    description: "所有活动 JS 模组参与旋转前的异步审核，任一取消即拒绝，20 游戏 tick 未决也拒绝。before 的 previous 保存存储朝向、有效朝向和头部偏航角，rotation 为规范后的请求。after 包含 accepted、changed、writeInvoked、current 与可选 reason。提前拒绝时 previous 可省略，关闭世界时 current 为 null。",
    returns: "EventSubscription",
    thread: "权威游戏队列 -> Node -> 权威游戏队列 -> Node",
    async: "异步 · 可取消 before",
    errors: "订阅信号只解除订阅，事件取消使用 event.cancel(reason)。监听器只接收值副本，游戏线程继续运行。",
    example: 'events.before("entity.rotation.set.before", event => {\n  if (event.data.rotation.x > 60) event.cancel("禁止过度低头");\n});\nevents.after("entity.rotation.set.after", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.current?.rotation);\n});',
  },
  {
    id: "Game.entity.setVelocity",
    category: "game",
    side: "both",
    signature:
      "Game.entity.setVelocity(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, velocity: Vec3, options?: RequestOptions): Promise<EntityVelocityMutationResult>",
    description:
      "在游戏线程设置实体每 tick 世界位移向量，支持由当前 Level 持有的玩家。velocity 的 x/y/z 必须是有限数且每个分量绝对值不超过 10。entity.velocity.set.before/after 携带请求和旧速度快照，恢复时复核 generation、世界、原实体及区块实例、维度、旧速度和玩家过维度状态。服务端通过 SetEntityMotionPacket 向当前相关客户端同步，客户端结果描述本地副本。",
    returns: "Promise<EntityVelocityMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors:
      "需要 world.write。velocity 类型或数值不合法返回 VELOCITY_OUT_OF_RANGE，实体/维度错误返回 INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE。gate 等待时旧速度变化返回 ENTITY_STATE_CHANGED，取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT，生命周期失效返回 EVENT_GATE_STALE。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  const result = await Game.entity.setVelocity(connection.worldId, entity.id, entity.dimensionId, { x: 0, y: 0.2, z: 0 });\n  console.log(result.current.velocity, result.authoritative);\n}',
  },
  {
    id: "Game.entity.remove",
    category: "game",
    signature:
      "Game.entity.remove(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRemovalResult>",
    description:
      "在游戏线程删除指定维度的实体。请求显式提供当前 dimensionId，before 携带原生实例标识、维度、类型与位置副本，提交时复核同一实例，避免误删同 ID 的替换对象。成功触发原版删除与服务端同步，再派发 entity.remove.after。world.enqueue 的 removeEntity 使用同一路径。玩家实体不能通过此接口删除。",
    returns: "Promise<EntityRemovalResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。参数格式错误返回 INVALID_OPERATION_ARGUMENTS，实体 ID 无法解析返回 INVALID_ENTITY_ID，实体不存在返回 ENTITY_NOT_FOUND，目标维度无效返回 DIMENSION_NOT_FOUND，维度不匹配返回 ENTITY_DIMENSION_MISMATCH，玩家不能删除返回 PLAYER_REMOVE_FORBIDDEN，不在世界/region 中返回 ENTITY_NOT_AVAILABLE。entity.remove.before 可取消，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT；生命周期过期返回 EVENT_GATE_STALE，实例替换返回 ENTITY_STATE_CHANGED，其他目标状态变化返回 EVENT_GATE_STATE_CHANGED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) {\n  events.before("entity.remove.before", event => {\n    if (event.data.entityId === entity.id && entity.type === "minecraft:villager") event.cancel("keep villagers");\n  });\n  const result = await Game.entity.remove(connection.worldId, entity.id, entity.dimensionId);\n  console.log(result.removed, result.dimensionId, result.authoritative);\n}',
  },
  {
    id: "Game.entity.teleport",
    category: "game",
    signature:
      "Game.entity.teleport(worldId: WorldId, entityId: EntityId, position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>",
    description: "通过 entity.teleport.before/after 在同一维度移动非玩家实体。等待期间不阻塞游戏线程，提交时复核原生实例、当前位置和维度。world.enqueue 的 teleportEntity 共用此路径，并在 before 前核验显式来源维度。玩家使用 Game.player.teleport。",
    returns: "Promise<EntityTeleportResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。实体 ID 格式错误返回 INVALID_ENTITY_ID，实体不存在返回 ENTITY_NOT_FOUND，玩家目标返回 PLAYER_TARGET_REQUIRES_PLAYER_API，坐标越界返回 POSITION_OUT_OF_RANGE。before 可取消，20 游戏 tick 超时拒绝。同 ID 实例替换返回 ENTITY_STATE_CHANGED，等待期间移动或维度改变返回 EVENT_GATE_STATE_CHANGED 或 ENTITY_DIMENSION_MISMATCH。客户端本地移动不代表远程服务端已提交。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst [entity] = await Game.entity.query(connection.worldId, { limit: 1 });\nif (entity) await Game.entity.teleport(connection.worldId, entity.id, { x: 12, y: 65, z: 12 });',
  },
  {
    id: "Game.player.get",
    category: "game",
    signature:
      "Game.player.get(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<EntitySnapshot | null>",
    description: "读取玩家的完整实体值快照。显式 playerId 支持玩家名或十进制唯一 ID，省略、null 或空字符串选择当前执行侧的本机玩家。本地集成服在权威 Level 按前端玩家唯一 ID 解析 ServerPlayer，客户端只允许读取本机玩家。",
    returns: "Promise<EntitySnapshot | null>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。目标缺失、已移除或 region 当前不可用时返回 null，专用服务器没有本机玩家时省略 ID 也返回 null。客户端指定其他玩家返回 PLAYER_TARGET_NOT_LOCAL。参数或世界无效按 INVALID_OPERATION_ARGUMENTS、WORLD_NOT_CONNECTED、WORLD_NOT_FOUND 或 WORLD_CLOSED 拒绝。",
    example:
      "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst player = await Game.player.get(connection.worldId, null);\nif (player) console.log(player.id, player.nameTag, player.dimensionId, player.position);",
  },
  {
    id: "Game.player.sendMessage",
    category: "game",
    signature:
      "Game.player.sendMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<void>",
    description:
      "通过宿主向目标玩家发送普通消息。服务端主机使用回环，已加载远程玩家使用原版 Raw TextPacket，客户端仅允许本地玩家。playerId 接受玩家名或 EntityUniqueID，省略/null/空字符串使用本地玩家。所有已加载模组可观察并取消 player.message.send.before，gate 后重新校验目标唯一 ID、Player 实例代次与连接。相同名称、ID 和连接被新实例复用时返回 PLAYER_TARGET_CHANGED。",
    returns: "Promise<void>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。文本须非空且不含 NUL，无效返回 INVALID_MESSAGE_TEXT，UTF-8 超过 32768 字节返回 MESSAGE_TOO_LARGE。目标不可用返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED，本地 GUI 不可用返回 UI_UNAVAILABLE。取消/超时返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (playerId) await Game.player.sendMessage(connection.worldId, "任务完成", playerId);',
  },
  {
    id: "Game.player.teleport",
    category: "game",
    signature:
      "Game.player.teleport(worldId: WorldId, playerId: PlayerId, position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>",
    description:
      "在游戏 tick 边界移动玩家。请求只传递玩家标识和坐标，宿主在执行前重新校验世界和玩家代数。",
    returns: "Promise<EntityTeleportResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。玩家离线返回 PLAYER_NOT_FOUND，坐标越界返回 POSITION_OUT_OF_RANGE，命令无法排队返回 GAME_COMMAND_REJECTED。客户端副本变更不代表服务端已提交。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (playerId) await Game.player.teleport(connection.worldId, playerId, { x: 0, y: 70, z: 0 });',
  },
  {
    id: "Game.command.execute",
    category: "commands",
    signature:
      "Game.command.execute(worldId: WorldId, command: string, options?: RequestOptions): Promise<CommandResult>",
    description:
      "在游戏线程执行指令文本。指令本身和结果通过 JSON 数据边界传递，空指令表会明确拒绝。",
    returns: "Promise<CommandResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors:
      "需要 command.execute。客户端调用返回 SERVER_ONLY_API，指令文本无效返回 INVALID_COMMAND_TEXT，命令名没有安装时返回 COMMAND_NOT_REGISTERED。示例中的 greet 需先经 Game.command.register 注册。解析失败时 Promise 返回 CommandResult.success=false 和错误消息。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.command.execute(connection.worldId, "greet Alex");\nconsole.log(result.success);',
  },
  {
    id: "Game.command.register",
    category: "commands",
    signature:
      "Game.command.register(declaration: CommandDeclaration, handler: (context: CommandContext) => CommandResult | Promise<CommandResult>, options?: ListenerOptions): RegistrationHandle",
    description:
      "注册模组指令。Node、ServerCommandParser 与 ModHost 接通注册、分发和结果回送。注销提交时立即撤销 owner 与 callbackId 对应的活动身份，实际安装前后复核该身份，卸载或首入口失败无法留下迟到指令。已安装命令沿原注册实例移除。usage 支持 s 文本、n 整数和可选参数分隔符 |，如 s|nn。",
    returns: "RegistrationHandle",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "异步回调 · server only",
    errors:
      "声明或 handler 无效时同步 TypeError，注册 ID 耗尽时抛出 COMMAND_REGISTRATION_ID_EXHAUSTED。未连接世界返回 WORLD_NOT_CONNECTED，客户端调用返回 SERVER_ONLY_API，未声明能力返回 PERMISSION_NOT_DECLARED。名称或内置命令冲突返回 COMMAND_NAME_TAKEN，usage 无效返回 INVALID_COMMAND_USAGE。ready 成功后可通过 host registrationId 内部完成注销，错误包括 COMMAND_REGISTRATION_NOT_FOUND、COMMAND_REGISTRATION_STALE、COMMAND_CALLBACK_DISPATCH_FAILED、COMMAND_CALLBACK_FAILED、INVALID_COMMAND_RESULT 和 COMMAND_RESULT_TOO_LARGE。signal 触发 unregister，已排队 handler 会以 COMMAND_UNREGISTERED 结束；世界关闭会 abort context.signal 并以 WORLD_CLOSED 结束；模组卸载自动使句柄失效。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst handle = Game.command.register(\n  { name: "hello", description: "显示问候", usage: "s|n" },\n  async context => ({ success: true, message: `Hello ${context.args[0] || context.playerId || "console"}` })\n);\nawait handle.ready;\nconsole.log(handle.id, handle.name, handle.active);\nawait handle.unregister();',
  },
  {
    id: "Game.blockEntity.get",
    category: "game",
    signature:
      "Game.blockEntity.get(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockEntitySnapshot>",
    description:
      "读取指定维度的方块实体数据副本。自定义实体的 type 为其命名空间 ID，data.customState 为 typed NBT compound。配置原生容器时，data.container 提供容量和按索引排列的槽位，空槽为 null。自定义资料分别提供 customStateAvailable 和 containerAvailable，历史定义不兼容时对应字段为 false 并省略 section，原始 NBT 保留，兼容定义恢复后重新载入可恢复。原生 Container 的 itemsAvailable=false 表示历史库存尚未解析，Items 不展开，开箱与自动化暂停。展示框的 itemAvailable=false 表示独立 Item 尚未解析，原始 Item、旋转与掉率 Tag 保留并拒绝替换或旋转。dimensionId 必须显式传入。",
    returns: "Promise<BlockEntitySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度未创建返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。方块实体不存在或世界不可用时以 BLOCK_ENTITY_NOT_FOUND、WORLD_NOT_FOUND 拒绝。客户端读取仅限当前连接世界。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst chest = await Game.blockEntity.get(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(chest.type, chest.data.customStateAvailable, chest.data.containerAvailable);\n// available=false 时先恢复兼容定义，不用默认值覆盖历史资料。',
  },
  {
    id: "Game.blockEntity.set",
    category: "game",
    signature:
      "Game.blockEntity.set(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, data: BlockEntityUpdate, options?: RequestOptions): Promise<BlockEntitySnapshot>",
    description:
      "在游戏线程更新 isMovable 或原生整数 data，并返回快照。服务端可用 customState 完整替换自定义状态，用 containerSlots 批量更新已声明的原生容器槽位。这两类写入经过 blockEntity.set.before/after，获准后复核实体和旧值。item 为 null 时清空槽位。历史状态或库存与当前定义不兼容时，原始 NBT 保留并暂停对应 section 的覆盖，兼容定义恢复后重新载入可恢复原值。",
    returns: "Promise<BlockEntitySnapshot>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。customState 或 containerSlots 的客户端写入返回 SERVER_ONLY_API。自定义状态结构或字段类型不一致返回 BLOCK_ENTITY_INVALID_CUSTOM_STATE。历史状态与当前定义不兼容返回 BLOCK_ENTITY_CUSTOM_STATE_UNRESOLVED；历史库存含缺失物品、越界或重复槽等未解析资料时，写槽和开箱返回 BLOCK_ENTITY_CONTAINER_UNRESOLVED。未声明原生容器返回 BLOCK_ENTITY_CONTAINER_NOT_FOUND，槽位重复、越界或格式无效返回 BLOCK_ENTITY_INVALID_CONTAINER_SLOTS。维度未创建返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.blockEntity.set(connection.worldId, "overworld", { x: 8, y: 64, z: 8 }, {\n  containerSlots: [{ slot: 0, item: { id: "minecraft:apple", count: 4 } }]\n});\nconsole.log(result.data.container?.slots[0]);',
  },
  {
    id: "Game.blockEntity.getModData",
    category: "game",
    side: "both",
    signature:
      "Game.blockEntity.getModData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockEntityModData>",
    description:
      "在游戏线程复制方块实体 ModData 中属于当前模组的 compound，返回 typed NBT envelope。数据以 mod.json 的 id 分隔，未存储数据时返回空 compound。dimensionId 显式指定 overworld 或 nether，position 范围为 x/z ±30000000、y 0..127。",
    returns: "Promise<BlockEntityModData>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.read。维度、区块、坐标或目标无效时返回 DIMENSION_NOT_FOUND、CHUNK_NOT_LOADED、BLOCK_POSITION_OUT_OF_RANGE 或 BLOCK_ENTITY_NOT_FOUND。typed NBT 编码失败返回 BLOCK_ENTITY_MOD_DATA_ENCODE_FAILED，世界代数变化返回 BLOCK_ENTITY_GENERATION_MISMATCH。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst data = await Game.blockEntity.getModData(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(data.type, data.value);',
  },
  {
    id: "Game.blockEntity.setModData",
    category: "game",
    side: "both",
    signature:
      "Game.blockEntity.setModData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, data: BlockEntityModData, options?: RequestOptions): Promise<BlockEntityModDataMutationResult>",
    description:
      "在游戏 tick 完整替换当前模组的方块实体 ModData compound，传空 compound 清除此模组数据。数据写入 base NBT 的 ModData 子 compound，并按 modId 分隔。所有已加载模组都可观察并取消 blockEntity.modData.set.before/after，任一取消即拒绝，before 最多等待 20 个游戏 tick。恢复执行时复核宿主/世界代数、方块实体 running ID、类型和旧数据。服务端成功后同步完整 BlockEntityDataPacket，客户端只修改本地副本。",
    returns: "Promise<BlockEntityModDataMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors:
      "需要 world.write。typed NBT 根不是合法 compound 返回 BLOCK_ENTITY_INVALID_MOD_DATA。方块实体或区块无效返回 BLOCK_ENTITY_NOT_FOUND 或 CHUNK_NOT_LOADED。旧数据改变返回 EVENT_GATE_STATE_CHANGED，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。保存或写入失败返回 BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_MOD_DATA_WRITE_FAILED。",
    example:
      'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.blockEntity.setModData(connection.worldId, "overworld", { x: 8, y: 64, z: 8 }, {\n  type: "compound",\n  value: { energy: { type: "int", value: 1200 } }\n});\nconsole.log(result.current?.value);',
  },
  {
    id: "Game.registry.registerBlock",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.registerBlock(definition: BlockRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端注册自定义方块定义。id 必须使用当前模组命名空间。texture 是 terrain atlas 中的全表面兜底纹理，BlockRegistryDefinition.textures 可用 up、down、north、south、west、east 覆写方块各面；每个 Box 也可通过 textures 设置逐盒面纹理。逐盒纹理只对最终 visualBoxes 生效，未指定的面先回退到方块级 textures，再回退到 texture。shape.boxes 省略 visualBoxes 时作为默认视觉几何；显式 visualBoxes 替换 boxes 的视觉几何，其列表中的每个 Box 单独决定贴图。material 选择一个已注册的原版材质类别，会沿用其可燃、可替换、液体、移动阻挡、透明度、破坏和工具语义，any 不允许；材质本身不会选择渲染层、碰撞或遮挡形状。lightEmission 为 0..1 强度，按引擎规则换算为独立的 0..15 发光级别；lightBlock 为显式 0..15 阻光级别，省略时从遮挡盒派生，显式值覆盖派生结果。friction 必须是大于 0 的有限值。gravity 可选且须是有限非负数、转 float 后仍有限，省略为 1；它只影响破坏 TerrainParticle 每 tick 执行 vy -= gravity * 0.04，不影响世界掉落方块或实体物理。thickness 可选且必须为有限非负值、转 float 后仍有限，省略为 0；它用于实体 collisionThickness 与阴影高度，且大于 0 时原版 water-blocking 判断为 false，不改变 shape box。renderLayer 是 0..8 的原始渲染层槽位索引。brightnessGamma 可选，必须为有限非负数，省略时保留基础 Block 的 1.0；它以 pow(shade, gamma) 调整世界平面着色和 AO，gamma=0 时这些 shade 项全亮。seasonTinted 默认 false；设为 true 必须显式指定 renderLayer 6 或 7，并启用现有季节材质/tint 路径。textureIsotropic 可设 true 为所有面启用，也可传六面布尔对象；仅对世界方块表面做按位置和面的确定性 UV 旋转，不影响 GUI 图标。canBuildOver 默认 false，设为 true 会影响原版方块放置与替换判断。redstoneConsumer 默认 false，true 会在放置与区块重新加载时创建原生红石输入节点，可通过 getCircuitState 读取实际电力。waterBlocking 省略时沿用原版 thickness/material 规则，显式布尔值覆盖最终水/熔岩流动阻挡判定，不改变形状或渲染。pathable 省略时沿用材质 blocksMotion 规则，显式布尔值只覆盖寻路判定；true 可能让寻路规划穿过仍有碰撞的方块。waterSpreadDropsResources 默认 true；设为 false 时水流/水桶替换目标方块前不调用资源掉落，熔岩流动特殊分支不变。comparatorSignal 可声明 0..15 整数模拟输入，显式 0 也表示信号源；省略则不提供信号源。它仅供比较器读取，不直接输出红石电源，也不创建方块实体或容器。redstoneAttachable 默认 true；false 会影响按钮侧面支撑与红石火把侧面放置，顶部支撑独立判断。obstructsChests 省略时沿用 isSolid()；显式布尔值只控制材质通过 isSolidBlocking() 预检查后的上方箱子开箱阻挡，不改一般 solidity、碰撞或渲染。canSlide 默认 false；设为 true 后，HeavyBlock 列扫描/下落逻辑可将此方块视为可滑动目标，但普通自定义 Block 不会因此自行下落。soundProfile 选择已有原版音效预设；也可以用 sound 定义四种自定义音效事件名、音量和音调，但二者不能同时指定。sound 中的事件名必须是声音定义已有的完整事件 ID，宿主不会自动增加 step./dig. 前缀。volume 是原版音量基值，各播放路径还会缩放；需要静音时使用 soundProfile: silent。creativeCategory 选择已有的创造模式分类。mapColor 可自定义地图颜色，省略时沿用材质默认颜色。tintColor 是固定 RGBA 表面乘数，缺省为白色，影响世界方块面、三角顶点颜色、GUI 图标、手持方块和掉落物渲染；它不是 JS 回调，且与 mapColor 相互独立。collisionBoxes、selectionBoxes、visualBoxes、occlusionBoxes 分别控制碰撞、选取、绘制和遮挡。triangles 会在 visualBoxes 之外附加视觉三角面，每项恰有三个顶点，position 和 uv 各分量为有限 0..1 数值；绕序叉乘确定平面法线，位置不能共线。vertex.normal 可选地指定自定义顶点法线，每分量为有限 -1..1 数值且不能是零向量，宿主会归一化；省略时使用平面法线。法线按顶点插值并用于逐点方向光照。doubleSided 默认 false，true 时绘制两面并反转显式或默认法线。每个 vertex 可用 color 指定 RGBA，省略时为白色；颜色通道乘以方块整体颜色及面向光照，alpha 参与顶点混合，GPU 在三角面内插值。triangle.texture 省略时只回退到方块级 texture。三角面不改变碰撞、选取或遮挡，mesh-only 方块应设置 visualBoxes: []。shape.variants 使用必填的 stateMask/stateValue 按 aux 选择变体，stateMask/stateValue 是 0..255 整数且 stateValue 不能设置掩码外的位。变体按 Y、X、Z 顺序旋转，再绕方块中心缩放（scale 各轴为 (0,4]，省略为 1），最后平移（translation 各轴为 -1..1，省略为 0）；变换可使局部几何超出 0..1。匹配项按 stateMask 置位数量最多优先，同等数量按声明顺序选择首项。面级遮挡与完整不透明渲染判定使用当前 aux 变换后的 occlusionBoxes。上下文 solid blocking、顶底支撑与整格遮挡使用当前 aux 的变换后盒子并集，覆盖判定限定为当前单位方块。全局静态 mSolid/mLightBlock、BlockType 属性与依赖静态 solidity 的 AO 路径仍由基础 shape 派生。未匹配时使用基础 shape。每个盒子是方块局部坐标中的轴对齐盒，坐标须在 0..1 且 min 每轴严格小于 max。客户端与服务端必须运行兼容版本的模组引擎并加载一致定义。 placement 可按输入 aux、点击面、yaw4、轴向和点击高度确定性组合放置数据。base=input 保留自定义方块物品 aux 的低 8 位，最终 aux 由碰撞预检、门禁后的重新预检与实际写入共用，多个碰撞盒间的空隙保持可用。 loot 可声明内联掉落或加权掉落表及 Silk Touch 掉落。ticks 启用原版随机刻或放置后计划刻，并通过 block.tick 异步通知。",
    returns: "Promise<RegistryResult>",
    thread: "内容注册线程 -> Node",
    async: "异步 · server 注册，client/server 需兼容引擎 · 部分接入",
    errors:
      "客户端调用注册 API 返回 SERVER_ONLY_API。声明不符合模组命名空间或基础定义格式无效返回 REGISTRY_MOD_NAMESPACE 或 REGISTRY_INVALID_DEFINITION，方块级 textures 或最终 visualBoxes 中 Box.textures 映射无效时返回 BLOCK_TEXTURES_INVALID，shape/Box/triangle 结构、顶点数量或 position/uv/color/normal 结构或数值无效时返回 BLOCK_SHAPE_INVALID；triangle.texture 无效时返回 BLOCK_TEXTURES_INVALID，材质、声音预设/自定义声音冲突、创造分类、光照/摩擦/重力/渲染层属性、thickness、seasonTinted 与 renderLayer 组合、textureIsotropic、canBuildOver、waterBlocking、pathable、waterSpreadDropsResources、flammability、comparatorSignal、directSignal、experienceDrop、silkTouchable、supportsEternalFire、pistonMovable、redstoneAttachable、obstructsChests、canSlide 或 mapColor/tintColor 结构、字段或通道无效时返回 BLOCK_PROPERTIES_INVALID；brightnessGamma 非有限、负数或转 float 后溢出时也返回 BLOCK_PROPERTIES_INVALID。碰撞、选取或遮挡列表里的 Box.textures 会被忽略。mapColor 通道必须是有限 0..1 数值。sound 的四个非空事件 ID 必须已经在模组声音定义中声明，volume 为有限数值且大于等于 0，pitch 为有限数值且大于 0。冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。纹理由 terrain atlas 解析，注册必须早于内容表冻结。 placement 规则未知字段、mask 越界、值写出 mask 或组合超出 0..255 时返回 BLOCK_PLACEMENT_INVALID。 loot 结构无效返回 BLOCK_LOOT_INVALID，所有物品物化后无法解析掉落资源 ID 返回 BLOCK_LOOT_ITEM_NOT_FOUND。ticks 格式或范围无效返回 BLOCK_TICKS_INVALID。",
    example:
      '// 在模组注册阶段运行，清单需声明 registry.block。\nconst chair = await Game.registry.registerBlock({\n  id: "example:chair",\n  name: "木椅",\n  texture: "example_chair_side",\n  textures: { up: "example_chair_seat", down: "example_chair_bottom", north: "example_chair_back", south: "example_chair_front" },\n  hardness: 1,\n  explosionResistance: 3,\n  material: "wood",\n  lightEmission: 0,\n  lightBlock: 3,\n  friction: 0.8,\n  renderLayer: 6,\n  brightnessGamma: 0.8,\n  gravity: 1,\n  thickness: 0.05,\n  canBuildOver: false,\n  redstoneAttachable: false,\n  redstoneConsumer: true,\n  obstructsChests: false,\n  waterBlocking: true,\n  pathable: false,\n  waterSpreadDropsResources: true,\n  flammability: { spreadOdds: 5, burnOdds: 20 },\n  comparatorSignal: 0,\n  directSignal: { down: 0, up: 0, north: 0, south: 0, west: 15, east: 15 }, placement: { base: "input", orientation: { kind: "clickedFace", mask: 3, values: { down: 0, up: 1, north: 2, south: 3, west: 0, east: 1 } } },\n  experienceDrop: 12, loot: { drops: [{ item: "example:chair_drop", count: 1, aux: "block", chance: 1, fortune: { extraPerLevel: 1, maxExtra: 3 } }], silkDrop: { item: "example:chair", aux: "block" } },\n  silkTouchable: true,\n  supportsEternalFire: false,\n  pistonMovable: true,\n  canSlide: false,\n  seasonTinted: true,\n  textureIsotropic: { up: true, down: true, north: false, south: false, west: true, east: true },\n  // 这些完整事件 ID 必须已在模组声音定义中声明。\n  sound: {\n    stepSound: "example.chair.step",\n    jumpSound: "example.chair.jump",\n    breakSound: "example.chair.break",\n    placeSound: "example.chair.place",\n    volume: 0.8,\n    pitch: 1.1\n  },\n  creativeCategory: "buildingBlocks",\n  mapColor: { r: 0.38, g: 0.22, b: 0.12 },\n  tintColor: { r: 0.9, g: 0.95, b: 1, a: 1 },\n  shape: {\n    boxes: [\n      { min: { x: 0.1, y: 0, z: 0.1 }, max: { x: 0.2, y: 0.7, z: 0.2 }, textures: { east: "example_chair_leg" } },\n      { min: { x: 0.8, y: 0, z: 0.1 }, max: { x: 0.9, y: 0.7, z: 0.2 } },\n      { min: { x: 0.1, y: 0, z: 0.8 }, max: { x: 0.2, y: 0.7, z: 0.9 } },\n      { min: { x: 0.8, y: 0, z: 0.8 }, max: { x: 0.9, y: 0.7, z: 0.9 } },\n      { min: { x: 0.1, y: 0.65, z: 0.1 }, max: { x: 0.9, y: 0.8, z: 0.9 }, textures: { up: "example_chair_seat_top" } },\n      { min: { x: 0.1, y: 0.8, z: 0.75 }, max: { x: 0.9, y: 1, z: 0.9 } }\n    ],\n    selectionBoxes: [\n      { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } }\n    ],\n    occlusionBoxes: [],\n    triangles: [{ vertices: [{ position: { x: 0.2, y: 0.8, z: 0.76 }, uv: { x: 0, y: 0 }, normal: { x: 0, y: 0, z: 1 } }, { position: { x: 0.8, y: 0.8, z: 0.76 }, uv: { x: 1, y: 0 }, normal: { x: 0.2, y: 0, z: 0.98 } }, { position: { x: 0.5, y: 1, z: 0.76 }, uv: { x: 0.5, y: 1 }, normal: { x: 0, y: 0.2, z: 0.98 }, color: { r: 1, g: 0.5, b: 0.25 } }], texture: "example_chair_back_mesh", doubleSided: true }]\n  }\n});\nconsole.log(chair.id, chair.definition);',
  },
  {
    id: "Game.registry.registerItem",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.registerItem(definition: ItemRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端注册自定义原生数据物品。id 必须使用当前模组命名空间。资源初始化阶段会创建动态 Item 对象。food 会创建原生 FoodItemComponent，seed 会创建原生 SeedItemComponent。registerItem 阶段只校验 seed 的字段结构，crop_result/plant_at 方块引用在物品物化阶段解析；缺失引用会返回 ITEM_COMPONENT_INVALID_DEFINITION 并导致该批物品物化失败。food 未显式指定 useAnimation/useDuration 时默认 eat/32 tick，显式值会覆盖默认值。handEquipped、stackedByData、category、useAnimation 和 useDuration 可设置原生 Item 属性。tool 与 armor 均已接入 Item 原生行为，armor 使用 ItemArmorDefinition 并参与装备槽校验、伤害吸收、附魔值与耐久。`armor.texture` 覆盖 Humanoid helmet/chestplate/boots 层，`leggingsTexture` 覆盖 leggings 层且默认继承通用 texture；路径来自活动 InUserPackage，最长 512 字符且拒绝 NUL、.. 和反斜杠。资源缺失时按 TextureGroup 默认回退。没有层纹理时不绘制护甲层。非 Humanoid renderer 的护甲显示仍受对应 renderer 支持范围限制。projectile 支持 snowball、egg 与 experienceBottle，在玩家使用或发射器激活时生成原生投射物并沿用原版轨迹和命中行为。tool 的可选字段包括 attackDamage（0..2147483647 整数，默认 0）、defaultDestroySpeed（有限正 float，默认 1）、destroySpeeds（小写命名空间方块 ID 到有限正 float 的覆盖表，默认空）、harvestBlocks（不重复的小写命名空间方块 ID 数组，默认空）、attackDurabilityCost/miningDurabilityCost（0..32767 整数，默认均为 2）。activeUntilAux 可设 0..32767 的独占 aux 上界，每次原生攻击、挖掘与特殊采集读取具体物品堆的当前 aux。耗尽时使用 depletedAttackDamage（默认 0）和 depletedDestroySpeed（默认 1），并关闭特殊采集权限，充电后立即恢复。实际挖掘速度乘原版效率附魔系数，溢出饱和到 float 最大值。tool 不自动设置 handEquipped、enchantSlots、enchantValue、maxDamage 或 maxStackSize；空 tool 保留基础 Item 默认行为。fuel 可使用整数燃烧 tick 数或 { burnTicks, aux? }，burnTicks 范围为 1..32767；aux 省略或为 -1 时匹配任意 aux，指定 0..32767 时仅匹配对应 aux。熔炉与燃料槽校验优先使用匹配的自定义燃料，未匹配时回退原版燃料表。客户端与服务端必须运行兼容版本的模组引擎，并加载匹配模组及一致定义。",
    returns: "Promise<RegistryResult>",
    thread: "内容注册线程 -> Node",
    async: "异步 · server 注册，client/server 需兼容引擎 · 部分接入",
    errors:
      "客户端调用注册 API 返回 SERVER_ONLY_API。需要 registry.item，声明不符合模组命名空间或基础定义格式无效返回 REGISTRY_MOD_NAMESPACE 或 REGISTRY_INVALID_DEFINITION，food/seed 结构字段无效返回 ITEM_COMPONENT_INVALID_DEFINITION，fuel 不是整数燃烧时长、burnTicks 不在 1..32767，或 aux 不在 -1..32767 时返回 REGISTRY_INVALID_DEFINITION。seed 的 crop_result/plant_at 只在物品物化阶段解析，缺失方块引用会以 ITEM_COMPONENT_INVALID_DEFINITION 使该批物品物化失败。冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。maxStackSize 范围 1..255，maxDamage 范围 0..32767。aux=-1 或省略表示任意 aux，指定 0..32767 时按 aux 精确匹配。icon 优先匹配 atlas.items tile，未命中后包含斜杠、反斜杠或点号时作为 InUserPackage 纹理路径；活动资源包资源清单解析失败时显示 error 图标。动态纹理缓存随资源包 generation 刷新，首次使用时同步加载。 tool 未知字段、无效类型/范围/ID 或重复 harvestBlocks 返回 ITEM_INVALID_TOOL；armor 字段与范围错误返回 ITEM_INVALID_ARMOR；projectile 类型或字段错误，或与 food 同时定义时返回 ITEM_INVALID_PROJECTILE；工具引用的方块在物品物化时解析，缺失返回 ITEM_TOOL_BLOCK_NOT_FOUND 并中止开世界。",
    example:
      "const snack = await Game.registry.registerItem({\n  id: \"example:berry\",\n  name: \"浆果\",\n  maxStackSize: 16, handEquipped: false, stackedByData: false, useAnimation: 'eat', useDuration: 32, category: 'miscellaneous',\n  fuel: { burnTicks: 200, aux: -1 },\n  icon: \"example_berry\",\n  food: { nutrition: 4, saturation_modifier: \"normal\", is_meat: false, effects: [{ name: \"speed\", duration: 5, amplifier: 0, chance: 1 }] }\n});\nconst seeds = await Game.registry.registerItem({\n  id: \"example:wheat_seeds\",\n  name: \"麦种\",\n  icon: \"example_wheat_seeds\",\n  seed: { crop_result: \"wheat\", plant_at: \"farmland\" }\n});\nconst charcoal = await Game.registry.registerItem({ id: \"example:charcoal\", name: \"自定义煤\", fuel: 1600 });\nconsole.log(snack.id, seeds.id, charcoal.id);\n// 注册具有实际原生攻击、挖掘与耐久行为的多用途镐。\nconst pickaxe = await Game.registry.registerItem({\n  id: \"example:multi_pickaxe\", name: \"多用途镐\",\n  maxStackSize: 1, maxDamage: 800, handEquipped: true, category: \"tools\",\n  enchantSlots: [\"pickaxe\"], enchantValue: 14,\n  tool: {\n    attackDamage: 6, defaultDestroySpeed: 1,\n    destroySpeeds: { \"minecraft:stone\": 8 },\n    harvestBlocks: [\"minecraft:stone\"],\n    attackDurabilityCost: 2, miningDurabilityCost: 1,\n    activeUntilAux: 800, depletedAttackDamage: 0, depletedDestroySpeed: 1\n  }\n});\nconst helmet = await Game.registry.registerItem({\n  id: \"example:bronze_helmet\", name: \"青铜头盔\", maxStackSize: 1,\n  maxDamage: 220, enchantSlots: [\"helmet\"],\n  armor: { slot: \"helmet\", defense: 2, enchantValue: 12, texture: \"textures/models/armor/bronze_layer_1.png\" }\n});\nconst leggings = await Game.registry.registerItem({\n  id: \"example:bronze_leggings\", name: \"青铜护腿\", maxStackSize: 1,\n  maxDamage: 240, enchantSlots: [\"leggings\"],\n  armor: { slot: \"leggings\", defense: 4, leggingsTexture: \"textures/models/armor/bronze_layer_2.png\" }\n});\nconsole.log(helmet.id, helmet.definition, leggings.id, leggings.definition);",
  },
  {
    id: "Game.registry.registerEntity",
    category: "registry",
    status: "implemented",
    signature:
      "Game.registry.registerEntity(definition: EntityRegistryDefinition): Promise<RegistryResult>",
    description: "在内容注册阶段登记使用原生 Mob 作为基础的自定义类型。base 复用原生 EntityType 名称映射，支持当前 MobFactory 的全部 36 种非玩家类型，包括村民、末影人、五种马、Husk/Stray/WitherSkeleton 及相机。复合名可用紧凑原生名称或下划线别名。Game.entity.spawn 通过命名空间 ID 创建实体，原生基础类型提供 AI、碰撞、模型和自身交互。initialAttributes 按精确属性名设置新实例的 base 与可选 current，保留原 min/max，全部预检后才入场。原生和预先登记的自定义属性均可用，NBT 恢复使用已保存值。命名空间 ID 与具体基础变体同时保留于 NBT 和实体生成数据。appearance 可覆盖主模型纹理、视觉缩放和行走相位；自定义 geometry 在已有基础模型适配之外使用原生模型，shearedGeometry 仅羊可用。",
    returns: "Promise<RegistryResult>",
    thread: "内容注册线程 -> Node",
    async: "异步 · server only · registry.entity",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.entity。类型或字段非法、maxHealth 与 generic.health 初值同时配置返回 ENTITY_INVALID_DEFINITION。初值属性未登记返回 ENTITY_INITIAL_ATTRIBUTE_NOT_FOUND。生成时目标未附加原生属性、数值超范围或计算溢出分别返回 ENTITY_INITIAL_ATTRIBUTE_NOT_ATTACHED、ENTITY_INITIAL_ATTRIBUTE_OUT_OF_RANGE、ENTITY_INITIAL_ATTRIBUTE_CALCULATION_OVERFLOW。注册冻结或 ID 冲突返回 REGISTRY_FROZEN 或 REGISTRY_ID_CONFLICT。缺少对应定义时新的生成请求返回 ENTITY_NOT_FOUND。",
    example:
      "// 入口订阅 engine.init，清单声明 registry.entity 和 registry.attribute。\nevents.on(\"engine.init\", async () => {\n  await Game.registry.registerCustom(\"attribute\", {\n    id: \"example:energy\", data: { min: 0, default: 20, max: 100 }\n  });\n  await Game.registry.registerEntity({\n    id: \"example:porter\", name: \"搬运者\",\n    data: {\n      base: \"minecraft:enderman\", maxHealth: 40, persistent: true,\n      initialAttributes: {\n        \"generic.movementSpeed\": { base: 0.35 },\n        \"generic.attackDamage\": { base: 9 },\n        \"example:energy\": { base: 60, current: 40 }\n      }\n    }\n  });\n});\n// 世界连接并完成物化后，在已加载区块生成。\n// await Game.entity.spawn({ worldId, entityId: \"example:porter\", dimensionId: \"overworld\", position: { x: 8, y: 65, z: 8 } });",
  },
  {
    id: "Game.registry.registerFluid",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.registerFluid(definition: FluidRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端注册命名空间流体。data.materialProfile 必须为 water 或 lava，textures 必须包含 flowing/still，flow 可配置 tickDelay 1..32767、dropOff 1..8、infiniteSources 和 solidifiesWater。资源加载阶段会在 BlockGraphics/Item 初始化前创建独立 fluid identity 的 <id>.flowing 与 <id> 方块 pair 及对应 BlockItem，并启用原版 Water/Lava profile 的流动逻辑。同一流体的 flowing/still 共享身份，流向、液面高度和邻接面按该身份计算，不会混入相同 profile 的其他流体。可选 data.bucket 声明额外命名空间桶物品，支持自定义图标和名称；玩家与发射器可拾取 aux=0 源流体并用桶放置。桶 ID 默认 `<fluidId>.bucket`，必须属于当前模组命名空间且不与其他物品、方块或流体冲突；桶物品最大堆叠数为 1，aux 为 0。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server 注册 · 部分接入",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.fluid；流体 ID 或 bucket.id 不属于当前模组命名空间时返回 REGISTRY_MOD_NAMESPACE，缺少 materialProfile/textures 或字段类型不合法返回 REGISTRY_INVALID_DEFINITION/FLUID_INVALID_DEFINITION，bucket 结构或字段无效返回 FLUID_INVALID_BUCKET，flow 范围错误返回 FLUID_INVALID_FLOW，桶 ID 与已有物品/方块/流体冲突返回 REGISTRY_ID_CONFLICT，流体 pair、BlockItem 或桶物品创建失败返回 FLUID_ITEM_MATERIALIZATION_FAILED，冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。",
    example:
      "const descriptor = await Game.registry.registerFluid({\n  id: \"example:brine\",\n  name: \"盐水\",\n  data: {\n    materialProfile: \"water\",\n    textures: { flowing: \"example_brine_flowing\", still: \"example_brine_still\" },\n    flow: { tickDelay: 5, dropOff: 1, infiniteSources: false, solidifiesWater: false },\n    bucket: { id: \"example:brine_bucket\", name: \"盐水桶\" }\n  }\n});\nconsole.log(descriptor.kind, descriptor.id, descriptor.definition);\n// 资源加载后会创建流体方块对及 example:brine_bucket，桶 aux 使用 0。",
  },
  {
    id: "Game.registry.registerEnchantment",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.registerEnchantment(definition: EnchantmentRegistryDefinition): Promise<RegistryResult>",
    description:
      "登记命名空间附魔定义。data 必须声明 activation、primarySlots 和 secondarySlots，可选 frequency、等级上下限、随机附魔成本、compatibilityGroup、双向 conflicts、damageBonusPerLevel 与 damageProtectionPerLevel。注册定义已接入原版装备槽、附魔兼容性、随机附魔成本、附魔书、NBT 与物品效果路径；动态附魔不提供 JavaScript 回调钩子。EnchantList 的 namespaced type 7 线格式要求客户端支持 NamespacedEnchantList capability，服务端加载动态定义时会拒绝不支持该 capability 的旧协议客户端。能力握手不比对实际定义，联机两端仍须人工安装兼容定义。联机双方须安装相同模组版本及兼容定义；NamespacedEnchantList capability 只确认协议格式支持，不比较实际定义或注册表指纹。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server 注册 · 部分接入",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.enchantment；ID 不属于当前模组命名空间返回 REGISTRY_MOD_NAMESPACE，缺少 data、activation、primarySlots/secondarySlots 数组或两者均为空、字段/数值不合法返回 REGISTRY_INVALID_DEFINITION。物化阶段 conflicts 指向未注册附魔返回 ENCHANT_CONFLICT_NOT_FOUND，自身 ID 出现在 conflicts 返回 ENCHANT_INVALID_DEFINITION；该阶段失败会中止资源初始化。冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。",
    example:
      "// 注册阶段执行；mod.json 的 id 须为 example，并声明 registry.enchantment。\nconst enchantment = await Game.registry.registerEnchantment({\n  id: \"example:momentum\",\n  name: \"动能\",\n  data: {\n    activation: \"held\",\n    frequency: \"uncommon\",\n    primarySlots: [\"sword\"],\n    secondarySlots: [\"axe\"],\n    minLevel: 1,\n    maxLevel: 3,\n    minCost: { base: 1, perLevel: 10 },\n    maxCost: { base: 6, perLevel: 10 },\n    compatibilityGroup: 7,\n    conflicts: [\"minecraft:smite\"],\n    damageBonusPerLevel: 1.5,\n    damageProtectionPerLevel: 1\n  }\n});\n// smite 是已注册原版附魔，示例不依赖额外动态定义。\nconsole.log(enchantment.kind, enchantment.id, enchantment.definition);",
  },
  {
    "id": "Game.registry.registerEffect",
    "category": "registry",
    "side": "server",
    "status": "partial",
    "signature": "Game.registry.registerEffect(definition: EffectRegistryDefinition): Promise<RegistryResult>",
    "description": "登记命名空间 MobEffect，支持颜色、图标、持续时间系数、属性修改器，以及独立 instant/temporal 属性 buff。buff 可引用实际原生属性名或已登记的自定义属性。valueAmplifier 配置数量随等级变化，durationAmplifier 配置周期。instantaneous=true 直接结算属性，要求非空 instant buffs 且无 modifiers。注册可在 engine.init 的异步监听器中完成，宿主等待初始化结束后再物化自定义效果和食物。",
    "returns": "Promise<RegistryResult>，含效果资源 ID 与注册定义值副本。",
    "thread": "Node -> 线程安全注册表 -> Node；实际效果与属性结算在游戏线程",
    "async": "异步 · server 注册 · 内容物化前调用",
    "errors": "需要 registry.effect。未知字段、非法数值或不支持的类型返回 EFFECT_INVALID_DEFINITION，buff 本地 ID 非法或重复返回 EFFECT_BUFF_ID_INVALID。登记时要求原生属性已存在或自定义属性定义已登记，物化时要求实际原生 Attribute 已存在，两阶段缺失均返回 EFFECT_ATTRIBUTE_NOT_FOUND。冻结后返回 REGISTRY_FROZEN，重复资源 ID 返回 REGISTRY_ID_CONFLICT 或 EFFECT_ID_CONFLICT。值、等级与 scale 的实际计算溢出会拒绝施加。兼容客户端需预载相同定义。",
    "example": "// 在入口中订阅，mod.json 声明 registry.effect。\nevents.on(\"engine.init\", async () => {\n  const effect = await Game.registry.registerEffect({\n    id: \"example:pulse\", name: \"生命脉冲\",\n    data: { color: 0x6ea9bf, buffs: [{\n      id: \"pulse\", attribute: \"generic.health\",\n      mode: \"temporal\", buffType: \"poison\", baseAmount: 1,\n      durationAmplifier: { kind: \"shifted\", baseTickInterval: 50 }\n    }] }\n  });\n  console.log(effect.id, effect.definition);\n});\n// poison 沿原生枚举，对普通生物执行治疗，亡灵沿原生规则反转。\n// 世界连接并完成内容物化后，再通过 Entity.addEffect 或 Player.addEffect 施加。"
  },
  {
    id: "Game.registry.registerRecipe",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.registerRecipe(definition: RecipeRegistryDefinition): Promise<RegistryResult>",
    description:
      "在 server content registration 阶段登记原生配方，支持 3×3 shaped、shapeless 和 smelting。注册时校验结构，Item 定义物化后解析输入/产物并物化。工作台原料每格一件；熔炉按 item ID+aux 查询，精确 aux 优先于 aux=-1 wildcard，再回退到原版 ID 配方。工作台与熔炉配方由服务端通过 CraftingDataPacket 同步给兼容客户端。协商客户端的经典背包 2×2 与活动工作台 3×3 静态配方由服务端复核实际食材、产物和完整库存后提交。专用 ServerInstance 等待异步模组初始化完成后物化内容并创建世界。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 注册表 -> Recipes/FurnaceRecipes -> CraftingDataPacket",
    async: "异步 · server only · registry.recipe · 部分接入",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.recipe；无效图样/输入、未知字段/userData、shaped/shapeless 图样超出 3×3、每格原料数量不为 1 或产物数量非法返回 RECIPE_INVALID_DEFINITION。所有 Item 定义物化后解析原料和产物，缺少物品返回 RECIPE_ITEM_NOT_FOUND 并导致该批配方物化失败、中止开世界；产物数量超过物品 maxStackSize 返回 RECIPE_INVALID_DEFINITION。注册表仍会返回 REGISTRY_FROZEN 或 REGISTRY_ID_CONFLICT。",
    example:
      "await Game.registry.registerItem({ id: \"example:iron_plate\", name: \"铁板\", maxStackSize: 16 });\nconst recipe = await Game.registry.registerRecipe({ id: \"example:iron_plate_from_ingots\", data: { type: \"shaped\", pattern: [\"II\", \"II\"], key: { I: \"minecraft:iron_ingot\" }, result: { id: \"example:iron_plate\", count: 1 } } });\nconst shapeless = await Game.registry.registerRecipe({ id: \"example:alloy_dust\", data: { type: \"shapeless\", ingredients: [\"minecraft:iron_ingot\", \"minecraft:redstone\"], result: { id: \"example:iron_plate\", count: 1 } } });\nconst smelting = await Game.registry.registerRecipe({ id: \"example:smelt_beef\", data: { type: \"smelting\", input: { id: \"minecraft:beef\", aux: -1 }, result: { id: \"minecraft:steak\", count: 1 } } });\nconsole.log(recipe.id, shapeless.id, smelting.id);",
  },
  {
    id: "Game.registry.registerParticle",
    category: "registry",
    status: "implemented",
    signature:
      "Game.registry.registerParticle(definition: ParticleRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端内容注册阶段登记命名空间粒子定义。spawnParticle 接受同一 ID 并通过原生客户端粒子系统创建广告牌，支持生命周期、大小、重力、颜色和活动资源包纹理。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 内容注册队列 -> Node",
    async: "异步 · server only · registry.particle",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.particle。非法 ID 或命名空间返回 REGISTRY_INVALID_ID 或 REGISTRY_MOD_NAMESPACE，非法粒子属性返回 PARTICLE_INVALID_DEFINITION，冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。",
    example:
      "// 服务端内容注册阶段。\nawait Game.registry.registerParticle({\n  id: \"example:spark\",\n  name: \"火花\",\n  data: { lifetimeTicks: 12, size: 0.25, gravity: -0.15, color: { r: 1, g: 0.6, b: 0.1 } }\n});\n// 世界连接完成后，在已加载区块调用。\n// await Game.world.spawnParticle(worldId, \"overworld\", \"example:spark\", { x: 8.5, y: 65, z: 8.5 });",
  },
  {
    id: "Game.registry.registerSound",
    category: "registry",
    status: "implemented",
    signature:
      "Game.registry.registerSound(definition: SoundRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端内容注册阶段登记声音。客户端使用注册 ID 作为播放名，通过活动资源包清单读取音频并交给原版 FMOD 播放。客户端 UI 使用二维声音，自定义方块声音使用三维衰减。匹配的联网客户端通过原版方块放置和破坏事件播放对应声音。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 内容注册队列 -> Node",
    async: "异步 · server only · registry.sound",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.sound。非法 ID 或命名空间返回 REGISTRY_INVALID_ID 或 REGISTRY_MOD_NAMESPACE，非法资源键或参数返回 SOUND_INVALID_DEFINITION，冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。自定义客户端 UI 声音没有可播放的资源时返回 UI_SOUND_RESOURCE_UNAVAILABLE。",
    example:
      "// 服务端内容注册阶段，资源包 resources.sounds 中须提供相同的资源键。\nawait Game.registry.registerSound({\n  id: \"example:machine_hum\",\n  name: \"机器运转\",\n  data: { files: [\"sounds/example/machine_hum.ogg\"], volume: 0.8, pitch: 1 }\n});\n// 已连接客户端的脚本：await Game.ui.playSound(\"example:machine_hum\");",
  },
  {
    id: "Game.registry.registerLootTable",
    category: "registry",
    status: "implemented",
    signature:
      "Game.registry.registerLootTable(definition: LootTableRegistryDefinition): Promise<RegistryResult>",
    description:
      "在服务端内容注册阶段登记可复用的加权掉落表。自定义方块通过 loot.table 引用表 ID，走原生方块掉落时，每池按 rolls 抽取，有放回地抽中物品或空结果，并按原生物品堆叠上限生成掉落。丝绸之触沿用单独的 silkDrop 规则。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 内容注册队列 -> Node",
    async: "异步 · server only · registry.lootTable",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.lootTable。非法 ID 或命名空间返回 REGISTRY_INVALID_ID 或 REGISTRY_MOD_NAMESPACE，非法表结构返回 LOOT_TABLE_INVALID，冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。找不到物品或表时物化分别报 LOOT_TABLE_ITEM_NOT_FOUND 或 BLOCK_LOOT_TABLE_NOT_FOUND。",
    example:
      "await Game.registry.registerLootTable({\n  id: \"example:relic_ore_drops\",\n  data: { pools: [{ rolls: 2, entries: [{ item: \"minecraft:iron_ingot\", count: 2, weight: 3 }, { empty: true }] }] }\n});\nawait Game.registry.registerBlock({\n  id: \"example:relic_ore\", name: \"遗物矿石\", texture: \"iron_ore\", hardness: 3, explosionResistance: 5,\n  loot: { table: \"example:relic_ore_drops\" }\n});",
  },
  {
    id: "Game.registry.list",
    category: "registry",
    status: "partial",
    signature: "Game.registry.list(kind?: string): Promise<RegistryListResult>",
    description:
      "在服务端异步读取当前模组可见的已登记定义副本，并返回注册表修订号。传入 kind 时按类型筛选，省略时返回全部类型。只返回注册表元数据，不创建尚无原生适配器的内容行为。",
    returns: "Promise<RegistryListResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server only · registry.read · 部分接入",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.read；kind 非空但不是已支持的注册类型返回 REGISTRY_INVALID_DEFINITION，注册表关闭返回 REGISTRY_CLOSED，定义内容仍按注册阶段的所有者和命名空间过滤。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst result = await Game.registry.list("recipe");\nconsole.log("revision", result.revision);\nfor (const definition of result.entries) console.log(definition.id, definition.definition);',
  },
  {
    id: "Game.registry.materializeCustom",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.materializeCustom(kind: string): Promise<RegistryMaterializeResult>",
    description:
      "在服务端冻结整个注册表并返回自定义注册类型定义快照与修订号。必须在所有注册写入完成后调用。内置 block、item、entity、enchantment、effect 类型不能通过此入口。kind=fluid 时返回注册定义 JSON 快照；流体方块对及可选桶物品由资源加载流程另行物化，本函数不会触发该流程。",
    returns: "Promise<RegistryMaterializeResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server only · registry.read · 部分接入",
    errors:
      "客户端调用返回 SERVER_ONLY_API。需要 registry.read；kind 为空或属于内置 block/item/entity/enchantment/effect 返回 REGISTRY_INVALID_DEFINITION，注册表关闭返回 REGISTRY_CLOSED、Node 完成器不可用返回 NODE_COMPLETION_UNAVAILABLE。成功后整个注册表进入冻结状态，所有类型都不能继续写入。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst result = await Game.registry.materializeCustom("component");\nconsole.log(result.kind, result.frozen, result.revision, result.entries.length);',
  },
  {
    "id": "Game.registry.registerCustom",
    "category": "registry",
    "status": "partial",
    "signature": "Game.registry.registerCustom(kind: string, definition: ExtensibleRegistryDefinition): Promise<RegistryResult>",
    "description": "登记模组内容定义。attribute 使用 registry.attribute，创建原生属性并支持全 Entity 附加、持久化与协商同步。dimension 通过 data.generator 选择 overworld 或 nether 基础生成器，在世界打开时为命名空间 ID 保存稳定整型槽位，临时卸载模组后保留目录与地形，已有槽位的生成器不可更改。block_entity 配置原生方块实体状态与槽位，structure 保存完整方块、BE、容器、ModData 和地图模板，terrain_rule 在新区块执行确定性方块替换。structure_generation 在单个新区块确定性选位，富模板在原生后处理后由游戏线程安装，内部连接重定位、每次生成分配新地图组，进度与映射随区块保存。",
    "returns": "Promise<RegistryResult>",
    "thread": "Node -> 线程安全注册表 -> Node",
    "async": "异步 · server 注册 · 可扩展类型",
    "errors": "attribute 需要 registry.attribute，其余类型需要 registry.custom。kind 仅接受 1 到 64 个小写字母、数字、下划线、连字符或句点，资源 ID 必须属于当前模组命名空间。冻结后返回 REGISTRY_FROZEN，重复 ID 返回 REGISTRY_ID_CONFLICT。地形规则数据无效返回 TERRAIN_RULE_INVALID，超过 64 条返回 TERRAIN_RULE_LIMIT。",
    "example": "const type = \"example:counter_state\";\nawait Promise.all([\n  Game.registry.registerCustom(\"block_entity\", {\n    id: type,\n    data: {\n      defaultState: { type: \"compound\", value: { count: { type: \"int\", value: 0 } } },\n      container: { size: 9 }\n    }\n  }),\n  Game.registry.registerBlock({\n    id: \"example:counter\", name: \"计数器\", texture: \"stone\",\n    hardness: 1, explosionResistance: 3, blockEntity: type\n  })\n]);\nawait Game.registry.registerCustom(\"terrain_rule\", {\n  id: \"example:gravel_in_stone\",\n  data: { dimension: \"overworld\", replace: { id: \"minecraft:stone\" }, result: { id: \"minecraft:gravel\" }, minY: 8, maxY: 36, chancePerMillion: 12000 }\n});\nawait Game.registry.registerCustom(\"structure\", {\n  id: \"example:counter_ruin\",\n  data: { blocks: [{ offset: { x: 0, y: 0, z: 0 }, block: { id: \"example:counter\" } }] }\n});\nawait Game.registry.registerCustom(\"structure_generation\", {\n  id: \"example:counter_ruin_gen\",\n  data: { structure: \"example:counter_ruin\", dimension: \"overworld\", minY: 64, maxY: 70, chancePerMillion: 15000 }\n});"
  },
  {
    id: "Game.registry.get",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.get(kind: string, id: string): Promise<RegistryResult>",
    description:
      "读取已登记的内置或扩展类型定义副本。只返回注册表元数据，不创建尚无原生适配器的内容行为。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server only",
    errors:
      "需要 registry.read。类型名或资源 ID 为空时返回 INVALID_OPERATION_ARGUMENTS，未登记的类型与 ID 返回 REGISTRY_NOT_FOUND。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst definition = await Game.registry.get(\"component\", \"example:heat_sensor\");\nconsole.log(definition.owner, definition.definition);",
  },
  {
    "id": "Game.registry.getEffectDefinition",
    "category": "registry",
    "side": "server",
    "status": "implemented",
    "signature": "Game.registry.getEffectDefinition(resourceId: ItemIdentifier): Promise<EffectDefinitionSnapshot>",
    "description": "在游戏线程读取已物化原版或动态 MobEffect 的值快照，包含资源 ID、当前数值 ID、图标、持续时间系数、瞬时标志、属性修改器及 buffs。每个 buff 提供目标属性、原生类型、instant/temporal 模式、基础数量、operand、可序列化标记和实际生效的数量/周期 amplifier。amplifier 优先取 buff 自有配置，再取效果全局配置。无 amplifier 返回 null，无法映射的原生扩展保留 native 描述。",
    "returns": "Promise<EffectDefinitionSnapshot>，buffs 无内容时为空数组。",
    "thread": "Node -> 游戏线程复制值 -> Node",
    "async": "异步 · server only · registry.read",
    "errors": "需要 registry.read 和已连接世界。客户端调用返回 SERVER_ONLY_API，未连接世界返回 WORLD_NOT_CONNECTED，效果未注册返回 EFFECT_NOT_FOUND。模组卸载后返回 MOD_UNLOADED。",
    "example": "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst effect = await Game.registry.getEffectDefinition(\"minecraft:regeneration\");\nconsole.log(effect.id, effect.numericId, effect.instantaneous, effect.modifiers);\nfor (const buff of effect.buffs) {\n  console.log(buff.attribute, buff.mode, buff.buffType, buff.baseAmount);\n  console.log(buff.valueAmplifier?.kind, buff.durationAmplifier?.kind);\n}\n// 无 buff 的效果返回空数组。amplifier 的 native 类型表示原生扩展实现。"
  },
  {
    id: "Game.registry.getEnchantmentDefinition",
    category: "registry",
    side: "server",
    signature:
      "Game.registry.getEnchantmentDefinition(resourceId: EnchantmentIdentifier): Promise<EnchantmentDefinitionSnapshot>",
    description:
      "按命名空间资源 ID 在游戏线程读取已物化的原版或动态附魔值快照。numericId 仅用于当前会话诊断，不可用于持久化或网络资源引用。name 为原版已本地化名称或动态定义原样名称；dataDefined 区分动态数据定义。primarySlots/secondarySlots 会把 armor 和 digging 展开为原子槽名。frequency 返回原版权重 1、2、5 或 10。compatibilityGroup 仅在原版组内或动态定义组内比较，两类组相互独立；conflicts 只列出该定义显式声明的资源 ID，不代表全部有效不兼容关系。该读取无写入事件，执行前重新验证宿主与世界代数。",
    returns: "Promise<EnchantmentDefinitionSnapshot>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · registry.read",
    errors:
      "需要 registry.read。客户端调用返回 SERVER_ONLY_API，未连接世界返回 WORLD_NOT_CONNECTED，ID 未注册返回 ENCHANT_NOT_FOUND，原始参数必须是非空字符串，否则返回 INVALID_OPERATION_ARGUMENTS。OOP 会先同步校验非空字符串并抛 TypeError；模组卸载或世界代数变化以生命周期错误拒绝。该方法不接收 RequestOptions。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nif (!(await Runtime.connection()).worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst definition = await Game.registry.getEnchantmentDefinition("minecraft:sharpness");\nconsole.log(definition.id, definition.name, definition.primarySlots, definition.activation);\nconsole.log(definition.minLevel, definition.maxLevel, definition.conflicts);\nconst sameDefinition = await mcpe.registry.getEnchantmentDefinition(definition.id);\nconsole.log(sameDefinition.dataDefined, sameDefinition.authoritative);',
  },
  {
    id: "Game.registry.getEnchantmentCosts",
    category: "registry",
    side: "server",
    signature:
      "Game.registry.getEnchantmentCosts(resourceId: EnchantmentIdentifier, level: number): Promise<EnchantmentCostsSnapshot>",
    description:
      "在游戏线程调用附魔的原生 getMinCost/getMaxCost 虚方法，读取指定附魔等级的随机附魔成本区间。这是生成成本区间查询，不会扣除玩家经验，也不修改物品。原版特定附魔公式与动态定义公式均沿用实际运行时实现；level 必须处于定义的 minLevel..maxLevel。执行前复核宿主与世界代数，不派发写入事件。",
    returns: "Promise<EnchantmentCostsSnapshot>",
    thread: "Node -> 服务端游戏线程 -> Node",
    async: "异步 · server only · registry.read",
    errors:
      "需要 registry.read。客户端返回 SERVER_ONLY_API，未连接世界返回 WORLD_NOT_CONNECTED，资源 ID 未注册返回 ENCHANT_NOT_FOUND，level 超出定义范围返回 ENCHANT_LEVEL_OUT_OF_RANGE。原始 resourceId 不是非空字符串或 level 非整数返回 INVALID_OPERATION_ARGUMENTS；OOP 先校验非空字符串和 level 为 1..32767 整数，无效时同步抛 TypeError。生命周期变化以对应错误拒绝。该方法不接收 RequestOptions。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nif (!(await Runtime.connection()).worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst costs = await Game.registry.getEnchantmentCosts("minecraft:sharpness", 3);\nconsole.log(costs.level, costs.minCost, costs.maxCost, costs.tick);\nconst firstLevel = await mcpe.registry.getEnchantmentCosts("minecraft:sharpness", 1);\nconsole.log(firstLevel.minCost, firstLevel.maxCost);',
  },
  {
    id: "Game.registry.find",
    category: "registry",
    status: "partial",
    signature:
      "Game.registry.find(kind: string, id: string): Promise<RegistryResult>",
    description:
      "读取已登记定义的结构化结果。找到时返回 found:true 及定义快照，未找到时返回 found:false。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 线程安全注册表 -> Node",
    async: "异步 · server only · registry.read",
    errors:
      "需要 registry.read。类型名或资源 ID 无效返回 INVALID_OPERATION_ARGUMENTS，注册表不可用返回 REGISTRY_UNAVAILABLE。",
    example:
      "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await Game.registry.find(\"component\", \"example:heat_sensor\");\nif (result.found) console.log(result.definition);",
  },
  {
    "id": "Game.ui.toast",
    "category": "ui",
    "signature": "Game.ui.toast(text: string, options?: UiToastOptions): Promise<void>",
    "description": "通过原版 ToastManager 显示普通通知，约 3 秒并保留进出场动画。需要活动世界与客户端表面，远程客户端默认可用。ui.toast.show.before/after 向所有已加载模组广播，任一模组取消即拒绝，gate 最多等待 20 个游戏 tick。 本地房主的 both 模组可通过客户端表面调用此方法，Runtime.hasClientSurface 用于判断可用性。",
    "returns": "Promise<void>",
    "thread": "游戏 UI 队列 -> Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message。未连接返回 WORLD_NOT_CONNECTED，缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_TOAST_INVALID_TEXT。durationMs 当前返回 UI_TOAST_DURATION_UNSUPPORTED，remoteWorld=false 在远程客户端返回 UI_TOAST_REMOTE_WORLD_DISABLED。UI 不可用返回 UI_UNAVAILABLE。取消、超时或生命周期变化分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。",
    "example": "if (!(await Runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nawait Game.ui.toast(\"加载完成\");"
  },
  {
    "id": "Game.ui.showDialog",
    "category": "ui",
    "signature": "Game.ui.showDialog(definition: UiDialogDefinition, options?: RequestOptions): Promise<UiDialogChoice>",
    "description": "打开原生对话框。传入 title、message、acceptLabel 和可选的 declineLabel。省略 declineLabel 可只显示一个按钮。打开前触发 ui.dialog.show.before，打开结果发给 ui.dialog.show.after，玩家的选择通过 Promise 返回。",
    "returns": "Promise<\"accepted\" | \"declined\" | \"dismissed\">",
    "thread": "Node → 游戏界面线程 → Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message、活动世界和可用的客户端表面。标题或按钮为空、文本含 NUL、正文超过 4096 UTF-8 字节、标题超过 512 字节或按钮文本超过 128 字节时返回 UI_DIALOG_INVALID_DEFINITION。before 可取消，最多等待 20 游戏 tick。断开连接或停止宿主会拒绝等待中的调用。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    "example": "events.before(\"ui.dialog.show.before\", event => {\n  if (event.data.dialog.title === \"重复任务\") event.cancel(\"任务已打开\");\n});\nevents.after(\"ui.dialog.show.after\", event => {\n  console.log(event.data.dialog.title, event.data.accepted);\n});\nconst choice = await Game.ui.showDialog({\n  title: \"开始挑战\", message: \"现在进入挑战吗？\",\n  acceptLabel: \"开始\", declineLabel: \"稍后\"\n});\nif (choice === \"accepted\") console.log(\"玩家选择开始\");"
  },
  {
    "id": "Game.ui.playSound",
    "category": "ui",
    "side": "client",
    "signature": "Game.ui.playSound(soundId: string, options?: UiSoundOptions): Promise<UiSoundResult>",
    "description": "通过原版本地 SoundEngine 播放已注册音效。soundId 为音效资源 ID，options.volume 默认 1、范围 0..1，pitch 默认 1、必须为正有限数值。播放尊重客户端静音、音量和设备设置，提交后返回成功，不进行网络广播。 本地房主的 both 模组可通过客户端表面调用此方法，Runtime.hasClientSurface 用于判断可用性。",
    "returns": "Promise<UiSoundResult>",
    "thread": "Node -> 客户端游戏 tick/SoundEngine -> Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message。缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API，未连接返回 WORLD_NOT_CONNECTED。未注册音效返回 UI_SOUND_NOT_FOUND，声音引擎不可用返回 UI_SOUND_UNAVAILABLE，自定义声音没有可播放资源时返回 UI_SOUND_RESOURCE_UNAVAILABLE；无效参数返回 INVALID_OPERATION_ARGUMENTS，原生重放数值无效返回 INVALID_UI_SOUND_OPTIONS。ui.sound.play.before 可由任一模组取消，20 个游戏 tick 超时默认拒绝。",
    "example": "if (!(await Runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await Game.ui.playSound(\"random.pop\", { volume: 0.6, pitch: 1.2 });\nconsole.log(result.soundId, result.accepted);"
  },
  {
    id: "Game.ui.broadcast",
    category: "ui",
    signature:
      "Game.ui.broadcast(worldId: WorldId, text: string, options?: RequestOptions): Promise<UiTextResult>",
    description:
      "在服务端向当前世界各维度中已上线的玩家发送无署名的原版普通文本消息。执行时重新取在线名单，包括主机回环与已生成且连接正常的远端玩家。ui.broadcast.before/after 向所有已加载模组广播，任一模组取消即拒绝，gate 最多等待 20 个游戏 tick。playerCount 是已提交发送的人数。",
    returns: "Promise<UiTextResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 ui.message。客户端调用返回 SERVER_ONLY_API，未连接返回 WORLD_NOT_CONNECTED。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_BROADCAST_INVALID_TEXT。取消、超时或生命周期变化分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.ui.broadcast(connection.worldId, "服务器将在一分钟后保存");\nconsole.log(result.accepted, result.playerCount);',
  },
  {
    id: "Game.ui.showTip",
    category: "ui",
    side: "server",
    signature:
      "Game.ui.showTip(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    description:
      "服务端用 TextPacket Type 4 向一名玩家显示约 40 个游戏 tick 的 tip，同栏后续 tip 会覆盖之前内容。playerId 可为玩家名或 EntityUniqueID，省略、空值或空字符串时使用宿主本地玩家。所有已加载模组通过 ui.tip.show.before/after 观察和取消，任一取消立即拒绝且只结算一次。",
    returns: "Promise<UiTargetTextResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 ui.message。客户端调用返回 SERVER_ONLY_API，世界不可用返回 WORLD_NOT_CONNECTED/WORLD_NOT_FOUND，未在线或未加载目标返回 PLAYER_NOT_AVAILABLE，gate 后身份/连接变化返回 PLAYER_TARGET_CHANGED。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_TIP_INVALID_TEXT。取消、20 tick 超时和陈旧 gate 返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.ui.showTip(connection.worldId, "目标玩家提示");\nconsole.log(result.playerId, result.playerCount);',
  },
  {
    id: "Game.ui.showPopup",
    category: "ui",
    side: "server",
    signature:
      "Game.ui.showPopup(worldId: WorldId, title: string, subtitle?: string | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    description:
      "服务端通过兼容修复后的 TextPacket Type 3 向一名玩家显示原版 HUD popup。title 由接收端 I18n 解析，subtitle 缺省或 null 时使用空字符串并原样显示。可被物品提示或后续 popup 替换。",
    returns: "Promise<UiTargetTextResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 ui.message。客户端调用返回 SERVER_ONLY_API；目标未在线返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED。title 必须非空，title 与 subtitle 都不能含 NUL，且各自 UTF-8 最多 65535 字节，无效返回 UI_POPUP_INVALID_TEXT。取消、超时、陈旧 gate 分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await Game.ui.showPopup(connection.worldId, "example.popup.title", "这是正文");\nconsole.log(result.playerId);',
  },
  {
    id: "Game.ui.showSystemMessage",
    category: "ui",
    side: "server",
    signature:
      "Game.ui.showSystemMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    description:
      "服务端通过原版 TextPacket Type 5 向一名玩家发送无署名系统聊天文本，客户端原版强制可见约 200 tick。",
    returns: "Promise<UiTargetTextResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors:
      "需要 ui.message。客户端调用返回 SERVER_ONLY_API，目标不可用返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED。文本必须非空、不含 NUL、UTF-8 不超过 65535 字节，无效返回 UI_SYSTEM_MESSAGE_INVALID_TEXT。取消、超时或陈旧 gate 返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。",
    example:
      'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (connection.worldId) {\n  await Game.ui.showSystemMessage(connection.worldId, "系统提示");\n}',
  },
  {
    id: "Game.math.distance",
    category: "math",
    signature: "Game.math.distance(left: Vec3, right: Vec3): number",
    description:
      "将两点的 x/y/z 分量转成 Number 后计算欧氏距离。纯数据操作不跨线程，也不访问游戏状态，不额外拒绝 NaN 或无穷值。",
    returns: "number",
    thread: "Node 线程",
    async: "同步",
    errors:
      "缺少坐标对象或分量时会触发 JavaScript 属性访问错误。分量使用 Number() 转换，不能转换为有效数值时结果可能为 NaN。",
    example:
      "const playerPosition = { x: 8, y: 64, z: 8 };\nconst targetPosition = { x: 12, y: 64, z: 8 };\nconst distance = Game.math.distance(playerPosition, targetPosition);",
  },
  {
    id: "Game.math.vec3",
    category: "math",
    signature: "Game.math.vec3(x: number, y: number, z: number): Vec3",
    description:
      "把三个输入分别用 Number() 转成数值并冻结坐标对象，不会额外检查结果是否有限。",
    returns: "Vec3",
    thread: "Node 线程",
    async: "同步",
    errors:
      "输入遵循 JavaScript Number() 转换规则；结果为 NaN 或无穷值时由后续使用该坐标的 API 再行校验。",
    example: "const spawnPoint = Game.math.vec3(8, 65, 8);",
  },
  {
    id: "Game.math.clamp",
    category: "math",
    signature:
      "Game.math.clamp(value: number, minimum: number, maximum: number): number",
    description:
      "按 Math.min(Math.max(Number(value), Number(minimum)), Number(maximum)) 计算，不访问游戏状态，也不单独校验上下界顺序。",
    returns: "number",
    thread: "Node 线程",
    async: "同步",
    errors:
      "输入遵循 JavaScript Number() 转换规则。minimum 大于 maximum 时仍按上述公式返回结果，不会抛出 RangeError。",
    example:
      "const inputVolume = 1.2;\nconst volume = Game.math.clamp(inputVolume, 0, 1);",
  },
  {
    id: "Game.math.contains",
    category: "math",
    signature: "Game.math.contains(point: Vec3, box: Aabb): boolean",
    description: "判断坐标是否位于轴对齐包围盒内。",
    returns: "boolean",
    thread: "Node 线程",
    async: "同步",
    errors:
      "按 JavaScript 比较运算检查 point 与 box 的坐标字段，不会另外校验有限性或包围盒边界顺序。",
    example:
      "const position = { x: 8, y: 64, z: 8 };\nconst inside = Game.math.contains(position, { min: { x: 0, y: 0, z: 0 }, max: { x: 16, y: 80, z: 16 } });",
  },
  {
    id: "Game.math.vec3Add",
    category: "math",
    signature: "Game.math.vec3Add(left: Vec3, right: Vec3): Vec3",
    description:
      "同步计算两个有限三维向量的逐分量和。结果是冻结的值对象，在 Node isolate 执行，不访问游戏对象。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example:
      "const sum = Game.math.vec3Add({ x: 1, y: 2, z: 3 }, { x: 4, y: 5, z: 6 });\nconsole.log(sum); // { x: 5, y: 7, z: 9 }",
  },
  {
    id: "Game.math.vec3Subtract",
    category: "math",
    signature: "Game.math.vec3Subtract(left: Vec3, right: Vec3): Vec3",
    description:
      "同步计算两个有限三维向量的逐分量差。结果是冻结的值对象，不读取游戏状态。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example:
      "const offset = Game.math.vec3Subtract({ x: 9, y: 7, z: 5 }, { x: 1, y: 2, z: 3 });\nconsole.log(offset); // { x: 8, y: 5, z: 2 }",
  },
  {
    id: "Game.math.vec3Scale",
    category: "math",
    signature: "Game.math.vec3Scale(vector: Vec3, scale: number): Vec3",
    description: "同步将有限三维向量乘以一个有限缩放系数。负数可用于反向向量。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "向量分量或 scale 不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example:
      "const scaled = Game.math.vec3Scale({ x: 1, y: -2, z: 3 }, 0.5);\nconsole.log(scaled); // { x: 0.5, y: -1, z: 1.5 }",
  },
  {
    id: "Game.math.vec3Dot",
    category: "math",
    signature: "Game.math.vec3Dot(left: Vec3, right: Vec3): number",
    description: "同步返回两个有限三维向量的点积。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example:
      "const product = Game.math.vec3Dot({ x: 1, y: 2, z: 3 }, { x: 4, y: 5, z: 6 });\nconsole.log(product); // 32",
  },
  {
    id: "Game.math.vec3Cross",
    category: "math",
    signature: "Game.math.vec3Cross(left: Vec3, right: Vec3): Vec3",
    description: "同步计算两个有限三维向量的叉积，并返回冻结的值对象。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example:
      "const normal = Game.math.vec3Cross({ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 });\nconsole.log(normal); // { x: 0, y: 0, z: 1 }",
  },
  {
    id: "Game.math.vec3Length",
    category: "math",
    signature: "Game.math.vec3Length(vector: Vec3): number",
    description: "同步计算有限三维向量的欧氏长度。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。长度超出有限数值范围时抛 RangeError。",
    example:
      "const length = Game.math.vec3Length({ x: 2, y: 3, z: 6 });\nconsole.log(length); // 7",
  },
  {
    id: "Game.math.vec3Normalize",
    category: "math",
    signature: "Game.math.vec3Normalize(vector: Vec3): Vec3",
    description:
      "同步返回有限三维向量的单位向量。输入是零向量时返回冻结的零向量。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。零向量返回 { x: 0, y: 0, z: 0 }。",
    example:
      "const direction = Game.math.vec3Normalize({ x: 0, y: 3, z: 4 });\nconsole.log(direction); // { x: 0, y: 0.6, z: 0.8 }",
  },
  {
    id: "Game.math.vec3Floor",
    category: "math",
    signature: "Game.math.vec3Floor(vector: Vec3): Vec3",
    description: "同步对有限三维向量的每个分量向下取整，适合将世界坐标转换为方块坐标。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const block = Game.math.vec3Floor({ x: 8.9, y: 64.1, z: -2.2 });\nconsole.log(block); // { x: 8, y: 64, z: -3 }",
  },
  {
    id: "Game.math.vec3Ceil",
    category: "math",
    signature: "Game.math.vec3Ceil(vector: Vec3): Vec3",
    description: "同步对有限三维向量的每个分量向上取整。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const upper = Game.math.vec3Ceil({ x: 8.1, y: 64.1, z: -2.2 });\nconsole.log(upper); // { x: 9, y: 65, z: -2 }",
  },
  {
    id: "Game.math.vec3Round",
    category: "math",
    signature: "Game.math.vec3Round(vector: Vec3): Vec3",
    description: "同步按 JavaScript Math.round 规则对有限三维向量取整。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const rounded = Game.math.vec3Round({ x: 8.4, y: 64.5, z: -2.5 });\nconsole.log(rounded);",
  },
  {
    id: "Game.math.vec3DistanceSquared",
    category: "math",
    signature: "Game.math.vec3DistanceSquared(left: Vec3, right: Vec3): number",
    description: "同步返回两点的平方距离，适合只比较距离大小的范围筛选。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果溢出时抛 RangeError。",
    example: "const squared = Game.math.vec3DistanceSquared({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 0 });\nconsole.log(squared); // 25",
  },
  {
    id: "Game.math.aabbIntersects",
    category: "math",
    signature: "Game.math.aabbIntersects(left: Aabb, right: Aabb): boolean",
    description:
      "同步检测两个有限且边界合法的轴对齐包围盒。采用闭区间，面、棱或顶点接触都算相交。",
    returns: "boolean",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "缺少坐标、坐标不是有限 number，或任一 min 分量大于对应 max 时同步抛 TypeError。",
    example:
      "const touching = Game.math.aabbIntersects(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { min: { x: 1, y: 0, z: 0 }, max: { x: 2, y: 1, z: 1 } }\n);\nconsole.log(touching); // true，两个盒子在 x=1 接触",
  },
  {
    id: "Game.math.aabbIntersection",
    category: "math",
    signature:
      "Game.math.aabbIntersection(left: Aabb, right: Aabb): Aabb | null",
    description:
      "同步返回两个有限且边界合法的轴对齐包围盒交集。边界接触返回 min 与 max 相等的零厚度盒，无交集返回 null。",
    returns: "Aabb | null",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors:
      "缺少坐标、坐标不是有限 number，或任一 min 分量大于对应 max 时同步抛 TypeError。",
    example:
      "const overlap = Game.math.aabbIntersection(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 2, y: 2, z: 2 } },\n  { min: { x: 1, y: 1, z: 1 }, max: { x: 3, y: 3, z: 3 } }\n);\nconsole.log(overlap); // min (1,1,1), max (2,2,2)",
  },
  {
    id: "Game.math.aabbUnion",
    category: "math",
    signature: "Game.math.aabbUnion(left: Aabb, right: Aabb): Aabb",
    description: "同步返回包住两个 Aabb 的最小轴对齐包围盒。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "坐标不是有限 number 或 min 大于 max 时同步抛 TypeError。",
    example: "const bounds = Game.math.aabbUnion(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { min: { x: -2, y: 0, z: 0 }, max: { x: 3, y: 2, z: 1 } }\n);\nconsole.log(bounds.min, bounds.max);",
  },
  {
    id: "Game.math.aabbTranslate",
    category: "math",
    signature: "Game.math.aabbTranslate(box: Aabb, offset: Vec3): Aabb",
    description: "同步平移 Aabb 的两个角点，返回新的冻结值对象。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "box 或 offset 不是有限值对象时同步抛 TypeError，结果溢出时抛 RangeError。",
    example: "const moved = Game.math.aabbTranslate(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 8, y: 64, z: 8 }\n);\nconsole.log(moved);",
  },
  {
    id: "Game.math.aabbExpand",
    category: "math",
    signature: "Game.math.aabbExpand(box: Aabb, amount: Vec3): Aabb",
    description: "同步按三个轴向扩张 Aabb，amount 的每个分量必须非负。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入非法时抛 TypeError，amount 含负值或结果溢出时抛 RangeError。",
    example: "const searchBox = Game.math.aabbExpand(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 2, y: 0.5, z: 2 }\n);\nconsole.log(searchBox);",
  },
  {
    id: "Game.math.aabbContains",
    category: "math",
    signature: "Game.math.aabbContains(box: Aabb, point: Vec3): boolean",
    description: "同步判断点是否位于 Aabb 内，边界点视为包含。",
    returns: "boolean",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入坐标不是有限值或盒边界非法时同步抛 TypeError。",
    example: "const inside = Game.math.aabbContains(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 1, y: 0.5, z: 0.5 }\n);\nconsole.log(inside); // true",
  },
  {
    id: "Game.math.rayAabb",
    category: "math",
    signature: "Game.math.rayAabb(origin: Vec3, direction: Vec3, box: Aabb, maxDistance?: number): RayAabbResult",
    description: "同步使用 slab 算法测试射线和 Aabb。direction 不要求归一化，返回的 distance 是沿 direction 的参数值。",
    returns: "RayAabbResult",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入不是有限值、maxDistance 为负数或不是有限数值/Infinity 时同步抛 TypeError。",
    example: "const hit = Game.math.rayAabb(\n  { x: -2, y: 0.5, z: 0.5 },\n  { x: 1, y: 0, z: 0 },\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } }\n);\nif (hit.hit) console.log(hit.distance, hit.point, hit.normal);",
  },
  {
    id: "Game.system.defer",
    category: "math",
    signature: "Game.system.defer(callback: () => void | Promise<void>): void",
    description:
      "把回调放入当前 Node isolate 的后续微任务队列。回调不会在游戏、UI 或 Native 线程直接运行。",
    returns: "void",
    thread: "Node 线程",
    async: "异步排队",
    errors: "回调排入 Node 微任务队列后没有单独的取消句柄。",
    example:
      'Game.system.defer(async () => {\n  console.log("下一轮 Node 微任务");\n});',
  },
  {
    id: "Game.system.sleep",
    category: "math",
    signature:
      "Game.system.sleep(milliseconds: number, options?: RequestOptions): Promise<void>",
    description: "等待指定毫秒数而不阻塞游戏线程。等待在 Node 事件循环中完成，模组卸载撤销已登记等待。",
    returns: "Promise<void>",
    thread: "Node 线程",
    async: "异步 · side both",
    errors: "signal 中止时以 signal.reason 的文本拒绝，原因缺失时为 ABORTED。模组卸载以 MOD_UNLOADED 拒绝未完成等待。等待时长结束时 resolve，RequestOptions.timeoutMs 当前不生效。",
    example: 'await Game.system.sleep(250);\nconsole.log("继续执行");',
  },
  {
    id: "Game.system.now",
    category: "runtime",
    signature: "Game.system.now(): Promise<number>",
    description: "读取宿主墙上时钟的 Unix 毫秒值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors:
      "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const timestamp = await Game.system.now();",
  },
  {
    id: "Game.system.monotonic",
    category: "runtime",
    signature: "Game.system.monotonic(): Promise<number>",
    description: "读取单调时钟的毫秒值，适合计算经过时长。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors:
      "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const started = await Game.system.monotonic();",
  },
  {
    id: "Game.system.cpuCount",
    category: "runtime",
    signature: "Game.system.cpuCount(): Promise<number>",
    description: "读取宿主报告的逻辑 CPU 数量。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors:
      "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const workers = await Game.system.cpuCount();",
  },
  {
    id: "Game.system.architecture",
    category: "runtime",
    signature: "Game.system.architecture(): Promise<string>",
    description: "读取宿主编译目标架构标识。",
    returns: "Promise<string>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors:
      "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const abi = await Game.system.architecture();",
  },
  {
    id: "Java.type",
    category: "java",
    signature: "Java.type<T>(className: string): Promise<JavaClass<T>>",
    description:
      "需要 java.call。使用 Class.forName(..., false, loader) 按类名解析 Java 类，不触发静态初始化，并返回 loaderId（boot 或 host）及可选 modId 的值描述符。Android 构建已接入 ModJavaBridge。Java bridge 通过当前模组 ClassLoader 查找类；模组 .dex 类也可通过 Java.mod(modId).type() 解析。",
    returns: "Promise<JavaClass<T>>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。空类名返回 JAVA_CLASS_NAME_EMPTY，类无法解析时拒绝并携带 Java ClassLoader 的异常文本。Java executor 队列容量不设上限。",
    example:
      'const BuildVersion = await Java.type("android.os.Build$VERSION");\nconst sdk = await Java.getStatic(BuildVersion, "SDK_INT");',
  },
  {
    id: "Java.mod",
    category: "java",
    signature: "Java.mod(modId: ModId): JavaModLoader",
    description:
      "创建用于解析指定模组类的同步值视图。后续 type() 需要 java.call，并请求宿主用对应的 Dex ClassLoader 查找类；调用方的权限和 Java 对象句柄所有权仍保留在调用方模组。成功的类描述符保留目标 modId，loaderId 仅表示 boot 或 host 类别。目标 loader 尚未注册时会回退到宿主 ClassLoader。",
    returns: "JavaModLoader",
    thread: "Node 线程",
    async: "同步取得视图 · 类解析异步",
    errors:
      "Java.mod() 本身创建视图，不验证模组是否已加载 Dex。类解析时优先使用目标模组 loader，未注册时回退宿主 ClassLoader；类无法解析时返回 ClassLoader 异常文本，非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。",
    example:
      'const Entry = await Java.mod("example.allinone")\n  .type("com.example.allinone.Entry");',
  },
  {
    id: "Java.library",
    category: "java",
    signature: "Java.library(libraryId: LibraryId): JavaLibraryLoader",
    description:
      "使用调用方清单选中的 Dex 库解析其自身定义的公开类。type() 需要 java.call，类描述符携带库 ID 和提供者 ID，可用于构造对象、调用公开静态方法和读取公开静态字段。生成的对象句柄归调用方所有。",
    returns: "JavaLibraryLoader",
    thread: "Node 线程；type() 由 Java executor 执行",
    async: "同步取得视图 · 类解析异步",
    errors:
      "未声明 kind: dex 的库依赖时返回 LIBRARY_NOT_DECLARED，库不可用时返回 DEX_LIBRARY_NOT_LOADED，请求非公开类时返回 JAVA_CLASS_NOT_PUBLIC。",
    example:
      'const Config = await Java.library("example.shared-java").type("com.example.Config");\nconst port = await Java.getStatic(Config, "DEFAULT_PORT");',
  },
  {
    id: "Java.reflect.describe",
    category: "java",
    signature:
      "Java.reflect.describe(target: JavaClass | JavaObject, options?: JavaCallOptions): Promise<JavaReflectionDescription>",
    description:
      "需要 java.reflection。使用 Class.forName(..., false, loader) 解析目标描述符中的 className 与可选 modId，不触发静态初始化，并返回该类继承可见的公开字段和公开方法元数据。结果包括 className、loaderId、modId、fields（name/type/static）及 methods（name/returnType/static/parameters），不读取字段值、不调用方法，也不列出构造器或非公开成员。",
    returns: "Promise<JavaReflectionDescription>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "需要声明 java.reflection，否则返回 PERMISSION_NOT_DECLARED。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY，宿主 Java loader 不可用返回 JAVA_LOADER_UNAVAILABLE，Activity 不可用返回 JAVA_ACTIVITY_UNAVAILABLE，目标格式错误返回 INVALID_JAVA_REFLECTION_REQUEST，类解析失败会携带 Java ClassLoader 异常文本。Runtime.checkCapability('java.reflection') 在 Android trusted loader 可用时报告支持状态。",
    example:
      'const Rect = await Java.type("android.graphics.Rect");\nconst description = await Java.reflect.describe(Rect);\nconsole.log(description.fields.map(field => [field.name, field.type, field.static]));\nconsole.log(description.methods.map(method => [method.name, method.parameters]));',
  },
  {
    id: "Java.get",
    category: "java",
    signature:
      "Java.get<T>(target: JavaObject, memberName: string, options?: JavaCallOptions): Promise<T>",
    description:
      "需要 java.call。读取 Java 对象的公开实例字段。JavaObject 只保存宿主管理的句柄编号，句柄仅能由创建它的模组传回使用；字段值会转换为 JS 基础值或新的 Java 对象句柄。",
    returns: "Promise<T>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "句柄已失效或已清理时返回 JAVA_HANDLE_INVALID，句柄属于其他模组时返回 JAVA_HANDLE_NOT_OWNED。字段不存在或不可访问时由 ModJavaBridge 返回 Java 异常文本。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。",
    example:
      'const Rect = await Java.type("android.graphics.Rect");\nconst rect = await Java.construct(Rect);\nconst left = await Java.get(rect, "left");\nconsole.log(left);',
  },
  {
    id: "Java.getStatic",
    category: "java",
    signature:
      "Java.getStatic<T>(type: JavaClass, field: string, options?: JavaCallOptions): Promise<T>",
    description:
      "需要 java.call。读取 Java 类的公开静态字段。Android 构建已接入，返回值转换为 JS 基础值或宿主管理的 Java 对象句柄。JavaCallOptions.thread 当前不参与调度。",
    returns: "Promise<T>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "目标类或公开字段不可用时，Java bridge 拒绝并携带异常文本。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。Java executor 队列容量不设上限。",
    example:
      'const BuildVersion = await Java.type("android.os.Build$VERSION");\nconst sdk = await Java.getStatic(BuildVersion, "SDK_INT");',
  },
  {
    id: "Java.set",
    category: "java",
    side: "both",
    signature:
      "Java.set(target: JavaObject, memberName: string, value: JavaValue, options?: JavaCallOptions): Promise<void>",
    description:
      "需要 java.call。写入当前模组 Java 对象的公开可变字段。业务值在提交时复制，复用 JavaClass、递归数组、Uint8Array 和对象/回调句柄的完整转换。全部值转换成功后执行一次 Field.set，原生字段类型与所有权继续生效，资源对象沿既有来源能力检查。成功返回 undefined，字段写入在 Java executor 执行。",
    returns: "Promise<void>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "需要 java.call。参数或字段名称无效返回 INVALID_JAVA_FIELD_WRITE_REQUEST。final 字段返回 JAVA_FIELD_FINAL，值不匹配返回 JAVA_FIELD_TYPE_MISMATCH，缺失或不可访问字段携带 Java 异常文本。失效/其他模组句柄分别返回 JAVA_HANDLE_INVALID/JAVA_HANDLE_NOT_OWNED。非法数组在写入前拒绝。JavaCallOptions 的 thread、signal 与 timeoutMs 当前为保留字段。",
    example:
      '// mod.json permissions 声明 java.call。\nconst Point = await Java.type("android.graphics.Point");\nconst point = await Java.construct(Point);\ntry {\n  await Java.set(point, "x", 24);\n  await Java.set(point, "y", 48);\n  console.log(await Java.get<number>(point, "x"), await Java.get<number>(point, "y"));\n} finally {\n  await Java.release(point);\n}',
  },
  {
    id: "Java.setStatic",
    category: "java",
    side: "both",
    signature:
      "Java.setStatic(target: JavaClass, memberName: string, value: JavaValue, options?: JavaCallOptions): Promise<void>",
    description:
      "需要 java.call。写入原 loader 解析的公开可变静态字段，final 字段明确拒绝。值复制、完整类型转换和嵌套 Dex 类授权沿用 Java.set。成功返回 undefined。此方法适合已加载可信 Dex 中提供的公开配置字段。",
    returns: "Promise<void>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "参数无效返回 INVALID_JAVA_FIELD_WRITE_REQUEST，非 static 字段返回 JAVA_FIELD_NOT_STATIC，final 字段返回 JAVA_FIELD_FINAL，值不匹配返回 JAVA_FIELD_TYPE_MISMATCH。所选 Dex 库缺失、未加载或提供者不匹配沿原 JAVA/LIBRARY 错误拒绝。字段缺失或不可访问携带 Java 异常文本。兼容调用选项沿 Java.set。",
    example:
      '// mod.json permissions 声明 java.call。\n// 当前模组已加载的 Dex 包含以下 Java 类。\n// package demo;\n// public final class ModSettings { public static int particleBudget = 64; }\nconst Settings = await Java.type("demo.ModSettings");\nconst previous = await Java.getStatic<number>(Settings, "particleBudget");\ntry {\n  await Java.setStatic(Settings, "particleBudget", 128);\n  console.log(await Java.getStatic<number>(Settings, "particleBudget"));\n} finally {\n  await Java.setStatic(Settings, "particleBudget", previous);\n}',
  },
  {
    id: "Java.call",
    category: "java",
    signature:
      "Java.call<T>(target: JavaObject | JavaClass, method: string, args?: readonly JavaValue[], options?: JavaCallOptions): Promise<T>",
    description:
      "需要 java.call。调用首个参数匹配的公开方法。标准 CompletableFuture.get()/join()/get(long,TimeUnit) 通过完成回调返回结果，释放串行 Java executor 处理其他请求。带超时 get 只结束本次等待，底层 Future 继续存活。子类重写等待或 whenComplete 时保留其原生实现，其他 Dex 业务方法沿普通调用执行。非公开实现类的实例方法沿公开基类或接口调用。业务字符串保留中文、emoji 和 NUL，JavaClass、递归数组与 Uint8Array 使用完整类型转换。文件、网络、进程、反射和 Native 加载继续检查对应能力。JavaCallOptions.thread 当前被忽略，需要主线程时使用 Android.ui.call。返回数组仍是 JavaObject 句柄。",
    returns: "Promise<T>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "缺少能力返回 PERMISSION_NOT_DECLARED: 能力名。非有限数、循环或不可序列化值在 Node 拒绝，错误为 JAVA_ARGUMENT_NONFINITE/JAVA_ARGUMENT_CYCLE/JAVA_ARGUMENT_NOT_SERIALIZABLE。含 NUL 的记录键返回 JAVA_ARGUMENT_INVALID_KEY。非法字节、类或内部字符串编码参数返回 JAVA_BYTE_ARRAY_INVALID/JAVA_CLASS_ARGUMENT_INVALID/JAVA_STRING_ARGUMENT_INVALID。标准 Future 等待经反射或 MethodHandle 转发返回 JAVA_FUTURE_WAIT_REQUIRES_DIRECT_CALL，应直接 Java.call。get 超时或 Future 失败携带 Java 异常文本，模组卸载/宿主停止拒绝未完成等待并丢弃迟到结果。其他模组对象返回 JAVA_HANDLE_NOT_OWNED，未匹配方法返回 JAVA_METHOD_NOT_FOUND，非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。",
    example:
      'type JavaObject = import("@mcpe/api").JavaObject;\n// mod.json permissions 声明 java.call 和 java.reflection。\nconst ReflectArray = await Java.type("java.lang.reflect.Array");\nconst StringType = await Java.type("java.lang.String");\nconst values = await Java.call<JavaObject>(ReflectArray, "newInstance", [StringType, 3]);\ntry {\n  await Java.call(ReflectArray, "set", [values, 0, "中文🙂"]);\n  console.log(await Java.call<string>(ReflectArray, "get", [values, 0]));\n} finally {\n  await Java.release(values);\n}\n// 标准 Future 等待会释放 Java executor，后续 complete 可继续执行。\nconst Future = await Java.type("java.util.concurrent.CompletableFuture");\nconst future = await Java.construct(Future);\ntry {\n  const completed = Java.call<string>(future, "join");\n  await Java.call<boolean>(future, "complete", ["完成🙂"]);\n  console.log(await completed);\n} finally {\n  await Java.release(future);\n}',
  },
  {
    id: "Java.construct",
    category: "java",
    signature:
      "Java.construct<T extends JavaObject>(type: JavaClass<T>, args?: readonly JavaValue[], options?: JavaCallOptions): Promise<T>",
    description:
      "需要 java.call。先完整转换类描述符、数组和 Uint8Array，再调用公开构造方法并返回 JavaObject 句柄。String、Number、Boolean 包装对象同样保留可调用和释放的对象引用。Uint8Array 字节位模式写入 byte[]，普通 byte[] 使用 -128..127。嵌套类描述符复核消费者所选 Dex 库。文件、Socket 与动态加载沿既有能力和可信模块契约。",
    returns: "Promise<T>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "高风险能力未声明返回 PERMISSION_NOT_DECLARED: 能力名。非法字节或类参数返回 JAVA_BYTE_ARRAY_INVALID/JAVA_CLASS_ARGUMENT_INVALID，数组元素不匹配返回 JAVA_CONSTRUCTOR_NOT_FOUND。对象句柄无法再分配正 JS 安全整数时返回 JAVA_HANDLE_ID_EXHAUSTED。动态 ClassLoader 返回 JAVA_DYNAMIC_DEFINITION_REQUIRES_DECLARED_DEX，宿主管理构造器拒绝访问。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。Java executor 队列容量不设上限。",
    example:
      '// mod.json permissions 声明 java.call。\nconst ByteArrayInputStream = await Java.type("java.io.ByteArrayInputStream");\nconst memory = await Java.construct(ByteArrayInputStream, [new Uint8Array([0x80, 0xFF])]);\ntry {\n  console.log(await Java.call<number>(memory, "read")); // 128\n  console.log(await Java.call<number>(memory, "read")); // 255\n} finally {\n  await Java.call(memory, "close");\n  await Java.release(memory);\n}',
  },
  {
    id: "Java.release",
    category: "java",
    side: "both",
    signature: "Java.release(target: JavaObject): Promise<JavaReleaseResult>",
    description:
      "回收调用方拥有的 Java 对象句柄引用，返回 released。普通对象仍可能由 Java 代码或其他桥句柄持有，业务文件和连接应先按其类型调用 close。目标为本模组 JavaCallbackRef 或同一代理的返回句柄时，复用回调释放流程，立即禁用 Node 回调，清理待执行回调并异常完成 Java Future。回调注册未完成时等待 ready 后清理。",
    returns: "Promise<JavaReleaseResult> · released:boolean",
    thread: "Node -> Java executor -> Node",
    async: "异步 · 重复释放 false",
    errors:
      "需要 java.call。活动句柄属于其他模组时返回 JAVA_HANDLE_NOT_OWNED。句柄已失效或已回收返回 released:false。参数须为含正安全整数 handle 的对象，非法时返回 INVALID_JAVA_RELEASE_REQUEST。模组卸载拒绝 MOD_UNLOADED。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。",
    example:
      '// mod.json permissions 声明 java.call。\nconst Rect = await Java.type("android.graphics.Rect");\nconst rectangle = await Java.construct(Rect);\ntry {\n  await Java.call(rectangle, "set", [0, 0, 16, 16]);\n  console.log(await Java.get(rectangle, "right"));\n} finally {\n  console.log((await Java.release(rectangle)).released);\n}\nconsole.log((await Java.release(rectangle)).released); // false',
  },
  {
    id: "Java.implement",
    category: "java",
    signature:
      "Java.implement(interfaceName: string, callbacks: JavaCallbacks): JavaCallbackRef",
    description:
      "为公开 Java 接口创建异步代理。接口可声明 void、CompletionStage<T> 或 CompletableFuture<T>，T 允许 Void、String、Boolean、Byte、Short、Integer、Long、Float 和 Double。Java 调用立即得到 Future，JS 值或 Promise 在 Node 处理后由 Java 执行器完成。方法名须精确匹配，同名重载共用回调。取消 Future 会丢弃迟到结果。",
    returns: "JavaCallbackRef",
    thread:
      "Java 调用线程 -> Node 微任务 -> Java 执行器",
    async: "异步注册 · 异步回调",
    errors:
      "需要 java.call。任意同步返回类型拒绝注册，错误为 JAVA_CALLBACK_RETURN_TYPE_UNSUPPORTED。缺少泛型或泛型不受支持为 JAVA_CALLBACK_FUTURE_TYPE_UNSUPPORTED。Future 结果类型不匹配、JS throw/reject、代理释放、模组卸载或引擎停止会异常完成 Java Future。void 回调继续通过 Runtime 上报异常。",
    example:
      'const { Java } = require("@mcpe/api");\n// 模组 Dex 声明 public interface Lookup {\n//   CompletionStage<String> find(String key);\n//   void reset();\n// }\nconst lookup = Java.implement("example.Lookup", {\n  async find(key) { return String(key).toUpperCase(); },\n  reset() { console.log("缓存已清空"); }\n});\nawait lookup.ready;\n// 把 lookup 传给接收 Lookup 接口的 Java 方法。',
  },
  {
    id: "Android.getActivity",
    category: "android",
    signature:
      "Android.getActivity(options?: RequestOptions): Promise<JavaObject>",
    description:
      "需要 java.call。通过 Java executor 获取当前 Activity 的宿主管理句柄。仅客户端可调用，非 Android 构建不支持。",
    returns: "Promise<JavaObject>",
    thread: "Node -> Java executor -> Node",
    async: "异步",
    errors:
      "Activity 不可用时返回 JAVA_ACTIVITY_UNAVAILABLE，非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。Java executor 队列容量不设上限。",
    example:
      'if (!(await Runtime.hasClientSurface())) throw new Error("CLIENT_ONLY_API");\nconst activity = await Android.getActivity();',
  },
  {
    id: "Android.ui.call",
    category: "android",
    signature:
      "Android.ui.call<T>(target: JavaObject, method: string, args?: readonly JavaValue[], options?: RequestOptions): Promise<T>",
    description:
      "需要 java.call。通过 Java executor 把公开方法调用投递到 Android 主线程，入队后 Java executor 继续处理其他请求。Runnable 显式携带本次能力集合，入队与实际执行前检查 Activity 可用状态和调用方 token，执行时按实际目标核对高风险能力。普通值或对象结果异步完成原 Promise，标准 CompletableFuture.get/join 继续走完成回调。需要客户端表面。",
    returns: "Promise<T>",
    thread: "Node -> Java executor -> Android UI -> Node",
    async: "异步",
    errors:
      "Activity 缺失、正在结束或已销毁时返回 JAVA_ACTIVITY_UNAVAILABLE。句柄失效返回 JAVA_HANDLE_INVALID，其他模组句柄返回 JAVA_HANDLE_NOT_OWNED。模组卸载或宿主停止撤销尚未执行或完成的请求，迟到 Runnable 无法恢复旧 token。未找到公开方法返回 JAVA_METHOD_NOT_FOUND，Java UI 方法抛错携带异常文本。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。",
    example:
      'if (!(await Runtime.hasClientSurface())) throw new Error("CLIENT_ONLY_API");\nconst activity = await Android.getActivity();\nawait Android.ui.call(activity, "setVolumeControlStream", [3]);',
  },
  {
    id: "Android.permissions.request",
    category: "android",
    signature:
      "Android.permissions.request(names: readonly string[], options?: RequestOptions): Promise<PermissionResult>",
    description:
      "查询当前 APK 的系统授权。未授予的运行时权限按 Android 系统流程申请，已授予的权限直接返回 granted，APK 清单缺少的项返回 not-declared。模组清单中的能力由宿主直接授予。",
    returns: "Promise<PermissionResult>",
    thread: "Android UI -> Node",
    async: "异步",
    errors:
      "模组清单缺少申请项时返回 PERMISSION_NOT_DECLARED。已有系统申请时返回 ANDROID_PERMISSION_REQUEST_BUSY。Activity 销毁、系统中断、切换世界和引擎关闭分别返回 JAVA_ACTIVITY_UNAVAILABLE、ANDROID_PERMISSION_REQUEST_INTERRUPTED、WORLD_CLOSED 和 ENGINE_STOPPING。",
    example:
      'const { Android } = require("@mcpe/api");\n// mod.json 的 permissions 声明 android.permission.VIBRATE。\nconst result = await Android.permissions.request(["android.permission.VIBRATE"]);\nconsole.log(result["android.permission.VIBRATE"]);',
  },
  {
    id: "Native.mod",
    category: "native",
    signature:
      "Native.mod<TFunctions extends object>(modId: ModId): NativeModule<TFunctions>",
    description:
      "取得已通过 mcpe.native.v1 注册并由 ModTrustedLoader 加载的 Native 模组调用句柄。调用方必须声明 native.call，目标须是自身模组或依赖闭包中的模组。ABI 把函数名和 JSON 参数交给目标模块的同步 on_call 回调，并由宿主的专用串行 Native executor 执行；call 的尾随参数都作为 Native 业务参数，不接受 RequestOptions，ABI 没有逐函数 side 标记。",
    returns: "NativeModule<TFunctions>",
    thread: "Native executor -> Node",
    async: "句柄同步取得，调用异步",
    errors:
      "没有声明 native.call 返回 PERMISSION_NOT_DECLARED，目标不在调用方依赖闭包返回 NATIVE_MODULE_NOT_DEPENDENCY。模块未加载返回 NATIVE_MODULE_NOT_LOADED，目标含多个 Native module ID 时返回 NATIVE_MODULE_ID_AMBIGUOUS；模块缺少 on_call 回调返回 NATIVE_CALL_NOT_EXPORTED。on_call 对函数名返回失败时返回 NATIVE_CALL_FAILED，结果超过 1 MiB 返回 NATIVE_CALL_RESULT_TOO_LARGE，结果不是有效 JSON 返回 NATIVE_CALL_RESULT_INVALID_JSON。Native executor 队列容量不设上限。",
    example:
      'const start = { x: 0, y: 64, z: 0 };\nconst end = { x: 12, y: 64, z: 8 };\nconst fast = Native.mod("example.fast");\nconst path = await fast.call("findPath", start, end);\nconsole.log(path);',
  },
  {
    id: "Native.library",
    category: "native",
    signature:
      "Native.library<TExports extends object>(libraryId: string): NativeLibrary<TExports>",
    description:
      "取得清单中已解析的 Native 库调用句柄。调用方需声明 native.call 和 kind 为 native 的 libraryDependencies 条目。私有库仅限提供者包使用，其他包通过解析选中的共享库调用。call 把函数名和尾随 JSON 参数交给 mcpe.native.v1 的 on_call 回调。",
    returns: "NativeLibrary<TExports>",
    thread: "Node -> 专用串行 Native executor -> Node",
    async: "句柄同步取得，调用异步 · Android",
    errors:
      "缺少 native.call 返回 PERMISSION_NOT_DECLARED，缺少匹配的库依赖声明返回 LIBRARY_NOT_DECLARED。可选库未解析或加载失败时，调用返回 NATIVE_LIBRARY_NOT_LOADED。函数名非法返回 INVALID_NATIVE_LIBRARY_CALL 或 NATIVE_FUNCTION_NAME_EMPTY。参数和结果为 JSON，结果上限 1 MiB。",
    example:
      'const { Native } = require("@mcpe/api");\n// mod.json 声明 native.call 和 example.shared-native 的 Native 库依赖。\nconst library = Native.library("example.shared-native");\nconst gain = await library.call("scaleGain", 0.8);\nconsole.log(gain);',
  },
  {
    id: "Native.game.getBuildInfo",
    status: "implemented",
    category: "native",
    signature: "Native.game.getBuildInfo(): Promise<EngineInfo>",
    description:
      "只读返回 ModHost 启动时捕获的游戏版本、API 版本、Native ABI 和 Android ABI 字符串快照。请求经 Node bridge 进入 ModHost，再以复制后的 JSON 返回，不传递游戏对象、JNI 对象或原生指针。需要 native.call。",
    returns: "Promise<EngineInfo>",
    thread: "Node -> ModHost snapshot -> Node",
    async: "异步",
    errors:
      "未声明 native.call 时返回 PERMISSION_NOT_DECLARED。宿主关闭中返回 ENGINE_STOPPING，启动信息尚未捕获时返回 NATIVE_BUILD_INFO_UNAVAILABLE。",
    example:
      "const info = await Native.game.getBuildInfo();\nconsole.log(info.gameVersion, info.androidAbi);",
  },
  {
    id: "Render.publishScene",
    category: "render",
    side: "server",
    status: "implemented",
    signature: "Render.publishScene(dimensionId, sceneId, patch, options?): Promise<VisualSceneReceipt>",
    description: "在权威世界发布当前模组的持久视觉场景。权限为 render.submit，无客户端表面的专用服务端也可调用。服务端保存完整对象状态，正常更新发送增量，晚加入者收到完整快照。仅向协商 PublishedVisualScenes 能力的客户端发送，按世界会话与 scene 修订号拒绝旧状态。实体锚点可先于 AddEntity 到达，客户端等待真实实体后绑定。房主前端通过原生 loopback 或本地队列显示一次，客户端无需启动权威玩法。",
    returns: "Promise<VisualSceneReceipt>",
    thread: "Node → 权威游戏线程 → 兼容客户端复制队列 → 世界绘制",
    async: "异步 · server · render.submit",
    errors: "客户端调用返回 SERVER_ONLY_API。错误维度为 DIMENSION_NOT_FOUND，实体不存在或不属本模组为 VISUAL_SCENE_ENTITY_NOT_FOUND/OWNER_MISMATCH。before 取消与过期保留旧场景。",
    example: 'await Render.publishScene("overworld", "machine.status", {objects: [\n  {id: "label", position: {x: 8.5, y: 66, z: 8.5}, text: "加工中", color: [0.4, 1, 0.5, 1]}\n]});'
  },
  {
    id: "Render.removePublishedScene",
    category: "render",
    side: "server",
    status: "implemented",
    signature: "Render.removePublishedScene(sceneId, options?): Promise<VisualSceneRemovalReceipt>",
    description: "从权威世界撤回当前模组发布的场景，并向兼容客户端同步删除。保留删除修订号，迟到旧状态无法重新显示。",
    returns: "Promise<VisualSceneRemovalReceipt>",
    thread: "Node → 权威游戏线程 → 兼容客户端",
    async: "异步 · server · render.submit",
    errors: "客户端调用返回 SERVER_ONLY_API。未知 scene 返回 removed:false。",
    example: 'const result = await Render.removePublishedScene("machine.status");\nconsole.log(result.removed);'
  },
  {
    id: "Render.updateScene",
    category: "render",
    side: "client",
    status: "implemented",
    signature: "Render.updateScene(dimensionId, sceneId, patch, options?): Promise<VisualSceneReceipt>",
    description: "更新当前模组与世界世代内的持久世界视觉。patch.objects 按稳定 id 完整 upsert，remove 删除，clear 先清空。对象支持 position、角度 rotation、正 scale、本地 boxes 与六面 faces/归一化 uv、原生 item 模型和深度测试 text。texture 来自活动资源包。entityId 锚定真实实体，position 改作相对偏移，hideEntityModel 仅允许同模组实体并保留真实碰撞与攻击。interpolateMs 控制位置、转角与缩放更新插值。所有对象和纹理通过后才提交本批。sceneId 允许 ASCII 字母数字及 _ . : / -，最长 128 字符。mcpe.render.updateScene 使用同一契约。",
    returns: "Promise<{ sceneId: string, revision: number, objectCount: number }>",
    thread: "Node → 游戏线程 → 世界绘制",
    async: "异步 · client · render.submit",
    params: [
      { name: "dimensionId", description: "绘制对象的维度。", type: "DimensionId" },
      { name: "sceneId", description: "当前模组内的稳定场景 ID。", type: "string" },
      { name: "patch", description: "clear、objects 和 remove 批量更新。", type: "VisualScenePatch" },
      { name: "options", description: "请求选项。", type: "RequestOptions", optional: true }
    ],
    errors: "无客户端表面返回 CLIENT_ONLY_API。无效 patch 或对象返回 VISUAL_SCENE_INVALID_PATCH/OBJECT。纹理不存在返回 RENDER_TEXTURE_NOT_FOUND，锚点失效返回 VISUAL_SCENE_ENTITY_NOT_FOUND。世界与宿主世代在实际执行前重验，世界退出清理对象。",
    example: 'await Render.updateScene("overworld", "machine.labels", { objects: [\n  { id: "status", position: {x: 8.5, y: 66, z: 8.5}, text: "能量 80%", color: [0.3, 1, 0.5, 1] },\n  { id: "moving-item", position: {x: 8.5, y: 64.5, z: 8.5}, item: {id: "minecraft:iron_ingot"}, scale: 0.25, interpolateMs: 50 }\n] });'
  },
  {
    id: "Render.removeScene",
    category: "render",
    side: "client",
    status: "implemented",
    signature: "Render.removeScene(sceneId, options?): Promise<VisualSceneRemovalReceipt>",
    description: "移除当前模组拥有的持久视觉场景。mcpe.render.removeScene 使用同一契约。",
    returns: "Promise<{ sceneId: string, removed: boolean }>",
    thread: "Node → 游戏线程",
    async: "异步 · client · render.submit",
    params: [
      { name: "sceneId", description: "要移除的场景 ID。", type: "string" },
      { name: "options", description: "请求选项。", type: "RequestOptions", optional: true }
    ],
    errors: "无效场景 ID 返回 VISUAL_SCENE_INVALID_ID，已退出世界返回 VISUAL_SCENE_WORLD_EXPIRED。",
    example: 'const { removed } = await Render.removeScene("machine.labels");\nconsole.log(removed);'
  },
  {
    id: "Render.submitWorld",
    category: "render",
    signature: "Render.submitWorld(dimensionId, commands, options?): Promise<WorldRenderReceipt>",
    description: "在客户端世界绘制一帧带深度遮挡的线段或线框盒。坐标使用世界坐标。该方法也可通过 mcpe.render.submitWorld 调用。",
    returns: "Promise<WorldRenderReceipt>",
    thread: "世界渲染线程 → Node",
    async: "异步 · client only",
    errors: "需要 render.submit。维度与渲染中的维度不符时返回 RENDER_DIMENSION_MISMATCH。坐标必须有限且绝对值不超过 30000000，box 的每个 to 分量都必须大于 from。",
    example:
      'const receipt = await mcpe.render.submitWorld("overworld", [\n  { op: "box", from: { x: 8, y: 64, z: 8 }, to: { x: 9, y: 65, z: 9 }, color: "#33ccffaa" },\n  { op: "line", from: { x: 8.5, y: 65, z: 8.5 }, to: { x: 8.5, y: 67, z: 8.5 }, color: "#ffffff" }\n]);\nconsole.log(receipt.frameId);',
  },
  {
    id: "Render.setLayer",
    category: "render",
    signature: "Render.setLayer(layerId, commands, options?): Promise<RenderLayerReceipt>",
    description: "创建或替换当前模组的持久 HUD 层。层在每个 HUD 绘制帧按命令数组渲染，直到移除或世界结束。持久层依模组 ID 和层 ID 排序，再绘制一次性批次。",
    returns: "Promise<RenderLayerReceipt>",
    thread: "HUD 渲染线程 → Node",
    async: "异步 · client only",
    errors: "需要 render.submit。层 ID 为 1 到 128 字节，仅允许小写字母、数字、下划线、短横线、点和斜线。纹理缺失时返回 RENDER_TEXTURE_NOT_FOUND，旧层继续使用。",
    example:
      'await Render.setLayer("quest", [\n  { op: "rect", x: 8, y: 8, width: 96, height: 14, color: "#00000080" },\n  { op: "text", text: "任务进行中", x: 12, y: 10, color: "#ffffff" }\n]);',
  },
  {
    id: "Render.removeLayer",
    category: "render",
    signature: "Render.removeLayer(layerId, options?): Promise<RenderLayerRemovalReceipt>",
    description: "从 HUD 移除当前模组的持久层。移除尚未创建的层会完成请求并返回 removed=false。",
    returns: "Promise<RenderLayerRemovalReceipt>",
    thread: "HUD 渲染线程 → Node",
    async: "异步 · client only",
    errors: "需要 render.submit 和有效层 ID。未连接世界调用返回 WORLD_NOT_CONNECTED。",
    example: 'const { removed } = await Render.removeLayer("quest");\nconsole.log(removed);',
  },
  {
    "id": "Render.submit",
    "category": "render",
    "signature": "Render.submit(passId: \"hud\", commands: readonly RenderCommand[], options?: RequestOptions): Promise<RenderReceipt>",
    "description": "向客户端 HUD 提交有序绘制批次。text 绘制带阴影的文本，rect 填充纯色矩形，progress 从左到右填充进度，texture 将活动资源包中的完整纹理缩放到目标矩形。提交使用独立无界队列，绘制回执经 Node 完成队列返回。",
    "returns": "Promise<RenderReceipt>",
    "thread": "HUD render thread -> Node completion queue",
    "async": "异步入队 · client only",
    "errors": "需要 render.submit、活动世界和可用的客户端表面。其他通道返回 RENDER_PASS_UNSUPPORTED，未知操作返回 RENDER_COMMAND_UNSUPPORTED，结构错误返回 INVALID_RENDER_COMMAND。文本必须非空，超过 4096 UTF-8 字节会返回 RENDER_TEXT_TOO_LARGE。坐标和矩形边界必须在 ±32768 内，宽高须为有限正数且不超过 32768。颜色使用 #RRGGBB 或 #RRGGBBAA，fraction 使用 0 到 1。纹理路径必须以 textures/ 开头，路径无效返回 INVALID_RENDER_TEXTURE，加载不到纹理时整批以 RENDER_TEXTURE_NOT_FOUND 拒绝。未连接、缺少客户端表面或清单为 server、世界关闭或宿主停止分别返回 WORLD_NOT_CONNECTED、CLIENT_ONLY_API、WORLD_CLOSED 或 ENGINE_STOPPING。",
    "example": "const receipt = await Render.submit(\"hud\", [\n  { op: \"rect\", x: 8, y: 8, width: 120, height: 36, color: \"#121922d9\" },\n  { op: \"texture\", texture: \"textures/ui/mod_badge.png\", x: 12, y: 12, width: 12, height: 12 },\n  { op: \"text\", text: \"任务进度\", x: 28, y: 14, color: \"#ffffff\" },\n  { op: \"progress\", x: 12, y: 30, width: 112, height: 8, color: \"#55cc88\", backgroundColor: \"#334455\", fraction: 0.65 }\n]);\nconsole.log(receipt.frameId);"
  },
  {
    id: "Storage.get",
    category: "storage",
    signature:
      "Storage.get<T extends JsonValue>(key: string, options?: RequestOptions): Promise<T | null>",
    description:
      "在 Storage worker 中读取当前模组隔离目录的 JSON 键。返回值完整保留保存时的 JSON 字符串、对象字段名与有限数值，包括业务值中的 NUL。顶层键必须为非空有效 UTF-8，编码后不超过 512 字节且不能含 NUL。键不存在时返回 null，数据按模组命名空间保存。",
    returns: "Promise<T | null>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors:
      "需要 storage.read。键无效返回 STORAGE_INVALID_KEY；目录文件无法打开返回 STORAGE_OPEN_FAILED；文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE；JSON 无效或根值不是对象时返回 STORAGE_DOCUMENT_CORRUPT；worker 异常返回 STORAGE_TASK_EXCEPTION。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。Storage worker 队列容量不设上限。",
    example: 'const settings = await Storage.get("settings");',
  },
  {
    id: "Storage.set",
    category: "storage",
    signature:
      "Storage.set<T extends JsonValue>(key: string, value: T, options?: RequestOptions): Promise<void>",
    description:
      "保存 JSON 值。业务值按 JS JSON.stringify 的 JSON 语义复制，-0 保存为 0。字符串和嵌套对象字段名完整保留 NUL、中文、emoji 与孤立 UTF-16 单元，有限数字保留该次 JSON 序列化的数值。顶层键必须为非空有效 UTF-8，编码后不超过 512 字节且不能含 NUL。单个值序列化后最多 1 MiB，命名空间文档最多 4 MiB。Storage worker 先写入同目录临时文件，再重命名提交，文件继续使用普通 JSON 对象。",
    returns: "Promise<void>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors:
      "需要 storage.write。undefined、非有限数字、函数、Symbol、BigInt 及其嵌套值在提交前以 STORAGE_INVALID_VALUE 拒绝。键无效返回 STORAGE_INVALID_KEY，值序列化后超过 1 MiB 返回 STORAGE_VALUE_TOO_LARGE，文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE。读取、写入或提交失败分别返回 STORAGE_OPEN_FAILED、STORAGE_WRITE_FAILED、STORAGE_COMMIT_FAILED；文档损坏返回 STORAGE_DOCUMENT_CORRUPT，worker 异常返回 STORAGE_TASK_EXCEPTION。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。Storage worker 队列容量不设上限。",
    example: 'const value = { text: "前缀\\u0000中文🙂", precise: 0.12345678901234566 };\nawait Storage.set("settings", value);',
  },
  {
    id: "Storage.remove",
    category: "storage",
    signature:
      "Storage.remove(key: string, options?: RequestOptions): Promise<void>",
    description:
      "删除当前模组目录中的一个数据键。键必须为非空且 UTF-8 编码后不超过 512 字节，不能含 NUL。",
    returns: "Promise<void>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors:
      "需要 storage.write。键无效返回 STORAGE_INVALID_KEY；文档超过 4 MiB、损坏或无法读取时分别返回 STORAGE_DOCUMENT_TOO_LARGE、STORAGE_DOCUMENT_CORRUPT、STORAGE_OPEN_FAILED；写入或提交失败时返回 STORAGE_WRITE_FAILED 或 STORAGE_COMMIT_FAILED。删除不存在的键会成功。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。",
    example: 'await Storage.remove("temporary-cache");',
  },
  {
    id: "Storage.clear",
    category: "storage",
    signature: "Storage.clear(options?: RequestOptions): Promise<void>",
    description: "清空当前模组私有命名空间中的全部键。",
    returns: "Promise<void>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors:
      "需要 storage.write。文档超过 4 MiB 或损坏时返回 STORAGE_DOCUMENT_TOO_LARGE 或 STORAGE_DOCUMENT_CORRUPT；文件写入或提交失败时返回 STORAGE_WRITE_FAILED 或 STORAGE_COMMIT_FAILED。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。",
    example: "await Storage.clear();",
  },
  {
    id: "Storage.compareAndSet",
    category: "storage",
    side: "both",
    signature:
      "Storage.compareAndSet(key: string, expected: JsonValue | undefined, replacement: JsonValue | undefined, options?: RequestOptions): Promise<StorageCompareAndSetResult>",
    description:
      "在同一次 Storage worker 请求内读取、比较并替换当前模组的一个键。expected=undefined 匹配缺失键，expected=null 匹配实际保存的 JSON null；replacement=undefined 删除键。JSON 对象按字段和值比较，字段顺序忽略，数组保留顺序，数字按 JSON 数值比较，布尔值与数字分别比较。返回 applied 和 current:{found,value}，成功时 current 为提交后的值，比较失败时 current 为当时的值。依据返回值重试可完成并发读改写。预期值和替换值在调用时按 Storage.set 的 JSON 语义复制。",
    returns: "Promise<StorageCompareAndSetResult>",
    thread: "Node -> Storage worker 原子比较与文件提交 -> Node",
    async: "异步 · both · storage.write",
    errors:
      "需要 storage.write。必须显式传入 expected 和 replacement，undefined 可作为参数。缺少参数返回 STORAGE_COMPARE_ARGUMENTS_REQUIRED，非 JSON 值返回 STORAGE_INVALID_VALUE。键无效返回 STORAGE_INVALID_KEY，单值超过 1 MiB 返回 STORAGE_VALUE_TOO_LARGE，文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE。文件读写、提交与文档损坏沿用 Storage 错误。宿主停止或模组代数失效返回 ENGINE_STOPPING 或 MOD_GENERATION_EXPIRED。比较失败通过 applied:false 返回，普通 signal/timeoutMs 不取消已入队请求。",
    example:
      'const { Storage, mcpe } = require("@mcpe/api");\nconst created = await Storage.compareAndSet("selection", undefined, null);\nconsole.log(created.applied, created.current.found, created.current.value);\n// OOP 使用同一模组命名空间。\nconst selected = await mcpe.storage.compareAndSet("selection", null, { id: "example:first" });\nif (!selected.applied) console.log("已被其他请求更新", selected.current);\n// 删除时将 replacement 显式传为 undefined。',
  },
  {
    id: "Storage.batch",
    category: "storage",
    side: "both",
    signature:
      "Storage.batch(operations: readonly StorageBatchOperation[], options?: RequestOptions): Promise<StorageBatchResult>",
    description:
      "原子执行当前模组的结构化 set/remove 操作数组。set 使用 {op:'set',key,value}，remove 使用 {op:'remove',key}，每项可加 expected 条件。省略 expected 时无条件，显式 expected:undefined 匹配缺失键，expected:null 匹配 JSON null。整批先校验参数，再在 worker 对同一份批前文档比较全部条件，按顺序应用操作并一次重命名提交。任一条件不匹配时返回 applied:false 和批前值。current 按输入顺序返回 {key,found,value}，重复键均返回该键最终状态。空批次返回 applied:true、current:[]。文件提交失败时保留原文档并拒绝 Promise。",
    returns: "Promise<StorageBatchResult>",
    thread: "Node -> Storage worker 单次文件提交 -> Node",
    async: "异步 · both · storage.write",
    errors:
      "需要 storage.write。结构、操作名或字段无效返回 STORAGE_INVALID_BATCH，非 JSON 值返回 STORAGE_INVALID_VALUE，键无效返回 STORAGE_INVALID_KEY。每个设置值和预期值最多 1 MiB，最终文档最多 4 MiB，超限分别返回 STORAGE_VALUE_TOO_LARGE 或 STORAGE_DOCUMENT_TOO_LARGE。文件读写、提交、损坏与生命周期错误沿用 Storage 方法。操作数与队列均不设数量上限，参数和值大小限制继续生效。普通 signal/timeoutMs 不取消已入队请求。",
    example:
      'const { Storage, mcpe } = require("@mcpe/api");\nconst result = await Storage.batch([\n  { op: "set", key: "settings", value: { sound: true } },\n  { op: "set", key: "selection", value: null, expected: undefined },\n  { op: "remove", key: "temporary-cache" }\n]);\nconsole.log(result.applied, result.current);\nconst cleaned = await mcpe.storage.batch([{ op: "remove", key: "old-setting" }]);\nconsole.log(cleaned.applied);',
  },
  {
    id: "Runtime.getLoadPlan",
    category: "runtime",
    side: "both",
    signature: "Runtime.getLoadPlan(): Promise<ModLoadPlanSnapshot>",
    description: "读取宿主当前的依赖解析与暂存加载计划。快照包含模组顺序、发现的模组及状态、选中的精确库提供者与诊断。宿主在互斥锁内复制结果，启动阶段也可查询。resolved 与 order 描述进入加载计划的状态，异步脚本错误通过 MCPE-Mod 日志报告。可选库提供者后来暂存失败时，libraries 保留解析选择，调用可用性仍由库接口检查。无需额外清单能力。",
    returns: "Promise<ModLoadPlanSnapshot>",
    thread: "Node -> 宿主互斥快照 -> Node",
    async: "异步 · side both",
    errors: "参数须为空。额外参数返回 INVALID_RUNTIME_LOAD_PLAN_ARGUMENTS，宿主停止返回 ENGINE_STOPPING，模组上下文不存在返回 MOD_NOT_FOUND。",
    example: "const plan = await Runtime.getLoadPlan();\nconsole.log(plan.order);\nfor (const mod of plan.mods) console.log(mod.modId, mod.version, mod.state);\nfor (const diagnostic of plan.diagnostics) console.log(diagnostic.code, diagnostic.message);",
  },
  {
    id: "Runtime.current",
    category: "runtime",
    side: "both",
    signature: "Runtime.current(): Promise<CurrentModInfo>",
    description:
      "读取当前模组版本、execution.side 和 manifest 直接声明的模组/库依赖。依赖 version 字段保留声明的 SemVer 范围，不是最终锁定版本。executionSide 是允许范围，不表示启动阶段过滤代码，也不等于当前实例实际运行端。",
    returns: "Promise<CurrentModInfo>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors:
      "当前模组上下文不存在时返回 MOD_NOT_FOUND；Node 上下文已卸载时返回 MOD_UNLOADED。",
    example:
      "const current = await Runtime.current();\nconsole.log(current.executionSide, await Runtime.side());",
  },
  {
    id: "Runtime.side",
    category: "runtime",
    side: "both",
    signature: 'Runtime.side(): Promise<"server" | "client" | "none">',
    description:
      "读取当前模组默认的世界执行侧。本地房主的 both 模组默认 server，明确 client 模组为 client；未连接时为 none。界面方法按客户端表面能力自动路由。",
    returns: 'Promise<"server" | "client" | "none">',
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "没有活动世界时返回 none。Node 上下文卸载后返回 MOD_UNLOADED。",
    example:
      'const connection = await Runtime.connection();\nif (connection.connected && connection.worldId && await Runtime.side() === "server") {\n  await Game.command.execute(connection.worldId, "greet Alex");\n}',
  },
  {
    id: "Runtime.isServer",
    category: "runtime",
    side: "both",
    signature: "Runtime.isServer(): Promise<boolean>",
    description:
      "判断当前脚本是否运行在服务端上下文。用于在调用 server-only API 前选择分支。",
    returns: "Promise<boolean>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "没有活动世界时返回 false。Node 上下文卸载后返回 MOD_UNLOADED。",
    example:
      'const connection = await Runtime.connection();\nif (connection.connected && connection.worldId && await Runtime.isServer()) {\n  const result = await Game.command.execute(connection.worldId, "greet Alex");\n  console.log(result.success);\n}',
  },
  {
    id: "Runtime.isClient",
    category: "runtime",
    side: "both",
    signature: "Runtime.isClient(): Promise<boolean>",
    description:
      "判断活动世界是否为客户端世界副本，可用于选择客户端世界逻辑分支。界面、HUD 或 Android 可以通过 Runtime.hasClientSurface() 查询。",
    returns: "Promise<boolean>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "没有活动世界时返回 false。Node 上下文卸载后返回 MOD_UNLOADED。",
    example:
      "const connection = await Runtime.connection();\nif (await Runtime.isClient()) console.log(connection.worldId, connection.authority);",
  },
  {
    id: "Runtime.hasClientSurface",
    category: "runtime",
    side: "both",
    signature: "Runtime.hasClientSurface(): Promise<boolean>",
    description:
      "查询宿主是否拥有客户端表面且清单允许使用。本地房主的 both 模组即使 Runtime.side() 为 server 也可返回 true，界面、渲染与 LocalPlayer 专属读取会路由本机前端。专用服务端与 execution.side 为 server 的模组返回 false。",
    returns: "Promise<boolean>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "进世界前也可以查询。实际界面和 Android 方法仍各自检查所需能力、连接和平台。",
    example:
      'if ((await Runtime.connection()).connected && await Runtime.hasClientSurface()) {\n  await Game.ui.toast("加载完成");\n}',
  },
  {
    id: "Runtime.connection",
    category: "runtime",
    side: "both",
    signature: "Runtime.connection(): Promise<RuntimeConnection>",
    description:
      "读取当前世界连接值快照。本机直接托管及绑定同进程集成服务端时 kind 为 local，独立远端连接时为 remote，未连接时为 none。集成房主的两侧共用同一 Node 与依赖图，both 默认服务端权威 API。",
    returns: "Promise<RuntimeConnection>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors:
      "没有可用世界时返回 connected=false、kind=none，不会因未连接而拒绝。客户端本地写入结果不代表远程服务端已提交。",
    example:
      "const connection = await Runtime.connection();\nif (connection.connected && connection.worldId) {\n  await Game.world.snapshot(connection.worldId);\n}",
  },
  {
    id: "Runtime.observedWorldTick",
    category: "runtime",
    side: "both",
    status: "implemented",
    signature: "Runtime.observedWorldTick(worldId: WorldId): number | null",
    description:
      "同步读取当前模组 Node 上下文已从原生世界事件收到的最新刻数，无需额外清单权限。world.created 入队时建立初始刻数为 0 的新代次，该事件开始派发后读数才有效。world.tick 进入 Node 时立即更新缓存，旧事件回调 await 期间也可读取最新值。world.stopping 进入 Node 时立即使读数失效。",
    returns: "number | null。无世界、世界标识不匹配或新 world.created 尚未开始派发时为 null。",
    thread: "当前模组 Node 上下文内的世界事件缓存",
    async: "同步",
    errors:
      "worldId 非字符串、为空或含 NUL 时同步抛出 TypeError。旧模组上下文同步抛出 MOD_UNLOADED。同一 worldId 重开后，新 world.created 尚未开始派发期间，旧回调读取返回 null。",
    example:
      'events.on("world.tick", event => {\n  const latest = Runtime.observedWorldTick(event.worldId);\n  if (latest === null) return;\n  console.log("最新已观测刻数", latest, "事件积压刻数", Math.max(0, latest - event.tick));\n});',
  },
  {
    id: "mcpe.runtime.currentWorld",
    category: "oop",
    side: "both",
    signature:
      "mcpe.runtime.currentWorld(options?: RequestOptions): Promise<World | null>",
    description:
      "根据 Runtime.connection() 的异步快照创建当前连接世界的冻结 World 句柄。无活动世界、连接快照缺少有效 worldId 或模组已卸载时分别返回 null 或 MOD_UNLOADED。",
    returns: "Promise<World | null>",
    thread: "Runtime queue -> Node",
    async: "异步 · handle 创建",
    errors:
      "句柄创建后连接可能变化，后续读取由 Game.world 路由重新校验并返回 WORLD_NOT_CONNECTED、WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。普通宿主请求不会根据 signal/timeoutMs 中断已入队操作。",
    example:
      "const world = await mcpe.runtime.currentWorld();\nif (world) {\n  console.log(await world.seed());\n}",
  },
  {
    id: "mcpe.runtime.currentPlayer",
    category: "oop",
    side: "both",
    signature:
      "mcpe.runtime.currentPlayer(options?: RequestOptions): Promise<Player | null>",
    description:
      "根据 Runtime.connection() 的异步快照创建当前连接世界的本地玩家值句柄。无活动世界或没有有效 worldId 时返回 null，不在 Node 层读取或保存原生玩家指针。",
    returns: "Promise<Player | null>",
    thread: "Runtime queue -> Node",
    async: "异步 · handle 创建",
    errors:
      "连接存在但本地玩家尚未创建时，句柄的 position/sendMessage 由现有 Game.player 路由返回 PLAYER_NOT_FOUND。连接变化后旧句柄可能返回 WORLD_NOT_CONNECTED、WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。模组卸载后返回 MOD_UNLOADED。普通宿主请求不会根据 signal/timeoutMs 中断已入队操作。",
    example:
      "const player = await mcpe.runtime.currentPlayer();\nif (player) {\n  console.log(await player.position());\n}",
  },
  {
    id: "Runtime.resolveLibrary",
    category: "runtime",
    side: "both",
    signature:
      "Runtime.resolveLibrary(libraryId: LibraryId): Promise<ResolvedDependency>",
    description:
      "查询当前模组依赖图中声明并解析完成的库版本，不允许扫描其他模组私有库。",
    returns: "Promise<ResolvedDependency>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors:
      "库标识无效返回 INVALID_LIBRARY_ID，未声明返回 LIBRARY_NOT_DECLARED，提供者未解析或版本非精确时返回 DEPENDENCY_UNRESOLVED。",
    example:
      'const dependency = await Runtime.resolveLibrary("example.shared-native");\nconsole.log(dependency.version, dependency.scope);',
  },
  {
    id: "Runtime.capabilities",
    category: "runtime",
    side: "both",
    signature:
      "Runtime.capabilities(): Promise<Readonly<Record<string, CapabilityState>>>",
    description:
      "返回当前模组声明能力的有效状态。当前执行端、世界连接、宿主适配器和必要入口能力均满足时为 granted。fs.read/fs.write/network.connect/process.spawn 当前通过 Java 桥使用，缺少 java.call 时为 denied。",
    returns: "Promise<Readonly<Record<string, CapabilityState>>>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "只返回 mod.json 中声明的能力状态。未声明的能力不会出现在结果中。",
    example:
      'const capabilities = await Runtime.capabilities();\nconsole.log(capabilities["world.write"]);',
  },
  {
    id: "Runtime.hasCapability",
    category: "runtime",
    side: "both",
    signature: "Runtime.hasCapability(name: string): Promise<boolean>",
    description:
      "查询当前实例是否可以使用一项能力。结果取决于清单声明、当前执行端、世界连接和宿主支持状态。桥接层在实际调用时再次检查。",
    returns: "Promise<boolean>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors:
      "能力名无效返回 INVALID_CAPABILITY_NAME。缺少声明、适配器不支持、side 不匹配、缺少必需连接，或 Java 文件/网络/进程能力缺少 java.call 时返回 false。",
    example:
      'const connection = await Runtime.connection();\nif (connection.worldId && await Runtime.hasCapability("world.write")) {\n  const result = await Game.world.setTime(connection.worldId, 6000);\n  console.log(result.authoritative);\n}',
  },
  {
    id: "Runtime.checkCapability",
    category: "runtime",
    side: "both",
    signature:
      "Runtime.checkCapability(name: string): Promise<CapabilityCheck>",
    description:
      "同时检查清单声明、当前执行端、世界连接和宿主支持状态。Java 文件/网络/进程能力缺少 java.call 时，declared 和 supported 仍反映单项声明及平台支持，state 为 denied。java.reflection 的 describe 与 Native 调用保留独立支持。",
    returns: "Promise<CapabilityCheck>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors:
      "能力名无效返回 INVALID_CAPABILITY_NAME。state 优先级依次为 not-declared、not-supported、denied、granted。",
    example:
      'const check = await Runtime.checkCapability("world.write");\nif (!check.sideAllowed || !check.connected) console.log(check.side, check.state);',
  },
  {
    id: "JavaCallbackRef.release",
    category: "java",
    signature: "callbackRef.release(): Promise<void>",
    description:
      "立即将 JS 回调标记 inactive 并清除该句柄的待执行回调，然后排到 Java executor 禁用 Proxy 并移除宿主 Java 句柄。注册尚未完成时先等待 ready；重复 release 幂等并共享同一 Promise。",
    returns: "Promise<void>",
    thread: "Node isolate + Java executor",
    async: "异步 · 幂等释放",
    errors:
      "多次调用返回相同释放 Promise。模组卸载时清除 Node 回调记录，Dex loader 卸载或宿主关闭时禁用 Java Proxy 并回收句柄。",
    example:
      'const listener = Java.implement("java.lang.Runnable", { run() {} });\nawait listener.ready;\nconst firstRelease = listener.release();\nconst secondRelease = listener.release();\nconsole.log(firstRelease === secondRelease); // true\nawait firstRelease;',
  },
];

apiEntries.push(
  {
    id: "Game.world.getFluid",
    category: "game",
    side: "both",
    status: "implemented",
    signature: "Game.world.getFluid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<FluidState | null>",
    description: "读取指定维度当前格的实际流体。id 是 flowing/still 共享的规范资源 ID，blockId 是当前实际方块 ID。返回相位、原始 data/depth、渲染深度、源与下落标记、材质 profile 和当前维度 tickDelay。普通方块或空气返回 null。只读区块允许读取，未知方块定义明确拒绝。",
    returns: "Promise<FluidState | null>",
    thread: "Node -> 游戏线程读取值副本 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，区块未完成加载返回 CHUNK_NOT_LOADED，未知方块定义返回 BLOCK_NOT_FOUND，无法解释的流体身份或相位返回 FLUID_DEFINITION_MISMATCH，原生状态读取抛错返回 FLUID_STATE_CAPTURE_FAILED。坐标须为 x/z ±30000000、y 0..127 的整数。客户端读取当前连接世界的可见副本。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst fluid = await Game.world.getFluid(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nif (fluid) {\n  console.log(fluid.id, fluid.phase, fluid.data, fluid.source, fluid.falling);\n  console.log(fluid.blockId, fluid.renderedDepth, fluid.tickDelay);\n} else {\n  console.log("当前位置没有流体");\n}'
  },
  {
    id: "Game.world.setFluid",
    category: "game",
    side: "server",
    status: "implemented",
    signature: "Game.world.setFluid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, fluid: FluidDescriptor | null, options?: RequestOptions): Promise<FluidMutationResult>",
    description: "在权威世界通过原生方块替换放置流体，接受 minecraft:water、minecraft:lava 或已登记并物化的自定义流体规范 ID。data 为 0..15，默认 0，phase 默认 flowing。允许覆盖普通方块与已解析 BE，按原生移除规则处理。null 只清除当前流体，普通方块保持原状。完整旧 BE 资料仅在宿主保存并在可取消门禁后重验，未解析资料拒绝覆盖。凝固和邻居回调可能使目标立即变成其他方块，返回真实 currentBlock/current。",
    returns: "Promise<FluidMutationResult>",
    thread: "Node -> 权威游戏 tick -> 20 tick before 门禁 -> Node",
    async: "异步 · server · world.write",
    errors: "需要 world.write，客户端返回 SERVER_ONLY_API。参数格式错误为 INVALID_FLUID_ARGUMENTS 或 INVALID_FLUID_REQUEST。规范流体未物化返回 FLUID_NOT_FOUND，定义与原生相位不一致为 FLUID_DEFINITION_MISMATCH。目标或直接依赖区块缺失、只读时拒绝。等待期间完整目标状态或直接凝固、通知邻格变化返回 FLUID_STATE_CHANGED。未知资料为 BLOCK_ENTITY_DATA_UNRESOLVED，完整保存失败为 BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_NBT_ENCODE_FAILED。取消、超时或旧代返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。原生回调抛错为 FLUID_NATIVE_EXCEPTION，状态捕获异常为 FLUID_STATE_CAPTURE_FAILED，after 保留 writeInvoked 和实际可读结果，不承诺回滚。",
    example: 'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await Game.world.setFluid(connection.worldId, "overworld", position, {\n  id: "minecraft:water", data: 0, phase: "flowing"\n});\nconsole.log(result.changed, result.writeInvoked, result.currentBlock.id);\nconsole.log(result.current?.id, result.current?.phase);'
  },
  {
    id: "mcpe.World.getFluid",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getFluid(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<FluidState | null>",
    description: "通过 World 句柄读取指定维度的实际流体值副本。维度必须显式指定，支持已创建的内建或自定义维度。普通方块与空气返回 null，读取允许只读区块。Flowing 与 still 的规范流体身份相同，phase 和 blockId 反映当前原生状态。",
    returns: "Promise<FluidState | null>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。失效世界、未创建维度、未加载区块或未知方块定义明确拒绝，null 只表示可读格子没有流体。请求选项不会中断已入队操作。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst fluid = await world.getFluid("overworld", { x: 8, y: 64, z: 8 });\nif (fluid) console.log(fluid.id, fluid.phase, fluid.depth, fluid.renderedDepth);'
  },
  {
    id: "mcpe.World.setFluid",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setFluid(dimensionId: DimensionId, position: Vec3i, fluid: FluidDescriptor | null, options?: RequestOptions): Promise<FluidMutationResult>",
    description: "在显式维度放置或清除流体，复用 Game.world.setFluid 的权威预检、可取消 before/after 和原生更新。使用规范流体 ID，data 默认 0，phase 默认 flowing。Still 相位仍会随原生邻居变化转为 flowing。清除只作用于当前流体，已解析 BE 可被显式流体覆盖，未知资料拒绝。",
    returns: "Promise<FluidMutationResult>",
    thread: "Node -> 权威游戏 tick -> Node",
    async: "异步 · server · world.write",
    errors: "需要 world.write，20 游戏 tick 超时拒绝。完整目标、区块、定义和直接依赖在提交前重验。后续原生物理按当前世界运行，结果只描述目标格，异常不承诺回滚邻居或掉落等副作用。",
    example: 'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst position = { x: 8, y: 64, z: 8 };\nconst before = await world.getFluid("overworld", position);\nif (before) {\n  const cleared = await world.setFluid("overworld", position, null);\n  console.log(cleared.previous?.id, cleared.currentBlock.id, cleared.changed);\n}'
  },
  {
    id: "events.world.fluid.set",
    category: "events",
    side: "server",
    status: "implemented",
    signature: 'events.before("world.fluid.set.before", handler) / events.after("world.fluid.set.after", handler)',
    description: "服务端流体写入的可取消事件。before 给出明确世界、维度、坐标、归一化请求 fluid、previousBlock/previous 及目标 BE 身份摘要。完整 BE NBT 留在宿主，监听器不能借该事件读取其他模组私有资料。after 给出 accepted、changed、writeInvoked 与重新读取的 currentBlock/current。凝固后 current 为 null。流体定义无法解释时保留可读 currentBlock，但 current/changed 为 null；状态捕获抛错时 currentBlock/current/changed 均为 null。",
    returns: "RegistrationHandle",
    thread: "Node 监听器 -> 非阻塞权威门禁 -> Node",
    async: "before 可取消 · 最多 20 游戏 tick",
    errors: "任一监听器取消或超时即拒绝写入。修改事件值副本不会替换命令。门禁重验包括目标和直接凝固、通知邻格，后续传播继续沿原生物理执行。after 只报告目标结果，不表示整片流体事务。",
    example: 'events.before("world.fluid.set.before", event => {\n  if (event.data.previousBlock.id === "minecraft:bedrock") {\n    event.cancel("保护基岩");\n  }\n  if (event.data.blockEntityId !== null) {\n    event.cancel("保留已有方块实体");\n  }\n});\nevents.after("world.fluid.set.after", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.writeInvoked);\n  console.log(event.data.currentBlock?.id, event.data.current?.id, event.data.reason);\n});'
  },
  {
    id: "Game.world.getBlockExtraData",
    category: "game",
    side: "both",
    signature: "Game.world.getBlockExtraData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<number>",
    description: "读取指定方块位置的 BlockSource unsigned short extraData。读取在游戏线程进行，并要求目标区块已加载。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。参数或坐标无效返回 INVALID_GAME_READ_REQUEST 或 BLOCK_POSITION_OUT_OF_RANGE，缺失维度返回 DIMENSION_NOT_FOUND，未加载区块返回 CHUNK_NOT_LOADED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst value = await Game.world.getBlockExtraData(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(value);'
  },
  {
    "id": "events.world.blockData.set",
    "category": "events",
    "side": "server",
    "status": "implemented",
    "signature": "events.before(\"world.blockData.set.before\", handler) / events.after(\"world.blockData.set.after\", handler)",
    "description": "控制同一方块的 aux 状态修改。before 提供明确维度、位置、请求值与方块/区块/方块实体身份快照。after 给出 accepted、changed、writeInvoked 与实际 current。写入进入原生邻居回调后发生异常时，after 仍报告已观察到的状态，目标已经不可读时 changed/current 为 null。",
    "returns": "RegistrationHandle",
    "thread": "Node 监听器 -> 非阻塞游戏门禁 -> Node",
    "async": "before 可取消 · 最多 20 游戏 tick",
    "errors": "任一监听器取消即拒绝该写入。目标状态或实例变化返回 BLOCK_DATA_STATE_CHANGED。监听器只能通过 event.cancel 拒绝，修改事件值副本不会替换宿主命令。",
    "example": "events.before(\"world.blockData.set.before\", event => {\n  if (event.data.position.y < 1) event.cancel(\"保留底层方块状态\");\n});\nevents.after(\"world.blockData.set.after\", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.writeInvoked);\n  if (event.data.current) console.log(event.data.current.id, event.data.current.aux);\n});"
  },
  {
    "id": "Game.world.setBlockData",
    "category": "game",
    "side": "server",
    "status": "implemented",
    "signature": "Game.world.setBlockData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockDataMutationResult>",
    "description": "在服务端只修改当前位置方块的 aux，直接选择自定义几何变体及原生状态。原生同 ID 写入保留现有方块实体、容器与 ModData，通过 flags=3 触发邻居及方块更新通知。world.blockData.set.before/after 可取消，门禁后复核目标和实例，方块实体内容的独立变化可继续保留。相同 aux 成功返回 changed=false、writeInvoked=false。原生邻居可能即时再改变该格，current 返回执行后的真实值。",
    "returns": "Promise<BlockDataMutationResult>",
    "thread": "Node -> 权威游戏 tick -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write，客户端返回 SERVER_ONLY_API。维度未创建、区块缺失或只读返回 DIMENSION_NOT_FOUND、CHUNK_NOT_LOADED 或 CHUNK_READ_ONLY。aux 超出 0..255 返回 BLOCK_DATA_OUT_OF_RANGE，格式错误返回 INVALID_BLOCK_DATA_REQUEST。等待期间区块、方块/定义、旧 aux 或方块实体实例改变返回 BLOCK_DATA_STATE_CHANGED。取消、超时、生命周期失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。原生回调抛错返回 BLOCK_DATA_NATIVE_EXCEPTION，after 保留 writeInvoked 和可读的 current，未知 current/changed 为 null。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = { x: 8, y: 64, z: 8 };\nevents.before(\"world.blockData.set.before\", event => {\n  if (event.data.previous.id === \"minecraft:bedrock\") event.cancel(\"保护基岩状态\");\n});\nconst result = await Game.world.setBlockData(connection.worldId, \"overworld\", position, 128);\nconsole.log(result.previous.aux, result.current.aux, result.changed, result.writeInvoked);"
  },
  {
    id: "Game.world.setBlockExtraData",
    category: "game",
    side: "both",
    signature: "Game.world.setBlockExtraData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockExtraDataMutationResult>",
    description: "通过原生 BlockSource::setExtraData 写入区块方块附加数据。所有模组参与可取消 before/after gate，恢复执行前复核区块实例和旧值。",
    returns: "Promise<BlockExtraDataMutationResult>",
    thread: "Node -> 游戏命令队列 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · both · world.write",
    errors: "需要 world.write。value 必须为 0..65535。before gate 最多等待 20 个游戏 tick，相关错误包括 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、CHUNK_NOT_LOADED、CHUNK_READ_ONLY、CHUNK_IDENTITY_CHANGED 和 EVENT_GATE_STATE_CHANGED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nevents.after("world.blockExtraData.set.after", event => console.log(event.data.accepted, event.data.value));\nconst result = await Game.world.setBlockExtraData(connection.worldId, "overworld", { x: 8, y: 64, z: 8 }, 1024);\nconsole.log(result.accepted, result.revision);'
  },
  {
    id: "Game.world.getHeightmap",
    category: "game",
    side: "both",
    signature: "Game.world.getHeightmap(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<number>",
    description: "直接读取 BlockSource::getHeightmap 的原生短整型结果。该值描述区块柱高度，不等于按自定义过滤条件查询最高固体方块。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。x/z 必须为范围内整数，目标柱所在区块必须加载，否则返回 BLOCK_POSITION_OUT_OF_RANGE 或 CHUNK_NOT_LOADED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst height = await Game.world.getHeightmap(connection.worldId, "overworld", 8, 8);\nconsole.log(height);'
  },
  {
    id: "Game.world.getTopSolidBlock",
    category: "game",
    side: "both",
    signature: "Game.world.getTopSolidBlock(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, includeWater: boolean, includeLeaves: boolean, options?: RequestOptions): Promise<number>",
    description: "从 y=127 向下调用原生 BlockSource::getTopSolidBlock(x,z)，按 includeWater/includeLeaves 选择计入的材质，返回原生顶部高度结果（可能为 128），无有效顶部时为 0。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。两个过滤参数都必须显式传布尔值，x/z 必须为范围内整数，目标柱区块须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst y = await Game.world.getTopSolidBlock(connection.worldId, "overworld", 8, 8, false, true);\nconsole.log(y);'
  },
  {
    id: "Game.world.getTopRainBlockPos",
    category: "game",
    side: "both",
    signature: "Game.world.getTopRainBlockPos(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<Vec3i>",
    description: "读取 BlockSource::getTopRainBlockPos 返回的挡雨方块坐标。空列保留原生 y=-1 哨兵。",
    returns: "Promise<Vec3i>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。x/z 必须为范围内整数，目标柱区块须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst position = await Game.world.getTopRainBlockPos(connection.worldId, "overworld", 8, 8);\nconsole.log(position.x, position.y, position.z);'
  },
  {
    id: "Game.world.canSeeSky",
    category: "game",
    side: "both",
    signature: "Game.world.canSeeSky(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "读取指定方块位置的 BlockSource::canSeeSky 原生结果。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。position 必须在支持的整数方块坐标范围内，目标区块须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst visible = await Game.world.canSeeSky(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(visible);'
  },
  {
    id: "Game.world.isSnowTemperature",
    category: "game",
    side: "both",
    signature: "Game.world.isSnowTemperature(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "直接调用 BlockSource::isSnowTemperature。原生按 x/z biome 柱采样，y 只接受 API 坐标范围校验，不参与判定。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载，避免缺失区块时的 ocean biome 回退结果。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst snow = await Game.world.isSnowTemperature(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(snow);'
  },
  {
    id: "Game.world.isHumidAt",
    category: "game",
    side: "both",
    signature: "Game.world.isHumidAt(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "直接调用 BlockSource::isHumidAt。原生按 x/z biome 柱采样，y 只接受 API 坐标范围校验，不参与判定。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载，避免缺失区块时的 ocean biome 回退结果。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst humid = await Game.world.isHumidAt(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(humid);'
  },
  {
    id: "Game.world.isSolidBlockingBlock",
    category: "game",
    side: "both",
    signature: "Game.world.isSolidBlockingBlock(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "读取 BlockSource 上下文下的 solid-blocking 判断，包含自定义 geometry flags。它不同于 BlockPropertiesSnapshot 中静态 BlockType 属性。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标维度和坐标必须有效，区块须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst blocks = await Game.world.isSolidBlockingBlock(connection.worldId, "overworld", { x: 8, y: 64, z: 8 });\nconsole.log(blocks);'
  },
  {
    id: "Game.world.isTopSolidBlocking",
    category: "game",
    side: "both",
    signature: "Game.world.isTopSolidBlocking(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "调用 BlockSource::isTopSolidBlocking，识别 stairs、slab、fence、snow 与自定义 geometry 的顶部支撑语义。自定义方块使用当前位置 aux 变换后的碰撞盒并集，必须完整覆盖单位方块顶面。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst position = { x: 8, y: 64, z: 8 };\nconst supportsBlock = await Game.world.isTopSolidBlocking(connection.worldId, "overworld", position);\nconst geometry = await Game.world.getBlockGeometry(connection.worldId, "overworld", position);\nconsole.log(geometry.aux, geometry.collisionBoxes, supportsBlock);\n// 支撑按当前 aux 变体计算，缩小或移开的完整立方体可返回 false。'
  },
  {
    id: "Game.world.isPositionUnderLiquid",
    category: "game",
    side: "both",
    signature: "Game.world.isPositionUnderLiquid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, liquidType: \"water\" | \"lava\", options?: RequestOptions): Promise<boolean>",
    description: "调用 BlockSource 原生液面高度查询，判断坐标是否处于指定水或熔岩液面下。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。liquidType 只接受 water 或 lava。坐标区块未加载返回 CHUNK_NOT_LOADED。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst underwater = await Game.world.isPositionUnderLiquid(connection.worldId, "overworld", { x: 8, y: 62, z: 8 }, "water");\nconsole.log(underwater);'
  },
  {
    id: "Game.world.isInWall",
    category: "game",
    side: "both",
    signature: "Game.world.isInWall(worldId: WorldId, dimensionId: DimensionId, position: Vec3, options?: RequestOptions): Promise<boolean>",
    description: "在指定世界坐标调用 BlockSource::isInWall，按原生 BlockPos 转换定位方块并考虑当前位置自定义几何。该方法不同于 EntitySnapshot.isInWall 的实体头部偏移采样。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。坐标必须为有限数且落在方块世界范围，区块须已加载。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst insideWall = await Game.world.isInWall(connection.worldId, "overworld", { x: 8.5, y: 64, z: 8.5 });\nconsole.log(insideWall);'
  },
  {
    id: "Game.player.isPositionRelevant",
    category: "game",
    side: "server",
    signature: "Game.player.isPositionRelevant(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerPositionRelevantSnapshot>",
    description: "直接调用 ServerPlayer::isPositionRelevant 判断方块位置是否位于该服务端玩家的跟踪区域。",
    returns: "Promise<PlayerPositionRelevantSnapshot>",
    thread: "Node -> 服务端游戏队列 -> Node",
    async: "异步 · server only · world.read",
    errors: "playerId 必须指向有效 ServerPlayer。维度或位置无效、玩家不在有效 region 时返回对应世界、坐标或玩家错误。",
    example: 'if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst players = await Game.world.snapshot(connection.worldId);\nif (players.playerIds[0]) {\n  const result = await Game.player.isPositionRelevant(connection.worldId, players.playerIds[0], "overworld", { x: 8, y: 64, z: 8 });\n  console.log(result.available, result.relevant);\n}'
  },
  {
    id: "Game.player.getViewBlockRadius",
    category: "game",
    side: "client",
    signature: "Game.player.getViewBlockRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerViewBlockRadiusSnapshot>",
    description: "仅对 LocalPlayer 读取原生 getViewBlockRadius 世界方块半径。该值是块数，不是 chunk 数。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerViewBlockRadiusSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "非 LocalPlayer 返回 available=false 与 null。需要 world.read 且必须连接当前世界。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst radius = await Game.player.getViewBlockRadius(connection.worldId);\nconsole.log(radius.available, radius.viewBlockRadius);'
  },
  {
    id: "Game.player.isAutoJumpEnabled",
    category: "game",
    side: "client",
    signature: "Game.player.isAutoJumpEnabled(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAutoJumpSnapshot>",
    description: "仅对 LocalPlayer 直接读取 isAutoJumpEnabled 原生输入状态。服务端及非本地 Player 返回 unavailable/null。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerAutoJumpSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "需要 world.read。没有 LocalPlayer 时返回 available=false、isAutoJumpEnabled=null。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst autoJump = await Game.player.isAutoJumpEnabled(connection.worldId);\nconsole.log(autoJump.available, autoJump.isAutoJumpEnabled);'
  },
  {
    id: "Game.player.getGameModeString",
    category: "game",
    side: "client",
    signature: "Game.player.getGameModeString(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameModeStringSnapshot>",
    description: "仅对 LocalPlayer 读取客户端原生游戏模式显示字符串，返回 flat、creative 或 survival。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerGameModeStringSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "非 LocalPlayer 返回 available=false 与 null。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst mode = await Game.player.getGameModeString(connection.worldId);\nconsole.log(mode.available, mode.gameModeString);'
  },
  {
    id: "Game.player.getMaxChunkRadius",
    category: "game",
    side: "both",
    signature: "Game.player.getMaxChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMaxChunkRadiusSnapshot>",
    description: "读取 ServerPlayer 的原生最大区块半径字段，用于解释请求区块半径与有效半径之间的服务器限制。",
    returns: "Promise<PlayerMaxChunkRadiusSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "非 ServerPlayer 返回 available=false 与 null。需要 world.read 且必须连接目标世界。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nif (world.playerIds[0]) {\n  const radius = await Game.player.getMaxChunkRadius(connection.worldId, world.playerIds[0]);\n  console.log(radius.available, radius.maxChunkRadius);\n}'
  },
  {
    id: "Game.player.supportsNamespacedContainerData",
    category: "game",
    side: "both",
    signature: "Game.player.supportsNamespacedContainerData(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerNamespacedContainerDataSnapshot>",
    description: "读取 ServerPlayer 是否协商支持 namespaced container data 扩展包。该标志决定服务端是否向玩家发送命名空间容器附加数据包。",
    returns: "Promise<PlayerNamespacedContainerDataSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "非 ServerPlayer 返回 available=false 与 null。",
    example: 'const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst world = await Game.world.snapshot(connection.worldId);\nif (world.playerIds[0]) {\n  const capability = await Game.player.supportsNamespacedContainerData(connection.worldId, world.playerIds[0]);\n  console.log(capability.available, capability.supportsNamespacedContainerData);\n}'
  }
);

apiEntries.push(
  {
    id: "Game.world.checkIsTopRainBlockPos",
    category: "game",
    side: "both",
    signature: "Game.world.checkIsTopRainBlockPos(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "比较 position 是否正好等于该 x/z 列的原生顶部挡雨位置。worldId 指定当前世界，dimensionId 显式选维度；position.y 允许 -1..127，可直接传 getTopRainBlockPos 的无阻挡列结果。options 为兼容调用选项。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "未加载目标区块返回 CHUNK_NOT_LOADED；坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。它只比较位置，不改变天气。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst top = await Game.world.getTopRainBlockPos(connection.worldId, \"overworld\", 8, 8);\nconsole.log(top, await Game.world.checkIsTopRainBlockPos(connection.worldId, \"overworld\", top));"
  },
  {
    id: "Game.world.shouldFreeze",
    category: "game",
    side: "both",
    signature: "Game.world.shouldFreeze(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, checkNeighbors: boolean, options?: RequestOptions): Promise<boolean>",
    description: "按原生 BlockSource::shouldFreeze 判断当前位置是否满足结冰条件。worldId 为当前世界，dimensionId 选维度，position 为整数方块坐标；checkNeighbors 决定是否检查水平邻居，必须显式传布尔值。options 为兼容调用选项。查询保留温度、材质、亮度与邻居规则。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "需要 world.read；不执行方块替换。checkNeighbors=true 时，中心和四个水平相邻位置所属区块都须加载，否则返回 CHUNK_NOT_LOADED。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst eligible = await Game.world.shouldFreeze(connection.worldId, \"overworld\", { x: 8, y: 64, z: 8 }, true);\nconsole.log(eligible);"
  },
  {
    id: "Game.world.shouldThaw",
    category: "game",
    side: "both",
    signature: "Game.world.shouldThaw(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, checkNeighbors: boolean, options?: RequestOptions): Promise<boolean>",
    description: "按原生 BlockSource::shouldThaw 判断当前位置是否满足解冻条件。worldId 为当前世界，dimensionId 选维度，position 为整数方块坐标；checkNeighbors 决定是否检查水平邻居，必须显式传布尔值。options 为兼容调用选项。查询保留温度、材质、亮度与邻居规则。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "需要 world.read；不执行方块替换。checkNeighbors=true 时，中心和四个水平相邻位置所属区块都须加载，否则返回 CHUNK_NOT_LOADED。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst eligible = await Game.world.shouldThaw(connection.worldId, \"overworld\", { x: 8, y: 64, z: 8 }, true);\nconsole.log(eligible);"
  },
  {
    id: "Game.player.getPreloadingProgress",
    category: "game",
    side: "client",
    signature: "Game.player.getPreloadingProgress(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPreloadingProgressSnapshot>",
    description: "读取 LocalPlayer 的原生预加载进度 float。worldId 为当前世界；playerId 省略或 null 时选本地玩家，显式字符串选稳定玩家标识。结果不夹取为百分比，不重新计算；非 LocalPlayer 返回 available=false、preloadingProgress=null。options 为兼容调用选项。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerPreloadingProgressSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "需要 world.read；玩家不存在返回 PLAYER_NOT_FOUND；客户端指定非本地玩家返回 PLAYER_TARGET_NOT_LOCAL。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst state = await Game.player.getPreloadingProgress(connection.worldId);\nconsole.log(state.available, state.preloadingProgress, state.observedOn);"
  },
  {
    id: "Game.player.getJumpRidingScale",
    category: "game",
    side: "client",
    signature: "Game.player.getJumpRidingScale(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerJumpRidingScaleSnapshot>",
    description: "读取 LocalPlayer 的原生骑乘跳跃蓄力 float。worldId 为当前世界，playerId 省略或 null 时选本地玩家；不附加骑乘条件、不夹取和重算。其他 Player 类型返回 available=false、jumpRidingScale=null。options 为兼容调用选项。 本机客户端表面方法，本地房主的 both 模组自动路由到前端，可先用 Runtime.hasClientSurface() 查询。",
    returns: "Promise<PlayerJumpRidingScaleSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · client surface · world.read",
    errors: "需要 world.read；玩家不存在返回 PLAYER_NOT_FOUND；客户端仅允许读取本地玩家。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst state = await Game.player.getJumpRidingScale(connection.worldId);\nconsole.log(state.available, state.jumpRidingScale);"
  },
  {
    id: "Game.world.setGrassColor",
    category: "game",
    side: "both",
    signature: "Game.world.setGrassColor(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, color: number, options?: RequestOptions): Promise<GrassColorWriteResult>",
    description: "写入目标 x/z 列的原生草色，并将区块标记为需要保存。worldId 指定当前世界，dimensionId 选维度，position.y 为原生变更通知锚点；color 是 0x000000..0xffffff 的 24 位 RGB，不含 alpha。options 为兼容调用选项。",
    returns: "Promise<GrassColorWriteResult>",
    thread: "Node -> 游戏命令队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "所有模组参与 world.grassColor.set.before/after。等待后复核世界代次、区块身份和旧 RGB；冲突返回 EVENT_GATE_STATE_CHANGED。返回 colorBroadcast=false，当前没有草色专用的跨端即时同步包。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nevents.before(\"world.grassColor.set.before\", event => {\n  console.log(event.data.oldColor, event.data.color);\n});\nconst result = await Game.world.setGrassColor(connection.worldId, \"overworld\", { x: 8, y: 64, z: 8 }, 0x65b84a);\nconsole.log(result.color, result.colorBroadcast);"
  },
  {
    id: "Game.player.releaseUsingItem",
    category: "game",
    side: "server",
    signature: "Game.player.releaseUsingItem(worldId: WorldId, playerId: PlayerId, options: PlayerReleaseUsingItemOptions): Promise<PlayerReleaseUsingItemResult>",
    description: "通过原生 GameMode 释放正在使用的物品，包括弓的放箭、消耗和耐久行为。worldId 为当前服务端世界，playerId 必须显式指定；options.dimensionId 指定玩家当前维度，signal/timeoutMs 为兼容字段，实际取消由 before 回调处理。空闲时返回 released=false。",
    returns: "Promise<PlayerReleaseUsingItemResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only · 可取消 · world.write",
    errors: "所有模组参与 player.itemUse.release.before/after。异步等待后复核玩家身份、维度、使用会话、物品/NBT、背包与权限；允许自然倒计时减少。客户端返回 SERVER_ONLY_API。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nif (world.playerIds[0]) {\n  const result = await Game.player.releaseUsingItem(connection.worldId, world.playerIds[0], { dimensionId: \"overworld\" });\n  console.log(result.released, result.previous, result.current);\n}"
  }
);

apiEntries.push(
  {
    id: "Game.world.getBrightness",
    category: "game",
    side: "both",
    signature: "Game.world.getBrightness(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, options?: RequestOptions): Promise<number>",
    description: "直接读取指定位置的原生光照层 nibble，返回 0..15。worldId 为当前世界，dimensionId 明确维度，position 为整数方块坐标；layer 为 sky（天光）或 block（方块光）。options 为兼容调用选项。只要求目标区块加载，不使用 getLighting 中的相邻区块回退值。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "未加载目标区块返回 CHUNK_NOT_LOADED；非法层名或坐标被拒绝。该值是指定存储层数据，不代表最终渲染亮度。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst sky = await Game.world.getBrightness(connection.worldId, \"overworld\", { x: 8, y: 64, z: 8 }, \"sky\");\nconst block = await Game.world.getBrightness(connection.worldId, \"overworld\", { x: 8, y: 64, z: 8 }, \"block\");\nconsole.log(sky, block);"
  },
  {
    id: "Game.world.setBrightness",
    category: "game",
    side: "both",
    signature: "Game.world.setBrightness(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, value: number, options?: RequestOptions): Promise<BrightnessWriteResult>",
    description: "直接写入原生 sky/block 光照层存储值并标记保存。worldId 指定当前世界，dimensionId 选维度，position 为整数方块坐标，layer 选光照层，value 是 0..15 的整数，options 为兼容调用选项。保留原生直接存储语义，Nether 的 sky 层也可显式读写。",
    returns: "Promise<BrightnessWriteResult>",
    thread: "Node -> 游戏命令队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "所有模组参与 world.brightness.set.before/after，等待后复核区块身份和旧层值。结果 propagated=false、mayBeRecalculated=true、lightBroadcast=false，表示未执行光传播、后续原生重算可能覆盖、无专用即时跨端同步包。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await Game.world.setBrightness(connection.worldId, \"overworld\", position, \"block\", 12);\nconsole.log(result.value, result.propagated, result.mayBeRecalculated, result.lightBroadcast);\nconsole.log(await Game.world.getBrightness(connection.worldId, \"overworld\", position, \"block\"));"
  }
);

apiEntries.push(
  {
    id: "Game.player.setRespawnPoint",
    category: "game",
    side: "server",
    signature: "Game.player.setRespawnPoint(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerRespawnPointMutationResult>",
    description: "设置玩家原生个人复活点存储字段。worldId 指定当前服务端世界，playerId 必须显式指定，dimensionId 为保存的复活维度，position 为整数位置，options 为兼容调用选项。先设置维度，再调用 setRespawnPosition 触发保存和预加载。负 y 保留原生“未设置个人坐标”语义。",
    returns: "Promise<PlayerRespawnPointMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · server only · 可取消 · world.write",
    errors: "通过 player.respawnPoint.set.before/after 派发。等待后复核玩家身份、当前维度、旧复活字段、床/睡眠状态和权限。坐标会校验原生预加载的 float/int 转换和半径加减溢出。保留后续原生死亡/床检查规则，不保证实际复活落点。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nif (world.playerIds[0]) {\n  const result = await Game.player.setRespawnPoint(connection.worldId, world.playerIds[0], \"overworld\", { x: 0, y: 64, z: 0 });\n  console.log(result.current.storedPosition, result.spawnPositionSent);\n  // 原生同步包只包含坐标；current 描述已保存字段。\n}"
  }
);

apiEntries.push(
  {
    id: "Game.world.updateNeighborsAt",
    category: "game",
    side: "server",
    signature: "Game.world.updateNeighborsAt(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldNeighborsUpdateResult>",
    description: "调用原生 BlockSource::updateNeighborsAt，通知有效相邻方块。worldId 选当前世界，dimensionId 选维度，position 是通知中心。等待前置回调后复核中心和各有效邻格的方块状态与区块身份。",
    returns: "Promise<WorldNeighborsUpdateResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "中心和有效邻格必须位于已加载的可写区块。world.neighbors.update.before 可取消。回执表示已调用原生通知，具体回调由相邻方块决定。通用 options 为兼容字段。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = mcpe.world(connection.worldId);\nconst result = await world.updateNeighborsAt(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(result.dimensionId, result.accepted);"
  },
  {
    id: "Game.world.markChunkUnsaved",
    category: "game",
    side: "server",
    signature: "Game.world.markChunkUnsaved(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<WorldChunkMarkUnsavedResult>",
    description: "将方块列 x/z 所属的已加载区块标记为待保存。原生保存流程随后处理地形、实体、方块实体、额外数据、生物群系状态和计划 tick。x/z 是方块列整数，负坐标换算区块格时向下取整。",
    returns: "Promise<WorldChunkMarkUnsavedResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "world.chunk.markUnsaved.before 可取消。若区块卸载、只读或等待期间被替换，操作拒绝。回执确认已标记，实际写盘由游戏保存流程执行。通用 options 为兼容字段。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = mcpe.world(connection.worldId);\nconst marked = await world.markChunkUnsaved(\"overworld\", -1, -17);\nconsole.log(marked.chunkPosition, marked.markedUnsaved);"
  },
  {
    id: "Game.player.setGlobalPermissions",
    category: "game",
    side: "server",
    signature: "Game.player.setGlobalPermissions(worldId: WorldId, playerId: PlayerId, globalLevel: number, options?: RequestOptions): Promise<PlayerGlobalPermissionsMutationResult>",
    description: "修改指定玩家在当前会话中的原生全局权限数值。playerId 必填，接受玩家名或十进制唯一 ID。globalLevel 为原生 signed int32。远端玩家实际值变化时会发送 AdventureSettingsPacket。原生玩家存档只持久化个人权限。",
    returns: "Promise<PlayerGlobalPermissionsMutationResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "player.permissions.global.set.before 可取消。等待后复核玩家身份、连接、维度、权限、能力与 AdventureSettings。相同值返回 changed=false。通用 options 为兼容字段。",
    example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = await Game.world.snapshot(connection.worldId);\nconst playerId = world.playerIds[0];\nif (playerId) {\n  const { globalLevel } = await Game.player.getPermissions(connection.worldId, playerId);\n  const result = await Game.player.setGlobalPermissions(connection.worldId, playerId, globalLevel);\n  console.log(result.current.globalLevel, result.changed, result.adventureSettingsSent);\n}"
  }
);

apiEntries.push(
{
  id: "Game.player.swapInventorySlots",
  category: "game",
  side: "server",
  signature: "Game.player.swapInventorySlots(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, firstSlot: number, secondSlot: number, options?: RequestOptions): Promise<PlayerInventorySwapMutationResult>; Player.swapInventorySlots(dimensionId, firstSlot, secondSlot, options?)",
  description: "交换指定玩家的两个逻辑背包槽。worldId 为当前世界，playerId 必须为非空玩家名或十进制唯一 ID，dimensionId 必须与玩家当前维度一致。firstSlot 与 secondSlot 为 0..44 整数，0..8 按当前热栏链接解析，9..44 直接定位物理背包槽。交换物品时保留 typed NBT，热栏链接保持原值。两个逻辑槽解析到同一物理槽，或两端指向同一物品对象时，成功返回 changed=false。",
  returns: "Promise<PlayerInventorySwapMutationResult>，包含逻辑槽与物理槽、changed、inventorySent、equipmentSent、previous/current。快照含 firstItem/secondItem、完整 hotbar、物品使用及容器代数、gameType 和权限等级。",
  thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
  async: "异步 · 可取消 · world.write",
  errors: "player.inventory.slots.swap.before/after 对所有模组派发，20 游戏 tick 超时默认拒绝。玩家需存活、区域有效且没有使用物品。未链接热栏槽返回 INVENTORY_HOTBAR_SLOT_UNLINKED，映射无效返回 INVENTORY_HOTBAR_MAPPING_INVALID，正在使用物品返回 PLAYER_USING_ITEM，缺少同步发送器返回 PLAYER_EQUIPMENT_SYNC_UNAVAILABLE。恢复时复核玩家/连接/维度、背包对象、两端物品、热栏、会话/容器代数与权限，变化返回 EVENT_GATE_STATE_CHANGED。实际交换后发送背包与包含完整 userData 的 MobEquipmentPacket；未变化时两个发送标志均为 false。options 仅接受 signal 与有限非负 timeoutMs，作为兼容字段接收，未知字段拒绝。 背包历史物品未解析时返回 CONTAINER_ITEMS_UNRESOLVED，原始 Inventory 保存并等待兼容定义恢复。",
  example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (!playerId) throw new Error(\"PLAYER_NOT_FOUND\");\nconst player = mcpe.world(connection.worldId).player(playerId);\nconst state = await player.get();\nif (!state) throw new Error(\"PLAYER_NOT_FOUND\");\n// 物理槽 9、10 不依赖当前热栏是否已链接。\nconst swapped = await player.swapInventorySlots(state.dimensionId, 9, 10);\nconsole.log(swapped.firstInventorySlot, swapped.secondInventorySlot);\nconsole.log(swapped.changed, swapped.inventorySent, swapped.equipmentSent);\nconsole.log(swapped.current.firstItem?.id, swapped.current.secondItem?.id);"
},
{
  id: "Game.player.setRequestedChunkRadius",
  category: "game",
  side: "server",
  signature: "Game.player.setRequestedChunkRadius(worldId: WorldId, playerId: PlayerId, radius: number, options?: RequestOptions): Promise<PlayerChunkRadiusMutationResult>; Player.setRequestedChunkRadius(radius, options?)",
  description: "修改显式指定的 ServerPlayer 原生请求区块半径，需 world.write。radius 为 signed int32，按原值写入 requestedChunkRadius。原生有效半径由 calculateNewChunkRadius 决定：请求大于 mMaxChunkRadius 时取 mMaxChunkRadius，否则取 max(4, request)。宿主仅额外拒绝实际半径或预加载坐标计算不安全的情况。成功调用原生 setter 更新 chunkSource 并发送 ChunkRadiusUpdatedPacket，后续客户端请求仍可能覆盖本次设置。",
  returns: "Promise<PlayerChunkRadiusMutationResult>，包含 requestedChunkRadius、chunkRadiusPacketSent:true、previous/current 与标准执行元数据。前后快照含原始请求、服务端有效 chunkRadius、maxChunkRadius、原生数字 dimensionId、sourceRadiusBlocks、世界/区域/spawn 状态和权限。",
  thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
  async: "异步 · 可取消 · world.write",
  errors: "player.chunkRadius.requested.set.before/after 对所有模组派发，20 游戏 tick 超时默认拒绝。非 ServerPlayer 返回 PLAYER_NOT_SERVER_PLAYER，无发送器返回 PLAYER_CHUNK_RADIUS_SYNC_UNAVAILABLE，半径算术不安全返回 PLAYER_CHUNK_RADIUS_OUT_OF_RANGE；恢复时复核玩家与连接及完整旧状态。chunkRadiusPacketSent 表示已提交发送。原生客户端收到包后先加 2 再调用 setChunkRadius，两端 getChunkRadius 不保证相同；sourceRadiusBlocks 是块半径。options 只允许 signal 与有限非负 timeoutMs，作为兼容字段接收，未知字段拒绝。",
  example: "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (!playerId) throw new Error(\"PLAYER_NOT_FOUND\");\nconst result = await Game.player.setRequestedChunkRadius(\n  connection.worldId, playerId, 8\n);\nconsole.log(result.requestedChunkRadius, result.current.chunkRadius);\nconsole.log(result.current.maxChunkRadius, result.current.sourceRadiusBlocks);\nconsole.log(result.chunkRadiusPacketSent);\nconst player = mcpe.world(connection.worldId).player(playerId);\nconst readback = await player.getRequestedChunkRadius();\nconsole.log(readback.available, readback.requestedChunkRadius);"
}
);

apiEntries.push(
  {
    id: "Game.registry.registerBiome",
    category: "game",
    side: "server",
    signature: "Game.registry.registerBiome(definition: BiomeRegistryDefinition): Promise<RegistryResult>",
    description: "在模组启动注册阶段登记命名空间生物群系。definition.id 使用当前模组命名空间，name 为可选显示名称，data 包含温度、降水、雪量、叶色、水色和地形属性。注册后可用 setBiome 应用于已加载区块列。",
    returns: "Promise<RegistryResult>",
    thread: "Node -> 宿主注册表 -> 资源加载时物化",
    async: "异步 · registry.biome",
    errors: "注册表冻结、ID 冲突、命名空间不匹配或数据字段非法时拒绝。客户端和托管世界两端都须加载一致定义。普通地形生成仍使用原版生物群系分布。",
    example: "// 当前模组的 mod.json 使用 id \"example\"，并声明 registry.biome。\nconst biome = await Game.registry.registerBiome({\n  id: \"example:glacial_valley\",\n  name: \"冰川谷\",\n  data: {\n    temperature: 0.1, downfall: 0.85, rain: true,\n    foliageColor: 0x73b6ae, waterColor: 0xff43859b,\n    snowAccumulationMin: 0, snowAccumulationMax: 0.75,\n  },\n});\nconsole.log(biome.id, biome.revision);"
  },
  {
    id: "Game.world.setBiome",
    category: "game",
    side: "server",
    signature: "Game.world.setBiome(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, biomeId: BiomeIdentifier, options?: RequestOptions): Promise<WorldBiomeSetResult>",
    description: "设置整个 x/z 列的生物群系。worldId 选当前世界，dimensionId 选维度，position 是整数方块位置，biomeId 使用已注册的命名空间 ID。实际变化会重算列草色、标记保存，并向跟踪该位置的客户端提交同步。",
    returns: "Promise<WorldBiomeSetResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "world.biome.set.before 可取消。区块卸载、只读、身份变化、旧列状态不符或目标群系未注册时拒绝。相同群系返回 changed=false，并保留旧草色。通用 options 为兼容字段。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId || !(await Runtime.isServer())) throw new Error(\"SERVER_WORLD_REQUIRED\");\nconst world = mcpe.world(connection.worldId);\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await world.setBiome(\"overworld\", position, \"minecraft:plains\");\nconsole.log(result.previousBiomeId, result.biomeId, result.changed);\nconsole.log((await world.getBiome(\"overworld\", position)).rainEnabled);"
  }
);

apiEntries.push(
  {
    id: "Game.registry.getBiomeDefinition",
    category: "game",
    side: "both",
    signature: "Game.registry.getBiomeDefinition(resourceId: BiomeIdentifier, options?: RequestOptions): Promise<BiomeDefinitionSnapshot>",
    description: "读取已物化生物群系的气候、颜色、原生地形参数与当前积雪状态。resourceId 可以使用规范 ID 或原版兼容别名，结果中的 id 始终为规范 ID。options 为通用兼容选项。",
    returns: "Promise<BiomeDefinitionSnapshot>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · registry.read",
    errors: "要求连接世界。ID 不存在时返回 BIOME_NOT_FOUND。需要位置对应的列草色时，使用 Game.world.getBiome。",
    example: "const definition = await Game.registry.getBiomeDefinition(\"minecraft:plains\");\nconsole.log(definition.id, definition.temperature, definition.foliageColor, definition.observedOn);"
  },
  {
    id: "Game.registry.listBiomes",
    category: "game",
    side: "both",
    signature: "Game.registry.listBiomes(options?: RequestOptions): Promise<readonly BiomeDefinitionSnapshot[]>",
    description: "枚举当前世界中已物化的原版和模组生物群系，按规范 ID 排序。返回游戏线程构造的值副本，每项都有执行端和权威标志。options 为通用兼容选项。",
    returns: "Promise<readonly BiomeDefinitionSnapshot[]>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · registry.read",
    errors: "要求连接世界且声明 registry.read。别名映射到相同的规范条目。",
    example: "const definitions = await mcpe.registry.listBiomes();\nconsole.log(definitions.map(biome => `${biome.id} (${biome.name})`));"
  }
);

apiEntries.push(
  {
    id: "Game.registry.registerCustom(attribute)", category: "registry", side: "server",
    signature: 'Game.registry.registerCustom("attribute", definition: AttributeRegistryDefinition): Promise<RegistryResult>',
    description: "注册当前模组命名空间内的原生属性。data.min/default/max 必填且为有限 float，满足 min <= default <= max。clientSyncable 与 persistent 默认 true。entityTypes 精确匹配原版命名空间类型或自定义实体 ID，省略或空数组时只显式附加。属性定义先于效果物化，效果 modifier 可引用它。所有 Entity 共用原生属性表，包含物品、载具、投射物、Mob 和 Player。",
    returns: "Promise<RegistryResult>", thread: "Node 注册阶段 -> 原生内容初始化", async: "异步 · server only · registry.attribute",
    errors: "需要 registry.attribute，未知权限声明会按现有清单规则拒绝。非法范围、类型列表或字段返回 ATTRIBUTE_INVALID_RANGE、ATTRIBUTE_INVALID_ENTITY_TYPES 或 ATTRIBUTE_INVALID_DEFINITION，冻结后返回 REGISTRY_FROZEN。缺定义的存档记录保留为未激活状态，重新安装后恢复。clientSyncable=true 的联机服务器要求 bit 15 协商，目录确认后才继续登录。",
    example: 'const { Game } = require("@mcpe/api");\nawait Game.registry.registerCustom("attribute", {\n  id: "example:energy", name: "能量",\n  data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player", "minecraft:arrow"] }\n});\n// mod.json 声明 registry.attribute，读取/修改另声明 world.read/world.write。',
  },
  {
    id: "mcpe.Registry.registerCustom(attribute)", category: "oop", side: "server",
    signature: 'mcpe.registry.registerCustom("attribute", definition: AttributeRegistryDefinition): Promise<RegistryResult>',
    description: "通过面向对象 registry 注册原生属性。定义拥有稳定原生资源生命周期，模组停止后隐藏查找并保留仍被实体或效果引用的对象。persistent=false 时重启使用定义初值，clientSyncable=false 时属性只存在于服务端。",
    returns: "Promise<RegistryResult>", thread: "Node 注册阶段 -> 原生内容初始化", async: "异步 · registry.attribute",
    errors: "复用 Game.registry.registerCustom(attribute) 的命名空间、注册阶段和数值校验错误。",
    example: 'const { mcpe } = require("@mcpe/api");\nawait mcpe.registry.registerCustom("attribute", {\n  id: "example:heat",\n  data: { min: -20, default: 0, max: 200, clientSyncable: false, persistent: false }\n});',
  },
  {
    id: "Game.entity.attachAttribute", category: "game", side: "server",
    signature: "Game.entity.attachAttribute(worldId, entityId, dimensionId, name, options?): Promise<EntityAttributeLifecycleResult>",
    description: "向任意 Entity 附加已注册的自定义属性，初始值使用定义 default。已附加时 attached=false，保持已有状态。移除后重新附加会解除持久移除记录，未激活记录存在且有效时恢复其值。",
    returns: "Promise<EntityAttributeLifecycleResult>，previous/current.attribute 为完整属性快照或 null，attached 表示实际新增。",
    thread: "Node -> 游戏线程与可取消 gate -> Node", async: "异步 · server only · world.write",
    errors: "需要 world.write，示例还需 registry.attribute/world.read。实体必须在显式维度中可用，属性必须是已注册自定义定义。恢复门禁时复核实体实例、属性附加代次和旧快照。错误包括 ATTRIBUTE_NOT_FOUND、ATTRIBUTE_ATTACH_FAILED、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH、EVENT_GATE_STATE_CHANGED。",
    example: 'const { Game, events } = require("@mcpe/api");\nawait Game.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100 } });\nevents.once("player.join", async event => {\n  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });\n  if (target) console.log(await Game.entity.attachAttribute(event.worldId, target.id, target.dimensionId, "example:energy"));\n});',
  },
  {
    id: "Game.entity.removeAttribute", category: "game", side: "server",
    signature: "Game.entity.removeAttribute(worldId, entityId, dimensionId, name, options?): Promise<EntityAttributeLifecycleResult>",
    description: "移除已附加的自定义属性或保留的未激活存档记录，同时清理修饰器和原生 dirty/listener 引用。内建属性不可移除。持久属性写入移除记录，世界重载后不会由 entityTypes 再自动附加，显式 attachAttribute 可恢复附加。",
    returns: "Promise<EntityAttributeLifecycleResult>，removed 为实际移除标志，current.attribute 在移除后为 null。",
    thread: "Node -> 游戏线程与可取消 gate -> Node", async: "异步 · server only · world.write",
    errors: "缺失项成功返回 removed=false，内建属性返回 ATTRIBUTE_NOT_FOUND。其余沿用实体、权限、维度及门禁复核错误，20 游戏 tick 超时默认拒绝。",
    example: 'const { Game, events } = require("@mcpe/api");\nawait Game.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] } });\nevents.once("player.join", async event => {\n  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });\n  if (target) console.log((await Game.entity.removeAttribute(event.worldId, target.id, target.dimensionId, "example:energy")).removed);\n});',
  },
  {
    id: "Game.entity.setAttributeRange", category: "game", side: "server",
    signature: "Game.entity.setAttributeRange(worldId, entityId, dimensionId, name, range: EntityAttributeRange, options?): Promise<EntityAttributeLifecycleResult>",
    description: "修改已附加属性的 min/default/max 默认基值，按现有 modifier 重算上下界，再保留并裁剪实际 current。default 是后续原生 modifier 计算使用的基值。可用于内建和自定义属性，原生 health 保留整数范围及 delegate。计算溢出或 delegate 拒绝时保持旧值。",
    returns: "Promise<EntityAttributeLifecycleResult>，previous/current.attribute 提供修改前后完整状态。",
    thread: "Node -> 游戏线程与可取消 gate -> Node", async: "异步 · server only · world.write",
    errors: "三个值转 float 后须有限且 min <= default <= max。非法请求、modifier 溢出、delegate 拒绝分别返回 INVALID_ENTITY_ATTRIBUTE_REQUEST、ATTRIBUTE_RANGE_CALCULATION_OVERFLOW、ATTRIBUTE_RANGE_REJECTED，health 越界返回 ENTITY_HEALTH_OUT_OF_RANGE。",
    example: 'const { Game, events } = require("@mcpe/api");\nawait Game.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] } });\nevents.once("player.join", async event => {\n  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });\n  if (target) {\n    const result = await Game.entity.setAttributeRange(event.worldId, target.id, target.dimensionId, "example:energy", { min: 0, default: 30, max: 40 });\n    console.log(result.previous?.current, result.current.attribute?.current);\n  }\n});',
  },
  {
    id: "mcpe.Entity.attachAttribute", category: "oop", side: "server",
    signature: "entity.attachAttribute(dimensionId, name, options?): Promise<EntityAttributeLifecycleResult>",
    description: "向 Entity 值句柄附加自定义属性，Player 也继承此方法。原生属性表由 Entity 持有，Mob/Player 继续使用同一张表。",
    returns: "Promise<EntityAttributeLifecycleResult>", thread: "Node -> 游戏线程与 gate -> Node", async: "异步 · world.write",
    errors: "沿用 Game.entity.attachAttribute 的定义、实例、维度与门禁错误。",
    example: 'const { mcpe, events } = require("@mcpe/api");\nawait mcpe.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100 } });\nevents.once("player.join", async event => {\n  const world = mcpe.world(event.worldId);\n  const [target] = await world.queryEntities({ type: "minecraft:player", limit: 1 });\n  if (target) console.log((await world.entity(target.id).attachAttribute(target.dimensionId, "example:energy")).attached);\n});',
  },
  {
    id: "mcpe.Entity.removeAttribute", category: "oop", side: "server",
    signature: "entity.removeAttribute(dimensionId, name, options?): Promise<EntityAttributeLifecycleResult>",
    description: "移除值句柄绑定实体的自定义属性及未激活存档记录，保留持久移除标记。",
    returns: "Promise<EntityAttributeLifecycleResult>", thread: "Node -> 游戏线程与 gate -> Node", async: "异步 · world.write",
    errors: "沿用 Game.entity.removeAttribute，缺失项返回 removed=false，内建属性拒绝。",
    example: 'const { mcpe, events } = require("@mcpe/api");\nawait mcpe.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] } });\nevents.once("player.join", async event => {\n  const world = mcpe.world(event.worldId);\n  const [target] = await world.queryEntities({ type: "minecraft:player", limit: 1 });\n  if (target) console.log((await world.entity(target.id).removeAttribute(target.dimensionId, "example:energy")).removed);\n});',
  },
  {
    id: "mcpe.Entity.setAttributeRange", category: "oop", side: "server",
    signature: "entity.setAttributeRange(dimensionId, name, range, options?): Promise<EntityAttributeLifecycleResult>",
    description: "更新已附加属性的默认基值，按 modifier 重算范围并保留/裁剪 current。恢复门禁时核对实体实例、属性代次、默认基值和完整快照。",
    returns: "Promise<EntityAttributeLifecycleResult>", thread: "Node -> 游戏线程与 gate -> Node", async: "异步 · world.write",
    errors: "沿用 Game.entity.setAttributeRange，modifier 计算溢出、范围非法或 delegate 拒绝均保持原状态。",
    example: 'const { mcpe, events } = require("@mcpe/api");\nawait mcpe.registry.registerCustom("attribute", { id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] } });\nevents.once("player.join", async event => {\n  const world = mcpe.world(event.worldId);\n  const [target] = await world.queryEntities({ type: "minecraft:player", limit: 1 });\n  if (target) {\n    const result = await world.entity(target.id).setAttributeRange(target.dimensionId, "example:energy", { min: 0, default: 30, max: 40 });\n    console.log(result.current.attribute?.current);\n  }\n});',
  },
  {
    id: "events.entityAttributeLifecycle", category: "events", side: "server",
    signature: 'events.before("entity.attribute.attach.before" | "entity.attribute.remove.before" | "entity.attribute.range.set.before", listener)',
    description: "在自定义属性附加、移除和范围变更前观察请求，before 含 previous、三个 defaultValues 和 current.attribute，范围修改另含 range。任一模组取消即拒绝，20 游戏 tick 超时拒绝。after 提供 accepted、attached、removed、current.attribute 或失败 reason。",
    returns: "Subscription", thread: "游戏线程 -> Node -> 游戏线程", async: "同步注册 · 异步 gate",
    errors: "实体或属性实例被替换、旧状态或附加代次改变时拒绝旧请求。同 ID 属性移除后重加也会拒绝。",
    example: 'const { events } = require("@mcpe/api");\nevents.before("entity.attribute.remove.before", event => {\n  if (event.data.attribute === "example:protected") event.cancel("protected-attribute");\n});\nevents.before("entity.attribute.range.set.before", event => {\n  if (event.data.range && event.data.range.max > 1000) event.cancel("range-limit");\n});\nevents.after("entity.attribute.attach.after", event => console.log(event.data.accepted, event.data.attached, event.data.current?.attribute?.current));',
  }
);

apiEntries.push(
  {
    id: "mcpe.World.getDefaultGameType",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.getDefaultGameType(options?: RequestOptions): Promise<WorldDefaultGameType>",
    description: "读取 LevelData 中持久化的世界默认模式，值为 survival 或 creative。在线玩家个人模式仍由各自 Player.setGameType 管理。",
    returns: "Promise<WorldDefaultGameType>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。客户端调用返回 SERVER_ONLY_API。存档数据不可用返回 WORLD_DATA_UNAVAILABLE，存档模式无法识别返回 WORLD_GAME_TYPE_UNKNOWN。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst mode = await world.getDefaultGameType();\nconsole.log(mode);"
  },
  {
    id: "mcpe.World.setDefaultGameType",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setDefaultGameType(gameType: WorldDefaultGameType, options?: RequestOptions): Promise<WorldDefaultGameTypeResult>",
    description: "更新并持久化 LevelData.GameType。保留原版创造标记和新玩家默认/个人模式优先顺序，已在线玩家由 Player.setGameType 单独设置。所有已加载模组可观察并取消，20 个游戏 tick 超时拒绝。",
    returns: "Promise<WorldDefaultGameTypeResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。gameType 非 survival/creative 返回 INVALID_WORLD_GAME_TYPE，存档不可用返回 WORLD_DATA_UNAVAILABLE，应用期间旧值变化返回 WORLD_GAME_TYPE_CHANGED，保存失败返回 WORLD_GAME_TYPE_SAVE_FAILED 并恢复旧值。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await world.setDefaultGameType(\"creative\");\nconsole.log(result.current.gameType);\n"
  },
  {
    id: "mcpe.World.getForceGameType",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.getForceGameType(options?: RequestOptions): Promise<boolean>",
    description: "读取 LevelData.ForceGameType 持久化开关。",
    returns: "Promise<boolean>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。客户端调用返回 SERVER_ONLY_API。LevelData 不可用返回 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() === \"server\") {\n  console.log(await world.getForceGameType());\n}"
  },
  {
    id: "mcpe.World.setForceGameType",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setForceGameType(enabled: boolean, options?: RequestOptions): Promise<WorldForceGameTypeResult>",
    description: "保存 LevelData.ForceGameType。仅新建远程玩家时将其个人模式覆盖为世界默认模式，已有在线玩家不变。显式启动强制选项可覆盖存档值。所有已加载模组可拦截，20 个游戏 tick 超时拒绝。",
    returns: "Promise<WorldForceGameTypeResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。布尔值无效返回 INVALID_FORCE_GAME_TYPE，旧值变化返回 FORCE_GAME_TYPE_CHANGED，存档写入失败返回 FORCE_GAME_TYPE_SAVE_FAILED，数据不可用返回 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() === \"server\") {\n  await world.setForceGameType(true);\n}"
  },
  {
    id: "mcpe.World.getAdventureSettings",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getAdventureSettings(options?: RequestOptions): Promise<AdventureSettings>",
    description: "读取当前 Level AdventureSettings 的五项布尔值副本。客户端读取连接世界的本地状态。",
    returns: "Promise<AdventureSettings>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。客户端须连接世界。世界不存在或不可用返回 WORLD_NOT_FOUND/WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst settings = await world.getAdventureSettings();\nconsole.log(settings.noPvP, settings.autoJump);\n"
  },
  {
    id: "mcpe.World.setAdventureSettings",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setAdventureSettings(settings: AdventureSettingsUpdate, options?: RequestOptions): Promise<AdventureSettingsMutationResult>",
    description: "更新 Level 的 noPvP、noPvM、noMvP、immutableWorld 或 autoJump 布尔字段。运行期设置不持久化，成功后向已握手玩家分别发送 AdventureSettingsPacket。所有已加载模组可取消，20 个游戏 tick 超时拒绝。",
    returns: "Promise<AdventureSettingsMutationResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。空对象、未知字段或非布尔值返回 INVALID_ADVENTURE_SETTINGS，gate 后字段旧值变化返回 ADVENTURE_SETTINGS_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() === \"server\") {\n  const result = await world.setAdventureSettings({ noPvP: true, autoJump: false });\n  console.log(result.current.noPvP, result.packetCount);\n}"
  },
  {
    id: "mcpe.World.getName",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.getName(options?: RequestOptions): Promise<string>",
    description: "读取 LevelData.LevelName 显示名称，不读取 worldId 或局域网发现名称。",
    returns: "Promise<string>",
    thread: "服务端游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。客户端调用返回 SERVER_ONLY_API。LevelData 不可用返回 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() === \"server\") {\n  console.log(await world.getName());\n}"
  },
  {
    id: "mcpe.World.setName",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setName(name: string, options?: RequestOptions): Promise<WorldNameResult>",
    description: "持久化更新 LevelData.LevelName，不改变 worldId 或局域网发现名称。名称按输入保存，UTF-8 最多 32767 字节，ASCII trim 后非空，拒绝控制字符及 Unicode 行/段分隔符。levelname.txt 是尽力更新的可读副本。",
    returns: "Promise<WorldNameResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。无效名称返回 INVALID_WORLD_NAME，gate 后名称变化返回 WORLD_NAME_CHANGED，level.dat 写入失败返回 WORLD_NAME_SAVE_FAILED 并恢复旧内存名称，存档不可用返回 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() === \"server\") {\n  const result = await world.setName(\"我的模组世界\");\n  console.log(result.current.name);\n}"
  },
  {
    id: "mcpe.World.snapshot",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.snapshot(options?: RequestOptions): Promise<WorldSnapshot>",
    description: "服务端读取权威世界数据，客户端读取当前连接世界的本地可见副本。当前宿主返回 worldId、tick、revision、playerIds、observedOn 和 authoritative。revision 是宿主请求序列，不是存档版本或远程确认版本。",
    returns: "Promise<WorldSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界关闭时以 WORLD_CLOSED 结束。调用方取消和超时选项当前不由普通宿主请求处理。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await world.snapshot();\nconsole.log(snapshot.tick, snapshot.revision, snapshot.observedOn, snapshot.authoritative);"
  },
  {
    id: "mcpe.World.seed",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.seed(options?: RequestOptions): Promise<number>",
    description: "在游戏线程读取 Level::getSeed() 并返回无符号世界种子的数值副本。",
    returns: "Promise<number>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界未连接或关闭时返回 WORLD_NOT_AVAILABLE，worldId 不匹配时返回 WORLD_NOT_FOUND。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst seed = await world.seed();\nconsole.log(seed);"
  },
  {
    id: "mcpe.World.time",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.time(options?: RequestOptions): Promise<number>",
    description: "读取 0.15.10 世界时间 tick。该方法只返回游戏线程复制出的数值，适用于服务端和当前连接世界的客户端副本。",
    returns: "Promise<number>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst time = await world.time();"
  },
  {
    id: "mcpe.World.difficulty",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.difficulty(options?: RequestOptions): Promise<\"peaceful\" | \"easy\" | \"normal\" | \"hard\">",
    description: "读取游戏线程中的世界难度。返回值来自 Level::getDifficulty，客户端返回当前连接世界的本地副本。",
    returns: "Promise<\"peaceful\" | \"easy\" | \"normal\" | \"hard\">",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst difficulty = await world.difficulty();"
  },
  {
    id: "mcpe.World.setDifficulty",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setDifficulty(difficulty: \"peaceful\" | \"easy\" | \"normal\" | \"hard\", options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端游戏线程调用 Level::setDifficulty 设置世界难度。宿主已接入，结果返回 accepted、worldId、tick、revision、executedOn 和 authoritative。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端请求返回 SERVER_ONLY_API，非法难度返回 INVALID_DIFFICULTY，世界关闭时返回 WORLD_CLOSED。命令队列容量不设上限。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst side = await Runtime.side();\nif (side === \"server\") {\n  const result = await world.setDifficulty(\"hard\");\n  console.log(result.executedOn, result.authoritative);\n}"
  },
  {
    id: "mcpe.World.spawnPosition",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.spawnPosition(options?: RequestOptions): Promise<Vec3i>",
    description: "在游戏线程读取 Level::getDefaultSpawn 的出生点副本，不传递 LevelData 或 BlockPos 指针。",
    returns: "Promise<Vec3i>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。世界不存在或关闭时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。客户端只能读取当前连接世界的出生点副本。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst spawn = await world.spawnPosition();"
  },
  {
    id: "mcpe.World.getDayCycleActive",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getDayCycleActive(options?: RequestOptions): Promise<boolean>",
    description: "在游戏线程读取 Level::isDayCycleActive 的当前值副本。客户端读取连接世界的本地可见状态，返回值不代表远程服务端确认。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。客户端必须处于已连接世界。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst active = await world.getDayCycleActive();\nconsole.log(active);"
  },
  {
    id: "mcpe.World.setDayCycleActive",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setDayCycleActive(active: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端游戏 tick 调用 Level::setDayCycleActive。active 为 true 时启用昼夜循环，为 false 时停止循环并保留当前时间。服务端通过 SetTimePacket 同步时间与循环状态。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst side = await Runtime.side();\nif (side === \"server\") {\n  const result = await world.setDayCycleActive(false);\n  console.log(result.authoritative);\n}"
  },
  {
    id: "mcpe.World.getSpawnEntities",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getSpawnEntities(options?: RequestOptions): Promise<boolean>",
    description: "读取 Level::getSpawnEntities 当前运行期的实体生成开关。该值属于活动 Level 状态，不代表存档中的自然生物生成设置。客户端读取连接世界的本地副本。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。客户端必须处于已连接世界。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst enabled = await world.getSpawnEntities();\nconsole.log(enabled);"
  },
  {
    id: "mcpe.World.setSpawnEntities",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setSpawnEntities(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端游戏 tick 设置 Level 运行期实体生成开关。此设置不写入存档。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst side = await Runtime.side();\nif (side === \"server\") {\n  await world.setSpawnEntities(false);\n}"
  },
  {
    id: "mcpe.World.getNaturalMobSpawning",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.getNaturalMobSpawning(options?: RequestOptions): Promise<boolean>",
    description: "在服务端读取 LevelData::getSpawnMobs 的持久化自然生物生成开关。该字段表示自然生物生成设置，不等同于 Level 的运行期实体生成开关。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。客户端调用返回 SERVER_ONLY_API。世界不存在或不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconsole.log(await world.getNaturalMobSpawning());"
  },
  {
    id: "mcpe.World.getHostileMobSpawning",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.getHostileMobSpawning(options?: RequestOptions): Promise<boolean>",
    description: "在服务端读取当前 MobFactory 的敌对生物生成 flag。此值为运行期状态，不代表自然生物生成存档设置，也不改变世界难度。",
    returns: "Promise<boolean>",
    thread: "游戏队列 -> Node",
    async: "异步 · server only",
    errors: "需要 world.read。客户端调用返回 SERVER_ONLY_API。MobFactory 不可用时返回 MOB_SPAWNER_UNAVAILABLE，世界不可用时返回 WORLD_NOT_FOUND 或 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst enabled = await world.getHostileMobSpawning();\nconsole.log(enabled);"
  },
  {
    id: "mcpe.World.setHostileMobSpawning",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setHostileMobSpawning(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端设置 Level::getMobSpawner()->setSpawnEnemies 的运行期 flag。此操作不改难度、不清除已有怪物，也不持久化到存档。所有已加载模组都会收到 world.hostileMobSpawning.set.before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。参数不是布尔值返回 INVALID_HOSTILE_MOB_SPAWNING_STATE，MobFactory 不可用时返回 MOB_SPAWNER_UNAVAILABLE。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await world.setHostileMobSpawning(false);\nconsole.log(result.accepted, result.revision);\n"
  },
  {
    id: "mcpe.World.setNaturalMobSpawning",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setNaturalMobSpawning(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端设置 LevelData.spawnMobs 并保存世界数据。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nawait world.setNaturalMobSpawning(true);\n"
  },
  {
    id: "mcpe.World.setSpawnPosition",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setSpawnPosition(position: Vec3i, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在服务端游戏 tick 设置世界默认出生点并持久化到 LevelData。position 必须是整数方块坐标，x/z 范围为 -30000000..30000000，y 范围为 -2048..2048。所有已加载模组都会收到 before/after，任一模组取消即拒绝，before 最多等待 20 个游戏 tick。已连接客户端不会即时收到世界默认出生点更新，新连接会从 StartGamePacket 读取更新后的点。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only",
    errors: "需要 world.write。客户端调用返回 SERVER_ONLY_API，越界或非整数坐标返回 POSITION_OUT_OF_RANGE。任一 before 监听器取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 内未完成返回 EVENT_GATE_TIMEOUT。世界不可用时返回 WORLD_NOT_FOUND、WORLD_CLOSED 或 WORLD_DATA_UNAVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst side = await Runtime.side();\nif (side === \"server\") {\n  await world.setSpawnPosition({ x: 0, y: 64, z: 0 });\n}"
  },
  {
    id: "mcpe.World.setTime",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.setTime(time: number, options?: RequestOptions): Promise<CommandBatchResult>",
    description: "在游戏线程调用 Level::setTime()。服务端随后广播 SetTimePacket，客户端只修改当前连接世界的本地副本。revision 是宿主请求序列，executedOn 和 authoritative 表示当前本地 Level 的执行端与权威属性。",
    returns: "Promise<CommandBatchResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。非有限或非整数时间返回 INVALID_TIME，世界关闭时返回 WORLD_CLOSED。命令队列容量不设上限。客户端结果 authoritative 为 false。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await world.setTime(6000);\nconsole.log(result.tick, result.executedOn, result.authoritative);"
  },
  {
    id: "mcpe.World.weather",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.weather(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldWeatherSnapshot>",
    description: "在游戏线程复制指定维度的当前雨量和闪电强度。客户端结果来自连接世界本地维度，包含 observedOn 与 authoritative。",
    returns: "Promise<WorldWeatherSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。支持 overworld、nether 和已创建的自定义维度。维度尚未创建时返回 DIMENSION_NOT_FOUND，世界关闭时返回 WORLD_NOT_AVAILABLE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst weather = await world.weather(\"overworld\");\nconsole.log(weather.raining, weather.rainLevel, weather.authoritative);"
  },
  {
    id: "mcpe.World.setWeather",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.setWeather(weather: WorldWeatherUpdate, options?: RequestOptions): Promise<WorldWeatherMutationResult>",
    description: "写入世界级天气。rain 与 lightning 是各自独立的可选对象，每项包含 level 和可选 durationSeconds。未提供的分量保持不变。雨量和闪电计时保存在世界级 LevelData，天气事件广播到整个 Level，不能按维度分别修改。before 事件可取消，20 个游戏 tick 超时默认拒绝。",
    returns: "Promise<WorldWeatherMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · both",
    errors: "需要 world.write。至少提供 rain 或 lightning 之一，level 范围为 0 到 1，durationSeconds 必须是 0 到 107374182 的整数。省略时长分别沿用原版雨量 300..899 秒、闪电 30..44 秒的随机时长。参数结构错误返回 INVALID_WEATHER_UPDATE，未提供天气分量返回 EMPTY_WEATHER_UPDATE，强度或时长无效返回 INVALID_WEATHER_VALUE，命令不能入队返回 GAME_COMMAND_REJECTED。gate 或世界生命周期错误包括 EVENT_GATE_INVALID_REQUEST、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE、WORLD_NOT_FOUND 和 WORLD_DATA_UNAVAILABLE。客户端只写本地 Level，authoritative=false。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await world.setWeather({\n  rain: { level: 1 },\n  lightning: { level: 0.4, durationSeconds: 35 }\n});\nconsole.log(result.current.rainLevel, result.current.lightningTimeTicks, result.authoritative);"
  },
  {
    id: "mcpe.World.spawnParticle",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.spawnParticle(dimensionId: DimensionId, particleType: ParticleType, position: Vec3, options?: ParticleOptions): Promise<WorldParticleSpawnResult>; world.spawnParticle(dimensionId: DimensionId, particleId: ItemIdentifier, position: Vec3, options?: RequestOptions): Promise<WorldParticleSpawnResult>",
    description: "在指定维度创建原版数字粒子或通过 registerParticle 登记的自定义粒子。客户端在本地渲染，服务端向位置相关且支持对应协议的玩家发送粒子 ID，接收方按自己的同名定义渲染。原版数字类型使用引擎编号 1..36，10、16、33 除外。只有 Bubble、FallingDust、MobSpell、MobSpellAmbient、Spell 和 WitchSpell 接受整数 options.data。所有调用均经过 world.particle.spawn.before/after。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors: "需要 world.write。无效数字类型返回 INVALID_PARTICLE_TYPE，无效自定义 ID 返回 INVALID_PARTICLE_RESOURCE，缺少定义返回 PARTICLE_NOT_FOUND，非法 data/aux 返回 INVALID_PARTICLE_OPTIONS。位置越界、区块未加载或本地维度不符分别返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或 20 个游戏 tick 超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await world.spawnParticle(\"overworld\", 6, { x: 8.5, y: 65, z: 8.5 });\nconsole.log(result.renderedLocally, result.packetCount, result.authoritative);"
  },
  {
    id: "mcpe.World.spawnBlockParticle",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.spawnBlockParticle(dimensionId: DimensionId, blockId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>",
    description: "用已加载的命名空间方块资源 ID 创建原版 ParticleTerrain 方块粒子。options.aux 为方块辅助值 0..255。服务端仅向支持命名空间粒子的相关客户端广播，客户端只在本地渲染。所有已加载模组都可通过 world.particle.spawn.before/after 观察或取消。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors: "需要 world.write。资源 ID 格式错误返回 INVALID_PARTICLE_RESOURCE，方块未注册返回 BLOCK_NOT_FOUND，aux 非整数或不在 0..255 返回 INVALID_PARTICLE_OPTIONS。位置、区块和客户端维度错误返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await world.spawnBlockParticle(\"overworld\", \"minecraft:stone\", { x: 8.5, y: 65, z: 8.5 }, { aux: 0 });\nconsole.log(result.renderedLocally, result.packetCount);"
  },
  {
    id: "mcpe.World.spawnItemParticle",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.spawnItemParticle(dimensionId: DimensionId, itemId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>",
    description: "用已加载的命名空间物品资源 ID 创建原版 ParticleItemBreak 物品粒子。options.aux 为物品辅助值 0..32767。服务端仅向支持命名空间粒子的相关客户端广播，客户端只在本地渲染。所有已加载模组都可通过 world.particle.spawn.before/after 观察或取消。",
    returns: "Promise<WorldParticleSpawnResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both · world.write",
    errors: "需要 world.write。资源 ID 格式错误返回 INVALID_PARTICLE_RESOURCE，物品未注册返回 ITEM_NOT_FOUND，aux 非整数或不在 0..32767 返回 INVALID_PARTICLE_OPTIONS。位置、区块和客户端维度错误返回 PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED 或 PLAYER_DIMENSION_MISMATCH。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await world.spawnItemParticle(\"overworld\", \"minecraft:apple\", { x: 8.5, y: 65, z: 8.5 }, { aux: 0 });\nconsole.log(result.renderedLocally, result.packetCount);"
  },
  {
    id: "mcpe.World.spawnExperienceOrb",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.spawnExperienceOrb(dimensionId: DimensionId, position: Vec3, amount: number, options?: RequestOptions): Promise<WorldExperienceOrbSpawnResult>",
    description: "在服务端指定维度与位置生成经验球并返回实体 ID。amount 是单个经验球的经验值，范围 1..2477。world.experienceOrb.spawn.before/after 向所有已加载模组广播，before 可取消并最多等待 20 个游戏 tick。",
    returns: "Promise<WorldExperienceOrbSpawnResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors: "客户端调用返回 SERVER_ONLY_API。需要 world.write。amount 非整数或不在 1..2477 返回 EXPERIENCE_ORB_AMOUNT_OUT_OF_RANGE。坐标超出世界/维度高度返回 EXPERIENCE_ORB_POSITION_OUT_OF_RANGE，维度不存在返回 DIMENSION_NOT_FOUND，区块未加载返回 CHUNK_NOT_LOADED，实体创建失败返回 ENTITY_ADD_FAILED。before 取消或超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst orb = await world.spawnExperienceOrb(\"overworld\", { x: 8.5, y: 65, z: 8.5 }, 7);\nconsole.log(orb.entityId, orb.amount, orb.position);"
  },
  {
    id: "mcpe.World.spawnItem",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.spawnItem(dimensionId: DimensionId, position: Vec3, item: ItemDescriptor, options?: WorldItemSpawnOptions): Promise<WorldItemSpawnResult>",
    description: "在服务端指定维度和位置生成物品掉落实体。所在区块必须已加载且可写，gate 等待期间会复核同一 chunk 实例与物品 canonical namespaced ID，避免目标区块/物品被替换后使用陈旧引用。默认拾取延迟为 10 tick，options.pickupDelayTicks 可修改。可用 options.velocity 指定各分量 -10..10 的有限初速度，options.lifetimeTicks 可将新实体寿命设为 1..2147483647 tick，省略为原版 6000，使用 Int NBT 随实体保存并在重载时恢复。成功回执返回实际 velocity 与 lifetimeTicks。所有已加载模组可通过 world.item.spawn.before/after 观察或取消。",
    returns: "Promise<WorldItemSpawnResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors: "客户端调用返回 SERVER_ONLY_API。需要 world.write。物品命名空间格式错误或未注册分别返回 INVALID_ITEM_ID、ITEM_NOT_FOUND，数量超出 1..254 或 maxStackSize 返回 ITEM_COUNT_OUT_OF_RANGE，aux 非法返回 ITEM_AUX_OUT_OF_RANGE，延迟不是非负整数返回 ITEM_PICKUP_DELAY_OUT_OF_RANGE。options 结构错误返回 INVALID_ITEM_SPAWN_OPTIONS，lifetimeTicks 不在 1..2147483647 返回 ITEM_LIFETIME_OUT_OF_RANGE，velocity 结构/分量类型错误返回 INVALID_ITEM_VELOCITY，速度非有限或分量超出 -10..10 返回 ITEM_VELOCITY_OUT_OF_RANGE。位置/区块错误返回 ITEM_SPAWN_POSITION_OUT_OF_RANGE 或 CHUNK_NOT_LOADED。gate 后 chunk 实例改变返回 CHUNK_IDENTITY_CHANGED，物品 canonical namespaced ID 改变返回 ITEM_IDENTITY_CHANGED。实体创建失败返回 ENTITY_ADD_FAILED。before 取消或 20 个游戏 tick 超时返回 EVENT_GATE_CANCELED 或 EVENT_GATE_TIMEOUT。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst drop = await world.spawnItem(\"overworld\", { x: 8.5, y: 65, z: 8.5 }, { id: \"minecraft:apple\", count: 2 }, { pickupDelayTicks: 20, velocity: { x: 0.1, y: 0.3, z: 0 }, lifetimeTicks: 12000 });\nconsole.log(drop.entityId, drop.item.id, drop.pickupDelayTicks, drop.velocity, drop.lifetimeTicks);"
  },
  {
    id: "mcpe.World.dimensionInfo",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.dimensionInfo(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>",
    description: "在游戏队列读取 Dimension 的数字 ID、名称、高度、基础生成器、自动下界门生效目标 portalTarget、custom 标志、当前已完成区块数量及维度属性，返回独立值快照。portalTarget 为 null 表示该来源停用自动跨维。支持 overworld、nether 和当前世界已创建的自定义命名空间维度。",
    returns: "Promise<WorldDimensionInfo>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。未连接或世界关闭时返回 WORLD_NOT_AVAILABLE，世界标识不匹配时返回 WORLD_NOT_FOUND，未创建或不存在的维度返回 DIMENSION_NOT_FOUND。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst dimension = await world.dimensionInfo(\"overworld\");\nconsole.log(dimension.numericId, dimension.name, dimension.generator, dimension.loaded, dimension.loadedChunkCount, dimension.authoritative);"
  },
  {
    id: "mcpe.World.createDimension",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.createDimension(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>",
    description: "在游戏线程创建已登记的维度，重复调用返回同一维度的元数据。注册使用 registerCustom(\"dimension\", { id, name?, data: { generator, portalTarget? } })。portalTarget 可为内建或本次已注册自定义维度，省略时该自定义来源停用原版下界门自动跨维。内建维度保留原版目标。相同生成器不缩放，主世界类与下界类之间复用原版 x/z 的 1/8、8 倍换算和目标转向规则。路由可升级更改或删除，未注册的历史维度清空旧路由，槽位、生成器和存档数据保留。多人双方须登记同名、同生成器及同 portalTarget，版本 2 目录包逐条核验。",
    returns: "Promise<WorldDimensionInfo>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors: "需要 world.write。ID 未登记返回 DIMENSION_NOT_FOUND，创建失败返回 DIMENSION_CREATE_FAILED，客户端调用返回 SERVER_ONLY_API。世界打开时目录损坏或生成器变更分别返回 DIMENSION_CATALOG_INVALID、DIMENSION_GENERATOR_CHANGED，保存失败返回 DIMENSION_CATALOG_SAVE_FAILED。portalTarget 引用本次未注册的自定义目标返回 DIMENSION_PORTAL_TARGET_NOT_REGISTERED。多人目录路由不匹配返回 DIMENSION_PORTAL_TARGET_MISMATCH，缺少定义或名称/生成器不符分别返回对应目录错误。",
    example: "await mcpe.registry.registerCustom(\"dimension\", {\n  id: \"example:highlands\", name: \"高地\",\n  data: { generator: \"overworld\", portalTarget: \"example:deep\" }\n});\nawait mcpe.registry.registerCustom(\"dimension\", {\n  id: \"example:deep\", name: \"深境\",\n  data: { generator: \"nether\", portalTarget: \"example:highlands\" }\n});\n// 两项定义都在世界打开前登记，注册顺序不限。\nevents.once(\"world.created\", async event => {\n  const world = mcpe.world(event.worldId);\n  const dimension = await world.createDimension(\"example:highlands\");\n  console.log(dimension.dimensionId, dimension.numericId, dimension.portalTarget);\n});"
  },
  {
    id: "mcpe.World.listDimensions",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.listDimensions(options?: RequestOptions): Promise<readonly WorldDimensionInfo[]>",
    description: "在游戏线程枚举当前 Level 已创建的维度。每项包含命名空间 dimensionId、原生 numericId、名称、基础 generator、自动下界门的生效 portalTarget、custom 标志、维度属性和加载状态。自定义来源未配置路由时 portalTarget 为 null。loadedChunkCount 统计已达到 PostProcessed 状态的驻留区块，loaded 表示该数量大于零。目录中尚未创建的槽位在创建实例后进入结果。",
    returns: "Promise<readonly WorldDimensionInfo[]>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · world.read",
    errors: "需要 world.read。世界不可用或标识不匹配时返回 WORLD_NOT_AVAILABLE 或 WORLD_NOT_FOUND。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nfor (const dimension of await world.listDimensions()) {\n  console.log(dimension.dimensionId, dimension.numericId, dimension.generator, dimension.loaded, dimension.loadedChunkCount);\n}"
  },
  {
    id: "mcpe.World.changeDimension",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.changeDimension(playerId: PlayerId, dimensionId: DimensionId, options?: WorldDimensionChangeOptions): Promise<WorldDimensionChangeResult>",
    description: "提交玩家维度切换请求。playerId 是非空玩家名或十进制唯一 ID，目标须已创建且与当前维度不同。options.position 指定目标位置并跳过传送门换算。内建维度之间省略 position 时使用原版传送门流程。涉及自定义维度时必须给出 position。远端玩家需要协商维度同步协议，双方在连接时核验目录中的命名空间 ID、名称和生成器。开局、切换和重生点使用整型维度 ID，确认包绑定当前连接会话与切换序号。",
    returns: "Promise<WorldDimensionChangeResult>",
    thread: "Node -> 服务端游戏 tick -> Node",
    async: "异步 · server only · world.write",
    errors: "客户端调用返回 SERVER_ONLY_API。before 可取消，20 个游戏 tick 后超时拒绝。恢复后复核宿主及世界代际、玩家实例及 ID、当前维度和目标维度。目标不可用返回 DIMENSION_NOT_FOUND，相同维度返回 PLAYER_ALREADY_IN_DIMENSION。正在切换或其他不可用状态返回 PLAYER_NOT_AVAILABLE。涉及自定义维度但未提供 position 返回 DIMENSION_POSITION_REQUIRED，未协商维度同步协议的远端玩家返回 CUSTOM_DIMENSION_NETWORK_UNSUPPORTED，目标坐标超界返回 DIMENSION_POSITION_OUT_OF_RANGE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world || !(await Runtime.isServer())) throw new Error(\"SERVER_WORLD_REQUIRED\");\nawait world.createDimension(\"example:highlands\");\nconst player = await mcpe.runtime.currentPlayer();\nconst snapshot = player && await player.get();\nif (snapshot) {\n  const result = await world.changeDimension(snapshot.id, \"example:highlands\", { position: { x: 8.5, y: 80, z: 8.5 } });\n  console.log(result.queued, result.fromDimensionId, result.dimensionId, result.position);\n}"
  },
  {
    id: "mcpe.World.getBlock",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getBlock(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockState | null>",
    description: "在游戏线程读取指定世界与维度的方块状态，并把副本返回给脚本。dimensionId 必须显式传入，支持 overworld、nether 和已创建的自定义维度。坐标 x/z 范围为 ±30000000，y 范围为 0 到 127。客户端仅能读取当前连接世界可见数据。",
    returns: "Promise<BlockState | null>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。维度不存在或尚未创建时返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。世界关闭时返回 WORLD_CLOSED。调用方取消和超时选项当前不由普通宿主请求处理。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst block = await world.getBlock(\"overworld\", {\n  x: 8,\n  y: 64,\n  z: 8\n});"
  },
  {
    id: "mcpe.World.getBlockExtraData",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getBlockExtraData(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<number>",
    description: "读取指定方块位置的 BlockSource unsigned short extraData。读取在游戏线程进行，并要求目标区块已加载。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。参数或坐标无效返回 INVALID_GAME_READ_REQUEST 或 BLOCK_POSITION_OUT_OF_RANGE，缺失维度返回 DIMENSION_NOT_FOUND，未加载区块返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst value = await world.getBlockExtraData(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(value);"
  },
  {
    "id": "mcpe.World.setBlockData",
    "category": "oop",
    "side": "server",
    "status": "implemented",
    "signature": "world.setBlockData(dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockDataMutationResult>",
    "description": "在服务端只修改当前位置方块的 aux，直接选择自定义几何变体及原生状态。原生同 ID 写入保留现有方块实体、容器与 ModData，通过 flags=3 触发邻居及方块更新通知。world.blockData.set.before/after 可取消，门禁后复核目标和实例，方块实体内容的独立变化可继续保留。相同 aux 成功返回 changed=false、writeInvoked=false。原生邻居可能即时再改变该格，current 返回执行后的真实值。",
    "returns": "Promise<BlockDataMutationResult>",
    "thread": "Node -> 权威游戏 tick -> Node",
    "async": "异步 · server only · world.write",
    "errors": "需要 world.write，客户端返回 SERVER_ONLY_API。维度未创建、区块缺失或只读返回 DIMENSION_NOT_FOUND、CHUNK_NOT_LOADED 或 CHUNK_READ_ONLY。aux 超出 0..255 返回 BLOCK_DATA_OUT_OF_RANGE，格式错误返回 INVALID_BLOCK_DATA_REQUEST。等待期间区块、方块/定义、旧 aux 或方块实体实例改变返回 BLOCK_DATA_STATE_CHANGED。取消、超时、生命周期失效返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。原生回调抛错返回 BLOCK_DATA_NATIVE_EXCEPTION，after 保留 writeInvoked 和可读的 current，未知 current/changed 为 null。",
    "example": "if (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await world.setBlockData(\"overworld\", position, 128);\nconst geometry = await world.getBlockGeometry(\"overworld\", position);\nconsole.log(result.current.id, result.current.aux, geometry.collisionBoxes);"
  },
  {
    id: "mcpe.World.setBlockExtraData",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.setBlockExtraData(dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockExtraDataMutationResult>",
    description: "通过原生 BlockSource::setExtraData 写入区块方块附加数据。所有模组参与可取消 before/after gate，恢复执行前复核区块实例和旧值。",
    returns: "Promise<BlockExtraDataMutationResult>",
    thread: "Node -> 游戏命令队列 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · both · world.write",
    errors: "需要 world.write。value 必须为 0..65535。before gate 最多等待 20 个游戏 tick，相关错误包括 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、CHUNK_NOT_LOADED、CHUNK_READ_ONLY、CHUNK_IDENTITY_CHANGED 和 EVENT_GATE_STATE_CHANGED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nevents.after(\"world.blockExtraData.set.after\", event => console.log(event.data.accepted, event.data.value));\nconst result = await world.setBlockExtraData(\"overworld\", { x: 8, y: 64, z: 8 }, 1024);\nconsole.log(result.accepted, result.revision);"
  },
  {
    id: "mcpe.World.setGrassColor",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.setGrassColor(dimensionId: DimensionId, position: Vec3i, color: number, options?: RequestOptions): Promise<GrassColorWriteResult>",
    description: "写入目标 x/z 列的原生草色，并将区块标记为需要保存。世界由当前 World 句柄确定，dimensionId 选维度，position.y 为原生变更通知锚点。color 是 0x000000..0xffffff 的 24 位 RGB，不含 alpha。options 为兼容调用选项。",
    returns: "Promise<GrassColorWriteResult>",
    thread: "Node -> 游戏命令队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "所有模组参与 world.grassColor.set.before/after。等待后复核世界代次、区块身份和旧 RGB。冲突返回 EVENT_GATE_STATE_CHANGED。返回 colorBroadcast=false，当前没有草色专用的跨端即时同步包。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nevents.before(\"world.grassColor.set.before\", event => {\n  console.log(event.data.oldColor, event.data.color);\n});\nconst result = await world.setGrassColor(\"overworld\", { x: 8, y: 64, z: 8 }, 0x65b84a);\nconsole.log(result.color, result.colorBroadcast);"
  },
  {
    id: "mcpe.World.getBrightness",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getBrightness(dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, options?: RequestOptions): Promise<number>",
    description: "直接读取指定位置的原生光照层 nibble，返回 0..15。世界由当前 World 句柄确定，dimensionId 明确维度，position 为整数方块坐标。layer 为 sky（天光）或 block（方块光）。options 为兼容调用选项。只要求目标区块加载，不使用 getLighting 中的相邻区块回退值。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "未加载目标区块返回 CHUNK_NOT_LOADED。非法层名或坐标被拒绝。该值是指定存储层数据，不代表最终渲染亮度。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst sky = await world.getBrightness(\"overworld\", { x: 8, y: 64, z: 8 }, \"sky\");\nconst block = await world.getBrightness(\"overworld\", { x: 8, y: 64, z: 8 }, \"block\");\nconsole.log(sky, block);"
  },
  {
    id: "mcpe.World.setBrightness",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.setBrightness(dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, value: number, options?: RequestOptions): Promise<BrightnessWriteResult>",
    description: "直接写入原生 sky/block 光照层存储值并标记保存。世界由当前 World 句柄确定，dimensionId 选维度，position 为整数方块坐标，layer 选光照层，value 是 0..15 的整数，options 为兼容调用选项。保留原生直接存储语义，Nether 的 sky 层也可显式读写。",
    returns: "Promise<BrightnessWriteResult>",
    thread: "Node -> 游戏命令队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "所有模组参与 world.brightness.set.before/after，等待后复核区块身份和旧层值。结果 propagated=false、mayBeRecalculated=true、lightBroadcast=false，表示未执行光传播、后续原生重算可能覆盖、无专用即时跨端同步包。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await world.setBrightness(\"overworld\", position, \"block\", 12);\nconsole.log(result.value, result.propagated, result.mayBeRecalculated, result.lightBroadcast);\nconsole.log(await world.getBrightness(\"overworld\", position, \"block\"));"
  },
  {
    id: "mcpe.World.updateNeighborsAt",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.updateNeighborsAt(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldNeighborsUpdateResult>",
    description: "调用原生 BlockSource::updateNeighborsAt，通知有效相邻方块。世界由当前 World 句柄确定，dimensionId 选维度，position 是通知中心。等待前置回调后复核中心和各有效邻格的方块状态与区块身份。",
    returns: "Promise<WorldNeighborsUpdateResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "中心和有效邻格必须位于已加载的可写区块。world.neighbors.update.before 可取消。回执表示已调用原生通知，具体回调由相邻方块决定。通用 options 为兼容字段。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst result = await world.updateNeighborsAt(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(result.dimensionId, result.accepted);"
  },
  {
    id: "mcpe.World.markChunkUnsaved",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.markChunkUnsaved(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<WorldChunkMarkUnsavedResult>",
    description: "将方块列 x/z 所属的已加载区块标记为待保存。原生保存流程随后处理地形、实体、方块实体、额外数据、生物群系状态和计划 tick。x/z 是方块列整数，负坐标换算区块格时向下取整。",
    returns: "Promise<WorldChunkMarkUnsavedResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "world.chunk.markUnsaved.before 可取消。若区块卸载、只读或等待期间被替换，操作拒绝。回执确认已标记，实际写盘由游戏保存流程执行。通用 options 为兼容字段。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (await Runtime.side() !== \"server\") throw new Error(\"SERVER_ONLY_API\");\nconst marked = await world.markChunkUnsaved(\"overworld\", -1, -17);\nconsole.log(marked.chunkPosition, marked.markedUnsaved);"
  },
  {
    id: "mcpe.World.getHeightmap",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getHeightmap(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<number>",
    description: "直接读取 BlockSource::getHeightmap 的原生短整型结果。该值描述区块柱高度，不等于按自定义过滤条件查询最高固体方块。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。x/z 必须为范围内整数，目标柱所在区块必须加载，否则返回 BLOCK_POSITION_OUT_OF_RANGE 或 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst height = await world.getHeightmap(\"overworld\", 8, 8);\nconsole.log(height);"
  },
  {
    id: "mcpe.World.getTopSolidBlock",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getTopSolidBlock(dimensionId: DimensionId, x: number, z: number, includeWater?: boolean, includeLeaves?: boolean, options?: RequestOptions): Promise<number>",
    description: "从 y=127 向下调用原生 BlockSource::getTopSolidBlock(x,z)，按 includeWater/includeLeaves 选择计入的材质，返回原生顶部高度结果（可能为 128），无有效顶部时为 0。",
    returns: "Promise<number>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。includeWater 和 includeLeaves 省略时均为 false，显式值须为布尔值，x/z 必须为范围内整数，目标柱区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst y = await world.getTopSolidBlock(\"overworld\", 8, 8, false, true);\nconsole.log(y);"
  },
  {
    id: "mcpe.World.canSeeSky",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.canSeeSky(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "读取指定方块位置的 BlockSource::canSeeSky 原生结果。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。position 必须在支持的整数方块坐标范围内，目标区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst visible = await world.canSeeSky(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(visible);"
  },
  {
    id: "mcpe.World.getTopRainBlockPos",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getTopRainBlockPos(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<Vec3i>",
    description: "读取 BlockSource::getTopRainBlockPos 返回的挡雨方块坐标。空列保留原生 y=-1 哨兵。",
    returns: "Promise<Vec3i>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。x/z 必须为范围内整数，目标柱区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = await world.getTopRainBlockPos(\"overworld\", 8, 8);\nconsole.log(position.x, position.y, position.z);"
  },
  {
    id: "mcpe.World.isSnowTemperature",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isSnowTemperature(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "直接调用 BlockSource::isSnowTemperature。原生按 x/z biome 柱采样，y 只接受 API 坐标范围校验，不参与判定。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载，避免缺失区块时的 ocean biome 回退结果。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snow = await world.isSnowTemperature(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(snow);"
  },
  {
    id: "mcpe.World.isHumidAt",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isHumidAt(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "直接调用 BlockSource::isHumidAt。原生按 x/z biome 柱采样，y 只接受 API 坐标范围校验，不参与判定。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载，避免缺失区块时的 ocean biome 回退结果。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst humid = await world.isHumidAt(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(humid);"
  },
  {
    id: "mcpe.World.isSolidBlockingBlock",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isSolidBlockingBlock(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "读取 BlockSource 上下文下的 solid-blocking 判断，包含自定义 geometry flags。它不同于 BlockPropertiesSnapshot 中静态 BlockType 属性。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标维度和坐标必须有效，区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blocks = await world.isSolidBlockingBlock(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(blocks);"
  },
  {
    id: "mcpe.World.isTopSolidBlocking",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isTopSolidBlocking(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "调用 BlockSource::isTopSolidBlocking，识别 stairs、slab、fence、snow 与自定义 geometry 的顶部支撑语义。自定义方块使用当前位置 aux 变换后的碰撞盒并集，必须完整覆盖单位方块顶面。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。目标区块必须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = { x: 8, y: 64, z: 8 };\nconst supportsBlock = await world.isTopSolidBlocking(\"overworld\", position);\nconst geometry = await world.getBlockGeometry(\"overworld\", position);\nconsole.log(geometry.aux, geometry.collisionBoxes, supportsBlock);\n// 支撑按当前 aux 变体计算，缩小或移开的完整立方体可返回 false。"
  },
  {
    id: "mcpe.World.checkIsTopRainBlockPos",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.checkIsTopRainBlockPos(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>",
    description: "比较 position 是否正好等于该 x/z 列的原生顶部挡雨位置。世界由当前 World 句柄确定，dimensionId 显式选维度。position.y 允许 -1..127，可直接传 getTopRainBlockPos 的无阻挡列结果。options 为兼容调用选项。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "未加载目标区块返回 CHUNK_NOT_LOADED。坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。它只比较位置，不改变天气。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst top = await world.getTopRainBlockPos(\"overworld\", 8, 8);\nconsole.log(top, await world.checkIsTopRainBlockPos(\"overworld\", top));"
  },
  {
    id: "mcpe.World.isPositionUnderLiquid",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isPositionUnderLiquid(dimensionId: DimensionId, position: Vec3i, liquidType: \"water\" | \"lava\", options?: RequestOptions): Promise<boolean>",
    description: "调用 BlockSource 原生液面高度查询，判断坐标是否处于指定水或熔岩液面下。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。liquidType 只接受 water 或 lava。坐标区块未加载返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst underwater = await world.isPositionUnderLiquid(\"overworld\", { x: 8, y: 62, z: 8 }, \"water\");\nconsole.log(underwater);"
  },
  {
    id: "mcpe.World.isInWall",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.isInWall(dimensionId: DimensionId, position: Vec3, options?: RequestOptions): Promise<boolean>",
    description: "在指定世界坐标调用 BlockSource::isInWall，按原生 BlockPos 转换定位方块并考虑当前位置自定义几何。该方法不同于 EntitySnapshot.isInWall 的实体头部偏移采样。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · both · world.read",
    errors: "需要 world.read。坐标必须为有限数且落在方块世界范围，区块须已加载。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst insideWall = await world.isInWall(\"overworld\", { x: 8.5, y: 64, z: 8.5 });\nconsole.log(insideWall);"
  },
  {
    id: "mcpe.World.shouldFreeze",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.shouldFreeze(dimensionId: DimensionId, position: Vec3i, checkNeighbors?: boolean, options?: RequestOptions): Promise<boolean>",
    description: "按原生 BlockSource::shouldFreeze 判断当前位置是否满足结冰条件。世界由当前 World 句柄确定，dimensionId 选维度，position 为整数方块坐标。checkNeighbors 决定是否检查水平邻居，省略时为 false，显式值须为布尔值。options 为兼容调用选项。查询保留温度、材质、亮度与邻居规则。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "需要 world.read。不执行方块替换。checkNeighbors=true 时，中心和四个水平相邻位置所属区块都须加载，否则返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst eligible = await world.shouldFreeze(\"overworld\", { x: 8, y: 64, z: 8 }, true);\nconsole.log(eligible);"
  },
  {
    id: "mcpe.World.shouldThaw",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.shouldThaw(dimensionId: DimensionId, position: Vec3i, checkNeighbors?: boolean, options?: RequestOptions): Promise<boolean>",
    description: "按原生 BlockSource::shouldThaw 判断当前位置是否满足解冻条件。世界由当前 World 句柄确定，dimensionId 选维度，position 为整数方块坐标。checkNeighbors 决定是否检查水平邻居，省略时为 false，显式值须为布尔值。options 为兼容调用选项。查询保留温度、材质、亮度与邻居规则。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏队列 -> Node",
    async: "异步 · world.read",
    errors: "需要 world.read。不执行方块替换。checkNeighbors=true 时，中心和四个水平相邻位置所属区块都须加载，否则返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst eligible = await world.shouldThaw(\"overworld\", { x: 8, y: 64, z: 8 }, true);\nconsole.log(eligible);"
  },
  {
    id: "mcpe.World.getLighting",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getLighting(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldLightingSnapshot>",
    description: "在游戏线程读取指定维度坐标的天空光、方块光、原始光、亮度、天空可见性和天空暗化等级。所有结果是值副本，客户端返回当前连接世界的本地可见数据。",
    returns: "Promise<WorldLightingSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst light = await world.getLighting(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(light.sky, light.block, light.raw, light.canSeeSky, light.authoritative);"
  },
  {
    id: "mcpe.World.getClimate",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getClimate(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldClimateSnapshot>",
    description: "在游戏线程读取指定维度坐标的雪温、湿润状态、草颜色和水/冰/火环境标记。结果是不可变值副本，客户端返回当前连接世界的本地可见数据。",
    returns: "Promise<WorldClimateSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst climate = await world.getClimate(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(climate.snowTemperature, climate.humid, climate.grassColor, climate.water);"
  },
  {
    id: "mcpe.World.getBiome",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.getBiome(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BiomeSnapshot>",
    description: "在游戏线程读取请求位置所属生物群系的值快照。biomeId 是规范命名空间 ID，name 是显示名称，runtimeId 是当前进程中的数字句柄，type 是 Biome::getBiomeType() 原始枚举整数，temperature/downfall 来自原版 Biome，grassColor 在精确 BlockPos 采样，waterColor 是源 Biome 的 ARGB，underwaterColor 是 underwaterColor.toARGB()，foliageColor 保留 getFoliageColor() 原始整数。rainEnabled/isHumid/snowCovered 是原版布尔值，雪累积与 depth/scale 保留原始值，不附加单位推断。客户端读取当前连接 Level 的本地副本。",
    returns: "Promise<BiomeSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。参数形状无效返回 INVALID_GAME_READ_REQUEST，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。世界为空或 ID 错误分别返回 WORLD_NOT_AVAILABLE、WORLD_NOT_FOUND。不支持或缺失维度返回 DIMENSION_NOT_FOUND。目标区块未加载返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst biome = await world.getBiome(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(biome.biomeId, biome.name, biome.type, biome.temperature, biome.grassColor, biome.waterColor, biome.underwaterColor, biome.rainEnabled, biome.isHumid, biome.snowCovered, biome.snowAccumulationLayers);"
  },
  {
    id: "mcpe.World.setBiome",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "world.setBiome(dimensionId: DimensionId, position: Vec3i, biomeId: BiomeIdentifier, options?: RequestOptions): Promise<WorldBiomeSetResult>",
    description: "设置整个 x/z 列的生物群系。世界由当前 World 句柄确定，dimensionId 选维度，position 是整数方块位置，biomeId 使用已注册的命名空间 ID。实际变化会重算列草色、标记保存，并向跟踪该位置的客户端提交同步。",
    returns: "Promise<WorldBiomeSetResult>",
    thread: "Node -> 服务端游戏队列 -> before 回调 -> 游戏 tick -> Node",
    async: "异步 · 可取消 · world.write",
    errors: "world.biome.set.before 可取消。区块卸载、只读、身份变化、旧列状态不符或目标群系未注册时拒绝。相同群系返回 changed=false，并保留旧草色。通用 options 为兼容字段。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (!world.id || !(await Runtime.isServer())) throw new Error(\"SERVER_WORLD_REQUIRED\");\nconst position = { x: 8, y: 64, z: 8 };\nconst result = await world.setBiome(\"overworld\", position, \"minecraft:plains\");\nconsole.log(result.previousBiomeId, result.biomeId, result.changed);\nconsole.log((await world.getBiome(\"overworld\", position)).rainEnabled);"
  },
  {
    id: "mcpe.World.getBlockGeometry",
    category: "oop",
    side: "both",
    status: "partial",
    signature: "world.getBlockGeometry(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockGeometrySnapshot>",
    description: "在游戏线程读取指定方块的几何快照，包括碰撞、选取、视觉、遮挡盒和附加三角面数量。根据当前 aux 选择旋转、缩放和平移后的盒子坐标值副本，坐标可以超出 0..1，不包含变体声明元数据，也不暴露原生 Block 指针。",
    returns: "Promise<BlockGeometrySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · 部分接入",
    errors: "需要 world.read。维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE，世界关闭返回 WORLD_CLOSED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst geometry = await world.getBlockGeometry(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(geometry.id, geometry.custom, geometry.visualBoxes.length, geometry.triangleCount);"
  },
  {
    id: "mcpe.World.blockProperties",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.blockProperties(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockPropertiesSnapshot>",
    description: "在游戏线程读取指定方块的原始材质行为、破坏硬度、爆炸抗性、摩擦、阻光与发光、渲染层、属性位掩码、方块实体类型及行为 flags。快照还包含 hurtable、waterSpreadCausesSpawn、thickness、canHaveExtraData、extraRenderLayers、canBeSilkTouched、seasonTinted、canSurvive、iconYOffset、variant、calculatedVariant、color、particleColor 和 6 面 directSignals。variant 与 calculatedVariant 是不同的原生 getter 结果。颜色保留原生打包整数，不推断通道顺序。",
    returns: "Promise<BlockPropertiesSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both · world.read",
    errors: "需要 world.read。世界不可用返回 WORLD_NOT_FOUND 或 WORLD_CLOSED，维度不存在返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst properties = await world.blockProperties(\"overworld\", { x: 8, y: 64, z: 8 });\nconsole.log(properties.material, properties.hardness, properties.lightBlock, properties.isSolid, properties.obstructsChests, properties.waterBlocking);\nconsole.log(properties.hurtable, properties.waterSpreadCausesSpawn, properties.thickness, properties.canHaveExtraData, properties.extraRenderLayers);\nconsole.log(properties.canBeSilkTouched, properties.seasonTinted, properties.canSurvive, properties.iconYOffset);\nconsole.log(properties.variant, properties.calculatedVariant, properties.color, properties.particleColor);\nconst faceNames = [\"down\", \"up\", \"north\", \"south\", \"west\", \"east\"];\nconst directSignalByFace = Object.fromEntries(faceNames.map((face, index) => [face, properties.directSignals[index]]));\nconsole.log(directSignalByFace);"
  },
  {
    id: "mcpe.World.enqueue",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.enqueue(commands: readonly GameCommand[], options?: RequestOptions): Promise<CommandBatchResult>",
    description: "将有序命令排到当前世界。含 setBlock、removeEntity 或 teleportEntity 时只能单条提交。单条 setBlock 复用 raw 入口的完整目标资料与定义重验、20 tick 可取消门禁和原生写入。成功回执 accepted 仍为数值，并增加 previousBlock/currentBlock、changed 和 writeInvoked。请求方块与原生邻居回调后的实际方块可以不同，同值请求返回成功空操作。其他批次保留各自行为，客户端回执只说明本地执行。",
    returns: "Promise<CommandBatchResult>",
    thread: "游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。命令格式错误返回 INVALID_GAME_COMMAND_BATCH。多命令批次包含 setBlock 时返回 SET_BLOCK_BATCH_UNSUPPORTED，包含 removeEntity 或 teleportEntity 时返回 ENTITY_BATCH_UNSUPPORTED。方块 ID 无效返回 BLOCK_NOT_FOUND，维度未创建返回 DIMENSION_NOT_FOUND，区块未加载返回 CHUNK_NOT_LOADED。setBlock 只读区块返回 CHUNK_READ_ONLY，未解析 BE 资料为 BLOCK_ENTITY_DATA_UNRESOLVED，完整保存失败为 BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_NBT_ENCODE_FAILED，等待期间旧态变化为 EVENT_GATE_STATE_CHANGED，原生异常为 BLOCK_NATIVE_EXCEPTION 或 BLOCK_STATE_CAPTURE_FAILED。生成还可能返回 CHUNK_READ_ONLY、SPAWN_ENTITY_OUT_OF_RANGE、PLAYER_SPAWN_FORBIDDEN、ENTITY_CREATE_FAILED、ENTITY_ADD_FAILED 和门禁取消/超时/状态变化错误。实体移除和传送保留其身份、维度与玩家限制错误。队列容量不设上限，世界关闭或宿主停止时按生命周期错误结算。",
    example: 'const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error("WORLD_NOT_CONNECTED");\nconst result = await world.enqueue([{\n  op: "setBlock", dimensionId: "overworld",\n  position: { x: 8, y: 64, z: 8 },\n  block: { id: "minecraft:stone", aux: 0 }\n}]);\nconsole.log(result.accepted, result.previousBlock?.id, result.currentBlock?.id);\nconsole.log(result.changed, result.writeInvoked, result.authoritative);'
  },
  {
    id: "mcpe.World.player",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.player(playerId?: PlayerId): Player",
    description: "创建绑定到当前世界的冻结玩家值句柄。省略或空 playerId 表示本机玩家，显式字符串可选择玩家名或唯一 ID。构造时复制标识，后续读取和写入由宿主重新解析当前实例。",
    returns: "Player",
    thread: "Node isolate，同步创建值句柄",
    async: "同步构造，后续方法异步执行",
    errors: "非字符串 playerId 同步抛 TypeError。创建句柄不访问游戏对象，后续方法分别检查连接、玩家可用性、执行侧和权限。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst player = world.player();\nconst snapshot = await player.get();\nif (snapshot) console.log(snapshot.id, snapshot.nameTag, snapshot.position);"
  },
  {
    id: "mcpe.World.entity",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.entity(entityId: EntityId): Entity",
    description: "创建绑定到当前世界和非空实体唯一 ID 的冻结值句柄。句柄保存标识值，每次实体 API 调用在游戏线程重新检查当前世界与原生实例。",
    returns: "Entity",
    thread: "Node isolate，同步创建值句柄",
    async: "同步构造，后续方法异步执行",
    errors: "实体 ID 为空或不是字符串时同步抛 TypeError。构造时不确认实体存在，后续方法按各自契约返回空值或可用性错误。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [snapshot] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (snapshot) {\n  const entity = world.entity(snapshot.id);\n  console.log(await entity.get());\n}"
  },
  {
    id: "mcpe.World.blockEntity",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.blockEntity(dimensionId: DimensionId, position: Vec3i): BlockEntity",
    description: "创建绑定到当前世界、维度和方块位置的冻结方块实体句柄。构造时复制整数坐标并校验边界，后续 get、set、ModData 或容器操作重新检查区块和原生方块实体。",
    returns: "BlockEntity",
    thread: "Node isolate，同步创建值句柄",
    async: "同步构造，后续方法异步执行",
    errors: "空维度、非整数坐标或越界坐标同步抛 TypeError。创建句柄不加载区块，后续读取需要 world.read，写入需要 world.write。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blockEntity = world.blockEntity(\"overworld\", { x: 8, y: 64, z: 8 });\nconst snapshot = await blockEntity.get();\nconsole.log(snapshot?.type, snapshot?.data);"
  },
  {
    id: "mcpe.World.command",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "world.command(command: string): Command",
    description: "创建绑定到当前世界的冻结指令句柄，保存非空命令文本。调用 execute 时通过服务端 Game.command.execute 路由，构造本身不执行命令。",
    returns: "Command",
    thread: "Node isolate，同步创建值句柄",
    async: "同步构造，后续方法异步执行",
    errors: "空文本或非字符串同步抛 TypeError。execute 需要服务端和 command.execute 权限，并按原始指令 API 检查世界连接和执行结果。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nif (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst command = world.command(\"timeset 6000\");\nconst result = await command.execute();\nconsole.log(result.success, result.message);"
  },
  {
    id: "mcpe.Compute.vec3",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3(x: number, y: number, z: number): Vec3",
    description: "把三个输入分别用 Number() 转成数值并冻结坐标对象，不会额外检查结果是否有限。",
    returns: "Vec3",
    thread: "Node 线程",
    async: "同步",
    errors: "输入遵循 JavaScript Number() 转换规则；结果为 NaN 或无穷值时由后续使用该坐标的 API 再行校验。",
    example: "const spawnPoint = mcpe.compute.vec3(8, 65, 8);"
  },
  {
    id: "mcpe.Compute.distance",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.distance(left: Vec3, right: Vec3): number",
    description: "将两点的 x/y/z 分量转成 Number 后计算欧氏距离。纯数据操作不跨线程，也不访问游戏状态，不额外拒绝 NaN 或无穷值。",
    returns: "number",
    thread: "Node 线程",
    async: "同步",
    errors: "缺少坐标对象或分量时会触发 JavaScript 属性访问错误。分量使用 Number() 转换，不能转换为有效数值时结果可能为 NaN。",
    example: "const playerPosition = { x: 8, y: 64, z: 8 };\nconst targetPosition = { x: 12, y: 64, z: 8 };\nconst distance = mcpe.compute.distance(playerPosition, targetPosition);"
  },
  {
    id: "mcpe.Compute.clamp",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.clamp(value: number, minimum: number, maximum: number): number",
    description: "按 Math.min(Math.max(Number(value), Number(minimum)), Number(maximum)) 计算，不访问游戏状态，也不单独校验上下界顺序。",
    returns: "number",
    thread: "Node 线程",
    async: "同步",
    errors: "输入遵循 JavaScript Number() 转换规则。minimum 大于 maximum 时仍按上述公式返回结果，不会抛出 RangeError。",
    example: "const inputVolume = 1.2;\nconst volume = mcpe.compute.clamp(inputVolume, 0, 1);"
  },
  {
    id: "mcpe.Compute.contains",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.contains(point: Vec3, box: Aabb): boolean",
    description: "判断坐标是否位于轴对齐包围盒内。",
    returns: "boolean",
    thread: "Node 线程",
    async: "同步",
    errors: "按 JavaScript 比较运算检查 point 与 box 的坐标字段，不会另外校验有限性或包围盒边界顺序。",
    example: "const position = { x: 8, y: 64, z: 8 };\nconst inside = mcpe.compute.contains(position, { min: { x: 0, y: 0, z: 0 }, max: { x: 16, y: 80, z: 16 } });"
  },
  {
    id: "mcpe.Compute.vec3Add",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Add(left: Vec3, right: Vec3): Vec3",
    description: "同步计算两个有限三维向量的逐分量和。结果是冻结的值对象，在 Node isolate 执行，不访问游戏对象。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example: "const sum = mcpe.compute.vec3Add({ x: 1, y: 2, z: 3 }, { x: 4, y: 5, z: 6 });\nconsole.log(sum); // { x: 5, y: 7, z: 9 }"
  },
  {
    id: "mcpe.Compute.vec3Subtract",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Subtract(left: Vec3, right: Vec3): Vec3",
    description: "同步计算两个有限三维向量的逐分量差。结果是冻结的值对象，不读取游戏状态。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example: "const offset = mcpe.compute.vec3Subtract({ x: 9, y: 7, z: 5 }, { x: 1, y: 2, z: 3 });\nconsole.log(offset); // { x: 8, y: 5, z: 2 }"
  },
  {
    id: "mcpe.Compute.vec3Scale",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Scale(vector: Vec3, scale: number): Vec3",
    description: "同步将有限三维向量乘以一个有限缩放系数。负数可用于反向向量。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "向量分量或 scale 不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example: "const scaled = mcpe.compute.vec3Scale({ x: 1, y: -2, z: 3 }, 0.5);\nconsole.log(scaled); // { x: 0.5, y: -1, z: 1.5 }"
  },
  {
    id: "mcpe.Compute.vec3Dot",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Dot(left: Vec3, right: Vec3): number",
    description: "同步返回两个有限三维向量的点积。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example: "const product = mcpe.compute.vec3Dot({ x: 1, y: 2, z: 3 }, { x: 4, y: 5, z: 6 });\nconsole.log(product); // 32"
  },
  {
    id: "mcpe.Compute.vec3Cross",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Cross(left: Vec3, right: Vec3): Vec3",
    description: "同步计算两个有限三维向量的叉积，并返回冻结的值对象。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果超出有限数值范围时抛 RangeError。",
    example: "const normal = mcpe.compute.vec3Cross({ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 });\nconsole.log(normal); // { x: 0, y: 0, z: 1 }"
  },
  {
    id: "mcpe.Compute.vec3Length",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Length(vector: Vec3): number",
    description: "同步计算有限三维向量的欧氏长度。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。长度超出有限数值范围时抛 RangeError。",
    example: "const length = mcpe.compute.vec3Length({ x: 2, y: 3, z: 6 });\nconsole.log(length); // 7"
  },
  {
    id: "mcpe.Compute.vec3Normalize",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Normalize(vector: Vec3): Vec3",
    description: "同步返回有限三维向量的单位向量。输入是零向量时返回冻结的零向量。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。零向量返回 { x: 0, y: 0, z: 0 }。",
    example: "const direction = mcpe.compute.vec3Normalize({ x: 0, y: 3, z: 4 });\nconsole.log(direction); // { x: 0, y: 0.6, z: 0.8 }"
  },
  {
    id: "mcpe.Compute.vec3Floor",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Floor(vector: Vec3): Vec3",
    description: "同步对有限三维向量的每个分量向下取整，适合将世界坐标转换为方块坐标。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const block = mcpe.compute.vec3Floor({ x: 8.9, y: 64.1, z: -2.2 });\nconsole.log(block); // { x: 8, y: 64, z: -3 }"
  },
  {
    id: "mcpe.Compute.vec3Ceil",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Ceil(vector: Vec3): Vec3",
    description: "同步对有限三维向量的每个分量向上取整。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const upper = mcpe.compute.vec3Ceil({ x: 8.1, y: 64.1, z: -2.2 });\nconsole.log(upper); // { x: 9, y: 65, z: -2 }"
  },
  {
    id: "mcpe.Compute.vec3Round",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3Round(vector: Vec3): Vec3",
    description: "同步按 JavaScript Math.round 规则对有限三维向量取整。",
    returns: "Vec3",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。",
    example: "const rounded = mcpe.compute.vec3Round({ x: 8.4, y: 64.5, z: -2.5 });\nconsole.log(rounded);"
  },
  {
    id: "mcpe.Compute.vec3DistanceSquared",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.vec3DistanceSquared(left: Vec3, right: Vec3): number",
    description: "同步返回两点的平方距离，适合只比较距离大小的范围筛选。",
    returns: "number",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入缺少 x/y/z 或分量不是有限 number 时同步抛 TypeError。结果溢出时抛 RangeError。",
    example: "const squared = mcpe.compute.vec3DistanceSquared({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 0 });\nconsole.log(squared); // 25"
  },
  {
    id: "mcpe.Compute.aabbIntersects",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbIntersects(left: Aabb, right: Aabb): boolean",
    description: "同步检测两个有限且边界合法的轴对齐包围盒。采用闭区间，面、棱或顶点接触都算相交。",
    returns: "boolean",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "缺少坐标、坐标不是有限 number，或任一 min 分量大于对应 max 时同步抛 TypeError。",
    example: "const touching = mcpe.compute.aabbIntersects(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { min: { x: 1, y: 0, z: 0 }, max: { x: 2, y: 1, z: 1 } }\n);\nconsole.log(touching); // true，两个盒子在 x=1 接触"
  },
  {
    id: "mcpe.Compute.aabbIntersection",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbIntersection(left: Aabb, right: Aabb): Aabb | null",
    description: "同步返回两个有限且边界合法的轴对齐包围盒交集。边界接触返回 min 与 max 相等的零厚度盒，无交集返回 null。",
    returns: "Aabb | null",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "缺少坐标、坐标不是有限 number，或任一 min 分量大于对应 max 时同步抛 TypeError。",
    example: "const overlap = mcpe.compute.aabbIntersection(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 2, y: 2, z: 2 } },\n  { min: { x: 1, y: 1, z: 1 }, max: { x: 3, y: 3, z: 3 } }\n);\nconsole.log(overlap); // min (1,1,1), max (2,2,2)"
  },
  {
    id: "mcpe.Compute.aabbUnion",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbUnion(left: Aabb, right: Aabb): Aabb",
    description: "同步返回包住两个 Aabb 的最小轴对齐包围盒。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "坐标不是有限 number 或 min 大于 max 时同步抛 TypeError。",
    example: "const bounds = mcpe.compute.aabbUnion(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { min: { x: -2, y: 0, z: 0 }, max: { x: 3, y: 2, z: 1 } }\n);\nconsole.log(bounds.min, bounds.max);"
  },
  {
    id: "mcpe.Compute.aabbTranslate",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbTranslate(box: Aabb, offset: Vec3): Aabb",
    description: "同步平移 Aabb 的两个角点，返回新的冻结值对象。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "box 或 offset 不是有限值对象时同步抛 TypeError，结果溢出时抛 RangeError。",
    example: "const moved = mcpe.compute.aabbTranslate(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 8, y: 64, z: 8 }\n);\nconsole.log(moved);"
  },
  {
    id: "mcpe.Compute.aabbExpand",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbExpand(box: Aabb, amount: Vec3): Aabb",
    description: "同步按三个轴向扩张 Aabb，amount 的每个分量必须非负。",
    returns: "Aabb",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入非法时抛 TypeError，amount 含负值或结果溢出时抛 RangeError。",
    example: "const searchBox = mcpe.compute.aabbExpand(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 2, y: 0.5, z: 2 }\n);\nconsole.log(searchBox);"
  },
  {
    id: "mcpe.Compute.aabbContains",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.aabbContains(box: Aabb, point: Vec3): boolean",
    description: "同步判断点是否位于 Aabb 内，边界点视为包含。",
    returns: "boolean",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入坐标不是有限值或盒边界非法时同步抛 TypeError。",
    example: "const inside = mcpe.compute.aabbContains(\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } },\n  { x: 1, y: 0.5, z: 0.5 }\n);\nconsole.log(inside); // true"
  },
  {
    id: "mcpe.Compute.rayAabb",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.rayAabb(origin: Vec3, direction: Vec3, box: Aabb, maxDistance?: number): RayAabbResult",
    description: "同步使用 slab 算法测试射线和 Aabb。direction 不要求归一化，返回的 distance 是沿 direction 的参数值。",
    returns: "RayAabbResult",
    thread: "Node isolate",
    async: "同步 · 纯数据",
    errors: "输入不是有限值、maxDistance 为负数或不是有限数值/Infinity 时同步抛 TypeError。",
    example: "const hit = mcpe.compute.rayAabb(\n  { x: -2, y: 0.5, z: 0.5 },\n  { x: 1, y: 0, z: 0 },\n  { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } }\n);\nif (hit.hit) console.log(hit.distance, hit.point, hit.normal);"
  },
  {
    id: "mcpe.Compute.add",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.add(...values: readonly number[]): Promise<number>",
    description: "把数值计算排入 Compute worker。输入按值复制，结果回到当前模组的 Node isolate，worker 队列容量不设上限。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors: "参数非数值或非有限值时返回稳定错误。输入批次限制为最多 64 个数值，计算队列容量不设上限。",
    example: "const total = await mcpe.compute.add(1, 2, 3);"
  },
  {
    id: "mcpe.Compute.subtract",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.subtract(...values: readonly number[]): Promise<number>",
    description: "把多个有限数值按从左到右的顺序相减，输入和结果都只在 Compute worker 间传递数值副本。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example: "const remaining = await mcpe.compute.subtract(100, 25, 5);\nconsole.log(remaining); // 70"
  },
  {
    id: "mcpe.Compute.multiply",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.multiply(...values: readonly number[]): Promise<number>",
    description: "计算有限数值的乘积，输入按值复制到 Compute worker。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example: "const area = await mcpe.compute.multiply(4, 6);\nconsole.log(area); // 24"
  },
  {
    id: "mcpe.Compute.divide",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.divide(left: number, right: number): Promise<number>",
    description: "用 left 除以 right，并在计算 worker 校验除数和有限数值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "参数必须是有限数值，除数不能为 0。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const ratio = await mcpe.compute.divide(21, 3);\nconsole.log(ratio); // 7"
  },
  {
    id: "mcpe.Compute.min",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.min(...values: readonly number[]): Promise<number>",
    description: "从有限数值列表中返回最小值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example: "const lowest = await mcpe.compute.min(8, 3, 12, -1);\nconsole.log(lowest); // -1"
  },
  {
    id: "mcpe.Compute.max",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.max(...values: readonly number[]): Promise<number>",
    description: "从有限数值列表中返回最大值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "至少需要一个数值，最多 64 个。参数非有限或数量越界时拒绝。计算队列容量不设上限，宿主停止时以 ENGINE_STOPPING 结束。",
    example: "const highest = await mcpe.compute.max(8, 3, 12, -1);\nconsole.log(highest); // 12"
  },
  {
    id: "mcpe.Compute.lerp",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.lerp(left: number, right: number, amount: number): Promise<number>",
    description: "按 left + (right - left) * amount 计算线性插值，不会自动限制 amount 的范围。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "三个参数都必须是有限数值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const midpoint = await mcpe.compute.lerp(10, 30, 0.5);\nconsole.log(midpoint); // 20"
  },
  {
    id: "mcpe.Compute.abs",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.abs(value: number): Promise<number>",
    description: "在计算 worker 返回有限数值的绝对值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "参数必须是有限数值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const magnitude = await mcpe.compute.abs(-12);\nconsole.log(magnitude); // 12"
  },
  {
    id: "mcpe.Compute.sqrt",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.sqrt(value: number): Promise<number>",
    description: "在计算 worker 计算有限非负数值的平方根。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "负数返回 COMPUTE_SQRT_DOMAIN，非有限参数或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const root = await mcpe.compute.sqrt(81);\nconsole.log(root); // 9"
  },
  {
    id: "mcpe.Compute.sin",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.sin(value: number): Promise<number>",
    description: "计算以弧度为单位的正弦值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "参数必须是有限弧度值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const value = await mcpe.compute.sin(Math.PI / 2);\nconsole.log(value); // 1"
  },
  {
    id: "mcpe.Compute.cos",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.compute.cos(value: number): Promise<number>",
    description: "计算以弧度为单位的余弦值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步 · side both",
    errors: "参数必须是有限弧度值。参数错误或宿主停止时 Promise 拒绝。计算队列容量不设上限。",
    example: "const value = await mcpe.compute.cos(0);\nconsole.log(value); // 1"
  }
);

apiEntries.push(
  {
    "id": "mcpe.Ui.showDialog",
    "category": "oop",
    "signature": "mcpe.ui.showDialog(definition: UiDialogDefinition, options?: RequestOptions): Promise<UiDialogChoice>",
    "description": "通过当前模组的 Ui 对象调用。打开原生对话框。传入 title、message、acceptLabel 和可选的 declineLabel。省略 declineLabel 可只显示一个按钮。打开前触发 ui.dialog.show.before，打开结果发给 ui.dialog.show.after，玩家的选择通过 Promise 返回。 本地房主的 both 模组可通过客户端表面使用，Runtime.hasClientSurface 用于判断可用性。",
    "returns": "Promise<\"accepted\" | \"declined\" | \"dismissed\">",
    "thread": "Node → 游戏界面线程 → Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message、活动世界和可用的客户端表面。标题或按钮为空、文本含 NUL、正文超过 4096 UTF-8 字节、标题超过 512 字节或按钮文本超过 128 字节时返回 UI_DIALOG_INVALID_DEFINITION。before 可取消，最多等待 20 游戏 tick。断开连接或停止宿主会拒绝等待中的调用。 模组卸载后调用以 MOD_UNLOADED 拒绝。 缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。",
    "example": "if (!(await Runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst ui = new mcpe.Ui();\nconst choice = await ui.showDialog({\n  title: \"开始挑战\", message: \"现在进入挑战吗？\",\n  acceptLabel: \"开始\", declineLabel: \"稍后\"\n});\nconsole.log(choice);",
    "side": "client"
  },
  {
    "id": "mcpe.Ui.toast",
    "category": "oop",
    "signature": "mcpe.ui.toast(text: string, options?: UiToastOptions): Promise<void>",
    "description": "通过当前模组的 Ui 对象调用。通过原版 ToastManager 显示普通通知，约 3 秒并保留进出场动画。只在已连接客户端运行，远程客户端默认可用。ui.toast.show.before/after 向所有已加载模组广播，任一模组取消即拒绝，gate 最多等待 20 个游戏 tick。 本地房主的 both 模组可通过客户端表面使用，Runtime.hasClientSurface 用于判断可用性。",
    "returns": "Promise<void>",
    "thread": "游戏 UI 队列 -> Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message。未连接返回 WORLD_NOT_CONNECTED，缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_TOAST_INVALID_TEXT。durationMs 当前返回 UI_TOAST_DURATION_UNSUPPORTED，remoteWorld=false 在远程客户端返回 UI_TOAST_REMOTE_WORLD_DISABLED。UI 不可用返回 UI_UNAVAILABLE。取消、超时或生命周期变化分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "if (!(await Runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nawait mcpe.ui.toast(\"加载完成\", { remoteWorld: true });",
    "side": "client"
  },
  {
    "id": "mcpe.Ui.playSound",
    "category": "oop",
    "side": "client",
    "signature": "mcpe.ui.playSound(soundId: string, options?: UiSoundOptions): Promise<UiSoundResult>",
    "description": "通过当前模组的 Ui 对象调用。通过原版本地 SoundEngine 播放已注册音效。soundId 为音效资源 ID，options.volume 默认 1、范围 0..1，pitch 默认 1、必须为正有限数值。播放尊重客户端静音、音量和设备设置，提交后返回成功，不进行网络广播。 本地房主的 both 模组可通过客户端表面使用，Runtime.hasClientSurface 用于判断可用性。",
    "returns": "Promise<UiSoundResult>",
    "thread": "Node -> 客户端游戏 tick/SoundEngine -> Node",
    "async": "异步 · client only",
    "errors": "需要 ui.message。缺少客户端表面或清单为 server 时返回 CLIENT_ONLY_API，未连接返回 WORLD_NOT_CONNECTED。未注册音效返回 UI_SOUND_NOT_FOUND，声音引擎不可用返回 UI_SOUND_UNAVAILABLE，自定义声音没有可播放资源时返回 UI_SOUND_RESOURCE_UNAVAILABLE；无效参数返回 INVALID_OPERATION_ARGUMENTS，原生重放数值无效返回 INVALID_UI_SOUND_OPTIONS。ui.sound.play.before 可由任一模组取消，20 个游戏 tick 超时默认拒绝。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "if (!(await Runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await mcpe.ui.playSound(\"random.pop\", { volume: 0.6, pitch: 1.2 });\nconsole.log(result.soundId, result.accepted);"
  },
  {
    "id": "mcpe.Ui.broadcast",
    "category": "oop",
    "signature": "mcpe.ui.broadcast(worldId: WorldId, text: string, options?: RequestOptions): Promise<UiTextResult>",
    "description": "通过当前模组的 Ui 对象调用。在服务端向当前世界各维度中已上线的玩家发送无署名的原版普通文本消息。执行时重新取在线名单，包括主机回环与已生成且连接正常的远端玩家。ui.broadcast.before/after 向所有已加载模组广播，任一模组取消即拒绝，gate 最多等待 20 个游戏 tick。playerCount 是已提交发送的人数。",
    "returns": "Promise<UiTextResult>",
    "thread": "Node -> 服务端游戏 tick -> Node",
    "async": "异步 · server only",
    "errors": "需要 ui.message。客户端调用返回 SERVER_ONLY_API，未连接返回 WORLD_NOT_CONNECTED。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_BROADCAST_INVALID_TEXT。取消、超时或生命周期变化分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 清单声明 ui.message。\nif (!(await Runtime.isServer())) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await mcpe.ui.broadcast(connection.worldId, \"服务器将在一分钟后保存\");\nconsole.log(result.accepted, result.playerCount);",
    "side": "server"
  },
  {
    "id": "mcpe.Ui.showTip",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.ui.showTip(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    "description": "通过当前模组的 Ui 对象调用。服务端用 TextPacket Type 4 向一名玩家显示约 40 个游戏 tick 的 tip，同栏后续 tip 会覆盖之前内容。playerId 可为玩家名或 EntityUniqueID，省略、空值或空字符串时使用宿主本地玩家。所有已加载模组通过 ui.tip.show.before/after 观察和取消，任一取消立即拒绝且只结算一次。",
    "returns": "Promise<UiTargetTextResult>",
    "thread": "Node -> 服务端游戏 tick -> Node",
    "async": "异步 · server only",
    "errors": "需要 ui.message。客户端调用返回 SERVER_ONLY_API，世界不可用返回 WORLD_NOT_CONNECTED/WORLD_NOT_FOUND，未在线或未加载目标返回 PLAYER_NOT_AVAILABLE，gate 后身份/连接变化返回 PLAYER_TARGET_CHANGED。文本须非空、不含 NUL，UTF-8 最多 65535 字节，无效返回 UI_TIP_INVALID_TEXT。取消、20 tick 超时和陈旧 gate 返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 清单声明 ui.message 与用于读取在线名单的 world.read。\nif (!(await Runtime.isServer())) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (!playerId) throw new Error(\"PLAYER_NOT_AVAILABLE\");\nconst result = await mcpe.ui.showTip(connection.worldId, \"目标玩家提示\", playerId);\nconsole.log(result.playerId, result.playerCount);"
  },
  {
    "id": "mcpe.Ui.showPopup",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.ui.showPopup(worldId: WorldId, title: string, subtitle?: string | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    "description": "通过当前模组的 Ui 对象调用。服务端通过兼容修复后的 TextPacket Type 3 向一名玩家显示原版 HUD popup。title 由接收端 I18n 解析，subtitle 缺省或 null 时使用空字符串并原样显示。可被物品提示或后续 popup 替换。",
    "returns": "Promise<UiTargetTextResult>",
    "thread": "Node -> 服务端游戏 tick -> Node",
    "async": "异步 · server only",
    "errors": "需要 ui.message。客户端调用返回 SERVER_ONLY_API；目标未在线返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED。title 必须非空，title 与 subtitle 都不能含 NUL，且各自 UTF-8 最多 65535 字节，无效返回 UI_POPUP_INVALID_TEXT。取消、超时、陈旧 gate 分别返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 清单声明 ui.message 与用于读取在线名单的 world.read。\nif (!(await Runtime.isServer())) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (!playerId) throw new Error(\"PLAYER_NOT_AVAILABLE\");\nconst result = await mcpe.ui.showPopup(connection.worldId, \"example.popup.title\", \"这是正文\", playerId);\nconsole.log(result.playerId, result.playerCount);"
  },
  {
    "id": "mcpe.Ui.showSystemMessage",
    "category": "oop",
    "side": "server",
    "signature": "mcpe.ui.showSystemMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>",
    "description": "通过当前模组的 Ui 对象调用。服务端通过原版 TextPacket Type 5 向一名玩家发送无署名系统聊天文本，客户端原版强制可见约 200 tick。",
    "returns": "Promise<UiTargetTextResult>",
    "thread": "Node -> 服务端游戏 tick -> Node",
    "async": "异步 · server only",
    "errors": "需要 ui.message。客户端调用返回 SERVER_ONLY_API，目标不可用返回 PLAYER_NOT_AVAILABLE，gate 后身份变化返回 PLAYER_TARGET_CHANGED。文本必须非空、不含 NUL、UTF-8 不超过 65535 字节，无效返回 UI_SYSTEM_MESSAGE_INVALID_TEXT。取消、超时或陈旧 gate 返回 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT 或 EVENT_GATE_STALE。 模组卸载后调用以 MOD_UNLOADED 拒绝。",
    "example": "// 清单声明 ui.message 与用于读取在线名单的 world.read。\nif (!(await Runtime.isServer())) throw new Error(\"SERVER_ONLY_API\");\nconst connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst snapshot = await Game.world.snapshot(connection.worldId);\nconst playerId = snapshot.playerIds[0];\nif (!playerId) throw new Error(\"PLAYER_NOT_AVAILABLE\");\nconst result = await mcpe.ui.showSystemMessage(connection.worldId, \"系统提示\", playerId);\nconsole.log(result.playerId, result.playerCount);"
  },
  {
    "id": "JavaModLoader.type",
    "category": "java",
    "side": "both",
    "signature": "loader.type<T extends JavaObject = JavaObject>(className: string): Promise<JavaClass<T>>",
    "description": "用 Java.mod(modId) 返回的视图解析类。优先使用指定模组的 DexClassLoader，未注册时回退到宿主 ClassLoader。采用 Class.forName 非初始化解析，返回的类描述符保留目标 modId，之后构造的对象句柄归调用方模组。此方法接收完整类名。",
    "returns": "Promise<JavaClass<T>>",
    "thread": "Node -> Java executor -> Node",
    "async": "异步 · Android · java.call",
    "errors": "需要 java.call。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY，空类名返回 JAVA_CLASS_NAME_EMPTY。找不到类时返回 ClassLoader 异常文本，加载器或执行器停止按生命周期错误拒绝。",
    "example": "// Android 构建，清单声明 java.call。\nconst current = await Runtime.current();\nconst loader = Java.mod(current.modId);\nconst Integer = await loader.type(\"java.lang.Integer\");\nconst max = await Java.getStatic<number>(Integer, \"MAX_VALUE\");\nconsole.log(Integer.className, Integer.modId, max);"
  },
  {
    "id": "JavaLibraryLoader.type",
    "category": "java",
    "side": "both",
    "signature": "loader.type<T extends JavaObject = JavaObject>(className: string): Promise<JavaClass<T>>",
    "description": "用 Java.library(libraryId) 返回的视图解析所选 Dex 库自身定义的类。类和全部外层类须为 public。返回的类描述符携带 libraryId 与提供者 modId，后续公开成员访问重新校验所选提供者。此方法接收完整类名。",
    "returns": "Promise<JavaClass<T>>",
    "thread": "Node -> Java executor -> Node",
    "async": "异步 · Android · java.call",
    "errors": "需要 java.call 和 kind 为 dex 的库依赖。未声明依赖返回 LIBRARY_NOT_DECLARED，库未解析或未加载返回 DEX_LIBRARY_NOT_LOADED，空类名返回 INVALID_JAVA_LIBRARY_TYPE_REQUEST，非公开类返回 JAVA_CLASS_NOT_PUBLIC。父加载器提供的同名类或类缺失按 ClassNotFoundException 拒绝。",
    "example": "// 清单声明 java.call 和 example.shared-java 的 dex 库依赖。\n// 该库定义 public com.example.Config，含 public static DEFAULT_PORT 字段。\nconst loader = Java.library(\"example.shared-java\");\nconst Config = await loader.type(\"com.example.Config\");\nconst port = await Java.getStatic<number>(Config, \"DEFAULT_PORT\");\nconsole.log(Config.libraryId, Config.modId, port);"
  },
  {
    "id": "NativeModule.call",
    "category": "native",
    "side": "both",
    "signature": "module.call<K extends keyof TFunctions>(functionName: K, ...args: NativeCallArgs<TFunctions[K]>): Promise<NativeCallResult<TFunctions[K]>>",
    "description": "通过 Native.mod(modId) 句柄调用模块的 mcpe.native.v1 on_call。全部尾随参数复制成 JSON 数组，结果经当前 jsoncpp Reader 解释后规范化成单个 JSON 值。保留 Reader 可解释的旧输入形式，非有限数拒绝，原始和规范化结果均限 1 MiB。目标属于调用方自身或已解析依赖，执行受调用方 side 约束。串行队列无容量上限，停止时取消待执行请求并等待在途调用后卸载。尾随 RequestOptions 也作为业务数据。",
    "returns": "Promise<NativeCallResult<TFunctions[K]>>",
    "thread": "Node -> Native executor -> Node",
    "async": "异步 · native.call",
    "errors": "需要 native.call。不可达、未加载或匹配多个模块分别返回 NATIVE_MODULE_NOT_DEPENDENCY、NATIVE_MODULE_NOT_LOADED、NATIVE_MODULE_ID_AMBIGUOUS。缺少 on_call 返回 NATIVE_CALL_NOT_EXPORTED，空函数名或 NUL 返回 NATIVE_FUNCTION_NAME_EMPTY。回调失败、异常、输出超过 1 MiB 或无效 JSON 分别返回 NATIVE_CALL_FAILED、NATIVE_CALL_EXCEPTION、NATIVE_CALL_RESULT_TOO_LARGE、NATIVE_CALL_RESULT_INVALID_JSON。",
    "example": "// 清单声明 native.call，并依赖已加载的 example.fast 模组。\n// 模块的 on_call 提供 findPath(start, end)，返回坐标数组。\ntype Point = { x: number; y: number; z: number };\ntype FastExports = { findPath(start: Point, end: Point): Point[] };\nconst fast = Native.mod<FastExports>(\"example.fast\");\nconst path = await fast.call(\"findPath\", { x: 0, y: 64, z: 0 }, { x: 12, y: 64, z: 8 });\nconsole.log(path.map(point => point.x));"
  },
  {
    "id": "NativeLibrary.call",
    "category": "native",
    "side": "both",
    "signature": "library.call<K extends string & keyof TExports>(functionName: K, ...args: NativeCallArgs<TExports[K]>): Promise<NativeCallResult<TExports[K]>>",
    "description": "通过 Native.library(libraryId) 句柄调用选中库的 on_call。函数名和全部尾随 JSON 参数复制后交给提供者分派，共用串行 Native executor。结果经当前 jsoncpp Reader 解释后规范化，保留其可解释输入形式，非有限数拒绝，原始和规范化结果均限 1 MiB。调用受调用方 side 约束，库提供者清单决定 ABI 能力。尾随 RequestOptions 也作为业务数据。",
    "returns": "Promise<NativeCallResult<TExports[K]>>",
    "thread": "Node -> Native executor -> Node",
    "async": "异步 · Android · native.call",
    "errors": "需要 native.call 和 kind 为 native 的库依赖。未声明库返回 LIBRARY_NOT_DECLARED，库未解析或加载失败返回 NATIVE_LIBRARY_NOT_LOADED。参数格式错误返回 INVALID_NATIVE_LIBRARY_CALL，空函数名或 NUL 返回 NATIVE_FUNCTION_NAME_EMPTY。on_call 失败、异常、输出超过 1 MiB 或无效 JSON 按对应 NATIVE_CALL_* 错误拒绝。",
    "example": "// 清单声明 native.call 和 example.shared-native 的 native 库依赖。\n// 所选库的 on_call 提供 scaleGain(value)，返回 number。\ntype GainExports = { scaleGain(value: number): number };\nconst library = Native.library<GainExports>(\"example.shared-native\");\nconst gain = await library.call(\"scaleGain\", 0.8);\nconsole.log(gain.toFixed(2));"
  },
  {
    "id": "events.off",
    "category": "events",
    "side": "both",
    "signature": "events.off(subscription: Subscription): void",
    "description": "同步解除 on、once、before 或 after 返回的订阅，并更新 active 状态。后续事件派发跳过该订阅。重复解除与模组卸载后调用保持幂等，已经开始的监听器继续完成。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步取消订阅",
    "errors": "无需宿主能力权限。参数为本事件总线返回的 Subscription，重复调用安全。",
    "example": "const subscription = events.on<{ value: number }>(\"example:changed\", data => {\n  console.log(data.value);\n});\nawait events.dispatch(\"example:changed\", { value: 1 });\nevents.off(subscription);\nconsole.log(subscription.active); // false\nawait events.dispatch(\"example:changed\", { value: 2 });"
  }
);

apiEntries.push(
  {
    "id": "mcpe.Storage.get",
    "category": "oop",
    "signature": "mcpe.storage.get<T extends JsonValue>(key: string, options?: RequestOptions): Promise<T | null>",
    "description": "通过当前模组的 Storage 包装调用。在 Storage worker 中读取当前模组隔离目录的 JSON 键。键必须为非空且 UTF-8 编码后不超过 512 字节，不能含 NUL。键不存在时返回 null，数据不会跨模组共享。",
    "returns": "Promise<T | null>",
    "thread": "Storage worker -> Node",
    "async": "异步",
    "errors": "需要 storage.read。键无效返回 STORAGE_INVALID_KEY；目录文件无法打开返回 STORAGE_OPEN_FAILED；文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE；JSON 无效或根值不是对象时返回 STORAGE_DOCUMENT_CORRUPT；worker 异常返回 STORAGE_TASK_EXCEPTION。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。Storage worker 队列容量不设上限。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "const settings = await mcpe.storage.get<{ sound: boolean }>(\"settings\");\nif (settings) console.log(settings.sound);\nelse console.log(\"当前值为 null 或该键尚未保存\");",
    "side": "both"
  },
  {
    "id": "mcpe.Storage.set",
    "category": "oop",
    "signature": "mcpe.storage.set<T extends JsonValue>(key: string, value: T, options?: RequestOptions): Promise<void>",
    "description": "通过当前模组的 Storage 包装调用。业务值按 JS JSON.stringify 的 JSON 语义复制，-0 保存为 0。字符串和嵌套对象字段名完整保留 NUL、中文、emoji 与孤立 UTF-16 单元，有限数字保留该次 JSON 序列化的数值。顶层键为非空有效 UTF-8，编码后最多 512 字节且不能含 NUL。单值最多 1 MiB，文档最多 4 MiB，沿同一 Storage worker 原子文件提交。",
    "returns": "Promise<void>",
    "thread": "Storage worker -> Node",
    "async": "异步",
    "errors": "需要 storage.write。undefined、非有限数字、函数、Symbol、BigInt 及其嵌套值在提交前以 STORAGE_INVALID_VALUE 拒绝。键无效返回 STORAGE_INVALID_KEY，值序列化后超过 1 MiB 返回 STORAGE_VALUE_TOO_LARGE，文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE。读取、写入或提交失败分别返回 STORAGE_OPEN_FAILED、STORAGE_WRITE_FAILED、STORAGE_COMMIT_FAILED；文档损坏返回 STORAGE_DOCUMENT_CORRUPT，worker 异常返回 STORAGE_TASK_EXCEPTION。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。Storage worker 队列容量不设上限。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "const value = { text: \"前缀\\u0000中文🙂\", precise: 0.12345678901234566 };\nawait mcpe.storage.set(\"settings\", value);",
    "side": "both"
  },
  {
    "id": "mcpe.Storage.remove",
    "category": "oop",
    "signature": "mcpe.storage.remove(key: string, options?: RequestOptions): Promise<void>",
    "description": "通过当前模组的 Storage 包装调用。删除当前模组目录中的一个数据键。键必须为非空且 UTF-8 编码后不超过 512 字节，不能含 NUL。",
    "returns": "Promise<void>",
    "thread": "Storage worker -> Node",
    "async": "异步",
    "errors": "需要 storage.write。键无效返回 STORAGE_INVALID_KEY；文档超过 4 MiB、损坏或无法读取时分别返回 STORAGE_DOCUMENT_TOO_LARGE、STORAGE_DOCUMENT_CORRUPT、STORAGE_OPEN_FAILED；写入或提交失败时返回 STORAGE_WRITE_FAILED 或 STORAGE_COMMIT_FAILED。删除不存在的键会成功。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "await mcpe.storage.remove(\"temporary-cache\");",
    "side": "both"
  },
  {
    "id": "mcpe.Storage.clear",
    "category": "oop",
    "signature": "mcpe.storage.clear(options?: RequestOptions): Promise<void>",
    "description": "通过当前模组的 Storage 包装调用。清空当前模组私有命名空间中的全部键。",
    "returns": "Promise<void>",
    "thread": "Storage worker -> Node",
    "async": "异步",
    "errors": "需要 storage.write。文档超过 4 MiB 或损坏时返回 STORAGE_DOCUMENT_TOO_LARGE 或 STORAGE_DOCUMENT_CORRUPT；文件写入或提交失败时返回 STORAGE_WRITE_FAILED 或 STORAGE_COMMIT_FAILED。宿主停止或模组代数失效分别返回 ENGINE_STOPPING、MOD_GENERATION_EXPIRED。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "// 清空当前模组命名空间中的全部持久键。\nawait mcpe.storage.clear();",
    "side": "both"
  },
  {
    "id": "mcpe.Storage.compareAndSet",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.storage.compareAndSet(key: string, expected: JsonValue | undefined, replacement: JsonValue | undefined, options?: RequestOptions): Promise<StorageCompareAndSetResult>",
    "description": "通过当前模组的 Storage 包装调用。在同一次 Storage worker 请求内读取、比较并替换当前模组的一个键。expected=undefined 匹配缺失键，expected=null 匹配实际保存的 JSON null；replacement=undefined 删除键。JSON 对象按字段和值比较，字段顺序忽略，数组保留顺序，数字按 JSON 数值比较，布尔值与数字分别比较。返回 applied 和 current:{found,value}，成功时 current 为提交后的值，比较失败时 current 为当时的值。预期值和替换值在调用时按 Storage.set 的 JSON 语义复制。",
    "returns": "Promise<StorageCompareAndSetResult>",
    "thread": "Node -> Storage worker 原子比较与文件提交 -> Node",
    "async": "异步 · both · storage.write",
    "errors": "需要 storage.write。必须显式传入 expected 和 replacement，undefined 可作为参数。缺少参数返回 STORAGE_COMPARE_ARGUMENTS_REQUIRED，非 JSON 值返回 STORAGE_INVALID_VALUE。键无效返回 STORAGE_INVALID_KEY，单值超过 1 MiB 返回 STORAGE_VALUE_TOO_LARGE，文档超过 4 MiB 返回 STORAGE_DOCUMENT_TOO_LARGE。文件读写、提交与文档损坏沿用 Storage 错误。宿主停止或模组代数失效返回 ENGINE_STOPPING 或 MOD_GENERATION_EXPIRED。比较失败通过 applied:false 返回，普通 signal/timeoutMs 不取消已入队请求。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "const created = await mcpe.storage.compareAndSet(\"selection\", undefined, null);\nconsole.log(created.applied, created.current.found, created.current.value);\nconst selected = await mcpe.storage.compareAndSet(\"selection\", null, { id: \"example:first\" });\nif (selected.applied) console.log(selected.current);\nelse console.log(\"该次比较读到的状态\", selected.current);"
  },
  {
    "id": "mcpe.Storage.batch",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.storage.batch(operations: readonly StorageBatchOperation[], options?: RequestOptions): Promise<StorageBatchResult>",
    "description": "通过当前模组的 Storage 包装调用。原子执行当前模组的结构化 set/remove 操作数组。set 使用 {op:'set',key,value}，remove 使用 {op:'remove',key}，每项可加 expected 条件。省略 expected 时无条件，显式 expected:undefined 匹配缺失键，expected:null 匹配 JSON null。整批先校验参数，再在 worker 对同一份批前文档比较全部条件，按顺序应用操作并一次重命名提交。任一条件不匹配时返回 applied:false 和批前值。current 按输入顺序返回 {key,found,value}，重复键均返回该键最终状态。空批次返回 applied:true、current:[]。文件提交失败时保留原文档并拒绝 Promise。",
    "returns": "Promise<StorageBatchResult>",
    "thread": "Node -> Storage worker 单次文件提交 -> Node",
    "async": "异步 · both · storage.write",
    "errors": "需要 storage.write。结构、操作名或字段无效返回 STORAGE_INVALID_BATCH，非 JSON 值返回 STORAGE_INVALID_VALUE，键无效返回 STORAGE_INVALID_KEY。每个设置值和预期值最多 1 MiB，最终文档最多 4 MiB，超限分别返回 STORAGE_VALUE_TOO_LARGE 或 STORAGE_DOCUMENT_TOO_LARGE。文件读写、提交、损坏与生命周期错误沿用 Storage 方法。操作数与队列均不设数量上限，参数和值大小限制继续生效。普通 signal/timeoutMs 不取消已入队请求。 模组卸载后新调用返回 MOD_UNLOADED。",
    "example": "const result = await mcpe.storage.batch([\n  { op: \"set\", key: \"settings\", value: { sound: true } },\n  { op: \"set\", key: \"selection\", value: null, expected: undefined },\n  { op: \"remove\", key: \"temporary-cache\" }\n]);\nconsole.log(result.applied, result.current);"
  },
  {
    "id": "mcpe.Render.submit",
    "category": "oop",
    "signature": "mcpe.render.submit(passId: \"hud\", commands: readonly RenderCommand[], options?: RequestOptions): Promise<RenderReceipt>",
    "description": "通过当前模组的 Render 包装调用。向客户端 HUD 提交有序绘制批次。text 绘制带阴影的文本，rect 填充纯色矩形，progress 从左到右填充进度，texture 将活动资源包中的完整纹理缩放到目标矩形。提交使用独立无界队列，绘制回执经 Node 完成队列返回。 需要客户端表面与活动世界，本地房主的 both 模组可通过客户端表面使用。",
    "returns": "Promise<RenderReceipt>",
    "thread": "HUD render thread -> Node completion queue",
    "async": "异步入队 · client only",
    "errors": "需要 render.submit、活动世界和可用的客户端表面。其他通道返回 RENDER_PASS_UNSUPPORTED，未知操作返回 RENDER_COMMAND_UNSUPPORTED，结构错误返回 INVALID_RENDER_COMMAND。文本必须非空，超过 4096 UTF-8 字节会返回 RENDER_TEXT_TOO_LARGE。坐标和矩形边界必须在 ±32768 内，宽高须为有限正数且不超过 32768。颜色使用 #RRGGBB 或 #RRGGBBAA，fraction 使用 0 到 1。纹理路径必须以 textures/ 开头，路径无效返回 INVALID_RENDER_TEXTURE，加载不到纹理时整批以 RENDER_TEXTURE_NOT_FOUND 拒绝。未连接、缺少客户端表面或清单为 server、世界关闭或宿主停止分别返回 WORLD_NOT_CONNECTED、CLIENT_ONLY_API、WORLD_CLOSED 或 ENGINE_STOPPING。 模组卸载后新调用返回 MOD_UNLOADED。普通请求选项保持已入队绘制的生命周期处理。",
    "example": "if (!(await mcpe.runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nif (!(await mcpe.runtime.connection()).connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst receipt = await mcpe.render.submit(\"hud\", [\n  { op: \"rect\", x: 8, y: 8, width: 120, height: 30, color: \"#121922d9\" },\n  { op: \"text\", text: \"任务进度\", x: 12, y: 12, color: \"#ffffff\" },\n  { op: \"progress\", x: 12, y: 26, width: 112, height: 8,\n    color: \"#55cc88\", backgroundColor: \"#334455\", fraction: 0.65 }\n]);\nconsole.log(receipt.frameId, receipt.commandCount);",
    "side": "client"
  },
  {
    "id": "mcpe.Render.submitWorld",
    "category": "oop",
    "signature": "mcpe.render.submitWorld(dimensionId, commands, options?): Promise<WorldRenderReceipt>",
    "description": "通过当前模组的 Render 包装调用。在客户端世界绘制一帧带深度遮挡的线段或线框盒。坐标使用世界坐标。该方法也可通过 mcpe.render.submitWorld 调用。 需要客户端表面与活动世界，本地房主的 both 模组可通过客户端表面使用。",
    "returns": "Promise<WorldRenderReceipt>",
    "thread": "世界渲染线程 → Node",
    "async": "异步 · client only",
    "errors": "需要 render.submit。维度与渲染中的维度不符时返回 RENDER_DIMENSION_MISMATCH。坐标必须有限且绝对值不超过 30000000，box 的每个 to 分量都必须大于 from。 模组卸载后新调用返回 MOD_UNLOADED。普通请求选项保持已入队绘制的生命周期处理。",
    "example": "// 清单声明 render.submit 与用于读取位置、维度的 world.read。\nif (!(await mcpe.runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nif (!(await mcpe.runtime.connection()).connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst player = await mcpe.runtime.currentPlayer();\nif (!player) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst position = await player.position();\nconst dimensions = await mcpe.world(player.worldId).listDimensions();\nconst dimension = dimensions.find(value => value.numericId === position.dimensionId);\nif (!dimension) throw new Error(\"DIMENSION_NOT_FOUND\");\nconst receipt = await mcpe.render.submitWorld(dimension.dimensionId, [\n  { op: \"line\", from: { x: position.x, y: position.y, z: position.z },\n    to: { x: position.x, y: position.y + 3, z: position.z }, color: \"#33ccffaa\" }\n]);\nconsole.log(receipt.dimensionId, receipt.frameId);",
    "side": "client"
  },
  {
    "id": "mcpe.Render.setLayer",
    "category": "oop",
    "signature": "mcpe.render.setLayer(layerId, commands, options?): Promise<RenderLayerReceipt>",
    "description": "通过当前模组的 Render 包装调用。创建或替换当前模组的持久 HUD 层。层在每个 HUD 绘制帧按命令数组渲染，直到移除或世界结束。持久层依模组 ID 和层 ID 排序，再绘制一次性批次。 需要客户端表面与活动世界，本地房主的 both 模组可通过客户端表面使用。",
    "returns": "Promise<RenderLayerReceipt>",
    "thread": "HUD 渲染线程 → Node",
    "async": "异步 · client only",
    "errors": "需要 render.submit。层 ID 为 1 到 128 字节，仅允许小写字母、数字、下划线、短横线、点和斜线。纹理缺失时返回 RENDER_TEXTURE_NOT_FOUND，旧层继续使用。 模组卸载后新调用返回 MOD_UNLOADED。普通请求选项保持已入队绘制的生命周期处理。",
    "example": "if (!(await mcpe.runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nif (!(await mcpe.runtime.connection()).connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst receipt = await mcpe.render.setLayer(\"quest\", [\n  { op: \"rect\", x: 8, y: 8, width: 96, height: 14, color: \"#00000080\" },\n  { op: \"text\", text: \"任务进行中\", x: 12, y: 10, color: \"#ffffff\" }\n]);\nconsole.log(receipt.layerId, receipt.commandCount);\n// 任务结束时使用 mcpe.render.removeLayer(\"quest\")。",
    "side": "client"
  },
  {
    "id": "mcpe.Render.removeLayer",
    "category": "oop",
    "signature": "mcpe.render.removeLayer(layerId, options?): Promise<RenderLayerRemovalReceipt>",
    "description": "通过当前模组的 Render 包装调用。从 HUD 移除当前模组的持久层。移除尚未创建的层会完成请求并返回 removed=false。 需要客户端表面与活动世界，本地房主的 both 模组可通过客户端表面使用。",
    "returns": "Promise<RenderLayerRemovalReceipt>",
    "thread": "HUD 渲染线程 → Node",
    "async": "异步 · client only",
    "errors": "需要 render.submit 和有效层 ID。未连接世界调用返回 WORLD_NOT_CONNECTED。 模组卸载后新调用返回 MOD_UNLOADED。普通请求选项保持已入队绘制的生命周期处理。",
    "example": "if (!(await mcpe.runtime.hasClientSurface())) throw new Error(\"CLIENT_ONLY_API\");\nif (!(await mcpe.runtime.connection()).connected) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await mcpe.render.removeLayer(\"quest\");\nconsole.log(result.layerId, result.removed);",
    "side": "client"
  },
  {
    "id": "mcpe.Runtime.getLoadPlan",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.getLoadPlan(): Promise<ModLoadPlanSnapshot>",
    "description": "读取当前宿主依赖解析与暂存计划的值副本，包含受阻模组和诊断。此包装复用 Runtime.getLoadPlan，启动阶段可查询。resolved 表示进入计划，异步脚本错误由宿主日志报告。",
    "returns": "Promise<ModLoadPlanSnapshot>",
    "thread": "Node -> 宿主互斥快照 -> Node",
    "async": "异步 · side both",
    "errors": "沿 Runtime.getLoadPlan 返回宿主和模组错误，包装卸载后返回 MOD_UNLOADED。",
    "example": "const plan = await mcpe.runtime.getLoadPlan();\nconst blocked = plan.mods.filter(mod => mod.state === \"blocked\");\nconsole.log(blocked.map(mod => mod.modId));\nfor (const library of plan.libraries) console.log(library.consumerModId, library.libraryId, library.providerModId, library.version);"
  },
  {
    "id": "mcpe.Runtime.current",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.current(): Promise<CurrentModInfo>",
    "description": "通过当前模组的 Runtime 包装调用。读取当前模组版本、execution.side 和 manifest 直接声明的模组/库依赖。依赖 version 字段保留声明的 SemVer 范围，不是最终锁定版本。executionSide 是允许范围，不表示启动阶段过滤代码，也不等于当前实例实际运行端。",
    "returns": "Promise<CurrentModInfo>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "当前模组上下文不存在时返回 MOD_NOT_FOUND；Node 上下文已卸载时返回 MOD_UNLOADED。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const current = await mcpe.runtime.current();\nconsole.log(current.modId, current.version, current.executionSide);\nfor (const dependency of current.dependencies) console.log(dependency.id, dependency.version);"
  },
  {
    "id": "mcpe.Runtime.side",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.side(): Promise<\"server\" | \"client\" | \"none\">",
    "description": "通过当前模组的 Runtime 包装调用。读取当前模组默认的世界执行侧。本地房主的 both 模组默认 server，明确 client 模组为 client；未连接时为 none。界面方法按客户端表面能力自动路由。",
    "returns": "Promise<\"server\" | \"client\" | \"none\">",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "没有活动世界时返回 none。Node 上下文卸载后返回 MOD_UNLOADED。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const side = await mcpe.runtime.side();\nconsole.log(side); // server、client 或 none"
  },
  {
    "id": "mcpe.Runtime.isServer",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.isServer(): Promise<boolean>",
    "description": "通过当前模组的 Runtime 包装调用。判断当前脚本是否运行在服务端上下文。用于在调用 server-only API 前选择分支。",
    "returns": "Promise<boolean>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "没有活动世界时返回 false。Node 上下文卸载后返回 MOD_UNLOADED。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const isServer = await mcpe.runtime.isServer();\nif (isServer) console.log(\"当前模组默认使用服务端世界上下文\");"
  },
  {
    "id": "mcpe.Runtime.isClient",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.isClient(): Promise<boolean>",
    "description": "通过当前模组的 Runtime 包装调用。判断活动世界是否为客户端世界副本，可用于选择客户端世界逻辑分支。界面、HUD 或 Android 可以通过 Runtime.hasClientSurface() 查询。",
    "returns": "Promise<boolean>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "没有活动世界时返回 false。Node 上下文卸载后返回 MOD_UNLOADED。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const isClient = await mcpe.runtime.isClient();\nconsole.log(isClient, await mcpe.runtime.hasClientSurface());"
  },
  {
    "id": "mcpe.Runtime.hasClientSurface",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.hasClientSurface(): Promise<boolean>",
    "description": "通过当前模组的 Runtime 包装调用。查询宿主是否拥有客户端表面且清单允许使用。本地房主的 both 模组即使 Runtime.side() 为 server 也可返回 true，界面、渲染与 LocalPlayer 专属读取会路由本机前端。专用服务端与 execution.side 为 server 的模组返回 false。",
    "returns": "Promise<boolean>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "进世界前也可以查询。实际界面和 Android 方法仍各自检查所需能力、连接和平台。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const available = await mcpe.runtime.hasClientSurface();\nconsole.log(\"客户端表面可用\", available);"
  },
  {
    "id": "mcpe.Runtime.connection",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.connection(): Promise<RuntimeConnection>",
    "description": "通过当前模组的 Runtime 包装调用。读取当前世界连接值快照。本机直接托管及绑定同进程集成服务端时 kind 为 local，独立远端连接时为 remote，未连接时为 none。集成房主的两侧共用同一 Node 与依赖图，both 默认服务端权威 API。",
    "returns": "Promise<RuntimeConnection>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "没有可用世界时返回 connected=false、kind=none，不会因未连接而拒绝。客户端本地写入结果不代表远程服务端已提交。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const connection = await mcpe.runtime.connection();\nconsole.log(connection.connected, connection.kind, connection.worldId, connection.authority);"
  },
  {
    "id": "mcpe.Runtime.observedWorldTick",
    "category": "oop",
    "side": "both",
    "status": "implemented",
    "signature": "mcpe.runtime.observedWorldTick(worldId: WorldId): number | null",
    "description": "当前模组 Runtime 包装的同步读取方法，使用原生世界事件在 Node 中推进的最新刻数缓存。world.created 开始派发后生效，world.stopping 进入 Node 时立即失效。无需额外清单权限。",
    "returns": "number | null。无世界、世界标识不匹配或新 world.created 尚未开始派发时为 null。",
    "thread": "当前模组 Node 上下文内的世界事件缓存",
    "async": "同步",
    "errors": "worldId 非字符串、为空或含 NUL 时同步抛出 TypeError。旧模组包装同步抛出 MOD_UNLOADED。同一 worldId 重开且新 world.created 尚未开始派发时返回 null。",
    "example": 'events.on("world.tick", event => {\n  const latest = mcpe.runtime.observedWorldTick(event.worldId);\n  if (latest !== null) console.log("最新已观测刻数", latest);\n});'
  },
  {
    "id": "mcpe.Runtime.resolveLibrary",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.resolveLibrary(libraryId: LibraryId): Promise<ResolvedDependency>",
    "description": "通过当前模组的 Runtime 包装调用。查询当前模组依赖图中声明并解析完成的库版本，不允许扫描其他模组私有库。",
    "returns": "Promise<ResolvedDependency>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "库标识无效返回 INVALID_LIBRARY_ID，未声明返回 LIBRARY_NOT_DECLARED，提供者未解析或版本非精确时返回 DEPENDENCY_UNRESOLVED。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const current = await mcpe.runtime.current();\nconst declared = current.dependencies.find(value => value.kind === \"library\");\nif (declared) {\n  const resolved = await mcpe.runtime.resolveLibrary(declared.id);\n  console.log(resolved.id, resolved.version, resolved.scope, resolved.kind);\n}"
  },
  {
    "id": "mcpe.Runtime.capabilities",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.capabilities(): Promise<Readonly<Record<string, CapabilityState>>>",
    "description": "通过当前模组的 Runtime 包装调用。返回当前模组声明能力的有效状态。只有当前执行端、世界连接和宿主适配器都支持的能力才为 granted。",
    "returns": "Promise<Readonly<Record<string, CapabilityState>>>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "只返回 mod.json 中声明的能力状态。未声明的能力不会出现在结果中。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const capabilities = await mcpe.runtime.capabilities();\nfor (const [name, state] of Object.entries(capabilities)) console.log(name, state);"
  },
  {
    "id": "mcpe.Runtime.hasCapability",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.hasCapability(name: string): Promise<boolean>",
    "description": "通过当前模组的 Runtime 包装调用。查询当前实例是否可以使用一项能力。结果取决于清单声明、当前执行端、世界连接和宿主支持状态。桥接层在实际调用时再次检查。",
    "returns": "Promise<boolean>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "能力名无效返回 INVALID_CAPABILITY_NAME。缺少声明、适配器不支持、side 不匹配或缺少必需世界连接时返回 false。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const allowed = await mcpe.runtime.hasCapability(\"world.write\");\nconsole.log(\"当前可以请求世界写入\", allowed);"
  },
  {
    "id": "mcpe.Runtime.checkCapability",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.checkCapability(name: string): Promise<CapabilityCheck>",
    "description": "通过当前模组的 Runtime 包装调用。同时检查清单声明、当前执行端、世界连接和宿主支持状态。hasCapability 只返回最终布尔结果，详细诊断使用此函数。",
    "returns": "Promise<CapabilityCheck>",
    "thread": "Runtime queue -> Node",
    "async": "异步",
    "errors": "能力名无效返回 INVALID_CAPABILITY_NAME。state 优先级依次为 not-declared、not-supported、denied、granted。 模组卸载后调用返回 MOD_UNLOADED。",
    "example": "const check = await mcpe.runtime.checkCapability(\"render.submit\");\nconsole.log(check.declared, check.supported, check.sideAllowed, check.connected, check.state);"
  },
  {
    "id": "mcpe.Runtime.currentWorld",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.currentWorld(options?: RequestOptions): Promise<World | null>",
    "description": "读取当前连接快照并创建冻结 worldId 的 World 值句柄。未连接或快照缺少有效世界 ID 时返回 null。创建句柄后，每次世界方法调用仍由宿主复核活动世界和生命周期。",
    "returns": "Promise<World | null>",
    "thread": "Node -> 宿主连接快照 -> Node",
    "async": "异步 · both",
    "errors": "查询连接本身无需 world.read。后续世界读取需要 world.read，写入需要 world.write。模组卸载后返回 MOD_UNLOADED，普通请求选项沿用当前桥接生命周期。",
    "example": "// 清单声明 world.read，供下方 snapshot 读取使用。\nconst world = await mcpe.runtime.currentWorld();\nif (world) {\n  const snapshot = await world.snapshot();\n  console.log(world.id, snapshot.tick, snapshot.playerIds);\n}"
  },
  {
    "id": "mcpe.Runtime.currentPlayer",
    "category": "oop",
    "side": "both",
    "signature": "mcpe.runtime.currentPlayer(options?: RequestOptions): Promise<Player | null>",
    "description": "根据当前连接创建表示本地玩家的 Player 值句柄。未连接或世界 ID 无效时返回 null，创建句柄时保留空 playerId 的本地玩家语义。后续方法各自重新解析玩家，句柄创建过程只复制连接值。",
    "returns": "Promise<Player | null>",
    "thread": "Node -> 宿主连接快照 -> Node",
    "async": "异步 · both",
    "errors": "查询连接本身无需 world.read，后续 position 等读取需要 world.read。专用服务端缺少本地玩家时，实际读取可返回 PLAYER_NOT_FOUND。模组卸载后返回 MOD_UNLOADED。普通请求选项沿用当前桥接生命周期。",
    "example": "// 清单声明 world.read，供下方 position 读取使用。\nconst player = await mcpe.runtime.currentPlayer();\nif (player) {\n  const position = await player.position();\n  console.log(player.worldId, position.x, position.y, position.z, position.dimensionId);\n}"
  }
);

apiEntries.push(
  {
    id: "mcpe.Events.before",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.before<K extends keyof ModEventMap>( name: K, listener: EventListener<BeforeEvent<ModEventMap[K]>>, options?: EventListenerOptions ): Subscription",
    description: "在当前模组的事件总线注册 before 监听器，接收 BeforeEvent。可通过 cancel、preventDefault 或返回 false 取消，也可用 waitUntil 等待异步检查。游戏 before gate 在宿主恢复写入前再次复核目标状态。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "异步串行",
    errors: "before 监听器失败或任一已加载模组取消都会拒绝默认阶段。游戏 before gate 最多等待 20 个游戏 tick，超时以 EVENT_GATE_TIMEOUT 拒绝。聊天校验失败 CHAT_EMPTY、CHAT_INVALID_UTF8、CHAT_TOO_LARGE 不派发 before，而由 after 报告。options.signal 只解除订阅，dispatch 的 RequestOptions.signal 才会取消自定义事件默认阶段。超时不会强制停止正在运行的 JS 回调。不可取消事件调用 cancel 返回 false。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.before<{ amount: number }>(\"example:gain\", event => {\n  if (event.data.amount < 0) event.cancel(\"数量必须非负\");\n});\nconst result = await mcpe.events.dispatch(\"example:gain\", { amount: -1 });\nconsole.log(result.canceled, result.cancellationReason);\nmcpe.events.off(subscription);"
  },
  {
    id: "mcpe.Events.after",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.after<K extends keyof ModEventMap>( name: K, listener: EventListener<AfterEvent<ModEventMap[K]>>, options?: EventListenerOptions ): Subscription",
    description: "注册当前模组的 after 监听器，接收事件载荷、取消状态与取消原因。before 已取消时仍会执行 after。读取游戏 after 事件时，实际提交结果位于 event.data。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "异步串行",
    errors: "dispatch 完成后事件作用域 signal 进入 aborted 状态。解除订阅不会中断已在运行的 JS 回调。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.after<{ amount: number }>(\"example:gain\", event => {\n  console.log(event.data.amount, event.canceled, event.cancellationReason);\n});\nawait mcpe.events.dispatch(\"example:gain\", { amount: 3 });\nmcpe.events.off(subscription);"
  },
  {
    id: "mcpe.Events.on",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.on<K extends keyof ObservableEventMap>( name: K, listener: (event: ObservableEventMap[K]) => void | Promise<void>, options?: ListenerOptions ): Subscription",
    description: "订阅当前模组收到的生命周期、原生观察或自定义事件。回调直接接收冻结的数据载荷，在当前 Node isolate 调度，可返回 Promise。engine.init 在内容注册冻结与原生物化前等待监听器 Promise 和 before.waitUntil 完成，异常或等待拒绝使 Host 启动失败。该阶段的 world/player/entity/blockEntity/command 请求立即以 WORLD_NOT_CONNECTED 拒绝。多个 Events 实例共享本模组的同一事件总线。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。卸载模组时订阅会自动清理。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.on<{ count: number }>(\"example:counter\", data => {\n  console.log(\"当前计数\", data.count);\n});\nawait mcpe.events.dispatch(\"example:counter\", { count: 1 });\nmcpe.events.off(subscription);"
  },
  {
    id: "mcpe.Events.once",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.once<K extends keyof ObservableEventMap>( name: K, listener: (event: ObservableEventMap[K]) => void | Promise<void>, options?: ListenerOptions ): Subscription",
    description: "注册只触发一次的观察监听器。首次调用前订阅会解除，后续派发跳过该监听器。生命周期和原生观察仍遵循当前模组的世界代数与卸载检查。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。模组卸载会取消尚未触发的订阅。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.once<{ value: number }>(\"example:ready\", data => {\n  console.log(\"首次结果\", data.value);\n});\nawait mcpe.events.dispatch(\"example:ready\", { value: 1 });\nawait mcpe.events.dispatch(\"example:ready\", { value: 2 });\nconsole.log(subscription.active); // false"
  },
  {
    id: "mcpe.Events.off",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.off(subscription: Subscription): void",
    description: "同步解除本模组 on、once、before 或 after 返回的订阅。重复调用保持幂等，后续派发跳过已解除监听器，已经开始执行的回调会继续完成。",
    returns: "void",
    thread: "Node isolate",
    async: "同步取消订阅",
    errors: "无需宿主能力权限。参数为本事件总线返回的 Subscription，重复调用安全。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.on<{ value: number }>(\"example:changed\", data => console.log(data.value));\nmcpe.events.off(subscription);\nmcpe.events.off(subscription);\nconsole.log(subscription.active);\nawait mcpe.events.dispatch(\"example:changed\", { value: 1 });"
  },
  {
    id: "mcpe.Events.dispatch",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.events.dispatch<T = unknown>( name: string, data: T, options?: RequestOptions ): Promise<EventDispatchResult>",
    description: "向当前模组派发自定义事件并等待 before、默认处理与 after。载荷复制后进入事件队列，返回 EventDispatchResult。before 取消通过 canceled 与 cancellationReason 返回，游戏线程不会等待此次派发。",
    returns: "Promise<EventDispatchResult>",
    thread: "Node 线程 -> 事件队列",
    async: "异步",
    errors: "模组上下文失效时 Promise 会拒绝。before 取消、AbortSignal 取消和 waitUntil 失败会在 EventDispatchResult 中返回 canceled 与 cancellationReason。 OOP 订阅在模组卸载后返回 inactive 句柄，dispatch 以 MOD_UNLOADED 拒绝。",
    example: "const subscription = mcpe.events.on<{ task: string }>(\"example:task\", data => console.log(data.task));\nconst result = await mcpe.events.dispatch(\"example:task\", { task: \"保存完成\" });\nconsole.log(result.eventId, result.canceled);\nmcpe.events.off(subscription);"
  },
  {
    id: "mcpe.System.defer",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.defer(callback: () => void | Promise<void>): void",
    description: "把回调放入当前 Node isolate 的后续微任务队列。回调不会在游戏、UI 或 Native 线程直接运行。",
    returns: "void",
    thread: "Node 线程",
    async: "异步排队",
    errors: "回调排入 Node 微任务队列后没有单独的取消句柄。",
    example: "mcpe.system.defer(async () => {\n  const timestamp = await mcpe.system.now();\n  console.log(\"后续微任务的时间\", timestamp);\n});\nconsole.log(\"回调已排队\");"
  },
  {
    id: "mcpe.System.sleep",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.sleep(milliseconds: number, options?: RequestOptions): Promise<void>",
    description: "等待指定毫秒数而不阻塞游戏线程。等待在 Node 事件循环中完成，模组卸载撤销已登记等待。",
    returns: "Promise<void>",
    thread: "Node 线程",
    async: "异步 · side both",
    errors: "signal 中止时以 signal.reason 的文本拒绝，原因缺失时为 ABORTED。模组卸载以 MOD_UNLOADED 拒绝未完成等待。等待时长结束时 resolve，RequestOptions.timeoutMs 当前不生效。",
    example: "const controller = new AbortController();\nconst waiting = mcpe.system.sleep(1000, { signal: controller.signal });\ncontroller.abort();\ntry {\n  await waiting;\n} catch (error) {\n  console.log(error instanceof Error ? error.message : String(error));\n}"
  },
  {
    id: "mcpe.System.now",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.now(): Promise<number>",
    description: "读取宿主墙上时钟的 Unix 毫秒值。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors: "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const milliseconds = await mcpe.system.now();\nconsole.log(\"Unix 毫秒\", milliseconds);\nconsole.log(new Date(milliseconds).toISOString());"
  },
  {
    id: "mcpe.System.monotonic",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.monotonic(): Promise<number>",
    description: "读取单调时钟的毫秒值，适合计算经过时长。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors: "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const started = await mcpe.system.monotonic();\nawait mcpe.system.sleep(100);\nconst elapsed = await mcpe.system.monotonic() - started;\nconsole.log(\"经过毫秒\", elapsed);"
  },
  {
    id: "mcpe.System.cpuCount",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.cpuCount(): Promise<number>",
    description: "读取宿主报告的逻辑 CPU 数量。",
    returns: "Promise<number>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors: "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const logicalThreads = await mcpe.system.cpuCount();\nconsole.log(\"宿主逻辑线程数\", logicalThreads);"
  },
  {
    id: "mcpe.System.architecture",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.system.architecture(): Promise<string>",
    description: "读取宿主编译目标架构标识。",
    returns: "Promise<string>",
    thread: "Compute worker -> Node",
    async: "异步",
    errors: "引擎停止时 Promise 会以 ENGINE_STOPPING 拒绝。计算队列容量不设上限。",
    example: "const architecture = await mcpe.system.architecture();\nconsole.log(\"宿主目标架构\", architecture);"
  },
  {
    id: "mcpe.BlockEntity.get",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "blockEntity.get(options?: RequestOptions): Promise<BlockEntitySnapshot>",
    description: "读取指定维度的方块实体数据副本。自定义实体的 type 为其命名空间 ID，data.customState 为 typed NBT compound。配置原生容器时，data.container 提供容量和按索引排列的槽位，空槽为 null。自定义资料分别提供 customStateAvailable 和 containerAvailable，历史定义不兼容时对应字段为 false 并省略 section，原始 NBT 保留，兼容定义恢复后重新载入可恢复。原生 Container 的 itemsAvailable=false 表示历史库存尚未解析，Items 不展开，开箱与自动化暂停。展示框的 itemAvailable=false 表示独立 Item 尚未解析，原始 Item、旋转与掉率 Tag 保留并拒绝替换或旋转。dimensionId 必须显式传入。",
    returns: "Promise<BlockEntitySnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。维度未创建返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED，坐标越界返回 BLOCK_POSITION_OUT_OF_RANGE。方块实体不存在或世界不可用时以 BLOCK_ENTITY_NOT_FOUND、WORLD_NOT_FOUND 拒绝。客户端读取仅限当前连接世界。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blockEntity = world.blockEntity(\"overworld\", { x: 8, y: 64, z: 8 });\nconst snapshot = await blockEntity.get();\nconsole.log(snapshot.type, snapshot.position, snapshot.data.customStateAvailable, snapshot.data.containerAvailable);"
  },
  {
    id: "mcpe.BlockEntity.set",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "blockEntity.set(data: BlockEntityUpdate, options?: RequestOptions): Promise<BlockEntitySnapshot>",
    description: "在游戏线程更新 isMovable 或原生整数 data，并返回快照。服务端可用 customState 完整替换自定义状态，用 containerSlots 批量更新已声明的原生容器槽位。这两类写入经过 blockEntity.set.before/after，获准后复核实体和旧值。item 为 null 时清空槽位。历史状态或库存与当前定义不兼容时，原始 NBT 保留并暂停对应 section 的覆盖，兼容定义恢复后重新载入可恢复原值。",
    returns: "Promise<BlockEntitySnapshot>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。customState 或 containerSlots 的客户端写入返回 SERVER_ONLY_API。自定义状态结构或字段类型不一致返回 BLOCK_ENTITY_INVALID_CUSTOM_STATE。历史状态与当前定义不兼容返回 BLOCK_ENTITY_CUSTOM_STATE_UNRESOLVED；历史库存含缺失物品、越界或重复槽等未解析资料时，写槽和开箱返回 BLOCK_ENTITY_CONTAINER_UNRESOLVED。未声明原生容器返回 BLOCK_ENTITY_CONTAINER_NOT_FOUND，槽位重复、越界或格式无效返回 BLOCK_ENTITY_INVALID_CONTAINER_SLOTS。维度未创建返回 DIMENSION_NOT_FOUND，目标区块未加载返回 CHUNK_NOT_LOADED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blockEntity = world.blockEntity(\"overworld\", { x: 8, y: 64, z: 8 });\nconst result = await blockEntity.set({ isMovable: false });\nconsole.log(result.type, result.isMovable);"
  },
  {
    id: "mcpe.BlockEntity.getModData",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "blockEntity.getModData(options?: RequestOptions): Promise<BlockEntityModData>",
    description: "在游戏线程复制方块实体 ModData 中属于当前模组的 compound，返回 typed NBT envelope。数据以 mod.json 的 id 分隔，未存储数据时返回空 compound。句柄绑定已创建的内建或自定义维度，position 范围为 x/z ±30000000、y 0..127。",
    returns: "Promise<BlockEntityModData>",
    thread: "游戏队列 -> Node",
    async: "异步 · side both",
    errors: "需要 world.read。维度、区块、坐标或目标无效时返回 DIMENSION_NOT_FOUND、CHUNK_NOT_LOADED、BLOCK_POSITION_OUT_OF_RANGE 或 BLOCK_ENTITY_NOT_FOUND。typed NBT 编码失败返回 BLOCK_ENTITY_MOD_DATA_ENCODE_FAILED，世界代数变化返回 BLOCK_ENTITY_GENERATION_MISMATCH。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blockEntity = world.blockEntity(\"overworld\", { x: 8, y: 64, z: 8 });\nconst data = await blockEntity.getModData();\nconsole.log(data.type, data.value);"
  },
  {
    id: "mcpe.BlockEntity.setModData",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "blockEntity.setModData(data: BlockEntityModData, options?: RequestOptions): Promise<BlockEntityModDataMutationResult>",
    description: "在游戏 tick 完整替换当前模组的方块实体 ModData compound，传空 compound 清除此模组数据。数据写入 base NBT 的 ModData 子 compound，并按 modId 分隔。所有已加载模组都可观察并取消 blockEntity.modData.set.before/after，任一取消即拒绝，before 最多等待 20 个游戏 tick。恢复执行时复核宿主/世界代数、方块实体 running ID、类型和旧数据。服务端成功后同步完整 BlockEntityDataPacket，客户端只修改本地副本。",
    returns: "Promise<BlockEntityModDataMutationResult>",
    thread: "Node -> 游戏 tick -> Node",
    async: "异步 · side both",
    errors: "需要 world.write。typed NBT 根不是合法 compound 返回 BLOCK_ENTITY_INVALID_MOD_DATA。方块实体或区块无效返回 BLOCK_ENTITY_NOT_FOUND 或 CHUNK_NOT_LOADED。旧数据改变返回 EVENT_GATE_STATE_CHANGED，任一模组取消返回 EVENT_GATE_CANCELED，20 个游戏 tick 超时返回 EVENT_GATE_TIMEOUT。保存或写入失败返回 BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_MOD_DATA_WRITE_FAILED。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst blockEntity = world.blockEntity(\"overworld\", { x: 8, y: 64, z: 8 });\nconst result = await blockEntity.setModData({\n  type: \"compound\",\n  value: { energy: { type: \"int\", value: 1200 } }\n});\nconsole.log(result.current?.value);"
  },
  {
    id: "mcpe.Commands.execute",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "mcpe.commands.execute(worldId: WorldId, command: string, options?: RequestOptions): Promise<CommandResult>",
    description: "在游戏线程执行指令文本。指令本身和结果通过 JSON 数据边界传递，空指令表会明确拒绝。",
    returns: "Promise<CommandResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 command.execute。客户端调用返回 SERVER_ONLY_API，指令文本无效返回 INVALID_COMMAND_TEXT，命令名没有安装时返回 COMMAND_NOT_REGISTERED。示例中的 greet 需先经 Game.command.register 注册。解析失败时 Promise 返回 CommandResult.success=false 和错误消息。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst result = await mcpe.commands.execute(world.id, \"timeset 6000\");\nconsole.log(result.success, result.message);"
  },
  {
    id: "mcpe.Commands.register",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "mcpe.commands.register( declaration: CommandDeclaration, handler: (context: CommandContext) => CommandResult | Promise<CommandResult>, options?: ListenerOptions ): RegistrationHandle",
    description: "注册模组指令。Node 侧和 ServerCommandParser/ModHost 宿主注册、命令分发、结果回送链路已接入。usage 沿用旧版语法，仅支持 s 文本、n 整数和可选参数分隔符 |，如 s|nn。",
    returns: "RegistrationHandle",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "异步回调 · server only",
    errors: "声明或 handler 无效时同步 TypeError，注册 ID 耗尽时抛出 COMMAND_REGISTRATION_ID_EXHAUSTED。未连接世界返回 WORLD_NOT_CONNECTED，客户端调用返回 SERVER_ONLY_API，未声明能力返回 PERMISSION_NOT_DECLARED。名称或内置命令冲突返回 COMMAND_NAME_TAKEN，usage 无效返回 INVALID_COMMAND_USAGE。ready 成功后可通过 host registrationId 内部完成注销，错误包括 COMMAND_REGISTRATION_NOT_FOUND、COMMAND_REGISTRATION_STALE、COMMAND_CALLBACK_DISPATCH_FAILED、COMMAND_CALLBACK_FAILED、INVALID_COMMAND_RESULT 和 COMMAND_RESULT_TOO_LARGE。signal 触发 unregister，已排队 handler 会以 COMMAND_UNREGISTERED 结束；世界关闭会 abort context.signal 并以 WORLD_CLOSED 结束；模组卸载自动使句柄失效。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst registration = mcpe.commands.register(\n  { name: \"examplegreet\", description: \"显示问候\", usage: \"s\" },\n  context => ({ success: true, message: `你好，${context.args[0]}` })\n);\nawait registration.ready;\ntry {\n  console.log(await mcpe.commands.execute(world.id, \"examplegreet Alex\"));\n} finally {\n  await registration.unregister();\n}"
  },
  {
    id: "mcpe.Command.execute",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "command.execute(options?: RequestOptions): Promise<CommandResult>",
    description: "在游戏线程执行指令文本。指令本身和结果通过 JSON 数据边界传递，空指令表会明确拒绝。",
    returns: "Promise<CommandResult>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · server only",
    errors: "需要 command.execute。客户端调用返回 SERVER_ONLY_API，指令文本无效返回 INVALID_COMMAND_TEXT，命令名没有安装时返回 COMMAND_NOT_REGISTERED。示例中的 greet 需先经 Game.command.register 注册。解析失败时 Promise 返回 CommandResult.success=false 和错误消息。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst command = world.command(\"timeset 6000\");\nconst result = await command.execute();\nconsole.log(result.success, result.message);"
  },
  {
    id: "mcpe.world",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.world(worldId: WorldId): World",
    description: "创建持有冻结世界标识的 World 值句柄。后续方法自动补入该 worldId，在游戏线程重新检查世界仍然有效。构造仅复制标识值。",
    returns: "World",
    thread: "Node isolate，同步复制并冻结标识值",
    async: "同步构造",
    errors: "必填标识为空或类型无效时同步抛 TypeError。方块实体工厂还检查整数坐标与原生方块范围。创建句柄无需宿主权限，后续方法按各自契约检查连接、目标、执行侧和权限。",
    example: "const connection = await Runtime.connection();\nif (!connection.worldId) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst world = mcpe.world(connection.worldId);\nconsole.log(world.id, (await world.snapshot()).authoritative);"
  },
  {
    id: "mcpe.entity",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.entity(worldId: WorldId, entityId: EntityId): Entity",
    description: "由世界标识和非空实体唯一 ID 创建冻结的 Entity 值句柄。构造不持有游戏对象，后续每个方法重新定位当前原生实体并按自身契约校验实例。",
    returns: "Entity",
    thread: "Node isolate，同步复制并冻结标识值",
    async: "同步构造",
    errors: "必填标识为空或类型无效时同步抛 TypeError。方块实体工厂还检查整数坐标与原生方块范围。创建句柄无需宿主权限，后续方法按各自契约检查连接、目标、执行侧和权限。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [snapshot] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (snapshot) {\n  const entity = mcpe.entity(world.id, snapshot.id);\n  console.log(await entity.get());\n}"
  },
  {
    id: "mcpe.player",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.player(worldId: WorldId, playerId?: PlayerId): Player",
    description: "创建冻结的玩家值句柄。显式 playerId 可使用玩家名或唯一 ID，省略或空字符串选择该世界的本机玩家。后续调用按方法读取或修改当前玩家实例。",
    returns: "Player",
    thread: "Node isolate，同步复制并冻结标识值",
    async: "同步构造",
    errors: "必填标识为空或类型无效时同步抛 TypeError。方块实体工厂还检查整数坐标与原生方块范围。创建句柄无需宿主权限，后续方法按各自契约检查连接、目标、执行侧和权限。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst player = mcpe.player(world.id);\nconst snapshot = await player.get();\nif (snapshot) console.log(snapshot.id, snapshot.nameTag, snapshot.position);"
  },
  {
    id: "mcpe.blockEntity",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.blockEntity(worldId: WorldId, dimensionId: DimensionId, position: Vec3i): BlockEntity",
    description: "创建冻结的方块实体值句柄，复制世界、维度和整数坐标。构造时检查坐标格式与边界，后续读取或写入重新检查维度、区块和方块实体。",
    returns: "BlockEntity",
    thread: "Node isolate，同步复制并冻结标识值",
    async: "同步构造",
    errors: "必填标识为空或类型无效时同步抛 TypeError。方块实体工厂还检查整数坐标与原生方块范围。创建句柄无需宿主权限，后续方法按各自契约检查连接、目标、执行侧和权限。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst target = mcpe.blockEntity(world.id, \"overworld\", { x: 8, y: 64, z: 8 });\nconst snapshot = await target.get();\nconsole.log(snapshot.type, snapshot.position);"
  },
  {
    id: "mcpe.command",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "mcpe.command(worldId: WorldId, command: string): Command",
    description: "创建绑定到指定世界和非空指令文本的冻结 Command 值句柄。构造保存文本，execute 时进入服务端指令路由并检查 command.execute 权限。",
    returns: "Command",
    thread: "Node isolate，同步复制并冻结标识值",
    async: "同步构造",
    errors: "必填标识为空或类型无效时同步抛 TypeError。方块实体工厂还检查整数坐标与原生方块范围。创建句柄无需宿主权限，后续方法按各自契约检查连接、目标、执行侧和权限。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst command = mcpe.command(world.id, \"timeset 6000\");\nconsole.log(await command.execute());"
  }
);

apiEntries.push(
  {
    "id": "ModAbortSignal.addEventListener",
    "category": "events",
    "side": "both",
    "signature": "signal.addEventListener(type: \"abort\", listener: () => void): void",
    "description": "在取消信号上注册 abort 监听器。事件、指令上下文和少数 Node 侧操作提供这一信号，回调在 Node 线程执行。事件作用域结束、请求取消或生命周期变化可触发 abort，原因保存在 signal.reason。已经进入 aborted 状态后再注册监听器时，应先读取 aborted 处理当前状态。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步注册监听器",
    "errors": "type 使用 abort。无需宿主能力权限，回调异常遵循 Node 事件处理行为。订阅选项的 signal 只解除对应事件订阅，普通宿主请求的 signal 沿用该 API 的实际支持范围。",
    "example": "const controller = new AbortController();\nconst signal: import(\"@mcpe/api\").ModAbortSignal = controller.signal;\nconst onAbort = () => console.log(signal.aborted, signal.reason);\nsignal.addEventListener(\"abort\", onAbort);\ncontroller.abort(\"example-stop\");"
  },
  {
    "id": "ModAbortSignal.removeEventListener",
    "category": "events",
    "side": "both",
    "signature": "signal.removeEventListener(type: \"abort\", listener: () => void): void",
    "description": "从取消信号移除先前注册的 abort 监听器。listener 必须是注册时的同一个函数引用。移除后信号仍保留自己的 aborted 与 reason 状态，后续取消不会再调用该监听器。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步移除监听器",
    "errors": "type 使用 abort。未注册的函数和重复移除均安全，无需宿主能力权限。",
    "example": "const controller = new AbortController();\nconst signal: import(\"@mcpe/api\").ModAbortSignal = controller.signal;\nlet calls = 0;\nconst onAbort = () => { calls += 1; };\nsignal.addEventListener(\"abort\", onAbort);\nsignal.removeEventListener(\"abort\", onAbort);\ncontroller.abort(\"example-stop\");\nconsole.log(calls, signal.aborted); // 0, true"
  },
  {
    "id": "Subscription.unsubscribe",
    "category": "events",
    "side": "both",
    "signature": "subscription.unsubscribe(): void",
    "description": "解除 on、once、before 或 after 返回的订阅，立即将 active 设为 false，并移除关联的取消信号监听器。重复调用安全，已经开始的事件回调继续完成，后续派发跳过该订阅。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步取消订阅",
    "errors": "无需宿主能力权限。模组卸载时所有订阅自动失效，之后仍可幂等调用。",
    "example": "const subscription = events.on<{ value: number }>(\"example:changed\", data => {\n  console.log(data.value);\n});\nawait events.dispatch(\"example:changed\", { value: 1 });\nsubscription.unsubscribe();\nconsole.log(subscription.active); // false"
  },
  {
    "id": "Subscription.cancel",
    "category": "events",
    "side": "both",
    "signature": "subscription.cancel(): void",
    "description": "unsubscribe 的现有兼容别名。同步解除订阅并将 active 设为 false，重复调用安全。回调已经开始执行时会继续完成，后续事件派发跳过该订阅。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步取消订阅",
    "errors": "无需宿主能力权限。模组卸载后仍保持幂等。",
    "example": "const subscription = events.on(\"example:changed\", () => console.log(\"收到变化\"));\nsubscription.cancel();\nconsole.log(subscription.active); // false\nawait events.dispatch(\"example:changed\", { value: 1 });"
  },
  {
    "id": "BeforeEvent.cancel",
    "category": "events",
    "side": "both",
    "signature": "event.cancel(reason?: string): boolean",
    "description": "在 before 阶段取消本次事件默认行为，保存可选原因并立即返回是否首次取消成功。重复取消或 before 阶段已结束时返回 false。宿主游戏门禁会聚合全部已加载模组，任一取消使该动作拒绝，并由 after 报告结果。",
    "returns": "boolean",
    "thread": "Node isolate",
    "async": "同步设置取消状态",
    "errors": "无需额外能力权限。取消状态不会强行终止已经运行的异步回调。生命周期观察事件的 before 无法追溯撤销已经完成的原生动作。",
    "example": "const subscription = events.before<{ allowed: boolean }>(\"example:review\", event => {\n  if (!event.data.allowed) console.log(event.cancel(\"条件未满足\"));\n});\nconst result = await events.dispatch(\"example:review\", { allowed: false });\nconsole.log(result.canceled, result.cancellationReason);\nsubscription.unsubscribe();"
  },
  {
    "id": "BeforeEvent.preventDefault",
    "category": "events",
    "side": "both",
    "signature": "event.preventDefault(reason?: string): boolean",
    "description": "BeforeEvent.cancel 的兼容别名，共享同一取消状态和原因。首次在 before 阶段取消返回 true，重复取消或阶段结束后返回 false。after 仍会收到取消结果。",
    "returns": "boolean",
    "thread": "Node isolate",
    "async": "同步设置取消状态",
    "errors": "沿用 cancel 的阶段和生命周期限制，无需额外能力权限。",
    "example": "const subscription = events.before(\"example:blocked\", event => {\n  const first = event.preventDefault(\"暂时关闭\");\n  const second = event.cancel(\"重复取消\");\n  console.log(first, second); // true, false\n});\nconst result = await events.dispatch(\"example:blocked\", {});\nconsole.log(result.canceled);\nsubscription.unsubscribe();"
  },
  {
    "id": "BeforeEvent.waitUntil",
    "category": "events",
    "side": "both",
    "signature": "event.waitUntil(promise: PromiseLike<unknown>): void",
    "description": "在当前 before 监听器返回前登记异步检查。调度器等待监听器自身及登记的 Promise 完成后再继续默认阶段。Promise 拒绝或监听器等待超时会取消本次 before，错误交给模组运行时处理。EventListenerOptions.timeoutMs 控制监听器等待，宿主门禁另有实际的游戏 tick 生命周期。",
    "returns": "void",
    "thread": "Node isolate",
    "async": "同步登记异步等待",
    "errors": "监听器已返回或等待已结束后调用会抛出 waitUntil must be called while its before listener is active。取消或超时不会强行终止 JS Promise，异步检查应监听 event.signal 结束自身工作。",
    "example": "const subscription = events.before(\"example:review\", event => {\n  event.waitUntil(Promise.resolve().then(() => {\n    console.log(\"异步检查完成\");\n  }));\n}, { timeoutMs: 1000 });\nconst result = await events.dispatch(\"example:review\", {});\nconsole.log(result.canceled); // false\nsubscription.unsubscribe();"
  },
  {
    "id": "RegistrationHandle.unregister",
    "category": "commands",
    "side": "server",
    "signature": "registration.unregister(): Promise<void>",
    "description": "注销 Game.command.register 或 mcpe.commands.register 返回的指令登记。立即停用 Node 回调并撤销宿主活动身份，向进行中的调用发送 COMMAND_UNREGISTERED 取消信号。待注册请求在提交安装时再次复核，已安装指令按同一 owner、callbackId 与 registrationId 移除。重复调用共享同一 Promise，注册失败时注销仍可完成。模组卸载和首入口失败使用同一路径清理。",
    "returns": "Promise<void>",
    "thread": "Node -> 服务端指令表 -> Node",
    "async": "异步 · 幂等注销",
    "errors": "沿用 command.register 权限与服务端要求。宿主注销失败时 Promise 以对应错误拒绝，模组卸载会自动注销。已开始的 handler 应检查 context.signal，停止自己的异步工作。",
    "example": "// 清单声明 command.register，在已连接的服务端世界运行。\nif (!(await Runtime.isServer())) throw new Error(\"SERVER_ONLY_API\");\nconst registration = Game.command.register({\n  name: \"example_temporary\", description: \"临时示例指令\"\n}, async context => ({ success: !context.signal.aborted, message: \"完成\" }));\nawait registration.ready;\nawait registration.unregister();\nconsole.log(registration.active); // false"
  }
);

apiEntries.push(
  {
    id: "Game.entity.getTags",
    category: "game",
    side: "both",
    status: "implemented",
    signature: "Game.entity.getTags(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<readonly string[]>",
    description: "读取实体完整标签集合的稳定排序值副本，支持普通实体、自定义实体与Player。通过原生Tags字符串列表持久化，客户端只返回bit17权威同步确认后的值。",
    returns: "Promise<readonly string[]>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst tags = await Game.entity.getTags(world.id, subject.id, subject.dimensionId);\nconsole.log(tags);"
  },
  {
    id: "mcpe.Entity.getTags",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "entity.getTags(dimensionId: DimensionId, options?: RequestOptions): Promise<readonly string[]>",
    description: "读取实体完整标签集合的稳定排序值副本，支持普通实体、自定义实体与Player。通过原生Tags字符串列表持久化，客户端只返回bit17权威同步确认后的值。",
    returns: "Promise<readonly string[]>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst entity = world.entity(subject.id);\nconsole.log(await entity.getTags(subject.dimensionId));"
  },
  {
    id: "mcpe.Player.getTags",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "player.getTags(dimensionId: DimensionId, options?: RequestOptions): Promise<readonly string[]>",
    description: "读取实体完整标签集合的稳定排序值副本，支持普通实体、自定义实体与Player。通过原生Tags字符串列表持久化，客户端只返回bit17权威同步确认后的值。 Player继承Entity标签方法，须先取得实际玩家ID创建稳定句柄。",
    returns: "Promise<readonly string[]>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst current = await mcpe.runtime.currentPlayer();\nconst subject = current && await current.get();\nif (!subject) throw new Error(\"PLAYER_NOT_FOUND\");\nconst player = world.player(subject.id);\nconsole.log(await player.getTags(subject.dimensionId));"
  },
  {
    id: "Game.entity.hasTag",
    category: "game",
    side: "both",
    status: "implemented",
    signature: "Game.entity.hasTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<boolean>",
    description: "按完整、区分大小写的标签文本判断是否存在。查询不修改集合，无标签时返回false，标签不可用时明确拒绝。推荐模组使用命名空间前缀。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst tagged = await Game.entity.hasTag(world.id, subject.id, subject.dimensionId, \"example:guard\");\nconsole.log(tagged);"
  },
  {
    id: "mcpe.Entity.hasTag",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "entity.hasTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<boolean>",
    description: "按完整、区分大小写的标签文本判断是否存在。查询不修改集合，无标签时返回false，标签不可用时明确拒绝。推荐模组使用命名空间前缀。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst entity = world.entity(subject.id);\nconsole.log(await entity.hasTag(subject.dimensionId, \"example:guard\"));"
  },
  {
    id: "mcpe.Player.hasTag",
    category: "oop",
    side: "both",
    status: "implemented",
    signature: "player.hasTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<boolean>",
    description: "按完整、区分大小写的标签文本判断是否存在。查询不修改集合，无标签时返回false，标签不可用时明确拒绝。推荐模组使用命名空间前缀。 Player继承Entity标签方法，须先取得实际玩家ID创建稳定句柄。",
    returns: "Promise<boolean>",
    thread: "Node -> 游戏线程 -> Node",
    async: "异步 · both",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "const world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst current = await mcpe.runtime.currentPlayer();\nconst subject = current && await current.get();\nif (!subject) throw new Error(\"PLAYER_NOT_FOUND\");\nconst player = world.player(subject.id);\nconsole.log(await player.hasTag(subject.dimensionId, \"example:guard\"));"
  },
  {
    id: "Game.entity.addTag",
    category: "game",
    side: "server",
    status: "implemented",
    signature: "Game.entity.addTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after向实体添加持久标签。重复添加成功返回changed=false，current始终为提交后的完整排序集合。成功后标记实体存档脏并通过packet74同步相关客户端，未协商客户端保持未知。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst result = await Game.entity.addTag(world.id, subject.id, subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "mcpe.Entity.addTag",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "entity.addTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after向实体添加持久标签。重复添加成功返回changed=false，current始终为提交后的完整排序集合。成功后标记实体存档脏并通过packet74同步相关客户端，未协商客户端保持未知。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst entity = world.entity(subject.id);\nconst result = await entity.addTag(subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "mcpe.Player.addTag",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "player.addTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after向实体添加持久标签。重复添加成功返回changed=false，current始终为提交后的完整排序集合。成功后标记实体存档脏并通过packet74同步相关客户端，未协商客户端保持未知。 Player继承Entity标签方法，须先取得实际玩家ID创建稳定句柄。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst current = await mcpe.runtime.currentPlayer();\nconst subject = current && await current.get();\nif (!subject) throw new Error(\"PLAYER_NOT_FOUND\");\nconst player = world.player(subject.id);\nconst result = await player.addTag(subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "Game.entity.removeTag",
    category: "game",
    side: "server",
    status: "implemented",
    signature: "Game.entity.removeTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after移除实体的完整标签。标签不存在时成功返回changed=false。门禁恢复时核对同一实体实例、维度、区块与标签变更代次，已经增删后改回相同集合也会拒绝旧请求。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst result = await Game.entity.removeTag(world.id, subject.id, subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "mcpe.Entity.removeTag",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "entity.removeTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after移除实体的完整标签。标签不存在时成功返回changed=false。门禁恢复时核对同一实体实例、维度、区块与标签变更代次，已经增删后改回相同集合也会拒绝旧请求。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst [subject] = await world.queryEntities({ type: \"minecraft:cow\", limit: 1 });\nif (!subject) throw new Error(\"ENTITY_NOT_FOUND\");\nconst entity = world.entity(subject.id);\nconst result = await entity.removeTag(subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "mcpe.Player.removeTag",
    category: "oop",
    side: "server",
    status: "implemented",
    signature: "player.removeTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>",
    description: "通过可取消before/after移除实体的完整标签。标签不存在时成功返回changed=false。门禁恢复时核对同一实体实例、维度、区块与标签变更代次，已经增删后改回相同集合也会拒绝旧请求。 Player继承Entity标签方法，须先取得实际玩家ID创建稳定句柄。",
    returns: "Promise<EntityTagMutationResult>",
    thread: "Node -> 游戏线程 -> Node before -> 游戏线程 -> Node after",
    async: "异步 · server only",
    errors: "需要 world.read 或 world.write。标签须为1..32766字节有效UTF-8，保留大小写、空格和Unicode文本，数量不另设上限。维度/实体失效按 DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH 或 ENTITY_NOT_AVAILABLE 拒绝。客户端缺bit17返回 ENTITY_TAGS_PROTOCOL_UNSUPPORTED，尚未同步或未知存档形式返回 ENTITY_TAGS_NOT_AVAILABLE。写入仅服务端，before20游戏tick超时或目标/标签代次/所在区块变化按 EVENT_GATE_* 或 ENTITY_TAG_STATE_CHANGED 拒绝。",
    example: "if (!await Runtime.isServer()) throw new Error(\"SERVER_ONLY_API\");\nconst world = await mcpe.runtime.currentWorld();\nif (!world) throw new Error(\"WORLD_NOT_CONNECTED\");\nconst current = await mcpe.runtime.currentPlayer();\nconst subject = current && await current.get();\nif (!subject) throw new Error(\"PLAYER_NOT_FOUND\");\nconst player = world.player(subject.id);\nconst result = await player.removeTag(subject.dimensionId, \"example:guard\");\nconsole.log(result.changed, result.current);"
  },
  {
    id: "events.entityTags",
    category: "events",
    side: "server",
    status: "implemented",
    signature: "events.before(\"entity.tag.add.before\" | \"entity.tag.remove.before\", listener) / events.after(\"entity.tag.add.after\" | \"entity.tag.remove.after\", listener)",
    description: "观察或取消服务端持久标签增删。before含tag和完整previous排序集合，after含accepted、changed、成功current或失败reason。主体可为Player，事件不阻塞游戏线程。",
    returns: "Subscription",
    thread: "游戏线程 -> Node -> 游戏线程",
    async: "同步注册 · 异步gate",
    errors: "20游戏tick超时拒绝。同实例在同区块自然移动允许继续，标签代次、维度、实例或区块变化拒绝旧请求。",
    example: "events.before(\"entity.tag.remove.before\", event => {\n  if (event.data.tag === \"example:protected\") event.cancel(\"保留保护标签\");\n});\nevents.after(\"entity.tag.add.after\", event => {\n  console.log(event.data.accepted, event.data.changed, event.data.current, event.data.reason);\n});"
  }
);

apiEntries.push({
  id: "Game.registry.registerBlock.connectedParts",
  name: "Game.registry.registerBlock · 条件连接几何",
  category: "registry",
  signature: "Game.registry.registerBlock({ ..., shape: { parts: [...] } })",
  side: "server",
  permission: "registry.block",
  status: "implemented",
  description: "条件片段按当前 aux 与六向邻格追加盒体。neighbors 采用 AND，每个 blocks 名单采用 OR。sameBlock 与 blocks 择一，sameAux 可要求辅助值一致，match none 表示反向匹配。any/none 对未加载邻格均不匹配。loaded/unloaded 仅判断该邻格是否可读取，只接受 offset 和 match。所有条件在原生区域读取，不写回方块状态。when.context 可区分 world 与 inventory，省略时通用。逐用途省略表示不增加该用途盒体。",
  params: ["definition.shape.parts 中每项包含可选 when 与至少一种 visualBoxes、collisionBoxes、selectionBoxes、occlusionBoxes。stateMask/stateValue 须同时提供。offset 只允许六个单位轴向。"],
  returns: "Promise<RegistryResult>",
  thread: "启动登记 → 游戏线程物化 → 游戏或渲染线程区域读取",
  async: "异步登记，原生几何查询同步读取当前视图",
  errors: "BLOCK_CONNECTED_SHAPE_INVALID 表示条件或盒体无效，BLOCK_CONNECTED_TARGET_NOT_FOUND 表示目标方块不存在。",
  example: 'await Game.registry.registerBlock({\n  id: "example:connector", name: "连接器", texture: "stone", hardness: 1, explosionResistance: 2,\n  shape: {\n    boxes: [{ min: {x: 0.25, y: 0.25, z: 0.25}, max: {x: 0.75, y: 0.75, z: 0.75} }],\n    parts: [{ when: { neighbors: [{ offset: {x: 1, y: 0, z: 0}, sameBlock: true }] },\n      visualBoxes: [{ min: {x: 0.75, y: 0.25, z: 0.25}, max: {x: 1, y: 0.75, z: 0.75} }] }]\n  }\n});'
});

apiEntries.push(
  {
    id: "Game.ui.openScreen",
    category: "ui",
    side: "client",
    status: "implemented",
    signature: "Game.ui.openScreen(definition: UiScreenDefinition): Promise<UiScreenReceipt>",
    description: "构造游戏原生 screen 与触摸风格控件。mode 默认 screen，mode:'hud' 将 button/label/progress/image/item 叠加在游戏 HUD，其它区域继续游戏输入，菜单打开时隐藏。HUD 按钮 hold:true 在按下与松开时发 ui.screen.action.value true/false，失焦或取消也释放，文本/进度更新保留按压。脚本应在 ui.screen.closed 和 level.leave 清除按压状态。definition.title 是非空标题，designWidth/designHeight 默认为 1000×600。screen 模式还支持 scroll 与 container，原生容器菜单负责真实库存、距离、实例及网络会话校验。远程客户端须先通过服务端 openContainerAt 建立同位置原生容器会话。业务动作经过异步 action.before 门控，原生输入线程继续运行。",
    returns: "Promise<{ screenId: string, sessionId: string, revision: number }>",
    thread: "Node → 游戏界面所属线程 → Node",
    async: "异步 · client · ui.message",
    errors: "需要 ui.message、活动世界和客户端表面。无效标题/布局为 UI_SCREEN_INVALID_DEFINITION，控件无效为 UI_SCREEN_INVALID_CONTROL。目标维度不同为 UI_SCREEN_CONTAINER_DIMENSION_MISMATCH，无真实远程容器会话为 UI_SCREEN_REMOTE_CONTAINER_SESSION_REQUIRED。ui.screen.open.before 可取消，宿主及世界世代在实际执行前重验。",
    example: 'const screen = await Game.ui.openScreen({\n  title: "机器状态", designWidth: 1000, designHeight: 600,\n  controls: [\n    { id: "energy", type: "progress", x: 30, y: 40, width: 620, height: 90, value: 0.75, text: "能量 750 / 1000" },\n    { id: "toggle", type: "button", x: 30, y: 180, width: 250, height: 90, text: "停止", action: "toggle" },\n    { id: "guide", type: "scroll", x: 30, y: 300, width: 620, height: 250, items: [\n      { id: "intro", text: "向机器放入原料后自动加工。" },\n      { id: "recipes", text: "查看配方", action: "recipes" }\n    ] },\n    { id: "result", type: "item", x: 740, y: 80, width: 120, height: 120, item: { id: "minecraft:iron_ingot", count: 2 } }\n  ]\n});\nevents.on("ui.screen.action", event => {\n  if (event.screenId === screen.screenId) console.log(event.controlId, event.action, event.value);\n});'
  },
  {
    id: "Game.ui.updateScreen",
    category: "ui",
    side: "client",
    status: "implemented",
    signature: "Game.ui.updateScreen(screenId: string, patch: UiScreenPatch): Promise<UiScreenReceipt>",
    description: "更新本模组已有原生界面的标题及控件内容。screenId 来自打开回执，patch.sessionId 原样回传会话，expectedRevision 使用最近成功回执的 revision。controls 数组按稳定 id 更新 text、value、enabled、visible、scroll.items 或只读 item.item，成功后 revision 加一。界面世代、玩家实例及容器会话失效会拒绝迟到补丁。",
    returns: "Promise<UiScreenReceipt>",
    thread: "Node → 游戏界面所属线程 → Node",
    async: "异步 · client · ui.message",
    errors: "本模组以外或未知界面为 UI_SCREEN_NOT_FOUND，旧世界/玩家/界面会话为 UI_SCREEN_SESSION_EXPIRED，sessionId 或 revision 不匹配为 UI_SCREEN_STALE_PATCH，控件不存在为 UI_SCREEN_CONTROL_NOT_FOUND，items/item 与控件类型不符为 UI_SCREEN_PATCH_TYPE_MISMATCH。ui.screen.update.before 可取消。",
    example: 'let current = await Game.ui.openScreen({ title: "能源", controls: [\n  { id: "energy", type: "progress", x: 40, y: 60, width: 900, height: 120, value: 0.25 }\n] });\ncurrent = await Game.ui.updateScreen(current.screenId, {\n  sessionId: current.sessionId, expectedRevision: current.revision,\n  controls: [{ id: "energy", value: 0.5, text: "50%" }]\n});\nconsole.log(current.revision);'
  },
  {
    id: "Game.ui.closeScreen",
    category: "ui",
    side: "client",
    status: "implemented",
    signature: "Game.ui.closeScreen(screenId: string): Promise<UiScreenCloseResult>",
    description: "关闭本模组当前世界的原生界面实例。screenId 使用打开回执中的值。ui.screen.close.before/after 描述主动关闭结果，ui.screen.closed 通知所属模组清理状态。返回键、世界退出与宿主停止也使会话失效。原生容器菜单在界面退出时按现有容器生命周期释放。",
    returns: "Promise<{ screenId: string, sessionId: string, revision: number, closed: true }>",
    thread: "Node → 游戏界面所属线程 → Node",
    async: "异步 · client · ui.message",
    errors: "ui.message 未声明时拒绝，未知或他模组界面返回 UI_SCREEN_NOT_FOUND，失效会话返回 UI_SCREEN_SESSION_EXPIRED。主动关闭 before 可取消或超时。",
    example: 'events.on("ui.screen.closed", event => {\n  console.log(event.screenId, event.reason);\n});\nconst screen = await Game.ui.openScreen({ title: "说明", controls: [\n  { id: "body", type: "label", x: 20, y: 20, width: 900, height: 500, text: "原生游戏界面" }\n] });\nawait Game.ui.closeScreen(screen.screenId);'
  },
  {
    id: "events.ui.screen",
    category: "events",
    side: "client",
    status: "implemented",
    signature: 'events.before("ui.screen.open.before" | "ui.screen.update.before" | "ui.screen.close.before" | "ui.screen.action.before", handler); events.on("ui.screen.action" | "ui.screen.closed", handler)',
    description: "open/update/close 与按钮、列表 action 进入异步可取消门控。操作提交或拒绝发送相应 .after。HUD hold 携带十进制字符串 holdSequence，只有最新原生序号及物理值可以提交，文字和进度更新不改变按压序号。按下仍要求控件可见可用，释放允许菜单遮挡或控件禁用。脚本用同一会话/控件的递增序号处理动作，并在 action.after 中无条件处理最新 value:false，以便其它模组取消释放时也停止输入。成功业务通知 ui.screen.action 和关闭通知 ui.screen.closed 只发送所属模组。原生库存 transfer 继续通过容器协议执行。",
    returns: "Subscription",
    thread: "游戏界面线程 → Node 门禁 → 游戏界面线程 → Node",
    async: "同步订阅 · 异步门禁与通知",
    errors: "旧页按钮意图为 UI_SCREEN_STALE_ACTION，已隐藏/禁用控件为 UI_SCREEN_CONTROL_UNAVAILABLE。绑定容器的菜单、玩家所有者、距离或区块会话失效时返回 UI_SCREEN_CONTAINER_SESSION_INVALID。取消和超时使用 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。",
    example: 'events.before("ui.screen.action.before", event => {\n  if (event.data.action === "restricted") event.cancel("当前动作不可用");\n});\nevents.after("ui.screen.action.after", event => {\n  console.log(event.data.controlId, event.data.accepted, event.data.reason);\n});\nevents.on("ui.screen.action", event => {\n  console.log(event.screenId, event.sessionId, event.revision, event.controlId, event.action, event.value);\n});\nevents.on("ui.screen.closed", event => {\n  console.log(event.screenId, event.reason);\n});'
  },
  {
    id: "events.render.publishedScene",
    category: "events",
    side: "server",
    status: "implemented",
    signature: 'events.before("render.scene.publish.before" | "render.scene.unpublish.before", handler); events.after("render.scene.publish.after" | "render.scene.unpublish.after", handler)',
    description: "before.data 提供 sourceModId、worldId、sceneId、publish 的 dimensionId、requested、executedOn:'server' 和 authoritative:true。after.data 增加 accepted、result 与 reason。客户端本地 updateScene/removeScene 使用独立的 render.scene.update/remove 事件。",
    returns: "Subscription",
    thread: "权威游戏线程 → Node 门控 → 权威游戏线程",
    async: "同步订阅 · 异步门控与通知",
    errors: "取消、超时与世代过期使用 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。",
    example: 'events.before("render.scene.publish.before", event => {\n  console.log(event.data.sceneId, event.data.dimensionId);\n});\nevents.after("render.scene.publish.after", event => {\n  console.log(event.data.accepted, event.data.result);\n});'
  },
  {
    id: "events.render.scene",
    category: "events",
    side: "client",
    status: "implemented",
    signature: 'events.before("render.scene.update.before" | "render.scene.remove.before", handler); events.after("render.scene.update.after" | "render.scene.remove.after", handler)',
    description: "持久视觉更新与删除共享原生异步门控。before.data 提供 sourceModId、worldId、sceneId、update 的 dimensionId、requested、executedOn:'client' 和 authoritative:false。after.data 增加 accepted、result 与失败 reason。所有对象、纹理和锚点预检后提交，拒绝时保留当前场景。",
    returns: "Subscription",
    thread: "游戏线程 → Node 门控 → 游戏线程 → Node",
    async: "同步订阅 · 异步门控与通知",
    errors: "取消、超时和世代过期使用 EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE。",
    example: 'events.before("render.scene.update.before", event => {\n  console.log(event.data.sceneId, event.data.dimensionId);\n});\nevents.after("render.scene.update.after", event => {\n  console.log(event.data.accepted, event.data.result, event.data.reason);\n});'
  },
  {
    id: "ui.screen.hud",
    category: "ui",
    side: "client",
    status: "implemented",
    signature: 'Game.ui.openScreen({mode:"hud", title, controls}); events.on("ui.screen.action", handler)',
    description: "使用原生 HUD 按钮持续输入。hold:true 在按下发送 value:true，在松开、取消或失焦时发送 value:false。文字与进度补丁保留按压。每个 hold 控件都有递增的十进制字符串 holdSequence，脚本按序处理已允许动作，并从 action.after 处理最新的 false 释放以覆盖被其它模组取消的释放。界面关闭和世界退出清除输入。HUD 没有库存绑定与滚动列表，其余区域保留正常游戏输入。",
    returns: "Promise<UiScreenReceipt>",
    thread: "原生 HUD 输入 → 游戏线程动作门控 → Node",
    async: "异步 · client · ui.message",
    errors: "hold 用于普通 screen 返回 UI_HOLD_REQUIRES_HUD，HUD 滚动列表返回 UI_HUD_SCROLL_UNSUPPORTED。",
    example: 'let thrust = false, sequence = 0n;\nconst hud = await Game.ui.openScreen({mode: "hud", title: "飞行", controls: [\n  {id: "thrust", type: "button", x: 800, y: 340, width: 170, height: 90, text: "按住飞行", action: "thrust", hold: true}\n]});\nfunction input(payload: {screenId?: string; sessionId?: string; controlId?: string; holdSequence?: string; value?: unknown}) {\n  if (payload.screenId !== hud.screenId || payload.sessionId !== hud.sessionId || payload.controlId !== "thrust" || !payload.holdSequence) return;\n  const next = BigInt(payload.holdSequence);\n  if (next <= sequence) return;\n  sequence = next; thrust = payload.value === true;\n}\nevents.on("ui.screen.action", input);\nevents.after("ui.screen.action.after", event => {if (event.data.value === false) input(event.data);});\nevents.on("ui.screen.closed", event => {if (event.screenId === hud.screenId) thrust = false;});\nevents.on("level.leave", () => {thrust = false;});'
  },
  {
    id: "registry.entity.scriptControlled",
    category: "registry",
    side: "server",
    status: "implemented",
    signature: "Game.registry.registerEntity({id, data:{base, scriptControlled:true, collision:{width,height}, persistent:true}})",
    description: "脚本控制实体保留真实原生身份、碰撞、生命与攻击。scriptControlled 绕过派生物种 normalTick 和 aiStep 的自主行为，服务端按当前 motion 执行一次碰撞移动，客户端沿网络插值。collision 为有限正 float 宽高，元数据同步尺寸，NBT 恢复脚本控制和碰撞。可通过 Render.updateScene 的 entityId 锚定外观，hideEntityModel 只覆盖同模组基础模型。纯视觉效果可以直接使用 scene，无需创建碰撞实体。",
    returns: "Promise<RegistryResult>",
    thread: "内容注册 → 权威实体生成与 tick",
    async: "异步 · server · registry.entity",
    errors: "非法尺寸、非布尔 scriptControlled 或无效原生基础类型返回 ENTITY_INVALID_DEFINITION。",
    example: 'events.on("engine.init", async () => {\n  await Game.registry.registerEntity({id: "example:bee", data: {\n    base: "minecraft:bat", scriptControlled: true, collision: {width: 0.3, height: 0.3}, persistent: true, maxHealth: 8\n  }});\n});'
  },
  {
    id: "Game.blockEntity.transaction",
    category: "game",
    side: "server",
    status: "implemented",
    signature: "Game.blockEntity.transaction(worldId: WorldId, changes: readonly BlockEntityTransactionChange[], options?: BlockEntityTransactionOptions): Promise<readonly BlockEntitySnapshot[] | BlockEntityTransactionResult>",
    description: "在权威世界比较并提交方块实体槽位、自定义状态和 effects。changes.expected 原样回传 blockEntityId、chunkInstanceId、type、完整 slots，写状态时包含旧 customState。options.players 以 container: inventory 或 armor 同批更新背包与护甲，expected.item 包含完整 NBT，inventory 还需 selectedSlot。options.entities 使用必填 expected.entityInstanceId，显式旧值保持精确比较。运动实体可用 motion 对门禁结束时的最新原生速度执行 set/add、水平归一及轴向钳制，when 检查执行条件。within 在门禁前后复核来源范围，允许范围内的自然移动；position 传送可用它替代精确旧位置。igniteTicks 在最新状态上点燃，避免自然倒计时冲突。条件失败整批不扣电。旧 velocity、fireTicks 仍要求对应 expected 值，可删除非玩家实体。options.playerGuards 只读校验真实玩家 entityInstanceId、containerGeneration 与维度，containerPosition 还要求当前原生方块实体菜单的位置和内部会话有效，within 校验最新玩家距离；原生连接身份进入前后门禁 proof。options.spawns 支持原生及 namespaced 实体工厂，options.drops 生成真实掉落物。options.blocks 显式 destroyBlockEntity:true 与 expectedBlockEntity 完整身份、库存、customState 可销毁源方块实体。目标须为无方块实体方块。options.explosions 在核心值提交后执行原生 Explosion。门禁前后重复全量旧态校验，实体先构造并预留所有权，失败时不扣料，全部值可见后才运行原生通知。changes 可为空。",
    returns: "省略 returnEffects 返回与 changes 同序的 BlockEntitySnapshot[]。returnEffects:true 返回 {blockEntities, effects:{spawns,drops,explosions}}，生成回执含 entityId 与 entityInstanceId。",
    thread: "Node → 权威游戏线程 → 单次异步门禁 → 权威游戏线程 → Node",
    async: "异步 · server · world.write",
    errors: "需要 world.write。实例、区块、完整库存或指定旧状态变化拒绝整批，使用 BLOCK_ENTITY_TRANSACTION_CONFLICT、ENTITY_STATE_CHANGED、AUTOMATION_STATE_CHANGED 等错误。掉落物删除必须校验 expected.item。重复实体目标或物理槽位、未加载/只读区块、未恢复 NBT、错误护甲槽、实体构造失败及原生生成策略拒绝均在扣料前失败。门禁取消、超时或世代过期以 EVENT_GATE_* 拒绝。",
    example: 'const connection = await Runtime.connection();\nconst worldId = connection.worldId;\nif (!worldId) throw new Error("WORLD_NOT_CONNECTED");\nconst position = { x: 8, y: 64, z: 8 };\nconst old = await Game.blockEntity.get(worldId, "overworld", position);\nconst result = await Game.blockEntity.transaction(worldId, [{\n  dimensionId: "overworld", position,\n  expected: { blockEntityId: old.blockEntityId, chunkInstanceId: old.chunkInstanceId,\n    type: old.type, slots: old.data.container?.slots ?? [] },\n  containerSlots: [{ slot: 0, item: null }]\n}]);\nconsole.log(result[0].data.container?.slots[0]);'
  },
  {
    id: "events.blockEntity.transaction",
    category: "events",
    side: "server",
    status: "implemented",
    signature: 'events.before("blockEntity.transaction.before", handler) / events.after("blockEntity.transaction.after", handler)',
    description: "整个机器、多容器、背包护甲和实体操作共享一次可取消门禁。before 携带 sourceModId、worldId、changes 和 effects。门禁结束后完整旧值与实例再次比较，实体先构造并预留所有权后才提交。after 提供 accepted、reason 及成功时 current 方块实体快照数组。原生死亡、方块回调及 Explosion 会在完整状态可见后继续执行。",
    returns: "Subscription",
    thread: "权威游戏线程 → Node → 权威游戏线程",
    async: "同步注册 · 异步门禁",
    errors: "任一目标或预期值变化即拒绝整批。门禁按现有 20 游戏 tick 期限默认拒绝。",
    example: 'events.before("blockEntity.transaction.before", event => {\n  if (event.data.changes.some(change => change.expected.type === "example:locked_machine")) {\n    event.cancel("设备已锁定");\n  }\n});\nevents.after("blockEntity.transaction.after", event => {\n  console.log(event.data.accepted, event.data.current?.length, event.data.reason);\n});'
  }
);

apiEntries.find(entry => entry.id === "Game.blockEntity.transaction").example +=
  '\n\n// 同批消耗玩家背包原料并替换一个普通方块。\nconst inventory = await Game.player.getInventory(worldId);\nconst input = inventory.slots.find(entry => entry.slot === 9);\nconst player = await Game.player.get(worldId, inventory.playerId);\nif (input && player) {\n  const { slot, ...previousItem } = input;\n  const block = await Game.world.getBlock(worldId, player.dimensionId, position);\n  if (block?.id === "minecraft:stone") {\n    await Game.blockEntity.transaction(worldId, [], {\n      players: [{ playerId: inventory.playerId, dimensionId: player.dimensionId, slot,\n        expected: { selectedSlot: inventory.selectedSlot, item: previousItem }, item: null }],\n      blocks: [{ dimensionId: player.dimensionId, position,\n        expected: { id: block.id, aux: block.aux ?? 0 }, block: { id: "minecraft:air", aux: 0 } }]\n    });\n  }\n}';

for (const method of ["openScreen", "updateScreen", "closeScreen"]) {
  const raw = apiEntries.find(entry => entry.id === `Game.ui.${method}`);
  apiEntries.push({ ...raw, id: `mcpe.ui.${method}`, category: "oop",
    signature: raw.signature.replace(`Game.ui.${method}`, `mcpe.ui.${method}`),
    description: `mcpe.ui 的冻结原生界面 facade，复用 Game.ui.${method} 的权限、会话校验和事件。${raw.description}`,
    example: raw.example.replaceAll(`Game.ui.${method}`, `mcpe.ui.${method}`) });
}

for (const method of ["publishScene", "removePublishedScene"]) {
  const raw = apiEntries.find(entry => entry.id === `Render.${method}`);
  apiEntries.push({ ...raw, id: `mcpe.Render.${method}`, category: "oop", side: "server",
    signature: raw.signature.replace(`Render.${method}`, `mcpe.render.${method}`),
    description: `mcpe.render 的权威场景方法，复用 Render.${method} 的服务端权限、同步和事件。${raw.description}`,
    example: raw.example.replaceAll(`Render.${method}`, `mcpe.render.${method}`) });
}

apiEntries.push({
  id: "Network.send", category: "network", side: "both", status: "implemented",
  signature: "Network.send(channel: string, value: JsonValue, playerId?: PlayerId): Promise<NetworkMessageReceipt>",
  description: "需要清单权限 network.message。客户端只向当前服务端发送，且不能指定 playerId。服务端提供真实在线 EntityUniqueID 十进制字符串时定向发送，省略时广播给已协商 ModMessages 的玩家。channel 必须属于当前模组命名空间。每连接独立会话、世界标识和双向递增序号拒绝旧连接、旧世界及重复消息。value 保留普通 JSON 语义，不自动把业务对象解释为 NBT。发送回执只表示消息进入通路。",
  returns: "Promise<{sent: number}>", thread: "Node → 游戏线程 → 已协商连接 → 所属模组 Node 队列", async: "异步 · both · network.message",
  errors: "缺权限返回 PERMISSION_NOT_DECLARED，跨命名空间返回 NETWORK_MESSAGE_CHANNEL_NAMESPACE。客户端指定接收者返回 NETWORK_MESSAGE_CLIENT_RECIPIENT_FORBIDDEN，不存在的目标为 PLAYER_NOT_FOUND，目标旧协议为 NETWORK_MESSAGE_PROTOCOL_UNSUPPORTED。",
  example: 'const api = require("@mcpe/api");\nawait api.Network.send("example:ui", {kind: "request", action: "open"});\n// 权威服务端可定向一个真实在线玩家。\nif (await Runtime.isServer()) {\n  const current = await Runtime.connection();\n  if (current.worldId) {\n    const snapshot = await Game.world.snapshot(current.worldId);\n    if (snapshot.playerIds[0]) await api.Network.send("example:ui", {kind: "status", ready: true}, snapshot.playerIds[0]);\n  }\n}'
});
apiEntries.push({
  id: "events.network.message", category: "events", side: "both", status: "implemented",
  signature: 'events.on("network.message", handler)',
  description: "仅给 channel 命名空间所属且声明 network.message 的模组发送事件。payload 包含 worldId、channel、value、source 和 playerId。source 为 client 时，playerId 由服务端已认证 GUID 对应玩家的 EntityUniqueID 生成，消息 value 中任何玩家字段都不影响此身份。source 为 server 时 playerId 为 null。业务仍需在服务端验证当前装备、距离、容器代数和请求会话。",
  returns: "Subscription", thread: "已协商网络连接 → 所属模组 Node 队列", async: "同步订阅 · 异步接收",
  errors: "接收前校验 network.message 权限和通道所属模组，权限缺失、旧世界、旧连接或重复序号的消息被丢弃。客户端收到当前服务端的非法消息包时以 NETWORK_MESSAGE_PACKET_INVALID 断开连接。业务拒绝需要通过所属通道回复，由业务层处理。",
  example: 'events.on("network.message", message => {\n  if (message.channel !== "example:ui") return;\n  if (message.source === "client") {\n    console.log("认证玩家", message.playerId, message.value);\n  } else console.log("服务端状态", message.value);\n});'
});
{
  const raw = apiEntries.find(entry => entry.id === "Network.send");
  apiEntries.push({...raw, id: "mcpe.Network.send", category: "oop",
    signature: raw.signature.replace("Network.send", "mcpe.network.send"),
    description: "mcpe.network 是当前模组的冻结消息门面，NetworkClass 是其构造器。" + raw.description,
    example: raw.example.replaceAll("api.Network.send", "mcpe.network.send")});
}

apiEntries.push({
  id: "Game.ui.getLocale", category: "ui", side: "client", status: "implemented",
  signature: "Game.ui.getLocale(): Promise<string>",
  description: "读取本机游戏选中的语言代码，例如 zh_CN 或 en_US。调用排入客户端游戏线程，读取语言选择的当前值，可在进入世界前使用。界面打开时重新读取可跟随玩家切换语言。",
  returns: "Promise<string>", thread: "Node → 客户端游戏线程 → Node", async: "异步 · client · ui.message",
  errors: "需要声明 ui.message。无客户端表面或服务端专用模组返回 CLIENT_ONLY_API，宿主世代改变返回 GAME_COMMAND_STALE。",
  example: 'const locale = await Game.ui.getLocale();\nconsole.log(locale);\nconst language = await mcpe.ui.getLocale();\nconsole.log(language);'
});
{
  const raw = apiEntries.find(entry => entry.id === "Game.ui.getLocale");
  apiEntries.push({ ...raw, id: "mcpe.Ui.getLocale", category: "oop",
    signature: "mcpe.ui.getLocale(): Promise<string>",
    example: 'const locale = await mcpe.ui.getLocale();\nconsole.log(locale);' });
}
for (const id of ["Game.registry.registerBlock", "Game.registry.registerItem", "Game.registry.registerFluid"]) {
  const entry = apiEntries.find(value => value.id === id);
  if (entry) entry.description += " nameTranslations 可提供语言代码到显示名称的映射，原生按当前客户端游戏语言选择，依次回退同语言、en_US 和 name。该字段不改变命名空间标识。";
}
{
  const entry = apiEntries.find(value => value.id === "Game.registry.registerCustom");
  if (entry) {
    entry.description += " block_entity 的 data.container.slots 按真实库存索引声明 label、role、玩家插取和自动化插取规则。用途标签不自动产生权限限制。playerLockField 指向顶层 byte 热锁，playerSlotMaskField 指向顶层 int 槽位结构掩码，各槽 playerMaskBit 选择对应位。noDrop 的槽在破坏时不掉物，适用于配方示意。机器内部库存事务仍可生成产物。";
    entry.example += '\nawait Game.registry.registerCustom("block_entity", { id: "example:processor_inventory", data: { defaultState: {type: "compound", value: {locked: {type: "byte", value: 0}}}, container: {size: 2, playerLockField: "locked", slots: [{slot: 0, role: "input", label: "原料", automationExtract: false}, {slot: 1, role: "output", label: "产物", automationInsert: false}]}}});';
  }
}
for (const id of ["Game.ui.openScreen", "Game.ui.updateScreen"]) {
  const entry = apiEntries.find(value => value.id === id);
  if (entry) entry.description += " 物理容器支持 slots 角色标签和 visible 显隐，补丁使用 containerSlots 更新相同真实 slot 集合。layout:'machine' 使用原生熔炉式布局：全宽标题、左侧背包与右侧机器工作区。slots 的 x/y/width/height 和 controls 共用右侧工作区设计坐标，原生按统一比例适配并居中，无需把机器槽排成箱子网格。本地绑定直接打开，无需先调用 openContainerAt。显示字段不能改写注册的服务器权限。空槽点选后可将背包物品放入指定槽，已占槽短点取出，长按可选作续入目标。progress 可用 texture、uv、uvSize、textureSize 和 direction 绘制裁剪材质，direction 为 0 下到上、1 右到左、2 上到下、3 左到右，默认 3。";
}
{
  const entry = apiEntries.find(value => value.id === "Game.ui.openScreen");
  if (entry) entry.example += '\n// 目标已注册为两个物理槽的机器，直接使用熔炉式工作区打开。\nawait Game.ui.openScreen({\n  title: "加工机", layout: "machine", designWidth: 240, designHeight: 180,\n  container: { dimensionId: "overworld", position: {x: 8, y: 64, z: 8}, slots: [\n    {slot: 0, label: "原料", x: 32, y: 48, width: 32, height: 32},\n    {slot: 1, label: "产物", x: 156, y: 48, width: 32, height: 32}\n  ]},\n  controls: [\n    {id: "progress", type: "progress", x: 88, y: 56, width: 40, height: 16, value: 0.5, direction: 3},\n    {id: "toggle", type: "button", x: 32, y: 128, width: 80, height: 28, text: "停止", action: "toggle"}\n  ]\n});';
}

{
  const entry = apiEntries.find(value => value.id === "Game.entity.query");
  if (entry) entry.description += " withinAny 可传多个范围的并集，与 within 互斥；原生在同一请求内按首次命中顺序去重，再检查 limit。多台机器可共用一次查询，超过并集上限时可拆分范围。";
}

{
  const entry = apiEntries.find(value => value.id === "events.on");
  if (entry) entry.description += " world.tick 监听器返回的 Promise 会计入本次脚本 tick 完成。宿主在原世界线程继续处理异步 API 与取消回调，并等待本次 tick 完成后推进下一次模拟；耗时脚本会降低整个世界的推进速度。监听器自行启动且不返回的任务仍由模组管理。";
}

const list = document.querySelector("#function-list");
const detail = document.querySelector("#function-detail");
const search = document.querySelector("#api-search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
const categoryButtons = [...document.querySelectorAll("[data-category]")];

const sideFilter = document.querySelector("#side-filter");
const statusFilter = document.querySelector("#status-filter");
let selectedCategory = "all";
let selectedSide = "all";
let selectedStatus = "all";
let selectedId = apiEntries[0]?.id;
let toastTimer;
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(
    () => toast.classList.remove("is-visible"),
    2200,
  );
}
function getVisibleEntries() {
  const query = search.value.trim().toLocaleLowerCase();
  return apiEntries.filter((entry) => {
    const matchesCategory =
      selectedCategory === "all" || entry.category === selectedCategory;
    const matchesSide =
      selectedSide === "all" || entrySide(entry) === selectedSide;
    const status = entryStatus(entry);
    const matchesStatus = selectedStatus === "all" || status === selectedStatus;
    const searchableText = [
      entry.id,
      entry.signature,
      entry.description,
      entry.errors,
      entry.thread,
      entry.returns,
      entry.side || executionSideFor(entry.id),
      entryStatusLabel(entry),
      categories[entry.category],
      entrySide(entry),
      sideLabels[entrySide(entry)],
      entryStatus(entry),
    ]
      .join(" ")
      .toLocaleLowerCase();
    return (
      matchesCategory &&
      matchesSide &&
      matchesStatus &&
      (!query || searchableText.includes(query))
    );
  });
}
function renderDetail(entry) {
  detail.replaceChildren();
  const headingGroup = document.createElement("div");
  headingGroup.append(
    makeElement("div", "detail-category", categories[entry.category]),
    makeElement("h3", "detail-title", entry.id),
  );
  const header = makeElement("div", "detail-header");
  const badges = makeElement("div", "detail-badges");
  badges.append(
    makeElement(
      "span",
      "status-badge is-" + entryStatus(entry),
      entryStatusLabel(entry),
    ),
    makeElement("span", "async-badge", entry.async),
  );
  header.append(headingGroup, badges);
  const signature = makeElement("pre", "signature-block");
  signature.append(makeElement("code", "", entry.signature));
  const example = makeElement("pre", "example-block");
  example.append(makeElement("code", "", entry.example));
  const exampleHeader = makeElement("div", "example-header");
  const copyExample = makeElement("button", "copy-example", "复制示例");
  copyExample.type = "button";
  copyExample.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(entry.example);
      showToast("示例已复制");
    } catch {
      showToast("复制失败，请检查浏览器剪贴板权限");
    }
  });
  exampleHeader.append(
    makeElement("span", "example-label", "示例"),
    copyExample,
  );
  const meta = makeElement("div", "detail-meta");
  [
    ["调用线程", entry.thread],
    ["适用端", entry.side || executionSideFor(entry.id)],
    ["返回类型", entry.returns],
  ].forEach(([label, value]) => {
    const item = makeElement("div", "detail-meta-item");
    item.append(
      makeElement("span", "detail-meta-label", label),
      makeElement("div", "detail-meta-value", value),
    );
    meta.append(item);
  });
  detail.append(
    header,
    makeElement("p", "detail-description", entry.description),
    makeElement("span", "signature-label", "签名"),
    signature,
    meta,
    exampleHeader,
    example,
    makeElement("div", "error-note", "错误与取消  " + errorText(entry)),
  );
}
function renderList() {
  const entries = getVisibleEntries();
  list.replaceChildren();
  count.textContent = entries.length + " 个函数";
  empty.hidden = entries.length > 0;
  if (!entries.some((entry) => entry.id === selectedId)) {
    selectedId = entries[0]?.id;
  }
  entries.forEach((entry) => {
    const button = makeElement("button", "api-row");
    button.type = "button";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(entry.id === selectedId));
    const main = makeElement("span", "api-row-main");
    main.append(
      makeElement("span", "api-row-name", entry.id),
      makeElement("span", "api-row-description", entry.description),
    );
    const rowMeta = makeElement("span", "api-row-meta");
    rowMeta.append(
      makeElement(
        "span",
        "status-dot-badge is-" + entryStatus(entry),
        entryStatusLabel(entry),
      ),
      makeElement("span", "thread-badge", entry.thread),
    );
    button.append(main, rowMeta);
    button.addEventListener("click", () => {
      selectedId = entry.id;
      renderList();
      renderDetail(entry);
    });
    list.append(button);
  });
  const selectedEntry = entries.find((entry) => entry.id === selectedId);
  if (selectedEntry) {
    renderDetail(selectedEntry);
  } else {
    detail.replaceChildren();
    const placeholder = makeElement("div", "detail-placeholder");
    placeholder.append(
      makeElement("span", "placeholder-mark", "API"),
      makeElement("h3", "", "没有匹配的函数"),
      makeElement("p", "", "调整搜索内容或选择其他函数分类。"),
    );
    detail.append(placeholder);
  }
}
search.addEventListener("input", renderList);
sideFilter.addEventListener("change", () => {
  selectedSide = sideFilter.value;
  renderList();
});
statusFilter.addEventListener("change", () => {
  selectedStatus = statusFilter.value;
  renderList();
});
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((item) =>
      item.classList.toggle("is-active", item === button),
    );
    renderList();
  });
});
document.querySelector("#copy-import").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(
      'const { events, Game, Java, Android, Native, Render, Storage, Runtime, mcpe } = require("@mcpe/api");',
    );
    showToast("导入示例已复制");
  } catch {
    showToast("复制失败，请检查浏览器剪贴板权限");
  }
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    document.activeElement !== search &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    search.blur();
    renderList();
  }
});
renderList();
