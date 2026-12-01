# MCPE API Reference

这个仓库只负责发布 MCPE Mod Host 的静态函数表和开发声明文件。

在仓库目录执行 `npm ci`、`npm run check`，可按公开声明逐条检查函数表示例、缺失示例、重复 API ID 和方法及构造参数的中文 `@param`。检查在内存中建立每条示例的独立 TypeScript 模块，依赖仅用于开发验证，静态页面直接发布 `site` 目录。

## 目录

- site/index.html：可搜索的函数表页面
- site/app.js：函数签名、线程归属、错误与示例
- site/mcpe-api.d.ts：Node.js 模组开发声明文件
- site/mcpe-mod-schema.d.ts：mod.json 与 mod.lock 类型声明
- site/styles.css：页面样式

函数表当前是 0.2 Draft。它描述计划中的宿主契约，实际引擎实现需要匹配这些接口和 ABI 后才能发布稳定版本。当前引擎目标最低 Android API 24。

公开方法和构造签名的参数提供中文 `@param`，方法重载分别说明，继承方法复用原声明。返回的订阅、事件控制、指令注册和 Java/Native 句柄方法也有独立示例，平台原生 Promise 使用 JavaScript 的标准语义。各页面的接入状态、权限、执行侧和协议要求说明对应能力的实际运行边界。`npm run check` 会输出当前独立条目数，并按当前类型声明检查全部示例。

JavaScript 模组可用 `require("@mcpe/lib/库ID")` 导入 `libraryDependencies` 中声明的 `kind: "js"` 库。宿主按清单选中版本，在消费者的 VM 中加载提供者声明的 `entry`，并为每个消费者保留独立的模块缓存。可选库不可用时，导入与 `require.resolve()` 会同步抛出 `JS_LIBRARY_NOT_AVAILABLE`。库作者可提供专用的 TypeScript 声明描述其导出。

`const file = require.resolve("@mcpe/lib/库ID")` 返回选中库的真实入口，当前模块可用 `require(file)` 取得同一缓存导出。该路径映射限定为精确入口，消费者启动后的绑定或入口 realpath 被替换时返回 `JS_LIBRARY_BINDINGS_CHANGED`，重新加载消费者后才使用新绑定。JSON 文件支持 UTF-8 首 BOM，CommonJS 循环依赖沿已缓存模块的当时导出执行。

Android 上可用 `Java.library(库ID).type(类名)` 访问已声明的 `kind: "dex"` 库定义的公开类，需要 `java.call`。选择同一提供者和库 ID 的模组复用其 `DexClassLoader`。生成的对象句柄属于调用方模组。

Player OOP 句柄由 `mcpe.runtime.currentPlayer()` 或 `mcpe.world(worldId).player(playerId?)` 创建，保存冻结的 worldId/playerId 值。句柄的读取 API 包括 `getInventory()`、`getHotbar()`、`getHurtStatus()`、`getGameType()`、`getChunkRadius()`、`getEnchantmentSeed()`、`isBouncing()`、`canUseCarriedItemWhileMoving()`、`getArmor()`、`getExperience()`、`getVitals()`、`getEffects()`、`getSleepStatus()`、`getProfile()`、`getRespawnPoint()`、`getItemUseStatus()` 和 `getAbilities()`。这些读取方法复用 `Game.player` 的游戏线程快照路由，返回值都是跨线程复制的数据对象。空 playerId 句柄表示本地玩家，服务端句柄可指定玩家，世界连接变化或模组卸载后仍由宿主重新校验并返回对应生命周期错误。具有稳定 ID 的句柄还可用 `linkHotbarSlot()` 调整服务端热栏到物理背包槽的链接。

玩家与带原生 Container 的实体快照（如 Horse）的 `inventoryAvailable`，以及原生容器方块实体快照的 `data.itemsAvailable`，标记当前历史物品是否已完整解析。缺失物品定义、重复或越界槽位等资料会保留原始 NBT，相关容器的读写、开箱、拾取和自动化暂缓，专用 API 返回 `CONTAINER_ITEMS_UNRESOLVED`。恢复兼容定义后重新载入可恢复原值。当前已接入玩家 Inventory、基础 Container/FillingContainer、箱子、熔炉、发射器/投掷器、漏斗、酿造台和炼药锅。掉落物及展示框的独立 Item 也保留原始 NBT，itemAvailable=false 时暂停相应行为，恢复兼容定义后重新载入可恢复。Mob/Player 的独立 Armor 也保留完整原始 Tag，armorAvailable=false 时暂停护甲行为，完整装备/护甲读写返回 ARMOR_DATA_UNRESOLVED。主动销毁容器所属方块、实体或世界仍会移除其存储。

Mob/Player 的独立 `Armor` 加载先保留原始资料，再校验四槽列表、规范空项及每个完整物品值。缺定义、额外字段、错误类型、越界数量或加载异常均保留原始 Tag，恢复兼容定义后重新载入可恢复。`EntitySnapshot.armorAvailable=false` 表示护甲尚未解析，原生防御、附魔、渲染、耐久和护甲掉落暂停，独立手持物品沿其自身路径处理。`Game.player.getArmor/setArmorSlot`、`Game.entity.getEquipment/setEquipmentSlot` 及 OOP 在目标护甲不可用时明确拒绝。发射器和旧背包换甲界面在消耗来源前检查目标状态，原网络包只复制当前激活装备。Horse 的标准 Items 库存与独立 Armor 各自保留原值，后者未解析时马铠效果暂停。



HumanoidMonster 的独立 `ItemInHand` 也保留完整原始 Tag。未知资源、字段、类型、数量或校验/安装异常令 `carriedItemAvailable=false`，暂停手持替换、附魔、使用和掉落，恢复兼容定义后重新载入可恢复。完整装备读取返回 `CARRIED_ITEM_DATA_UNRESOLVED`，装备写仅拒绝该状态下的 hand 槽，独立护甲写入仍可继续。显式空手保存为严格的空物品值，跨重载保持空手。骷髅只在明确切换类型时选择原生默认武器，载入的手持值随后恢复，日常客户端参数刷新保留脚本设置或清空的手持；旧存档缺手持字段时仍使用默认武器。未知手持的骷髅停止射击，女巫暂停物品倒计时与投掷，导航、普通 AI 和独立效果继续。客户端副本只反映当前激活装备，服务端快照用于发现存档未解析状态。

EnderMan 的 `carried` 与 `carriedData` 在调用基类加载和修改同步元数据之前复制为原始 Tag。未知方块资源、错误 Tag 类型、aux 超出 0..255 或空方块带非零 aux 时保留原值，`EntitySnapshot.carryingBlockAvailable=false` 标记未激活。拾取/放置 AI 的开始与已排定 tick 都在世界副作用前检查可用性，未解析携带值不会被 AIR 替换、拾取新方块覆盖或生成假掉落。恢复兼容定义后重新载入可恢复命名空间方块及完整 aux，运行时槽位超过 255 也保持完整。

Villager 的原始 `Offers` 在调用基类加载前完成值复制。MerchantRecipeList 已接入整表解码、保存、匹配与用量记账，记录顺序沿存档保留，原生配方数量不另设上限。已支持 `Recipes` 列表，每条必填 `buyA` 或 `buy`（两者互斥）与 `sell`，可选 `buyB`。物品按完整存档格式解析，输入匹配原生物品身份、aux、完整 userData 和足够数量，输出匹配物品、aux、userData 与精确数量；匹配只返回当前原生配方，不消耗堆叠。`uses`/`maxUses` 为非负 Int，省略时分别为 0/7，达到 maxUses 后停用；`rewardExp` 为可选 0/1 Byte，省略 true，仅保存奖励标记。未知资源、字段、Tag 类型或非法计数保留整份原 Tag 并令 `offersAvailable=false`，恢复兼容定义后重新载入可恢复。全表安装前异常同样保留原来源，不激活半份配方。已知配方保存保留原字段拼写、默认字段的缺省和物品原值，用量改变时更新 uses。`notifyTrade` 只对当前列表持有且未耗尽的记录递增一次 uses，并标记实体区块；配方替代只接纳相同物品、输入不更贵且输出不少并至少一项更优的记录，保持原索引。原始任意类型 Offers 和未解析列表仍保留且阻止覆盖，职业、个人 AI 与独立库存继续处理。当前数据层可用，交易菜单、实际库存支付/发货与网络会话仍待接入。旧 FriendlyByteBuf 路径缺少实现，调用明确抛 `MERCHANT_NETWORK_UNSUPPORTED`。

`Game.entity.getOffers(worldId, entityId, dimensionId)` 与 `Entity.getOffers(dimensionId)` 是服务端 `world.read`，返回完整交易资料值副本，原生 Villager 和以它为基础的自定义实体可用，Player 等其他实体返回 `ENTITY_NOT_VILLAGER`。`setOffers` 需要 `world.write`，完整新列表支持 buyA、可选/null buyB、sell、uses/maxUses/rewardExp 与既有 ItemDescriptor/typed userData，空数组清空。物品数量按既有 1..254 描述范围及原生最大堆叠校验，单个 userData 仍沿既有 typed NBT 表示边界，列表不另设数量上限。未知原 Tag 返回 `MERCHANT_OFFERS_UNRESOLVED` 并保留。`entity.offers.set.before/after` 门禁最多等待 20 游戏 tick，恢复时重验权限、世界/宿主世代、实体实例、原可写区块、独立交易变更代次、完整原始交易与相关物品的原生身份/注册修订。同区块自然移动可以继续，使用次数变化、同值替换或重载也会使旧门禁失效。宿主仅跨线程保存 JSON/字符串值，物品和新配方全量构造后才调用一次原生替换；成功结果及 after 提供 previous/current、changed 和 writeInvoked。原生调用抛异常时尽量返回真实当前值，不承诺撤销已发生的整表替换。资料读写和使用计数已可用，交易菜单、库存支付/发货及网络会话仍待接入。

`Game.entity.getCarryingBlock/setCarryingBlock` 与 `Entity` 同名包装已接通 EnderMan 原生携带槽，均为服务端接口，分别需要 `world.read` 与 `world.write`。读取返回 `carryingBlockAvailable` 和方块值，未知原资料为 false/null 并继续保留，写入返回 `CARRYING_BLOCK_DATA_UNRESOLVED`。新值仅含命名空间 `id` 与 0..255 `aux`，null 清空，air 仅接受 aux=0，命名 states、方块实体及额外字段明确拒绝。`entity.carryingBlock.set.before/after` 使用 20 游戏 tick 可取消门禁，恢复时重验宿主/世界世代、权限、原实体、原可写区块、独立携带变更代次、原值和相关方块/实体定义。同一区块内自然移动允许，AI 取放或重载后的旧请求拒绝。原生 setter 标脏实体存档，携带资源名与 aux 复用实体同步元数据发送给可见客户端，首次与后续可见性同步沿既有包处理。调用只修改携带槽，后续原生 AI 仍可放置方块，死亡仍可掉落。该槽不保存方块实体内容，未知原资料拒绝覆盖。原生异常的 after 按实际 current/changed/writeInvoked 报告，已经发生的变化继续保留。使用显式 ID 的 Player 继承调用返回 `ENTITY_NOT_ENDERMAN`，隐式空 ID 句柄返回 `ENTITY_ID_REQUIRED`。

`Game.entity.getFallingBlock/setFallingBlock` 与 `Entity` 同名包装提供服务端下落方块资料读写，分别需要 `world.read` 与 `world.write`，维度必须显式指向已创建的内建或自定义维度。读取包含方块值、可用性与原生下落/移除/冲击状态，未知原值为 `fallingBlockAvailable=false`、block=null。写入只接受非 AIR 命名空间 ID 和 0..255 aux，未知资料返回 `FALLING_BLOCK_DATA_UNRESOLVED`，已落地等待移除返回 `FALLING_BLOCK_REMOVAL_PENDING`，null、states 与额外字段拒绝。`entity.fallingBlock.set.before/after` 最多等待 20 游戏 tick，恢复时重验世代、权限、原实例、原可写区块、原方块、独立资料代次、相关定义及移除/冲击状态。自然同区块下落与时间推进可继续，写入保留当前位置、运动和 fallTimeTicks，仅更新资料及原生 HeavyBlock 冲击派生值。加载、落地清理与铁砧冲击变化都会推进资料代次，防止旧请求跨过资料重载或同值恢复。原生 setter 标脏实体存档，资源名和 aux 复用既有实体元数据的首次与后续同步。after 按实际 current/changed/writeInvoked 结算，异常后的实际变化继续保留。显式 Player 继承调用返回 `ENTITY_NOT_FALLING_BLOCK`，隐式空 ID 返回 `ENTITY_ID_REQUIRED`。

未解析记录仍归所属实体，实体自然死亡、被移除或世界删除时沿原生规则移除该存储，未知资料无法生成实际掉落。

Horse 载入以通用 `Items` 为权威，旧 `ChestItems`、`SaddleItem`、`ArmorItem` 仅在缺少通用库存时整体转换，覆盖箱包首槽与原生四种马铠。无法解释的旧字段以完整原始 Tag 保存在独立 `HorseItemRecovery`。如果已有通用库存，旧资料保持非活动，之后恢复物品定义也不会将它重新写入当前库存。仅有旧格式且转换失败时整份库存标记 pending，暂停开箱、装备及箱包掉落、箱包安装和库存重建，`inventoryAvailable=false` 可发现该状态。兼容定义恢复后重新载入会完整重试，空 `Items` 占位不会将待恢复来源清空。安装中途异常、未知字段与恢复档格式均保留原值，恢复档额外元数据继续保存。

## 事件与异步安全

`Game.player.selectHotbarSlot/setInventorySlot/setEnchantments/giveItem/setArmorSlot` 和对应 OOP 方法支持托管世界的本地玩家及远程玩家。服务端通过 `Player` 原生同步器更新目标库存、热栏或护甲界面，并向相关观察者同步完整手持或护甲数据。本地回环共用这一路由。

模组 `Game.player` 和 OOP `Player` 写入在 before 阶段记录 `playerInstanceId`，提交前重新定位并核对同一原生 Player 实例。相同玩家名称、唯一 ID 和连接 GUID 被新对象复用时，旧请求返回 `PLAYER_TARGET_CHANGED`，玩家已离线返回 `PLAYER_NOT_FOUND`。这也覆盖本地玩家空 ID 句柄与背包、热栏、权限、重生点、物品使用等专用写入路径。

`engine.init` 支持返回 Promise 的监听器。宿主按依赖图解析后的顺序逐个初始化模组，等待前一个模组 before、main、after 阶段的异步工作完成，再继续后一个模组。全部初始化完成后冻结注册内容并继续创建世界。入口先订阅事件，在监听器内 `await` 注册调用。初始化失败会保留错误并停止本次启动，尚未完成的 Promise 保持等待，客户端菜单与退出操作可继续使用。世界建立前调用依赖世界的接口返回 `WORLD_NOT_CONNECTED`。命令注册也需要已连接世界，应放在世界就绪通知之后。

初始化可以等待真实的 `Storage`、`Java` 和 timer 结果，before 阶段登记的 `waitUntil` 也属于完成范围。客户端在等待时先准备原版物品供菜单使用，成功后由客户端更新线程物化动态内容并刷新相关资源。动态物品此时解析已登记的自定义效果。载入世界或连接服务器的请求保存到就绪后续行，新的请求替换旧请求，离开或资源重载完成会清除旧请求。专服在尚无世界时继续处理允许的宿主请求，就绪后创建世界一次。提前调用 `Registry.materializeCustom()` 返回 `MOD_STARTUP_PENDING`。

正常游戏宿主的 `startScripts` 接受请求后立即返回，解析、包暂存和可信 Native/Dex 模块加载在后台启动 worker 继续。原生调用的当次 `output` 是空计划，真实计划由 `Runtime.getLoadPlan()` 查询。可信生命周期调用在 Host mutex 外执行，停止先撤销请求和旧代数，再于后台等待清理完成。显式 `flushStartup` 供允许等待的后台原生调用使用，覆盖整个初始化阶段。栈上 ModHost 保留同步兼容入口。

`events.before(name, listener)` 和 `events.after(name, listener)` 使用同一事件名表示两个阶段。已接入的游戏事件会广播给所有已加载 JavaScript 模组，before 由各模组共同参与，任一模组取消即拒绝动作，after 也会广播给所有模组。普通 `events.emit/dispatch` 仍按每个模组的 FIFO 队列处理；宿主 before gate 与 after 广播采用独立可重入调度，因此监听器等待同模组的 `Game.*` 写入不会造成 FIFO 自锁。每个模组收到独立的递归冻结 JSON payload。任一模组取消或失败时 gate 立即且只拒绝一次，不等待其余挂起监听器；等待中的模组卸载也会立即拒绝同一 gate 并清理 nonce，迟到结果不会重复结算。Before 监听器可以调用 `waitUntil()` 等待异步检查，并对可取消事件调用 `cancel(reason)` 或 `preventDefault(reason)`。订阅选项里的 `signal` 会解除监听器订阅，不会取消当前事件。`events.dispatch()` 的 `RequestOptions.signal` 可取消自定义事件 before 默认阶段，随后仍会派发 after 结果。`EventListenerOptions.timeoutMs` 限制监听器等待，超时会取消 before 默认阶段，但不会强行终止已经运行的 JS 回调。当前世界生命周期通知是游戏线程异步投递，before 取消不会追溯撤销已经完成的游戏动作。

当前游戏写入挂点包括 `world.setBlock.before/after`、`entity.remove.before/after`、`entity.health.heal.before/after`、`entity.target.set.before/after`、`entity.persistent.set.before/after`、`entity.leashHolder.set.before/after`、`entity.owner.set.before/after`、`player.hotbar.link.before/after`、`player.itemUse.stop.before/after`、`world.particle.spawn.before/after`、`world.experienceOrb.spawn.before/after`、`world.item.spawn.before/after`、`Game.player` 写入事件，以及世界天气、默认出生点、昼夜循环、实体生成、自然生物生成和敌对生物生成设置事件。setBlock hook 覆盖 Game.world.enqueue 与 World.enqueue 提交的单条 setBlock。门禁保留完整目标旧资料并重验区块、定义、方块实体与 NBT，无法解释的库存或自定义资料拒绝覆盖。同 ID/aux 为成功空操作。事件 oldBlock 保留并增加 previousBlock 别名，block 继续表示请求值，after 的 currentBlock 表示原生回调后的实际目标。成功回执 accepted 仍为数值 1，新增 previousBlock/currentBlock、changed 和 writeInvoked；原生异常后的 after 可报告已发生的变化，无法可靠重读时 currentBlock/changed 为 null，不承诺回滚。实体删除 before 载荷带当前维度、实体类型和位置快照，gate 恢复时重新定位并复核相同实体；成功后 after 的 current 可能为空对象。玩家写入事件名为 `player.experience.add`、`player.experience.addLevels`、`player.health.set`、`player.health.heal`、`player.gameType.set`、`player.vitals.set`、`player.effect.add`、`player.effect.remove`、`player.abilities.set`、`player.hotbar.link`、`player.itemUse.stop` 和 `player.item.enchantments.set`，事件在操作对应名称后添加 `.before` 或 `.after`。Before 可在真实写入前取消，after 只报告提交结果。所有已加载模组均可观察和拦截这些事件，任一 before 监听器取消即拒绝；写入 gate 最多等待 20 个游戏 tick，超时默认拒绝。模组 Game API 发起的 world/setBlock/player/entity 写入事件在 payload 根部提供 `sourceModId`，网络玩家动作触发的事件没有该字段。

`player.chat.before/after` 是 server-only 的认证聊天 hook。Payload 只含服务端认证的 `worldId`、`playerId`、`playerName` 和有效 `message`，不提供网络包中的不可信 source 字段。空消息、无效 UTF-8 或超出协议上限的消息直接拒绝，不派发 before，但仍恰好派发一次 `player.chat.after`，其 `accepted` 为 false，`reason` 分别为 `CHAT_EMPTY`、`CHAT_INVALID_UTF8`、`CHAT_TOO_LARGE`；无效 UTF-8 时 `message` 省略。有效聊天在服务端广播前进入 before gate，监听器可通过 `cancel()` 阻止广播。Gate 聚合已加载模组，最多等待 20 个游戏 tick，超时默认拒绝并在唯一的 after 事件以 `EVENT_GATE_TIMEOUT` 报告。客户端预测和原始未认证包字段不进入脚本事件。

Game.player.getEnchantments 和 Game.player.setEnchantments 使用槽位 0..44 读写物品附魔。每项的 `id` 是 namespaced string，例如 `minecraft:sharpness` 或 `example:momentum`，并返回 `level` 与 `activation`（`equipped`、`held` 或 `self`）。接口读取原版与已注册动态附魔；自定义定义需先注册。旧存档中内置附魔使用的 ShortTag 数值 ID 保持兼容，写入内置附魔仍保留该原版格式；动态附魔以资源 ID StringTag 写入。`setEnchantments` 要求数组中的每项严格为 `{ id, level }`，先完整校验再一次性写入物品 NBT，空数组清除全部附魔。未知 ID 返回 `ENCHANT_NOT_FOUND`，物品不存在、附魔不适用、等级越界、重复 ID 或冲突会拒绝整个写入。读写分别需要 `world.read` 与 `world.write`，写入在 `player.item.enchantments.set.before/after` 事件中经过可取消门禁。异步门禁重放前会复核物品快照，槽位内容变化返回 `EVENT_GATE_STATE_CHANGED`。

```js
events.before("player.chat.before", event => {
  if (event.data.message.startsWith("!blocked")) {
    event.cancel("chat blocked");
  }
});

events.after("player.chat.after", event => {
  if (event.data.accepted) {
    console.log(event.data.playerName, event.data.message);
  } else {
    console.log(event.data.playerName, event.data.reason);
  }
});
```

`block.break.before/after` 已接入权威服务端的 远程 `RemoveBlockPacket` 和托管本地 `GameMode::destroyBlock` 路径，覆盖有效非空气方块。客户端预测不会派发这两个事件。Before 和 after 会向所有已加载 JavaScript 模组广播，任一 before 监听器取消或 20 个游戏 tick 内没有完成时默认拒绝。Before payload 包含 `worldId`、`dimensionId`、`playerId`、`position`、本地真实 `face` 或远程 `face: -1`、`source`、被破坏的 `block` 和选中的 `tool` 快照。远程协议未携带破坏面，`face` 为 -1，本地保留 0..5。After 追加 `accepted`、`executedOn: "server"`、`authoritative: true` 以及可选 `reason`。宿主会在重放前复核世界代际、原玩家实例、维度、距离、编辑权限、方块状态、热栏及物理链接槽、完整工具 NBT，以及可写且后处理完成的目标区块实例。专用 ServerInstance 已接入 ModHost/Node 启动，有活动模组运行时的权威服务端路径会派发这些事件。普通方块物品的放置订阅见下方独立的 block.place.before/after。 拒绝后的方块修正只发给原玩家实例仍处于原维度且可用的会话。

`block.use.before/after` 已接入权威服务端的远程 `UseItemPacket` 与托管本地 `GameMode::useItemOn` 点击方块路径，处理 face 0..5、玩家有效且原生权限允许的请求，远程距离上界为 12 格，本地保留原生长距离模式。它覆盖 `Block::use` / `GameMode::useItemOn` 及其可能产生的 BlockItem 放置副作用。Before 在所有已加载 JavaScript 模组间聚合，任一监听器取消或 20 个游戏 tick 内未完成时默认拒绝。Payload 包含 `worldId`、`dimensionId`、`playerId`、`operation: "useItemOnBlock"`、`source`、点击坐标 `position`、`face`、点击方块快照 `block`、协议包物品快照 `item`、服务端当前槽位快照 `selectedItem`，以及相邻潜在放置目标 `adjacentBlock`（位置、ID 和 aux）。宿主在重放前复核世界代际、维度、玩家位置、点击和相邻方块状态、距离、编辑权限、选中槽与物品快照。After 的 `accepted` 表示 `Block::use` 或 `GameMode::useItemOn` 返回 true，并附带 `executedOn: "server"`、`authoritative: true` 和可选 `reason`。空中物品使用、`InteractPacket` 实体交互和独立的 `block.place.before/after` 各走其他路径。专用 ServerInstance 启动活动模组运行时后，该权威服务端路径也会派发脚本事件。 本地使用进入普通或门床放置门禁时，外层 use.after 等待子放置实际结算，并在 place.after 后只派发一次，物品只按实际原生提交消耗。

`block.place.before/after` 覆盖托管世界本地玩家通过普通 `BlockItem::useOn` 进行的放置。before 在原版放置校验通过后、实际写入前派发，可取消，20 个游戏 tick 超时拒绝。获准后，宿主复核世界代际、玩家、权限、物品和放置方块状态，再执行一次原版放置。after 报告 `accepted`，成功时附实际落点状态 `currentBlock`，失败时附 `reason`。远程客户端点击、客户端预测、门和床等专用放置路径没有这一对事件。

`entity.dismount.before/after` 只覆盖权威服务端 `InteractPacket` action 3，且目标实体必须是玩家当前座驾、距离不超过 12 格。Before payload 为 `worldId`、`dimensionId`、`playerId`、`targetEntityId`、`operation: "dismount"` 和座驾位置 `targetPosition`。所有已加载 JavaScript 模组共同参与 gate，任一取消或 20 个游戏 tick 超时都会拒绝下车。重放时会复核世界/宿主代际、玩家与目标实体状态、维度、骑乘关系和距离；拒绝且玩家仍骑乘时会向客户端重发实体 link 修复预测。After 提供 `accepted`、`executedOn: "server"`、`authoritative: true` 和可选 `reason`。实体交互 action 1 和攻击 action 2 由下方的 `entity.interact` 与 `entity.attack` 事件覆盖。

`entity.interact.before/after` 和 `entity.attack.before/after` 覆盖权威服务端远程 `InteractPacket` action 1 和 action 2，以及托管本地 GameMode 实体交互和攻击。仅有效玩家、有效目标且触发时距离不超过 12 格的请求进入 gate。Before payload 包含 `worldId`、`dimensionId`、`playerId`、`targetEntityId`、`targetType`、`operation`、`playerPosition`、`targetPosition`、`selectedSlot` 和 `heldItem` 快照。`playerPosition` 与 `targetPosition` 是动作触发时的坐标快照。`targetType` 是 `EntityTypeToString` 生成的类型名，例如 `Zombie`、`Player` 或 `unknown`；`operation` 为 `interact` 或 `attack`。所有已加载 JavaScript 模组共同参与 gate，任一 before 监听器取消或 20 个游戏 tick 超时都会拒绝动作。继续前会复核宿主/世界代际、原玩家和目标实体实例、双方所在区块、同维度、当前原生可达距离、选中及物理链接槽、完整 `heldItem` NBT；异步等待时双方坐标可以改变，只要仍在原有效区块且继续时距离满足要求。After 增加 `accepted`、`executedOn: "server"`、`authoritative: true` 和可选 `reason`。攻击路径的 `accepted: true` 表示请求通过 mod gate 并由服务端处理。原版 PvP/PvM 限制仍会生效，因此 `accepted` 不保证调用 `GameMode::attack`，也不代表造成伤害。交互路径的 `accepted` 使用 `GameMode::interact` 的布尔返回值，未处理时 `reason` 为 `ACTION_NOT_HANDLED`。客户端预测不会触发脚本事件。专用 `ServerInstance` 已接入 ModHost/Node 启动，有活动模组运行时的权威路径会派发这些事件。

```js
events.before("world.setBlock.before", event => {
  if (event.data.previousBlock.id === "minecraft:bedrock" || event.data.blockEntityId !== null) {
    event.cancel("保留受保护方块或已有方块实体");
  }
});

events.after("world.setBlock.after", event => {
  console.log(event.data.block.id, event.data.currentBlock?.id);
  console.log(event.data.accepted, event.data.changed, event.data.writeInvoked, event.data.reason);
});

events.before("player.vitals.set.before", event => {
  if (event.data.vitals.hunger < 4) event.cancel("hunger below allowed threshold");
});
events.after("player.vitals.set.after", event => {
  console.log(event.data.playerId, event.data.accepted, event.data.reason);
});
```

```js
events.before("block.use.before", event => {
  if (event.data.adjacentBlock.id === "example:protected") {
    event.cancel("protected placement target");
  }
});

events.after("block.use.after", event => {
  console.log(event.data.accepted, event.data.reason, event.data.selectedItem);
});

events.before("entity.dismount.before", event => {
  if (event.data.targetEntityId === "example:protected_mount") {
    event.cancel("dismount blocked");
  }
});

events.after("entity.dismount.after", event => {
  console.log(event.data.accepted, event.data.targetEntityId, event.data.reason);
});

events.before("entity.attack.before", event => {
  if (event.data.targetType === "Zombie") event.cancel("禁止攻击僵尸");
});
events.before("entity.interact.before", event => {
  if (event.data.targetType === "Villager") event.cancel("禁止与村民交互");
});
events.after("entity.attack.after", event => {
  console.log(event.data.targetType, event.data.accepted, event.data.reason);
});
events.after("entity.interact.after", event => {
  console.log(event.data.targetEntityId, event.data.accepted, event.data.reason);
});
```

所有跨线程回调都通过宿主队列返回当前 Node isolate。Java、Android、Native 和游戏线程不会直接执行 JS 闭包。监听器订阅返回 `Subscription`，可以显式 `unsubscribe()`，也可以通过 `ListenerOptions.signal` 自动取消。事件订阅、`events.dispatch()` 的 before 阶段和 `Game.system.sleep()` 支持调用方通过 `signal` 取消。`EventListenerOptions.timeoutMs` 限制 before 等待，`Game.system.sleep()` 的等待时长由 `milliseconds` 决定。普通世界、实体、玩家、指令、Storage、Compute、Java、Android 和 Render 请求会保留 `RequestOptions` 形状，但宿主当前不会读取 `signal` 或 `timeoutMs` 中断已提交操作。Native 模组和库调用的所有尾随参数都会作为 JSON 业务参数传给 C ABI。系统工作队列不设置容量上限，仍会依据参数和值大小限制、宿主停止、模组卸载及世界代数校验结束请求。

权限采用清单声明即授予的默认规则。`mod.json` 中未声明的能力在调用入口拒绝。普通 Java/Android bridge 调用要求声明 `java.call`，实际文件读写、网络连接、进程执行和本机库加载继续检查 `fs.read`、`fs.write`、`network.connect`、`process.spawn` 与 `native.call`。检查发生在构造器或成员执行前，包含继承方法及返回的标准 Java 资源对象。`file:` 与 `jar:file:` URL 使用文件能力，Runtime.exec 和 ProcessBuilder.start 使用进程能力，System/Runtime.load/loadLibrary 使用本机调用能力。

`Java.reflect.describe` 需要 `java.reflection`，以非初始化方式解析类并返回公开字段和方法元数据。通过 Class 查找成员、Method.invoke、Constructor.newInstance、Class.newInstance、Field 或 MethodHandles 调用也需要该能力，之后继续按实际目标检查高风险能力。可追溯的 direct lookup/unreflect 与 bindTo/asType/asFixedArity 句柄可调用，无法核验的组合返回 `JAVA_METHOD_HANDLE_TARGET_UNVERIFIED`，参数收集/展开变换返回 `JAVA_METHOD_HANDLE_TRANSFORM_UNSUPPORTED`。桥接层拒绝 ModJavaBridge 及能力检查器的管理成员，动态 defineClass/defineHiddenClass 或 ClassLoader 构造返回 `JAVA_DYNAMIC_DEFINITION_REQUIRES_DECLARED_DEX`。可信 Dex 扩展从清单加载，已安装 Dex/Native 仍在宿主进程执行。Node context 提供模组作用域。

`Runtime.checkCapability()` 与 `Runtime.capabilities()` 按声明、运行端和 trusted loader 状态报告能力。文件、网络和进程能力当前通过 Java 桥使用，缺少 `java.call` 时返回 `denied`，单项 `declared` 与平台 `supported` 仍保留。`java.reflection` 的描述查询及 Native 调用具有独立入口。Node 内置模块白名单包含基础工具模块，声明高风险能力不会增加 fs、net、http 或 child_process 模块入口。Java 对象句柄按创建它的模组隔离，失效时返回 `JAVA_HANDLE_INVALID`，跨模组传回使用返回 `JAVA_HANDLE_NOT_OWNED`。UI Runnable 显式携带本次能力副本，工作线程的后续请求创建独立上下文。

`Java.release(object)` 主动回收当前模组的桥引用并返回 `{ released: boolean }`，重复释放为 `false`。普通对象仍可能被 Java 代码或其他句柄持有，文件和连接先按类型调用 `close()`。传入 `JavaCallbackRef` 或同一回调代理的返回句柄时，会同时关闭 Node 回调和 Java 待完成 Future。仅需要 `java.call`，当前模组不能回收其他模组的活动句柄。

`Java.call/construct` 和 `Android.ui.call` 在提交时复制业务参数。类描述符可作为真实 Class 参数，嵌套类数组仍检查当前消费者选中的 Dex 库绑定。普通 JS 数组按目标 Java 元素类型递归转换，Object 中的数组成为 Object[]，显式 JSONArray 参数保留 JSON 形状。Uint8Array 按视图范围转换为 byte[] 并保留 0..255 位模式，普通 byte[] 数组使用 -128..127。整数目标要求有限整数且在目标范围内，char 接受一个 UTF-16 单元或 0..65535 整数。全部元素转换成功后才执行 Java 方法或构造器。返回数组继续使用 JavaObject 句柄，使用完成后可调用 `Java.release`。

`Game.entity.getAge/setAge` 和 `Entity.getAge/setAge` 面向原生 `AgableMob` 子类，包含猪、牛、羊、鸡和村民等。`ageTicks` 为有符号 32 位年龄，负数为幼年，正数为繁殖冷却。读取需要 `world.read`，写入需要 `world.write` 并经过 `entity.age.set.before/after`。写入保留原生 setter 的成长回调语义，更新幼年同步标志和实际尺寸，Age 与 ForcedAge 沿原生 NBT 保存。门禁允许实际自然倒计时，显式同值改写及原实体、区块或相关旧态变化会拒绝旧批准。客户端没有完整年龄同步，接口限服务端。

`Game.entity.setBaby` 与 `Entity.setBaby` 针对原生 `Zombie` 派生类型，沿原 setter 更新幼年同步标志、日光燃烧策略和尺寸，保存使用原生 `IsBaby`。写入需要 `world.write` 并经过 `entity.baby.set.before/after`。生成阶段的幼年速度 modifier 有独立生命周期，可用属性 API 控制；动物和村民的成长倒计时通过 `setAge` 控制。

`Android.permissions.request()` 检查每项系统权限是否已在 `mod.json` 声明，再在 Android 主线程读取 APK 清单和授权状态。已授权项返回 `granted`，APK 未声明的项返回 `not-declared`。尚未授予的运行时权限交由 Android 系统处理。Activity 销毁、世界上下文变化或引擎关闭会拒绝仍在等待的请求。

## 服务端与客户端

新清单优先使用 `execution.side` 声明 `server`、`client` 或 `both`，旧版 `executionSide` 仅作兼容字段，冲突时拒绝清单。脚本通过异步 `Runtime.side()`、`Runtime.isServer()`、`Runtime.isClient()` 和 `Runtime.connection()` 查询当前实例与世界连接。服务端专属指令和注册 API 在客户端返回 `SERVER_ONLY_API`，Android、UI 和 Render API 在服务端返回 `CLIENT_ONLY_API`。`Runtime.connection().kind` 在本地单人及集成回环服务器中为 `local`，普通远程多人连接为 `remote`。本地集成服共用同一个 Node 与依赖图，`both` 模组默认权威服务端，客户端专属方法自动路由本机前端。客户端读取和本地队列操作只描述客户端可见副本，不能当作远程服务端权威提交。`Runtime.checkCapability()` 会同时报告声明、side、连接和宿主适配器状态。状态按固定优先级计算，未声明能力为 `not-declared`，已声明但当前路由或平台不支持的能力为 `not-supported`，已声明且支持但 side 不匹配或缺少必需世界连接时为 `denied`，只有已声明、受支持、side 允许且连接条件满足时为 `granted`。`Runtime.capabilities()` 只枚举清单中声明的能力，因此不会列出 `not-declared` 项。详细结果保留 `sideAllowed`、`connected` 和 `supported` 字段供定位拒绝原因。

`execution.side` 是模组允许的运行范围，不是启动阶段的代码隔离开关。当前 `startScripts()` 会先按依赖顺序加载脚本、Dex 和 Native 模块，等活动世界建立后再由 bridge 按 manifest side 和方法 side 检查调用。顶层脚本在世界建立前应只执行初始化和声明逻辑，不能把清单 side 当作已经完成的服务端/客户端进程分离。

方法 side 由各函数条目标注。世界读取、实体和玩家 API，以及当前接入的世界写请求允许 `both`，客户端写入只修改当前连接 Level 的本地副本。指令执行、内容注册和世界广播属于 `server`。Android Activity/UI、游戏 toast 和 Render 属于 `client`。Storage、计算、事件与 Runtime 查询属于 `both`。Native 调用受调用方模组清单的 `execution.side` 限制，当前 ABI 没有逐导出函数或目标 Native 模组的 side 标记。Java 类解析可在清单允许的端执行，Activity/View 目标还受 client 限制。

`events.dispatch()` 用于派发模组自定义事件。游戏事件名称可以由宿主逐步扩展，声明文件中的 `GameEventMap` 提供已经确定的数据结构和常用事件名称。

## 系统 API 分组

### 自定义方块形状

`BlockRegistryDefinition.shape` 用多个方块局部轴对齐盒的并集描述几何。每个 `BlockBox` 的 `min` 和 `max` 是三维坐标，坐标须是有限数值并位于 `0..1`，每个轴上 `min` 必须小于 `max`。例如可把多个盒子组合成桌椅、栏杆、柱体或台阶形状。

`shape.boxes` 是基础盒子列表。整个 `shape` 或 `boxes` 省略时使用完整方块。`collisionBoxes`、`selectionBoxes`、`visualBoxes` 和 `occlusionBoxes` 分别控制碰撞、选取、绘制和邻接面遮挡。某用途未指定列表时继承 `boxes`，显式传入 `[]` 则表示该用途不使用任何盒子。

视觉几何中的 `BlockBox` 可以用自己的 `textures` 对象为六个面分别指定 atlas 纹理。每个面的解析优先级是单盒 `textures`、方块级 `BlockRegistryDefinition.textures`、方块级 `texture`。单盒纹理只影响最终 `visualBoxes` 中的盒子。省略 `visualBoxes` 时它默认沿用 `shape.boxes`，因此基础盒上的贴图生效；显式提供 `visualBoxes` 时它替换基础视觉盒集合，贴图也随新集合各盒配置。碰撞、选取和遮挡列表的 `textures` 不参与绘制。

Box 的 `textures` 同样只允许六个方向名，且每个值必须是非空的 atlas 纹理名。最终视觉 Box 的无效面映射返回 `BLOCK_TEXTURES_INVALID`，Box 坐标、边界或外层字段结构无效返回 `BLOCK_SHAPE_INVALID`。碰撞、选取和遮挡列表中名为 `textures` 的字段会被忽略。

碰撞和遮挡的实体标记分别由对应盒子并集计算。碰撞盒覆盖完整方块时派生 `SolidBlocking`，碰撞盒并集完整覆盖顶面或底面时派生相应支撑标记。遮挡盒覆盖完整方块时派生 `isSolid`、光照遮挡和完整不透明/AO 判定。碰撞和视觉遮挡因此可以独立配置，包括完整碰撞但无完整遮挡，以及完整遮挡但无碰撞的方块。

`texture` 是必填的非空兜底纹理名。可用 `textures` 中的 `up`、`down`、`north`、`south`、`west`、`east` 指定各方向纹理，未配置方向继承兜底值。`textures` 只允许这六个方向键，每个值必须是非空纹理名。宿主会在调用注册接口时校验纹理对象；无效输入返回 `BLOCK_TEXTURES_INVALID`。运行时按对应方块面从 terrain atlas 解析纹理，世界网格和背包 GUI 方块图标都使用同一套逐面配置。

方块还可以声明原版内容属性。`material` 仅接受 MCPE 0.15.10 已注册的材质名，不接受 `any`。选择材质会改变材质自带的可燃、可替换、液体、移动阻挡、透明度、可破坏和工具判断等行为，但不会自动选择渲染层、碰撞盒或遮挡盒。`lightEmission` 是 0 到 1 的有限数值，会按原版规则换算为 0 到 15 发光级别；`lightBlock` 是 0 到 15 的整数，省略时按遮挡盒派生，显式值覆盖派生值。`friction` 必须是大于 0 的有限数值。`brightnessGamma` 是可选的有限非负指数，省略时为基础 Block 默认值 1.0，应用于世界平面着色和 AO 的 `pow(shade, gamma)`；0 会令这些 shade 项全亮。`gravity` 是可选的有限非负系数，省略时为 1，且转成 float 后仍须有限。它只改变方块破坏时 `TerrainParticle` 每 tick 的竖直速度 `vy -= gravity * 0.04`，不影响掉落方块或实体物理。`thickness` 是可选的有限非负值，省略为 0，且转为 float 后仍须有限。它用于实体 `collisionThickness` 与阴影高度，不改变 shape box；厚度大于 0 时原版 water-blocking 判断为 false。`renderLayer` 是引擎 0 到 8 的原始渲染槽位编号。`seasonTinted` 默认 false；设为 true 必须显式配合 `renderLayer: 6` 或 `7`，使用现有季节材质/tint 路径，不提供叶片专用的生物群系色。`textureIsotropic` 省略或设为 false 时不旋转 UV，设为 true 时启用全部六面，也可传只含六个方向布尔值的对象，未给出的面按 false 处理。它只按方块位置和面旋转世界表面 UV，不影响 GUI 图标。`canBuildOver` 默认为 false，设为 true 会改变原版方块放置和替换判断。`redstoneAttachable` 默认为 true；设为 false 会影响按钮侧面支撑和红石火把侧面放置，顶部支撑使用独立判断。`obstructsChests` 省略时沿用 `isSolid()`；显式值只控制上方材质通过 `isSolidBlocking()` 预检查后的箱子开箱阻挡，不改变一般 solidity、碰撞或渲染。`waterBlocking` 省略时保留原版规则，先处理 thickness，再按 material 的 blocksMotion/solid 判定。显式布尔值覆盖最终结果，只影响 LiquidBlockDynamic 水/熔岩流动，不改变形状或渲染。`pathable` 省略时使用 `!material.blocksMotion`，显式值只覆盖寻路判定，不改变碰撞；true 可能令路径规划穿过仍有碰撞的方块。`waterSpreadDropsResources` 默认为 true，设为 false 时水流/水桶覆盖此方块前不调用 `spawnResources`；熔岩流动特殊分支保持原行为。`flammability` 可设置 `spreadOdds`/`burnOdds` 两个 0..2147483647 整数，仅配置 FireBlock 的蔓延/燃烧概率表，不改材质 `isFlammable`。`comparatorSignal` 可设置 0..15 整数模拟输入，显式 0 也会成为比较器信号源；省略时不提供信号源。它只被原版比较器读取，不直接输出红石电源或创建方块实体/容器。`experienceDrop` 可设置 0..2147483647 整数，省略为 0；仅方块 `spawnResources` 路径会产生经验球，丝绸之触直接掉落路径不产生经验。原版会拆分经验球，单球最多 2477。`silkTouchable` 默认为 true；设为 false 时丝绸之触不直接掉落方块物品，改用普通 `spawnResources`/fortune 流程。`supportsEternalFire` 默认为 false，设为 true 时上方 FireBlock 不因雨、火焰年龄增长或无燃料自灭而熄灭，但仍会燃烧相邻方块并蔓延。它只设置 BurnsForever 属性，不改变材质可燃性和 FireBlock 概率表。`pistonMovable` 省略或为 true 时保持原版行为；false 只设置 Immovable 属性，让活塞推进和粘性回缩遇到方块时受阻，不设置 BREAK_ON_PUSH、不改方块实体和多部件规则。`canSlide` 默认为 false，设为 true 后 HeavyBlock 列扫描/下落逻辑可将此方块视为可滑动目标，但普通自定义 Block 不会因此自行掉落。上述方块属性无效时返回 `BLOCK_PROPERTIES_INVALID`。`soundProfile` 可使用 `normal`、`wood`、`gravel`、`grass`、`stone`、`metal`、`glass`、`cloth`、`sand`、`snow`、`ladder`、`anvil`、`slime` 或 `silent` 预设。自定义 `sound` 需提供四个完整声音事件 ID，不自动补 `step.`/`dig.` 前缀，也不自动打包声音资源，且不能同时声明 `soundProfile`。`volume` 是底层原版音量基值，各播放路径还会原版缩放；想静音请使用 `soundProfile: "silent"`。`pitch` 必须大于 0。`creativeCategory` 仅接受 `all`、`buildingBlocks`、`decorations`、`tools`、`miscellaneous`。

`mapColor` 用 `{ r, g, b, a? }` 声明地图颜色，各通道都必须为 0 到 1 的有限数值，省略 `a` 时取 1。整个 `mapColor` 省略时沿用所选材质的默认颜色，显式颜色覆盖该默认值。`a` 只参与颜色身份比较和 `Color::NIL` 空颜色哨兵判断，不控制世界地图像素透明度；地图像素使用 RGB 并固定为不透明。`tintColor` 用 `{ r, g, b, a? }` 声明方块表面固定颜色乘数，通道须是 0..1 有限数，`a` 省略时为 1，整个字段省略时为白色。颜色经 `Color::toARGB()` 量化为 8 位乘数，应用于世界方块面和三角顶点颜色、GUI 方块图标、手持方块及掉落物。它不运行 JS 回调，不改变 `mapColor`。结构或通道错误在注册校验阶段返回 `BLOCK_PROPERTIES_INVALID`。

碰撞盒和遮挡盒也会各自产生引擎属性。碰撞盒并集完整覆盖方块时会设置 `SolidBlocking`，完整覆盖方块顶面或底面时会设置对应支撑标记。遮挡盒完整覆盖方块时会设置 `isSolid` 和光照遮挡，并参与完整不透明度及 AO 判断。两组盒可以独立表达透明实心方块或有遮挡但无碰撞的方块。

### 自定义三角面

`shape.triangles` 会在 `visualBoxes` 绘制结果上附加三角面。每个三角形必须提供按顺序排列的三个顶点。每个顶点由局部位置 `position: { x, y, z }` 与纹理坐标 `uv: { x, y }` 构成，各分量都必须是 0..1 的有限数值。三个位置经引擎浮点转换后不能共线，绕序的叉乘决定平面法线。每个顶点可选 `normal: { x, y, z }`，各分量必须是 -1..1 的有限数值，法线不能是零向量，宿主会将其归一化；省略时使用三角形平面法线。指定顶点法线后，渲染器按顶点插值法线并用于逐点方向光照，可形成自定义或平滑光照。`doubleSided` 默认为 `false`，设为 `true` 时双面绘制并在背面反转显式或默认法线。顶点可指定 `color: { r, g, b, a? }`，通道均为 0..1 有限数，省略整个颜色为白色，省略 alpha 时 alpha 为 1。顶点颜色乘以方块整体颜色和面方向光照，alpha 也参与顶点混合，GPU 在三角面内插值颜色。三角形可用自己的 `texture`，省略时只回退至方块级 `texture`，不查方块级逐面 `textures` 或逐盒 textures。

形状还可以声明 `variants`，按方块 `aux` 使用必填的 `stateMask` 与 `stateValue` 选择几何变换。两者都是 0..255 整数，`stateValue` 不能设置掩码以外的位，且每个掩码/值组合必须唯一。多个变体同时匹配时选择掩码置位数量最多的一项，同等具体度按声明顺序选择首项。变体对基础碰撞、选取、视觉、遮挡盒和三角面依次应用 Y、X、Z 轴 90 度旋转、围绕方块中心缩放、平移。旋转次数为 -3..3 整数，`scale` 每轴在 `(0, 4]` 且缺省为 1，`translation` 每轴在 `-1..1` 且缺省为 0。缩放和平移向量各分量必须为有限数值。变换顺序是先旋转，再围绕 `(0.5, 0.5, 0.5)` 缩放，最后平移；法线按逆缩放变换并归一化。变换后局部坐标可以超出 `0..1`。面级遮挡与完整不透明渲染判定使用当前 aux 变换后的 `occlusionBoxes`。全局静态 `mSolid`/`mLightBlock`、依赖静态 solidity 的 AO 路径，以及 `SolidBlocking`/顶面/底面支撑标记仍由基础 shape 派生。当前 `getBlockGeometry` 按实际 aux 返回旋转、缩放、平移后的四类盒子值快照及三角面数量，不返回变体声明元数据。没有匹配项时使用基础 shape。

跨格变换后的盒子按实际世界坐标参与碰撞、选取和面遮挡。内容物化时汇总全部 aux 可达的正负空间范围，以不可变值发布给游戏和渲染线程，查询按该范围反推可能的原方块所属格，不设额外格数上限。射线即使未经过所属格也可命中伸出部分，按世界距离选择最近面，继续保留既有 stepLimit 和 clipLoaded 缺区块错误。遮挡仅扣除真正到达相同世界平面的盒子重叠区域，远端面不会被不接触的相邻格隐藏。渲染区块包围、worker 读取视图和区块修改通知同步涵盖实际几何依赖，跨区块伸出部分可被重建和剔除。基础盒坐标与已有 scale/translation 范围沿原契约，视觉三角面依旧由独立碰撞/选取盒决定其可交互形状。

下落方块与 EnderMan 手持方块的实体网格也按实际 aux 生成多盒表面和视觉三角面，保留分离盒之间的间隙、每个视觉盒的逐面纹理、三角面 UV/法线及双面设置。网格原点固定在单位方块中心，平移、缩放或半宽形状不会按合并包围盒重新居中。网格构建完成或异常时恢复 tessellator 的坐标偏移、面朝向、色彩/法线和材质覆盖状态，后续其他实体沿原生路径绘制。

自定义视觉盒的平面按世界整数网格分片以取光，分片保留原局部坐标、逐面纹理与盒索引。flat 采样实际面外侧所在的格，AO 在该面的实际世界格采样，并使用格内的双线性坐标，跨格几何不再用超出 0..1 的颜色参数外插。固定 20³ tessellator 缓存之外转交现有 BlockSource 读取，不扩大固定数组或越界索引；worker 视图和方块、区域、光照更新的脏区同步覆盖实际视觉范围及采样邻格。原有已加载视图与缺区块读取规则继续生效。

```js
const orientedSlab = await Game.registry.registerBlock({
  id: "example:oriented_slab",
  name: "可转向半砖",
  texture: "example_slab",
  hardness: 2,
  explosionResistance: 6,
  shape: {
    boxes: [{ min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 0.5, z: 1 } }],
    variants: [{
      stateMask: 1,
      stateValue: 1,
      rotateYQuarterTurns: 1,
      scale: { x: 1, y: 0.8, z: 1 },
      translation: { x: 0, y: 0.1, z: 0 }
    }]
  }
});
console.log(orientedSlab.id);
```

三角面只增加可见网格，不改变碰撞、选取或遮挡；仅三角网格的方块应将这些盒用途设空。下面的例子用一个双面三角形构成网格标记。

```js
const meshMarker = await Game.registry.registerBlock({
  id: "example:mesh_marker",
  name: "三角网格标记",
  texture: "example_marker_base",
  hardness: 0.5,
  explosionResistance: 1,
  shape: {
    collisionBoxes: [],
    selectionBoxes: [],
    visualBoxes: [],
    occlusionBoxes: [],
    triangles: [
      {
        vertices: [
          { position: { x: 0.1, y: 0.1, z: 0.5 }, uv: { x: 0, y: 0 }, normal: { x: 0, y: 0, z: 1 } },
          { position: { x: 0.9, y: 0.1, z: 0.5 }, uv: { x: 1, y: 0 }, normal: { x: 0.2, y: 0, z: 0.98 } },
          { position: { x: 0.5, y: 0.9, z: 0.5 }, uv: { x: 0.5, y: 1 }, color: { r: 1, g: 0.5, b: 0.25 }, normal: { x: 0, y: 0.2, z: 0.98 } }
        ],
        texture: "example_marker_mesh",
        doubleSided: true
      }
    ]
  }
});
```

顶点结构、数量、位置、UV、颜色、法线或退化几何错误返回 `BLOCK_SHAPE_INVALID`。法线必须各分量在 -1..1 且总长度大于 0。三角纹理为空或不是字符串时返回 `BLOCK_TEXTURES_INVALID`。未知的三角形或顶点外层字段也会拒绝为 `BLOCK_SHAPE_INVALID`。

```js
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");

const chair = await Game.registry.registerBlock({
  id: "example:chair",
  name: "木椅",
  texture: "example_chair_side",
  textures: {
    up: "example_chair_seat",
    down: "example_chair_bottom",
    north: "example_chair_back",
    south: "example_chair_front",
    west: "example_chair_side",
    east: "example_chair_side"
  },
  hardness: 1,
  explosionResistance: 3,
  material: "wood",
  lightEmission: 0,
  lightBlock: 3,
  friction: 0.8,
  renderLayer: 6,
  brightnessGamma: 0.8,
  gravity: 1,
  thickness: 0.05,
  canBuildOver: false,
  redstoneAttachable: false,
  obstructsChests: false,
  waterBlocking: true,
  pathable: false,
  waterSpreadDropsResources: true,
  flammability: { spreadOdds: 5, burnOdds: 20 },
  comparatorSignal: 0,
  experienceDrop: 12,
  silkTouchable: true,
  supportsEternalFire: false,
  pistonMovable: true,
  canSlide: false,
  seasonTinted: true,
  textureIsotropic: { up: true, down: true, north: false, south: false, west: true, east: true },
  // 这些完整事件 ID 已在模组声音定义中声明。
  sound: {
    stepSound: "example.chair.step",
    jumpSound: "example.chair.jump",
    breakSound: "example.chair.break",
    placeSound: "example.chair.place",
    volume: 0.8,
    pitch: 1.1
  },
  creativeCategory: "buildingBlocks",
  shape: {
    boxes: [
      // 四条椅腿
      { min: { x: 0.1, y: 0, z: 0.1 }, max: { x: 0.2, y: 0.7, z: 0.2 }, textures: { east: "example_chair_leg" } },
      { min: { x: 0.8, y: 0, z: 0.1 }, max: { x: 0.9, y: 0.7, z: 0.2 } },
      { min: { x: 0.1, y: 0, z: 0.8 }, max: { x: 0.2, y: 0.7, z: 0.9 } },
      { min: { x: 0.8, y: 0, z: 0.8 }, max: { x: 0.9, y: 0.7, z: 0.9 } },
      // 椅面和靠背
      { min: { x: 0.1, y: 0.65, z: 0.1 }, max: { x: 0.9, y: 0.8, z: 0.9 }, textures: { up: "example_chair_seat_top" } },
      { min: { x: 0.1, y: 0.8, z: 0.75 }, max: { x: 0.9, y: 1, z: 0.9 } }
    ],
    // 选取时用一个整体盒子，碰撞和绘制仍继承上面的盒子列表。
    selectionBoxes: [
      { min: { x: 0, y: 0, z: 0 }, max: { x: 1, y: 1, z: 1 } }
    ],
    // 椅子之间及其空隙不遮挡相邻方块面。
    occlusionBoxes: []
  }
});

console.log(chair.id, chair.definition);
```

盒子列表描述的是轴对齐盒并集，适合组合常见方块几何。需要旋转、依赖方块状态的形状或自定义三角网格时，应由后续形状/渲染扩展提供相应定义。

### 类型化 NBT `userData`

物品写入接口的 `userData` 使用可逆的显式标签包络。根值固定为 `compound`，其每个子字段以及 List 元素都必须单独注明 NBT 标签类型。背包和护甲读取条目采用扁平结构，包含 `slot`、命名空间 `id`、`count`、`aux` 和可选 `userData`。物品 ID 使用 `minecraft:apple` 这样的资源标识，不使用有固定上限的数字 ID。

```ts
const userData: ItemUserData = {
  type: "compound",
  value: {
    enabled: { type: "byte", value: 1 },
    wide: { type: "int64", value: "9223372036854775807" },
    items: {
      type: "list",
      elementType: "compound",
      value: [
        { type: "compound", value: { name: { type: "string", value: "Demo" } } }
      ]
    },
    empty: { type: "list", elementType: "int64", value: [] }
  }
};
```

合法标签包括 byte、short、int、int64、float、double、string、byteArray、intArray、list 与 compound，不包括 End。整数必须在对应有符号位宽内且为精确整数。`int64` 使用规范十进制字符串，不能含前导加号、无意义的前导零或 `-0`。浮点数必须是有限值并能落入目标类型，float 按 IEEE-754 binary32 舍入。List 通过 `elementType` 声明唯一元素类型，空 List 也必须声明该类型，不能嵌套 List 标签。解析器拒绝未知标签、额外 envelope 字段和异构列表。

默认边界为序列化前 JSON UTF-8 65,536 字节、最大嵌套深度 16、总节点数 4,096、单个数组或列表 4,096 个元素、字符串或 Compound 键名 32,766 UTF-8 字节、编码后的 NBT 数据 32,767 字节。

物品写入路由在参数或序列化失败时会按错误类别报告，包括 `NBT_TYPED_JSON_TOO_LARGE`、`NBT_MAX_DEPTH_EXCEEDED`、`NBT_MAX_NODES_EXCEEDED`、`NBT_ARRAY_TOO_LARGE`、`NBT_LIST_TOO_LARGE`、`NBT_STRING_TOO_LARGE`、`NBT_INTEGER_REQUIRED`、`NBT_INTEGER_OUT_OF_RANGE`、`NBT_INT64_STRING_REQUIRED`、`NBT_INT64_INVALID`、`NBT_NUMBER_REQUIRED`、`NBT_NONFINITE_NUMBER`、`NBT_FLOAT_OUT_OF_RANGE`、`NBT_LIST_METADATA_REQUIRED`、`NBT_LIST_ELEMENT_TYPE_INVALID`、`NBT_LIST_NOT_HOMOGENEOUS`、`NBT_TYPE_UNSUPPORTED`、`NBT_UNKNOWN_ENVELOPE_FIELD`、`NBT_ROOT_COMPOUND_REQUIRED` 和 `NBT_SERIALIZED_TOO_LARGE`。

`Game.player.setInventorySlot(worldId, slot, item, playerId?)` 写入快捷栏槽位 0–8 或可见背包槽位 9–44，`item: null` 清空槽位。`Game.player.giveItem(worldId, item, playerId?)` 先合并可堆叠物品，再使用可见空槽位，按游戏堆叠规则分堆写入。它返回 `requested`、`accepted` 和 `remainder`，总请求量不设人为数量上限，调用方数量以 JavaScript 安全整数表示。两种写入都在游戏线程执行，使用 `player.inventory.slot.set.before/after` 或 `player.inventory.item.give.before/after` 事件，并按服务端发包路径同步背包。服务端可以指定玩家，客户端仅修改本地玩家。

`Game.player.setGameType(worldId, gameType, playerId?)` 设置游戏模式枚举，0 为 Survival、1 为 Creative、2 为 SurvivalViewer、3 为 CreativeViewer。服务端可指定玩家并通过 `SetPlayerGameTypePacket` 同步；客户端只允许修改本地玩家。trial 模式玩家拒绝修改。写入经过 `player.gameType.set.before/after` gate，所有已加载模组都可观察和拦截，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝；after 的 `current` 返回 `gameType` 与 `isViewer`。

`Game.player.sleepAt(worldId, position, playerId?)` 在服务端让玩家于当前维度的完整双格床睡眠，position 可指定床头或床脚方块。玩家需存活、未骑乘、未睡眠且处于有效区域，试用版玩家、缺床/坏床、占用床、区块未加载和不支持的维度会在原生睡眠调用前安全拒绝。`player.sleep.start.before/after` 会广播给所有已加载模组，任一 before 监听器取消即拒绝，20 个游戏 tick 超时默认拒绝；gate 恢复时会重新检查玩家身份、维度、床头和两格床 aux。After 的 `bedSleepingResult` 仅在实际调用原生 `startSleepInBed` 时包含 0..5 枚举值，前置拒绝和事件取消时为 null。

`Game.player.addNutrition(worldId, nutrition, saturationModifier, playerId?)` 和 `addExhaustion(worldId, amount, playerId?)` 是 server-only 原版属性路径，需要 `world.write`，目标必须存活。addNutrition 以 int32 营养值和有限非负饱和倍率调用 `Player::eat`，不消耗物品；饱和增加量按营养值×倍率×2 计算并受原版饥饿上限影响。addExhaustion 复用 `causeFoodExhaustion`，创造模式按原版规则忽略，阈值结算由游戏 tick 完成。两者都有跨模组可取消 before/after 事件与 20 tick 超时 gate，并在成功结果返回 hunger、saturation、exhaustion 快照。

`Game.player.getOpenContainer(worldId, playerId?)` 返回玩家当前容器模型快照，物品数组按容器原始顺序排列；未打开容器时 `open=false`、两个 ID 为 null 且 `items=[]`。`closeContainer(worldId, playerId?)` 为 server-only，要求 `world.write`，并通过 `player.container.close.before/after` gate。Gate 在所有已加载模组间广播，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝，重放前会核对玩家身份、容器 ID/类型和十进制字符串 `containerGeneration`。成功 `closeRequested=true` 表示已请求原生关闭；本地 UI 可能延后完成，所以回执 `current.open` 暂时仍可为 true，远程 ServerPlayer 模型则立即关闭并发送容器关闭包。单机顶层屏幕不匹配当前容器时返回 `PLAYER_CONTAINER_SCREEN_UNAVAILABLE`。

`Game.player.getPermissions(worldId, playerId?)` 返回原版数值 `userLevel` 和 `globalLevel`。`setPermissions(worldId, userLevel, playerId?)` 只修改可存档的个人等级，取值 0..3，2 是默认等级，3 启用原版 super-user 判定；服务端 `ServerPlayer::setPermissions` 通过 AdventureSettingsPacket 同步等级。写入经 `player.permissions.set.before/after` gate，执行前复核玩家身份与旧等级。`swingArm(worldId, playerId?)` 使用原版挥手路径，受动画冷却影响时成功结果的 `started` 可为 false；服务端向观察者广播，客户端需要通过本地调用触发自身视角动画。

`Game.player.wake(worldId, playerId?)` 是 server-only 的玩家睡眠写接口，需要 `world.write`。它要求玩家正在睡觉且区域有效，调用原版 `stopSleepInBed` 释放床并更新重生点状态，服务端发送 `AnimatePacket`。`player.sleep.wake.before/after` 会广播给所有已加载模组，任一 before 监听器取消即拒绝，最多等待 20 个游戏 tick；恢复执行前会复核玩家身份、维度、床位和睡眠状态。

命名空间解析可创建原版及已物化模组物品的实例，方块注册会同时创建方块物品和动态渲染对象。Item 的运行时索引已从固定 512 数组改为 unordered_map<int, Item*>，mItemId 使用 int，模组物品分配非负运行时句柄，并由 isModItem() 显式区分。API、存档和网络继续使用命名空间资源 ID，不保存或公开运行时句柄。ItemPack 使用 Item 指针与 aux 的独立复合键，熔炉配方使用同样的指针/aux 身份并通过 FurnaceResource 同步，避免旧的位移拼接键；配方界面按实际库存 aux 匹配。物品栈数量、方块 aux 等其他原生存储字段仍遵循各自契约，不由这次运行时索引调整推断为无限范围。区块格式 4 以命名空间调色板保存方块和生物群系，并按每格 8 位保存方块 aux，世界存储版本为 6，网络协议为 87。旧格式拒绝打开，当前无自动迁移。registerCustom(kind, definition) 可登记扩展类型 JSON；流体已接入动态/静态方块 pair 与可选桶，附魔、状态效果和配方已接入对应运行时，实体和其他未适配类型仍只保存定义。

函数表按系统分组维护稳定类型契约。世界读取函数包含 `Game.world.getSeed(worldId)`，返回游戏线程复制的 `Level::getSeed()` 数值。

`Game.registry.registerFluid` 的运行时定义要求 `data.materialProfile` 为 `water` 或 `lava`，`textures` 必须提供 `flowing` 与 `still`，`flow` 可配置 tickDelay、dropOff、infiniteSources 和 solidifiesWater。`solidifiesWater` 仅对 lava profile 生效，控制流动熔岩是否按原版路径固化相邻水或在向下遇水时生成石头；设为 false 时不会覆盖水。资源加载阶段会在 BlockGraphics/Item 初始化前创建 `<id>.flowing` 与 `<id>` 两个 namespaced 方块及对应 BlockItem，并为每个流体保存独立 identity，避免不同自定义流体仅因复用 Water/Lava 材质而互相混合。可选 `data.bucket` 会注册独立 namespaced 桶物品，支持 `id`、`name`、`icon` 三个字段。`id` 省略时默认为 `<fluidId>.bucket`，必须位于当前模组命名空间且不能与其他物品、方块或流体 ID 冲突；`name` 省略时默认为流体名称加 ` Bucket`；`icon` 省略时使用 Water/Lava profile 对应的原版水桶/岩浆桶图标，也可传图集键或活动资源包纹理路径。桶物品堆叠上限为 1，aux 使用 0。玩家与发射器都支持使用自定义桶放置流体，并使用空桶拾取 aux=0 的流体源；未声明 `bucket` 的流体不会被空桶拾取。兼容客户端和服务端必须加载一致的流体与桶定义，当前初始握手不会拒绝缺少流体模组的客户端。`Game.registry.materializeCustom("fluid")` 返回注册定义 JSON 快照；流体方块对和可选桶物品由资源加载流程另行物化。世界中的实际流体可通过 Game.world.getFluid 和 World.getFluid 读取，服务端 setFluid 提供可取消的原生写入。


自定义流体可以按以下最小目录安装到游戏用户数据目录的 `mods`。本例复用内置 terrain atlas 的水纹理。

```text
mods/
  fluid-demo/
    mod.json
    main.js
```

`mod.json` 的必填部分是 schema、id、name、version、engine 和 modules。execution 为可选，默认 both。permissions 按调用声明，流体注册需要 registry.fluid，下面的查询和写入另需 world.read/world.write。

```json
{
  "schema": 1,
  "id": "fluid.demo",
  "name": "清泉流体示例",
  "version": "1.0.0",
  "engine": { "api": "^1.0.0", "game": "0.15.10" },
  "execution": { "side": "both" },
  "permissions": ["registry.fluid", "world.read", "world.write"],
  "modules": [
    { "id": "main", "type": "js", "entry": "main.js" }
  ]
}
```

`main.js` 在初始化事件中完成登记。流体定义必填 id、data.materialProfile 和两项 textures，name、flow 与 bucket 均可省略。flow 内四项分别可选，本例显式写出 water profile 的默认值。bucket 为空对象时使用默认 ID、名称和图标，省略整个 bucket 则不创建桶。

```js
const { Game, Runtime, mcpe, events } = require("@mcpe/api");
const fluidId = "fluid.demo:clear_water";

events.on("engine.init", async () => {
  await Game.registry.registerFluid({
    id: fluidId,
    name: "清泉",
    data: {
      materialProfile: "water",
      textures: { flowing: "flowing_water", still: "still_water" },
      flow: {
        tickDelay: 5,
        dropOff: 1,
        infiniteSources: true,
        solidifiesWater: false
      },
      bucket: {}
    }
  });
});

events.before("world.fluid.set.before", event => {
  if (event.data.fluid?.id === fluidId && event.data.previousBlock.id !== "minecraft:air") {
    event.cancel("示例只在空气格放置");
  }
  if (event.data.blockEntityId !== null) event.cancel("保留已有方块实体");
});

const demonstratedWorlds = new Set();
events.on("world.stopping", event => { demonstratedWorlds.delete(event.worldId); });
events.on("player.join", async event => {
  if (await Runtime.side() !== "server" || demonstratedWorlds.has(event.worldId)) return;
  demonstratedWorlds.add(event.worldId);
  try {
    const player = await Game.player.get(event.worldId, event.playerId);
    if (!player) return;
    const dimensionId = player.dimensionId;
    const position = {
      x: Math.floor(player.position.x) + 2,
      y: Math.max(1, Math.min(126, Math.floor(player.position.y))),
      z: Math.floor(player.position.z)
    };
    const world = mcpe.world(event.worldId);
    const block = await world.getBlock(dimensionId, position);
    if (!block || block.id !== "minecraft:air") {
      console.log("玩家旁的示例位置已有方块，本世界跳过放置。");
      return;
    }
    const previous = await Game.world.getFluid(event.worldId, dimensionId, position);
    const result = await world.setFluid(dimensionId, position, {
      id: fluidId, data: 0, phase: "flowing"
    });
    console.log(previous, result.currentBlock.id, result.current?.id, result.changed);
  } catch (error) {
    console.error("本世界流体示例未完成，区块或目标可能暂不可用。", error);
  }
});
```

示例每个世界只在首个玩家加入时尝试一次，放置发生在玩家旁的空气格，之后由原生物理继续传播。清除时可调用 `world.setFluid(dimensionId, position, null)`。多人连接的客户端与服务端须安装相同流体定义。

方块和方块实体坐标必须同时携带显式 `dimensionId`。`Game.world.getBlock(worldId, dimensionId, position)`、`Game.blockEntity.get(worldId, dimensionId, position)`、`Game.blockEntity.set(worldId, dimensionId, position, data)` 与每条 `setBlock` 命令都要求这一参数。当前支持 `overworld` 和 `nether`，宿主会在游戏线程确认维度已经创建、目标区块已经加载，再访问方块或方块实体。维度不可用返回 `DIMENSION_NOT_FOUND`，区块未加载返回 `CHUNK_NOT_LOADED`，坐标越界返回 `BLOCK_POSITION_OUT_OF_RANGE`。这些方块接口的坐标范围为 x/z -30000000 到 30000000、y 0 到 127。方块实体快照包含 `worldId`、`dimensionId` 和整数坐标，写入目前仅支持 `isMovable` 布尔值及 `data` 有符号 32 位整数，读取快照中的 `data` 为 NBT JSON 值副本。

`Game.blockEntity.getModData(worldId, dimensionId, position)` 与 `setModData(..., data)` 按当前 `mod.json` 的 `id` 隔离数据，读取或替换方块实体 NBT 的 `ModData` 子 compound。数据使用 `{ type: "compound", value: ... }` typed NBT envelope，与其他模组和方块实体原版字段分别保存；传空 compound 可清除此模组的数据。读写都在游戏线程执行，需要 `world.read` 或 `world.write`。写入通过 `blockEntity.modData.set.before/after` gate，所有已加载模组均可观察和拦截，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝；执行前会复核方块实体身份、类型和旧数据。服务端写入成功后广播完整 `BlockEntityDataPacket`，客户端只更新本地副本。

自定义方块实体使用 `Game.registry.registerCustom("block_entity", { id, data: { defaultState } })` 登记，需要 `registry.custom`。以 `Game.registry.registerBlock({ ..., blockEntity: id })` 关联方块，需要 `registry.block`。两者可在启动时并行提交，宿主先物化类型，再关联方块。默认状态是 typed NBT compound，方块放置和区块读入时创建实体。`Game.blockEntity.get()` 返回命名空间 `type` 和 `data.customState`，服务端 `Game.blockEntity.set()` 通过 `customState` 完整替换已登记字段，要求字段名、NBT 类型和 list 元素类型一致。状态按命名空间 ID 保存并同步到加载相容定义的客户端。

同一个定义可在 `data` 中加入 `container: { size: 9 }` 创建原生容器，容量为 1 到 54 个槽。通过 `data.container.slots` 读取槽位副本，服务端用 `set({ containerSlots: [{ slot: 0, item: { id: "minecraft:apple", count: 4 } }] })` 更新。`item: null` 清空槽位，其他槽位保持原值。整批先校验槽位、物品类型和堆叠上限，写入后保留物品 typed NBT 并随区块保存与同步。托管世界本地玩家与已协商自定义容器能力的远程玩家都可交互打开双栏界面，也可通过 `Game.player.openContainerAt()` 打开、`getOpenContainer()` 查询和 `closeContainer()` 关闭。远程连接未支持该能力时，脚本打开返回 `PLAYER_CONTAINER_PROTOCOL_UNSUPPORTED`。远程界面读取服务端确认的槽位，每次转移只提交来源侧、槽位和数量。服务端复核玩家实例、容器会话、库存修订、区块实例、方块实体和原始槽值后提交物理槽事务，再同步背包与容器。过期请求返回当前状态，旧会话请求会被丢弃。玩家离开 8 格范围、切换维度、死亡、关闭界面或绑定实例失效时结束会话。

```js
const { mcpe, Runtime } = require("@mcpe/api");
if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");
const world = await mcpe.runtime.currentWorld();
if (!world) throw new Error("WORLD_NOT_CONNECTED");
const snapshot = await world.snapshot();
const playerId = snapshot.playerIds[0];
if (playerId) {
  const player = world.player(playerId);
  // 此坐标需已有带原生容器的自定义方块，且距离玩家不超过 8 格。
  await player.openContainerAt({ x: 8, y: 64, z: 8 });
  console.log((await player.getOpenContainer()).items);
  // 需要关闭时调用 await player.closeContainer()。
}
```

`set()` 携带 `customState` 或 `containerSlots` 时，所有已加载模组可通过 `blockEntity.set.before` 取消。事件中的 `previous` 和 `requested` 只含本次涉及的字段和槽位。门禁最多等待 20 个游戏 tick，宿主在成功后复核运行代数、区块和方块实体实例以及原始旧值，目标或旧值变化时返回 `EVENT_GATE_STATE_CHANGED`。`blockEntity.set.after` 报告接受结果，成功时返回实际写入字段。`blockEntity.place` 和 `blockEntity.remove` 可观察服务端已加载区块的实体创建与移除。

方块实体 `ModData` 保存在 base NBT 的模组命名空间子树中。ServerNetworkHandler 接收客户端方块实体数据包时会保留服务端已有 `ModData` 并覆盖客户端包中的同名字段，然后再执行告示牌文本更新和广播，因此客户端 Sign 编辑不能伪造服务端写入的模组私有数据。

`Game.world.getLighting`、`getClimate`、`getBiome`、`getBlockGeometry` 和 `getBlockProperties` 都是 `world.read` 游戏线程读取。光照快照包含 sky、block、raw、brightness、canSeeSky 和 skyDarken，气候快照包含 snowTemperature、humid、grassColor、water、ice 和 fire，几何快照包含当前 aux 选中的 `custom` 标记、四种盒列表和 `triangleCount`。方块属性快照包含原始材质类型与行为、破坏硬度、爆炸抗性、摩擦、光照值、渲染层、方块属性位掩码、方块实体类型和可用行为 flags，包括当前方块实际 `obstructsChests` 与 `waterBlocking` 值。`hasComparatorSignal` 表示当前 aux 是否提供比较器输入，`comparatorSignal` 是以 face=0 采样的 0..15 模拟强度，无信号源时为 null。客户端结果标记 `authoritative: false`，服务端结果标记 `authoritative: true`。这些读取都要求已创建维度和已加载区块。`getBiome` 还返回 biomeId/name、原始 BiomeType 整数、temperature/downfall、位置采样的 grassColor、源 Biome 的 ARGB waterColor、由 underwaterColor.toARGB() 得到的颜色、未作 ARGB 转换的 foliageColor、rainEnabled/isHumid/snowCovered、雪累积值及原始 depth/scale。waterColor 与 underwaterColor 是 ARGB 整数，foliageColor 保留原生 getter 整数，grassColor 在请求位置采样；不为其他数值推断单位。材质枚举、渲染层、属性位掩码和方块实体类型保留引擎原始数值。`mcpe.world(worldId).blockProperties(dimensionId, position)` 绑定世界 ID 并返回同一快照。

### 方块附加数据与环境查询

下表方法在 raw 的首个参数接收 worldId，OOP 在 mcpe.world(worldId) 上调用同名方法并省去 worldId。除 setBlockExtraData 和 setGrassColor 外均为 both 端的 world.read，只在游戏线程返回原生值副本，不触发写入 gate，也不主动加载区块。维度必须为 overworld 或 nether，区块未加载返回 CHUNK_NOT_LOADED。Vec3i 位置要求整数 x/z ±30000000、y 0..127；checkIsTopRainBlockPos 允许 y=-1，isInWall 使用有限 Vec3 并按 floor 后的方块坐标验证边界。

| 方法与维度后的参数 | 原生结果与边界 |
| --- | --- |
| getBlockExtraData(position) | BlockSource::getExtraData 的 unsigned short，0..65535 |
| getHeightmap(x, z) | 指定整数柱坐标的原生 heightmap short，当前范围 0..127 |
| getTopSolidBlock(x, z, includeWater, includeLeaves) | 从世界 y=127 向下查找，返回 0..128；0 表示没有符合条件的顶部方块。raw 两个布尔参数必须显式传入，OOP 各自默认 false |
| getTopRainBlockPos(x, z) | 原生最高挡雨世界坐标，空列 y=-1，正常 y 最高 127 |
| checkIsTopRainBlockPos(position) | 比较完整位置是否等于该列的原生挡雨顶部点，可直接传入 getTopRainBlockPos 的 y=-1 结果 |
| canSeeSky(position) | 原生天空可见性布尔值 |
| isSnowTemperature(position) / isHumidAt(position) | 按 x/z 所属 biome 列读取雪温或湿润度，y 仅作 API 边界检查；要求区块加载以避免原生未加载时的 ocean biome 回退 |
| isSolidBlockingBlock(position) | 具体位置上的阻挡语义，包含自定义 geometry 的完整碰撞或底面支撑标记，与 BlockPropertiesSnapshot.solidBlocking 静态类型 flag 不同 |
| isTopSolidBlocking(position) | 使用当前 aux 检查 stairs、slab、fence、满高 snow 及自定义 geometry 的顶面支撑 |
| isPositionUnderLiquid(position, liquidType) | liquidType 只允许 water 或 lava，调用原生液面高度判断 |
| isInWall(position) | 查询点按 floor 落入的方块是否构成墙体；与 EntitySnapshot.isInWall 在实体头部固定点采样的语义分开 |
| shouldFreeze(position, checkNeighbors) | 原生温度、方块光与源水条件；raw 必须传布尔值，OOP 默认 false |
| shouldThaw(position, checkNeighbors) | 原生暖温度与冰块条件，没有方块光条件；检查邻居时，Ice 或 Dirt 材质视为包围，未完全包围才允许融化 |

柱查询的 x/z 是世界整数坐标而非区块坐标。shouldFreeze 与 shouldThaw 的 checkNeighbors=true 时，中心与四个水平邻格所在区块都必须已加载，防止把缺失邻区块当作空气。

```js
const world = mcpe.world(connection.worldId);
const dimensionId = "overworld";
const position = { x: 12, y: 64, z: -8 };
const extra = await Game.world.getBlockExtraData(connection.worldId, dimensionId, position);
const height = await world.getHeightmap(dimensionId, position.x, position.z);
const top = await Game.world.getTopSolidBlock(
  connection.worldId, dimensionId, position.x, position.z, false, false
);
const rain = await world.getTopRainBlockPos(dimensionId, position.x, position.z);
const isRainTop = await world.checkIsTopRainBlockPos(dimensionId, rain);
const sky = await world.canSeeSky(dimensionId, position);
const snow = await world.isSnowTemperature(dimensionId, position);
const humid = await world.isHumidAt(dimensionId, position);
const blocking = await world.isSolidBlockingBlock(dimensionId, position);
const topSupport = await world.isTopSolidBlocking(dimensionId, position);
const underWater = await world.isPositionUnderLiquid(dimensionId, position, "water");
const inWall = await world.isInWall(dimensionId, { x: 12.5, y: 64.5, z: -7.5 });
const freeze = await world.shouldFreeze(dimensionId, position, false);
const thaw = await world.shouldThaw(dimensionId, position, false);
console.log({ extra, height, top, rain, isRainTop, sky, snow, humid });
console.log({ blocking, topSupport, underWater, inWall, freeze, thaw });
```

Game.world.setBlockExtraData(worldId, dimensionId, position, value, options?) 与 World.setBlockExtraData(dimensionId, position, value, options?) 需要 world.write，value 为 0..65535 的整数，双端均在本地游戏线程执行。目标区块必须已加载且可写。world.blockExtraData.set.before/after 向所有模组派发，before 可以取消且最多等待 20 个游戏 tick，超时拒绝。恢复时复核世界代数、区块实例身份和旧附加值，分别用 CHUNK_IDENTITY_CHANGED 或 EVENT_GATE_STATE_CHANGED 拒绝变化后的状态。成功回执包含 accepted:1、gated:true、tick、revision、executedOn 与 authoritative；客户端本地回执不表示远程服务端已接受。

Game.world.setGrassColor(worldId, dimensionId, position, color, options?) 与 World.setGrassColor(dimensionId, position, color, options?) 同样需要 both 端的 world.write。color 是 0..0xffffff 的 24 位 RGB 整数，写入 x/z 整列的草色，y 仅作为原生方块通知锚点。world.grassColor.set.before/after 复核旧 RGB 与区块身份，原生写入后标记区块待保存并读回确认。回执固定 colorBroadcast:false，因为 UpdateBlockPacket 不携带列 RGB，不能据此保证整列颜色即时跨端广播。getBiome/getClimate.grassColor 仍是 alpha 固定 0xff 的原生有符号 ARGB 整数，可用 grassColor & 0xffffff 与写入颜色比较。

```js
const world = mcpe.world(connection.worldId);
const position = { x: 12, y: 64, z: -8 };
const extraResult = await world.setBlockExtraData("overworld", position, 7);
const colorResult = await Game.world.setGrassColor(
  connection.worldId, "overworld", position, 0x78a45b
);
console.log(extraResult.gated, extraResult.executedOn, extraResult.authoritative);
console.log(colorResult.color, colorResult.colorBroadcast);
```

getBrightness(worldId, dimensionId, position, layer, options?) 与 World.getBrightness(dimensionId, position, layer, options?) 直接读取 sky 或 block 层的原生 0..15 存储 nibble，world.read、both 端，只要求中心区块已加载。getLighting 保留组合光照语义，不用它保证缺相邻区块时的精确读回。setBrightness 在同样的位置和显式 layer 后接受 0..15 整数 value，需 world.write、已加载可写区块，并经过 world.brightness.set.before/after gate 复核区块 identity 和该层旧值。它只写一格存储并标记待保存，不传播光照、不发亮度跨端包，后续原生重算可能覆盖。结果明确 propagated:false、lightBroadcast:false、mayBeRecalculated:true，Nether 的原始 sky 层也沿原生存储读写。

```js
const world = mcpe.world(connection.worldId);
const position = { x: 12, y: 64, z: -8 };
const before = await Game.world.getBrightness(connection.worldId, "overworld", position, "block");
const result = await world.setBrightness("overworld", position, "block", 9);
const after = await world.getBrightness("overworld", position, "block");
console.log(before, after, result.propagated, result.lightBroadcast, result.mayBeRecalculated);
```

Game.world.updateNeighborsAt(worldId, dimensionId, position, options?) 与 World.updateNeighborsAt(dimensionId, position, options?) 是 server-only 的 world.write。中心和 y 0..127 内有效六邻格的区块均须已加载且可写。world.neighbors.update.before/after 快照含中心 oldBlock 及有效 neighbors，每格保留资源描述 ID、完整 uint32 runtimeId 和 aux；恢复时复核所有相关区块实例、FullBlock 与 BlockType 注册身份。成功表示调用了原生通知，不报告实际回调次数，空气、缺少 tick queue 或 instatick 规则仍可能跳过具体回调。

`Game.registry.registerBiome(definition)` 接受当前模组命名空间中的 ID，并把气候、颜色、积雪和地形字段物化为原生生物群系。`Game.world.getBiome` 返回 `biomeId` 命名空间字符串，`runtimeId` 是当前进程的诊断句柄。`World.setBiome(dimensionId, position, biomeId, options?)` 在服务端通过可取消事件修改已加载区块的 x/z 列，保存并同步生物群系与草色。普通地形生成继续使用原版分布。两端需要加载匹配的模组定义，独立专用服务端的模组启动入口尚待接入。

`World.markChunkUnsaved(dimensionId, x, z, options?)` 在服务端按方块列定位区块。成功回执给出 `chunkPosition`，原生保存队列随后写盘。`Player.swapInventorySlots` 可在一次回调与复核后交换两个库存栈，保留原生物品对象和 NBT。`Player.setGlobalPermissions` 更改会话全局权限，远端玩家实际变化时由原生权限包同步。

`Game.world.getFluid(worldId, dimensionId, position, options?)` 与 `World.getFluid(dimensionId, position, options?)` 需要 `world.read`，可在两侧读取当前格的实际流体，普通方块或空气返回 null。目标维度必须已创建，区块须已完成加载，读取允许只读区块。`FluidState.id` 是动态与静态方块共享的规范流体 ID，`blockId` 是当前实际方块 ID。`phase`、`data`、`depth`、`renderedDepth`、`source`、`falling`、`materialProfile` 与 `tickDelay` 均为原生值的副本。读接口保留已有方块的完整 0..255 aux，未知方块定义返回 `BLOCK_NOT_FOUND`。

`Game.world.setFluid(worldId, dimensionId, position, fluid, options?)` 与 `World.setFluid(dimensionId, position, fluid, options?)` 是服务端 `world.write`。`fluid` 为 `{ id, data?, phase? }`，ID 接受 `minecraft:water`、`minecraft:lava` 或已登记并物化的自定义流体规范 ID。`data` 是 0..15 的整数，默认 0，`phase` 默认 `flowing`，也可选择 `still`。静态流体仍响应原生邻居更新并可能转为流动。传入 null 只清除当前流体，对普通方块为空操作。

写入可以覆盖普通方块和资料已解析的方块实体，移除和掉落沿对应方块原生规则处理。未知库存、未知物品或尚未解析的自定义方块实体资料会拒绝覆盖。实际替换时，宿主在 `world.fluid.set.before` 前保存完整目标资料，最多等待 20 游戏 tick 后重新核对世界代数、目标方块与定义、区块、方块实体身份及其完整 NBT，以及直接凝固和六邻通知所依赖的格子。完整 NBT 留在宿主，事件只提供目标 BE 的 ID 与类型摘要。等待期间库存、状态或直接依赖自然变化也可能导致 `FLUID_STATE_CHANGED`。相同状态赋值或 null 清非流体格不替换原格，只复核目标身份、方块与定义，因此不会读取或覆盖该 BE 的未知内容。

原生凝固与邻居回调可能在本次 setter 中继续修改世界，之后的传播按提交时的原生世界继续运行。`previousBlock/currentBlock` 和 `previous/current` 分别报告目标方块与流体，`changed` 表示目标格及 BE 资料是否留下变化，`writeInvoked` 表示是否进入原生 setter。水与熔岩接触后，成功结果的 `current` 可能为 null，`currentBlock` 给出实际固化方块。原方块经放置与即时凝固恢复到同值时，可以成功返回 `changed=false`、`writeInvoked=true`。异常后的 after 同样报告可观察结果，流体定义无法解释时保留可读 currentBlock，current/changed 为 null；完整状态捕获抛错时三者均为 null。不承诺回滚邻居、掉落或其他原生副作用。

```ts
events.before("world.fluid.set.before", event => {
  if (event.data.blockEntityId !== null) event.cancel("保留目标方块实体");
});
events.after("world.fluid.set.after", event => {
  console.log(event.data.accepted, event.data.currentBlock?.id, event.data.current?.id);
});

if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
const world = await mcpe.runtime.currentWorld();
if (!world) throw new Error("WORLD_NOT_CONNECTED");
const position = { x: 8, y: 64, z: 8 };
const written = await world.setFluid("overworld", position, {
  id: "minecraft:water", data: 0, phase: "flowing"
});
console.log(written.currentBlock.id, written.current?.source, written.writeInvoked);
```

```js
const result = await mcpe.world(connection.worldId).updateNeighborsAt(
  "overworld", { x: 12, y: 64, z: -8 }
);
console.log(result.accepted, result.executedOn, result.authoritative);
```

方块属性快照另包含 `hurtable`（`Block::isHurtableBlock()`）、`waterSpreadCausesSpawn`（水流替换方块时是否走资源掉落路径）、`thickness`（原生 float 转 number，不换算或夹取）、`canHaveExtraData`、`canBeSilkTouched`、`seasonTinted` 与 `canSurvive`。`seasonTinted` 来自 `Block::isSeasonTinted(source, position)` 的当前查询，可能依赖位置和当前世界状态；`canSurvive` 同样查询当前区块状态。`extraRenderLayers` 是原生 `getExtraRenderLayers()` 整数，不将其当作主 `renderLayer` 的 0..8 槽位。`iconYOffset` 是图标偏移原始整数。`variant` 保留 `getVariant(aux)` 的原始整数（某些方块会用负值 sentinel），`calculatedVariant` 是 `calcVariant(source, position, aux)` 的无符号 8 位结果，范围 0..255。`color` 与 `particleColor` 分别是 `getColor(source, position, aux)` 和 `getColorForParticle(source, position, aux)` 返回的原生打包整数，不转换 ARGB/RGBA 或拆分通道。`directSignals` 固定 6 项，索引 0..5 依次为 down、up、north、south、west、east，对应 `Facing::DOWN`、`UP`、`NORTH`、`SOUTH`、`WEST`、`EAST`；各项读取 `getDirectSignal` 原始整数，常见红石强度为 0..15。

`BlockRegistryDefinition.directSignal` 可设为有限整数 0..15，让六个方向输出相同强度；也可传 `Partial<Record<BlockFace, number>>` 分别设定六面输出，方向对象未指定的面输出 0。显式数值 0 或六面全为 0 仍会注册为信号源。`BlockFace` 与 `directSignals` tuple 使用同一方向映射，客户端和服务端应使用兼容引擎及一致的方块定义。

BlockRegistryDefinition.placement 可为方块放置时的 aux 提供确定性组合规则。base 省略时为 input，也可设为 zero。orientation 与 half 各自使用 1..255 的 mask，写入值必须只占用自身 mask，两个 mask 不能重叠。计算顺序为先取 base，再按 (aux & ~mask) | (value & mask) 写入。yaw4 的 values 必须包含字符串键 0、1、2、3，运行时先将 yaw 对 360 取余后按原版 StairBlock 象限选择。clickedFace 必须完整提供 down、up、north、south、west、east 六个键，值按点击面写入。axisFromFace 固定使用 { x, y, z } 三键，DOWN/UP 取 y，NORTH/SOUTH 取 z，WEST/EAST 取 x。half 仅接受 kind: faceAndHitY，DOWN 或非 UP 且点击高度大于 0.5 时写入 topValue，其余情况写入 bottomValue。普通动态 BlockItem 的原生输入 aux 目前可能为 0，BlockPlanterItem 会直接传入 aux。未知字段、mask 越界、值写出 mask 或组合可能超出 0..255 时返回 BLOCK_PLACEMENT_INVALID。

BlockRegistryDefinition.loot 可声明 drops 与 silkDrop。存在 loot 时，普通 item drop loop 由 drops 替代；每项 count 为 1..255，aux 可为 0..255 或 block，chance 为 0..1 并与原版调用者 chance 相乘。fortune 只在 playerDestroy 提供 Fortune 等级时生效，数量按 base + min(level * extraPerLevel, maxExtra) 计算，再按物品最大堆叠数拆分为多个掉落实体。silkDrop 只在 silkTouchable=true 且工具带内置 Silk Touch 附魔 16 时生效，并沿原版 Silk Touch 路径绕过普通 drops 与该次 spawnResources 的经验掉落；experienceDrop 仍按每次原版 spawnResources 调用生成附加经验。loot 中的所有 item 资源 ID 会在自定义物品全部物化后解析，缺失资源返回 BLOCK_LOOT_ITEM_NOT_FOUND 并阻止物化。

```ts
const relay = await Game.registry.registerBlock({
  id: "example:directional_relay",
  name: "方向中继器",
  texture: "example_relay",
  hardness: 1,
  explosionResistance: 3,
  directSignal: { west: 15, east: 15 }
});

const properties = await Game.world.getBlockProperties(
  connection.worldId,
  "overworld",
  { x: 8, y: 64, z: 8 }
);
console.log(relay.id, properties.directSignals[4], properties.directSignals[5]);
```

```js
const { Game, Runtime } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const position = { x: 8, y: 64, z: 8 };
const lighting = await Game.world.getLighting(connection.worldId, "overworld", position);
const climate = await Game.world.getClimate(connection.worldId, "overworld", position);
const biome = await Game.world.getBiome(connection.worldId, "overworld", position);
const geometry = await Game.world.getBlockGeometry(connection.worldId, "overworld", position);
const properties = await Game.world.getBlockProperties(connection.worldId, "overworld", position);
console.log(lighting.sky, climate.humid, biome.name, biome.type, biome.grassColor, biome.waterColor);
console.log(geometry.visualBoxes.length, geometry.triangleCount);
console.log(properties.material, properties.hardness, properties.lightBlock, properties.isSolid, properties.obstructsChests, properties.waterBlocking, properties.mayPick);
console.log(properties.hurtable, properties.waterSpreadCausesSpawn, properties.thickness, properties.canHaveExtraData, properties.extraRenderLayers);
console.log(properties.canBeSilkTouched, properties.seasonTinted, properties.canSurvive, properties.iconYOffset);
console.log(properties.variant, properties.calculatedVariant, properties.color, properties.particleColor, properties.directSignals);
```

```js
const { Game, Runtime, mcpe } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const dimensionId = "overworld";
const position = { x: 8, y: 64, z: 8 };
const block = await Game.world.getBlock(connection.worldId, dimensionId, position);
const world = mcpe.world(connection.worldId);
const chest = world.blockEntity(dimensionId, position);
const snapshot = await chest.get();
await chest.set({ isMovable: true });
const write = await world.enqueue([{
  op: "setBlock",
  dimensionId,
  position: { x: 9, y: 64, z: 8 },
  block: { id: "minecraft:stone" }
}]);
console.log(block, snapshot.dimensionId);
console.log(write.accepted, write.previousBlock?.id, write.currentBlock?.id, write.changed, write.writeInvoked);
```

- 维度注册支持 `registerCustom("dimension", { id, name?, data: { generator, portalTarget? } })`。`portalTarget` 是原版下界门的自动跨维目标，可指定内建或本次已注册的自定义维度，注册顺序不限。自定义来源省略它时停用自动跨维，内建主世界与下界保留原版目标。路由可随升级更改或删除，模组缺席时清空历史路由，原槽位、生成器和存档数据保留，重新安装按当前定义恢复。同生成器不缩放，主世界类与下界类之间复用原版 1/8、8 倍坐标规则。`WorldDimensionInfo.portalTarget` 可读取生效目标。目录 NBT 版本 1 的可选字段兼容旧存档，联机维度包版本 2 核对包含路由的完整定义并拒绝旧版本。
- `Game.entity.changeDimension(worldId, entityId, fromDimensionId, toDimensionId, position, options?)` 与 OOP `Entity.changeDimension(fromDimensionId, toDimensionId, position, options?)` 已接入服务端实体跨维度搬移，需要 `world.write`。独立实体可省略选项，存在骑乘、乘客或拴绳时必须明确指定 `relations: "preserve" | "detach"`。preserve 对双向关系连通图整体预检并按相对位置平移，detach 原生解除主体关系、掉落对应 lead 后只搬主体，来源中的空拴绳结保留。目标支持已创建且注册定义匹配的自定义维度，所有来源、目标和附着支持区块须已加载且可写。
- `entity.dimension.change.before/after` 使用异步可取消门禁，20 游戏 tick 超时拒绝。等待期间实体自然移动、关系、区块实例或注册资料变化可能返回 `ENTITY_TRANSFER_STATE_CHANGED`，整组不执行。绘画与拴绳结要求整数格平移且通过目标原生 `survives`，该版本的 ItemFrame 属于方块实体。Player 主体走 `World.changeDimension`，preserve 组含 Player 时明确拒绝，全局实体尚未接入该区块所有权路径。成功回执带真实成员 `EntitySnapshot[]`、来源/目标、关系策略与 `navigationReset`，保留实体 ID、实例、装备与效果，Mob 清除旧区域中的寻路、AI 目标和待消费控制请求，后续原生 AI 可重新设置。
- `Game.entity.startRiding/stopRiding` 与 OOP `Entity.startRiding/stopRiding` 已接入非玩家 Mob 的服务端原生挂载和下车。要求 `world.write`、显式同维度身份、完整双向骑乘图无环且相关区块有效。before 等待期间保存实体与区块实例及完整关系，恢复后重验并再次执行原生 `canAddRider` 判断；容量由原生 species/vehicle override 决定。支持替换旧坐骑，目标可为原生允许的玩家。同一坐骑或无骑乘停止成功返回 `changed=false`，实际结果和事件 after 提供真实坐骑、乘员、位置与完整关系图。
- `Game.entity.spawn`、OOP `World.spawnEntity` 和含 `spawnEntity` 的 `Game.world.enqueue` 批次共用 `entity.spawn.before/after`。可选 `dimensionId` 支持已创建的自定义维度，省略时在门禁前固定当前本地玩家 region 的维度。整批预检请求、注册定义和目标可写区块，恢复后复核完整注册记录、区块实例与世界/宿主代数，再逐条原生创建和添加。after 的 `results` 逐项报告 `spawned`、`failed` 或 `notSubmitted`，`spawnedCount` 保留真实成功数量。原生工厂或添加失败时，已成功的实体保留，Promise 按失败码拒绝。成功结果保留 entityId（单条）、accepted、worldId、tick 和 revision，并补充 executedOn、authoritative 与 gated。
- `Game.world` 和 `Game.player` 提供已接入的世界快照、`getTime`、`getDifficulty`、`getSpawnPosition`、天气读取、世界级天气写入、`getDimensionInfo`、`getSeed`、`setTime`、方块读取、光照/气候/生物群系/方块几何/方块属性读取、玩家位置读取和游戏 tick 命令入口。OOP `mcpe.world(worldId)` 同步提供 `getLighting`、`getClimate`、`getBiome`、`getBlockGeometry` 和 `blockProperties`，所有这些读取方法都要求显式 dimensionId 和坐标。`Game.world.setWeather(worldId, weather)` 及 `mcpe.world(worldId).setWeather(weather)` 接受 `rain?: { level, durationSeconds? }` 与 `lightning?: { level, durationSeconds? }`，至少提供其中一项；`level` 范围为 0 到 1，时长范围为 0 到 107374182 秒。省略时长时雨量使用 300..899 秒、闪电使用 30..44 秒的原版随机时长。天气保存在世界级 LevelData，Start/Stop 事件广播到整个 Level，API 不接收 dimensionId。`world.weather.set.before` 可取消，最多等待 20 个游戏 tick，超时默认拒绝；after 成功时的 `current` 返回雨量与闪电强度、计时 tick 快照。`Game.world.enqueue` 支持 `setBlock`、`spawnEntity`、`sendMessage` 和单条 `removeEntity` / `teleportEntity` 命令；实体删除或移动命令必须给出实体所在维度，且必须单独提交。天气、维度元数据和世界种子读取需要 `world.read`，在游戏线程返回值副本，`getSeed` 来源为 `Level::getSeed()`，未知或尚未创建的维度返回 `DIMENSION_NOT_FOUND`。快照中的 `observedOn` 表示实际读取该 Level 的一端，`authoritative` 仅在服务端 Level 为 true。`setTime` 返回执行端与权威标志，服务端会广播 `SetTimePacket`。需要写入的接口使用 `world.write` 能力。
- `Game.world.spawnParticle`、`spawnBlockParticle` 与 `spawnItemParticle` 在指定 `dimensionId` 和 `Vec3` 位置创建原版数字粒子或 namespaced 方块/物品资源粒子。数字类型保留引擎编号 1..36，但不能传 10、16、33，这些编号分别属于 ItemBreak、Terrain 和不支持的 TrackingEmitter。原版数字粒子只有 Bubble、FallingDust、MobSpell、MobSpellAmbient、Spell 和 WitchSpell 接受 `options.data`。资源粒子通过 `options.aux` 指定方块 0..255 或物品 0..32767 辅助值。所在区块必须已加载且 y 位于维度有效高度，客户端创建粒子时本地玩家还必须处于目标维度。服务端会向位置相关且支持 namespaced particle resources 的客户端广播。三种粒子方法都需要 `world.write`，并广播 `world.particle.spawn.before/after` gate。`Game.world.spawnExperienceOrb` 是 server-only 世界写入，`amount` 为 1..2477 的单球经验值，目标维度区块需已加载且 y 位于有效高度；成功回执包含生成实体的十进制 `entityId`、位置和经验值。所有模组可通过 `world.experienceOrb.spawn.before/after` gate 拦截，20 个游戏 tick 超时默认拒绝。`Game.world.spawnItem` 在服务端生成物品掉落实体，区块必须已加载且可写，物品数量为 1..254 并不超过物品堆叠上限。`options.pickupDelayTicks` 默认 10，`options.velocity` 可指定各分量范围 -10..10 的有限初速度，省略时保留 ItemEntity 原版随机速度。`options.lifetimeTicks` 可指定 1..32767 tick 的新实体寿命，省略为 6000，寿命只作用于当前运行时且不写入存档，世界重载后恢复默认值。before gate 等待期间复核区块实例和物品 canonical namespaced ID，变化时以 `CHUNK_IDENTITY_CHANGED` 或 `ITEM_IDENTITY_CHANGED` 拒绝；成功回执包含实体 ID、物品、拾取延迟、实际初速度和 lifetimeTicks。
- `Game.entity` 提供实体快照、查询、生成、删除、移动、名称标签文本/可见标志写入和点燃实体。三项字段写入均要求传入实体当前所在的 `dimensionId`，名称文本 UTF-8 最多 32766 字节，`setOnFire` 接受 1 到 1638 的整数秒数。写入结果的 `current` 属性包含名称标签、可见状态与燃烧状态值副本。`entity.nameTag.set.before`、`entity.nameTagVisible.set.before` 与 `entity.onFire.set.before` 可取消对应写入，20 个游戏 tick 超时默认拒绝；after 报告成功、拒绝及当前状态。普通 `RequestOptions.signal/timeoutMs` 不取消已入队操作。
- `Game.entity.remove(worldId, entityId, dimensionId)` 和 `mcpe.world(worldId).entity(entityId).remove(dimensionId)` 删除当前维度中的实体，需要 `world.write` 并使用 `entity.remove.before/after` gate。before 载荷含实体 ID、dimensionId 以及当前 entityType 和 position；恢复执行时重新按唯一 ID 定位，并复核维度和类型。无效 ID、实体不存在、维度错误、目标不在有效 region、玩家实体和 gate 后目标状态变化分别返回对应的 `INVALID_ENTITY_ID`、`ENTITY_NOT_FOUND`、`DIMENSION_NOT_FOUND`、`ENTITY_NOT_AVAILABLE`、`PLAYER_REMOVE_FORBIDDEN` 或 `EVENT_GATE_STATE_CHANGED`。成功后通过原版 Level 删除路径同步服务端状态，回执带 `removed: true`。
- `Game.entity.setItemPickupDelay(worldId, entityId, dimensionId, ticks)` 和 OOP `Entity.setItemPickupDelay(dimensionId, ticks)` 只对服务端 ItemEntity 设置临时拾取延迟。ticks 为 0..2147483647，等待 gate 的自然递减会计入结果，状态不写入存档或单独发包。`Game.entity.setVelocity(worldId, entityId, dimensionId, velocity)` 和 OOP `Entity.setVelocity(dimensionId, velocity)` 在游戏线程设置实体每 tick 世界位移向量。`velocity` 的 x/y/z 必须是有限数，各分量绝对值不超过 10。写入要求 `world.write`，触发 `entity.velocity.set.before/after` gate，并在恢复执行时复核世界连接、实体维度和旧速度。服务端通过 `SetEntityMotionPacket` 向相关客户端同步，客户端调用只改本地副本。
- `Game.entity.setSneaking(worldId, entityId, dimensionId, sneaking)` 仅接受 Mob 子类（含 Player），需要 `world.write` 并触发 `entity.sneaking.set.before/after` gate。before 载荷含请求值和当前 sneaking 快照；恢复执行时复核世界代数、目标、维度和旧状态，期间被其他逻辑改动时返回 `ENTITY_STATE_CHANGED`。 `Game.entity.setSprinting` 按同一规则修改 Mob/Player 疾跑状态，并使用 `entity.sprinting.set.before/after` gate。`Game.entity.setInvisible` 设置 Mob 隐身并同步影响 `nameTagVisible`，gate 恢复执行时同时校验先前隐身与名称可见状态；活动效果和玩家模式逻辑以后仍可能重新计算隐身。`Game.entity.setCanPickUpLoot` 修改 Mob 的拾取标记，服务端 tick 才会根据它处理拾取。`Game.entity.markPersistent` 幂等地将 Mob Persistent 标志设为 true，写入 NBT 并随存档保存，此 API 没有清除标记的方法。`Game.entity.setJumping` 设置未同步的瞬时 Mob 跳跃意图，AI/JumpControl 可能在下一 tick 覆盖，accepted 不代表已发生物理跳跃。两者都需 `world.write`，目标必须为 Mob，使用 `before/after` gate 并复核等待期间的旧值。客户端调用只更改本地副本。

- `Game.entity.get/query` 和 `Game.player.get` 返回 `EntitySnapshot` 值副本。`dimensionId` 为 `"overworld"`、`"nether"` 或已创建的自定义命名空间 ID，可传回同维 API，`nativeDimensionId` 保留原生整数。`Game.entity.query` 与 `World.queryEntities` 可在既有 filter 中设置 `dimensionId`，未知或尚未创建目标返回 `DIMENSION_NOT_FOUND`。省略时查询本地玩家当前维度，无本地玩家时使用 overworld，空间范围仍使用本地玩家坐标或原点为中心的默认 64 半径。无 type 时查询 Mob 分类，其中包含 Player，每个玩家只出现一次。`minecraft:player` 与原生 `Player` 名称均可筛选玩家，自定义类型按 ID 精确匹配。原生遍历顺序与既有 limit 规则保留，默认 64，合法整数 1..256，超出结果数量时返回 `QUERY_LIMIT_EXCEEDED`。

实体标签通过 `Game.entity.getTags/hasTag/addTag/removeTag` 与 Entity、Player 同名方法读写。标签是区分大小写的非空 UTF-8 字符串，保留空格和 Unicode 文本，推荐使用 `example:guard` 这样的前缀。每项最多 32766 字节，与当前原生 NBT StringTag 的可表示边界一致，标签数量不另设上限。重复输入按集合合并，读取和快照按稳定顺序返回。`SpawnEntityRequest.tags` 与 `world.enqueue` 的生成命令在 `addEntity` 前应用初始集合，`EntityFilter.tags` 采用 all-of 匹配并先于数量限制筛选。

读取需要 `world.read`，增删需要服务端 `world.write`。`entity.tag.add.before/after` 与 `entity.tag.remove.before/after` 提供请求标签、完整旧集合和实际结果，20 游戏 tick 超时拒绝。重复添加或删除不存在的标签返回 `changed:false`。等待期间标签变更代次、实体实例、维度或所在区块变化会拒绝旧请求，同一区块内的自然移动允许继续。标签存为实体 `Tags` 字符串列表，旧实体缺字段按空集合读取，无法解释的历史 NBT 原样保留并报告不可用。

协商 bit 17 后，服务端通过可靠有序的 packet 74 发送连接会话和完整标签集合，状态绑定世界、实体实例、可见性副本与变更修订。实体重新进入视野会获得新的副本代次，客户端只接受服务端状态。`EntitySnapshot.tagsAvailable` 明确区分已确认集合与未知资料。旧协议、待同步副本或未知历史 NBT 不会被解释为无标签，专用读取和非空标签查询按 `ENTITY_TAGS_PROTOCOL_UNSUPPORTED` 或 `ENTITY_TAGS_NOT_AVAILABLE` 拒绝。

```js
const world = await mcpe.runtime.currentWorld();
if (!world || !await Runtime.isServer()) throw new Error("SERVER_WORLD_REQUIRED");
const [cow] = await world.queryEntities({ type: "minecraft:cow", limit: 1 });
if (cow) {
  const entity = world.entity(cow.id);
  const result = await entity.addTag(cow.dimensionId, "example:guard");
  console.log(result.changed, await entity.hasTag(cow.dimensionId, "example:guard"));
  const tagged = await world.queryEntities({ dimensionId: cow.dimensionId, tags: ["example:guard"] });
  console.log(tagged.map(value => value.id));
}
```
快照包括名称、位置和朝向、运动与移动状态、生命与环境状态、传送门计时、骑乘/拴绳关系、空气值及执行端标志。它还复制 `portalEntranceAxis`、`isGlobal`、`inClouds` 和 `controllingPlayerEntityId`。控制者和关系 ID 仅返回十进制 EntityUniqueID 字符串或 null，不传递实体指针。
Mob 快照额外提供 health/maxHealth、sleeping、sprinting、persistent、jumping、canPickUpLoot、immobile、shootable、pickable、canBeControlledByRider、canBeLeashed、attackTimeTicks、damageCooldownTicks、lastDamageAmount、healthBeforeLastDamage、最近攻击来源/目标 ID 与计时。`airSupply` 是原始有符号整数，溺水计时可能为负；`maxAirSupply=300` 仅为参考常量。`fallDistance` 在下落时累积并于着陆重置，熔岩中减半；`portalCooldownTicks` 是当前剩余时间，`portalWaitTimeTicks` 是等待门槛。`eyeHeight`、`headHeight`、`ridingHeight` 与 `rideHeight` 分别保留各实体虚函数结果。
TamableAnimal 快照额外包含 `isTame`、`sitting` 和 `ownerEntityId`，AgableMob 提供 `ageTicks`，客户端该值为 null。玩家快照还包含原生 `score`、`isInCreativeMode` 和 `hasRespawnPosition`。不适用实体类型的可选字段会省略。
- `Game.player.getInventory`、`getArmor`、`getExperience`、`getVitals`、`getEffects`、`getSleepStatus`、`getProfile`、`getRespawnPoint`、`getItemUseStatus` 与 `getAbilities` 在游戏线程返回玩家状态值副本，需要 `world.read`。省略、空字符串或 `null` 玩家标识时读取当前 Level 本地玩家，显式标识可用玩家名或 EntityUniqueID 十进制字符串。背包 `slots` 只返回非空槽并保留槽索引，物品条目扁平提供 `id`、`count`、`aux` 和可选 typed `userData`；护甲 `slots` 固定为 Head、Torso、Legs、Feet 四项，空位为 `null`。经验接口返回等级、当前等级进度、升级所需经验与拾取延迟，生命状态接口返回 health、maxHealth、hunger、saturation 和 exhaustion。效果接口排除 ID 0 sentinel、越界或未注册效果和已结束效果，返回未本地化的 `descriptionId`。睡眠中 `sleepDimensionId` 返回当前原生维度整数，`sleepBedPosition` 返回 `Player::bedPosition` 的整数坐标值副本；未睡眠时两者均为 `null`，不回退到个人重生点。睡眠接口的 `sleepingLongEnough` 等价于 `isSleeping && sleepTimer > 99`，`sleepTimer` 在睡眠停止后可能保留旧计数，因此当前睡眠状态读取应结合 `isSleeping`。档案接口保留 0.15.10 原始数值 `gameType`，依次用 -1、0、1、2、3 表示 Undefined、Survival、Creative、SurvivalViewer、CreativeViewer，并单独提供 `isViewer`。重生点接口只读取玩家个人重生点，dimensionId 原始数值为 0 Overworld、1 Nether、2 Undefined，无个人重生点时 position 为 null，不回退到世界默认出生点。物品使用接口在 using=false 时返回 item=null 和零时长字段，状态矛盾时返回 HOST_STATE_INCONSISTENT。能力快照提供六个公开布尔值。写入接口 `addExperience`、`addLevels`、`setHealth`、`setVitals`、`addEffect`、`removeEffect`、`setAbilities`、`selectHotbarSlot`、`setInventorySlot` 和 `giveItem` 均需要 `world.write`，在游戏 tick 按玩家名或 EntityUniqueID 查找目标并返回写入结果。饥饿与饱和度范围为 0 到 20，exhaustion 为 0 到 4；经验点为 0 到 1000000，等级变化为 -10000 到 10000，效果时长为 1 到 1728000 tick、强度为 0 到 255。`setAbilities` 的 `adventureSettingsSent` 表示服务端是否发送 AdventureSettingsPacket，旧协议包不包含 lightning 等所有能力字段。所有玩家 getter 在游戏线程读取，setter 在当前客户端只修改本地 Level 副本。

- `Game.player.selectHotbarSlot` 和 OOP `Player.selectHotbarSlot` 选择槽位 0 到 8 的快捷栏活动格。客户端仅能选择本地玩家，服务端可指定玩家，写入后通过 MobEquipmentPacket 同步目标玩家与相关观察者。写入要求 `world.write`，并采用 `player.hotbar.select.before/after` gate，20 个游戏 tick 超时默认拒绝。结果增加 `selectedSlot`，其他错误包括 `PLAYER_HOTBAR_SLOT_OUT_OF_RANGE`、`PLAYER_TARGET_NOT_LOCAL` 和 `PLAYER_EQUIPMENT_SYNC_UNAVAILABLE`。

```js
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const world = await Game.world.snapshot(connection.worldId);
const playerId = world.playerIds[0];
if (playerId) {
  const inventory = await Game.player.getInventory(connection.worldId, playerId);
  const armor = await Game.player.getArmor(connection.worldId, playerId);
  const experience = await Game.player.getExperience(connection.worldId, playerId);
  const vitals = await Game.player.getVitals(connection.worldId, playerId);
  const { effects } = await Game.player.getEffects(connection.worldId, playerId);
  const sleep = await Game.player.getSleepStatus(connection.worldId, playerId);
  const profile = await Game.player.getProfile(connection.worldId, playerId);
  const respawn = await Game.player.getRespawnPoint(connection.worldId, playerId);
  const use = await Game.player.getItemUseStatus(connection.worldId, playerId);
  const abilities = await Game.player.getAbilities(connection.worldId, playerId);
  console.log(inventory.selectedSlot, inventory.slotCount);
  for (const item of inventory.slots) {
    console.log(item.slot, item.itemId, item.count, item.aux);
  }
  const [head, torso, legs, feet] = armor.slots;
  console.log(head, torso, legs, feet, experience.level, experience.progress);
  console.log(vitals.health, vitals.hunger, vitals.saturation, vitals.exhaustion);
  console.log(effects.map(effect => effect.descriptionId));
  console.log(sleep.isSleeping, sleep.sleepingLongEnough, sleep.sleepDimensionId, sleep.sleepBedPosition);
  console.log(profile.name, profile.score, profile.gameType, profile.isViewer);
  console.log(respawn.hasRespawnPosition, respawn.dimensionId, respawn.position);
  console.log(use.using, use.item, use.usedTicks, use.remainingTicks);
  console.log(abilities.flying, abilities.mayfly, abilities.invulnerable, abilities.instabuild, abilities.noclip, abilities.lightning);
}
```

```js
const { Game, Runtime } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const player = await Game.player.getPosition(connection.worldId);
const result = await Game.player.addExperience(connection.worldId, 10);
await Game.player.setVitals(connection.worldId, {
  hunger: 20,
  saturation: 5,
  exhaustion: 0
});
console.log(player, result.playerId, result.authoritative);
```
- `Game.command.execute` 和 `Game.command.register` 已接入游戏线程。注册 API 由 Node 回调句柄、独立 host registrationId、ServerCommandParser 异步分发和结果回送组成。`usage` 参数语法沿用旧 ServerCommandParser，只支持 `s`（文本）、`n`（整数）和可选分隔符 `|`，例如 `s|nn`。`CommandDeclaration.description` 和 `permission` 目前只作为注册元数据保存，旧版解析器不显示 description，也不按 permission 字段单独授权。注册需要清单声明 `command.register`，客户端调用返回 `SERVER_ONLY_API`，未连接世界返回 `WORLD_NOT_CONNECTED`，同名命令返回 `COMMAND_NAME_TAKEN`。handler 返回必须含 boolean `success`，可选 message 字符串和有限 value 数字，结果 JSON 上限为 65536 字节。注销通过返回句柄的 `unregister()` 异步完成，Node 先停用 callback 并结束在途调用，再按模组、callbackId 和 host registrationId 校验并移除宿主注册；重复或失效注销返回 `COMMAND_REGISTRATION_NOT_FOUND` 或 `COMMAND_REGISTRATION_STALE`。世界关闭会使 `CommandContext.signal` abort，正在等待的 handler 结果以 `WORLD_CLOSED` 结算，模组卸载和显式注销以 `COMMAND_UNREGISTERED` 结束在途调用。
- `Game.blockEntity` 提供方块实体 JSON 数据副本读写类型，禁止跨线程暴露原始游戏对象指针。
- `Game.registry` 支持命名空间方块与数据物品定义，并提供实体、流体、附魔、状态效果、配方、粒子、声音、战利品表和 `registerCustom(kind, definition)` 类型扩展接口。上述扩展定义使用专用 TypeScript 接口，`data` 保存类型专属 JSON。当前动态方块会创建运行时 `Block`、方块物品和渲染对象，动态数据物品会创建运行时 `Item`。状态效果会分配大于 23 的动态 ID，支持 `harmful`、RGB `color`、`icon`、`durationModifier`、原生 Attribute `modifiers`、独立 `buffs` 和 `instantaneous`，并支持用资源 ID 调用玩家 add/remove、NBT 保存和兼容客户端动态包同步。效果定义的 icon 可用 -1..255 整数选择原版效果 atlas 槽位（-1 表示无原版图标），也可传字符串指定活动资源包 InUserPackage 纹理路径。自定义纹理会在效果详情页与主 HUD 绘制，HUD 按屏幕可用空间安排可见效果，不受动态效果 ID 限制。纹理缓存随资源包 generation 更新，缺失纹理时不绘制自定义图标。动态附魔定义已接入槽位、兼容性、随机成本、附魔书、NBT 与物品效果计算。玩家附魔读写使用 namespaced string ID，内置附魔仍存为原版 ShortTag 数值 ID，动态附魔存为资源 ID StringTag。动态附魔的 CraftingData 使用 `NamespacedEnchantList` capability 和 namespaced ID 的 type 7 线格式；纯内置附魔仍使用 type 4 数值 ID 兼容旧客户端。服务端存在动态附魔定义时会在握手拒绝不支持该 capability 的旧协议客户端；该能力只确认线格式支持，不校验两端定义一致，因此两端须安装相同模组版本及兼容定义，当前没有注册表指纹比对。注册冲突目标必须已存在且不能指向自身。自定义方块通过 loot.table 使用原生加权掉落表。声音事件使用客户端活动资源包的音频文件。自定义实体与粒子分别可通过其命名空间 ID 生成。所有专用注册方法都在 server side 进入异步内容注册队列，注册表冻结后返回 `REGISTRY_FROZEN`，未声明对应 registry 能力时拒绝。专用 ServerInstance 已接入 ModHost/Node 启动路径，独立服务端启动器仍待实现。

自定义效果可通过 `data.buffs` 配置任意数量的属性 buff。每项必须提供效果内唯一的 `id`、目标 `attribute`、`mode`、`buffType` 和有限 `baseAmount`。本地 ID 只接受小写字母、数字、下划线、连字符和点。`attribute` 使用 `generic.health` 等实际原生名称，或提前登记的自定义属性资源 ID。目标未附加该属性时沿原生逻辑跳过。

`mode="instant"` 在每次真实应用时立即执行，`mode="temporal"` 使用合并后的效果持续时间。没有 `durationAmplifier` 时，temporal 在每次实际属性 tick 使用 `baseAmount / duration`。配置 `{ kind: "shifted", baseTickInterval }` 后，每次触发使用完整数量，间隔为 `max(1, floor(baseTickInterval / 2^amplifier))`。原生计时器从 -1 开始，属性 tick 先加一，再判断 `(duration - lifeTimer) % interval == 0`。

`valueAmplifier` 可选 `{ kind: "multiply", multiplier }`，数量为 `(amplifier + 1) * multiplier`，或 `{ kind: "shifted", baseValue, multiplier }`，数量为 `multiplier * floor(ldexp(float(baseValue), amplifier) * scale + 0.5)`。提供时替代 `baseAmount`，multiply 沿原生公式忽略 splash scale。应用前按实际等级与 scale 预检有限值，溢出时拒绝。`data.instantaneous=true` 要求非空 instant buffs 且不带 modifiers，应用后立即结算，不保留 ActiveEffects 项，原调用的持续时间参数范围继续适用。

`buffType` 沿原生枚举，接受 health、hunger、saturation、poison、regeneration、absorption、fatalPoison、damageBoost 和 healBoost。生命属性上，poison 执行治疗，regeneration/absorption 执行魔法伤害，poison/regeneration 对亡灵沿原生规则反转。health 的减少使用饥饿伤害，fatalPoison 使用凋零伤害，damageBoost 使用保留至少 1 生命的魔法伤害，healBoost 按增减选择治疗或魔法伤害。其他属性沿各自 delegate 处理。

```js
// mod.json 的 id 为 example，并声明 registry.effect。
const { events, Game } = require("@mcpe/api");
events.on("engine.init", async () => {
  await Game.registry.registerEffect({
    id: "example:pulse", name: "生命脉冲",
    data: { color: 0x6ea9bf, buffs: [{
      id: "pulse", attribute: "generic.health", mode: "temporal",
      buffType: "poison", baseAmount: 1,
      durationAmplifier: { kind: "shifted", baseTickInterval: 50 }
    }] }
  });
  await Game.registry.registerEffect({
    id: "example:instant_heal", name: "瞬间恢复",
    data: { instantaneous: true, buffs: [{
      id: "heal", attribute: "generic.health", mode: "instant",
      buffType: "poison", baseAmount: 4,
      valueAmplifier: { kind: "shifted", baseValue: 4, multiplier: 1 }
    }] }
  });
});
```

- `Game.registry.getEffectDefinition(resourceId)` 在 server side 通过 `registry.read` 排入游戏线程，读取已物化原版或动态 `MobEffect` 的 JSON 值快照。结果包含资源 ID、运行时数值 ID、descriptionId、harmful、RGB color、icon、durationModifier、instantaneous、disabled、属性 modifier 和 buff 定义快照，并附带 `observedOn`、`authoritative`、tick 与 revision。返回值不暴露运行时指针，也不会修改效果定义。未连接世界返回 `WORLD_NOT_CONNECTED`，未知资源 ID 返回 `EFFECT_NOT_FOUND`。客户端调用返回 `SERVER_ONLY_API`。

`getEffectDefinition` 的 `buffs[]` 同时读取原版与动态效果，每项包含 `numericId`、`attribute`、`mode`、`buffType`、`operand`、未放大的 `baseAmount`、`serializable`、`valueAmplifier` 与 `durationAmplifier`。amplifier 采用 buff 自有配置优先、效果全局配置回退的实际原生顺序，无配置返回 null。已公开的 multiply/shifted 类型返回真实配置参数，其他原生扩展返回 `kind="native"` 描述。无 buff 时返回空数组，实际持续时间由施加效果时的参数决定。

- `Game.registry.registerRecipe` 已物化 `shaped`、`shapeless` 3×3 工作台配方与 `smelting` 熔炉配方。注册阶段严格检查结构和字段，不接受未知字段或 `userData`。原料与产物物品引用在所有 Item 定义物化后解析。缺失物品返回 `RECIPE_ITEM_NOT_FOUND` 并导致该批配方物化失败、中止开世界。产物数量必须为 1..255 且不超过物品 `maxStackSize`，每个工作台格和每条熔炉配方输入固定消耗一件。配方物化发生在原版 `Recipes::init()` 之后，工作台和熔炉配方由服务端通过 `CraftingDataPacket` 同步给兼容客户端。熔炉输入先按精确 item ID+aux 查找，再查 aux=-1 通配项，最后沿用原版 ID 配方。每次本地服务器开世界都会重建原版和模组熔炉配方表。协商客户端的经典背包 2×2 与活动工作台 3×3 静态配方由服务端复核真实食材、产物和完整库存后提交，工作台会话绑定玩家、维度、区块和容器代数。专用 `ServerInstance` 在异步初始化完成后物化内容并创建世界。
- `Game.registry.list(kind?)` 在 server side 通过 `registry.read` 异步读取当前模组可见的注册定义副本，返回 `{ ok, kind?, revision, entries }`。传入类型名时筛选该类型，省略时返回全部类型。`entries` 中每项包含 `kind`、`id`、`owner`、定义修订号和 `definition` JSON 副本。它不会创建尚未接入的原生内容行为。
- `Game.registry.materializeCustom(kind)` 在 server side 通过 `registry.read` 冻结整个注册表并返回自定义类型定义快照 `{ ok: true, kind, frozen: true, revision, entries }`。`block`、`item`、`entity`、`enchantment` 和 `effect` 等内置类型会被拒绝，`fluid` 可作为注册定义 JSON 快照返回。对已注册流体的动态/静态方块对及可选桶物品由资源加载阶段另行创建，materializeCustom 本身不负责触发该流程；世界流体使用 getFluid/setFluid 读写。成功后任何类型都不能继续写入，因此必须在全部注册调用完成后执行。
- `ItemRegistryDefinition.food` 与 `seed` 会创建原版 `FoodItemComponent` 和 `SeedItemComponent`。Food 支持饥饿恢复、饱和度、肉类标记、食用后转换物品、食用音效和效果列表。原版物品可先供菜单使用。异步模组初始化完成后，ModHost 先物化动态 MobEffect，再构造自定义 Item 与 FoodItemComponent，因此自定义食物组件可解析已注册的自定义效果资源 ID，例如 example:chill。食物 effects[].name 应使用小写原版名称或完整小写效果资源 ID；名称未注册或不匹配时，该效果仍按原版组件逻辑忽略。food 未显式设置 `useAnimation`、`useDuration` 时默认使用 eat 动画和 32 tick，显式值会覆盖默认。`handEquipped`、`stackedByData`、`category`、`useAnimation` 和 `useDuration` 会设置对应原生 Item 属性。`icon` 先匹配 `atlas.items` tile。未命中时，包含 `/`、反斜杠或 `.` 的值按活动资源包中的 `InUserPackage` 纹理路径加载，资源清单需能解析该路径；资源缺失会显示 error tile。动态纹理缓存随 ResourcePackManager generation 更新，UI/渲染线程首次使用时同步加载。`fuel` 可使用 1..32767 的整数燃烧 tick 数，或 `{ burnTicks, aux? }`。`aux` 省略或为 -1 表示匹配该物品的任意 aux，指定 0..32767 时仅匹配相同 aux。熔炉燃烧时间查询和燃料槽放入判断优先使用匹配的自定义燃料，未命中时继续查询原版燃料表；客户端燃料槽判断使用本地已物化物品定义。`registerItem` 只校验 seed 的 `crop_result`/`plant_at` 字段结构，引用方块在物品物化阶段解析。缺失引用会返回 `ITEM_COMPONENT_INVALID_DEFINITION` 并导致该批物品物化失败。`tool` 已接入原生攻击伤害、挖掘速度、特殊采集判定与耐久消耗，详见下方工具配置。非法 fuel 定义返回 `REGISTRY_INVALID_DEFINITION`，非法 food/seed 结构返回 `ITEM_COMPONENT_INVALID_DEFINITION`。

```js
const berry = await Game.registry.registerItem({
  id: "example:berry",
  name: "浆果",
  maxStackSize: 16,
  fuel: { burnTicks: 200, aux: -1 },
  handEquipped: false,
  stackedByData: false,
  useAnimation: "eat",
  useDuration: 32,
  category: "miscellaneous",
  icon: "example_berry",
  food: {
    nutrition: 4,
    saturation_modifier: "normal",
    is_meat: false,
    effects: [{ name: "speed", duration: 5, amplifier: 0, chance: 1 }]
  }
});

const wheatSeeds = await Game.registry.registerItem({
  id: "example:wheat_seeds",
  name: "麦种",
  icon: "example_wheat_seeds",
  seed: { crop_result: "wheat", plant_at: "farmland" }
});
const charcoal = await Game.registry.registerItem({
  id: "example:charcoal",
  name: "自定义煤",
  fuel: 1600
});
console.log(berry.id, wheatSeeds.id, charcoal.id);
```

### 可投掷物品

`ItemRegistryDefinition.projectile` 接受 `{ type: "snowball" | "egg" | "experienceBottle" }`。玩家使用或发射器激活时生成对应原版投射物，沿用其轨迹、外观和命中行为。自定义物品栈仍使用本身的命名空间 ID、图标和堆叠上限，飞行中的投射物使用原版实体类型存档及联网。生存模式消耗一个物品，玩家有 `instabuild` 能力时保留物品。`projectile` 与 `food` 同时定义、类型不支持或出现未知字段时返回 `ITEM_INVALID_PROJECTILE`。

```js
await Game.registry.registerItem({
  id: "example:frost_pellet", name: "霜丸", icon: "snowball",
  maxStackSize: 16, projectile: { type: "snowball" }
});
```

### 动态容器物品协议兼容

客户端与服务端通过 ID 3/4 握手包协商 `namespacedContainerData` 能力位，位值为 `1 << 0`。能力掩码是握手原有字段后的可选 uint32，旧握手没有该字段时按 0 处理；连接两端只启用双方共同支持的位。双方协商该能力后，服务端才发送扩展包 ID 66 `NamespacedContainerItemPacket`，字段为 `containerId`、`dataId`、命名空间 `resourceId` 和 `aux`。当前仅用于熔炉最近一次燃料来源元数据，使客户端可恢复动态燃料物品。资源 ID 最长 1 MiB，超长或截断的数据会被丢弃。

原有 int16 `ContainerSetData` 仍照常发送，普通容器槽中的物品本来就通过命名空间资源 ID 序列化。旧客户端未声明能力，因此不会收到 ID 66；新客户端连接旧服务端时因服务端未广告能力，也不会依赖扩展数据。

```js
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
const listed = await Game.registry.list("recipe");
console.log(listed.revision, listed.entries.length);
await Game.registry.registerItem({ id: "example:iron_plate", name: "铁板", maxStackSize: 16 });
await Game.registry.registerCustom("component", {
  id: "example:heat_sensor",
  name: "热量传感器",
  data: { range: 12 }
});
const recipe = await Game.registry.registerRecipe({
  id: "example:iron_plate_from_ingots",
  name: "铁板配方",
  data: {
    type: "shaped",
    pattern: ["II", "II"],
    key: { I: "minecraft:iron_ingot" },
    result: { id: "example:iron_plate", count: 1 }
  }
});
const shapeless = await Game.registry.registerRecipe({
  id: "example:alloy_dust",
  data: {
    type: "shapeless",
    ingredients: ["minecraft:iron_ingot", "minecraft:redstone"],
    result: { id: "example:iron_plate", count: 1 }
  }
});
const smelting = await Game.registry.registerRecipe({
  id: "example:smelt_beef",
  data: {
    type: "smelting",
    input: { id: "minecraft:beef", aux: -1 },
    result: { id: "minecraft:steak", count: 1 }
  }
});
const particle = await Game.registry.registerParticle({
  id: "example:spark",
  name: "火花",
  data: { lifetimeTicks: 12, size: 0.25, gravity: -0.15, color: { r: 1, g: 0.6, b: 0.1 } }
});
const sound = await Game.registry.registerSound({
  id: "example:machine_hum",
  name: "机器运转",
  data: { files: ["sounds/example/machine_hum.ogg"], volume: 0.8 }
});
const loot = await Game.registry.registerLootTable({
  id: "example:relic_ore_drops",
  data: { pools: [{ rolls: 2, entries: [{ item: "example:iron_plate", weight: 3 }, { empty: true }] }] }
});
await Game.registry.registerBlock({
  id: "example:relic_ore", name: "遗物矿石", texture: "iron_ore",
  hardness: 3, explosionResistance: 5, loot: { table: "example:relic_ore_drops" }
});
const frozen = await Game.registry.materializeCustom("component");
console.log(frozen.kind, frozen.frozen, frozen.revision, frozen.entries.length);
console.log(recipe.id, shapeless.id, smelting.id, particle.id, sound.id, loot.id);
```

自定义方块可在 `loot.table` 中引用已注册掉落表，也可继续使用 `loot.drops` 配置逐项掉落。普通原生方块掉落按池顺序用世界随机数有放回抽取，每次沿用调用方传入的掉落概率。表支持物品、空结果、权重、数量和 aux。自定义 `silkDrop` 可与任一种配置搭配，经验生成沿用原生方块路径。掉落表目前面向自定义方块，Fortune 额外数量由内联 `loot.drops` 提供。

`Game.registry.registerSound` 使用注册 ID 作为声音事件名。活动资源包的 `resources.json` 可在 `resources.sounds` 中将 `sounds/example/machine_hum.ogg` 映射到包内的音频文件。客户端首次播放时加载有效音频，有多个音频时随机选取。客户端脚本可调用 `await Game.ui.playSound("example:machine_hum")`，自定义方块的 `sound` 配置也可通过同一 ID 指定本地或联网方块事件的音效。联网客户端需加载相同模组定义和活动资源包，资源文件随客户端资源包提供。

注册自定义粒子后，可在已连接世界的已加载区块调用 `await Game.world.spawnParticle(worldId, "overworld", "example:spark", { x: 8.5, y: 65, z: 8.5 })`。服务端向支持 `NamespacedCustomParticles` 的相关玩家发送命名空间 ID 和维度，由客户端按本地定义创建粒子。自定义粒子的事件和回执提供 `particleId` 与本地 `worldGeneration`。客户端会按视距和最多 512 个活跃自定义粒子的限制决定是否渲染。显式指定的资源包纹理缺失时该客户端跳过渲染。

### 原生实体配置

自定义实体可选择当前 MobFactory 能构造的全部 36 种非玩家 Mob，沿用其原生 AI、模型、碰撞和自身交互。包括村民、末影人、五种马、Husk/Stray/WitherSkeleton 变体、各原生动物与怪物，以及相机。`base` 复用原生 EntityType 名称映射，复合名称可用紧凑原生拼写或下划线别名，例如 `minecraft:witherskeleton` 与 `minecraft:wither_skeleton`。可另外设置初始名称标签、最大生命值和持久化标志。`Game.entity.get`、`Game.entity.query` 和实体事件返回自定义类型 ID，查询时可用该 ID 精确筛选。

`data.initialAttributes` 按属性精确名称配置新实例的 `{base,current?}`。base 写入原生 default[2]，保留该实例原有 min/max，current 省略时使用新 base 和已有 modifier 的实际计算结果，显式 current 必须落在 modifier 后实际范围内。数值要求有限且可表示为 float，范围或计算错误拒绝该次新建，实体尚未加入世界。原生属性须由基础类型附加，自定义属性可先通过 `registerCustom("attribute",...)` 登记，生成时附加至实例。全部初值预检成功后才赋值。`maxHealth` 与 `initialAttributes["generic.health"]` 同时出现会拒绝登记，避免两处生命值配置互相覆盖。

自定义属性须在引用它的实体定义前完成登记，内容初始化先物化属性，再允许世界生成实体。跨模组引用需要声明对提供者的依赖并让提供者先完成登记。初值只用于新生成，重新载入沿既有 Attributes/ModAttributes 的 Base 与 Current 保存恢复，已保存的伤害、消耗和脚本修改值继续保留。Entity 先恢复自定义属性，再进入 Mob 的原生属性与 ActiveEffects 恢复，Mob 的载入重置只作用原生属性，保留自定义 Current 供随后效果应用。

这些初值属于服务端权威状态。原生 AddEntity/UpdateAttributes 包按原 clientSyncable 只同步属性名、Current 与 min/max 范围，完整 Base 以服务端属性和存档为准。AddEntity 接收端沿原格式以收到的 Current 初始化本地 Base，后续 UpdateAttributes 保留本地既有 Base。generic.attackDamage 与 generic.followRange 原定义不启用客户端同步，仍只在服务端执行相应逻辑。自定义属性沿已协商的扩展包发送完整 defaults/values 和 modifier，客户端缺定义时由目录自动登记，已有同 ID 定义不兼容时断开。clientSyncable=false 的自定义属性留在服务端，persistent=false 的属性不持久化，缺定义的历史存档值保留原 Tag。

```js
// 清单声明 registry.attribute 和 registry.entity，在入口订阅。
events.on("engine.init", async () => {
  await Game.registry.registerCustom("attribute", {
    id: "example:energy", data: { min: 0, default: 20, max: 100 }
  });
  await Game.registry.registerEntity({
    id: "example:porter", name: "搬运者",
    data: {
      base: "minecraft:enderman", maxHealth: 40,
      initialAttributes: {
        "generic.movementSpeed": { base: 0.35 },
        "generic.attackDamage": { base: 9 },
        "example:energy": { base: 60, current: 40 }
      }
    }
  });
});
```

```js
// 服务端内容注册阶段。
await Game.registry.registerEntity({
  id: "example:pack_pig", name: "驮猪",
  data: {
    base: "minecraft:pig", maxHealth: 32, persistent: true,
    appearance: {
      texture: "textures/entity/pack_pig.png", geometry: "geometry.example.pack_pig",
      scale: 1.15, walkAnimationSpeed: 0.9
    }
  }
});

// 世界连接后，在已加载的区块生成。
await Game.entity.spawn({
  worldId, entityId: "example:pack_pig", position: { x: 8, y: 65, z: 8 }
});
```

NBT 与联网实体生成包保留原生基础类型和命名空间 ID，注册顺序可以变化。已有存档即使暂时缺少定义，也能按原有基础类型、名称和生命值恢复，且仍可用自定义 ID 查找。生成新实例需要已注册定义。支持当前实体数据线格式的旧客户端可显示原生基础类型与属性，识别自定义 ID 的脚本接口需要新版引擎。

同一注册入口可使用 `data: { base: "minecraft:villager", maxHealth: 32, persistent: true }` 创建自定义村民，或使用 `base: "minecraft:enderman"` 创建自定义末影人。新实例继续使用原生 Villager/EnderMan 类型，可调用既有交易资料、携带方块等对应实体 API。马、僵尸和骷髅变体在生成、存档重载与客户端生成时保留具体基础变体。

客户端以实体 ID 和基础类型匹配 `appearance`，在资源加载和活动资源包切换时从清单解析主模型纹理。纹理应使用所选模型的 UV 布局，缺少映射或文件时回到原版主模型纹理。`scale` 调整模型渲染大小，碰撞和原生交互继续使用基础实体尺寸。`walkAnimationSpeed` 调整行走相位，其他原版动画沿用基础类型。联机时客户端需安装对应的模组定义和资源包才能显示相同外观。

`appearance.geometry` 从活动资源包的 `mob.models` 选择 `geometry.*` 模型，仍由基础类型的原生模型类驱动动画。猪、牛、羊和苦力怕模型需要 `head`、`body` 与 `leg0`..`leg3`。鸡需要 `head`、`beak`、`comb`、`body`、`leg0`、`leg1`、`wing0`、`wing1`。僵尸和普通骷髅需要 `head`、`body`、`leftArm`、`rightArm`、`leftLeg`、`rightLeg`，并可使用 `hat`。羊可另给 `shearedGeometry`，其他基础类型携带该字段会拒绝注册。其余新增基础类型使用自身的原生模型。附加骨骼只在原版模型类读取时生效，可把装饰立方体放在受原版动画驱动的骨骼中。模型不存在或缺少必需骨骼时使用当前状态的原版模型。

沿用原版猪的模型时，可先在资源包清单的 `resources.models` 中把 `mob.models` 映射到 `models/mobs.json`，并在该文件加入 `{ "geometry.example.pack_pig:geometry.pig": {} }`。注册时引用继承冒号前的 `geometry.example.pack_pig`。

### 新区块地形替换

使用 `registry.custom` 在内容注册阶段登记最多 64 条 `terrain_rule`。每条规则匹配维度、闭合高度区间、源方块与可选源 aux，并写入指定结果。原版和已注册的自定义方块都可引用，源和结果须为无方块实体的类型。

```js
await Game.registry.registerBlock({
  id: "example:copper_ore", name: "铜矿石", texture: "iron_ore",
  hardness: 3, explosionResistance: 5
});
await Game.registry.registerCustom("terrain_rule", {
  id: "example:copper_in_stone",
  data: {
    dimension: "overworld", minY: 8, maxY: 47,
    replace: { id: "minecraft:stone" },
    result: { id: "example:copper_ore" },
    chancePerMillion: 12000
  }
});
```

规则在开世界时解析方块 ID，并在新生成的主世界无限、旧版和平坦区块以及下界区块的基础地形阶段应用。抽样只由世界种子、绝对坐标和规则 ID 决定，规则按 ID 顺序尝试，每个方块采用第一个实际改变方块的规则。受规则修改的区块会由原生保存流程写入存档，已有存档区块直接从存储读取。后续原版矿物、地物与结构修饰仍可改变生成结果。非法规则返回 `TERRAIN_RULE_INVALID`，超过 64 条返回 `TERRAIN_RULE_LIMIT`，找不到引用方块或涉及方块实体时开世界会报告相应的物化错误。

### 具名结构自然生成

`captureStructure` 和 `placeStructure` 使用完整存档式模板。每个格子可带 `blockEntity` typed NBT，保留容器物品、物品自定义 tag、CustomState 与全部 ModData，模板的 `maps` 同时携带完整地图像素和父地图闭包。捕获需要 `world.read`，其他模组资料另需 `world.modData.readAny`。放置需要 `world.write`，模板或覆盖目标含其他模组资料时另需 `world.modData.writeAny`。权限在清单声明后默认授予，缺声明明确拒绝，数据不裁剪。远程客户端缺少完整容器存档资料，因此含 BE 的捕获要求权威服务端，普通方块捕获继续支持 both。

模板内部双箱和静态活塞连接使用相对坐标，放置时重定位，外部连接断开，运动活塞与 MovingBlock 拒绝。地图每次放置分配新 ID 组，同一次放置中相同来源复用同一新 ID，父地图关系同步改写。像素、中心、缩放和地理维度资源语义保留，模板内部展示框装饰重定位，外部实体或锚点装饰断开。

`world.structure.place.before` 的 `structure` 是 `WorldStructureSummary`，包含方块/BE/地图数量、全部地图来源 ID 和目标绝对范围。完整 typed BE、像素和私有 ModData 保留在宿主不可变命令内。预检使用原生 factory/load/save 核对类型和数据，等待事件后重验目标 BE 实例、内容、区块及资源注册。提交会关闭目标打开的容器，同种 BE 替换内容，方块种类改变时保留原生移除、掉落和邻居更新。`after.result` 的 `blockEntitiesInstalled`、`mapsCreated`、`completed` 和 `mismatches` 给出实际结算，中途异常也保留真实部分结果，已发生行为保留。

先通过 `registerCustom("structure", ...)` 登记结构，再用 `structure_generation` 指定自然生成规则。每个新区块按规则 ID 顺序抽样，使用种子和区块坐标确定候选位置，只接受一个实际放置的结构。结构的边界框须完全容纳于单个区块，最多 1024 格，最多登记 32 条自然生成规则。自然生成支持与手动放置相同的完整 BE、容器、ModData、内部连接和地图值，规则所属模组写入其他模组的资料需要声明 `world.modData.writeAny`。

```js
await Game.registry.registerCustom("structure", {
  id: "example:stone_marker",
  data: { blocks: [
    { offset: { x: -1, y: 0, z: 0 }, block: { id: "minecraft:stonebrick" } },
    { offset: { x: 0, y: 0, z: 0 }, block: { id: "minecraft:chest" } },
    { offset: { x: 0, y: 1, z: 0 }, block: { id: "minecraft:stonebrick" } }
  ] }
});
await Game.registry.registerCustom("structure_generation", {
  id: "example:stone_marker_gen",
  data: {
    structure: "example:stone_marker", dimension: "overworld",
    minY: 62, maxY: 64, chancePerMillion: 15000, replace: "air"
  }
});
events.on("world.structure.generate.after", event => {
  console.log(event.ruleId, event.dimensionId, event.chunkPosition,
    event.blocksInstalled, event.blockEntitiesInstalled,
    event.mapsCreated, event.completed, event.error);
});
```

生成器保留结构内部相对位置，把最低格放在 `minY..maxY` 的有效范围。默认 `replace: "air"` 在基础地形的全体目标格均为空气时选中，`"any"` 允许覆盖基础地形。普通方块模板沿既有 worker 路径应用。富模板的 worker 同时记录不可变值计划，原生后处理结束后由游戏线程安装完整模板，此时恢复模板全部格子并覆盖这些格子的原版后处理改动。安装不会等待 Node，也不会进入手动放置的可取消 gate。

待安装或待恢复区块暂不对正常世界读取、实体 tick 和客户端发送开放。安装尝试使用原生后处理区域的非阻塞锁，忙时后续 tick 重试。规则、模板和引用的自定义方块、物品、BE 注册资料需要匹配，缺少模组或定义变化会保留原始计划与进度并报告 `STRUCTURE_GENERATION_DEFINITION_UNAVAILABLE` 或 `STRUCTURE_GENERATION_DEFINITION_CHANGED`。恢复相同定义后可继续，暂停期间不会改用新定义覆盖旧计划。

区块日志与 BE 在同一批存档中保存逐格安装进度和固定地图 ID 映射。中途异常保留已发生效果，后续尝试跳过已完成格子。完成日志继续保留地图备份，重载时仅修复缺失的全局地图记录，已运行的容器内容、地形和地图探索保持当前值。`world.structure.generate.after` 只发送数量、范围与错误摘要，`blocksInstalled` 表示日志已完成格子数，`partialEffects` 表示失败尝试已进入原生写入或创建地图。事件不暴露完整 typed 值或其他模组的 ModData。

### 自定义方块刻

自定义方块可设置 `ticks.random` 参加原版区块随机取样，也可设置 `ticks.scheduled` 在权威放置时加入区块计划刻队列。两种刻都从游戏线程向 Node 异步发送 `block.tick`，载荷提供世界、维度、位置、块 ID、aux、经过的刻类型和当前世界 tick。

```js
await Game.registry.registerBlock({
  id: "example:clock_block", name: "时钟方块", texture: "stone",
  hardness: 2, explosionResistance: 6,
  ticks: { random: true, scheduled: { delay: 20, repeat: true } }
});

events.on("block.tick", event => {
  if (event.block.id === "example:clock_block") {
    console.log(event.kind, event.position, event.block.aux, event.tick);
  }
});
```

`scheduled.delay` 取 1..12000 个游戏 tick，省略 `repeat` 时触发一次。替换或破坏该方块会取消队列中的计划刻。待处理计划随区块保存，加载后到期时处理，重复计划从处理当刻重新计时。通过地形生成直接写入的方块可被随机取样。若需要响应事件修改方块，可再通过普通世界写 API 提交，由宿主在后续 tick 执行。字段或范围非法返回 `BLOCK_TICKS_INVALID`。
- `Game.ui.toast` 与 `Game.ui.playSound` 在客户端使用原版 ToastManager 和 SoundEngine；音效尊重本地音量/静音设置且不会网络广播。toast 和 sound 都支持 before/after gate。服务端 `broadcast`、`showTip`、`showPopup` 与 `showSystemMessage` 通过消息接口向玩家广播或定向发送，使用游戏 UI 队列，不能直接操作 Android View。
- `Game.math` 的 `vec3/distance/clamp/contains` 保持原来的 JavaScript Number 转换和比较行为。新增 `vec3Add/vec3Subtract/vec3Scale/vec3Dot/vec3Cross/vec3Length/vec3Normalize/vec3Floor/vec3Ceil/vec3Round/vec3DistanceSquared` 与 `aabbIntersects/aabbIntersection/aabbUnion/aabbTranslate/aabbExpand/aabbContains/rayAabb` 都在当前 Node isolate 同步计算纯值，不访问游戏对象。新增向量运算要求每个分量都是有限 number，非法输入同步抛 `TypeError`，超出有限范围的运算结果抛 `RangeError`。`vec3Normalize` 对零向量返回零向量。AABB 允许 min 与 max 相等，边界接触视为相交，交集结果可为零厚度盒，无交集返回 `null`。`rayAabb` 使用不要求归一化方向的 slab 测试，未命中返回 `hit:false`，命中返回参数距离、点和进入面法线。`Game.system` 负责 Node 线程异步调度。
- `Java.type/get/getStatic/call/construct/reflect.describe`、`Android.getActivity`、`Android.ui.call`、`Native.game.getBuildInfo()` 和已加载 Native 模组的 `Native.mod(...).call(...)` 已接入 Android/Native 宿主桥。Java 反射描述需要 `java.reflection`，普通 Java 操作需要 `java.call`。Java 对象句柄属于创建它的模组。`Java.mod(targetModId).type()` 优先使用目标 Dex loader。方法和构造器按参数类型匹配首个公开候选项，`JavaCallOptions.thread` 是兼容字段。`Native.game.getBuildInfo()` 需要 `native.call`，返回 ModHost 启动时复制的 gameVersion、apiVersion、nativeAbi 和 androidAbi 字符串快照。
- `Java.implement` 支持公开接口声明的 `void`、`CompletionStage<T>` 和 `CompletableFuture<T>`。Future 立即返回，Node 执行 JS 回调后由 Java 执行器完成。支持的 `T` 为 `Void`、`String`、`Boolean` 和常用装箱数值类型。同步非 `void` 返回、裸 Future 和任意泛型会拒绝注册。取消会丢弃迟到结果，释放代理、模组卸载和宿主关闭会异常完成仍在等待的 Future。
- `Native.mod(modId).call(functionName, ...jsonArgs)` 通过 `mcpe.native.v1` 的模块级 `on_call` 回调调用 Native 代码。Native 代码在同一进程的专用串行执行器运行，参数和返回值为 JSON，返回 JSON 最大 1 MiB；`on_call` 本身同步完成，异步只发生在宿主调用队列。调用方必须声明 `native.call`，目标模组须是自身或依赖闭包中的已加载模组。Native ABI 无逐函数 side 字段，调用只受调用方模组的 `execution.side` 限制。目标不在依赖闭包返回 `NATIVE_MODULE_NOT_DEPENDENCY`，多个目标 Native 模块匹配返回 `NATIVE_MODULE_ID_AMBIGUOUS`。调用不接受 `RequestOptions`，尾随参数都会作为业务参数传给 Native ABI。`Native.game.getBuildInfo()` 返回只含字符串的不可变宿主版本快照。
- `Native.library(libraryId).call(functionName, ...args)` 使用调用方 `libraryDependencies` 中已解析的 `kind: "native"` 条目，并需要 `native.call`。私有库限提供者包调用，跨包调用使用解析选中的共享库。提供者的 `mcpe_mod_query` 返回 `mcpe.native.v1` 函数表，`on_call` 在同一个原生串行执行器上按函数名分派。所有尾随参数组成 JSON 数组，结果上限为 1 MiB。缺少匹配声明返回 `LIBRARY_NOT_DECLARED`，可选库未解析或加载失败返回 `NATIVE_LIBRARY_NOT_LOADED`。
- `Render.submit` 与 `mcpe.render.submit` 在已连接客户端提交 HUD 文本、实心矩形、水平进度条和活动资源包纹理。坐标使用 HUD 逻辑像素，颜色支持 `#RRGGBB` 和 `#RRGGBBAA`，纹理使用包内 `textures/` 相对路径。已校验的批次进入无界队列，HUD 绘制线程先查找批次全部纹理，再按顺序绘制。找不到纹理时整批返回 `RENDER_TEXTURE_NOT_FOUND`。绘制后经 Node 返回 `{ passId, frameId, commandCount }`。服务端调用返回 `CLIENT_ONLY_API`，关闭世界或停止宿主时，未消费请求分别返回 `WORLD_CLOSED` 或 `ENGINE_STOPPING`。
- `Game.ui.showDialog` 与 `mcpe.ui.showDialog` 支持标题、正文和最多两个自定义按钮。打开前可取消，`ui.dialog.show.after` 回报打开结果。玩家选择、返回键或界面移除分别以 `accepted`、`declined` 或 `dismissed` 结束 Promise。关闭世界或停止宿主会拒绝等待中的请求。
- `Runtime.side()` 返回世界的游戏逻辑侧，普通本机开档返回 `server`。`Runtime.hasClientSurface()` 查询当前进程是否有客户端界面，且模组清单允许使用。HUD、客户端 UI 和 Android 调用使用这一区分。

每个函数条目都包含调用线程、异步行为、权限、错误语义和最小用法示例。标记为 planned 的接口只定义稳定数据边界，不能视为当前 APK 已经实现。Java/Android 桥在非 Android 构建返回 `JAVA_MODULE_ANDROID_ONLY`，Java 回调代理仅 Android 构建可用，并要求接口方法返回 void。

`Game.world.setDifficulty(worldId, difficulty)` 已接入服务端游戏线程，需要 `world.write`。它接受 `peaceful`、`easy`、`normal` 或 `hard`，返回 `accepted`、`worldId`、`tick`、`revision`、`executedOn` 和 `authoritative`。客户端调用返回 `SERVER_ONLY_API`，非法难度返回 `INVALID_DIFFICULTY`，世界关闭时返回 `WORLD_CLOSED`。

`Game.world.getDayCycleActive` 读取昼夜循环当前状态，`setDayCycleActive` 通过 `Level::setDayCycleActive` 修改状态并由服务端 `SetTimePacket` 同步。`getSpawnEntities`/`setSpawnEntities` 读取和修改 Level 当前运行期实体生成开关，该开关不持久化。`getNaturalMobSpawning`/`setNaturalMobSpawning` 读取和更新 `LevelData.spawnMobs`，setter 保存世界数据。`getHostileMobSpawning`/`setHostileMobSpawning` 读取与修改 `MobFactory::getSpawnEnemies()` 运行期 flag，不改变难度、不清除已有怪物，也不持久化。上述 setter 以及 `setSpawnPosition` 都是 server-only 并需要 `world.write`，before/after 会派发给所有已加载模组，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝。世界默认出生点持久化到 LevelData；已连接客户端不会立即收到 world-default spawn 更新，新连接通过 `StartGamePacket` 获得新点。出生点 x/z 范围为 ±30000000，y 为 -2048..2048。

OOP 根对象使用 `mcpe.world(...)`、`mcpe.commands`、`mcpe.compute`、`mcpe.system`、`mcpe.registry`、`mcpe.storage`、`mcpe.render` 与 `mcpe.runtime` 创建或访问值句柄。World 包装提供默认游戏模式、ForceGameType、AdventureSettings 与显示名称读写，也提供 `getDayCycleActive/setDayCycleActive`、实体生成开关、`setDifficulty`、`setSpawnPosition`、方块/维度读取、`spawnParticle`、资源方块/物品粒子和服务端 `spawnExperienceOrb`，并复用相应的过程式 API 和 side/权限/event gate。Player 包装提供 `setXpTakeDelay` 与 `openContainerAt`，分别更新服务端经验拾取延迟和请求打开玩家当前维度的原生容器。`mcpe.Commands`、`mcpe.Compute`、`mcpe.System`、`mcpe.Render`、`mcpe.Storage` 和 `mcpe.Runtime` 是 OOP 构造器，与当前 Node 宿主对象相符。过程式 `Render`、`Storage`、`Runtime` 从 `@mcpe/api` 顶层导入或宿主全局对象使用，不挂在 `mcpe` 根对象同名属性上。OOP 代码优先使用已有小写实例入口，避免误把构造器当成过程式 API。

World 句柄自动补入世界 ID。`seed`、`time`、`difficulty`、`spawnPosition`、`weather`、`dimensionInfo` 与 `blockProperties` 分别对应过程式世界 API 的 `getSeed`、`getTime`、`getDifficulty`、`getSpawnPosition`、`getWeather`、`getDimensionInfo` 与 `getBlockProperties`。函数表为每个 World 方法和每个 Compute 方法提供独立签名、执行侧、错误与示例，声明文件的中文 `@param` 包含可选参数和边界。Compute 继承 MathApi 的同一份逐参数契约，`vec3Normalize` 等几何运算同步返回，`multiply` 等数值运算返回 Promise。

`Game.player.get(worldId, playerId?, options?)` 与 `Player.get(options?)` 返回玩家完整实体快照。省略、`null` 或空字符串玩家标识使用当前执行侧的本机玩家，本地集成服通过前端玩家唯一 ID 解析权威 ServerPlayer。`Runtime.currentPlayer()`、`World.player()` 和 `mcpe.player(worldId)` 创建的本机句柄可直接调用 `get()`。专用服务端没有本机玩家时返回 `null`，显式玩家缺失、已移除或 region 不可用也返回 `null`。客户端读取其他玩家以 `PLAYER_TARGET_NOT_LOCAL` 拒绝。

`Storage.compareAndSet(key, expected, replacement)` 和 `mcpe.storage.compareAndSet(...)` 在单个 Storage worker 请求内读取、比较并提交一个键，需要 `storage.write`，允许 both。`expected: undefined` 匹配键缺失，`expected: null` 匹配已保存的 JSON null。`replacement: undefined` 删除键。返回 `{ applied, current: { found, value } }`，`found` 明确区分缺失与 null。对象按字段和值比较，对象字段顺序忽略，数组顺序保留，数字按 JSON 数值比较。比较失败返回实际现值，调用方可据此重新计算并重试。

`Storage.batch(operations)` 和 `mcpe.storage.batch(operations)` 接受结构化 `set`/`remove` 数组，每项可带 `expected`。省略这一属性表示无条件，显式设置为 `undefined` 表示要求缺失。整个批次先校验，全部条件都对批前的同一份文档比较，条件通过后按数组顺序修改并一次提交。任一条件不匹配时返回 `applied: false` 和本次读到的状态。`current` 数组与操作顺序对应，重复键返回该键最终状态，空批次成功返回空数组。文件读写或重命名失败时 Promise 拒绝，原文档保留。

这些请求在入队前复制 JSON 值，所有比较和文件写入在既有单线程 worker 顺序执行。JS 中的计算留在 Node 线程。每个模组继续使用独立命名空间，键最多 512 字节，设置值与预期值分别最多 1 MiB，最终文档最多 4 MiB，操作数与队列均不设数量上限。缺失字段、非法操作和非 JSON 值在提交前拒绝。需要并发条件保护的批量更新可以为相关键提供 `expected`。

```js
const { Storage, mcpe } = require("@mcpe/api");

async function incrementCounter() {
  let expected = undefined;
  for (;;) {
    const next = expected === undefined ? 1 : expected + 1;
    if (!Number.isSafeInteger(next)) throw new Error("COUNTER_OUT_OF_RANGE");
    const result = await Storage.compareAndSet("counter", expected, next);
    if (result.applied) return result.current.value;
    if (!result.current.found) expected = undefined;
    else if (typeof result.current.value === "number" && Number.isSafeInteger(result.current.value)) expected = result.current.value;
    else throw new Error("COUNTER_NOT_INTEGER");
  }
}

const saved = await mcpe.storage.batch([
  { op: "set", key: "settings", value: { sound: true } },
  { op: "set", key: "selection", value: null, expected: undefined },
  { op: "remove", key: "temporary-cache" }
]);
console.log(saved.applied, saved.current);
```

`Game.entity.addAttributeModifier(worldId, entityId, dimensionId, name, modifier)` 与 `removeAttributeModifier(..., modifierId)` 已接入权威服务端，需要 `world.write`。OOP 使用 `Entity.addAttributeModifier(dimensionId, name, modifier)` 和 `Entity.removeAttributeModifier(dimensionId, name, modifierId)`。`modifier` 复用属性快照的六字段 `id/name/amount/operation/operand/serializable`。UUID 使用标准 8-4-4-4-12 格式，大小写归一化，同一属性中已存在相同 UUID 时返回 `ATTRIBUTE_MODIFIER_DUPLICATE_ID`。原生保留哨兵 `70850329-3fcf-41cf-85be-fc3437059cad` 会被拒绝。

`operation` 和 `operand` 都限制为 0..2。operation 0 加值，1 对加值后的基值累加比例，2 按列表顺序乘以 `1 + amount`。operand 0 作用于 min，1 作用于 max，2 作用于 current 的默认基值。修改器添加或删除会从原生三个默认基值重新计算，再把 current 按计算后的 min/max 钳位。amount 转 float 后必须有限，所有中间加法、乘法与倍数都检查非有限结果，失败返回 `ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW`。生命属性另外遵守原生整数转换范围。`serializable` 控制原生属性 NBT 保存，网络同步沿用属性的 clientSyncable 与 dirty 行为。

添加和删除分别触发 `entity.attribute.modifier.add.before/after` 与 `entity.attribute.modifier.remove.before/after`。所有已加载模组可取消，20 个游戏 tick 超时默认拒绝。执行前复核实体实例身份、维度、完整属性旧快照和三个默认基值。成功结果提供 `previous` 与 `current.attribute`，删除不存在的 UUID 成功返回 `removed: false`。普通 `signal/timeoutMs` 不取消已提交请求。

```js
const { Game, Runtime, mcpe, events } = require("@mcpe/api");
if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
events.before("entity.attribute.modifier.add.before", event => {
  if (event.data.modifier.name === "blocked") event.cancel("禁止该修饰器");
});
const [target] = await Game.entity.query(connection.worldId, { limit: 1 });
if (target) {
  const attributes = await Game.entity.getAttributes(connection.worldId, target.id, target.dimensionId);
  const movement = attributes.attributes.find(value => value.name === "generic.movementSpeed");
  if (movement) {
    const id = "fd02f3ce-b10d-4e1f-8d1e-7770b286ea21";
    const added = await Game.entity.addAttributeModifier(connection.worldId, target.id, target.dimensionId,
      movement.name, { id, name: "example.speed", amount: 0.1, operation: 0, operand: 2, serializable: true });
    console.log(added.current.attribute.current);
    const entity = mcpe.world(connection.worldId).entity(target.id);
    const removed = await entity.removeAttributeModifier(target.dimensionId, movement.name, id);
    console.log(removed.removed, removed.current.attribute.current);
  }
}
```

`Game.entity.getEffects(worldId, entityId, dimensionId)`、`addEffect(..., effectId, durationTicks, amplifier, showParticles)` 和 `removeEffect(..., effectId)` 已为非玩家 Mob 与玩家接入服务端效果 API，需要 `world.read` 或 `world.write`。Entity OOP 同名方法省去 worldId/entityId，显式传 dimensionId。Player OOP 的既有参数保持为 `getEffects(options?)`、`addEffect(effectId, durationTicks, amplifier, showParticles, options?)` 与 `removeEffect(effectId, options?)`。

读取复用 `PlayerEffectSnapshot` 字段，包含原版和动态命名空间资源 ID。添加与移除走 `Mob::addEffect/removeEffect`，继续执行原生可应用性判断、等级与持续时间合并、属性和粒子回调、NBT 保存以及对应实体的同步流程。时长沿用现有玩家契约 1..1728000 tick，强度为 0..255。原版可使用整数 1..23，动态效果使用已注册资源 ID。原生物种不接受该效果时返回 `ENTITY_EFFECT_NOT_APPLICABLE`。

写入触发 `entity.effect.add.before/after` 或 `entity.effect.remove.before/after`，所有模组可取消，20 游戏 tick 超时默认拒绝。恢复时复核实体实例、维度、该效果的外部变更代次，以及 duration 相对该 Mob 实际效果 tick 的自然变化。自然递减与到期允许继续，刷新、改变强度或移除后重加使旧请求返回 `EVENT_GATE_STATE_CHANGED`。成功结果中的 `previous` 为门禁开始时的快照，`current.effect` 为原生调用后的快照。合并已有效果时 `added:false`，移除时已不存在或自然到期时 `removed:false`。

```js
const { Game, Runtime, mcpe, events } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");
events.before("entity.effect.add.before", event => {
  if (event.data.amplifier > 3) event.cancel("限制效果强度");
});
const [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:pig", limit: 1 });
if (mob) {
  const before = await Game.entity.getEffects(connection.worldId, mob.id, mob.dimensionId);
  console.log(before.effects);
  const entity = mcpe.world(connection.worldId).entity(mob.id);
  const added = await entity.addEffect(mob.dimensionId, "minecraft:speed", 200, 0, true);
  console.log(added.added, added.current.effect);
  const removed = await Game.entity.removeEffect(connection.worldId, mob.id, mob.dimensionId, "minecraft:speed");
  console.log(removed.removed);
}
```

### 玩家热栏与停止使用物品

`Game.player.getHotbar(worldId, playerId?, options?)` 与 OOP `Player.getHotbar(options?)` 需要 `world.read`，允许 both，客户端只可读取本地玩家。它在游戏线程返回完整 9 项热栏映射：每项 `slot` 是 0..8 热栏索引，`inventorySlot` 是实际链接的物理背包索引。原生 -1 未链接会转换为 `null`；已链接但物理槽为空时保留索引，`item` 为 `null`。物理槽上界以当前 Inventory 容量为准，不能把热栏索引或 0..44 的其他 API 槽范围套用于链接。`selectedItem` 来自 `Player::getSelectedItem()`，在 `selectionSuppressed` 为 true 时返回 null；`slots` 中的原始链接内容不受抑制。结果带 `observedOn/authoritative`，无写入事件，普通 signal/timeoutMs 不取消已入队读取。玩家/背包不存在或热栏索引、链接、数量矛盾分别返回 `PLAYER_NOT_FOUND`、`PLAYER_INVENTORY_UNAVAILABLE`、`HOST_STATE_INCONSISTENT`，客户端指定其他玩家返回 `PLAYER_TARGET_NOT_LOCAL`。

`Game.player.stopUsingItem(worldId, playerId, { dimensionId, signal?, timeoutMs? })` 与 OOP `Player.stopUsingItem(dimensionId, options?)` 是 server-only、需要 `world.write` 的原生使用会话取消。playerId 必须显式非空，OOP 空 ID 句柄返回 `PLAYER_ID_REQUIRED`；dimensionId 支持 overworld、nether 和当前世界已创建的命名空间维度。`signal` 和 `timeoutMs` 为兼容而接收，值不会取消或中断已入队操作，其他未知字段拒绝。宿主只调用 `Player::stopUsingItem()`，清使用物品、计时和使用 flag，不调用 releaseUsingItem/completeUsingItem，因此本请求不会发射弓箭或完成物品消耗；原版地图 aux 回写到相同 carried item 的行为仍保留，变化时发送背包同步。已 idle 也可成功并返回 `stopped:false`。

停止使用通过 `player.itemUse.stop.before/after` 向所有模组广播可取消 gate，任一取消或 20 个游戏 tick 超时即拒绝。恢复时复核宿主与世界代数、玩家唯一 ID/连接、维度、原生使用 session generation、使用物品、carried item 和热栏状态；自然倒计时允许继续，停止后重启相同物品、自然结束或更换槽位会返回 `EVENT_GATE_STATE_CHANGED`。成功结果返回 `previous/current` 的完整会话状态与 `stopped`，其中该会话状态里的 selectedInventorySlot 保留原生 -1 哨兵，与 getHotbar 的 null 约定不同。

```js
const { Game, Runtime, mcpe } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const hotbar = await Game.player.getHotbar(connection.worldId);
console.log(hotbar.selectedSlot, hotbar.selectedInventorySlot, hotbar.selectedItem);
for (const link of hotbar.slots) console.log(link.slot, link.inventorySlot, link.item?.id);
const local = await mcpe.runtime.currentPlayer();
if (local) console.log((await local.getHotbar()).selectionSuppressed);
if (await Runtime.isServer()) {
  const snapshot = await Game.player.get(connection.worldId);
  if (snapshot) {
    const result = await Game.player.stopUsingItem(connection.worldId, snapshot.id, { dimensionId: snapshot.dimensionId });
    console.log(result.stopped, result.previous.remainingTicks, result.current.using);
    const player = mcpe.world(connection.worldId).player(snapshot.id);
    console.log((await player.stopUsingItem(snapshot.dimensionId)).stopped);
  }
}
```

### 附魔运行时定义与成本读取

`Game.registry.getEnchantmentDefinition(resourceId)` 和 `getEnchantmentCosts(resourceId, level)` 在 OOP `mcpe.registry` 上有同名方法。两者均为 server-only，需要 `registry.read` 和活动世界，在游戏线程复核宿主/世界代数后返回值副本，没有写入事件，也不接收 RequestOptions。未注册资源返回 `ENCHANT_NOT_FOUND`，成本查询等级超出定义 minLevel..maxLevel 返回 `ENCHANT_LEVEL_OUT_OF_RANGE`；原始参数类型错误返回 `INVALID_OPERATION_ARGUMENTS`，OOP 先同步校验非空资源 ID，成本等级还必须是 1..32767 整数。

定义快照中的 `numericId` 仅供当前会话诊断，持久化和网络资源引用应使用命名空间 `id`。`name` 是原版附魔的本地化名称或动态定义原样名称，`dataDefined` 区分动态数据定义，`frequency` 是原版权重 1/2/5/10。`primarySlots/secondarySlots` 把 armor/digging 展开为原子槽名；`compatibilityGroup` 只在原版组内或动态组内比较，两类组互不合并。`conflicts` 仅列出本定义显式声明的 ID，不包含全部反向冲突、组关系与原版特殊规则。成本查询调用原生 getMinCost/getMaxCost 虚方法，返回随机附魔的成本区间，不扣玩家经验。动态附魔的 NamespacedEnchantList capability 只确认协议格式支持，不核对两端实际定义或注册表指纹，联机双方须安装相同模组版本及兼容定义。

```js
const { Game, Runtime, mcpe } = require("@mcpe/api");
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
if (!(await Runtime.connection()).worldId) throw new Error("WORLD_NOT_CONNECTED");
const definition = await Game.registry.getEnchantmentDefinition("minecraft:sharpness");
const costs = await Game.registry.getEnchantmentCosts(definition.id, 3);
console.log(definition.name, definition.activation, definition.primarySlots, costs.minCost, costs.maxCost);
console.log(await mcpe.registry.getEnchantmentDefinition("minecraft:sharpness"));
console.log(await mcpe.registry.getEnchantmentCosts("minecraft:sharpness", 1));
```

### 快捷栏链接写入

`Game.player.linkHotbarSlot(worldId, slot, inventorySlot, playerId, options)` 和 `Player.linkHotbarSlot(dimensionId, slot, inventorySlot, options)` 仅限服务端并需要 `world.write`。热栏 `slot` 为 0..8，`inventorySlot` 是可见背包物理槽 9..44，传 `null` 会取消链接。目标物理槽已由其他热栏位置引用时，宿主会交换映射，避免多个热栏位置共用一个物理槽。该操作不改物品堆叠。OOP 玩家句柄须有非空稳定 ID。

所有模组均可参与 `player.hotbar.link.before/after`。Gate 恢复前会复核玩家身份和连接、维度、物品使用会话代数、完整热栏快照及目标物品快照。成功后返回 `changed`、`swappedSlot`、`previous` 与 `current`，并同步背包和手持装备。`options.signal` 和 `options.timeoutMs` 兼容接收但不会中断请求，其他未知字段拒绝。

```js
const { Game, Runtime, mcpe } = require("@mcpe/api");
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const playerSnapshot = await Game.player.get(connection.worldId);
if (playerSnapshot) {
  const result = await Game.player.linkHotbarSlot(
    connection.worldId,
    0,
    12,
    playerSnapshot.id,
    { dimensionId: playerSnapshot.dimensionId }
  );
  console.log(result.changed, result.current.selectedInventorySlot);
  const player = mcpe.world(connection.worldId).player(playerSnapshot.id);
  await player.linkHotbarSlot(playerSnapshot.dimensionId, 0, null);
}
```

### 所有 Entity 的原生自定义属性

`Game.registry.registerCustom("attribute", definition)` 与 `mcpe.registry.registerCustom("attribute", definition)` 使用 `registry.attribute` 权限。定义的 `data` 支持 `min`、`default`、`max`、`clientSyncable`、`persistent` 和 `entityTypes`。三个数值必填，转换为原生 float 后须有限，并满足 `min <= default <= max`。两个布尔值默认 true。`entityTypes` 精确匹配原版命名空间实体类型或自定义实体 ID，省略或空数组表示仅通过运行时方法附加。

```js
const { Game } = require("@mcpe/api");
await Game.registry.registerCustom("attribute", {
  id: "example:energy",
  name: "能量",
  data: {
    min: 0, default: 50, max: 100,
    entityTypes: ["minecraft:player", "minecraft:arrow", "minecraft:item"]
  }
});
```

Entity 持有共用原生属性表，Mob 与 Player 复用同一张表。物品、载具和投射物也可附加属性。现有 `getAttributes/getAttribute/setAttribute/addAttributeModifier/removeAttributeModifier` 同样支持这些实体。内建属性继续使用原生名称，例如 `generic.health`，自定义属性使用命名空间 ID。快照额外提供 `custom` 和 `persistent`。自定义属性写入需要服务端 `world.write`，读取需要 `world.read`。

`attachAttribute` 使用已注册定义创建实例，已有实例返回 `attached:false` 并保留现有值。`removeAttribute` 移除自定义实例及未激活记录，缺失项返回 `removed:false`，内建属性不能移除。持久属性的移除记录会保存，避免世界重载后由 `entityTypes` 自动附加。显式重新附加会解除该记录。

```js
const { Game, events } = require("@mcpe/api");
await Game.registry.registerCustom("attribute", {
  id: "example:energy", data: { min: 0, default: 50, max: 100 }
});
events.once("player.join", async event => {
  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });
  if (target) console.log(await Game.entity.attachAttribute(event.worldId, target.id, target.dimensionId, "example:energy"));
});
```

```js
const { Game, events } = require("@mcpe/api");
await Game.registry.registerCustom("attribute", {
  id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] }
});
events.once("player.join", async event => {
  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });
  if (target) console.log((await Game.entity.removeAttribute(event.worldId, target.id, target.dimensionId, "example:energy")).removed);
});
```

`setAttributeRange` 接受 `{min, default, max}`，保留实际当前值，按现有修饰器重算上下界后裁剪当前值。default 作为后续原生修饰器计算的基值。非法范围、中间计算溢出或原生 delegate 拒绝时保持旧状态。health 的整数转换约束与原生 delegate 单独保留。

```js
const { Game, events } = require("@mcpe/api");
await Game.registry.registerCustom("attribute", {
  id: "example:energy", data: { min: 0, default: 50, max: 100, entityTypes: ["minecraft:player"] }
});
events.once("player.join", async event => {
  const [target] = await Game.entity.query(event.worldId, { type: "minecraft:player", limit: 1 });
  if (target) {
    const result = await Game.entity.setAttributeRange(event.worldId, target.id, target.dimensionId, "example:energy", { min: 0, default: 30, max: 40 });
    console.log(result.previous?.current, result.current.attribute?.current);
  }
});
```

```js
const { mcpe, events } = require("@mcpe/api");
await mcpe.registry.registerCustom("attribute", {
  id: "example:energy", data: { min: 0, default: 50, max: 100 }
});
events.once("player.join", async event => {
  const world = mcpe.world(event.worldId);
  const [target] = await world.queryEntities({ type: "minecraft:player", limit: 1 });
  if (target) {
    const entity = world.entity(target.id);
    console.log(await entity.attachAttribute(target.dimensionId, "example:energy"));
    console.log(await entity.setAttributeRange(target.dimensionId, "example:energy", { min: 0, default: 30, max: 40 }));
    console.log(await entity.removeAttribute(target.dimensionId, "example:energy"));
  }
});
```

三个生命周期方法分别经过 `entity.attribute.attach.before/after`、`entity.attribute.remove.before/after` 和 `entity.attribute.range.set.before/after`。全部模组可取消，20 个游戏 tick 超时默认拒绝。恢复时核对实体实例、维度、属性附加代次、完整旧属性和三个默认基值。相同 ID 属性移除后重加会使旧请求失效。

持久化保存三个默认基值、当前值及可序列化修饰器和 buff。非序列化修饰器在重载时消失，保存的当前值按可恢复范围裁剪。缺失定义或非法存档记录保持未激活并原样保留，恢复有效定义后再次读取存档时重新附加。定义资源沿用原生稳定生命周期，模组停止时隐藏查找，实体和效果引用仍保持有效。

联机使用 `NamespacedAttributes` 能力 bit 15 和 packet 72。服务器先发送可同步属性目录并等待确认，再继续登录。后续发送完整属性状态，包括范围、三个默认基值、当前值和修饰器，空状态表达移除。同步绑定世界、连接会话、实体实例、可见范围代次和修订，客户端不会提交属性状态。离开可见范围后重新进入会建立新副本代次。`clientSyncable:false` 属性保留在服务端，旧属性包过滤自定义项。

### Mob 原生治疗

`Game.entity.heal(worldId, entityId, dimensionId, amount, options?)` 与 OOP `Entity.healMob(dimensionId, amount, options?)` 调用 `Mob::heal(amount)`，只接受非玩家 Mob。OOP 使用 `healMob` 名称以避免与 `Player.heal` 继承冲突。需要服务端 `world.write`。amount 是 1..2147483647 的整数，原生 health delegate 负责实际裁剪或拒绝；API 不直接设置生命值，也不复活实体。目标满血或 delegate 没有增加生命时仍可能成功，回执的 `healed` 为 0。所有模组均可通过 `entity.health.heal.before/after` 观察和取消；异步门禁恢复前复核同一实体、类型、维度、生命属性与生命状态。

```js
const { Game, Runtime, mcpe } = require("@mcpe/api");
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
const connection = await Runtime.connection();
if (!connection.worldId) throw new Error("WORLD_NOT_CONNECTED");
const [mob] = await Game.entity.query(connection.worldId, {
  type: "minecraft:zombie",
  limit: 1
});
if (mob) {
  const result = await Game.entity.heal(connection.worldId, mob.id, mob.dimensionId, 6);
  console.log(result.healed, result.previous.healthValue, result.current.healthValue);
  console.log(await mcpe.world(connection.worldId).entity(mob.id).healMob(mob.dimensionId, 6));
}
```

### Mob 原生伤害

`Game.entity.hurt(worldId, entityId, dimensionId, amount, cause?, options?)` 与 `Entity.hurt(dimensionId, amount, cause?, options?)` 在服务端对非玩家 Mob 调用原生虚函数 `hurt`，需要 `world.write`。amount 沿用玩家接口的 1..1000000 整数范围，cause 复用 `PlayerDamageCause`，省略默认 0 Generic，13 未定义。目标需要存活并位于显式指定的已创建维度。`Player.hurt(amount, cause?, options?)` 使用玩家接口参数。

`options.sourceEntityId` 表示伤害归因实体，例如箭的发射者，`options.damagingEntityId` 表示直接致伤实体，例如箭。提供直接致伤实体时须同时提供归因实体，两者都须在目标的同一维度且仍可用。仅提供归因实体时，原生直接致伤实体与归因实体相同。省略两者时使用原生无实体伤害来源。接口复用原生无敌帧、护甲/附魔/效果、物种特殊行为、受伤与死亡回调。

所有已加载模组可通过 `entity.health.hurt.before/after` 观察与取消。before 完成后，游戏线程重新定位目标和伤害源，复核实例、维度、生命与吸收属性、装备 NBT、效果外部变更代次和原生伤害状态。效果时长与冷却依据各 Mob 的实际 tick 允许自然倒计时和到期，生命/吸收属性或火焰免疫等派生状态因到期发生变化时按旧状态变化拒绝。同状态效果刷新、移除后重加，以及期间发生的伤害或治疗也使旧请求失效。任一模组取消或 20 游戏 tick 超时默认拒绝，游戏线程以异步门禁继续运行。

成功回执的 `hurt` 是具体生物原生虚函数的布尔返回值，`actualDamage` 是 `max(0, 调用前 healthValue - 调用后 healthValue)`，`healthChange` 是调用后减调用前的生命值。狼的原生返回值可以为 false 且已扣血，末影人闪避时可以为 true 且生命值不变。`previous/current` 保留整数生命、实际浮点生命及范围。原生回调令最终生命属性无效时，`current/actualDamage/healthChange` 返回 null。

```js
const { Game, Runtime } = require("@mcpe/api");
const connection = await Runtime.connection();
if (!await Runtime.isServer() || !connection.worldId) throw new Error("SERVER_WORLD_REQUIRED");
const [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });
if (mob) {
  const players = await Game.entity.query(connection.worldId, { type: "minecraft:player", limit: 256 });
  const source = players.find(player => player.dimensionId === mob.dimensionId);
  const options = source ? { sourceEntityId: source.id } : {};
  const result = await Game.entity.hurt(connection.worldId, mob.id, mob.dimensionId, 4, source ? 2 : 0, options);
  console.log(result.hurt, result.actualDamage, result.current?.healthValue);
}
```

```js
const { Runtime, mcpe } = require("@mcpe/api");
if (!await Runtime.isServer()) throw new Error("SERVER_ONLY_API");
const world = await mcpe.runtime.currentWorld();
if (!world) throw new Error("WORLD_NOT_CONNECTED");
const [mob] = await world.queryEntities({ type: "minecraft:zombie", limit: 1 });
if (mob) {
  const result = await world.entity(mob.id).hurt(mob.dimensionId, 2);
  console.log(result.actualDamage, result.previous.healthValue, result.current?.healthValue);
}
```

```js
const { mcpe } = require("@mcpe/api");
mcpe.events.before("entity.health.hurt.before", event => {
  if (event.data.amount > 50) event.cancel("damage-limit");
});
mcpe.events.after("entity.health.hurt.after", event => {
  if (event.data.accepted) console.log(event.data.hurt, event.data.actualDamage);
  else console.log(event.data.reason);
});
```

### 原生护甲物品与受伤状态

`ItemRegistryDefinition.armor` 使用结构化 `ItemArmorDefinition`。`slot` 必须为 `helmet`、`chestplate`、`leggings` 或 `boots`，`defense` 必须是 0..25 整数，`enchantValue` 可选且为 0..32767，`durability` 可选且为 0..32767，省略时沿用物品顶层 `maxDamage`。护甲物品的 `maxStackSize` 物化时强制为 1，省略时自动设为 1，显式设置其他值返回 `ITEM_INVALID_ARMOR`。护甲未知字段或其他非法范围也返回 `ITEM_INVALID_ARMOR`。原生 Item 会参与装备槽校验、伤害吸收、附魔值和耐久路径，运行时总护甲值限制为 25。

对原版 Humanoid 护甲层，`armor.texture` 可覆盖 helmet/chestplate/boots 通用层纹理，`armor.leggingsTexture` 单独覆盖 leggings 层，省略 leggingsTexture 时沿用 texture。任一路径可单独提供，必须是活动资源包中的 InUserPackage 路径，非空且不超过 512 字符，不得含 NUL、`..` 或反斜杠。缺失资源沿用 TextureGroup 默认加载回退。两种路径都省略时不绘制护甲层，但护甲效果、附魔和耐久仍生效。当前纹理层通过标准 Humanoid armor model 绘制，其他非 Humanoid renderer 的护甲显示仍取决于对应渲染路径。

`armor.dyeable` 为可选布尔值，默认 false。设为 true 后，自定义护甲可以通过原版炼药锅染色或清洗，颜色写入原生 `customColor` NBT，Humanoid renderer 通过 `Item::getColor()` 为配置的护甲纹理层着色。未提供纹理路径时仍可保留颜色，但不绘制护甲层；false 或省略时不接受染色并使用白色 tint。类型错误或未知护甲字段返回 `ITEM_INVALID_ARMOR`。

```js
const helmet = await Game.registry.registerItem({
  id: "example:bronze_helmet",
  name: "青铜头盔",
  maxStackSize: 1,
  maxDamage: 220,
  enchantSlots: ["helmet"],
  armor: {
    slot: "helmet",
    defense: 2,
    enchantValue: 12,
    texture: "textures/models/armor/bronze_layer_1.png",
    dyeable: true
  }
});
console.log(helmet.id, helmet.definition.armor);
```

`Game.player.getHurtStatus(worldId, playerId?, options?)` 和 OOP `Player.getHurtStatus(options?)` 需要 `world.read`，返回 `hurtTimeTicks`、`hurtDurationTicks`、`damageCooldownTicks`、`lastDamageAmount`、`healthBeforeLastDamage` 与 `attackTicks` 的原生值副本。客户端只读取当前连接世界的本地玩家，并附带 `observedOn` 与 `authoritative`。

玩家只读接口还包括 `getGameType`、`getChunkRadius`、`getRequestedChunkRadius`、`isWaitingForSpawn`、`getLoadingState`、`getEnchantmentSeed`、`getExperienceReward`、`hasResource`、`isBouncing`、`isHungry`、`isHurt`、`isInTrialMode`、`isInCreativeMode`、`canStartSleepInBed`、`canOpenContainerScreen`、`isHiddenFrom` 和 `canUseCarriedItemWhileMoving`，均使用 `world.read` 并返回身份、执行端、权威状态与 revision。`getGameType` 同时保留原生 numericId、survival/creative/null 模式映射和独立 viewer 标志。`getChunkRadius` 返回 `Player::getChunkRadius()` 原值，不裁剪。`getEnchantmentSeed` 只读取原生种子，不设置种子或消费 RNG，且不能保证客户端与服务端 seed 视角相同。`isBouncing`、`isHungry`、`isHurt`、`isInTrialMode`、`isInCreativeMode`、`canStartSleepInBed` 和 `canUseCarriedItemWhileMoving` 直接使用对应 Player 原生谓词。`isHurt` 表示玩家存活且当前生命低于最大生命。`isHiddenFrom` 解析指定维度 Mob 后调用 `Player::isHiddenFrom`，保留原版特定头盔与 aux 规则；客户端和服务端只反映各自观察视角。

```js
const gameType = await Game.player.getGameType(connection.worldId);
const view = await Game.player.getChunkRadius(connection.worldId);
const enchantSeed = await Game.player.getEnchantmentSeed(connection.worldId);
const bouncing = await Game.player.isBouncing(connection.worldId);
const movementUse = await Game.player.canUseCarriedItemWhileMoving(connection.worldId);
const hungry = await Game.player.isHungry(connection.worldId);
const hurt = await Game.player.isHurt(connection.worldId);
const trial = await Game.player.isInTrialMode(connection.worldId);
console.log(gameType.numericId, gameType.gameMode, gameType.viewer);
console.log(view.chunkRadius, enchantSeed.enchantmentSeed, bouncing.bouncing);
console.log(movementUse.canUseCarriedItemWhileMoving, hungry.hungry, hurt.hurt, trial.inTrialMode);
```

`Game.player.getExperienceReward` 直接读取 `Player::getExperienceReward()` 的死亡经验奖励值，保留原生 `min(7 * level, 100)` 语义，不从等级进度快照重算。`getLoadingState` 只读取 LocalPlayer 客户端 loadingState；其他 Player 类型返回 unavailable/null。`getRequestedChunkRadius` 只读取 ServerPlayer 的请求视距，非 ServerPlayer 返回 `available:false` 和 `requestedChunkRadius:null`，它与 `getChunkRadius` 的有效视距结果分开。`isWaitingForSpawn` 同样只对 ServerPlayer 公开 `mWaitingForSpawn`，其他类型返回 unavailable/null。`canOpenContainerScreen` 直接使用原生虚函数结果，保留骑乘已驯服 Equine 与 containerManager 判定。

`Game.player.hasResource(worldId, resourceId, playerId?, options?)` 与 OOP `Player.hasResource(resourceId, options?)` 查询背包中是否存在命名空间物品资源 ID。resourceId 必须是 namespaced item ID，宿主按 `Item::getResourceId()` 扫描背包副本，支持自定义物品。结果返回 resourceId、hasResource 与玩家身份，不改动背包。

区块视距读取分为 `getChunkRadius` 的当前有效半径、`getRequestedChunkRadius` 的 ServerPlayer 原始请求半径和 `getMaxChunkRadius` 的服务端限幅上限。后两项只对 ServerPlayer 返回 `available:true`；其他 Player 类型返回 `available:false` 和 null。`getViewBlockRadius` 单独读取 LocalPlayer 的原生视距块数，属于客户端表面方法，本地房主的 both 模组自动路由前端。ServerPlayer 区块半径方法保留 both 端的 world.read，客户端限本地玩家，对象缺少对应原生字段时返回 unavailable。

`getLoadingState`、`getPreloadingProgress`、`getJumpRidingScale`、`isAutoJumpEnabled` 和 `getGameModeString` 仅对 LocalPlayer 返回可用值。预加载进度与骑乘跳跃蓄力比例保留原生 float，不夹到 0..1；显示百分比时可由界面另乘以 100。`getGameModeString` 是世界界面的 `flat`、`creative` 或 `survival` 字符串，创造世界使用 Flat 生成器时为 `flat`，与玩家自身的 `getGameType` 不同。`supportsNamespacedContainerData` 读取 ServerPlayer 的协议能力，true 表示原生命名空间容器同步路径会发送 `NamespacedContainerItemPacket`。六个 LocalPlayer 专属读取 getLoadingState、getGameModeString、getPreloadingProgress、getJumpRidingScale、getViewBlockRadius、isAutoJumpEnabled 需要可用客户端表面和 world.read，本地房主的 both 模组自动访问前端。server 清单调用返回 CLIENT_ONLY_API，可先使用 Runtime.hasClientSurface() 查询。ServerPlayer 协议能力读取保留原有 both 端语义。

```js
const world = mcpe.world(connection.worldId);
const player = world.player();
const effective = await player.getChunkRadius();
const requested = await player.getRequestedChunkRadius();
const maximum = await Game.player.getMaxChunkRadius(connection.worldId);
const view = await player.getViewBlockRadius();
const preload = await player.getPreloadingProgress();
const jump = await Game.player.getJumpRidingScale(connection.worldId);
const autoJump = await player.isAutoJumpEnabled();
const mode = await player.getGameModeString();
const containerProtocol = await player.supportsNamespacedContainerData();
console.log(effective.chunkRadius, requested.requestedChunkRadius, maximum.maxChunkRadius);
console.log(view.viewBlockRadius, preload.preloadingProgress, jump.jumpRidingScale);
console.log(autoJump.isAutoJumpEnabled, mode.gameModeString);
console.log(containerProtocol.available, containerProtocol.supportsNamespacedContainerData);
```

`Game.player.isPositionRelevant(worldId, playerId, dimensionId, position, options?)` 与 OOP `Player.isPositionRelevant(dimensionId, position, options?)` 是 server-only 的 `world.read`，必须显式指定玩家。它直接调用 ServerPlayer 的原生位置相关性检查，即玩家区域是否存在该位置的区块；不请求加载区块，也不把它等同于实体跟踪集合。位置为整数方块坐标，x/z 在 ±30000000、y 在 0..127，ServerPlayer 必须仍在世界中且维度匹配。其他 Player 类型返回 `available:false`、`relevant:null`。

```js
const snapshot = await Game.world.snapshot(connection.worldId);
const playerId = snapshot.playerIds[0];
if (playerId) {
  const player = mcpe.world(connection.worldId).player(playerId);
  const state = await player.get();
  if (state) {
    const relevance = await player.isPositionRelevant(state.dimensionId, {
      x: Math.floor(state.position.x),
      y: Math.floor(state.position.y),
      z: Math.floor(state.position.z)
    });
    console.log(relevance.available, relevance.relevant);
  }
}
```

```js
const reward = await Game.player.getExperienceReward(connection.worldId);
const requested = await Game.player.getRequestedChunkRadius(connection.worldId);
const waiting = await Game.player.isWaitingForSpawn(connection.worldId);
const loading = await Game.player.getLoadingState(connection.worldId);
const canOpen = await Game.player.canOpenContainerScreen(connection.worldId);
console.log(reward.experienceReward, requested.available, requested.requestedChunkRadius);
console.log(waiting.available, waiting.isWaitingForSpawn, loading.available, loading.loadingState);
console.log(canOpen.canOpenContainerScreen);
```

`Game.player.isEntityRelevant(worldId, playerId, entityId, dimensionId, options?)` 与 OOP `Player.isEntityRelevant(entityId, dimensionId, options?)` 是 server-only 的跟踪状态读取。只有 ServerPlayer 的 `mTrackedEntities` 路径返回 `available:true` 和 `relevant`，非 ServerPlayer 返回 null，不把原生基类 false 解读为未跟踪。结果的 `entityType` 为原生实体类型名称字符串。

```js
const worldSnapshot = await Game.world.snapshot(connection.worldId);
const [tracked] = await Game.entity.query(connection.worldId, { limit: 1 });
if (worldSnapshot.playerIds[0] && tracked) {
  const relevance = await Game.player.isEntityRelevant(
    connection.worldId,
    worldSnapshot.playerIds[0],
    tracked.id,
    tracked.dimensionId
  );
  console.log(relevance.available, relevance.relevant);
}
```

`Game.player.isHiddenFrom(worldId, playerId, entityId, dimensionId, options?)` 与 OOP `Player.isHiddenFrom(entityId, dimensionId, options?)` 可读取玩家对指定 Mob 的原生隐藏判断。选择当前 Level 本地玩家时，raw 调用必须在第二个参数显式传 `null`；客户端只允许本地玩家。目标按唯一 ID 和显式维度重解析，要求仍为 Mob 且有效。结果保留目标 entityType、dimensionId、执行端和权威标记。

```js
const [mob] = await Game.entity.query(connection.worldId, {
  type: "minecraft:zombie",
  limit: 1
});
const player = await mcpe.runtime.currentPlayer();
if (mob && player) {
  console.log(await Game.player.isHiddenFrom(connection.worldId, null, mob.id, mob.dimensionId));
  console.log(await player.isHiddenFrom(mob.id, mob.dimensionId));
}
```

```js
const status = await Game.player.getHurtStatus(connection.worldId);
console.log(status.hurtTimeTicks, status.lastDamageAmount, status.attackTicks);
```

### 玩家个人重生点写入

Game.player.setRespawnPoint(worldId, playerId, dimensionId, position, options?) 与 OOP Player.setRespawnPoint(dimensionId, position, options?) 是 server-only 的 world.write，需要显式非空玩家 ID。宿主先写原生 respawn 维度，再写位置，保留保存和预加载行为，随后发送 SetSpawnPositionPacket。该原生包只有坐标而没有维度字段。位置 x/z 为整数 ±30000000，y 保留 signed int32，允许负 y 表示原生 hasRespawnPosition=false；实际预加载半径的溢出仍会以 BLOCK_POSITION_OUT_OF_RANGE 拒绝。它不检查床或安全站位、不触发重生/传送，后续死亡、prepareRegion 或重检查仍可能覆盖存储值或回退落点。

player.respawnPoint.set.before/after 以 20 游戏 tick 默认拒绝 gate 复核玩家/连接/代数、旧重生点、睡眠和权限状态。成功回执提供请求 dimensionId/position、spawnPositionSent 及 previous/current；状态中的 dimensionId/playerDimensionId 是原生数字枚举，storedPosition 保留负 y，position 在无个人重生点时为 null，source 标记 personal 或 worldDefault。缺少同步发送器返回 PLAYER_SPAWN_SYNC_UNAVAILABLE。

```js
const snapshot = await Game.world.snapshot(connection.worldId);
const playerId = snapshot.playerIds[0];
if (playerId) {
  const player = mcpe.world(connection.worldId).player(playerId);
  const result = await player.setRespawnPoint("overworld", { x: 12, y: 64, z: -8 });
  console.log(result.current.hasRespawnPosition, result.current.storedPosition);
  console.log(result.spawnPositionSent, result.current.source);
}
```

### 原生释放当前使用物品

Game.player.releaseUsingItem(worldId, playerId, { dimensionId, signal?, timeoutMs? }) 与 OOP Player.releaseUsingItem(dimensionId, options?) 是 server-only 的 world.write，必须显式绑定非空玩家 ID。它经 GameMode::releaseUsingItem 保留创造模式 aux 保护，再调用原生物品释放回调。蓄力弓可能发射箭矢、消耗箭和耐久。玩家已 idle 时成功返回 released:false，不调用 GameMode；stopUsingItem 则只停止使用会话。

player.itemUse.release.before/after 对所有模组派发，before 可取消，20 游戏 tick 超时拒绝。门前复制完整会话、typed NBT、当前手持物品、热栏链接、物理背包、gameType、instabuild 和权限等级。恢复时只允许 remainingTicks 自然减少，其余快照、世界代数和玩家身份变化都拒绝。成功回执含 dimensionId、released、previous/current 和标准执行元数据，并同步 inventory/equipment。缺少 GameMode、装备包发送器或有效热栏映射会分别返回 GAME_MODE_NOT_AVAILABLE、PLAYER_EQUIPMENT_SYNC_UNAVAILABLE、INVENTORY_HOTBAR_MAPPING_INVALID。signal/timeoutMs 只兼容接收，不中断入队动作，未知字段拒绝。

```js
const snapshot = await Game.world.snapshot(connection.worldId);
const playerId = snapshot.playerIds[0];
if (playerId) {
  const player = mcpe.world(connection.worldId).player(playerId);
  const state = await player.get();
  if (state) {
    const result = await player.releaseUsingItem(state.dimensionId);
    console.log(result.released, result.previous.remainingTicks, result.current.using);
  }
}
```

### Mob AI 目标

`Game.entity.setTarget(worldId, entityId, dimensionId, targetEntityId, options?)` 与 OOP `Entity.setTarget(dimensionId, targetEntityId, options?)` 是 server-only、需要 `world.write` 的 Mob AI 目标写入。主体必须是 Mob，非空目标也必须是同维度、在世界中且未移除的 Mob，传 `null` 清除当前目标。`entity.target.set.before/after` gate 会复核主体和目标的原生指针、类型、维度及上一目标，目标变化时返回 `ENTITY_STATE_CHANGED`。

`Game.entity.setPersistenceRequired(worldId, entityId, dimensionId, persistent, options?)` 与 OOP `Entity.setPersistenceRequired(dimensionId, persistent, options?)` 可设置或清除 Mob 的 persistenceRequired 标志。需要 server-only 的 `world.write`，gate 名为 `entity.persistent.set.before/after`。该标志会参与后续 despawn 判断和正常 NBT 存档，不表示立即写盘。恢复执行时会核对实体 ID、类型、维度、原生身份和当前值。

`Game.entity.setLeashHolder(worldId, entityId, dimensionId, holderEntityId, options?)` 与 OOP `Entity.setLeashHolder(dimensionId, holderEntityId, options?)` 只作用于可拴绳 Mob。holder 只能是同维度在线 Player 或 LeashKnot。传 null 解除拴绳，默认不掉 lead；`options.dropItem: true` 调用原生掉绳行为。目标已被其他 holder 拴住时返回 `ENTITY_ALREADY_LEASHED`，需先解除。`entity.leashHolder.set.before/after` gate 复核主体和 holder 身份、类型、维度及旧状态。对 fence knot 默认解除会清 Mob 的 leash data 并保留空 knot；dropItem 为 true 时采用原生清理与掉落行为。

`Game.entity.setOwner(worldId, entityId, dimensionId, ownerPlayerId, options?)` 与 OOP `Entity.setOwner(dimensionId, ownerPlayerId, options?)` 只作用于 TamableAnimal，owner 必须是同维度在线 Player。可更换主人，不接受 null 清除。宿主调用原生多态 `TamableAnimal::setOwner`，因此保留物种覆写副作用，不额外触发 TameSuccess telemetry 或粒子，也不主动设置 persistenceRequired。`entity.owner.set.before/after` 会在异步恢复前复核主体、旧主人和新主人身份、类型及维度。

```js
const [wolf] = await Game.entity.query(connection.worldId, {
  type: "minecraft:wolf",
  limit: 1
});
const owner = await Game.player.get(connection.worldId);
if (wolf && owner) {
  const result = await Game.entity.setOwner(
    connection.worldId,
    wolf.id,
    wolf.dimensionId,
    owner.id
  );
  console.log(result.current.isTame, result.current.ownerEntityId);
}
```

### Mob 装备槽

`Game.entity.getEquipment(worldId, entityId, dimensionId, options?)` 与 OOP `Entity.getEquipment(dimensionId, options?)` 是 server-only 的 `world.read` 快照，适用于非玩家 Mob。五个槽位分别为 hand、helmet、chestplate、leggings、boots，`slotIndices` 保留 hand 0 和原生 ArmorSlot 编号，输出也提供 hand/carriedItem/armor 别名。非 Humanoid Mob 仍使用同一对象结构，原生虚拟 getter 没有装备时对应值为 null。Player 被此 API 排除。

`Game.entity.setEquipmentSlot(worldId, entityId, dimensionId, slot, item, options?)` 与 OOP 同名方法只写 HumanoidMonster，slot 为 hand、helmet、chestplate、leggings、boots，item 可传 null 清空。护甲物品须匹配原生 wearable 槽位，数量不可超过物品原生最大堆叠数。所有已加载模组可通过 `entity.equipment.slot.set.before/after` 取消或观察，恢复前会复核完整装备快照、实体身份/类型/维度和物品定义。成功后向观察者发原版 MobEquipmentPacket 或 MobArmorEquipmentPacket。

`Game.entity.setAirSupply(worldId, entityId, dimensionId, airSupply, options?)` 与 OOP `Entity.setAirSupply(dimensionId, airSupply, options?)` 是 server-only 的实体写入，允许 `-32768..32767` 有符号整数。宿主同时写入 Entity::airSupply、实体同步数据 index 1 和 NBT Air short，Mob 的脏实体数据沿原生 packet 路径同步。`entity.airSupply.set.before/after` gate 恢复时复核主体身份、类型、维度和旧 airSupply，不追算等待期间自然呼吸变化，变化时返回 `ENTITY_STATE_CHANGED`。

`Game.entity.setSitting(worldId, entityId, dimensionId, sitting, options?)` 与 OOP `Entity.setSitting(dimensionId, sitting, options?)` 只作用于具有原生 SitGoal 的 TamableAnimal。宿主调用多态 `TamableAnimal::setSitting`，同步 SitGoal 的 `wantToSit` 和实体数据标志。没有 SitGoal 的动物返回 `UNSUPPORTED_SIT_GOAL`，before/after 事件名为 `entity.sitting.set.before/after`。

```js
const [wolf] = await Game.entity.query(connection.worldId, { type: "minecraft:wolf", limit: 1 });
if (wolf) {
  const result = await Game.entity.setSitting(connection.worldId, wolf.id, wolf.dimensionId, true);
  console.log(result.current.sitting);
  await mcpe.world(connection.worldId).entity(wolf.id).setSitting(wolf.dimensionId, false);
}
```

```js
const [mob] = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });
if (mob) {
  const result = await Game.entity.setAirSupply(connection.worldId, mob.id, mob.dimensionId, -20);
  console.log(result.current.airSupply);
  await mcpe.world(connection.worldId).entity(mob.id).setAirSupply(mob.dimensionId, 300);
}
```

```js
const [mob] = await Game.entity.query(connection.worldId, {
  type: "minecraft:zombie",
  limit: 1
});
if (mob) {
  const before = await Game.entity.getEquipment(connection.worldId, mob.id, mob.dimensionId);
  const result = await Game.entity.setEquipmentSlot(
    connection.worldId,
    mob.id,
    mob.dimensionId,
    "helmet",
    { id: "minecraft:iron_helmet", count: 1 }
  );
  console.log(before.equipment.slots, result.current.equipment.slots);
  await mcpe.world(connection.worldId).entity(mob.id).setEquipmentSlot(
    mob.dimensionId,
    "hand",
    null
  );
}
```

```js
const [wolf] = await Game.entity.query(connection.worldId, {
  type: "minecraft:wolf",
  limit: 1
});
if (wolf) {
  const [knot] = await Game.entity.query(connection.worldId, {
    type: "minecraft:leash_knot",
    limit: 1
  });
  if (knot) {
    await Game.entity.setLeashHolder(
      connection.worldId,
      wolf.id,
      wolf.dimensionId,
      knot.id
    );
    await Game.entity.setLeashHolder(
      connection.worldId,
      wolf.id,
      wolf.dimensionId,
      null,
      { dropItem: true }
    );
  }
}
```

```js
const mobs = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 1 });
if (mobs[0]) {
  const result = await Game.entity.setPersistenceRequired(
    connection.worldId,
    mobs[0].id,
    mobs[0].dimensionId,
    true
  );
  console.log(result.current.persistent);
}
```

```js
const mobs = await Game.entity.query(connection.worldId, { type: "minecraft:zombie", limit: 2 });
if (mobs.length === 2) {
  await Game.entity.setTarget(connection.worldId, mobs[0].id, mobs[0].dimensionId, mobs[1].id);
  await mcpe.world(connection.worldId).entity(mobs[0].id).setTarget(mobs[0].dimensionId, null);
}
```

### 原生工具物品

`ItemRegistryDefinition.tool` 使用 `ItemToolDefinition`，六个字段全部可选。空 tool 保留基础 Item 默认行为；单独设置工具配置不会自动设置 handEquipped、enchantSlots、enchantValue、maxDamage 或 maxStackSize。注册仍要求 server side、`registry.item`，且须在注册表冻结前执行。

| 字段 | 范围与默认值 | 实际原生行为 |
| --- | --- | --- |
| attackDamage | 0..2147483647 整数，默认 0 | Item::getAttackDamage 基础值，后续战斗与附魔规则继续生效 |
| defaultDestroySpeed | 可表示为有限正 float，默认 1 | 未在覆盖表中指定的方块挖掘速度 |
| destroySpeeds | 小写命名空间方块 ID 到有限正 float 的表，默认空 | 按具体方块覆盖默认速度，并乘原版效率附魔系数，溢出饱和到 float 最大值 |
| harvestBlocks | 无重复的方块资源 ID 数组，默认空 | 对列出的方块允许 canDestroySpecial 判定，其他掉落规则仍生效 |
| attackDurabilityCost | 0..32767 整数，默认 2 | hurtEnemy 路径耐久消耗，原版耐久与附魔规则继续生效 |
| miningDurabilityCost | 0..32767 整数，默认 2 | mineBlock 路径耐久消耗，原版耐久与附魔规则继续生效 |

工具的资源 ID 仅允许一个冒号分隔的 namespace/path，两部分只含小写字母、数字、下划线、句点、连字符。未知字段、错误类型/范围、无效 ID 或重复 harvestBlocks 返回 `ITEM_INVALID_TOOL`。引用方块在物品物化阶段解析，不存在时返回 `ITEM_TOOL_BLOCK_NOT_FOUND` 并中止开世界；设置速度不会隐式授予特殊采集能力。下面示例只引用原版 stone，无需额外注册方块。OOP 可把调用替换为 `mcpe.registry.registerItem`，行为与权限相同。

```js
const { Game, Runtime } = require("@mcpe/api");
// 在注册阶段执行，mod.json.id 为 example，声明 registry.item。
if (await Runtime.side() !== "server") throw new Error("SERVER_ONLY_API");
const pickaxe = await Game.registry.registerItem({
  id: "example:multi_pickaxe", name: "多用途镐",
  maxStackSize: 1, maxDamage: 800, handEquipped: true, category: "tools",
  enchantSlots: ["pickaxe"], enchantValue: 14,
  tool: {
    attackDamage: 6, defaultDestroySpeed: 1,
    destroySpeeds: { "minecraft:stone": 8 },
    harvestBlocks: ["minecraft:stone"],
    attackDurabilityCost: 2, miningDurabilityCost: 1
  }
});
console.log(pickaxe.id, pickaxe.definition.tool);
```

## GitHub Pages

静态页面按系统分类浏览函数表，支持对函数标识、签名、中文说明、线程、适用端和状态进行搜索，并可按适用端或 planned 状态筛选。每个函数详情都提供可复制的调用示例，页面无需构建步骤或外部运行时依赖。

仓库管理员需要在 Settings > Pages > Build and deployment 中选择 GitHub Actions 作为来源。工作流会在 main 分支的 site/ 内容变更时发布，也可以从 Actions 页面手动运行。

默认地址形如：

~~~text
https://taole-si.github.io/mcpe-api/
~~~

实际地址以仓库 Pages 设置显示的地址为准。仓库不保存个人访问令牌，部署使用 GitHub Pages 的工作流权限。

## 系统边界

函数表按世界、实体、玩家、指令、注册、UI、方块实体、计算、渲染和存储划分。世界、实体、玩家、方块实体和指令写入都排入游戏线程，并在世界代数或实体代数校验后于 tick 边界执行。`Game.ui.toast`、`Game.ui.playSound`、消息广播/定向发送以及 `Render.submit` 的 HUD 绘制操作已接入；`Android.ui.call` 排入 Android UI 线程。纯计算只接收值副本，不能直接读取游戏对象。所有跨线程结果都以 Promise 或完成事件回到 Node 线程。普通宿主调用不会消费 `RequestOptions.signal/timeoutMs`，世界关闭、模组卸载或宿主停止会按生命周期错误结束在途请求。

当前宿主已接入实体属性读取与写入。`Game.entity.getAttributes`、`getAttribute` 和 `setAttribute` 读取或写入所有 Entity 共用的 BaseAttributeMap，返回属性值与修改器快照，写入要求 finite 且处于 min/max 范围，并经过 `entity.attribute.set.before/after` gate。当前宿主已接入世界 snapshot/getTime/getDifficulty/getSpawnPosition/getWeather/getSeed/getBlock/getDayCycleActive/getSpawnEntities/getNaturalMobSpawning/getHostileMobSpawning 读取、世界命令批次写入、`setTime`、`setDifficulty`、`setSpawnPosition`、`setDayCycleActive`、`setSpawnEntities`、`setNaturalMobSpawning`、`setHostileMobSpawning` 与世界级 `setWeather` 写入。世界默认出生点持久化至 LevelData，但不会即时推送到已连接客户端；昼夜循环通过 SetTimePacket 同步；spawnEntities 和 hostileMobSpawning 是运行期状态，不持久化；naturalMobSpawning 更新并保存 LevelData.spawnMobs。各可取消 before/after gate 广播给所有已加载模组，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝。模组 API 写入事件根部提供 `sourceModId`，网络玩家动作事件没有该字段。`setWeather` 由游戏线程更新世界级 LevelData 并广播 Start/Stop 天气事件，支持独立 rain/lightning 强度和时长，结果及 after 事件返回写后快照。`Game.world.enqueue` 支持 setBlock、spawnEntity、sendMessage 及单条 removeEntity/teleportEntity 命令。天气、维度元数据和世界种子读取需要 `world.read`，均在游戏线程返回值副本，`getSeed` 来源为 `Level::getSeed()`，维度不存在时返回 `DIMENSION_NOT_FOUND`。snapshot 返回 `observedOn` 和 `authoritative`，时间、难度、天气和新增世界写入返回 `executedOn` 与 `authoritative`。实体 get/query/spawn/remove/teleport/setNameTag/setNameTagVisible/setSneaking/setSprinting/setInvisible/setCanPickUpLoot/markPersistent/setJumping/setOnFire、玩家 get/getPosition/getInventory/getArmor/getExperience/getVitals/getEffects/getSleepStatus/getProfile/getRespawnPoint/getItemUseStatus/getAbilities/addExperience/addLevels/setHealth/setGameType/setVitals/addEffect/removeEffect/setAbilities/selectHotbarSlot/sendMessage/teleport、结构化 `command.execute` 与 `command.register`、生命周期事件、方块实体 get/NBT 快照/set、Storage worker 和 Compute worker 也已接入。注册表可动态创建方块、BlockItem 和数据物品对象，并提供状态效果、工作台配方、熔炉配方、流体、附魔、实体及任意扩展类型的命名空间 JSON 定义接口。动态状态效果支持资源 ID、属性修改器、NBT 和兼容客户端同步。资源初始化时动态效果先于 Item/FoodItemComponent 物化，使已注册自定义效果可被食物组件引用。已登记的状态效果、配方、流体和自定义方块掉落表都有原生运行时适配。UI 通知、音效、对话框、消息广播与定向发送，以及 HUD 单帧/持久层和世界线框绘制均已有适配；各方法的参数与执行边界按函数表说明。客户端/服务端 side 路由已接入，客户端本地结果不代表远程服务端权威写入确认。

依赖图以 `modId` 为唯一节点，硬依赖缺失或版本冲突阻止消费者，可选依赖缺失只警告，软加载顺序环会移除优先级最低的软边。库解析会记录提供者选择和加载顺序，`Runtime.resolveLibrary()` 返回该选择的元数据。宿主将已选中的 Native 库暂存并加载，再启动 JavaScript 入口。必需 Native 库加载失败时跳过对应消费者启动。JS 库导入器已按消费者 VM context 隔离模块缓存，并按依赖图解析私有库与声明的共享库。Dex 共享库通过 Java.library(id).type(name) 解析到选定加载器。共享 Native/Dex 声明必须匹配精确版本、ABI 与 soname，不兼容时阻止冲突提供者或消费者。完整解析细节见引擎仓库中的 [`docs/MOD_DEPENDENCIES.md`](https://github.com/TaoLe-si/mcpe/blob/main/docs/MOD_DEPENDENCIES.md)。

## 原生寻路、计划刻与电路

`Game.entity.getControls/setLookTarget/setMoveTarget/requestJump` 及 Entity 同名方法开放原生朝向、直接移动和跳跃控制器。非玩家 Mob 使用显式维度，在游戏线程读取值副本，写入经异步可取消回调。朝向目标接收每次控制 tick 的水平与俯仰最大角度，直接移动接收速度倍率，跳跃请求由 JumpControl 消费。返回 queued=true 确认请求进入原生控制器，后续动作由原生 AI、地形和物理条件决定。

本地集成服务端和客户端共用一个 ModHost、Node isolate、依赖图与模组上下文。`execution.side="both"` 的模组默认使用服务端权威世界，UI、渲染及本机 LocalPlayer 表面方法自动路由到客户端。显式 client 模组的世界方法使用客户端视图。`Runtime.side()` 报告模组默认执行端，`Runtime.hasClientSurface()` 判断本机界面是否可用。回环连接报告 local 和 server authority，世界生命周期与回调超时时钟由服务端统一推进。

`Game.entity.getNavigation/navigateTo/stopNavigation/configureNavigation` 与默认顶层 `Entity` 的同名方法已经接到服务端原生 Mob 寻路器。调用显式提供实体当前维度，支持内建及已创建的自定义维度。状态返回路径节点、当前节点索引、避水/避阳/门/上浮选项与蜘蛛类攀爬备用目标。写入经异步可取消 before 与实际 after，并复核实体实例、寻路器和旧路线。原生 AI 可以在后续 tick 重新发起寻路，navigateTo 的 started 只表示路线或攀爬目标已被原生接受。

`Game.world.getBlockTickSchedule/scheduleBlockTick/cancelBlockTicks` 及 World 同名方法读写真实区块计划刻。读接口返回按时间排序的 dueTicks，时间采用十进制字符串保留 64 位精度。新增延迟从 before 获准的实际提交时开始计算，取消操作比较旧计划列表后才删除。任何已加载的有效非空气方块均可使用计划刻，其执行行为由原生方块类型处理。

`Game.world.getCircuitState/setCircuitStrength` 及 World 同名方法读写现有原生电路组件。生产者的 pendingStrength 表示下一次原生求值待应用值，strength 表示当前实际值，写入结果同时提供 requestedStrength。组件身份、旧状态和区块在可取消回调后再次核对，后续原生电路计算仍能更新强度。

`Game.entity.setCreeperPowered(worldId, entityId, dimensionId, powered)` 和 OOP `Entity.setCreeperPowered` 已接入原生Creeper充能标志的设置与清除。服务端需要world.write，通过entity.creeper.powered.set.before/after保存并重验完整点燃/膨胀/充能状态，成功立即同步metadata并报告实际changed/current，原值相同返回changed=false。原生充能爆炸的2倍强度继续由原生流程计算，函数表分别提供过程式、OOP与事件示例。

`Game.entity.setExplosionFuseTicks(worldId, entityId, dimensionId, ticks)` 与 OOP 同名方法控制TNT和TNT矿车的实际剩余引信。ticks接受0..2147483647整数，null解除点燃并停止倒计时，0在下一原生tick起爆，重新prime按保留的原生初始时长开始。服务端需要world.write，经过可取消的entity.explosion.fuse.set.before/after与自然计时/变更代次复核。完整整数写入Fuse/FuseLength NBT，兼容旧byte。已协商bit16客户端在首次追踪与状态变化时接收packet73同步，旧端自定义引信视觉可能不同。矿车新点燃沿用原生声音与免火，解除恢复点燃前免火状态。函数表分别提供过程式、OOP和事件示例。

`Game.entity.primeExplosion(worldId, entityId, dimensionId)` 与 OOP `Entity.primeExplosion(dimensionId)` 已接入 TNT、TNT矿车和 Creeper 原生点燃流程，支持这些原生基础类型的自定义实体。服务端需要 `world.write`，通过可取消的 `entity.explosion.prime.before/after` 门禁。等待期间自然倒计时和 Creeper AI膨胀允许继续，实例/组件、点燃代次、配置、维度或区块变化会拒绝。已点燃请求成功返回 changed=false，保留当前剩余时长。EntitySnapshot.explosion 与 current 报告实际引信/膨胀状态，Creeper 的 primed 表示强制点燃，AI膨胀与充能另有字段。过程式、OOP及事件各有独立中文示例。

`Game.entity.extinguish(worldId, entityId, dimensionId)` 和 OOP `Entity.extinguish(dimensionId)` 已接入原生熄灭，支持活动 Entity 及玩家，需要服务端 `world.write`。可取消的 `entity.fire.extinguish.before` 保存燃烧状态，20 游戏 tick 超时拒绝。恢复时复核实例、维度、区块及独立火状态变更代次，普通或免火实体的合法自然倒计时允许继续，重新点燃、环境熄灭和载入重置会拒绝。成功清零原生火计时与同步燃烧标志，返回实际 `changed` 和 `current`。`EntitySnapshot.remainingFireTicks` 提供原始有符号计数，客户端副本只反映同步燃烧标志，精确剩余时间来自服务端快照。函数表为过程式、OOP 和事件分别提供示例。

`Game.entity.bindLeashToFence(worldId, entityId, dimensionId, position)` 与 OOP 同名方法已接入原生围栏拴绳，支持可拴绳非玩家Mob从已有holder迁移并创建或复用knot。服务端需要world.write，通过entity.leash.fence.bind.before/after复核完整双向拴绳/骑乘关系、实体实例、维度、区块与围栏。原生knot查找、创建失败保留holder与旧Pos存档anchor恢复均已修复。创建knot后还会复核旧关系，真实创建后再拒绝时after报告createdKnot=true与knotEntityId，成功结果包含实际changed/current。原生距离牵引和过远断绳继续运行，函数表提供过程式、OOP和事件各自示例。

## 本地预览

在仓库根目录启动任意静态文件服务器，并把站点根目录设置为 site。页面不依赖 Node 构建步骤。

安装开发依赖后，`npm run check` 对每条示例执行严格 TypeScript 语义检查，`npm run check:site` 检查搜索、分类、执行侧、接入状态和取消说明的实际工具函数。后者直接运行静态数据和过滤代码，不依赖浏览器或截图。
