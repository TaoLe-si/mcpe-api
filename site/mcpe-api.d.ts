declare module "@mcpe/bridge" {
  /** 当前世界的稳定标识。世界关闭后不得继续使用旧标识发起写入。 */
  export type WorldId = string;
  /** 当前模组的稳定标识，与 mod.json 的 id 一致。 */
  export type ModId = string;
  /** 清单声明的模组执行范围。未声明时按 both 兼容处理。当前只约束活动世界中的 bridge 调用，不表示启动阶段的代码隔离。 */
  export type ExecutionSide = "server" | "client" | "both";
  /** 当前调用的默认世界执行侧。本地房主的 both 模组为 server，明确 client 模组为 client，无活动世界时为 none。 */
  export type RuntimeSide = "server" | "client" | "none";
  /** 连接种类由世界与集成服务端绑定确定，本机直接托管及同进程集成服务端均为 local，独立远端连接为 remote。 */
  export type WorldConnectionKind = "none" | "local" | "remote";
  /** 当前脚本实例与世界连接的值快照。 */
  export interface RuntimeConnection {
    /** 是否存在可用世界连接。 */
    readonly connected: boolean;
    /** 当前连接世界标识。未连接时省略。 */
    readonly worldId?: WorldId;
    /** 本机直接托管或绑定同进程集成服务端时为 local，独立远端连接时为 remote，未连接时为 none。 */
    readonly kind: WorldConnectionKind;
    /** 连接世界的权威执行端，已连接时通常为 server。 */
    readonly authority?: RuntimeSide;
  }

  /** 稳定的服务端/客户端边界错误码。 */
  export type SideErrorCode =
    | "SERVER_ONLY_API"
    | "CLIENT_ONLY_API"
    | "WORLD_NOT_CONNECTED"
    | "REMOTE_SERVER_REJECTED"
    | "EXECUTION_SIDE_MISMATCH";

  /** Runtime.checkCapability 的详细结果。 */
  export interface CapabilityCheck {
    /** 被检查的能力名称。 */
    readonly name: string;
    /** 当前实例实际运行的一端。 */
    readonly side: RuntimeSide;
    /** 清单是否声明该能力。 */
    readonly declared: boolean;
    /** 当前执行端是否符合该能力的 side 限制。 */
    readonly sideAllowed: boolean;
    /** 需要世界连接的能力是否具有可用连接。 */
    readonly connected: boolean;
    /** 当前宿主和连接状态是否支持该能力。 */
    readonly supported: boolean;
    /** 最终是否可以调用。Java 桥的 fs.read/fs.write/network.connect/process.spawn 在缺少 java.call 时为 denied，declared 与 supported 保留各自含义。 */
    readonly state: CapabilityState;
  }
  /** 依赖库的稳定标识。私有库不可通过此标识跨模组访问。 */
  export type LibraryId = string;

  /** 可安全跨线程传输并由宿主 JSON 序列化的值。 */
  export type JsonValue =
    | null
    | boolean
    | number
    | string
    | readonly JsonValue[]
    | { readonly [key: string]: JsonValue };

  /** 当前引擎计划中的类型化 NBT 标量与容器标签名，不包括 End；List 元素也不能是 List。 */
  export type NbtTagType =
    | "byte"
    | "short"
    | "int"
    | "int64"
    | "float"
    | "double"
    | "string"
    | "byteArray"
    | "intArray"
    | "list"
    | "compound";

  /** List 的单一元素标签类型。不支持嵌套 List 标签类型。 */
  export type NbtListElementType = Exclude<NbtTagType, "list">;

  /** NBT 字段名的原始字节。每项为 0..255，用于完整保留含 NUL 或无效 UTF-8 的名称。 */
  export interface NbtCompoundEntry {
    /** 字段名的原始字节，包含 NUL 时也完整保留。 */
    readonly name: readonly number[];
    /** 当前字段的显式标签和值。 */
    readonly value: TypedNbtValue;
  }

  /** Compound 常规字段映射或显式字节名称条目。读取 encoding 后可区分两种 value 形状。 */
  export type TypedNbtCompound =
    | { readonly type: "compound"; readonly encoding?: never; readonly value: Readonly<Record<string, TypedNbtValue>> }
    | { readonly type: "compound"; readonly encoding: "entries"; readonly value: readonly NbtCompoundEntry[] };

  /** 显式标签类型和值。bytes 保留任意文本字节，ieee754le 保留有限浮点数的位模式，entries 保留任意 Compound 字段名。普通 JSON 表示能精确往返时沿用原形状。 */
  export type TypedNbtValue =
    | { readonly type: "byte"; readonly value: number }
    | { readonly type: "short"; readonly value: number }
    | { readonly type: "int"; readonly value: number }
    | { readonly type: "int64"; readonly value: string }
    | { readonly type: "float"; readonly encoding?: never; readonly value: number }
    | { readonly type: "double"; readonly encoding?: never; readonly value: number }
    | { readonly type: "float" | "double"; readonly encoding: "ieee754le"; readonly value: readonly number[] }
    | { readonly type: "string"; readonly encoding?: never; readonly value: string }
    | { readonly type: "string"; readonly encoding: "bytes"; readonly value: readonly number[] }
    | { readonly type: "byteArray"; readonly value: readonly number[] }
    | { readonly type: "intArray"; readonly value: readonly number[] }
    | TypedNbtCompound
    | {
        readonly type: "list";
        readonly elementType: NbtListElementType;
        readonly value: readonly TypedNbtValue[];
      };

  /** 用户数据根值必须为 Compound；所有子值和数组/list 元素都显式带 NBT 标签类型。 */
  export type ItemUserData = TypedNbtCompound;

  /** 命名空间资源 ID，例如 minecraft:apple 或 example:magic_apple。 */
  export type ItemIdentifier = `${string}:${string}`;
  /** 已注册生物群系的稳定命名空间标识，如 minecraft:plains 或 example:glacial_valley。 */
  export type BiomeIdentifier = `${string}:${string}`;
  /** 命名空间方块资源 ID；工具引用限定 namespace/path 都只含小写字母、数字、下划线、句点或连字符。 */
  export type BlockIdentifier = ItemIdentifier;
  /** 命名空间附魔资源 ID，例如 minecraft:sharpness 或 example:momentum。 */
  export type EnchantmentIdentifier = ItemIdentifier;
  /** 状态效果可使用原版整数 ID 或命名空间资源 ID。自定义效果推荐使用资源 ID。 */
  export type EffectIdentifier = number | ItemIdentifier;
  /** 可由 HumanoidMonster 读写的装备槽。 */
  export type EntityEquipmentSlot = "hand" | "helmet" | "chestplate" | "leggings" | "boots";
  /** 可由 setGameType 设置的 MCPE 0.15.10 玩家游戏类型。 */
  export type PlayerGameType = 0 | 1 | 2 | 3;
  /** 原版 Player::startSleepInBed 返回的 BedSleepingResult 数值。 */
  export type BedSleepingResultCode = 0 | 1 | 2 | 3 | 4 | 5;

  /** 向游戏提交物品时使用的值对象。原版物品使用 minecraft 命名空间；自定义 ID 依赖兼容引擎加载并成功实例化对应定义。 */
  export interface ItemDescriptor {
    /** 命名空间物品 ID。字符串长度受请求 JSON 资源限制约束，不使用固定数字 ID 上限。 */
    readonly id: ItemIdentifier;
    /** 堆叠数量。省略时为 1；必须是正的 JavaScript 安全整数。 */
    readonly count?: number;
    /** 旧版物品辅助值，范围为有符号 16 位整数。 */
    readonly aux?: number;
    /** 可逆类型化 NBT compound。 */
    readonly userData?: ItemUserData;
  }

  /** giveItem 要求显式提供堆叠数量。 */
  export interface GiveItemDescriptor extends ItemDescriptor {
    /** 请求放入的数量，必须是正的 JavaScript 安全整数；容量不足的部分由 remainder 返回。 */
    readonly count: number;
  }

  /** 跨线程传递的扁平物品快照。 */
  export interface ItemSnapshot {
    /** 原版物品使用 minecraft 命名空间的资源 ID。 */
    readonly id: ItemIdentifier;
    /** 当前物品堆叠数量。 */
    readonly count: number;
    /** 旧版物品辅助值。 */
    readonly aux: number;
    /** 可逆类型化 NBT compound。 */
    readonly userData?: ItemUserData;
    /** 原始 userData 无法序列化时返回错误码。 */
    readonly userDataError?: string;
  }

  /**
   * 类型化 NBT userData 契约。
   * 序列化错误包括 NBT_TYPED_JSON_TOO_LARGE、NBT_MAX_DEPTH_EXCEEDED、NBT_MAX_NODES_EXCEEDED、
   * NBT_ARRAY_TOO_LARGE、NBT_LIST_TOO_LARGE、NBT_STRING_TOO_LARGE、NBT_INTEGER_REQUIRED、
   * NBT_INTEGER_OUT_OF_RANGE、NBT_INT64_STRING_REQUIRED、NBT_INT64_INVALID、NBT_NUMBER_REQUIRED、
   * NBT_NONFINITE_NUMBER、NBT_FLOAT_OUT_OF_RANGE、NBT_LIST_METADATA_REQUIRED、
   * NBT_LIST_ELEMENT_TYPE_INVALID、NBT_LIST_NOT_HOMOGENEOUS、NBT_TYPE_UNSUPPORTED、
   * NBT_UNKNOWN_ENVELOPE_FIELD、NBT_ROOT_COMPOUND_REQUIRED、NBT_SERIALIZED_TOO_LARGE。
   * 运行时将拒绝 End、未知 tag、额外 envelope 字段、异构 list、非精确整数及非有限数。
   * int64 使用规范十进制字符串，不能带前导加号、无意义前导零或 -0。
   * byte=-128..127，short=-32768..32767，int 为有符号 32 位，int64 为有符号 64 位。
   * float/double 输入必须有限且在目标浮点范围内，float 按 IEEE-754 binary32 精度舍入。
   * byteArray 元素为有符号 8 位整数，intArray 元素为有符号 32 位整数。
   * List 同质且由 elementType 声明元素类别，包括空 List；不允许 List 元素本身是 List。
   * 默认资源限制为 JSON UTF-8 65536 字节、嵌套深度 16、节点数 4096、每个数组/list 元素数 4096、字符串或键名 32766 UTF-8 字节、编码后 NBT 32767 字节。
   */

  /** Java 桥允许的输入值，提交时复制。字符串保留中文、emoji 和 NUL，含 NUL 的记录键以 JAVA_ARGUMENT_INVALID_KEY 拒绝。JavaClass 转成对应 loader 的 Class；JS 数组按 Java 参数的数组元素类型递归转换，Object 参数中的数组为 Object[]，显式 JSONArray 参数保留 JSON 形状。Uint8Array 转 byte[] 并保留 0..255 位模式，普通 byte[] 数组使用 -128..127。整数参数要求有限整数且在目标范围内，char 接受一个 UTF-16 单元或 0..65535 整数。Java 返回数组仍以 JavaObject 句柄表示。 */
  export type JavaValue =
    | null
    | undefined
    | boolean
    | number
    | string
    | Uint8Array
    | JavaObject
    | JavaClass
    | readonly JavaValue[]
    | { readonly [key: string]: JavaValue };

  /** 事件与少数 Node 侧异步操作使用的取消信号。普通宿主 API 当前不读取此信号。 */
  export interface ModAbortSignal {
    /** 是否已经取消。 */
    readonly aborted: boolean;
    /** 取消原因，可能为空。 */
    readonly reason?: string;
    /** 注册 abort 监听器。回调始终在 Node 线程运行。 */
    /** @param type 只能传入 "abort"。 */
    /** @param listener 取消时执行的回调。 */
    addEventListener(type: "abort", listener: () => void): void;
    /** 移除先前注册的 abort 监听器。 */
    /** @param type 只能传入 "abort"。 */
    /** @param listener 要移除的原始回调。 */
    removeEventListener(type: "abort", listener: () => void): void;
  }

  /**
   * 异步 API 的兼容选项。
   * 当前宿主实际读取 signal 的位置包括事件订阅、events.dispatch 和 Game.system.sleep。
   * EventListenerOptions.timeoutMs 仅用于 before 等待。普通宿主请求不会因调用方 signal 或
   * timeoutMs 中断已经提交的操作。
   * 世界关闭、模组卸载和宿主停止仍会使在途请求以生命周期错误结束。
   */
  export interface RequestOptions {
    /** 事件订阅、events.dispatch 和 Game.system.sleep 可使用的取消信号；普通宿主请求当前不读取。 */
    readonly signal?: ModAbortSignal;
    /** 兼容字段。通用 RequestOptions.timeoutMs 当前不生效，before 等待应使用 EventListenerOptions.timeoutMs。 */
    readonly timeoutMs?: number;
  }

  /** 普通事件监听器的调度选项。 */
  export interface ListenerOptions {
    /** 数值越大越先执行，相同优先级按注册顺序执行。 */
    readonly priority?: number;
    /** serial 等待前一个监听器完成，parallel 并行运行后统一继续。 */
    readonly concurrency?: "serial" | "parallel";
    /** 信号取消时自动解除订阅。 */
    readonly signal?: ModAbortSignal;
  }

  /** before 事件监听器的等待上限。 */
  export interface EventListenerOptions extends ListenerOptions {
    /** before 监听器执行和 waitUntil 等待的最大毫秒数。超时会取消本次事件的默认阶段。 */
    readonly timeoutMs?: number;
  }

  /** 可取消的事件订阅句柄。 */
  export interface Subscription {
    /** 订阅是否仍在事件总线中。模组卸载时自动变为 false。 */
    readonly active: boolean;
    /** 幂等地取消订阅。正在执行的监听器不会被强行终止，模组卸载会使所有订阅失效。 */
    unsubscribe(): void;
    /** unsubscribe 的兼容别名，同步取消订阅并返回 undefined。 */
    cancel(): void;
  }

  /** 宿主生命周期事件的载荷映射。 */
  export interface EngineEventMap {
    /** 脚本入口加载后、内容注册冻结与原生物化前的初始化阶段。宿主等待各 before/on/after 监听器返回的 Promise 及 before.waitUntil 登记的等待完成，再继续内容初始化。此时尚无连接世界，Game.world/player/entity/blockEntity/command 相关请求立即以 WORLD_NOT_CONNECTED 拒绝。监听器异常、取消或等待拒绝使 Host 启动失败，未完成的监听器保持初始化等待，宿主停止会结束该次等待。 */
    "engine.init": { readonly apiVersion: string };
    /** 世界创建完成。宿主通知通过 Node 队列异步投递，before 监听器不能回滚已完成的创建。 */
    "world.created": { readonly worldId: WorldId; readonly seed: number };
    /** 世界 tick 已完成。事件已排回 Node，取消只影响模组自己的派发结果。 */
    /** 每次真实世界模拟推进后派发。返回的 Promise 参与本次脚本 tick 完成确认；宿主在原世界线程继续服务异步 API 与可取消回调。单次续体服务最多等待 1 秒，耗时工作应分步执行。 */
    "world.tick": { readonly worldId: WorldId; readonly tick: number };
    /** 世界即将关闭。队列中的迟到事件可能被丢弃，before 监听器不能阻止宿主关闭。 */
    "world.stopping": { readonly worldId: WorldId };
    /** 权威世界已加入的玩家。托管世界的本地玩家在 world.created 后收到通知。 */
    "player.join": NativePlayerPresenceObservation;
    /** 权威世界已处理断开的玩家。 */
    "player.leave": NativePlayerPresenceObservation;
  }

  /** 权威游戏世界观察事件共同携带的值字段。 */
  export interface NativeWorldObservation {
    readonly worldId: WorldId;
    readonly observedOn: "server";
    readonly authoritative: true;
  }

  export interface NativePlayerPresenceObservation extends NativeWorldObservation {
    readonly playerId: string;
  }

  export interface NativeDimensionObservation extends NativeWorldObservation {
    readonly dimensionId: DimensionId;
    readonly nativeDimensionId: number;
  }

  export interface NativeEntityObservation extends NativeDimensionObservation {
    /** 原生 EntityUniqueID 的十进制值。 */
    readonly entityId: string;
    /** 原生实体名称，或自定义实体的命名空间 ID。原生类型号见 nativeEntityType。 */
    readonly entityType: string;
    readonly nativeEntityType: number;
    readonly position: Vec3;
  }

  export interface NativeDamageObservation extends NativeEntityObservation {
    /** 归因实体，例如箭的射手。 */
    readonly sourceId?: string;
    /** 直接造成伤害的实体，例如箭。 */
    readonly damagingEntityId?: string;
    readonly cause: string;
    readonly nativeCause: number;
  }

  export interface NativeChunkObservation extends NativeDimensionObservation {
    readonly chunkPosition: { readonly x: number; readonly z: number };
    /** 当前驻留实例的十进制 ID。重新加载同一坐标可得到新 ID。 */
    readonly chunkInstanceId: string;
  }

  /** 自然生成富结构在权威游戏线程完成或暂停后的值摘要。原生生成过程不等待 Node。 */
  export interface NativeStructureGenerationObservation extends NativeChunkObservation {
    readonly ruleId: ItemIdentifier;
    readonly structureId: ItemIdentifier;
    readonly modId: string;
    readonly origin: Vec3i;
    readonly blockCount: number;
    /** 日志已完成安装的格子数，失败格可能已发生部分原生副作用。 */
    readonly blocksInstalled: number;
    readonly blockEntitiesInstalled: number;
    readonly mapCount: number;
    readonly mapSourceIds: readonly string[];
    /** 本次安装或恢复实际补入全局目录的地图数。 */
    readonly mapsCreated: number;
    readonly completed: boolean;
    /** 本次处理来自存档日志恢复。完成日志只修复缺失地图，保留已运行的 BE 与地图。 */
    readonly restored: boolean;
    /** 失败尝试已进入原生格子写入或已创建地图。已发生效果保留。 */
    readonly partialEffects: boolean;
    /** 未完成时的准确错误，原始计划与已完成进度继续随区块保存。 */
    readonly error?: string;
  }

  /** 原生服务端实际处理自定义方块刻后的值快照。 */
  export interface NativeBlockTickObservation extends NativeDimensionObservation {
    readonly kind: "random" | "scheduled";
    readonly position: Vec3i;
    readonly block: { readonly id: BlockIdentifier; readonly aux: number };
    readonly tick: number;
  }

  export interface HeldItemUsePayload {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly nativeDimensionId: number;
    readonly playerId: string;
    readonly playerKind: "local" | "remote";
    readonly phase: "start" | "release" | "complete";
    readonly durationTicks: number;
    readonly remainingTicks: number;
    readonly item: Required<Pick<ItemDescriptor, "id" | "count" | "aux">>;
  }

  /** 方块实际创建或移除原生方块实体的权威通知。 */
  export interface NativeBlockEntityObservation extends NativeDimensionObservation {
    readonly position: Vec3i;
    readonly blockId: BlockIdentifier;
    /** 当前方块实体在进程内的十进制实例 ID。 */
    readonly blockEntityId: string;
    readonly blockEntityType: string;
  }

  /** 游戏事件载荷映射。观察事件使用 on 或 after。可取消的 before 阶段由所有监听器共同参与，任一模组取消即拒绝该动作。 */
  export interface GameEventMap {
    /** 已协商模组消息通路收到的值副本，仅投递给 channel 命名空间所属模组。客户端输入仍须由业务按玩家状态与会话验证。 */
    "network.message": NetworkMessagePayload;
    /** 权威实体存储朝向写入前的可取消事件。 */
    "entity.rotation.set.before": EntityRotationBeforePayload;
    /** 朝向动作完成或拒绝后的实际状态事件。 */
    "entity.rotation.set.after": EntityRotationAfterPayload;
    /** Villager 交易资料整表替换前的可取消事件。 */
    "entity.offers.set.before": EntityOffersSetBeforePayload;
    /** 交易资料写入结算，current 为实际原生当前值或 null。 */
    "entity.offers.set.after": EntityOffersSetAfterPayload;
    /** EnderMan 携带方块写入前的可取消事件。 */
    "entity.carryingBlock.set.before": EntityCarryingBlockSetBeforePayload;
    /** 携带方块写入完成或拒绝后的真实状态。 */
    "entity.carryingBlock.set.after": EntityCarryingBlockSetAfterPayload;
    /** FallingBlock 方块资料写入前的可取消事件。 */
    "entity.fallingBlock.set.before": EntityFallingBlockSetBeforePayload;
    /** 下落方块写入完成或拒绝后的实际状态。 */
    "entity.fallingBlock.set.after": EntityFallingBlockSetAfterPayload;
    /** 同一方块 aux 状态修改前的权威可取消 gate。 */
    "world.blockData.set.before": WorldBlockDataSetBeforePayload;
    /** 服务端流体写入前，可取消，最多等待 20 游戏 tick。 */
    "world.fluid.set.before": WorldFluidSetBeforePayload;
    /** 服务端流体写入结算，报告目标格实际结果。 */
    "world.fluid.set.after": WorldFluidSetAfterPayload;
    /** aux 状态写入结算，包含原生回调后的实际当前值。 */
    "world.blockData.set.after": WorldBlockDataSetAfterPayload;
    /** 方块 extraData 写入的异步 before gate。 */
    "world.blockExtraData.set.before": WorldBlockExtraDataSetBeforePayload;
    /** 方块 extraData 写入提交或拒绝后的事件。 */
    "world.blockExtraData.set.after": WorldBlockExtraDataSetAfterPayload;
    /** 草色列 RGB 写入前的可取消 gate。 */
    "world.grassColor.set.before": WorldGrassColorSetBeforePayload;
    /** 草色列 RGB 写入提交或拒绝后的事件。 */
    "world.grassColor.set.after": WorldGrassColorSetAfterPayload;
    /** 指定 sky/block 存储亮度写入前的可取消 gate。 */
    "world.brightness.set.before": WorldBrightnessSetBeforePayload;
    /** 亮度 nibble 写入提交或拒绝后的事件。 */
    "world.brightness.set.after": WorldBrightnessSetAfterPayload;
    /** 对中心和有效六邻格创建快照的原生邻居通知 gate。 */
    "world.neighbors.update.before": WorldNeighborsUpdateBeforePayload;
    /** 原生邻居通知提交或拒绝后的结果事件。 */
    "world.neighbors.update.after": WorldNeighborsUpdateAfterPayload;
    /** 标记区块待保存前的可取消事件。 */
    "world.chunk.markUnsaved.before": WorldChunkMarkUnsavedBeforePayload;
    /** 区块标记待保存后的结果事件。 */
    "world.chunk.markUnsaved.after": WorldChunkMarkUnsavedAfterPayload;
    /** 权威区块完成原生加载和后处理后的观察通知。 */
    "world.chunk.load": NativeChunkObservation;
    /** 上述区块实例从权威驻留区块索引移除后的观察通知。 */
    "world.chunk.unload": NativeChunkObservation;
    /** 富结构生成完成、存档恢复或状态改变的失败观察。摘要不含 typed NBT、地图像素和 ModData。 */
    "world.structure.generate.after": NativeStructureGenerationObservation;
    /** 自定义方块的原生随机刻或计划刻。 */
    "block.tick": NativeBlockTickObservation;
    /** 模组发起的玩家维度切换请求入队前的可取消事件。 */
    "world.dimension.change.before": WorldDimensionChangeBeforePayload;
    /** 维度切换请求提交或被拒绝后的事件。原生跨维度流程可继续异步执行。 */
    "world.dimension.change.after": WorldDimensionChangeAfterPayload;
    /** 生物群系列修改前的可取消事件。 */
    "world.biome.set.before": WorldBiomeSetBeforePayload;
    /** 生物群系列修改的结果事件。 */
    "world.biome.set.after": WorldBiomeSetAfterPayload;
    /** UI toast 广播 before。所有已加载模组可观察并拦截，payload 为独立冻结副本。 */
    "ui.toast.show.before": UiMessageBeforePayload;
    /** UI toast 展示完成或失败后的广播事件。 */
    "ui.toast.show.after": UiMessageAfterPayload;
    /** 原版本地音效播放的可取消 before gate。 */
    "ui.sound.play.before": UiSoundBeforePayload;
    /** 本地音效已提交播放或拒绝后的观察事件。 */
    "ui.sound.play.after": UiSoundAfterPayload;
    /** 客户端原生对话框加入界面前，可取消。 */
    "ui.dialog.show.before": UiDialogBeforePayload;
    /** 客户端原生对话框加入界面的结果。玩家选择从 showDialog 的 Promise 返回。 */
    "ui.dialog.show.after": UiDialogAfterPayload;
    /** 原生模组界面加入 screen 栈前的可取消门禁。 */
    "ui.screen.open.before": UiScreenBeforePayload;
    /** 原生模组界面打开完成或拒绝后的全模组通知。 */
    "ui.screen.open.after": UiScreenAfterPayload;
    /** 原生模组界面更新前的可取消门禁，提交时重验会话与修订号。 */
    "ui.screen.update.before": UiScreenBeforePayload;
    /** 原生模组界面更新完成或拒绝后的全模组通知。 */
    "ui.screen.update.after": UiScreenAfterPayload;
    /** 原生模组界面主动关闭前的可取消门禁。 */
    "ui.screen.close.before": UiScreenBeforePayload;
    /** 原生模组界面主动关闭完成或拒绝后的全模组通知。 */
    "ui.screen.close.after": UiScreenAfterPayload;
    /** 持久世界视觉批次提交前的可取消异步门控。 */
    "render.scene.update.before": VisualSceneBeforePayload;
    /** 视觉批次完成或拒绝后的全模组观察事件。 */
    "render.scene.update.after": VisualSceneAfterPayload;
    /** 持久视觉场景删除前的可取消异步门控。 */
    "render.scene.remove.before": VisualSceneBeforePayload;
    /** 持久视觉场景删除结果。 */
    "render.scene.remove.after": VisualSceneAfterPayload;
    /** 服务端向兼容客户端发布持久视觉场景前的可取消异步门控。 */
    "render.scene.publish.before": PublishedVisualSceneBeforePayload;
    /** 权威视觉发布结果。 */
    "render.scene.publish.after": PublishedVisualSceneAfterPayload;
    /** 服务端撤回已发布场景前的可取消异步门控。 */
    "render.scene.unpublish.before": PublishedVisualSceneBeforePayload;
    /** 权威视觉撤回结果。 */
    "render.scene.unpublish.after": PublishedVisualSceneAfterPayload;
    /** 原生按钮、滚动列表选项与容器转移请求的异步观察，只发送给界面所属模组。 */
    "ui.screen.action": UiScreenActionPayload;
    /** 原生按钮或列表动作业务通知前的异步可取消门禁，原生输入线程继续运行。 */
    "ui.screen.action.before": UiScreenActionBeforePayload;
    /** 动作门禁提交或拒绝的全模组结果，成功后向所属模组发送 ui.screen.action。 */
    "ui.screen.action.after": UiScreenActionAfterPayload;
    /** 界面返回、主动关闭或上下文失效后的所属模组通知。 */
    "ui.screen.closed": UiScreenClosedPayload;
    /** 世界广播消息的可取消 before gate。 */
    "ui.broadcast.before": UiMessageBeforePayload;
    /** 世界消息广播完成或失败后的观察事件。 */
    "ui.broadcast.after": UiMessageAfterPayload;
    /** 定向 tip 的可取消 before gate，成功定位玩家后才包含目标身份字段。 */
    "ui.tip.show.before": UiTargetMessageBeforePayload;
    /** 定向 tip 完成或失败后的观察事件。 */
    "ui.tip.show.after": UiTargetMessageAfterPayload;
    /** 定向 popup 的可取消 before gate。 */
    "ui.popup.show.before": UiPopupBeforePayload;
    /** 定向 popup 完成或失败后的观察事件。 */
    "ui.popup.show.after": UiPopupAfterPayload;
    /** 定向 system message 的可取消 before gate。 */
    "ui.systemMessage.show.before": UiTargetMessageBeforePayload;
    /** 定向 system message 完成或失败后的观察事件。 */
    "ui.systemMessage.show.after": UiTargetMessageAfterPayload;
    /** 玩家 sendMessage 写入的可取消 before gate。 */
    "player.message.send.before": UiTargetMessageBeforePayload;
    /** 玩家消息发送完成或失败后的观察事件。 */
    "player.message.send.after": UiMessageAfterPayload & {
      readonly playerId?: PlayerId;
      readonly playerUniqueId?: string;
      /** before 保存并在投递消息前重验的 Player 实例代次。 */
      readonly playerInstanceId?: string;
      readonly playerConnection?: string;
    };
    /** 玩家受伤的可取消服务端 before gate。cause 沿用原版 EntityDamageSource 分类数值。 */
    "player.health.hurt.before": PlayerHealthMutationBeforePayload & { readonly operation: "health.hurt"; readonly cause: PlayerDamageCause };
    /** 玩家治疗的可取消服务端 before gate。 */
    "player.health.heal.before": PlayerHealthMutationBeforePayload & { readonly operation: "health.heal" };
    /** 受伤 after 结果，原生无敌/冷却/护盾规则可能保持 health 不变。 */
    "player.health.hurt.after": PlayerHealthMutationAfterPayload & { readonly operation: "health.hurt"; readonly cause: PlayerDamageCause };
    /** 治疗 after 结果，previousHealth 在应用时采样。 */
    "player.health.heal.after": PlayerHealthMutationAfterPayload & { readonly operation: "health.heal" };
    /** 玩家经验等级/进度写入的可取消服务端 gate。 */
    "player.experience.set.before": PlayerExperienceSetBeforePayload;
    /** 玩家经验写入完成或拒绝后的服务端观察事件。 */
    "player.experience.set.after": PlayerExperienceSetAfterPayload;
    /** 设置玩家经验拾取冷却的可取消服务端 gate。 */
    "player.experience.pickupDelay.set.before": PlayerExperiencePickupDelayBeforePayload;
    /** 经验拾取冷却写入完成或拒绝后的服务端事件。 */
    "player.experience.pickupDelay.set.after": PlayerExperiencePickupDelayAfterPayload;
    /** 实体同维度传送的可取消 gate。不会执行跨维度切换。 */
    "entity.teleport.before": EntityTeleportBeforePayload;
    "entity.teleport.after": EntityTeleportAfterPayload;
    /** 服务端整组跨维度搬移前的可取消事件，20 个游戏 tick 超时拒绝。 */
    "entity.dimension.change.before": EntityDimensionTransferBeforePayload;
    /** 搬移完成、取消或复核拒绝后的结果，保留进入 before 时的成员与关系快照。 */
    "entity.dimension.change.after": EntityDimensionTransferAfterPayload;
    /** 修改实体每 tick 世界位移速度的可取消 gate 与结果事件。 */
    "entity.velocity.set.before": EntityVelocitySetBeforePayload;
    "entity.velocity.set.after": EntityVelocitySetAfterPayload;
    /** PathfinderMob 原生活动范围写入前的可取消服务端门禁。 */
    "entity.restriction.set.before": EntityRestrictionBeforePayload;
    /** 原生活动范围提交或拒绝后的实际结果。 */
    "entity.restriction.set.after": EntityRestrictionAfterPayload;
    /** 添加或移除持久实体标签前的可取消服务端事件。 */
    "entity.tag.add.before": EntityTagBeforePayload;
    "entity.tag.remove.before": EntityTagBeforePayload;
    /** 标签提交、幂等结果或拒绝后的实际结算。 */
    "entity.tag.add.after": EntityTagAfterPayload;
    "entity.tag.remove.after": EntityTagAfterPayload;
    /** 服务端替换 Mob 寻路目标前的可取消事件，最多等待 20 个游戏 tick。 */
    "entity.navigation.move.before": EntityNavigateBeforePayload;
    "entity.navigation.move.after": EntityNavigationAfterPayload<EntityNavigateBeforePayload>;
    /** 服务端停止现有寻路前的可取消事件与实际结果。 */
    "entity.navigation.stop.before": EntityNavigationBeforePayload;
    "entity.navigation.stop.after": EntityNavigationAfterPayload<EntityNavigationBeforePayload>;
    /** 服务端修改原生寻路选项前的可取消事件与实际结果。 */
    "entity.navigation.configure.before": EntityNavigationConfigureBeforePayload;
    "entity.navigation.configure.after": EntityNavigationAfterPayload<EntityNavigationConfigureBeforePayload>;
    /** 服务端原生朝向控制请求的可取消 before 与真实排入控制器后的 after。 */
    "entity.control.look.before": EntityLookControlBeforePayload;
    "entity.control.look.after": EntityControlAfterPayload<EntityLookControlBeforePayload>;
    /** 直接移动请求的可取消 before 与实际排入控制器后的 after。 */
    "entity.control.move.before": EntityMoveControlBeforePayload;
    "entity.control.move.after": EntityControlAfterPayload<EntityMoveControlBeforePayload>;
    /** 跳跃请求的可取消 before 与实际排入控制器后的 after。 */
    "entity.control.jump.before": EntityControlBeforePayload;
    "entity.control.jump.after": EntityControlAfterPayload<EntityControlBeforePayload>;
    /** 非玩家 Mob 的原生治疗服务端 gate，任一模组可取消。 */
    "entity.health.heal.before": EntityHealBeforePayload;
    "entity.health.heal.after": EntityHealAfterPayload;
    /** 非玩家 Mob 实际受伤前的可取消服务端 gate。 */
    "entity.health.hurt.before": EntityHurtBeforePayload;
    /** 原生伤害完成、取消、超时或复核拒绝后的结果。 */
    "entity.health.hurt.after": EntityHurtAfterPayload;
    /** 设置 Mob AI 目标的服务端 gate 和结果事件。 */
    "entity.target.set.before": EntityTargetSetBeforePayload;
    "entity.target.set.after": EntityTargetSetAfterPayload;
    /** 设置 Mob persistenceRequired 标志的服务端 gate 和结果。 */
    "entity.persistent.set.before": EntityPersistenceSetBeforePayload;
    "entity.persistent.set.after": EntityPersistenceSetAfterPayload;
    /** 修改 Mob 拴绳 holder 的服务端 gate 和结果。 */
    "entity.leashHolder.set.before": EntityLeashHolderSetBeforePayload;
    "entity.leashHolder.set.after": EntityLeashHolderSetAfterPayload;
    /** 设置可驯服动物主人玩家的服务端 gate 和结果事件。 */
    "entity.owner.set.before": EntityOwnerSetBeforePayload;
    "entity.owner.set.after": EntityOwnerSetAfterPayload;
    /** 修改 HumanoidMonster 具体装备槽的服务端 gate 和结果事件。 */
    "entity.equipment.slot.set.before": EntityEquipmentSlotSetBeforePayload;
    "entity.equipment.slot.set.after": EntityEquipmentSlotSetAfterPayload;
    /** 写入实体 airSupply 的服务端 before/after gate。Air 值保留负数并写入短整型实体同步数据。 */
    "entity.airSupply.set.before": EntityAirSupplySetBeforePayload;
    "entity.airSupply.set.after": EntityAirSupplySetAfterPayload;
    "entity.sitting.set.before": EntitySittingSetBeforePayload;
    "entity.sitting.set.after": EntitySittingSetAfterPayload;
    /** 修改 ItemEntity 服务端拾取延迟的可取消 gate 与结果事件。 */
    "entity.pickupDelay.set.before": EntityPickupDelaySetBeforePayload;
    "entity.pickupDelay.set.after": EntityPickupDelaySetAfterPayload;
    /** 掉落物年龄写入前的可取消事件，恢复时允许实体原生年龄自然递增。 */
    "entity.item.age.set.before": EntityItemLifetimeBeforePayload;
    "entity.item.age.set.after": EntityItemLifetimeAfterPayload;
    /** 掉落物寿命写入前的可取消事件，获准后提交真实原生计时配置。 */
    "entity.item.lifetime.set.before": EntityItemLifetimeBeforePayload;
    "entity.item.lifetime.set.after": EntityItemLifetimeAfterPayload;
    /** 原位替换掉落物完整堆叠的可取消权威事件。 */
    "entity.item.stack.set.before": EntityItemStackBeforePayload;
    "entity.item.stack.set.after": EntityItemStackAfterPayload;
    /** 对 AgableMob 原生年龄写入的可取消服务端门禁。 */
    "entity.age.set.before": EntityAgeBeforePayload;
    "entity.age.set.after": EntityAgeAfterPayload;
    /** Zombie 子类幼年标志的服务端原生写入门禁。 */
    "entity.baby.set.before": EntityBabyBeforePayload;
    "entity.baby.set.after": EntityBabyAfterPayload;
    /** 删除实体的可取消 before gate 与结果事件。实体按 ID、维度和类型复核。 */
    "entity.remove.before": EntityRemoveBeforePayload;
    "entity.remove.after": EntityRemoveAfterPayload;
    /** 玩家同维度传送的可取消 gate。服务端复核玩家连接与唯一 ID。 */
    "player.teleport.before": PlayerTeleportBeforePayload;
    "player.teleport.after": PlayerTeleportAfterPayload;
    /** 请求打开玩家所在维度容器的可取消服务端 gate。 */
    "player.container.open.before": PlayerContainerOpenBeforePayload;
    /** 容器打开请求完成或拒绝后的服务端观察事件。 */
    "player.container.open.after": PlayerContainerOpenAfterPayload;
    /** 世界默认游戏模式持久化写入的 before/after。 */
    "world.defaultGameType.set.before": WorldDefaultGameTypeSetBeforePayload;
    "world.defaultGameType.set.after": WorldDefaultGameTypeSetAfterPayload;
    /** 世界 ForceGameType 开关持久化写入的 before/after。 */
    "world.forceGameType.set.before": WorldForceGameTypeSetBeforePayload;
    "world.forceGameType.set.after": WorldForceGameTypeSetAfterPayload;
    /** AdventureSettings 运行期部分字段写入的 before/after。 */
    "world.adventureSettings.set.before": WorldAdventureSettingsSetBeforePayload;
    "world.adventureSettings.set.after": WorldAdventureSettingsSetAfterPayload;
    /** LevelData.LevelName 写入的 before/after。 */
    "world.name.set.before": WorldNameSetBeforePayload;
    "world.name.set.after": WorldNameSetAfterPayload;
    /** 世界经验球生成的可取消服务端 gate 与结果事件。 */
    "world.experienceOrb.spawn.before": WorldExperienceOrbSpawnBeforePayload;
    "world.experienceOrb.spawn.after": WorldExperienceOrbSpawnAfterPayload;
    /** 世界掉落物品生成的可取消服务端 gate 与结果事件。 */
    "world.item.spawn.before": WorldItemSpawnBeforePayload;
    "world.item.spawn.after": WorldItemSpawnAfterPayload;
    /** 世界粒子生成的可取消 before gate 与结果事件。 */
    "world.particle.spawn.before": WorldParticleSpawnBeforePayload;
    "world.particle.spawn.after": WorldParticleSpawnAfterPayload;
    /** 从指定槽位丢弃物品的可取消服务端 gate，itemSnapshot 是 gate 时物品副本。 */
    "player.inventory.item.drop.before": PlayerWriteBeforePayload & {
      readonly operation: "inventory.item.drop";
      readonly slot: number;
      readonly backingSlot: number;
      readonly count: number;
      readonly randomly: boolean;
      readonly dimensionId: number;
      readonly itemSnapshot: ItemSnapshot;
      readonly playerUniqueId?: string;
      readonly playerConnection?: string;
    };
    /** 丢弃物品完成或被拒绝后的事件。成功后 current.slot 的物品快照反映剩余堆叠。 */
    "player.inventory.item.drop.after": PlayerWriteAfterPayload & {
      readonly operation: "inventory.item.drop";
      readonly slot: number;
      readonly backingSlot: number;
      readonly count: number;
      readonly randomly: boolean;
      readonly dimensionId: number;
      readonly itemSnapshot: ItemSnapshot;
      readonly entityId?: string;
      readonly droppedCount?: number;
      readonly current?: { readonly slot: number; readonly item: ItemSnapshot | null };
      readonly playerUniqueId?: string;
      readonly playerConnection?: string;
    };
    /** 权威服务端已认证玩家的聊天消息，广播前重验原 Player 实例。无效或超限输入不会触发 before。 */
    "player.chat.before": PlayerChatBeforePayload;
    /** 每个已认证聊天尝试恰好派发一次。空、无效 UTF-8、超限、取消和超时均会以 accepted=false 报告。 */
    "player.chat.after": PlayerChatAfterPayload;
    /** 世界级天气写入的 before gate。所有已加载模组均可观察并拦截，任一模组取消即拒绝，20 个游戏 tick 超时默认拒绝。 */
    "world.weather.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "weather.set";
      readonly weather: WorldWeatherUpdate;
    };
    /** 世界级天气写入完成或被拒绝后的观察事件。 */
    "world.weather.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "weather.set";
      readonly weather: WorldWeatherUpdate;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server" | "client";
      readonly authoritative: boolean;
      readonly current?: WorldWeatherCurrentState;
    };
    /** 设置世界默认出生点的服务端 gate。所有已加载模组均可观察并拦截，任一模组取消即拒绝；更改写入 LevelData 并持久化，当前连接客户端不会即时收到世界默认出生点更新。 */
    "world.spawn.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "spawn.set";
      readonly position: Vec3i;
    };
    /** 世界默认出生点写入完成或被拒绝后的服务端观察事件。 */
    "world.spawn.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "spawn.set";
      readonly position: Vec3i;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly current?: Vec3i;
    };
    /** 切换昼夜循环的服务端 gate。所有已加载模组均可观察并拦截，任一模组取消即拒绝；成功后通过 SetTimePacket 同步时间与循环状态。 */
    "world.dayCycle.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "dayCycle.set";
      readonly active: boolean;
    };
    /** 昼夜循环设置完成或被拒绝后的服务端观察事件。 */
    "world.dayCycle.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "dayCycle.set";
      readonly active: boolean;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly current?: { readonly active: boolean };
    };
    /** 设置世界运行期实体生成开关的服务端 gate。所有已加载模组均可观察并拦截，任一模组取消即拒绝；此开关不写入存档。 */
    "world.spawnEntities.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "spawnEntities.set";
      readonly enabled: boolean;
    };
    /** 世界实体生成开关写入完成或被拒绝后的服务端观察事件。 */
    "world.spawnEntities.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "spawnEntities.set";
      readonly enabled: boolean;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly current?: { readonly enabled: boolean };
    };
    /** 设置世界自然生物生成持久化开关的服务端 gate。所有已加载模组均可观察并拦截，任一模组取消即拒绝。 */
    "world.naturalMobSpawning.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "naturalMobSpawning.set";
      readonly enabled: boolean;
    };
    /** 世界自然生物生成设置写入完成或被拒绝后的服务端观察事件。 */
    "world.naturalMobSpawning.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "naturalMobSpawning.set";
      readonly enabled: boolean;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly current?: { readonly enabled: boolean };
    };
    /** 设置服务端 hostile mob 生成开关的 before gate。读取/写入 MobFactory 的运行期 flag，不清除已存在怪物，也不改变难度；所有已加载模组均可拦截，任一模组取消即拒绝。 */
    "world.hostileMobSpawning.set.before": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "hostileMobSpawning.set";
      readonly enabled: boolean;
    };
    /** hostile mob 生成开关写入完成或被拒绝后的服务端观察事件。 */
    "world.hostileMobSpawning.set.after": {
      readonly worldId: WorldId;
      /** 由模组 Game API 发起时存在；网络玩家动作不会包含此字段。 */
      readonly sourceModId?: ModId;
      readonly operation: "hostileMobSpawning.set";
      readonly enabled: boolean;
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly current?: { readonly enabled: boolean };
    };
    /** 单条模组 setBlock 命令的可取消门禁。所有已加载模组均可观察和拦截，任一模组取消即拒绝；sourceModId 仅模组 Game API 发起时存在。不拦截原版玩家挖掘或其他方块改动。 */
    "world.setBlock.before": {
      readonly worldId: WorldId;
      /** 发起此操作的模组标识，仅模组 API 请求存在。 */
      readonly sourceModId?: ModId;
      readonly dimensionId: DimensionId;
      readonly position: Vec3i;
      readonly oldBlock: BlockState;
      /** oldBlock 的明确旧值别名。 */
      readonly previousBlock: BlockState;
      /** 目标 BE 身份摘要，完整资料只保留在宿主用于恢复前重验。 */
      readonly blockEntityId: string | null;
      readonly blockEntityType: string | null;
      /** 请求写入值，原生回调可能使最终值不同。 */
      readonly block: BlockState;
      readonly flags: number;
    };
    /** 单条模组 setBlock 提交或拒绝后的观察事件，不能取消或回滚。 */
    "world.setBlock.after": {
      readonly worldId: WorldId;
      /** 发起此操作的模组标识，仅模组 API 请求存在。 */
      readonly sourceModId?: ModId;
      readonly dimensionId: DimensionId;
      readonly position: Vec3i;
      readonly oldBlock: BlockState;
      readonly previousBlock: BlockState;
      readonly blockEntityId: string | null;
      readonly blockEntityType: string | null;
      /** 仍是请求值。最终状态见 currentBlock。 */
      readonly block: BlockState;
      readonly flags: number;
      readonly accepted: boolean;
      /** 原生回调后的目标方块。未取得可靠当前值时为 null。 */
      readonly currentBlock: BlockState | null;
      /** 目标方块或 BE 资料是否留下变化，写后不可可靠读取时为 null。 */
      readonly changed: boolean | null;
      /** 是否进入原生 setter。副作用发生后抛错时仍为 true。 */
      readonly writeInvoked: boolean;
      readonly executedOn?: "client" | "server";
      readonly authoritative?: boolean;
      readonly reason?: string;
    };
    /** 结构即将放置，可取消整次请求。 */
    "world.structure.place.before": WorldStructurePlacementBeforePayload;
    /** 结构操作的结算结果。 */
    "world.structure.place.after": WorldStructurePlacementAfterPayload;
    /** 方块计划刻入队前，可取消。 */
    "world.blockTick.schedule.before": BlockTickBeforePayload;
    /** 方块计划刻入队结算。 */
    "world.blockTick.schedule.after": BlockTickAfterPayload;
    /** 撤销当前方块计划刻前，可取消。 */
    "world.blockTick.cancel.before": BlockTickBeforePayload;
    /** 撤销计划刻的结算结果。 */
    "world.blockTick.cancel.after": BlockTickAfterPayload;
    /** 电路组件强度写入前，可取消。 */
    "world.circuit.strength.set.before": CircuitStrengthBeforePayload;
    /** 电路组件强度写入后的结算。 */
    "world.circuit.strength.set.after": CircuitStrengthAfterPayload;
    /** 按世界坐标播放音效前，可取消。 */
    "world.sound.play.before": WorldSoundBeforePayload;
    /** 按世界坐标播放音效的结算结果。 */
    "world.sound.play.after": WorldSoundAfterPayload;
    /** 玩家写入的 before/after 共用标识字段。playerId 为空时表示请求使用本地玩家。 */
    "player.experience.add.before": PlayerWriteBeforePayload & { readonly value: number };
    /** 增加玩家等级的可取消门禁。 */
    "player.experience.addLevels.before": PlayerWriteBeforePayload & { readonly value: number };
    /** 设置玩家生命值的可取消门禁。 */
    "player.health.set.before": PlayerWriteBeforePayload & {
      readonly value: number;
      readonly previous: { readonly health: number; readonly maxHealth: number; readonly healthValue: number };
    };
    /** 设置玩家游戏模式的可取消 gate。游戏类型数值沿用 0.15.10 枚举。 */
    "player.gameType.set.before": PlayerWriteBeforePayload & {
      readonly gameType: PlayerGameType;
      readonly previousGameType?: number;
      readonly playerUniqueId?: string;
    };
    /** 设置玩家饥饿、饱和度与 exhaustion 的可取消门禁。 */
    "player.vitals.set.before": PlayerWriteBeforePayload & { readonly vitals: PlayerVitalsUpdate };
    /** 添加玩家效果的可取消门禁。 */
    "player.effect.add.before": PlayerWriteBeforePayload & {
      readonly effectId: EffectIdentifier;
      readonly resourceId: ItemIdentifier;
      readonly dimensionId: DimensionId;
      readonly previous: PlayerEffectSnapshot | null;
      readonly durationTicks: number;
      readonly amplifier: number;
      readonly showParticles: boolean;
    };
    /** 移除玩家效果的可取消门禁。 */
    "player.effect.remove.before": PlayerWriteBeforePayload & {
      readonly effectId: EffectIdentifier;
      readonly resourceId: ItemIdentifier;
      readonly dimensionId: DimensionId;
      readonly previous: PlayerEffectSnapshot | null;
    };
    /** 修改玩家能力的可取消门禁。 */
    "player.abilities.set.before": PlayerWriteBeforePayload & { readonly abilities: PlayerAbilitiesUpdate };
    /** 选择玩家快捷栏槽位的可取消门禁。 */
    "player.hotbar.select.before": PlayerWriteBeforePayload & { readonly slot: number };
    /** 服务端热栏物理槽重链接的可取消门禁和结果事件。 */
    "player.hotbar.link.before": PlayerHotbarLinkBeforePayload;
    "player.hotbar.link.after": PlayerHotbarLinkAfterPayload;
    /** 停止玩家原生物品使用会话的服务端可取消门禁。 */
    "player.itemUse.stop.before": PlayerStopUsingItemBeforePayload;
    /** 停止物品使用成功或被拒绝后的服务端事件。 */
    "player.itemUse.stop.after": PlayerStopUsingItemAfterPayload;
    /** 原生释放当前物品前的可取消 gate，可能触发蓄力物品行为。 */
    "player.itemUse.release.before": PlayerReleaseUsingItemBeforePayload;
    /** 原生释放物品完成或拒绝后的事件。 */
    "player.itemUse.release.after": PlayerReleaseUsingItemAfterPayload;
    /** 玩家个人重生点存储写入前的可取消 gate。 */
    "player.respawnPoint.set.before": PlayerRespawnPointSetBeforePayload;
    /** 玩家个人重生点写入完成或拒绝后的事件。 */
    "player.respawnPoint.set.after": PlayerRespawnPointSetAfterPayload;
    /** ServerPlayer 请求区块半径修改前的可取消 gate。 */
    "player.chunkRadius.requested.set.before": PlayerChunkRadiusSetBeforePayload;
    /** ServerPlayer 请求区块半径修改完成或拒绝后的事件。 */
    "player.chunkRadius.requested.set.after": PlayerChunkRadiusSetAfterPayload;
    /** 交换两个逻辑背包槽前的可取消 gate，已包含解析后的物理槽。 */
    "player.inventory.slots.swap.before": PlayerInventorySwapBeforePayload;
    /** 背包槽交换成功或拒绝后的事件。 */
    "player.inventory.slots.swap.after": PlayerInventorySwapAfterPayload;
    /** 玩家经验写入完成或被拒绝后的观察事件。 */
    "player.experience.add.after": PlayerWriteAfterPayload & { readonly value: number };
    /** 玩家等级写入完成或被拒绝后的观察事件。 */
    "player.experience.addLevels.after": PlayerWriteAfterPayload & { readonly value: number };
    /** 玩家生命值写入完成或被拒绝后的观察事件。 */
    "player.health.set.after": PlayerWriteAfterPayload & { readonly value: number };
    /** 玩家游戏模式写入完成或被拒绝后的观察事件。成功 current 包含 gameType 与 isViewer。 */
    "player.gameType.set.after": PlayerWriteAfterPayload & {
      readonly gameType: PlayerGameType;
      readonly previousGameType?: number;
      readonly playerUniqueId?: string;
      readonly current?: { readonly gameType: PlayerGameType; readonly isViewer: boolean };
    };
    /** 玩家属性写入完成或被拒绝后的观察事件。 */
    "player.vitals.set.after": PlayerWriteAfterPayload & { readonly vitals: PlayerVitalsUpdate };
    /** 玩家效果添加完成或被拒绝后的观察事件。 */
    "player.effect.add.after": PlayerEffectAfterPayload & {
      readonly durationTicks: number;
      readonly amplifier: number;
      readonly showParticles: boolean;
    };
    /** 玩家效果移除完成或被拒绝后的观察事件。 */
    "player.effect.remove.after": PlayerEffectAfterPayload;
    /** 玩家能力写入完成或被拒绝后的观察事件。 */
    "player.abilities.set.after": PlayerWriteAfterPayload & {
      readonly abilities: PlayerAbilitiesUpdate;
      readonly adventureSettingsSent?: boolean;
    };
    /** 快捷栏选择完成或被拒绝后的观察事件。 */
    "player.hotbar.select.after": PlayerWriteAfterPayload & {
      readonly slot: number;
      readonly current?: { readonly selectedSlot: number };
    };
    /** 替换玩家物品附魔的可取消门禁。先完整校验数组，再在游戏线程一次性写回物品 NBT。 */
    "player.item.enchantments.set.before": PlayerWriteBeforePayload & {
      readonly slot: number;
      readonly enchantments: readonly PlayerEnchantmentInput[];
      /** 门禁建立时的完整物品快照，用于异步重放前检测槽位是否改变。 */
      readonly itemSnapshot: ItemSnapshot;
    };
    /** 附魔替换完成或被拒绝后的观察事件。 */
    "player.item.enchantments.set.after": PlayerWriteAfterPayload & {
      readonly slot: number;
      readonly enchantments: readonly PlayerEnchantmentInput[];
      readonly current?: PlayerEnchantmentsCurrent;
    };
    /** 设置玩家背包槽位的可取消门禁。item 为 null 时清空槽位。 */
    "player.inventory.slot.set.before": PlayerWriteBeforePayload & {
      readonly slot: number;
      readonly item: ItemDescriptor | null;
    };
    /** 背包槽位写入完成或被拒绝后的观察事件。current.item 是扁平物品快照。 */
    "player.inventory.slot.set.after": PlayerWriteAfterPayload & {
      readonly slot: number;
      readonly item: ItemDescriptor | null;
      readonly current?: PlayerInventorySlotCurrent;
    };
    /** 批量放入物品的可取消门禁。 */
    "player.inventory.item.give.before": PlayerWriteBeforePayload & {
      readonly item: GiveItemDescriptor;
    };
    /** 批量放入完成或被拒绝后的观察事件。current 记录数量结果。 */
    "player.inventory.item.give.after": PlayerWriteAfterPayload & {
      readonly item: GiveItemDescriptor;
      readonly current?: {
        readonly requested: number;
        readonly accepted: number;
        readonly remainder: number;
      };
    };
    /** 设置玩家护甲槽的可取消门禁。slot 为头、躯干、腿、脚的顺序 0..3。 */
    "player.armor.slot.set.before": PlayerWriteBeforePayload & {
      readonly slot: number;
      readonly item: ItemDescriptor | null;
    };
    /** 护甲槽写入完成或被拒绝后的观察事件。 */
    "player.armor.slot.set.after": PlayerWriteAfterPayload & {
      readonly slot: number;
      readonly item: ItemDescriptor | null;
      readonly current?: PlayerInventorySlotCurrent;
    };
    /** 替换当前模组在方块实体中的 ModData 子 compound 的可取消 gate。所有已加载模组均可观察和拦截，任一取消即拒绝，20 个游戏 tick 超时默认拒绝。 */
    "blockEntity.modData.set.before": {
      readonly worldId: WorldId;
      readonly sourceModId: ModId;
      readonly dimensionId: DimensionId;
      readonly position: Vec3i;
      readonly operation: "modData.set";
    };
    /** 模组私有方块实体数据替换完成或被拒绝后的观察事件。 */
    "blockEntity.modData.set.after": {
      readonly worldId: WorldId;
      readonly sourceModId: ModId;
      readonly dimensionId: DimensionId;
      readonly position: Vec3i;
      readonly operation: "modData.set";
      readonly accepted: boolean;
      readonly reason?: string;
      readonly executedOn: "server" | "client";
      readonly authoritative: boolean;
      readonly tick?: number;
      readonly revision?: number;
    };
    /** 可取消的服务端自定义状态或容器槽位写入。 */
    "blockEntity.set.before": BlockEntitySetBeforePayload;
    /** 自定义状态或容器写入提交或拒绝后的结果。 */
    "blockEntity.set.after": BlockEntitySetAfterPayload;
    /** 多方块实体完整预期快照比较成功后的单次可取消事务门禁。 */
    "blockEntity.transaction.before": BlockEntityTransactionBeforePayload;
    /** 多方块实体事务提交或拒绝后的结果。 */
    "blockEntity.transaction.after": BlockEntityTransactionAfterPayload;
    /** 已加载区块实际创建方块实体后的观察事件。 */
    "blockEntity.place": NativeBlockEntityObservation;
    /** 已加载区块因方块改变实际移除实体时的观察事件。 */
    "blockEntity.remove": NativeBlockEntityObservation;
    /** 唤醒本地或指定玩家的可取消服务端 gate。载荷含卧床位置和维度快照。 */
    "player.sleep.wake.before": PlayerWriteBeforePayload & {
      readonly dimensionId?: number;
      readonly bedPosition?: Vec3i;
      readonly playerUniqueId?: string;
    };
    /** 玩家唤醒完成或被拒绝后的服务端观察事件。 */
    "player.sleep.wake.after": PlayerWriteAfterPayload & {
      readonly dimensionId?: number;
      readonly bedPosition?: Vec3i;
      readonly playerUniqueId?: string;
      readonly current?: { readonly isSleeping: boolean; readonly sleepTimer: number };
    };
    /** 请求玩家在所给方块位置入睡的可取消服务端 gate；position 可指双格床的任一部分。 */
    "player.sleep.start.before": PlayerWriteBeforePayload & {
      readonly position: Vec3i;
      readonly bedPosition: Vec3i;
      readonly dimensionId: number;
      readonly bedState: { readonly dimensionId: number; readonly headAux: number; readonly footAux: number };
      readonly playerUniqueId?: string;
    };
    /** 入睡尝试完成或被拒绝后的观察事件。仅调用原生 startSleepInBed 时 bedSleepingResult 为 0..5，否则为 null。 */
    "player.sleep.start.after": PlayerWriteAfterPayload & {
      readonly position: Vec3i;
      readonly bedPosition?: Vec3i;
      readonly dimensionId?: number;
      readonly bedState?: { readonly dimensionId: number; readonly headAux: number; readonly footAux: number };
      readonly playerUniqueId?: string;
      readonly bedSleepingResult: BedSleepingResultCode | null;
      readonly isSleeping: boolean | null;
      readonly sleepTimer: number | null;
      readonly current?: { readonly isSleeping: boolean; readonly sleepTimer: number };
    };
    /** 增加玩家营养/饱和度的可取消服务端 gate。 */
    "player.vitals.nutrition.add.before": PlayerWriteBeforePayload & {
      readonly nutrition: number;
      readonly saturationModifier: number;
    };
    /** 营养状态变化完成或被拒绝后的观察事件。 */
    "player.vitals.nutrition.add.after": PlayerWriteAfterPayload & {
      readonly nutrition: number;
      readonly saturationModifier: number;
    };
    /** 增加 exhaustion 的可取消服务端 gate。 */
    "player.vitals.exhaustion.add.before": PlayerWriteBeforePayload & { readonly amount: number };
    /** exhaustion 状态变化完成或被拒绝后的观察事件。 */
    "player.vitals.exhaustion.add.after": PlayerWriteAfterPayload & { readonly amount: number };
    /** 关闭服务端玩家当前容器的可取消 gate。门禁绑定容器 ID、类型、代数和玩家身份。 */
    "player.container.close.before": PlayerWriteBeforePayload & {
      readonly operation: "container.close";
      readonly playerUniqueId?: string;
      readonly containerId: number | null;
      readonly containerType: number;
      readonly containerGeneration: string;
      /** 关闭协商远程工作台时保存的会话标识。 */
      readonly workbenchSessionId?: string;
    };
    /** 关闭容器完成或被拒绝后的服务端观察事件。closeRequested 仅表示已请求原生关闭，current.open 可能因本地 UI 延后收尾仍为 true。 */
    "player.container.close.after": PlayerWriteAfterPayload & {
      readonly operation: "container.close";
      readonly playerUniqueId?: string;
      readonly containerId: number | null;
      readonly containerType: number;
      readonly containerGeneration: string;
      readonly workbenchSessionId?: string;
      readonly closeRequested?: true;
      readonly current?: { readonly open: boolean };
    };
    /** 服务端设置玩家个人权限等级的可取消 gate。 */
    "player.permissions.set.before": PlayerWriteBeforePayload & {
      readonly userLevel: 0 | 1 | 2 | 3;
      readonly previousUserLevel?: number;
    };
    /** 玩家权限写入完成或被拒绝后的观察事件。 */
    "player.permissions.set.after": PlayerWriteAfterPayload & {
      readonly userLevel: 0 | 1 | 2 | 3;
      readonly previousUserLevel?: number;
      readonly current?: { readonly userLevel: number; readonly globalLevel: number };
    };
    /** 设置玩家本次会话的全局权限值前，可取消。 */
    "player.permissions.global.set.before": PlayerGlobalPermissionsSetBeforePayload;
    /** 设置玩家全局权限值后，包含结果与发包状态。 */
    "player.permissions.global.set.after": PlayerGlobalPermissionsSetAfterPayload;
    /** 玩家挥手动作的可取消 before gate。 */
    "player.arm.swing.before": PlayerWriteBeforePayload;
    /** 挥手请求完成后报告原版动画是否实际开始。 */
    "player.arm.swing.after": PlayerWriteAfterPayload & { readonly started?: boolean };
    /** 设置实体名称标签文本的可取消门禁。current 是门禁前的实际名称。 */
    "entity.nameTag.set.before": EntityFieldWriteBeforePayload & {
      readonly nameTag: string;
      readonly current: { readonly nameTag: string };
    };
    /** 设置实体名称标签可见性的可取消门禁。current 是门禁前的实际可见状态。 */
    "entity.nameTagVisible.set.before": EntityFieldWriteBeforePayload & {
      readonly nameTagVisible: boolean;
      readonly current: { readonly nameTagVisible: boolean };
    };
    /** 设置 Mob 潜行状态的可取消门禁，仅目标为 Mob/Player 时派发。 */
    "entity.sneaking.set.before": EntityFieldWriteBeforePayload & {
      readonly sneaking: boolean;
      readonly current: { readonly sneaking: boolean };
    };
    /** 设置 Mob 疾跑状态的可取消门禁，仅目标为 Mob/Player 时派发。 */
    "entity.sprinting.set.before": EntityFieldWriteBeforePayload & {
      readonly sprinting: boolean;
      readonly current: { readonly sprinting: boolean };
    };
    /** 设置 Mob 跳跃意图的可取消门禁；瞬时状态，可能被 AI/JumpControl 覆写。 */
    "entity.jumping.set.before": EntityFieldWriteBeforePayload & {
      readonly jumping: boolean;
      readonly current: { readonly jumping: boolean };
    };
    /** 设置 Mob 隐身状态的可取消门禁，快照同时携带名称标签可见状态。 */
    "entity.invisible.set.before": EntityFieldWriteBeforePayload & {
      readonly invisible: boolean;
      readonly current: { readonly invisible: boolean; readonly nameTagVisible: boolean };
    };
    /** 设置实体点燃时间的可取消门禁。允许原生火计时自然递减，其他燃烧变更使旧请求失效。 */
    "entity.onFire.set.before": EntityFieldWriteBeforePayload & {
      readonly seconds: number;
      readonly current: {
        readonly remainingFireTicks: number;
        readonly isOnFire: boolean;
        readonly fireImmune: boolean;
      };
    };
    /** 实体名称标签写入完成或被拒绝后的观察事件。 */
    "entity.nameTag.set.after": EntityFieldWriteAfterPayload & { readonly nameTag: string };
    /** 实体名称可见性写入完成或被拒绝后的观察事件。 */
    "entity.nameTagVisible.set.after": EntityFieldWriteAfterPayload & { readonly nameTagVisible: boolean };
    /** Mob 潜行状态写入完成或被拒绝后的观察事件。 */
    "entity.sneaking.set.after": EntityFieldWriteAfterPayload & {
      readonly sneaking: boolean;
      readonly current?: { readonly sneaking: boolean };
    };
    /** Mob 疾跑状态写入完成或被拒绝后的观察事件。 */
    "entity.sprinting.set.after": EntityFieldWriteAfterPayload & {
      readonly sprinting: boolean;
      readonly current?: { readonly sprinting: boolean };
    };
    /** Mob 跳跃意图写入完成或被拒绝后的观察事件。 */
    "entity.jumping.set.after": EntityFieldWriteAfterPayload & {
      readonly jumping: boolean;
      readonly current?: { readonly jumping: boolean };
    };
    /** Mob 隐身状态写入完成或被拒绝后的观察事件。 */
    "entity.invisible.set.after": EntityFieldWriteAfterPayload & {
      readonly invisible: boolean;
      readonly current?: { readonly isInvisible: boolean; readonly nameTagVisible: boolean };
    };
    /** 设置 Mob 拾取战利品开关的可取消门禁。 */
    "entity.canPickUpLoot.set.before": EntityFieldWriteBeforePayload & {
      readonly canPickUpLoot: boolean;
      readonly current: { readonly canPickUpLoot: boolean };
    };
    /** Mob 拾取战利品开关写入完成或被拒绝后的观察事件。 */
    "entity.canPickUpLoot.set.after": EntityFieldWriteAfterPayload & {
      readonly canPickUpLoot: boolean;
      readonly current?: { readonly canPickUpLoot: boolean };
    };
    /** 设置 Mob 持久化标记的可取消门禁。 */
    "entity.persistent.mark.before": EntityFieldWriteBeforePayload & {
      readonly persistent: true;
      readonly current: { readonly persistent: boolean };
    };
    /** Mob 持久化标记写入完成或被拒绝后的观察事件。 */
    "entity.persistent.mark.after": EntityFieldWriteAfterPayload & {
      readonly persistent: true;
      readonly current?: { readonly persistent: true };
    };
    /** 实体点燃时间写入完成或被拒绝后的观察事件。 */
    "entity.onFire.set.after": EntityFieldWriteAfterPayload & { readonly seconds: number };
    /** 修改任意 Entity 共用原生属性表的可取消门禁。 */
    "entity.attribute.set.before": EntityFieldWriteBeforePayload & {
      readonly attribute: string;
      readonly value: number;
    };
    /** 属性写入完成或拒绝后的观察事件。成功时 current.attribute 提供写后快照。 */
    "entity.attribute.set.after": EntityFieldWriteAfterPayload & {
      readonly attribute: string;
      readonly value: number;
      readonly current?: { readonly attribute: EntityAttributeSnapshot };
    };
    /** 服务端添加属性修饰器的可取消门禁。实例与完整属性旧值在恢复时复核。 */
    "entity.attribute.modifier.add.before": EntityAttributeModifierBeforePayload;
    /** 属性修饰器添加成功或拒绝后的观察事件。 */
    "entity.attribute.modifier.add.after": EntityAttributeModifierAfterPayload;
    /** 服务端删除属性修饰器的可取消门禁。不存在的 UUID 也进入门禁。 */
    "entity.attribute.modifier.remove.before": EntityAttributeModifierBeforePayload;
    /** 属性修饰器删除结果，UUID 不存在时成功返回 removed:false。 */
    "entity.attribute.modifier.remove.after": EntityAttributeModifierAfterPayload;
    /** 所有 Entity 的自定义属性附加、移除和范围修改门禁。 */
    "entity.attribute.attach.before": EntityAttributeLifecycleBeforePayload;
    "entity.attribute.attach.after": EntityAttributeLifecycleAfterPayload;
    "entity.attribute.remove.before": EntityAttributeLifecycleBeforePayload;
    "entity.attribute.remove.after": EntityAttributeLifecycleAfterPayload;
    "entity.attribute.range.set.before": EntityAttributeLifecycleBeforePayload;
    "entity.attribute.range.set.after": EntityAttributeLifecycleAfterPayload;
    /** 权威 Mob/Player 效果添加门禁，沿用原生效果合并规则。 */
    "entity.effect.add.before": EntityEffectBeforePayload;
    /** 效果添加或合并完成或拒绝后的观察事件。 */
    "entity.effect.add.after": EntityEffectAfterPayload;
    /** 权威 Mob/Player 效果移除门禁，允许 gate 等待期间自然到期。 */
    "entity.effect.remove.before": EntityEffectBeforePayload;
    /** 效果移除完成或拒绝后的观察事件。 */
    "entity.effect.remove.after": EntityEffectAfterPayload;
    /** 权威服务端玩家从当前座驾下车的可取消门禁。InteractPacket action 3 提交前重验原玩家和座驾实例，20 个游戏 tick 超时拒绝。 */
    "entity.dismount.before": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly targetEntityId: string;
      readonly operation: "dismount";
      readonly targetPosition: Vec3;
    };
    /** 权威服务端下车尝试完成或拒绝后的观察事件。 */
    "entity.dismount.after": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly targetEntityId: string;
      readonly operation: "dismount";
      readonly targetPosition: Vec3;
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly reason?: string;
    };
    /** 远程 InteractPacket action 1 与托管本地 GameMode 交互共用门禁，提交前复核双方实例、区块与完整持有物品 NBT。 */
    "entity.interact.before": EntityActionBeforePayload & { readonly operation: "interact" };
    /** 实体交互完成或拒绝后的服务端观察事件。 */
    "entity.interact.after": EntityActionAfterPayload & { readonly operation: "interact" };
    /** 远程 InteractPacket action 2 与托管本地近战共用的攻击门禁，提交前复核双方实例和完整持有物品 NBT。 */
    "entity.attack.before": EntityActionBeforePayload & { readonly operation: "attack" };
    /** 实体攻击完成或拒绝后的服务端观察事件。 */
    "entity.attack.after": EntityActionAfterPayload & { readonly operation: "attack" };
    /** 远程 UseItemPacket 与托管本地 GameMode 点击方块共用的可取消门禁，提交前复核玩家实例、完整物品和区块。 */
    "block.use.before": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly operation: "useItemOnBlock";
      /** 本地 GameMode 为 local，认证的远程 UseItemPacket 为 remote。 */
      readonly source?: "local" | "remote";
      readonly position: Vec3i;
      /** 原生目标面，范围为 0..5。 */
      readonly face: number;
      readonly block: BlockState;
      /** 点击方块所指面的相邻方块，即潜在放置目标。 */
      readonly adjacentBlock: { readonly position: Vec3i; readonly id: string; readonly aux: number };
      readonly item: ItemDescriptor | null;
      readonly selectedItem: ItemDescriptor | null;
    };
    /** 权威服务端方块使用尝试完成或拒绝后的观察事件。 */
    "block.use.after": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly operation: "useItemOnBlock";
      /** 保留触发 before 时的本地或远程来源。 */
      readonly source?: "local" | "remote";
      readonly position: Vec3i;
      /** 原生目标面，范围为 0..5。 */
      readonly face: number;
      readonly block: BlockState;
      /** 点击方块所指面的相邻方块，即潜在放置目标。 */
      readonly adjacentBlock: { readonly position: Vec3i; readonly id: string; readonly aux: number };
      readonly item: ItemDescriptor | null;
      readonly selectedItem: ItemDescriptor | null;
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly reason?: string;
    };
    /** 远程与托管本地挖掘门禁，提交前复核原玩家、完整工具 NBT、热栏链接和原区块。远程 face=-1，本地保留实际破坏面。 */
    "block.break.before": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly position: Vec3i;
      readonly source?: "local" | "remote";
      /** -1 表示远程协议未携带面，0..5 为托管本地 GameMode 的原生面。 */
      readonly face: -1 | 0 | 1 | 2 | 3 | 4 | 5;
      readonly block: BlockState;
      readonly tool: ItemDescriptor | null;
    };
    /** 权威服务端玩家破坏完成或拒绝后的观察事件。所有已加载模组都会收到同一结果。 */
    "block.break.after": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly position: Vec3i;
      readonly source?: "local" | "remote";
      /** 保留 before 的实际破坏面或未知面哨兵。 */
      readonly face: -1 | 0 | 1 | 2 | 3 | 4 | 5;
      readonly block: BlockState;
      readonly tool: ItemDescriptor | null;
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly reason?: string;
    };
    /** 方块写入前的可取消事件。覆盖普通 BlockItem，以及本地或协商远程玩家对两个空位置的门和床放置。 */
    "block.place.before": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly operation: "placeBlock";
      readonly source: "local" | "remote";
      /** 门床成对放置时设置。远程玩家需协商 AuthoritativePairedBlockPlacement。 */
      readonly placementKind?: "door" | "bed";
      /** 原版规则解析出的实际落点。 */
      readonly position: Vec3i;
      readonly face: number;
      readonly clickedPosition: Vec3i;
      readonly clickedFace: number;
      readonly clickedBlock: BlockState;
      readonly oldBlock: BlockState;
      readonly block: BlockState;
      readonly item: ItemDescriptor;
      /** 门从下到上，床从脚到头。顶层 position、oldBlock 和 block 对应第一格。 */
      readonly blocks?: readonly [
        { readonly position: Vec3i; readonly oldBlock: BlockState; readonly block: BlockState },
        { readonly position: Vec3i; readonly oldBlock: BlockState; readonly block: BlockState }
      ];
    };
    /** 同一放置尝试结算后的观察事件。currentBlock 是成功写入及原版副作用完成后的落点状态。 */
    "block.place.after": GameEventMap["block.place.before"] & {
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly currentBlock?: BlockState;
      /** 在同一世界和维度仍可读取两个目标格时，提供它们结算后的真实状态。 */
      readonly currentBlocks?: readonly [
        { readonly position: Vec3i; readonly block: BlockState },
        { readonly position: Vec3i; readonly block: BlockState }
      ];
      readonly reason?: string;
    };
    /** 原生 Mob 伤害结算造成生命值损失后的观察通知，包含玩家。 */
    "entity.damage": NativeDamageObservation & {
      /** 原生可见生命值的实际减少量。 */
      readonly amount: number;
    };
    /** 实体通过原生伤害流程完成死亡后的观察通知，包含玩家。 */
    "entity.death": NativeDamageObservation;
    /** 权威游戏线程新实体加入后的观察通知。存档恢复和跨维度迁移使用各自的原生流程。 */
    "entity.spawn": NativeEntityObservation;
    /** 模组生成 API 的可取消门禁。含生成命令的批次共同等待一次 before，20 游戏 tick 超时拒绝。 */
    "entity.spawn.before": EntitySpawnBeforePayload;
    /** 模组生成 API 的实际结果。results 逐项报告已生成、失败或提交前拒绝，spawnedCount 可大于零而 accepted=false。 */
    "entity.spawn.after": EntitySpawnAfterPayload;
    /** 模组 API 原生熄灭的可取消门禁，支持活动 Entity 和 Player。 */
    "entity.fire.extinguish.before": EntityExtinguishBeforePayload;
    /** 原生熄灭提交或拒绝后的观察，取消与失败不带 current。 */
    "entity.fire.extinguish.after": EntityExtinguishAfterPayload;
    /** 模组 API 原生点燃 TNT、TNT 矿车或 Creeper 前的可取消门禁。 */
    "entity.explosion.prime.before": EntityExplosionPrimeBeforePayload;
    /** 只报告原生点燃是否成功与提交后的实际引信/膨胀状态。 */
    "entity.explosion.prime.after": EntityExplosionPrimeAfterPayload;
    /** 修改 TNT 或 TNT矿车剩余引信前的可取消门禁。null解除，0下一原生tick起爆。 */
    "entity.explosion.fuse.set.before": EntityExplosionFuseSetBeforePayload;
    /** 剩余引信提交或拒绝后的真实结果，后续爆炸沿原生世界tick执行。 */
    "entity.explosion.fuse.set.after": EntityExplosionFuseSetAfterPayload;
    /** 设置或清除Creeper充能前的可取消门禁。 */
    "entity.creeper.powered.set.before": EntityCreeperPoweredSetBeforePayload;
    /** 原生充能标志提交或拒绝后的实际结果。 */
    "entity.creeper.powered.set.after": EntityCreeperPoweredSetAfterPayload;
    /** 绑定或迁移可拴绳Mob到同维度围栏前的可取消门禁。 */
    "entity.leash.fence.bind.before": EntityLeashFenceBindBeforePayload;
    /** 原生knot创建/复用与绑定的真实结果。创建后复核失败时createdKnot仍可能为true。 */
    "entity.leash.fence.bind.after": EntityLeashFenceBindAfterPayload;
    /** 非玩家 Mob 挂载的可取消门禁。允许原生 canAddRider 接受的同维度坐骑，包括玩家坐骑。 */
    "entity.riding.start.before": EntityRidingBeforePayload & { readonly operation: "startRiding"; readonly mountEntityId: EntityId };
    /** 挂载结算后的实际关系。changed=false 表示已在该坐骑上。 */
    "entity.riding.start.after": EntityRidingAfterPayload & { readonly operation: "startRiding"; readonly mountEntityId: EntityId };
    /** 非玩家 Mob 解除当前骑乘的可取消门禁。未骑乘时也经过门禁并可成功返回 changed=false。 */
    "entity.riding.stop.before": EntityRidingBeforePayload & { readonly operation: "stopRiding"; readonly mountEntityId: null };
    /** 下车结算后的实际关系，保留主体承载的乘员。 */
    "entity.riding.stop.after": EntityRidingAfterPayload & { readonly operation: "stopRiding"; readonly mountEntityId: null };
    /** 本地经典界面合成或协商远程背包、活动工作台配方成功提交后的观察通知。 */
    "player.craft": NativeDimensionObservation & {
      readonly playerId: string;
      readonly source: "local" | "remote";
      readonly recipeUuid: string;
      readonly craftingType: 0 | 1 | 2;
      readonly input: ReadonlyArray<Required<Pick<ItemDescriptor, "id" | "count" | "aux">>>;
      readonly output: ReadonlyArray<Required<Pick<ItemDescriptor, "id" | "count" | "aux">>>;
    };
    /** 验证后的协商远程背包 2×2 或活动工作台 3×3 配方，服务端提交物品栏前的门禁。 */
    "player.craft.before": Omit<GameEventMap["player.craft"], "observedOn" | "authoritative" | "source" | "craftingType"> & {
      readonly source: "remote";
      readonly craftingType: 0 | 2;
      /** craftingType=2 时提供服务端生成的活动工作台会话十进制字符串。 */
      readonly workbenchSessionId?: string;
      /** craftingType=2 时提供工作台整数坐标。 */
      readonly workbenchPosition?: Vec3i;
    };
    /** 远程背包或工作台配方提交或拒绝后的回执。前置配方校验失败时 input、output 为空。 */
    "player.craft.after": GameEventMap["player.craft.before"] & {
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly reason?: string;
    };
    /** 本地即时空中使用，以及远程自定义投射物和协商支持的雪球、鸡蛋、经验瓶、末影珍珠、喷溅药水门禁。 */
    "item.use.before": {
      readonly worldId: WorldId;
      readonly dimensionId: DimensionId;
      readonly playerId: string;
      readonly operation: "useItemInAir";
      readonly source: "local" | "remote";
      /** 创建门禁时服务端玩家的位置。恢复时复核原区块实例。 */
      readonly position: Vec3;
      readonly item: Required<Pick<ItemDescriptor, "id" | "count" | "aux">>;
    };
    /** 上述空中使用完成或被拒绝后的权威结果。 */
    "item.use.after": GameEventMap["item.use.before"] & {
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      /** 原生 use 返回后物品栏是否变化。创造模式发射也可能保留物品。 */
      readonly itemChanged?: boolean;
      /** 原生投掷实际尝试进入世界时，表示投射物是否已生成。 */
      readonly launched?: boolean;
      readonly reason?: string;
    };
    /** 获准并调用原生即时空中使用后的观察通知。 */
    "item.use": GameEventMap["item.use.before"] & NativeWorldObservation & {
      readonly accepted: true;
      readonly executedOn: "server";
      readonly itemChanged: boolean;
      readonly launched?: true;
    };
    /** 权威玩家进入原生持用状态后的观察通知。原生蓄力和计时照常进行。 */
    "item.use.start": HeldItemUsePayload & NativeWorldObservation & { readonly phase: "start" };
    /** 原生释放结算后的观察通知。本地与协商远程弓箭门禁结算会附 launched。 */
    "item.use.release": HeldItemUsePayload & NativeWorldObservation & {
      readonly phase: "release";
      readonly launched?: boolean;
    };
    /** 食物、牛奶或饮用药水实际完成原生结算后派发的观察通知。 */
    "item.use.complete": HeldItemUsePayload & NativeWorldObservation & { readonly phase: "complete" };
    /** 本地或协商远程玩家的服务端计时结束后，消耗、效果和容器返回前的可取消门禁。 */
    "item.use.complete.before": HeldItemUsePayload & {
      readonly phase: "complete";
      readonly playerKind: "local" | "remote";
      readonly remainingTicks: 0;
      /** 计时结束时服务端保存的位置，恢复时复核对应区块实例。 */
      readonly position: Vec3;
    };
    /** 完成阶段结算或拒绝后的回执。持用已在建立门禁时结束，completed 表示是否执行了原生完成逻辑。 */
    "item.use.complete.after": Omit<GameEventMap["item.use.complete.before"], "position"> & {
      /** 前置状态校验成功后提供。 */
      readonly position?: Vec3;
      readonly accepted: boolean;
      readonly completed: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      /** 实际提交后，选中堆叠相对原持用快照是否改变。创造能力下效果完成也可能保留原物品。 */
      readonly itemChanged?: boolean;
      /** 实际提交后的选中物品。清空槽位时为 null，前置拒绝时可能省略。 */
      readonly resultItem?: Required<Pick<ItemDescriptor, "id" | "count" | "aux">> | null;
      readonly reason?: string;
    };
    /** 本地或协商远程玩家结束持弓后，按服务端保存的蓄力与姿态发射箭前的门禁。 */
    "item.use.release.before": HeldItemUsePayload & {
      readonly phase: "release";
      readonly playerKind: "local" | "remote";
      /** 释放发生时服务端保存的玩家位置。 */
      readonly position: Vec3;
    };
    /** 上述弓箭发射门禁的结算。 */
    "item.use.release.after": GameEventMap["item.use.release.before"] & {
      readonly accepted: boolean;
      readonly executedOn: "server";
      readonly authoritative: true;
      readonly launched?: boolean;
      readonly reason?: string;
    };
    /** 权威游戏模式调用玩家原生攻击后的观察通知。实际扣血另由 entity.damage 通知。 */
    "player.attack": NativeDimensionObservation & {
      readonly playerId: string;
      readonly targetId: string;
      readonly source: "local" | "remote";
    };
    /** 规划中的玩家聊天事件。尚无宿主 hook。 */
    "player.chat": {
      readonly worldId: WorldId;
      readonly playerId: string;
      readonly message: string;
    };
    /** 本地玩家或已认证的远程管理员执行已安装的模组指令，并收到回调结算。 */
    "command.execute": NativeWorldObservation & {
      readonly playerId: string;
      readonly command: string;
      readonly args: readonly string[];
      readonly source: "local" | "remote";
      readonly success: boolean;
    };
    /** 权威世界每 5 个原生 tick 采样玩家的位置变化。playerKind 表示玩家身份，移动原因可来自模拟或传送。 */
    "entity.move": NativeEntityObservation & {
      readonly playerKind: "local" | "remote";
      readonly from: Vec3;
      readonly to: Vec3;
    };
    /** 规划中的游戏 UI 消息事件。尚无宿主 hook。 */
    "ui.message": {
      readonly worldId: WorldId;
      readonly playerId?: string;
      readonly text: string;
    };
    /** 生命周期事件在游戏事件总线中的别名。 */
    "player.join": EngineEventMap["player.join"];
    "player.leave": EngineEventMap["player.leave"];
    "world.created": EngineEventMap["world.created"];
    "world.tick": EngineEventMap["world.tick"];
    "world.stopping": EngineEventMap["world.stopping"];
  }

  /** UI/消息 before gate 公共载荷。sourceModId 标识调用方 mod。 */
  export interface UiMessageBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly text: string;
    readonly playerCount: 0;
    readonly executedOn: RuntimeSide;
    readonly authoritative: boolean;
  }

  /** UI/消息 after gate 公共结果。 */
  export interface UiMessageAfterPayload extends Omit<UiMessageBeforePayload, "playerCount"> {
    readonly playerCount: number;
    readonly accepted: boolean;
    readonly reason?: string;
  }

  /** 普通 player.sendMessage 的 before 载荷，不暴露原生玩家句柄。 */
  export interface PlayerMessageSendBeforePayload extends UiTargetMessageBeforePayload {}

  /** 原版伤害来源分类，用于 Player.hurt，不包含攻击者实体引用。 */
  export type PlayerDamageCause =
    | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
    | 10 | 11 | 12 | 14 | 15 | 16 | 17 | 18 | 19;

  /** 玩家受伤/治疗写入的 gate 载荷，healthAtGate 是开始 gate 时的快照。 */
  export interface PlayerHealthMutationBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "health.heal" | "health.hurt";
    readonly amount: number;
    readonly healthAtGate: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly cause?: PlayerDamageCause;
    readonly playerUniqueId?: string;
    readonly playerConnection?: string;
  }

  /** Player.heal/hurt after 的结果载荷。previousHealth 在应用时采样，可能与 gate 时的 healthAtGate 不同。 */
  export interface PlayerHealthMutationAfterPayload extends PlayerHealthMutationBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly previousHealth?: number;
    readonly current?: { readonly health: number; readonly maxHealth: number; readonly absorption?: number };
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface PlayerExperienceSetBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "experience.set";
    readonly level: number;
    readonly progress: number;
    readonly previous?: { readonly level: number; readonly progress: number };
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly playerUniqueId?: string;
    readonly playerConnection?: string;
  }

  export interface PlayerExperienceSetAfterPayload extends PlayerExperienceSetBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: { readonly level: number; readonly progress: number; readonly xpNeededForNextLevel: number };
  }

  export interface PlayerExperiencePickupDelayBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "experience.pickupDelay.set";
    readonly xpTakeDelay: number;
    readonly previous: { readonly xpTakeDelay: number };
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly playerUniqueId: string;
    readonly playerConnection: string;
  }

  export interface PlayerExperiencePickupDelayAfterPayload extends PlayerExperiencePickupDelayBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly previousAtCommit?: { readonly xpTakeDelay: number };
    readonly current?: { readonly xpTakeDelay: number };
  }

  /** 传送前或成功提交后的位置副本。 */
  export interface EntityTeleportState {
    /** 原版名称或自定义命名空间维度标识。 */
    readonly dimensionId: DimensionId;
    /** 当前世界目录中的原生整数槽位，仅用于诊断。 */
    readonly nativeDimensionId: number;
    /** 该维度中的实体坐标。 */
    readonly position: Vec3;
  }

  /** 单个实体或玩家传送成功后的真实游戏线程回执。 */
  export interface EntityTeleportResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    /** 实体唯一 ID，玩家回执也提供对应的 EntityUniqueID。 */
    readonly entityId: EntityId;
    /** 玩家传送时提供实际玩家名称。 */
    readonly playerId?: PlayerId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: RuntimeSide;
    readonly authoritative: boolean;
    readonly current: EntityTeleportState;
  }

  export interface EntityTeleportBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    /** 本次异步动作绑定的原生实体实例标识，宿主用它拒绝同 ID 的实体替换。 */
    readonly entityInstanceId?: string;
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly current: EntityTeleportState;
  }

  export interface EntityTeleportAfterPayload extends Omit<EntityTeleportBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityTeleportState;
  }

  /** 设置实体速度的 before 载荷。velocity 是每个游戏 tick 的世界位移向量。 */
  export interface EntityVelocitySetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    /** 原生实体实例代数，提交时还会复核原区块及旧速度。 */
    readonly entityInstanceId?: string;
    readonly dimensionId: DimensionId;
    readonly operation: "velocity.set";
    readonly velocity: Vec3;
    readonly current: { readonly velocity: Vec3 };
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
  }

  /** 实体速度写入完成或拒绝后的事件载荷。 */
  export interface EntityVelocitySetAfterPayload extends Omit<EntityVelocitySetBeforePayload, "current"> {
    readonly current?: { readonly velocity: Vec3 };
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 交给 PathfinderMob 原生 AI 使用的三维球形范围。 */
  export interface EntityRestriction {
    /** 整数方块坐标，x/z 位于世界坐标范围内，y 位于当前维度高度内。中心区块可以未加载。 */
    readonly center: Vec3;
    /** 非负有限数，转换为原生 float 后保存。半径为 0 时原生范围内没有合法坐标。 */
    readonly radius: number;
  }

  /** 服务端 PathfinderMob 当前原生活动范围。 */
  export interface EntityRestrictionState {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly nativeDimensionId: number;
    readonly type: string;
    readonly restricted: boolean;
    /** 清除范围后仍保留的原生中心坐标。 */
    readonly center: Vec3;
    /** 原生 float 半径，-1 表示未限制。 */
    readonly radius: number;
    /** 原生以主体当前方块坐标计算的 dx²+dy²+dz² < radius²，包含垂直距离。 */
    readonly withinRestriction: boolean;
    readonly tick: number;
    readonly observedOn: "server";
    readonly authoritative: true;
  }

  /** 原生活动范围修改前的纯值事件载荷。 */
  export interface EntityRestrictionBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly sourceModId?: ModId;
    readonly operation: "restriction.set";
    /** null 调用 clearRestriction，原生保留旧中心。 */
    readonly restriction: EntityRestriction | null;
    readonly previous: EntityRestrictionState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 活动范围的实际结算，初次预检失败时可省略 previous。 */
  export interface EntityRestrictionAfterPayload extends Omit<EntityRestrictionBeforePayload, "entityInstanceId" | "previous"> {
    readonly entityInstanceId?: string;
    readonly previous?: EntityRestrictionState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly reason?: string;
    readonly current?: EntityRestrictionState;
    readonly tick: number;
    readonly revision?: number;
  }

  export interface EntityRestrictionMutationResult extends EntityRestrictionBeforePayload {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityRestrictionState;
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  /** 服务端 AgableMob 子类的原生年龄及尺寸快照。 */
  export interface EntityAgeSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly type: string;
    /** 原生有符号 Age，负数表示幼年，正数表示繁殖冷却，0 为成年且无年龄冷却。原有服务器 aiStep 通常向 0 推进两次。 */
    readonly ageTicks: number;
    /** 原生 ForcedAge 值，setAge 保留此值。 */
    readonly forcedAgeTicks: number;
    /** 原生强制成长粒子计时，setAge 保留此值。 */
    readonly forcedAgeParticleTicks: number;
    readonly baby: boolean;
    /** 当前原生碰撞宽度与高度。 */
    readonly width: number;
    readonly height: number;
    readonly tick: number;
    readonly observedOn: "server";
    readonly authoritative: true;
  }
  export interface EntityAgeBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly sourceModId?: ModId;
    readonly operation: "age.set";
    /** 请求写入的原生年龄。 */
    readonly ageTicks: number;
    readonly previous: EntityAgeSnapshot;
    readonly executedOn: "server";
    readonly authoritative: true;
  }
  export interface EntityAgeAfterPayload extends Omit<EntityAgeBeforePayload, "entityInstanceId" | "previous"> {
    readonly entityInstanceId?: string;
    readonly previous?: EntityAgeSnapshot;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly current: EntityAgeSnapshot | null;
    readonly reason?: string;
    /** 正常游戏线程结算时提供，世界或宿主关闭直接取消时可省略。 */
    readonly tick?: number;
    readonly revision?: number;
  }
  export interface EntityAgeMutationResult extends Omit<EntityAgeBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly gated: true;
    readonly changed: boolean;
    readonly writeInvoked: true;
    readonly current: EntityAgeSnapshot;
    readonly tick: number;
    readonly revision: number;
  }

  /** Zombie 子类 setBaby 实际涉及的原生状态。 */
  export interface EntityBabySnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly type: string;
    readonly baby: boolean;
    /** 原生当前日光燃烧策略，setter 根据 baby 改写，物种逻辑之后仍可调整。 */
    readonly burnsInDaylight: boolean;
    readonly width: number;
    readonly height: number;
    readonly wantsToBeJockey: boolean;
    readonly tick: number;
    readonly observedOn: "server";
    readonly authoritative: true;
  }
  export interface EntityBabyBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly sourceModId?: ModId;
    readonly operation: "baby.set";
    readonly baby: boolean;
    readonly previous: EntityBabySnapshot;
    readonly executedOn: "server";
    readonly authoritative: true;
  }
  export interface EntityBabyAfterPayload extends Omit<EntityBabyBeforePayload, "entityInstanceId" | "previous"> {
    readonly entityInstanceId?: string;
    readonly previous?: EntityBabySnapshot;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly current: EntityBabySnapshot | null;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }
  export interface EntityBabyMutationResult extends Omit<EntityBabyBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly gated: true;
    readonly changed: boolean;
    readonly writeInvoked: true;
    readonly current: EntityBabySnapshot;
    readonly tick: number;
    readonly revision: number;
  }

  /** 服务端 ItemEntity 的真实运行期状态副本。 */
  export interface EntityItemState {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly nativeDimensionId: number;
    /** 原生或自定义掉落实体的资源 ID。 */
    readonly type: string;
    /** false 表示历史 Item 尚未解析，原始 NBT 保留且自然计时、拾取和客户端生成暂停。 */
    readonly itemAvailable: boolean;
    readonly item: ItemSnapshot | null;
    /** 有符号原生年龄，正常实体 tick 增加 1，到 INT_MAX 后饱和。 */
    readonly ageTicks: number;
    /** 原生移除阈值。每次实体 tick 增加年龄后比较 ageTicks >= lifetimeTicks。Age 和 Lifetime 使用 Int NBT 保存。 */
    readonly lifetimeTicks: number;
    /** max(lifetimeTicks - ageTicks, 0)，可能超过 INT_MAX，0 在下一实体 tick 检查移除。 */
    readonly remainingLifetimeTicks: number;
    /** 临时玩家拾取延迟，随实体实际 tick 递减。 */
    readonly pickupDelayTicks: number;
    /** 原生抛出计时原值，65535 为暂停哨兵。 */
    readonly throwTimeTicks: number;
    /** 原生来源 EntityUniqueID 字符串，保留 0 等原始哨兵值。 */
    readonly sourceEntityId: EntityId;
    readonly health: number;
    readonly tick: number;
    readonly observedOn: "server";
    readonly authoritative: true;
  }

  /** 原位替换掉落物堆叠前的完整权威状态。 */
  export interface EntityItemStackBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly sourceModId?: ModId;
    readonly operation: "setItemStack";
    /** 已规范化并解析为原生物品的完整请求，包含实际 count、aux 和完整 typed NBT。 */
    readonly item: ItemDescriptor;
    readonly previous: EntityItemState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 堆叠写入与同步的真实结果。发包失败仍可能已经写入，以 changed/writeInvoked/current 判断实际状态。 */
  export interface EntityItemStackAfterPayload extends Omit<EntityItemStackBeforePayload, "previous" | "entityInstanceId"> {
    readonly entityInstanceId?: string;
    readonly previous?: EntityItemState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    /** true 表示向当前相关协商观察者提交同步包成功，沿可靠有序传输继续递送。 */
    readonly synchronized: boolean;
    readonly current?: EntityItemState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  /** 掉落物年龄或寿命写入前的权威状态。 */
  export interface EntityItemLifetimeBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    readonly sourceModId?: ModId;
    readonly operation: "item.age.set" | "item.lifetime.set";
    /** 请求的完整整数值，具体范围由对应方法约定。 */
    readonly ticks: number;
    readonly previous: EntityItemState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 掉落物年龄或寿命写入的真实结算事件。初次目标预检失败时 previous 可省略。 */
  export interface EntityItemLifetimeAfterPayload extends Omit<EntityItemLifetimeBeforePayload, "previous" | "entityInstanceId"> {
    readonly entityInstanceId?: string;
    readonly previous?: EntityItemState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly reason?: string;
    readonly current?: EntityItemState;
    readonly tick: number;
    readonly revision?: number;
  }

  /** ItemEntity 拾取延迟门禁的紧凑状态副本。维度保留原有原生整数表示，外层 dimensionId 是 API 资源 ID。 */
  export interface EntityPickupDelayState {
    readonly dimensionId: number;
    readonly entityType: number;
    readonly pickupDelayTicks: number;
    readonly item: ItemSnapshot | null;
    /** 此次门禁采样或实际提交时的游戏 tick，倒计时校验使用实体自身的实际递减累计。 */
    readonly tick: number;
  }

  /** 修改 ItemEntity 拾取延迟前的状态。 */
  export interface EntityPickupDelaySetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    /** 门禁采样时的原生实例代数，同唯一 ID 重建也会使旧请求失效。 */
    readonly entityInstanceId?: string;
    readonly dimensionId: DimensionId;
    readonly operation: "pickupDelay.set";
    readonly pickupDelayTicks: number;
    readonly current: EntityPickupDelayState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** ItemEntity 拾取延迟修改完成或被拒绝后的事件载荷。 */
  export interface EntityPickupDelaySetAfterPayload extends Omit<EntityPickupDelaySetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityPickupDelayState;
  }

  /** 删除实体前的只读状态副本。 */
  export interface EntityRemoveCurrentState {
    readonly dimensionId: number;
    readonly entityType: number;
    readonly position: Vec3;
  }

  /** 实体删除 before gate 载荷。 */
  export interface EntityRemoveBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    /** 本次删除绑定的原生实例标识，等待期间同 ID 的新实例不会被误删。 */
    readonly entityInstanceId?: string;
    readonly dimensionId: DimensionId;
    readonly operation: "remove";
    readonly current: EntityRemoveCurrentState;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
  }

  /** 实体删除完成或拒绝后的事件载荷。成功删除后 current 可能为空对象。 */
  export interface EntityRemoveAfterPayload extends Omit<EntityRemoveBeforePayload, "current"> {
    readonly current?: Partial<EntityRemoveCurrentState>;
    readonly accepted: boolean;
    readonly removed?: true;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface PlayerTeleportBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly playerId: PlayerId;
    /** 模组 API before 捕获的 Player 实例代次，提交前重验。 */
    readonly playerInstanceId?: string | null;
    /** 原生玩家实例标识，提交时同时核验玩家 ID、连接与实例。 */
    readonly entityInstanceId?: string;
    readonly playerUniqueId: string;
    readonly playerConnection: string;
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly current: EntityTeleportState;
  }

  export interface PlayerTeleportAfterPayload extends Omit<PlayerTeleportBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityTeleportState;
  }

  export interface PlayerContainerOpenBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "container.open";
    readonly playerId: PlayerId;
    /** 模组 API before 捕获的 Player 实例代次，提交前重验。 */
    readonly playerInstanceId?: string | null;
    readonly playerUniqueId?: string;
    readonly playerConnection?: string;
    readonly position: Vec3i;
    readonly dimensionId: number;
    readonly blockId: string;
    readonly containerState: {
      readonly blockId: string;
      readonly dimensionId: number;
      readonly containerGeneration: string;
      readonly blockEntityId?: string;
      readonly pairedBlockEntityId?: string;
      readonly chunkInstanceId?: string;
      readonly blockData?: number;
      readonly containerSize?: number;
    };
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface PlayerContainerOpenAfterPayload extends Omit<PlayerContainerOpenBeforePayload, "containerState" | "blockId" | "dimensionId"> {
    readonly workbenchSessionId?: string;
    readonly containerState?: PlayerContainerOpenBeforePayload["containerState"];
    readonly blockId?: string;
    readonly dimensionId?: number;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: { readonly open: boolean };
    readonly containerId?: number | null;
    readonly containerType?: number | null;
    readonly openRequested?: true;
  }

  export interface WorldDefaultGameTypeSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "defaultGameType.set";
    readonly gameType: WorldDefaultGameType;
    readonly previousGameType: WorldDefaultGameType | null;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldDefaultGameTypeSetAfterPayload extends Omit<WorldDefaultGameTypeSetBeforePayload, "previousGameType"> {
    readonly previousGameType?: WorldDefaultGameType | null;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: { readonly gameType: WorldDefaultGameType };
  }

  export interface WorldForceGameTypeSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "forceGameType.set";
    readonly enabled: boolean;
    readonly previousEnabled: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldForceGameTypeSetAfterPayload extends Omit<WorldForceGameTypeSetBeforePayload, "previousEnabled"> {
    readonly previousEnabled?: boolean;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: { readonly enabled: boolean };
  }

  export interface WorldAdventureSettingsSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "adventureSettings.set";
    readonly settings: AdventureSettingsUpdate;
    readonly previous: AdventureSettings;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldAdventureSettingsSetAfterPayload extends Omit<WorldAdventureSettingsSetBeforePayload, "previous"> {
    readonly previous?: AdventureSettings;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly packetCount?: number;
    readonly current?: AdventureSettings;
  }

  export interface WorldNameSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "name.set";
    readonly name: string;
    readonly previousName: string;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldNameSetAfterPayload extends Omit<WorldNameSetBeforePayload, "previousName"> {
    readonly previousName?: string;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: { readonly name: string };
  }

  /** 生成经验球的服务端 before 载荷。 */
  export interface WorldExperienceOrbSpawnBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "experienceOrb.spawn";
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly amount: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 经验球生成完成或被拒绝后的服务端事件载荷。 */
  export interface WorldExperienceOrbSpawnAfterPayload extends WorldExperienceOrbSpawnBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly entityId?: EntityId;
  }

  /** 世界掉落物品请求选项。 */
  export interface WorldItemSpawnOptions extends RequestOptions {
    /** 掉落物拾取延迟 tick 数，省略时为 10。 */
    readonly pickupDelayTicks?: number;
    /** 初速度各分量须为有限数且位于 -10..10。省略时使用 ItemEntity 原版随机速度。 */
    readonly velocity?: Vec3;
    /** 掉落实体寿命 tick 数，范围 1..2147483647，省略时为原版 6000。使用 Int NBT 保存并在重载时恢复。 */
    readonly lifetimeTicks?: number;
  }

  /** 成功创建世界掉落物品后的回执。 */
  export interface WorldItemSpawnResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly entityId: EntityId;
    readonly position: Vec3;
    readonly item: ItemDescriptor;
    readonly pickupDelayTicks: number;
    /** ItemEntity 实际初速度；未指定时为原版随机生成值。 */
    readonly velocity: Vec3;
    /** 掉落实体实际寿命 tick 数，省略设置时使用 6000，随实体存档保留。 */
    readonly lifetimeTicks: number;
  }

  /** 生成世界掉落物的服务端 before 载荷。 */
  export interface WorldItemSpawnBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "item.spawn";
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly item: ItemDescriptor;
    readonly pickupDelayTicks: number;
    readonly velocity?: Vec3;
    readonly lifetimeTicks: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 世界掉落物生成完成或被拒绝后的服务端事件载荷。 */
  export interface WorldItemSpawnAfterPayload extends WorldItemSpawnBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    readonly entityId?: EntityId;
    readonly velocity?: Vec3;
  }

  /** 生成原版、自定义或资源方块/物品粒子的 before 载荷。 */
  export interface WorldParticleSpawnBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly operation: "particle.spawn";
    readonly dimensionId: DimensionId;
    readonly particleType: number | ItemIdentifier;
    /** 自定义粒子的命名空间 ID 与本次调用锁定的本地世界代数。 */
    readonly particleId?: ItemIdentifier;
    readonly worldGeneration?: number;
    readonly position: Vec3;
    /** 数字原版粒子的可选整数数据，例如受支持粒子的打包颜色值。 */
    readonly data?: number;
    /** 方块资源粒子使用的命名空间方块 ID。 */
    readonly blockId?: ItemIdentifier;
    /** 物品资源粒子使用的命名空间物品 ID。 */
    readonly itemId?: ItemIdentifier;
    /** 方块或物品资源粒子的辅助值。 */
    readonly aux?: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
  }

  /** 粒子生成完成或被拒绝后的结果事件载荷。 */
  export interface WorldParticleSpawnAfterPayload extends WorldParticleSpawnBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
    /** 粒子是否在本地渲染器创建成功。 */
    readonly renderedLocally?: boolean;
    /** 服务端向兼容且处于相关范围的客户端发送的包数量。 */
    readonly packetCount?: number;
  }

  /** 定向 UI/消息 before 载荷。前置目标查找失败时事件可能没有完整目标身份字段。 */
  export interface UiTargetMessageBeforePayload extends UiMessageBeforePayload {
    readonly playerId?: PlayerId;
    readonly playerUniqueId?: string;
    /** before 保存并在投递消息前重验的 Player 实例代次。 */
    readonly playerInstanceId?: string;
    readonly playerConnection?: string;
  }

  /** 定向 UI/消息 after 载荷。 */
  export interface UiTargetMessageAfterPayload extends UiMessageAfterPayload {
    readonly playerId?: PlayerId;
    readonly playerUniqueId?: string;
    /** 保留进入 before 时的 Player 实例代次。 */
    readonly playerInstanceId?: string;
    readonly playerConnection?: string;
  }

  /** Popup 用的定向标题与正文载荷。 */
  export interface UiPopupBeforePayload extends Omit<UiTargetMessageBeforePayload, "text"> {
    readonly title: string;
    readonly subtitle: string;
  }

  /** Popup after 载荷。 */
  export interface UiPopupAfterPayload extends Omit<UiTargetMessageAfterPayload, "text"> {
    readonly title: string;
    readonly subtitle: string;
  }

  /** 模组事件载荷总表，合并生命周期通知与 before/after 游戏事件。 */
  export interface ModEventMap extends EngineEventMap, GameEventMap {}

  export type ObservableEventMap = EngineEventMap & Pick<GameEventMap,
    "entity.spawn" | "entity.damage" | "entity.death" | "entity.move" | "world.chunk.load" | "world.chunk.unload" | "block.tick"
    | "world.structure.generate.after"
    | "blockEntity.place" | "blockEntity.remove" | "player.craft" | "player.attack" | "item.use"
    | "item.use.start" | "item.use.release" | "item.use.complete" | "command.execute"
    | "ui.screen.action" | "ui.screen.closed" | "network.message">;

  /** 已认证服务端聊天 before 载荷。不会暴露网络包内未经认证的 source 字段。 */
  export interface PlayerChatBeforePayload {
    /** 聊天所属世界。 */
    readonly worldId: WorldId;
    /** 由服务端连接状态确认的玩家标识。 */
    readonly playerId: PlayerId;
    /** 认证玩家名。 */
    readonly playerName: string;
    /** 通过 UTF-8 校验并通过长度检查的消息文本。 */
    readonly message: string;
  }

  /** 权威服务端聊天 after 结果。UTF-8 无效时 message 省略。 */
  export interface PlayerChatAfterPayload {
    /** 聊天所属世界。 */
    readonly worldId: WorldId;
    /** 由服务端连接状态确认的玩家标识。 */
    readonly playerId: PlayerId;
    /** 认证玩家名。 */
    readonly playerName: string;
    /** 通过 UTF-8 校验的消息文本；无效 UTF-8 时省略。 */
    readonly message?: string;
    /** 消息是否被服务端接受并广播。 */
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    /** 空消息、UTF-8 编码无效、超长、before 取消或 gate 超时的错误码。 */
    readonly reason?: "CHAT_EMPTY" | "CHAT_INVALID_UTF8" | "CHAT_TOO_LARGE" | "EVENT_GATE_CANCELED" | "EVENT_GATE_TIMEOUT" | string;
  }

  /** 玩家 Game API 写入 before/after 事件共享字段。sourceModId 仅模组 API 请求存在；网络玩家动作没有此字段。 */
  export interface PlayerWriteBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly playerId: PlayerId;
    /** 模组 API before 捕获的 Player 实例代次，空目标为 null。提交前重验，阻止同 ID 和连接下的新实例接收旧请求。 */
    readonly playerInstanceId?: string | null;
    readonly operation: string;
  }

  /** stopUsingItem 的原始请求选项。signal/timeoutMs 兼容接收，不取消或中断已入队操作。 */
  export interface PlayerStopUsingItemOptions extends RequestOptions {
    /** 玩家当前维度，支持 overworld、nether 和当前世界已创建的命名空间维度。 */
    readonly dimensionId: DimensionId;
  }

  /** releaseUsingItem 的原始选项，必须声明玩家当前维度。其他字段仅接受 RequestOptions。 */
  export interface PlayerReleaseUsingItemOptions extends PlayerStopUsingItemOptions {}

  /** stopUsingItem 前后复制的原生使用会话状态。 */
  export interface PlayerItemUseSessionSnapshot {
    /** Player::isUsingItem() 返回值。 */
    readonly using: boolean;
    /** 原生使用状态 flag（索引 4），宿主要求其与 using 一致。 */
    readonly usingStatusFlag: boolean;
    /** 原生使用会话代数的十进制字符串，停止后重启相同物品也产生不同会话。 */
    readonly sessionGeneration: string;
    /** 原生剩余使用 tick 数；gate 期间自然倒计时允许继续。 */
    readonly remainingTicks: number;
    /** 正在使用的物品完整快照，无使用物品时为 null。 */
    readonly item: ItemSnapshot | null;
    /** 原生 carried item 完整快照，空时为 null；与热栏物品分别校验。 */
    readonly carriedItem: ItemSnapshot | null;
    /** 原生手持物品选择抑制标志。 */
    readonly suppressSelectedItem: boolean;
    /** 当前热栏索引。 */
    readonly selectedSlot: number;
    /** 当前热栏链接的原生物理背包索引，-1 表示未链接。该写入会话快照保留原生哨兵值。 */
    readonly selectedInventorySlot: number;
  }

  /** 停止物品使用的有效 before gate 载荷。 */
  export interface PlayerStopUsingItemBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "itemUse.stop";
    readonly dimensionId: DimensionId;
    /** 被重新解析的玩家十进制 EntityUniqueID。 */
    readonly playerUniqueId: string;
    /** 宿主用于重验证玩家连接身份的原生值字符串，不作持久标识。 */
    readonly playerConnection: string;
    /** 门禁前的完整原生使用会话状态。 */
    readonly previous: PlayerItemUseSessionSnapshot;
  }

  /** 停止物品使用的 after 载荷。校验失败时 previous/current/stopped 可省略。 */
  export interface PlayerStopUsingItemAfterPayload extends PlayerWriteBeforePayload {
    readonly operation: "itemUse.stop";
    readonly dimensionId: DimensionId;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly previous?: PlayerItemUseSessionSnapshot;
    readonly current?: PlayerItemUseSessionSnapshot;
    readonly stopped?: boolean;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 原生释放物品前后使用的会话、背包、模式和权限值副本。 */
  export interface PlayerReleaseItemUseSessionSnapshot extends PlayerItemUseSessionSnapshot {
    readonly gameType: number;
    readonly instabuild: boolean;
    readonly userLevel: number;
    readonly globalLevel: number;
    /** 完整物理背包槽副本，空槽为 null，保留 typed NBT。 */
    readonly inventory: readonly (ItemSnapshot | null)[];
    /** 原生热栏链接的物理槽索引，保留未链接的 -1 哨兵。 */
    readonly hotbarLinks: readonly number[];
  }

  export interface PlayerReleaseUsingItemBeforePayload extends Omit<PlayerStopUsingItemBeforePayload, "operation" | "previous"> {
    readonly operation: "itemUse.release";
    readonly previous: PlayerReleaseItemUseSessionSnapshot;
  }

  export interface PlayerReleaseUsingItemAfterPayload extends Omit<PlayerStopUsingItemAfterPayload, "operation" | "previous" | "current" | "stopped"> {
    readonly operation: "itemUse.release";
    readonly previous?: PlayerReleaseItemUseSessionSnapshot;
    readonly current?: PlayerReleaseItemUseSessionSnapshot;
    /** idle 时成功返回 false，不调用 GameMode 释放路径。 */
    readonly released?: boolean;
  }

  /** 热栏映射重链接前的完整重放校验快照。 */
  export interface PlayerHotbarLinkBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "hotbar.link";
    readonly dimensionId: DimensionId;
    readonly slot: number;
    readonly inventorySlot: number | null;
    readonly playerUniqueId: string;
    readonly playerConnection: string;
    readonly itemUseGeneration: string;
    readonly targetItem: ItemSnapshot | null;
    readonly previous: PlayerHotbarSnapshot;
  }

  /** 热栏链接写入后的结果事件。 */
  export interface PlayerHotbarLinkAfterPayload extends Omit<PlayerHotbarLinkBeforePayload, "previous"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly changed?: boolean;
    readonly swappedSlot?: number | null;
    readonly current?: PlayerHotbarSnapshot;
    readonly previous?: PlayerHotbarSnapshot;
    readonly tick?: number;
    readonly revision?: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 单个物品上的原版或动态附魔快照。读取的附魔 ID 为 namespaced string。 */
  export interface PlayerEnchantment {
    /** 附魔命名空间资源 ID，例如 minecraft:sharpness 或 example:momentum。 */
    readonly id: EnchantmentIdentifier;
    /** 当前附魔等级。 */
    readonly level: number;
    /** 附魔效果激活范围。 */
    readonly activation: "equipped" | "held" | "self";
  }

  /** 写入附魔时使用的单项定义。只接受 id 与 level 两个字段，动态附魔须先注册。 */
  export interface PlayerEnchantmentInput {
    /** 已注册的附魔命名空间资源 ID，例如 minecraft:unbreaking 或 example:momentum。未知 ID 返回 ENCHANT_NOT_FOUND。 */
    readonly id: EnchantmentIdentifier;
    /** 要设置的附魔等级，必须处于该原版或动态附魔定义的 minLevel..maxLevel。 */
    readonly level: number;
  }

  /** 附魔读取结果中的物品与原版/动态附魔快照。动态附魔在兼容定义已加载时可读。 */
  export interface PlayerEnchantmentsSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 读取附魔的背包槽位，范围 0..44。 */
    readonly slot: number;
    /** 当前槽位物品的命名空间 ID，空槽时为 null。 */
    readonly itemId: ItemIdentifier | null;
    /** 当前物品上的有效附魔。旧存档 ShortTag 附魔 ID 会兼容读取。 */
    readonly enchantments: readonly PlayerEnchantment[];
    /** 快照所在执行端。 */
    readonly observedOn: "client" | "server";
    /** 服务端 Level 返回 true，客户端本地副本返回 false。 */
    readonly authoritative: boolean;
    readonly tick: number;
    readonly revision: number;
  }

  /** 附魔替换成功后 current 字段的值副本。 */
  export interface PlayerEnchantmentsCurrent {
    readonly slot: number;
    readonly item: ItemSnapshot;
    readonly enchantments: readonly PlayerEnchantment[];
    /** 读取旧 NBT 失败时可能出现的错误码。 */
    readonly enchantmentsError?: string;
  }

  /** 玩家附魔整体替换结果。 */
  export interface PlayerEnchantmentsMutationResult extends PlayerMutationResult {
    /** 被修改的背包槽位。 */
    readonly slot: number;
    /** 写入后的完整物品与附魔快照。 */
    readonly current?: PlayerEnchantmentsCurrent;
  }

  /** 设置玩家经验等级与进度的成功结果。 */
  export interface PlayerExperienceMutationResult extends PlayerMutationResult {
    readonly current: {
      readonly level: number;
      readonly progress: number;
      readonly xpNeededForNextLevel: number;
    };
  }

  /** 玩家绝对生命值写入后的实际值，保留双侧执行和原生生命效果。 */
  export interface PlayerHealthSetResult extends PlayerMutationResult {
    readonly current: { readonly health: number; readonly maxHealth: number };
  }

  /** 设置经验拾取延迟后的当前值。计时仍会按玩家 tick 自然递减。 */
  export interface PlayerExperiencePickupDelayResult extends PlayerMutationResult {
    readonly current: { readonly xpTakeDelay: number };
  }

  /** 玩家写入成功后的当前状态，其形状按操作种类变化。 */
  export type PlayerWriteCurrentState =
    | {
        readonly level: number;
        readonly progress: number;
        readonly xpNeededForNextLevel: number;
      }
    | { readonly health: number; readonly maxHealth: number }
    | { readonly gameType: PlayerGameType; readonly isViewer: boolean }
    | { readonly isSleeping: boolean; readonly sleepTimer: number }
    | { readonly open: boolean }
    | { readonly userLevel: number; readonly globalLevel: number }
    | { readonly hunger: number; readonly saturation: number; readonly exhaustion: number }
    | {
        readonly effectPresent: boolean;
        readonly durationTicks?: number;
        readonly amplifier?: number;
        readonly ambient?: boolean;
        readonly showParticles?: boolean;
      }
    | { readonly selectedSlot: number }
    | PlayerInventorySlotCurrent
    | PlayerEnchantmentsCurrent
    | PlayerItemUseSessionSnapshot
    | {
        readonly requested: number;
        readonly accepted: number;
        readonly remainder: number;
      }
    | PlayerAbilitiesUpdate;

  /** 玩家写入 after 事件共享结果。被取消或超时的写入带 reason。 */
  export interface PlayerWriteAfterPayload extends PlayerWriteBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    /** 字段随写入类型变化。成功写入提供实际值，效果原生调用抛异常时也提供当时的实际效果状态。 */
    readonly current?: PlayerWriteCurrentState;
  }

  /** 实体字段 Game API 写入 before/after 事件共享字段。sourceModId 仅模组 API 请求存在；网络玩家动作没有此字段。 */
  export interface EntityFieldWriteBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    /** 门禁采样时的原生实体实例代数。实体重建后，即使唯一 ID 相同，旧请求也会被拒绝。 */
    readonly entityInstanceId?: string;
    readonly dimensionId: DimensionId;
    readonly operation: string;
  }

  /** 实体字段写入成功后的当前状态副本。 */
  export interface EntityFieldWriteCurrentState {
    readonly nameTag: string;
    readonly nameTagVisible: boolean;
    readonly isOnFire: boolean;
  }

  /** Mob::heal 使用的原生生命属性值快照。整数 health 与 float healthValue 分别保留，不互相替代。 */
  export interface EntityHealthState {
    /** Mob::getHealth() 的整数视图。 */
    readonly health: number;
    /** Mob::getMaxHealth() 的整数视图。 */
    readonly maxHealth: number;
    /** SharedAttributes::HEALTH 实际当前浮点值。 */
    readonly healthValue: number;
    /** 实际生命属性下界。 */
    readonly minHealthValue: number;
    /** 实际生命属性上界。 */
    readonly maxHealthValue: number;
  }

  /** 非玩家 Mob 治疗后的生命值与既有实体写入字段副本。 */
  export interface EntityHealCurrentState extends EntityHealthState, EntityFieldWriteCurrentState {
    readonly isInvisible: boolean;
    readonly sneaking: boolean;
    readonly sprinting: boolean;
    readonly canPickUpLoot: boolean;
    readonly persistent: boolean;
    readonly jumping: boolean;
  }

  /** 非玩家 Mob 原生治疗前的服务端 gate 载荷。 */
  export interface EntityHealBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "health.heal";
    /** 请求原生治疗点数，1..2147483647 整数。 */
    readonly amount: number;
    /** 当前实体原生枚举类型数值。 */
    readonly entityType: number;
    readonly entityUniqueId: EntityId;
    /** 门禁前实际整数/浮点生命值及上下界。恢复时严格复核，不覆盖其他生命值变化。 */
    readonly previous: EntityHealthState;
  }

  /** 非玩家 Mob 治疗成功或拒绝的服务端 after 载荷。失败校验可能尚未取得 previous。 */
  export interface EntityHealAfterPayload extends EntityFieldWriteBeforePayload {
    readonly operation: "health.heal";
    readonly amount: number;
    readonly entityType?: number;
    readonly previous?: EntityHealthState;
    readonly current?: EntityHealCurrentState;
    /** 实际浮点生命值差，可为 0，满血或原生 delegate 拒绝均不保证恢复生命。 */
    readonly healed?: number;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 非玩家 Mob 原生伤害选项，伤害源必须是同维度仍可用的实体。 */
  export interface EntityHurtOptions extends RequestOptions {
    /** 伤害归因实体的十进制 EntityUniqueID，例如箭的发射者。省略/null 使用无实体来源。 */
    readonly sourceEntityId?: EntityId | null;
    /** 直接致伤实体的十进制 EntityUniqueID，例如箭。设置时必须同时提供 sourceEntityId。 */
    readonly damagingEntityId?: EntityId | null;
  }

  /** 伤害入口取得的生命属性与原生存活/移除状态副本。 */
  export interface EntityHurtHealthState extends EntityHealthState {
    readonly alive: boolean;
    readonly removed: boolean;
  }

  /** 调用虚函数 Mob::hurt 前的载荷，游戏线程在 before 完成后复核原生状态。 */
  export interface EntityHurtBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "health.hurt";
    readonly amount: number;
    readonly cause: PlayerDamageCause;
    readonly entityInstanceId: string;
    /** 实际归因实体，无实体来源时为 null。 */
    readonly sourceEntityId: EntityId | null;
    /** 实际直接致伤实体。仅提供 sourceEntityId 时与 sourceEntityId 相同。 */
    readonly damagingEntityId: EntityId | null;
    readonly previous: EntityHurtHealthState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 非玩家 Mob 原生伤害的成功或拒绝事件。早期拒绝时可能没有生命快照。 */
  export interface EntityHurtAfterPayload extends EntityFieldWriteBeforePayload {
    readonly operation: "health.hurt";
    readonly amount: number;
    readonly cause: PlayerDamageCause;
    readonly sourceEntityId: EntityId | null;
    readonly damagingEntityId: EntityId | null;
    readonly entityInstanceId?: string;
    readonly previous?: EntityHurtHealthState;
    /** 调用后的实际生命快照，原生回调令属性无效时为 null。 */
    readonly current?: EntityHurtHealthState | null;
    /** 虚函数 hurt 的原生布尔返回值。 */
    readonly hurt?: boolean;
    /** max(0, 调用前 healthValue - 调用后 healthValue)，属性无效时为 null。 */
    readonly actualDamage?: number | null;
    /** 调用后 healthValue - 调用前 healthValue，属性无效时为 null。 */
    readonly healthChange?: number | null;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 设置 Mob AI 目标前的主体和现有目标快照。 */
  export interface EntityTargetSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "target.set";
    readonly targetEntityId: EntityId | null;
    readonly current: {
      readonly subjectPointer: string;
      readonly subjectType: number;
      readonly targetEntityId: EntityId | null;
      readonly targetPointer: string | null;
      /** before 捕获的旧目标实例代次，空目标为 null。 */
      readonly targetInstanceId?: string | null;
      readonly targetType: number | null;
      readonly targetDimensionId: number | null;
      /** before 捕获的请求目标实例代次，清除目标时为 null。 */
      readonly requestedTargetInstanceId?: string | null;
    };
  }

  /** 设置 Mob AI 目标完成或拒绝后的服务端事件。 */
  export interface EntityTargetSetAfterPayload extends Omit<EntityTargetSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityTargetSetBeforePayload["current"];
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 设置 Mob persistenceRequired 标志前的校验快照。 */
  export interface EntityPersistenceSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "persistent.set";
    readonly persistent: boolean;
    readonly current: {
      readonly persistent: boolean;
      readonly subjectPointer: string;
      readonly subjectType: number;
    };
  }

  /** 设置 Mob persistenceRequired 标志后的结果事件。 */
  export interface EntityPersistenceSetAfterPayload extends Omit<EntityPersistenceSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityPersistenceSetBeforePayload["current"];
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 修改 Mob 拴绳 holder 前的校验快照。 */
  export interface EntityLeashHolderSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "leashHolder.set";
    readonly holderEntityId: EntityId | null;
    readonly dropItem: boolean;
    readonly current: {
      readonly subjectPointer: string;
      readonly subjectType: number;
      readonly isLeashed: boolean;
      readonly leashHolderEntityId: EntityId | null;
      readonly holderPointer: string | null;
      /** before 捕获的旧 holder 实例代次，未拴绳或 holder 已不可解析时为 null。 */
      readonly leashHolderInstanceId?: string | null;
      readonly holderType: number | null;
      readonly holderDimensionId: number | null;
      readonly requestedHolderPointer: string | null;
      /** before 捕获的请求 holder 实例代次，解除拴绳时为 null。 */
      readonly requestedHolderInstanceId?: string | null;
      readonly requestedHolderType: number | null;
      readonly requestedHolderDimensionId: number | null;
    };
  }

  /** 修改 Mob 拴绳 holder 后的服务端结果。 */
  export interface EntityLeashHolderSetAfterPayload extends Omit<EntityLeashHolderSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityLeashHolderSetBeforePayload["current"];
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 修改 TamableAnimal 主人前的主体、旧主人和新主人快照。 */
  export interface EntityOwnerSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "owner.set";
    readonly ownerPlayerId: PlayerId;
    readonly current: {
      readonly subjectPointer: string;
      readonly subjectType: number;
      readonly isTame: boolean;
      readonly ownerPlayerId: PlayerId | null;
      readonly ownerPointer: string | null;
      /** before 捕获的旧主人实例代次，无主人或主人已不可解析时为 null。 */
      readonly ownerInstanceId?: string | null;
      readonly ownerType: number | null;
      readonly ownerDimensionId: number | null;
      readonly requestedOwnerPointer: string;
      /** before 捕获的请求主人实例代次，提交时重新核对。 */
      readonly requestedOwnerInstanceId?: string;
      readonly requestedOwnerType: number;
      readonly requestedOwnerDimensionId: number;
    };
  }

  /** 修改 TamableAnimal 主人后的服务端结果。 */
  export interface EntityOwnerSetAfterPayload extends Omit<EntityOwnerSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityOwnerSetBeforePayload["current"];
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** Villager 交易资料描述。仅保存和匹配资料，uses/maxUses 沿原生 Int 范围。 */
  export interface EntityTradeOfferDescriptor {
    /** 主输入物品，count 省略为 1，aux 省略为 0。 */
    readonly buyA: ItemDescriptor;
    /** 可选第二输入，null 表示没有第二输入。 */
    readonly buyB?: ItemDescriptor | null;
    /** 输出物品，数量仍须符合该物品原生最大堆叠。 */
    readonly sell: ItemDescriptor;
    /** 已使用次数，0..2147483647，省略为 0。 */
    readonly uses?: number;
    /** 最大使用次数，0..2147483647，省略为 7；uses 达到此值时配方停用。 */
    readonly maxUses?: number;
    /** 奖励经验标记，省略 true；本方法保存该标记。 */
    readonly rewardExp?: boolean;
  }

  /** 已完整解析的交易资料值副本，可直接复用于 setOffers。 */
  export interface EntityTradeOffer {
    readonly buyA: ItemSnapshot;
    readonly buyB: ItemSnapshot | null;
    readonly sell: ItemSnapshot;
    readonly uses: number;
    readonly maxUses: number;
    readonly rewardExp: boolean;
  }

  /** 服务端 Villager 交易资料快照，列表保留原生记录顺序。 */
  export interface EntityOffersSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly offers: readonly EntityTradeOffer[];
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 交易资料替换的可取消 before 值，20 个游戏 tick 超时拒绝。 */
  export interface EntityOffersSetBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    readonly previous: readonly EntityTradeOffer[];
    readonly offers: readonly EntityTradeOffer[];
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 实际交易资料写后状态。原生异常后保留已发生的整表替换结果。 */
  export interface EntityOffersSetAfterPayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly previous?: readonly EntityTradeOffer[];
    readonly offers?: readonly EntityTradeOffer[];
    readonly current: readonly EntityTradeOffer[] | null;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    /** 正常游戏线程结算提供，世界或宿主关闭直接取消时可以省略。 */
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface EntityOffersMutationResult extends Omit<EntityOffersSetAfterPayload, "sourceModId" | "accepted" | "previous" | "current"> {
    readonly accepted: true;
    readonly gated: true;
    readonly previous: readonly EntityTradeOffer[];
    readonly current: readonly EntityTradeOffer[];
    readonly tick: number;
    readonly revision: number;
  }

  /** EnderMan 原生携带槽仅存储资源名和 0..255 aux，null 表示空槽。 */
  export interface EntityCarryingBlockDescriptor {
    readonly id: string;
    /** 省略为 0，必须为 0..255 整数。 */
    readonly aux?: number;
  }

  /** 服务端 EnderMan 携带槽值副本，支持基于 EnderMan 的自定义实体。 */
  export interface EntityCarryingBlockSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    /** false 表示原资料仍保留且无法解析，block 为 null。 */
    readonly carryingBlockAvailable: boolean;
    /** 可用空槽为 null。携带槽不保存方块实体、容器、地图或命名 states。 */
    readonly block: EntityCarryingBlockDescriptor | null;
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 携带槽写入的可取消 before 值，最多等待 20 个游戏 tick。 */
  export interface EntityCarryingBlockSetBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    readonly previous: EntityCarryingBlockSnapshot;
    readonly block: EntityCarryingBlockDescriptor | null;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 真实携带槽写入结算，原生异常后保留已经发生的实际变化。 */
  export interface EntityCarryingBlockSetAfterPayload extends Omit<EntityCarryingBlockSetBeforePayload, "previous" | "block"> {
    readonly previous?: EntityCarryingBlockSnapshot;
    readonly block?: EntityCarryingBlockDescriptor | null;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly current: EntityCarryingBlockSnapshot | null;
    /** 正常游戏线程结算提供，世界关闭直接取消时可以省略。 */
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface EntityCarryingBlockMutationResult extends Omit<EntityCarryingBlockSetAfterPayload, "sourceModId" | "previous" | "current" | "accepted"> {
    readonly accepted: true;
    readonly gated: true;
    readonly previous: EntityCarryingBlockSnapshot;
    readonly current: EntityCarryingBlockSnapshot;
    readonly tick: number;
    readonly revision: number;
  }

  /** FallingBlock 原生资料仅保存命名空间方块 ID 和 aux，写入必须为非 AIR 方块。 */
  export interface EntityFallingBlockDescriptor {
    readonly id: string;
    /** 0..255 整数，省略为 0。 */
    readonly aux?: number;
  }

  /** 服务端下落方块的实际资料与生命周期快照。 */
  export interface EntityFallingBlockSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly dimensionId: DimensionId;
    /** false 表示完整原 Tile/Data/Time 仍保留但未激活。 */
    readonly fallingBlockAvailable: boolean;
    /** 未解析或当前原生资料为空时为 null。 */
    readonly block: EntityFallingBlockDescriptor | null;
    /** 原生下落计时。setFallingBlock 保留当前值，正常 tick 继续推进。 */
    readonly fallTimeTicks: number;
    /** 0 为下落，1 为已经落地并等待移除。 */
    readonly removalState: number;
    readonly removalTicks: number;
    readonly brokenOnImpact: boolean;
    /** 由当前 HeavyBlock::falling 原生规则派生，铁砧为 true。 */
    readonly hurtEntities: boolean;
    readonly creative: boolean;
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityFallingBlockSetBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    readonly previous: EntityFallingBlockSnapshot;
    readonly block: EntityFallingBlockDescriptor;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 原生异常也报告实际 current，已经发生的资料变化继续保留。 */
  export interface EntityFallingBlockSetAfterPayload extends Omit<EntityFallingBlockSetBeforePayload, "previous" | "block"> {
    readonly previous?: EntityFallingBlockSnapshot;
    readonly block?: EntityFallingBlockDescriptor;
    readonly accepted: boolean;
    readonly reason?: string;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly current: EntityFallingBlockSnapshot | null;
    /** 世界或宿主关闭直接取消时可以省略。 */
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface EntityFallingBlockMutationResult extends Omit<EntityFallingBlockSetAfterPayload, "sourceModId" | "previous" | "current" | "accepted"> {
    readonly accepted: true;
    readonly gated: true;
    readonly previous: EntityFallingBlockSnapshot;
    readonly current: EntityFallingBlockSnapshot;
    readonly tick: number;
    readonly revision: number;
  }

  /** Mob 当前装备槽的 JSON 值快照。 */
  export interface EntityEquipmentSlotsSnapshot {
    readonly hand: ItemSnapshot | null;
    readonly helmet: ItemSnapshot | null;
    readonly chestplate: ItemSnapshot | null;
    readonly leggings: ItemSnapshot | null;
    readonly boots: ItemSnapshot | null;
  }

  /** 读取 Mob 装备后的值副本。 */
  export interface EntityEquipmentSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly entityType: number;
    readonly equipment: {
      /** 当前激活护甲是否来自已完整解析的独立 Armor 存档。完整装备读取在 false 时拒绝。 */
      readonly armorAvailable: boolean;
      /** 当前激活手持是否已完整解析。手持历史值未解析时，完整装备读取拒绝，独立护甲写仍可返回此值 false。 */
      readonly carriedItemAvailable: boolean;
      readonly slots: EntityEquipmentSlotsSnapshot;
      readonly slotIndices: {
        readonly hand: 0;
        readonly helmet: 0;
        readonly chestplate: 1;
        readonly leggings: 2;
        readonly boots: 3;
      };
      readonly hand: ItemSnapshot | null;
      readonly carriedItem: ItemSnapshot | null;
      readonly armor: {
        readonly helmet: ItemSnapshot | null;
        readonly chestplate: ItemSnapshot | null;
        readonly leggings: ItemSnapshot | null;
        readonly boots: ItemSnapshot | null;
      };
    };
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 修改装备槽前的重放校验快照。 */
  export interface EntityEquipmentSlotSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "equipment.slot.set";
    readonly slot: EntityEquipmentSlot;
    readonly item: ItemDescriptor | null;
    readonly itemResourceId: ItemIdentifier | null;
    readonly current: {
      readonly subjectPointer: string;
      readonly subjectType: number;
      readonly dimensionId: number;
      readonly equipment: EntityEquipmentSnapshot["equipment"];
    };
  }

  /** 修改装备槽后的服务端事件。 */
  export interface EntityEquipmentSlotSetAfterPayload extends Omit<EntityEquipmentSlotSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntityEquipmentSlotSetCurrentState;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  export interface EntityEquipmentSlotSetCurrentState extends EntityFieldWriteCurrentState {
    readonly isInvisible: boolean;
    readonly isLeashed: boolean;
    readonly leashHolderEntityId: EntityId | null;
    readonly sneaking: boolean;
    readonly sprinting: boolean;
    readonly canPickUpLoot: boolean;
    readonly persistent: boolean;
    readonly jumping: boolean;
    readonly equipment: EntityEquipmentSnapshot["equipment"];
  }

  /** 写入 Entity::airSupply 前的主体与旧值快照。 */
  export interface EntityAirSupplySetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "airSupply.set";
    readonly airSupply: number;
    readonly current: {
      readonly subjectPointer: string;
      readonly subjectType: number;
      readonly dimensionId: number;
      readonly airSupply: number;
    };
  }

  export interface EntityAirSupplySetAfterPayload extends Omit<EntityAirSupplySetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: EntityFieldWriteCurrentState & {
      readonly isInvisible: boolean;
      readonly isLeashed: boolean;
      readonly leashHolderEntityId: EntityId | null;
      readonly airSupply: number;
      readonly sneaking?: boolean;
      readonly sprinting?: boolean;
      readonly canPickUpLoot?: boolean;
      readonly persistent?: boolean;
      readonly jumping?: boolean;
      readonly isTame?: boolean;
      readonly ownerEntityId?: EntityId | null;
    };
  }

  /** 写入 HumanoidMonster 装备槽后的结果。 */
  export interface EntityEquipmentMutationResult extends Omit<EntityWriteResult, "current"> {
    readonly current: EntityEquipmentSlotSetCurrentState;
  }

  /** 设置 Entity/NBT Air short 后的通用实体快照回执。 */
  export interface EntityAirSupplyMutationResult extends Omit<EntityWriteResult, "current"> {
    readonly current: EntityFieldWriteCurrentState & {
      readonly isInvisible: boolean;
      readonly isLeashed: boolean;
      readonly leashHolderEntityId: EntityId | null;
      readonly airSupply: number;
      readonly sneaking?: boolean;
      readonly sprinting?: boolean;
      readonly canPickUpLoot?: boolean;
      readonly persistent?: boolean;
      readonly jumping?: boolean;
      readonly isTame?: boolean;
      readonly ownerEntityId?: EntityId | null;
    };
  }

  export interface EntitySittingSetBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "sitting.set";
    readonly sitting: boolean;
    readonly current: { readonly subjectPointer: string; readonly subjectType: number; readonly dimensionId: number; readonly sitting: boolean };
  }

  export interface EntitySittingSetAfterPayload extends Omit<EntitySittingSetBeforePayload, "current"> {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly current?: EntitySittingCurrentState;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 支持 SitGoal 的驯服动物坐姿写入后的值快照。 */
  export interface EntitySittingCurrentState extends EntityFieldWriteCurrentState {
    readonly isInvisible: boolean;
    readonly isLeashed: boolean;
    readonly leashHolderEntityId: EntityId | null;
    readonly sneaking: boolean;
    readonly sprinting: boolean;
    readonly canPickUpLoot: boolean;
    readonly persistent: boolean;
    readonly jumping: boolean;
    readonly isTame: boolean;
    readonly ownerEntityId: EntityId | null;
    readonly sitting: boolean;
  }

  export interface EntitySittingMutationResult extends Omit<EntityWriteResult, "current"> {
    readonly current: EntitySittingCurrentState;
  }

  /** 实体字段写入 after 事件共享结果。取消/超时时 reason 有值且 current 省略。 */
  export interface EntityFieldWriteAfterPayload extends EntityFieldWriteBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current?: EntityFieldWriteCurrentState;
  }

  /** 玩家对实体发起 interact/attack 时，在服务端游戏线程复制的重放校验快照。 */
  export interface EntityActionBeforePayload {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly playerId: PlayerId;
    readonly targetEntityId: EntityId;
    /** EntityTypeToString 返回的原版实体类型名，例如 Zombie、Player 或 unknown。 */
    readonly targetType: string;
    /** 权威玩家操作的语义名称。 */
    readonly operation: "interact" | "attack";
    readonly source: "local" | "remote";
    readonly playerPosition: Vec3;
    readonly targetPosition: Vec3;
    /** 事件派发时玩家选中的背包槽位。 */
    readonly selectedSlot: number;
    /** 事件派发时选中槽位中的物品快照，无有效物品时为 null。 */
    readonly heldItem: ItemDescriptor | null;
  }

  /** 实体操作 gate 结束后的服务端权威结果。 */
  export interface EntityActionAfterPayload extends EntityActionBeforePayload {
    /** 攻击为 true 表示已调用 GameMode::attack，伤害结算通过 entity.damage 观察。交互使用 GameMode::interact 返回值。 */
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
  }

  /** 每个事件实例共享的元数据。 */
  export interface EventMetadata {
    /** 宿主为本次派发生成的唯一事件标识。 */
    readonly eventId: string;
    /** 当前事件名称。 */
    readonly name: string;
    /** 当前事件的作用域信号，dispatch 完成后进入 aborted 状态。外部 RequestOptions.signal 用于取消 before 默认阶段。 */
    readonly signal: ModAbortSignal;
  }

  /** events.dispatch 完成后的状态。 */
  export interface EventDispatchResult {
    /** 本次派发的唯一事件标识。 */
    readonly eventId: string;
    /** before 阶段是否取消了默认行为。 */
    readonly canceled: boolean;
    /** 取消原因。 */
    readonly cancellationReason?: string;
    /** 默认行为返回的 JSON 结果。 */
    readonly result?: JsonValue;
  }

  /** 默认行为执行前的事件对象。 */
  export interface BeforeEvent<T = unknown> extends EventMetadata {
    /** 只读事件载荷副本。不能保存游戏对象指针。 */
    readonly data: Readonly<T>;
    /** 当前事件是否支持取消。 */
    readonly cancelable: boolean;
    /** 是否已经调用 cancel 或 preventDefault。 */
    readonly defaultPrevented: boolean;
    /** 当前取消原因。 */
    readonly cancellationReason?: string;
    /** 取消可取消事件的默认行为。返回是否成功。 */
    /** @param reason 可选的诊断原因。 */
    cancel(reason?: string): boolean;
    /** cancel 的兼容别名。 */
    /** @param reason 可选的诊断原因。 */
    preventDefault(reason?: string): boolean;
    /** 注册必须在默认行为前完成的异步检查。 */
    /** @param promise 要等待的 Promise 或 thenable。 */
    waitUntil(promise: PromiseLike<unknown>): void;
  }

  /** 默认行为完成或被取消后的事件对象。 */
  export interface AfterEvent<T = unknown> extends EventMetadata {
    /** 只读事件载荷副本。 */
    readonly data: Readonly<T>;
    /** 默认行为是否被 before 阶段取消。 */
    readonly canceled: boolean;
    /** 取消原因。 */
    readonly cancellationReason?: string;
    /** 默认行为产生的 JSON 结果。 */
    readonly result?: JsonValue;
  }

  /** 可同步返回或异步返回的事件监听函数。 */
  export type EventListener<T> =
    (event: T) => void | Promise<void>;

  /** 模组事件总线。所有监听器都在当前 Node isolate 执行。卸载时排队派发以 MOD_UNLOADED 拒绝，活动事件 signal 会 abort，正在运行的 JS Promise 不会被强制终止。卸载后重新订阅同步抛出 MOD_UNLOADED，emit/dispatch 返回拒绝的 Promise，off 保持幂等 no-op。 */
  export interface EventBus {
    /** 注册默认行为前监听器。回调始终在当前 Node isolate 串行或并行调度，不会占用游戏线程。 */
    /** @param name 事件名称。 */
    /** @param listener 接收 BeforeEvent 的回调。 */
    /** @param options 优先级、串行策略和 before 监听器等待超时。 */
    before<K extends keyof ModEventMap>(
      name: K,
      listener: EventListener<BeforeEvent<ModEventMap[K]>>,
      options?: EventListenerOptions
    ): Subscription;
    /** 注册默认行为前的泛型事件监听器。 */
    /** @param name 事件名称。 */
    /** @param listener 接收 BeforeEvent 的回调。 */
    /** @param options 优先级、串行策略和 before 监听器等待超时。 */
    before<T = unknown>(
      name: string,
      listener: EventListener<BeforeEvent<T>>,
      options?: EventListenerOptions
    ): Subscription;
    /** 注册默认行为完成后的监听器。取消不会阻止 after 阶段，回调始终在 Node isolate 调度。 */
    /** @param name 事件名称。 */
    /** @param listener 接收 AfterEvent 的回调。 */
    /** @param options 优先级、串行策略和取消信号。 */
    after<K extends keyof ModEventMap>(
      name: K,
      listener: EventListener<AfterEvent<ModEventMap[K]>>,
      options?: EventListenerOptions
    ): Subscription;
    /** 注册默认行为完成后的泛型事件监听器。 */
    /** @param name 事件名称。 */
    /** @param listener 接收 AfterEvent 的回调。 */
    /** @param options 优先级、串行策略和取消信号。 */
    after<T = unknown>(
      name: string,
      listener: EventListener<AfterEvent<T>>,
      options?: EventListenerOptions
    ): Subscription;
    /** 派发模组自定义事件并等待 before 和 after 阶段。before 返回 false、调用 cancel 或 waitUntil 失败会记录在结果中，取消本身不会使 Promise 拒绝。RequestOptions.signal 可取消默认阶段。 */
    /** @param name 自定义事件名称。 */
    /** @param data 只读事件载荷。 */
    /** @param options signal 可取消事件 before 阶段；timeoutMs 由 EventListenerOptions 控制，不在此处生效。 */
    dispatch<T = unknown>(
      name: string,
      data: T,
      options?: RequestOptions
    ): Promise<EventDispatchResult>;
    /** 注册生命周期或游戏完成事件监听器。engine.init 的 Promise 参与内容冻结前的启动等待；world.tick 的 Promise 参与本次模拟完成确认。自行启动且不返回的任务由模组管理生命周期。 */
    /** @param name 事件名称。 */
    /** @param listener 接收事件载荷的回调。 */
    /** @param options 优先级、并发策略和取消信号。 */
    on<K extends keyof ObservableEventMap>(
      name: K,
      listener: (event: ObservableEventMap[K]) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    /** 注册泛型完成事件监听器。 */
    /** @param name 事件名称。 */
    /** @param listener 接收事件载荷的回调。 */
    /** @param options 优先级、并发策略和取消信号。 */
    on<T = unknown>(
      name: string,
      listener: (event: T) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    /** 注册只执行一次的生命周期事件监听器。engine.init 的返回 Promise 同样参与启动等待。 */
    /** @param name 事件名称。 */
    /** @param listener 接收事件载荷的回调。 */
    /** @param options 优先级、并发策略和取消信号。 */
    once<K extends keyof ObservableEventMap>(
      name: K,
      listener: (event: ObservableEventMap[K]) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    /** 注册只执行一次的泛型事件监听器。 */
    /** @param name 事件名称。 */
    /** @param listener 接收事件载荷的回调。 */
    /** @param options 优先级、并发策略和取消信号。 */
    once<T = unknown>(
      name: string,
      listener: (event: T) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    /** 取消已注册订阅。重复调用安全，已开始的回调继续完成，后续派发跳过该订阅。模组卸载后保持幂等。 */
    /** @param subscription on、once、before 或 after 返回的订阅句柄。 */
    off(subscription: Subscription): void;
  }

  /** 浮点三维坐标副本。 */
  export interface Vec3 {
    /** X 轴坐标。 */
    readonly x: number;
    /** Y 轴坐标。 */
    readonly y: number;
    /** Z 轴坐标。 */
    readonly z: number;
  }

  /** 整数三维方块坐标。 */
  export interface Vec3i {
    /** X 轴方块坐标。 */
    readonly x: number;
    /** Y 轴方块坐标。 */
    readonly y: number;
    /** Z 轴方块坐标。 */
    readonly z: number;
  }

  /** 游戏线程读取出的不可变方块状态。 */
  export interface BlockState {
    /** 方块资源标识。 */
    readonly id: string;
    /** 旧版方块辅助值。 */
    readonly aux?: number;
    /** 可选的命名状态值。 */
    readonly states?: Readonly<Record<string, JsonValue>>;
  }

  /** 服务端原生电路组件的值副本。 */
  export interface CircuitState {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 组件所在方块的命名空间 ID 与辅助值。 */
    readonly block: BlockState;
    /** 此位置是否已经创建原生电路组件。 */
    readonly available: boolean;
    /** 组件当前强度，无组件时为 null。 */
    readonly strength: number | null;
    /** Producer 组件将在下次原生电路计算应用的强度，其他组件为 null。 */
    readonly pendingStrength: number | null;
    /** 原生方向索引，下、上、北、南、西、东，无方向时为 null。 */
    readonly direction: 0 | 1 | 2 | 3 | 4 | 5 | null;
    /** 原生组件是否接收直接供电。 */
    readonly directPower: boolean;
  }

  /** 电路组件强度写入回执。后续原生电路 tick 可以重新计算强度。 */
  export interface CircuitStrengthResult extends CircuitState {
    readonly previousStrength: number;
    /** 传给原生组件的目标强度。Producer 组件可能延迟到下一电路计算才改变 strength。 */
    readonly requestedStrength: number;
    readonly changed: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 电路组件强度写入前的数据。 */
  export interface CircuitStrengthBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 请求设置的强度，0 到 15。 */
    readonly strength: number;
    readonly previous: CircuitState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 电路组件强度写入后的数据。 */
  export interface CircuitStrengthAfterPayload extends CircuitStrengthBeforePayload {
    readonly accepted: boolean;
    readonly reason?: string;
    readonly result?: CircuitStrengthResult;
  }

  /** 已加载方块的计划刻队列副本。tick 使用十进制字符串，保留原生 64 位整数精度。 */
  export interface BlockTickSchedule {
    /** 方块所在世界。 */
    readonly worldId: WorldId;
    /** 方块所在维度。 */
    readonly dimensionId: DimensionId;
    /** 整数方块坐标。 */
    readonly position: Vec3i;
    /** 当前方块的命名空间 ID 和辅助值。 */
    readonly block: BlockState;
    /** 读取时的原生世界 tick。 */
    readonly worldTick: string;
    /** 当前方块类型在此坐标的全部到期 tick，按升序排列。 */
    readonly dueTicks: readonly string[];
    /** 是否存在与当前方块类型匹配的待执行计划刻。 */
    readonly pending: boolean;
  }

  /** 方块计划刻写入结果。 */
  export interface BlockTickMutationResult extends BlockTickSchedule {
    /** 是否新增或移除了计划刻。 */
    readonly changed: boolean;
    /** 新增计划刻的到期 tick，基于获准提交时的原生 tick 计算。 */
    readonly scheduledForTick?: string;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 计划刻写入前的冻结数据。 */
  export interface BlockTickBeforePayload {
    /** 发起请求的模组。 */
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly block: BlockState;
    /** 事件开始前的计划刻列表。 */
    readonly previous: BlockTickSchedule;
    /** 新增计划刻的延迟，撤销请求省略。 */
    readonly delayTicks?: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 计划刻写入后的结果。 */
  export interface BlockTickAfterPayload extends BlockTickBeforePayload {
    /** 请求是否获准并完成。 */
    readonly accepted: boolean;
    readonly reason?: string;
    readonly result?: BlockTickMutationResult;
  }

  /** 方块射线查询选项。 */
  export interface BlockRaycastOptions extends RequestOptions {
    /** 是否允许命中原版交互规则能选取的流体面。默认为 false。 */
    readonly includeLiquids?: boolean;
    /** 是否跳过没有原生碰撞形状的方块。默认为 false。 */
    readonly requireCollisionShape?: boolean;
  }

  /** 游戏线程返回的首个方块射线命中结果。 */
  export interface BlockRaycastHit {
    /** 命中的维度。 */
    readonly dimensionId: DimensionId;
    /** 射线击中方块表面的世界坐标。 */
    readonly position: Vec3;
    /** 命中方块的整数格坐标。 */
    readonly blockPosition: Vec3i;
    /** 命中方块的命名空间 ID 和 aux。 */
    readonly block: BlockState;
    /** 原生方向索引，依次为下、上、北、南、西、东。 */
    readonly face: 0 | 1 | 2 | 3 | 4 | 5;
    /** 从起点到命中点的距离，单位为方块。 */
    readonly distance: number;
  }

  /** 实体射线查询的选项，方块规则用于确定遮挡。 */
  export interface EntityRaycastOptions extends BlockRaycastOptions {
    /** 跳过此稳定实体 ID，例如发出射线的玩家。 */
    readonly excludeEntityId?: EntityId;
  }

  /** 首个未被方块遮挡的实体射线命中结果。 */
  export interface EntityRaycastHit {
    /** 命中的维度。 */
    readonly dimensionId: DimensionId;
    /** 实体选取盒表面的世界坐标。起点处于选取盒内时返回起点。 */
    readonly position: Vec3;
    /** 起点到命中点的距离，单位为方块。 */
    readonly distance: number;
    /** 命中实体的值副本，ID 可用于创建 Entity 句柄。 */
    readonly entity: EntitySnapshot;
  }

  /** 存档式结构 NBT。额外保留原生嵌套 List 与空 End List，int64 继续使用十进制字符串。 */
  export type WorldStructureNbtValue =
    | Exclude<TypedNbtValue, { readonly type: "compound" | "list" }>
    | { readonly type: "compound"; readonly value: Readonly<Record<string, WorldStructureNbtValue>> }
    | { readonly type: "list"; readonly elementType: NbtTagType | "end"; readonly value: readonly WorldStructureNbtValue[] };

  export interface WorldStructureNbt {
    readonly type: "compound";
    readonly value: Readonly<Record<string, WorldStructureNbtValue>>;
  }

  /** 模组结构中的单个方块。 */
  export interface WorldStructureBlock {
    /** 相对结构原点的整数偏移，可为负数。 */
    readonly offset: Vec3i;
    /** 命名空间方块 ID 与可选的 0 到 255 辅助值，省略辅助值时使用 0。 */
    readonly block: { readonly id: BlockIdentifier; readonly aux?: number };
    /** 完整原生 save 资料，包含容器 Items、物品 typed tag、CustomState 和全部 ModData。x/y/z 与原生内部连接坐标使用模板相对坐标，放置时重定位。 */
    /** 包含其他模组 ModData 时，捕获需额外 world.modData.readAny，放置需额外 world.modData.writeAny。缺权限整次拒绝，数据不裁剪。 */
    readonly blockEntity?: WorldStructureNbt;
  }

  /** 模板携带的完整地图数据。sourceMapId 只在模板内标识来源，每次放置分配新 ID。 */
  export interface WorldStructureMap {
    readonly sourceMapId: string;
    /** 地图原有地理维度的资源标识，跨世界按资源 ID 重新解析，像素、中心与缩放保留原值。 */
    readonly dimensionId: DimensionId;
    /** 完整 MapItemSavedData，含 65536 字节 RGBA colors、父地图引用和模板内部装饰锚点。 */
    readonly data: WorldStructureNbt;
  }

  /** 可在世界之间传递的方块结构。每个偏移只出现一次，内容最多 4096 个方块。 */
  export interface WorldStructure {
    /** 按放置顺序排列的方块，可以包含空气和不相邻的坐标。 */
    readonly blocks: readonly WorldStructureBlock[];
    /** 由容器及展示框中的地图引用形成的去重集合，含父地图闭包。同份模板中相同来源复用同一新 ID，重复放置创建新一组。 */
    readonly maps?: readonly WorldStructureMap[];
  }

  /** 放置 gate 广播的摘要，完整 typed BE、地图像素和 ModData 保留在宿主不可变命令内。 */
  export interface WorldStructureSummary {
    readonly blockCount: number;
    readonly blockEntityCount: number;
    readonly mapCount: number;
    readonly mapSourceIds: readonly string[];
    /** 此次目标范围的绝对坐标，包含 min 和 max。 */
    readonly bounds: { readonly min: Vec3i; readonly max: Vec3i };
  }

  /** 结构放置的权威服务端回执。 */
  export interface WorldStructurePlacementResult {
    /** 目标世界 ID。 */
    readonly worldId: WorldId;
    /** 目标维度。 */
    readonly dimensionId: DimensionId;
    /** 放置时使用的结构原点。 */
    readonly origin: Vec3i;
    /** 命名空间结构 ID，通过注册 ID 放置时提供。 */
    readonly structureId?: ItemIdentifier;
    /** 提交的方块数。 */
    readonly requested: number;
    /** 结算时与请求相符且与放置前不同的方块数。 */
    readonly changed: number;
    /** 放置前和结算时均与请求相符的方块数。 */
    readonly unchanged: number;
    /** 结算时仍与请求不符的绝对坐标。原版方块行为和邻居更新可影响这些位置。 */
    readonly mismatches: readonly Vec3i[];
    /** 本次实际安装完整存档资料的方块实体数。 */
    readonly blockEntitiesInstalled: number;
    /** 已实际创建的地图来源与新 ID 对照，中途失败时仍在 after.result 中保留已创建项。 */
    readonly mapsCreated: readonly { readonly sourceMapId: string; readonly mapId: string }[];
    /** 提交阶段无异常且所有最终方块/方块实体均符合请求时为 true。原生副作用不回滚。 */
    readonly completed: boolean;
    /** 操作结算时的宿主 tick。 */
    readonly tick: number;
    /** 该写操作的宿主修订序号。 */
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 结构写入前的只读请求。 */
  export interface WorldStructurePlacementBeforePayload {
    /** 发起结构写入的模组。 */
    readonly sourceModId: ModId;
    /** 目标世界 ID。 */
    readonly worldId: WorldId;
    /** 目标维度。 */
    readonly dimensionId: DimensionId;
    /** 放置时使用的结构原点。 */
    readonly origin: Vec3i;
    /** 命名空间结构 ID，通过注册 ID 放置时提供。 */
    readonly structureId?: ItemIdentifier;
    /** 待放置模板的数量、地图来源和范围摘要。完整资料可通过受权限控制的 captureStructure 获取。 */
    readonly structure: WorldStructureSummary;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 结构写入后的只读结算。 */
  export interface WorldStructurePlacementAfterPayload extends WorldStructurePlacementBeforePayload {
    /** 是否进入提交阶段。 */
    readonly accepted: boolean;
    /** 被取消、超时或放置前状态失效时的原因。 */
    readonly reason?: string;
    /** 进入提交阶段后各方块、已安装 BE 和已创建地图的实际结果，提交异常时也会提供部分结果。 */
    readonly result?: WorldStructurePlacementResult;
  }

  /** 按位置播放世界音效的参数。 */
  export interface WorldSoundOptions extends RequestOptions {
    /** 播放音量倍率，范围为 0 到 1，默认为 1。 */
    readonly volume?: number;
    /** 正数音高倍率，默认为 1。 */
    readonly pitch?: number;
  }

  /** 世界音效请求的冻结副本。 */
  export interface WorldSoundBeforePayload {
    /** 请求音效的模组 ID。 */
    readonly sourceModId: ModId;
    /** 音效所在世界。 */
    readonly worldId: WorldId;
    /** 音效所在维度。 */
    readonly dimensionId: DimensionId;
    /** 原版音效名称或已注册的命名空间音效 ID。 */
    readonly soundId: string;
    /** 播放声源的世界坐标。 */
    readonly position: Vec3;
    /** 实际请求的音量倍率。 */
    readonly volume: number;
    /** 实际请求的音高倍率。 */
    readonly pitch: number;
    /** 处理本次请求的世界侧。 */
    readonly executedOn: "client" | "server";
    /** 服务端请求可向跟踪该位置的兼容客户端发送。 */
    readonly authoritative: boolean;
  }

  /** 获准执行的世界音效分发结果。 */
  export interface WorldSoundResult extends WorldSoundBeforePayload {
    /** 本次音效请求已通过事件和维度检查。 */
    readonly accepted: true;
    /** 宿主是否向当前客户端的空间音响系统分发请求。实际声音受本地设置和资源影响。 */
    readonly localDispatched: boolean;
    /** 已送往跟踪该位置且协商支持的远程客户端数量。 */
    readonly packetCount: number;
  }

  /** 音效播放事件的结算。世界关闭时分发计数可省略。 */
  export interface WorldSoundAfterPayload extends WorldSoundBeforePayload {
    readonly accepted: boolean;
    readonly localDispatched?: boolean;
    readonly packetCount?: number;
    /** 拒绝时的原因。 */
    readonly reason?: string;
  }

  /** 指定维度和坐标的光照读取快照。所有亮度字段均为 0..15。 */
  export interface WorldLightingSnapshot {
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 天空光等级。 */
    readonly sky: number;
    /** 方块光等级。 */
    readonly block: number;
    /** 未经天空暗化合并前的原始光等级。 */
    readonly raw: number;
    /** 宿主换算后的亮度数值。 */
    readonly brightness: number;
    /** 当前位置是否可见天空。 */
    readonly canSeeSky: boolean;
    /** 当前维度天空暗化等级。 */
    readonly skyDarken: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 指定维度和坐标的气候/环境读取快照。 */
  export interface WorldClimateSnapshot {
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly snowTemperature: boolean;
    readonly humid: boolean;
    readonly grassColor: number;
    readonly water: boolean;
    readonly ice: boolean;
    readonly fire: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 指定方块位置所属的生物群系只读快照。各颜色字段保留对应原生 getter 的返回格式。 */
  export interface BiomeSnapshot {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 稳定的命名空间标识，可传给 setBiome。 */
    readonly biomeId: BiomeIdentifier;
    /** 当前进程的数字句柄，可用于诊断。跨端和跨会话使用 biomeId。 */
    readonly runtimeId: number;
    /** 生物群系显示名称。 */
    readonly name: string;
    /** Biome::getBiomeType() 返回的原生 BiomeType 枚举整数，保留原始数值。 */
    readonly type: number;
    /** 生物群系温度。 */
    readonly temperature: number;
    /** 生物群系 downfall 值。 */
    readonly downfall: number;
    /** 在请求方块位置采样的草颜色打包整数。 */
    readonly grassColor: number;
    /** 源 Biome 的水颜色打包 ARGB 整数；JSON number 可以为负值。 */
    readonly waterColor: number;
    /** Biome::getFoliageColor() 返回的原始打包整数，不转换为 ARGB。 */
    readonly foliageColor: number;
    /** 源 Biome 的 underwaterColor 转换为 ARGB 的整数；JSON number 可以为负值。 */
    readonly underwaterColor: number;
    /** Biome 的原版降雨开关。 */
    readonly rainEnabled: boolean;
    /** Biome::isHumid() 返回的原版布尔值。 */
    readonly isHumid: boolean;
    /** Biome::isSnowCovered() 返回的原版布尔值。 */
    readonly snowCovered: boolean;
    /** Biome 当前可变的 snow accumulation 原始数值，不附加单位推断。 */
    readonly snowAccumulation: number;
    readonly snowAccumulationLayers: number;
    /** 原版积雪累积上下界，不附加单位推断。 */
    readonly snowAccumulationMin: number;
    readonly snowAccumulationMax: number;
    /** 原版存储的地形 depth/scale 数值，不附加单位推断。 */
    readonly depth: number;
    readonly scale: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 已物化生物群系定义的值副本，包含当前原生季节状态。列坐标和草色通过 World.getBiome 获取。 */
  export interface BiomeDefinitionSnapshot extends Omit<BiomeSnapshot, "biomeId" | "dimensionId" | "position" | "grassColor"> {
    /** 原版或模组生物群系的规范命名空间 ID。 */
    readonly id: BiomeIdentifier;
    readonly tick: number;
    readonly revision: number;
  }

  /** 指定方块的实际几何快照，盒子使用方块局部坐标；选择的变体变换可能使坐标超出 0..1。 */
  export interface BlockGeometrySnapshot {
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly id: string;
    readonly aux: number;
    readonly custom: boolean;
    readonly collisionBoxes: readonly BlockBox[];
    readonly selectionBoxes: readonly BlockBox[];
    readonly visualBoxes: readonly BlockBox[];
    readonly occlusionBoxes: readonly BlockBox[];
    readonly triangleCount: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 原版方块材质行为快照。type 是 MaterialType 的原始枚举值。 */
  export interface BlockMaterialSnapshot {
    readonly type: number;
    readonly flammable: boolean;
    readonly replaceable: boolean;
    readonly liquid: boolean;
    readonly blocksMotion: boolean;
    readonly solid: boolean;
    readonly translucency: number;
  }

  /** 指定方块的材质、破坏、光照和可用行为值副本。颜色值保留原生打包整数，枚举和派生 getter 不归一化。 */
  export interface BlockPropertiesSnapshot {
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly id: string;
    readonly aux: number;
    readonly material: BlockMaterialSnapshot;
    readonly hardness: number;
    readonly explosionResistance: number;
    readonly friction: number;
    readonly lightEmission: number;
    readonly lightBlock: number;
    readonly renderLayer: number;
    readonly properties: number;
    /** 进程内枚举值。自定义方块实体的稳定标识见 blockEntityResourceId。 */
    readonly blockEntityType: number;
    /** 方块关联的自定义方块实体资源 ID。 */
    readonly blockEntityResourceId?: ItemIdentifier;
    readonly isAir: boolean;
    /** Block 定义级 solidity，自定义方块由基础 occlusionBoxes 派生。当前位置 aux 的上下文判定见 World.isInWall。 */
    readonly isSolid: boolean;
    /** Block 定义级 blocking，自定义方块由基础碰撞盒派生。当前位置 aux 的实际判定见 World.isSolidBlockingBlock。 */
    readonly solidBlocking: boolean;
    readonly unbreakable: boolean;
    readonly canBeBuiltOver: boolean;
    readonly waterBlocking: boolean;
    readonly crop: boolean;
    readonly container: boolean;
    readonly crafting: boolean;
    readonly interactive: boolean;
    readonly fence: boolean;
    readonly stairs: boolean;
    readonly rail: boolean;
    readonly redstoneBlock: boolean;
    readonly redstoneAttachable: boolean;
    /** 方块是否遮挡其上方容器开箱；运行时查询值由 Block::isObstructingChests 返回。 */
    readonly obstructsChests: boolean;
    /** 当前 aux 方块是否为比较器信号源。 */
    readonly hasComparatorSignal: boolean;
    /** 当前方块按 face=0 查询的比较器模拟强度 0..15；无信号源时为 null。显式 0 与无信号源因此可区分。 */
    readonly comparatorSignal: number | null;
    readonly signalSource: boolean;
    readonly mayPick: boolean;
    /** Block::isHurtableBlock() 的当前结果。 */
    readonly hurtable: boolean;
    /** Block::waterSpreadCausesSpawn() 的当前结果。true 表示水流替换方块时按原版路径产生资源掉落。 */
    readonly waterSpreadCausesSpawn: boolean;
    /** Block::getThickness() 原生 float 转成 JS number；不做夹取或单位换算。 */
    readonly thickness: number;
    /** Block::canHaveExtraData() 的当前结果。 */
    readonly canHaveExtraData: boolean;
    /** Block::getExtraRenderLayers() 的原始整数结果，不限定为 renderLayer 槽位范围。 */
    readonly extraRenderLayers: number;
    /** Block::canBeSilkTouched() 的当前结果。 */
    readonly canBeSilkTouched: boolean;
    /** Block::isSeasonTinted(source, position) 的当前结果，按该方块和位置查询。 */
    readonly seasonTinted: boolean;
    /** 六个方向的直接红石强度，索引 0..5 依次为 DOWN、UP、NORTH、SOUTH、WEST、EAST；元素为原始 getDirectSignal 整数，原版强度通常为 0..15。 */
    readonly directSignals: readonly [number, number, number, number, number, number];
    /** Block::canSurvive(source, position) 对当前区块状态和坐标的查询结果。 */
    readonly canSurvive: boolean;
    /** Block::getIconYOffset() 的原始整数偏移值。 */
    readonly iconYOffset: number;
    /** Block::getVariant(aux) 的原始整数结果，不裁剪到 aux 范围。 */
    readonly variant: number;
    /** Block::calcVariant(source, position, aux) 的 unsigned char 结果，范围 0..255。 */
    readonly calculatedVariant: number;
    /** Block::getColor(source, position, aux) 返回的原生打包整数，不转换 ARGB/RGBA。 */
    readonly color: number;
    /** Block::getColorForParticle(source, position, aux) 返回的原生打包整数，不转换 ARGB/RGBA。 */
    readonly particleColor: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 玩家或实体持有的扁平物品副本。 */
  export interface ItemStack extends ItemSnapshot {}

  /** 玩家背包或护甲槽的扁平物品副本。空背包槽不会生成此对象。 */
  export interface PlayerItemSlot extends ItemSnapshot {
    /** 容器内槽位索引。护甲槽固定为 0 头部、1 躯干、2 腿部、3 脚部。 */
    readonly slot: number;
  }

  /** 玩家单槽写入后的 current 值。current.item 本身为扁平物品快照，空槽时为 null。 */
  export interface PlayerInventorySlotCurrent {
    readonly slot: number;
    readonly item: ItemSnapshot | null;
  }

  /** 玩家背包单槽写入结果。 */
  export interface PlayerInventorySlotMutationResult extends PlayerMutationResult {
    readonly slot: number;
    readonly current?: PlayerInventorySlotCurrent;
  }

  /** 玩家护甲槽写入结果，slot 依次为头、躯干、腿、脚。 */
  export interface PlayerArmorSlotMutationResult extends PlayerInventorySlotMutationResult {}

  /** 玩家背包批量放入结果。 */
  export interface PlayerGiveItemMutationResult extends Omit<PlayerMutationResult, "accepted"> {
    /** 请求放入的物品数量。 */
    readonly requested: number;
    /** 实际接纳到背包中的物品数量。 */
    readonly accepted: number;
    /** 因背包空间不足而未接纳的物品数量。 */
    readonly remainder: number;
  }

  /** 玩家背包读取结果。slots 只包含非空物品槽。 */
  export interface PlayerInventorySnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 当前选中的快捷栏槽位。 */
    readonly selectedSlot: number;
    /** 完整背包槽位数量。 */
    readonly slotCount: number;
    readonly slots: readonly PlayerItemSlot[];
  }

  /** 热栏的单个链接槽快照。slot 是热栏索引，inventorySlot 是实际背包索引。 */
  export interface PlayerHotbarSlotSnapshot {
    /** 热栏位置索引，正常运行时为 0..8。 */
    readonly slot: number;
    /** 原生链接的物理背包槽；仅未链接（原生 -1）时为 null，上界按当前背包容量校验。 */
    readonly inventorySlot: number | null;
    /** 链接槽物品；未链接或该物理槽为空时为 null，不受 selectionSuppressed 影响。 */
    readonly item: ItemSnapshot | null;
  }

  /** 玩家完整热栏映射与实际手持物品的游戏线程值快照。 */
  export interface PlayerHotbarSnapshot {
    /** 所属世界标识。 */
    readonly worldId: WorldId;
    /** 原生玩家名。 */
    readonly playerId: PlayerId;
    /** 热栏槽数；0.15.10 正常为 9，宿主核实链接数组与原生 selection size 一致。 */
    readonly slotCount: number;
    /** 当前选中热栏索引，正常为 0..8。 */
    readonly selectedSlot: number;
    /** 当前热栏位置链接的物理背包槽，无链接时为 null，不能假定范围是 0..44。 */
    readonly selectedInventorySlot: number | null;
    /** Player::suppressSelectedItem 的原生布尔值。 */
    readonly selectionSuppressed: boolean;
    /** Player::getSelectedItem() 实际手持物品；为空或 selectionSuppressed 时为 null。 */
    readonly selectedItem: ItemSnapshot | null;
    /** 完整热栏槽列表，正常为 9 项，包含空槽和未链接槽。 */
    readonly slots: readonly PlayerHotbarSlotSnapshot[];
    /** 实际读取端。 */
    readonly observedOn: "client" | "server";
    /** 是否读取权威服务端 Level。 */
    readonly authoritative: boolean;
  }

  /** 玩家护甲读取结果。slots 固定为头部、躯干、腿部、脚部四项，空槽为 null。 */
  export interface PlayerArmorSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly slotCount: 4;
    readonly slots: readonly [PlayerItemSlot | null, PlayerItemSlot | null, PlayerItemSlot | null, PlayerItemSlot | null];
  }

  /** 玩家经验数值快照。 */
  export interface PlayerExperienceSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 当前经验等级。 */
    readonly level: number;
    /** 当前等级内的进度比例。 */
    readonly progress: number;
    /** 到下一级所需的经验值。 */
    readonly xpNeededForNextLevel: number;
    /** 经验拾取延迟 tick。 */
    readonly xpTakeDelay: number;
  }

  /** 玩家生命值与饥饿状态的数值快照。 */
  export interface PlayerVitalsSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 当前整数生命值。 */
    readonly health: number;
    /** 最大整数生命值。 */
    readonly maxHealth: number;
    /** 当前浮点饥饿值。 */
    readonly hunger: number;
    /** 当前浮点饱和度。 */
    readonly saturation: number;
    /** 当前浮点 exhaustion 值。 */
    readonly exhaustion: number;
  }

  /** 当前玩家有效状态效果的值快照。descriptionId 是稳定描述键，不保证经过本地化。 */
  export interface PlayerEffectSnapshot {
    /** 数值效果 ID。 */
    readonly id: number;
    /** 稳定的命名空间效果 ID。原版效果也返回 minecraft:<name>。 */
    readonly resourceId: ItemIdentifier;
    /** 效果描述键。 */
    readonly descriptionId: string;
    /** 剩余持续 tick。 */
    readonly duration: number;
    /** 效果强度等级。 */
    readonly amplifier: number;
    /** 是否为环境效果。 */
    readonly ambient: boolean;
    /** 是否显示效果粒子。 */
    readonly showParticles: boolean;
  }

  /** 玩家有效状态效果快照。 */
  export interface PlayerEffectsSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 已滤除 sentinel、无注册和已结束效果的列表。 */
    readonly effects: readonly PlayerEffectSnapshot[];
  }

  /** Mob 与玩家使用相同的原生效果快照字段。 */
  export type EntityEffectSnapshot = PlayerEffectSnapshot;

  /** 权威服务端 Mob/Player 有效效果列表。 */
  export interface EntityEffectsSnapshot {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly entityInstanceId: string;
    /** 过滤 sentinel、未注册和 duration<=0 的项。 */
    readonly effects: readonly EntityEffectSnapshot[];
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 指定状态效果的执行后状态。 */
  export interface EntityEffectCurrentState {
    readonly effectPresent: boolean;
    readonly effect: EntityEffectSnapshot | null;
  }

  /** 效果涉及的单个属性的实际原生状态，包含该属性当前所有 buff 和 modifier。 */
  export interface EffectAttributeState {
    /** 按原生 operand 顺序保存最小值、最大值、当前值。非有限值记为 null。 */
    readonly values: readonly [number | null, number | null, number | null];
    readonly buffs: readonly {
      /** 当前运行期的原生 buff 身份。 */
      readonly id: number;
      /** 实际持续 tick 数。 */
      readonly duration: number;
      /** 原生 lifeTimer，初始为 -1，按实际属性 tick 推进。 */
      readonly lifeTime: number;
      /** 当前等级下的实际数量，非有限值记为 null。 */
      readonly amount: number | null;
    }[];
    readonly modifiers: readonly {
      readonly name: string;
      /** 非有限值记为 null。 */
      readonly amount: number | null;
      readonly operation: number;
      readonly operand: number;
    }[];
  }

  /** 以原生属性名称或自定义命名空间 ID 为键。目标未附加的属性省略。 */
  export type EffectAttributesState = Readonly<Record<string, EffectAttributeState>>;

  /** 原生效果写入的实际结算详情。提交前拒绝时 after 可省略这些字段。 */
  export interface EffectMutationDetails {
    /** 执行期间效果项或相关属性的完整原生状态发生变化时为 true。 */
    readonly changed: boolean;
    /** 已进入 Mob::addEffect/removeEffect 时为 true，原生调用随后抛异常时仍为 true。 */
    readonly writeInvoked: boolean;
    /** 本次添加在服务端完成了注册数据即时效果的原生应用时为 true，实际属性变化另由 changed 报告。 */
    readonly applied: boolean;
    /** 此效果由 instantaneous:true 的自定义数据定义物化时为 true。 */
    readonly instantaneous: boolean;
    /** 实际调用前相关属性的值副本。 */
    readonly previousAttributes: EffectAttributesState;
    /** 调用完成或抛出异常后相关属性的实际值副本。 */
    readonly currentAttributes: EffectAttributesState;
  }

  /** 玩家效果 after 保留既有玩家字段，并附带实际原生结算详情。 */
  export interface PlayerEffectAfterPayload extends PlayerWriteAfterPayload, Partial<EffectMutationDetails> {
    readonly effectId: EffectIdentifier;
    readonly resourceId?: ItemIdentifier;
    readonly dimensionId?: DimensionId;
    readonly previous?: PlayerEffectSnapshot | null;
  }

  /** 玩家效果成功回执。即时效果通过 applied、changed 和属性状态报告实际应用。 */
  export interface PlayerEffectMutationResult extends PlayerMutationResult, EffectMutationDetails {}

  export interface EntityEffectBeforePayload extends EntityFieldWriteBeforePayload {
    readonly effectId: EffectIdentifier;
    readonly resourceId: ItemIdentifier;
    readonly entityInstanceId: string;
    readonly previous: EntityEffectSnapshot | null;
    readonly current: EntityEffectCurrentState;
    /** 添加请求的持续时间，沿用玩家接口 1..1728000 tick。 */
    readonly durationTicks?: number;
    readonly amplifier?: number;
    readonly showParticles?: boolean;
    readonly added: false;
    readonly removed: false;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityEffectAfterPayload extends Omit<EntityFieldWriteAfterPayload, "current">, Partial<EffectMutationDetails> {
    readonly effectId: EffectIdentifier;
    readonly resourceId?: ItemIdentifier;
    readonly previous?: EntityEffectSnapshot | null;
    readonly current?: EntityEffectCurrentState;
    readonly added: boolean;
    readonly removed: boolean;
  }

  /** 效果操作成功后的服务端回执，原生合并可能使 added 为 false。 */
  export interface EntityEffectMutationResult extends EffectMutationDetails {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly effectId: EffectIdentifier;
    readonly resourceId: ItemIdentifier;
    /** 执行前没有该效果、添加后存在时为 true，合并已有项时为 false。 */
    readonly added: boolean;
    /** 执行时实际移除效果时为 true，不存在或自然到期时为 false。 */
    readonly removed: boolean;
    /** gate 开始时的效果快照。 */
    readonly previous: EntityEffectSnapshot | null;
    /** 数据即时效果完成应用后 effectPresent 为 false、effect 为 null，applied 可为 true。 */
    readonly current: EntityEffectCurrentState;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 玩家睡眠状态值快照。sleepTimer 是原始计数，睡眠结束后可能保留。 */
  export interface PlayerSleepStatusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly isSleeping: boolean;
    readonly sleepTimer: number;
    /** 等价于 isSleeping && sleepTimer > 99。 */
    readonly sleepingLongEnough: boolean;
    /** 正在睡眠时的当前维度原版数值（0 Overworld、1 Nether）；未睡眠时为 null。 */
    readonly sleepDimensionId: number | null;
    /** 正在睡眠时 Player::bedPosition 的整数坐标值副本；未睡眠时为 null，不回退到个人重生点。 */
    readonly sleepBedPosition: Vec3i | null;
  }

  /** 玩家档案的值快照。gameType 保留 0.15.10 原始数值，不对观察者模式做归并。 */
  export interface PlayerProfileSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly name: string;
    readonly score: number;
    /** -1 Undefined、0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer。 */
    readonly gameType: number;
    readonly isViewer: boolean;
  }

  /** 玩家世界坐标及原生维度编号。 */
  export interface PlayerPositionSnapshot extends Vec3 {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 原生维度枚举数值，0 为主世界，1 为下界。 */
    readonly dimensionId: number;
  }

  /** 玩家个人权限等级及全局权限等级的原始数值快照。 */
  export interface PlayerPermissionsSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 玩家存档中的 user permission level，0..3。 */
    readonly userLevel: number;
    /** 全局权限等级，保留原版数值。 */
    readonly globalLevel: number;
  }

  /** 玩家个人重生点快照，不使用世界默认出生点。 */
  export interface PlayerRespawnPointSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly hasRespawnPosition: boolean;
    /** 没有个人重生点时标记使用世界默认规则，position 仍为 null。 */
    readonly source: "personal" | "worldDefault";
    /** 原始维度数值：0 Overworld、1 Nether、2 Undefined。 */
    readonly dimensionId: number;
    /** 没有个人重生点时为 null。 */
    readonly position: Vec3i | null;
  }

  /** 设置个人重生点前后复制的原生存储与玩家状态。 */
  export interface PlayerRespawnPointWriteState {
    /** 原生 respawn 维度枚举，不是 API 的 DimensionId 字符串。 */
    readonly dimensionId: number;
    readonly hasRespawnPosition: boolean;
    readonly source: "personal" | "worldDefault";
    /** 原生存储位置，即使 y<0 也原样保留。 */
    readonly storedPosition: Vec3i;
    /** hasRespawnPosition=false 时为 null。 */
    readonly position: Vec3i | null;
    readonly playerDimensionId: number;
    readonly bedPosition: Vec3i;
    readonly sleeping: boolean;
    readonly alive: boolean;
    readonly userLevel: number;
    readonly globalLevel: number;
  }

  export interface PlayerRespawnPointSetBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "respawnPoint.set";
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly playerUniqueId: EntityId;
    readonly playerConnection: string;
    readonly previous: PlayerRespawnPointWriteState;
  }

  export interface PlayerRespawnPointSetAfterPayload extends PlayerWriteBeforePayload {
    readonly operation: "respawnPoint.set";
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly previous?: PlayerRespawnPointWriteState;
    readonly current?: PlayerRespawnPointWriteState;
    readonly spawnPositionSent?: boolean;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 玩家使用物品状态快照。 */
  export interface PlayerItemUseStatusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly using: boolean;
    /** 当前选中的快捷栏逻辑槽，没有背包时为 null。 */
    readonly selectedSlot: number | null;
    /** 正在使用时为扁平物品快照，否则为 null。 */
    readonly item: ItemSnapshot | null;
    /** 允许使用的总 tick。未使用时为 0。 */
    readonly totalDuration: number;
    /** 已使用 tick。未使用时为 0。 */
    readonly usedTicks: number;
    /** 剩余使用 tick。未使用时为 0。 */
    readonly remainingTicks: number;
  }

  /** 玩家受伤与伤害冷却字段的游戏线程值快照。 */
  export interface PlayerHurtStatusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly hurtTimeTicks: number;
    readonly hurtDurationTicks: number;
    readonly damageCooldownTicks: number;
    readonly lastDamageAmount: number;
    readonly healthBeforeLastDamage: number;
    readonly attackTicks: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
  }

  /** 玩家原生游戏类型与观察者标志的快照。 */
  export interface PlayerGameTypeSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 十进制 EntityUniqueID。 */
    readonly playerUniqueId: EntityId;
    /** 原生 enum 数值，-1 Undefined、0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer；其他未知值原样返回。 */
    readonly numericId: number;
    /** 由 IsSurvival/IsCreative 映射；未定义或未知类型为 null。 */
    readonly gameMode: "survival" | "creative" | null;
    /** 由 Player::IsViewer() 生成，单独保留 viewer 模式差异。 */
    readonly viewer: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::getChunkRadius() 返回的当前有效区块视距快照。 */
  export interface PlayerChunkRadiusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    /** 玩家连接身份对应的十进制 EntityUniqueID。 */
    readonly playerUniqueId: EntityId;
    /** 原生有效区块半径。API 不额外裁剪；请求原值由 getRequestedChunkRadius 单独读取。 */
    readonly chunkRadius: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 服务器请求区块视距快照；非 ServerPlayer 类型时 available=false 且 requestedChunkRadius=null。 */
  export interface PlayerRequestedChunkRadiusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly requestedChunkRadius: number | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 修改 ServerPlayer 请求视距前后的原生值和流送状态副本。 */
  export interface PlayerChunkRadiusWriteState {
    /** ServerPlayer 保存的原始 signed int32 请求值。 */
    readonly requestedChunkRadius: number;
    /** 服务端有效半径，不能据此推断客户端收到原生 ack 后的 getter 值。 */
    readonly chunkRadius: number;
    /** 原生 mMaxChunkRadius，参与服务端有效半径选择。 */
    readonly maxChunkRadius: number;
    /** 玩家所在维度的原生整数枚举。 */
    readonly dimensionId: number;
    /** 玩家 chunkSource 的原生块半径，来源不存在时为 null。 */
    readonly sourceRadiusBlocks: number | null;
    readonly inWorld: boolean;
    readonly regionValid: boolean;
    readonly waitingForSpawn: boolean;
    readonly userLevel: number;
    readonly globalLevel: number;
  }

  export interface PlayerChunkRadiusSetBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "chunkRadius.requested.set";
    readonly requestedChunkRadius: number;
    readonly playerUniqueId: EntityId;
    readonly playerConnection: string;
    readonly previous: PlayerChunkRadiusWriteState;
  }

  export interface PlayerChunkRadiusSetAfterPayload extends PlayerWriteBeforePayload {
    readonly operation: "chunkRadius.requested.set";
    readonly requestedChunkRadius: number;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly previous?: PlayerChunkRadiusWriteState;
    readonly current?: PlayerChunkRadiusWriteState;
    readonly chunkRadiusPacketSent?: boolean;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** LocalPlayer 原生视距块数；其他玩家对象不可用时返回 null。 */
  export interface PlayerViewBlockRadiusSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly viewBlockRadius: number | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** ServerPlayer 原生 mMaxChunkRadius 限幅值，其他对象不可用。 */
  export interface PlayerMaxChunkRadiusSnapshot {
    readonly worldId: WorldId; readonly playerId: PlayerId; readonly playerUniqueId: EntityId;
    readonly available: boolean; readonly maxChunkRadius: number | null;
    readonly observedOn: "client" | "server"; readonly authoritative: boolean; readonly revision: number;
  }

  /** LocalPlayer 原生 getGameModeString()；其他对象不可用。 */
  export interface PlayerGameModeStringSnapshot {
    readonly worldId: WorldId; readonly playerId: PlayerId; readonly playerUniqueId: EntityId;
    readonly available: boolean; readonly gameModeString: "flat" | "creative" | "survival" | null;
    readonly observedOn: "client" | "server"; readonly authoritative: boolean; readonly revision: number;
  }

  /** LocalPlayer 原生预加载进度；返回 float 原值，API 不夹到 0..1。 */
  export interface PlayerPreloadingProgressSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    /** 非 LocalPlayer 为 null；界面显示百分比时再乘以 100。 */
    readonly preloadingProgress: number | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** LocalPlayer 原生骑乘跳跃蓄力比例；返回 float 原值，不夹值。 */
  export interface PlayerJumpRidingScaleSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    /** 非 LocalPlayer 为 null；不据此触发跳跃或发送 RiderJumpPacket。 */
    readonly jumpRidingScale: number | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** ServerPlayer 命名空间容器物品包能力；其他玩家对象为不可用。 */
  export interface PlayerNamespacedContainerDataSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    /** true 表示原生 setContainerDataResource 可发送 NamespacedContainerItemPacket；非 ServerPlayer 为 null。 */
    readonly supportsNamespacedContainerData: boolean | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** LocalPlayer AutoJump 原生开关；其他玩家对象不可用时返回 null。 */
  export interface PlayerAutoJumpSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly isAutoJumpEnabled: boolean | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** ServerPlayer 原生 spawn/load 等待状态；非 ServerPlayer 时为 unavailable/null。 */
  export interface PlayerWaitingForSpawnSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly isWaitingForSpawn: boolean | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** LocalPlayer 原生 loadingState；其他 Player 类型不可用并返回 null。 */
  export interface PlayerLoadingStateSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly loadingState: number | null;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** ServerPlayer 原生实体跟踪相关性；非 ServerPlayer 时 available=false、relevant=null。 */
  export interface PlayerEntityRelevantSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly entityId: EntityId;
    /** EntityTypeToString 返回的原生类型名称。 */
    readonly entityType: string;
    readonly dimensionId: DimensionId;
    readonly available: boolean;
    readonly relevant: boolean | null;
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly revision: number;
  }

  /** ServerPlayer 对指定方块位置的原生跟踪相关性；其他 Player 类型返回不可用。 */
  export interface PlayerPositionRelevantSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly available: boolean;
    readonly relevant: boolean | null;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly observedOn: "server";
    readonly authoritative: true;
    readonly revision: number;
  }

  /** 玩家附魔路径使用的原生随机种子快照；读取不会消耗随机数或改变后续附魔。 */
  export interface PlayerEnchantmentSeedSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly enchantmentSeed: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isBouncing() 的原生旗标快照。 */
  export interface PlayerBouncingSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly bouncing: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 玩家当前携带物品是否允许移动中使用的原生谓词快照。 */
  export interface PlayerMovingItemUseSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly canUseCarriedItemWhileMoving: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isHungry() 的原生布尔值快照。 */
  export interface PlayerHungrySnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly hungry: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isHurt() 的原生布尔值快照。 */
  export interface PlayerHurtSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly hurt: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isInTrialMode() 的原生平台模式快照。 */
  export interface PlayerTrialModeSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly inTrialMode: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isInCreativeMode() 的原生布尔值快照。 */
  export interface PlayerCreativeModeSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly isInCreativeMode: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::canStartSleepInBed() 的原生布尔值快照。 */
  export interface PlayerCanStartSleepSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly canStartSleepInBed: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 当前玩家是否可以打开容器界面的原生谓词快照。 */
  export interface PlayerCanOpenContainerScreenSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly canOpenContainerScreen: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 原生 Player::getExperienceReward() 死亡经验奖励值快照。 */
  export interface PlayerExperienceRewardSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly experienceReward: number;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 玩家背包中是否存在指定命名空间资源 ID 的物品。 */
  export interface PlayerHasResourceSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly resourceId: ItemIdentifier;
    readonly hasResource: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** Player::isHiddenFrom(target) 原生可见性判断的值快照。 */
  export interface PlayerHiddenFromSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: EntityId;
    readonly entityId: EntityId;
    /** EntityTypeToString 返回的原生类型名称。 */
    readonly entityType: string;
    readonly dimensionId: DimensionId;
    readonly hidden: boolean;
    readonly observedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly revision: number;
  }

  /** 玩家能力值副本。当前只读。 */
  export interface PlayerAbilitiesSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly flying: boolean;
    readonly mayfly: boolean;
    readonly invulnerable: boolean;
    readonly instabuild: boolean;
    readonly noclip: boolean;
    readonly lightning: boolean;
  }

  /** 设置玩家的饥饿、饱和度和消耗量时提交的值对象。 */
  export interface PlayerVitalsUpdate {
    /** 饥饿值，范围 0 到 20。 */
    readonly hunger: number;
    /** 饱和度，范围 0 到 20。 */
    readonly saturation: number;
    /** exhaustion 值，范围 0 到 4。 */
    readonly exhaustion: number;
  }

  /** 修改玩家能力时提交的布尔值对象。flying 为 true 时 mayfly 必须为 true。 */
  export interface PlayerAbilitiesUpdate {
    readonly flying: boolean;
    readonly mayfly: boolean;
    readonly invulnerable: boolean;
    readonly instabuild: boolean;
    readonly noclip: boolean;
    readonly lightning: boolean;
  }

  /** 玩家写入在游戏 tick 完成后的值结果。客户端结果只描述本地 Level 执行。 */
  export interface PlayerMutationResult {
    /** 写入成功固定为 true。giveItem 使用专门结果，其 accepted 是实际接纳件数。 */
    readonly accepted: true;
    readonly worldId: WorldId;
    /** 实际定位到的玩家名称。 */
    readonly playerId: PlayerId;
    readonly tick: number;
    /** 宿主请求序列号，不是远程服务端确认版本。 */
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
  }

  /** 停止玩家物品使用的服务端成功回执。 */
  export interface PlayerStopUsingItemResult extends PlayerMutationResult {
    readonly accepted: true;
    readonly executedOn: "server";
    readonly authoritative: true;
    /** 本次请求显式核实的玩家维度。 */
    readonly dimensionId: DimensionId;
    /** 原生使用会话是否被停止；请求时已 idle 则为 false，仍表示请求成功。 */
    readonly stopped: boolean;
    readonly previous: PlayerItemUseSessionSnapshot;
    readonly current: PlayerItemUseSessionSnapshot;
  }

  /** 原生释放当前使用物品后的服务端回执；蓄力弓可能射箭、耗箭和消耗耐久。 */
  export interface PlayerReleaseUsingItemResult extends PlayerMutationResult {
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly dimensionId: DimensionId;
    readonly released: boolean;
    readonly previous: PlayerReleaseItemUseSessionSnapshot;
    readonly current: PlayerReleaseItemUseSessionSnapshot;
  }

  /** 个人重生点存储写入成功回执，不保证最终死亡落点或床有效。 */
  export interface PlayerRespawnPointMutationResult extends PlayerMutationResult {
    readonly executedOn: "server";
    readonly authoritative: true;
    /** 请求使用的 API 维度。 */
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 已发送原生坐标包；该包没有维度字段。 */
    readonly spawnPositionSent: boolean;
    readonly previous: PlayerRespawnPointWriteState;
    readonly current: PlayerRespawnPointWriteState;
  }

  /** ServerPlayer 请求视距写入回执，后续客户端请求仍可覆盖此状态。 */
  export interface PlayerChunkRadiusMutationResult extends PlayerMutationResult {
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly requestedChunkRadius: number;
    /** 原生 ChunkRadiusUpdatedPacket 已提交发送，不表示客户端处理确认。 */
    readonly chunkRadiusPacketSent: true;
    readonly previous: PlayerChunkRadiusWriteState;
    readonly current: PlayerChunkRadiusWriteState;
  }

  /** 交换背包槽前后的原生值副本，物品保留 typed NBT。 */
  export interface PlayerInventorySwapSnapshot {
    readonly firstItem: ItemSnapshot | null;
    readonly secondItem: ItemSnapshot | null;
    readonly hotbar: PlayerHotbarSnapshot;
    /** 原生物品使用会话代数的十进制字符串。 */
    readonly itemUseGeneration: string;
    /** 原生容器代数的十进制字符串。 */
    readonly containerGeneration: string;
    readonly gameType: number;
    readonly userLevel: number;
    readonly globalLevel: number;
  }

  export interface PlayerInventorySwapBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "inventory.slots.swap";
    readonly dimensionId: DimensionId;
    readonly firstSlot: number;
    readonly secondSlot: number;
    readonly firstInventorySlot: number;
    readonly secondInventorySlot: number;
    readonly playerUniqueId: EntityId;
    readonly playerConnection: string;
    readonly previous: PlayerInventorySwapSnapshot;
  }

  /** 早期拒绝时，解析后的物理槽、快照与发包标志可能尚未生成。 */
  export interface PlayerInventorySwapAfterPayload extends PlayerWriteBeforePayload {
    readonly operation: "inventory.slots.swap";
    readonly dimensionId: DimensionId;
    readonly firstSlot: number;
    readonly secondSlot: number;
    readonly firstInventorySlot?: number;
    readonly secondInventorySlot?: number;
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
    readonly previous?: PlayerInventorySwapSnapshot;
    readonly current?: PlayerInventorySwapSnapshot;
    readonly changed?: boolean;
    readonly inventorySent?: boolean;
    readonly equipmentSent?: boolean;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 背包槽交换成功回执。两个逻辑槽解析到同一物理槽时 changed=false。 */
  export interface PlayerInventorySwapMutationResult extends PlayerMutationResult {
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly dimensionId: DimensionId;
    readonly firstSlot: number;
    readonly secondSlot: number;
    readonly firstInventorySlot: number;
    readonly secondInventorySlot: number;
    readonly changed: boolean;
    readonly inventorySent: boolean;
    readonly equipmentSent: boolean;
    readonly previous: PlayerInventorySwapSnapshot;
    readonly current: PlayerInventorySwapSnapshot;
  }

  /** 玩家游戏类型修改结果。 */
  export interface PlayerGameTypeMutationResult {
    readonly accepted: boolean;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    /** 写入后的 0.15.10 游戏类型和观察者标志。 */
    readonly current: { readonly gameType: PlayerGameType; readonly isViewer: boolean };
  }

  /** 唤醒玩家成功后的睡眠状态副本。 */
  export interface PlayerWakeMutationResult {
    readonly accepted: boolean;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly isSleeping: boolean; readonly sleepTimer: number };
  }

  /** 玩家营养/exhaustion 原版写入后的状态快照结果。 */
  export interface PlayerVitalsMutationResult extends PlayerMutationResult {
    readonly current: { readonly hunger: number; readonly saturation: number; readonly exhaustion: number };
  }

  /** 服务端世界设置成功后的公共回执。 */
  export interface WorldSettingsResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }
  /** 持久化默认游戏模式字段。 */
  export type WorldDefaultGameType = "survival" | "creative";
  /** 世界默认游戏模式写入结果。 */
  export interface WorldDefaultGameTypeResult extends WorldSettingsResult {
    readonly current: { readonly gameType: WorldDefaultGameType };
  }
  /** 玩家默认强制采用世界游戏模式的开关写入结果。 */
  export interface WorldForceGameTypeResult extends WorldSettingsResult {
    readonly current: { readonly enabled: boolean };
  }
  /** 世界 AdventureSettings 的公开布尔字段。 */
  export interface AdventureSettings {
    readonly noPvP: boolean;
    readonly noPvM: boolean;
    readonly noMvP: boolean;
    readonly immutableWorld: boolean;
    readonly autoJump: boolean;
  }
  /** AdventureSettings 部分字段更新。 */
  export type AdventureSettingsUpdate = Partial<AdventureSettings>;
  /** AdventureSettings 写入结果。 */
  export interface AdventureSettingsMutationResult extends WorldSettingsResult {
    readonly packetCount: number;
    readonly current: AdventureSettings;
  }
  /** 世界名称写入结果。 */
  export interface WorldNameResult extends WorldSettingsResult {
    readonly current: { readonly name: string };
  }

  /** Player.heal 的结果。原生免疫、冷却、满血或护盾规则可能保持 health 不变。 */
  export interface PlayerHealthMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
    readonly previousHealth: number;
    readonly current: { readonly health: number; readonly maxHealth: number; readonly absorption?: number };
  }

  /** 玩家受伤或治疗 Promise 成功结果。hurt 才包含 absorption。 */
  export interface PlayerDamageMutationResult extends PlayerHealthMutationResult {
    readonly current: { readonly health: number; readonly maxHealth: number; readonly absorption?: number };
  }

  /** 原版丢弃实体的结果。 */
  export interface PlayerDropInventoryItemResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
    readonly entityId: string;
    readonly dimensionId: number;
    readonly droppedCount: number;
    readonly current: { readonly slot: number; readonly item: ItemSnapshot | null };
  }

  /** 玩家权限修改成功后的当前值。 */
  export interface PlayerPermissionsMutationResult extends PlayerMutationResult {
    readonly current: { readonly userLevel: number; readonly globalLevel: number };
  }

  /** 全局权限变更前后复制的玩家和 AdventureSettings 状态。 */
  export interface PlayerGlobalPermissionsWriteState {
    readonly globalLevel: number;
    readonly userLevel: number;
    /** 玩家当前原生维度枚举数值。 */
    readonly dimensionId: number;
    /** 原生游戏模式枚举数值。 */
    readonly gameType: number;
    readonly inWorld: boolean;
    readonly regionValid: boolean;
    readonly waitingForSpawn: boolean;
    readonly abilities: Readonly<{
      invulnerable: boolean;
      flying: boolean;
      mayfly: boolean;
      instabuild: boolean;
      noclip: boolean;
      lightning: boolean;
      walkingSpeed: number;
      flyingSpeed: number;
    }>;
    readonly adventureSettings: AdventureSettings & Readonly<{
      doTickTime: boolean;
      showNameTags: boolean;
    }>;
  }

  export interface PlayerGlobalPermissionsSetBeforePayload extends PlayerWriteBeforePayload {
    readonly operation: "permissions.global.set";
    readonly globalLevel: number;
    readonly playerUniqueId: EntityId;
    readonly playerConnection: string;
    readonly previous: PlayerGlobalPermissionsWriteState;
  }

  export interface PlayerGlobalPermissionsSetAfterPayload extends PlayerWriteAfterPayload {
    readonly operation: "permissions.global.set";
    readonly globalLevel: number;
    readonly previous?: PlayerGlobalPermissionsWriteState;
    readonly current?: PlayerGlobalPermissionsWriteState;
    readonly changed?: boolean;
    readonly adventureSettingsSent?: boolean;
  }

  export interface PlayerGlobalPermissionsMutationResult extends PlayerMutationResult {
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly globalLevel: number;
    readonly changed: boolean;
    /** 远端 ServerPlayer 发生实际修改时，原生方法会发送 AdventureSettingsPacket。 */
    readonly adventureSettingsSent: boolean;
    readonly previous: PlayerGlobalPermissionsWriteState;
    readonly current: PlayerGlobalPermissionsWriteState;
  }

  /** 原版挥手调用是否成功启动动画。动画冷却期间可返回 false。 */
  export interface PlayerSwingArmMutationResult extends PlayerMutationResult {
    readonly started: boolean;
  }

  /** 当前玩家打开的原生容器快照，items 按容器模型的原始顺序排列。 */
  export interface PlayerOpenContainerSnapshot {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly open: boolean;
    /** 容器代数的十进制字符串，容器关闭时也返回。 */
    readonly containerGeneration: string;
    readonly containerId: number | null;
    readonly containerType: number | null;
    readonly items: readonly (ItemSnapshot | null)[];
    /** 协商远程工作台的活动会话。此时 containerId 为 null，containerType 为 1，items 为空数组。 */
    readonly workbenchSessionId?: string;
    readonly workbenchPosition?: Vec3i;
  }

  /** 服务端关闭玩家容器的确认结果。 */
  export interface PlayerContainerCloseResult {
    readonly accepted: boolean;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly containerId: number | null;
    readonly containerType: number;
    readonly closeRequested: true;
    readonly current: { readonly open: boolean };
    readonly workbenchSessionId?: string;
  }

  /** 音效播放 before 载荷。 */
  export interface UiSoundBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly soundId: string;
    readonly volume: number;
    readonly pitch: number;
    readonly playerCount: 0;
    readonly executedOn: "client";
    readonly authoritative: false;
  }

  /** 音效播放 after 载荷。 */
  export interface UiSoundAfterPayload extends Omit<UiSoundBeforePayload, "playerCount"> {
    readonly playerCount: 0 | 1;
    readonly accepted: boolean;
    readonly reason?: string;
  }

  /** 客户端原生模组对话框打开前的值副本。 */
  export interface UiDialogBeforePayload {
    /** 请求打开对话框的模组 ID。 */
    readonly sourceModId: ModId;
    /** 对话框所属的当前世界 ID。 */
    readonly worldId: WorldId;
    /** 标题、正文和按键文本。 */
    readonly dialog: UiDialogDefinition;
    /** 界面执行侧。 */
    readonly executedOn: "client";
    /** 客户端界面不修改服务端世界。 */
    readonly authoritative: false;
    /** 打开前尚未加入界面。 */
    readonly playerCount: 0;
  }

  /** 客户端原生模组对话框的打开结果。 */
  export interface UiDialogAfterPayload extends Omit<UiDialogBeforePayload, "playerCount"> {
    /** 对话框是否已加入客户端界面。 */
    readonly accepted: boolean;
    /** 已加入客户端界面时为 1，失败或取消时为 0。 */
    readonly playerCount: 0 | 1;
    /** 取消、超时或打开失败时的原因。 */
    readonly reason?: string;
  }

  /** 请求打开指定位置原生容器的结果。 */
  export interface PlayerContainerOpenResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
    readonly position: Vec3i;
    readonly dimensionId: number;
    readonly openRequested: true;
    readonly containerId: number | null;
    readonly containerType: number | null;
    readonly current: { readonly open: boolean };
    readonly workbenchSessionId?: string;
  }

  /** 玩家成功开始睡眠后的结果。拒绝原因通过 Promise 错误码返回。 */
  export interface PlayerSleepMutationResult {
    readonly accepted: boolean;
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly bedSleepingResult: 0;
    readonly bedPosition: Vec3i;
    readonly dimensionId: number;
    readonly current: { readonly isSleeping: boolean; readonly sleepTimer: number };
  }

  /** 玩家快捷栏选择结果。 */
  export interface PlayerHotbarMutationResult extends PlayerMutationResult {
    /** 写入后游戏线程读取的快捷栏槽位，范围为 0 到 8。 */
    readonly selectedSlot: number;
  }

  /** 重新链接热栏物理槽后的服务端结果。 */
  export interface PlayerHotbarLinkMutationResult extends PlayerMutationResult {
    /** 本次是否实际改变热栏映射。 */
    readonly changed: boolean;
    /** 为避免物理槽重复链接而交换映射的另一个热栏索引；没有交换时为 null。 */
    readonly swappedSlot: number | null;
    /** 本次请求维度。 */
    readonly dimensionId: DimensionId;
    /** 修改后的完整热栏快照。 */
    readonly current: PlayerHotbarSnapshot;
  }

  /** 热栏链接写入选项。signal/timeoutMs 只兼容接收，不会中断已入队写入。 */
  export interface PlayerHotbarLinkOptions extends RequestOptions {
    /** 玩家当前维度，支持 overworld、nether 和当前世界已创建的命名空间维度。 */
    readonly dimensionId: DimensionId;
  }

  /** 玩家能力修改结果。adventureSettingsSent 只表示服务端已调用旧版发包器，不代表客户端确认。 */
  export interface PlayerAbilitiesMutationResult extends PlayerMutationResult {
    /** 服务端 ServerPlayer 存在 packetSender 并发送 AdventureSettingsPacket 时为 true。 */
    readonly adventureSettingsSent: boolean;
  }

  /** 游戏线程创建的世界只读快照。 */
  export interface WorldSnapshot {
    /** 快照所属世界。 */
    readonly worldId: WorldId;
    /** 创建快照时的游戏 tick。 */
    readonly tick: number;
    /** 宿主请求序列号。读取快照也会消耗序列号，不是存档版本或远程确认版本。 */
    readonly revision: number;
    /** 创建快照时在线玩家标识。 */
    readonly playerIds: readonly string[];
    /** 创建快照的实际执行端。 */
    readonly observedOn: RuntimeSide;
    /** 服务端快照为权威状态，客户端快照是本地可见副本。 */
    readonly authoritative: boolean;
  }

  /** 在游戏 tick 边界执行的写入命令。 */
  export type GameCommand =
    | {
        readonly op: "setBlock";
        /** 目标维度标识。 */
        readonly dimensionId: DimensionId;
        /** 坐标边界：x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
        readonly position: Vec3i;
        /** 命名空间方块与 aux 0..255。单条提交，不能与其他命令混合。 */
        readonly block: BlockState;
      }
    | {
        readonly op: "spawnEntity";
        readonly entityId: string;
      /** 目标维度。省略时在启动门禁前保存当前本地玩家 region 的维度。 */
      readonly dimensionId?: DimensionId;
        readonly position: Vec3;
        /** 初始角度，x 为俯仰 -90..90 度，y 为水平角度并归一到 [-180,180)，z 必须为 0。 */
        readonly rotation?: Vec3;
        /** 初始每 tick 位移向量，每轴范围 -10..10，省略时保留原生构造的初速度。 */
        readonly velocity?: Vec3;
        /** 初始标签集合，生成前复制校验，重复合并并在 addEntity 前应用。 */
        readonly tags?: readonly string[];
      }
    | {
        readonly op: "sendMessage";
        readonly playerId?: string;
        readonly text: string;
      }
    | {
        readonly op: "removeEntity";
        /** 要删除的实体稳定标识。玩家实体不能用此命令删除。 */
        readonly entityId: EntityId;
        /** 实体所在维度，支持 overworld、nether 和已创建的自定义维度。 */
        readonly dimensionId: DimensionId;
      }
    | {
        readonly op: "teleportEntity";
        /** 要移动的非玩家实体稳定标识。玩家应使用 Game.player.teleport。 */
        readonly entityId: EntityId;
        /** 实体所在维度，支持 overworld、nether 和已创建的自定义维度。 */
        readonly dimensionId: DimensionId;
        /** 目标坐标，x/z 为 -30000000 到 30000000，y 为 -2048 到 2048。 */
        readonly position: Vec3;
      };

  /** 游戏线程提交命令批次后的结果。 */
  export interface CommandBatchResult {
    /** 非空命令批次所属世界。空批次结果可能省略此字段。 */
    readonly worldId?: WorldId;
    /** 实际接受的命令数量。 */
    readonly accepted: number;
    /** 执行批次所在的 tick。 */
    readonly tick: number;
    /** 宿主请求序列号。不是服务端确认版本。 */
    readonly revision: number;
    /** 当前本地 Level 实际执行的一端。远程服务端确认不会由此字段推断。 */
    readonly executedOn?: RuntimeSide;
    /** 本次结果是否来自服务端权威 Level。远程客户端本地接受结果为 false。 */
    readonly authoritative?: boolean;
    /** 单条 setBlock 成功时提供的原目标方块，其他操作不保证存在。 */
    readonly previousBlock?: BlockState;
    /** 单条 setBlock 原生回调后的真实目标方块，可能与请求不同。 */
    readonly currentBlock?: BlockState;
    /** 单条 setBlock 是否留下可观察变化；成功空操作为 false。其他方法按各自结果声明。 */
    readonly changed?: boolean;
    /** 单条 setBlock 是否进入原生 setter，空操作为 false。其他方法按各自结果声明。 */
    readonly writeInvoked?: boolean;
  }

  /** 写入一个流体格。id 使用原版或已物化自定义流体的规范资源 ID。 */
  export interface FluidDescriptor {
    /** minecraft:water、minecraft:lava 或 registerFluid 登记的规范 ID。自定义流动方块的 .flowing ID 由 phase 选择。 */
    readonly id: ItemIdentifier;
    /** 原生流体 aux，0..15 的整数，省略为 0。0 为源，8..15 为下落状态。 */
    readonly data?: number;
    /** 省略为 flowing。still 仍会响应原生邻居变化并转为 flowing。 */
    readonly phase?: "flowing" | "still";
  }

  /** 游戏线程读取的实际流体值副本。历史方块 aux 可超过可写入的 0..15 范围，读取保持原值。 */
  export interface FluidState {
    /** flowing/still 方块对共享的规范流体 ID。 */
    readonly id: ItemIdentifier;
    /** 当前实际方块资源 ID，例如 minecraft:flowing_water 或 example:oil.flowing。 */
    readonly blockId: ItemIdentifier;
    readonly phase: "flowing" | "still";
    /** 当前原始 aux，0..255。 */
    readonly data: number;
    /** LiquidBlock::getDepth 返回值，等于当前位置的原始 data。 */
    readonly depth: number;
    /** 原生渲染深度，data 大于 7 时为 0。 */
    readonly renderedDepth: number;
    /** 当前 data 是否为 0，与静态或流动相位分别判断。 */
    readonly source: boolean;
    /** 当前 data 是否大于等于 8。 */
    readonly falling: boolean;
    readonly materialProfile: "water" | "lava";
    /** 原生在当前维度采用的 tick 延迟。still 相位也返回其转流后采用的延迟。 */
    readonly tickDelay: number;
  }

  export interface WorldFluidSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 已补齐 data 和 phase 的请求。null 表示只清除当前流体，非流体格保持原状。 */
    readonly fluid: Required<FluidDescriptor> | null;
    readonly previousBlock: BlockState;
    readonly previous: FluidState | null;
    /** 目标方块实体的实例与类型摘要。完整 NBT 只保留在宿主门禁状态中。 */
    readonly blockEntityId: string | null;
    readonly blockEntityType: string | null;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldFluidSetAfterPayload extends WorldFluidSetBeforePayload {
    readonly accepted: boolean;
    /** 目标方块、流体或 BE 资料是否留下变化。写后无法可靠读取目标或解释流体资料时为 null。 */
    readonly changed: boolean | null;
    /** 是否进入原生 setter。进入后即使失败，也可能已产生方块或邻居副作用。 */
    readonly writeInvoked: boolean;
    /** 提交后重新读取的方块。无法重读时为 null。 */
    readonly currentBlock: BlockState | null;
    /** 提交后目标实际流体。凝固、已清除或流体定义无法解释时为 null，可结合 currentBlock 和 reason 判断。 */
    readonly current: FluidState | null;
    readonly reason?: string;
  }

  /** 流体写入成功结算。原生凝固和邻居回调可使 current 与请求不同。 */
  export interface FluidMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly previousBlock: BlockState;
    readonly currentBlock: BlockState;
    readonly previous: FluidState | null;
    readonly current: FluidState | null;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    /** 宿主请求序列号。 */
    readonly revision: number;
    readonly gated: true;
  }

  /** 当前格的方块状态与用于延迟写入复核的实例标识，不包含方块实体内容。 */
  export interface BlockDataState extends BlockState {
    readonly chunkInstanceId: string;
    readonly blockEntityId: string | null;
    readonly blockEntityType: string | null;
  }

  export interface WorldBlockDataSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 请求的最终 aux，0..255。 */
    readonly value: number;
    readonly previous: BlockDataState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface WorldBlockDataSetAfterPayload extends WorldBlockDataSetBeforePayload {
    readonly accepted: boolean;
    /** 本次原生写入是否留下可观察的格状态变化。未进入写入时为 false，写入后目标不可读时为 null。 */
    readonly changed: boolean | null;
    /** 是否进入原生 setter。异常可能发生在写入与邻居副作用之后。 */
    readonly writeInvoked: boolean;
    readonly current: BlockDataState | null;
    readonly reason?: string;
  }

  /** 同一方块 aux 写入的成功结算。原生邻居回调可再次改变该格，因此 current 以执行后重读为准。 */
  export interface BlockDataMutationResult extends CommandBatchResult {
    readonly accepted: 1;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly value: number;
    readonly previous: BlockDataState;
    readonly current: BlockDataState;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly gated: true;
  }

  export interface WorldBlockExtraDataSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly oldValue: number;
    readonly value: number;
  }

  export interface WorldBlockExtraDataSetAfterPayload extends WorldBlockExtraDataSetBeforePayload {
    readonly accepted: boolean;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly reason?: string;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 方块 extraData 写入成功后的 gate 回执。 */
  export interface BlockExtraDataMutationResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly accepted: 1;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly gated: true;
  }

  /** 原生草色列写入前的值副本，颜色均为 24 位 RGB。 */
  export interface WorldGrassColorSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly dimensionId: DimensionId;
    /** y 只作为原生方块通知锚点，颜色作用于整个 x/z 列。 */
    readonly position: Vec3i;
    readonly oldColor: number;
    readonly color: number;
  }

  export interface WorldGrassColorSetAfterPayload extends WorldGrassColorSetBeforePayload {
    readonly accepted: boolean;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly colorBroadcast: false;
    readonly reason?: string;
  }

  /** 草色列写入成功回执，当前原生方块更新包不包含列 RGB。 */
  export interface GrassColorWriteResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly accepted: 1;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly gated: true;
    readonly color: number;
    readonly colorBroadcast: false;
  }

  /** 原生区块亮度存储层，不表示合成或归一化光照。 */
  export type WorldLightLayer = "sky" | "block";

  export interface WorldBrightnessSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly layer: WorldLightLayer;
    readonly oldValue: number;
    readonly value: number;
  }

  export interface WorldBrightnessSetAfterPayload extends WorldBrightnessSetBeforePayload {
    readonly accepted: boolean;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly propagated: false;
    readonly mayBeRecalculated: true;
    readonly lightBroadcast: false;
    readonly reason?: string;
  }

  /** 单格存储亮度写入回执，原生重算后可能被覆盖。 */
  export interface BrightnessWriteResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly accepted: 1;
    readonly executedOn: "client" | "server";
    readonly authoritative: boolean;
    readonly gated: true;
    readonly layer: WorldLightLayer;
    readonly value: number;
    readonly propagated: false;
    readonly mayBeRecalculated: true;
    readonly lightBroadcast: false;
  }

  /** 邻居通知使用的完整原生方块身份值副本。 */
  export interface WorldNeighborBlockState {
    /** 与 getBlock 相同的原生 getDescriptionId 标识。 */
    readonly id: string;
    /** 完整 uint32 运行时标识，不截成字节，不作持久 ID。 */
    readonly runtimeId: number;
    readonly aux: number;
  }

  export interface WorldNeighborsUpdateBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly oldBlock: WorldNeighborBlockState;
    /** 仅 y 0..127 内的有效邻格，通常为六项，中心在高度边界时为五项。 */
    readonly neighbors: readonly { readonly position: Vec3i; readonly block: WorldNeighborBlockState }[];
  }

  export interface WorldNeighborsUpdateAfterPayload extends WorldNeighborsUpdateBeforePayload {
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
  }

  /** 原生邻居通知已提交。实际回调取决于相邻方块。 */
  export interface WorldNeighborsUpdateResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly accepted: 1;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly gated: true;
  }

  export interface WorldChunkMarkUnsavedBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    readonly dimensionId: DimensionId;
    /** 请求使用的方块列坐标。 */
    readonly blockColumn: Readonly<{ x: number; z: number }>;
    /** 原生区块格坐标。负方块坐标按向下取整换算。 */
    readonly chunkPosition: Readonly<{ x: number; z: number }>;
  }

  export interface WorldChunkMarkUnsavedAfterPayload extends WorldChunkMarkUnsavedBeforePayload {
    readonly accepted: boolean;
    readonly markedUnsaved: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
  }

  /** 成功提交待保存标记的回执，磁盘写入由原生保存流程执行。 */
  export interface WorldChunkMarkUnsavedResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly accepted: 1;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly gated: true;
    readonly blockColumn: WorldChunkMarkUnsavedBeforePayload["blockColumn"];
    readonly chunkPosition: WorldChunkMarkUnsavedBeforePayload["chunkPosition"];
    readonly markedUnsaved: true;
  }

  export interface WorldDimensionChangeOptions extends RequestOptions {
    /** 目标坐标，x/z 为 ±30000000 的有限数，y 满足 0 <= y < 128。涉及自定义维度时必须提供。 */
    readonly position?: Vec3;
  }

  export interface WorldDimensionChangeBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    /** 服务端当前玩家名。 */
    readonly playerId: PlayerId;
    /** 原生玩家唯一 ID 的十进制字符串。 */
    readonly playerUniqueId: string;
    readonly fromDimensionId: DimensionId;
    /** 请求前往的维度。 */
    readonly dimensionId: DimensionId;
    /** 显式目标位置的独立值副本。使用自定义维度时必须提供。 */
    readonly position?: Vec3;
  }

  export interface WorldDimensionChangeAfterPayload extends WorldDimensionChangeBeforePayload {
    readonly accepted: boolean;
    /** 请求是否已交给原生维度切换流程。 */
    readonly queued: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly reason?: string;
  }

  /** 原生维度切换队列的提交回执。区块加载与远端客户端确认由游戏随后处理。 */
  export interface WorldDimensionChangeResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly playerId: PlayerId;
    readonly playerUniqueId: string;
    readonly fromDimensionId: DimensionId;
    readonly dimensionId: DimensionId;
    readonly position?: Vec3;
    readonly accepted: 1;
    readonly queued: true;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly gated: true;
  }

  export interface WorldBiomeSetBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 目标生物群系的规范命名空间标识。 */
    readonly biomeId: BiomeIdentifier;
    readonly previousBiomeId: BiomeIdentifier;
    /** 修改前的列草色，24 位 RGB。 */
    readonly previousGrassColor: number;
  }

  export interface WorldBiomeSetAfterPayload extends WorldBiomeSetBeforePayload {
    readonly accepted: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly changed?: boolean;
    /** 成功时的列草色，24 位 RGB。 */
    readonly grassColor?: number;
    readonly tick?: number;
    readonly revision?: number;
    readonly reason?: string;
  }

  /** 生物群系列写入成功后的回执。 */
  export interface WorldBiomeSetResult extends CommandBatchResult {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly biomeId: BiomeIdentifier;
    readonly previousBiomeId: BiomeIdentifier;
    readonly previousGrassColor: number;
    readonly grassColor: number;
    /** 相同生物群系保留已有列草色，且 changed 为 false。 */
    readonly changed: boolean;
    readonly accepted: 1;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly gated: true;
  }

  /** world.spawnParticle 接受的原版粒子类型代码；保留引擎编号，不接受 ItemBreak、Terrain 或 TrackingEmitter。 */
  export type ParticleType =
    | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
    | 11 | 12 | 13 | 14 | 15
    | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32
    | 34 | 35 | 36;

  /** 原版数字粒子可选数据。仅 Bubble、FallingDust、MobSpell、MobSpellAmbient、Spell、WitchSpell 接受 data。 */
  export interface ParticleOptions extends RequestOptions {
    readonly data?: number;
  }

  /** 基于命名空间方块或物品资源创建原版 Terrain/ItemBreak 粒子时使用的辅助值。 */
  export interface ResourceParticleOptions extends RequestOptions {
    /** 方块辅助值范围为 0..255，物品辅助值范围为 0..32767。 */
    readonly aux?: number;
  }

  /** 成功提交原版、自定义或资源方块/物品粒子生成后的回执。 */
  export interface WorldParticleSpawnResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    /** 自定义粒子的命名空间 ID 与本次调用锁定的本地世界代数。 */
    readonly particleId?: ItemIdentifier;
    readonly worldGeneration?: number;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly renderedLocally: boolean;
    /** 服务端广播到兼容客户端的数量。客户端本地生成时为 0。 */
    readonly packetCount: number;
  }

  /** 成功生成服务端经验球后的回执。 */
  export interface WorldExperienceOrbSpawnResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly entityId: EntityId;
    readonly position: Vec3;
    readonly amount: number;
  }

  /** 世界读取与写入 API。所有方法都通过游戏线程队列执行，队列不设容量上限。普通请求的 signal/timeoutMs 当前不取消已入队操作。 */
  export interface GameWorldApi {
    /** @side server。需要 world.read；读取 LevelData 中世界默认游戏模式。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getDefaultGameType(worldId: WorldId, options?: RequestOptions): Promise<WorldDefaultGameType>;
    /** @side server。需要 world.write；保存 LevelData.GameType。保持原版创造标记与新玩家默认/个人模式优先顺序，在线玩家模式使用 Player.setGameType 修改。 */
    /** @param worldId 目标世界标识。 */
    /** @param gameType survival 或 creative。 */
    /** @param options before gate 可取消，20 个游戏 tick 超时拒绝；普通 signal/timeoutMs 不取消已入队操作。 */
    setDefaultGameType(worldId: WorldId, gameType: WorldDefaultGameType, options?: RequestOptions): Promise<WorldDefaultGameTypeResult>;
    /** @side server。需要 world.read；读取保存于 LevelData.ForceGameType 的开关。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getForceGameType(worldId: WorldId, options?: RequestOptions): Promise<boolean>;
    /** @side server。需要 world.write；保存 LevelData.ForceGameType。仅新建远程玩家时以世界默认模式覆盖个人模式，已有在线玩家模式保持当前值。显式启动强制选项可覆盖存档字段。 */
    /** @param worldId 目标世界标识。 */
    /** @param enabled 是否在远程玩家创建时强制采用默认世界模式。 */
    /** @param options 可取消 before gate 最多等待 20 个游戏 tick。 */
    setForceGameType(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<WorldForceGameTypeResult>;
    /** @side both。需要 world.read；返回当前 Level AdventureSettings 的五个布尔字段值副本。客户端读取当前连接世界本地副本。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getAdventureSettings(worldId: WorldId, options?: RequestOptions): Promise<AdventureSettings>;
    /** @side server。需要 world.write；更新一个或多个公开字段，运行期设置不写入 LevelData，世界关闭后重置。 */
    /** @param worldId 目标世界标识。 */
    /** @param settings 非空布尔字段对象。只接受 noPvP/noPvM/noMvP/immutableWorld/autoJump。 */
    /** @param options before gate 逐字段复核旧值，成功后向已握手玩家发送各自 AdventureSettingsPacket。 */
    setAdventureSettings(worldId: WorldId, settings: AdventureSettingsUpdate, options?: RequestOptions): Promise<AdventureSettingsMutationResult>;
    /** @side server。需要 world.read；读取 LevelData.LevelName 显示名称，不是 worldId 或局域网发现名称。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getName(worldId: WorldId, options?: RequestOptions): Promise<string>;
    /** @side server。需要 world.write；保存 LevelData.LevelName，成功确认 level.dat 替换。levelname.txt 作为尽力更新的可读副本。 */
    /** @param worldId 目标世界标识。 */
    /** @param name 原样保存的有效 UTF-8 名称，最多 32767 字节，ASCII trim 后非空，拒绝 C0/C1 控制符及 Unicode 行/段分隔符。 */
    /** @param options gate 结束时复核旧名称，保存失败恢复内存旧名称。 */
    setName(worldId: WorldId, name: string, options?: RequestOptions): Promise<WorldNameResult>;
    /**
     * @side both
     * 服务端读取权威世界。客户端必须先连接世界，读取当前连接世界的本地可见副本。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    snapshot(worldId: WorldId, options?: RequestOptions): Promise<WorldSnapshot>;
    /**
     * @side both。需要 world.read，读取已加载区域的存档式模板，包含空气、完整 typed BE、容器物品、自定义状态和地图数据。
     * 包含 BE 时须在权威服务端执行，客户端返回 STRUCTURE_BLOCK_ENTITY_AUTHORITY_REQUIRED。包含其他模组 ModData 时另需 world.modData.readAny。
     * 内部双箱/静态活塞连接改为相对坐标，断开选区外连接，运动活塞与 MovingBlock 拒绝。地图像素/中心/缩放和维度语义保留，外部实体装饰断开。
     * @param worldId 目标世界 ID。
     * @param dimensionId 区域所在维度。
     * @param min 包含在区域内的最小整数坐标，作为结构原点。
     * @param max 包含在区域内的最大整数坐标，区域最多 4096 格。
     * @param options 调用选项。signal 和 timeoutMs 对已入队操作无效。
     */
    captureStructure(worldId: WorldId, dimensionId: DimensionId, min: Vec3i, max: Vec3i, options?: RequestOptions): Promise<WorldStructure>;
    /**
     * @side both。需要 world.read，沿线段使用原生方块选取形状，未命中返回 null。
     * @param worldId 目标世界 ID。
     * @param dimensionId 查询所在维度。
     * @param start 射线起点的有限世界坐标。
     * @param end 射线终点的有限世界坐标。
     * @param options 流体命中与方块碰撞形状筛选规则。
     */
    raycastBlocks(worldId: WorldId, dimensionId: DimensionId, start: Vec3, end: Vec3, options?: BlockRaycastOptions): Promise<BlockRaycastHit | null>;
    /**
     * @side both。需要 world.read，读取当前方块类型的计划刻，不加载缺失区块。
     * @param worldId 目标世界 ID。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项，已入队请求不消费 signal 或 timeoutMs。
     */
    getBlockTickSchedule(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockTickSchedule>;
    /**
     * @side server。需要 world.read，读取原生电路组件的当前状态。
     * @param worldId 目标世界 ID。
     * @param dimensionId 电路所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项。
     */
    getCircuitState(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<CircuitState>;
    /**
     * @side server。需要 world.write，经可取消事件调用已存在组件的原生强度 setter，生产者可能到下次原生求值才应用。
     * @param worldId 目标世界 ID。
     * @param dimensionId 电路所在维度。
     * @param position 整数方块坐标。
     * @param strength 0 到 15 的整数。requestedStrength 返回请求值，strength/pendingStrength 返回实际当前值和待应用值，后续计算可能覆盖。
     * @param options 调用选项。
     */
    setCircuitStrength(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, strength: number, options?: RequestOptions): Promise<CircuitStrengthResult>;
    /**
     * @side server。需要 world.write，为当前非空气方块新增计划刻。
     * @param worldId 目标世界 ID。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param delayTicks 从获准提交时开始的延迟，范围为 1 到 2147483647。
     * @param options 调用选项。取消由 world.blockTick.schedule.before 处理。
     */
    scheduleBlockTick(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, delayTicks: number, options?: RequestOptions): Promise<BlockTickMutationResult>;
    /**
     * @side server。需要 world.write，撤销当前方块类型在该位置的全部计划刻。
     * @param worldId 目标世界 ID。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项。取消由 world.blockTick.cancel.before 处理。
     */
    cancelBlockTicks(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockTickMutationResult>;
    /**
     * @side both。需要 world.read，沿线段查询第一个未被方块遮挡的可选取实体，未命中返回 null。
     * @param worldId 目标世界 ID。
     * @param dimensionId 查询所在维度。
     * @param start 射线起点的有限世界坐标。
     * @param end 射线终点的有限世界坐标，原生格跨度最多 512。
     * @param options 方块遮挡规则和可选的排除实体 ID。
     */
    raycastEntities(worldId: WorldId, dimensionId: DimensionId, start: Vec3, end: Vec3, options?: EntityRaycastOptions): Promise<EntityRaycastHit | null>;
    /**
     * @side both。需要 world.write。客户端按本地位置播放，服务端同步到跟踪该位置的兼容客户端。
     * @param worldId 目标世界 ID。
     * @param dimensionId 音效所在维度。
     * @param soundId 原版音效名称或已注册的命名空间音效 ID。
     * @param position 声源的世界坐标，必须有限且在维度高度内。
     * @param options 音量和音高。取消请使用 world.sound.play.before。
     */
    playSound(worldId: WorldId, dimensionId: DimensionId, soundId: string, position: Vec3, options?: WorldSoundOptions): Promise<WorldSoundResult>;
    /**
     * @side server。需要 world.write，整次请求可由 world.structure.place.before 取消，事件结构为 WorldStructureSummary。
     * 完整资料先经原生 factory/load/save 预检，重验目标 BE 实例、内容、区块、物品和注册资料后提交。涉及其他模组 ModData 另需 world.modData.writeAny。
     * 每次放置为模板地图分配新 ID，保留同源复用和父地图关系。模板内部连接重定位，外链断开，移动活塞拒绝。
     * 目标打开的容器会关闭，覆盖同种 BE 会替换存档内容，方块种类改变时保留原生移除/掉落副作用。原生邻居更新或中途异常保留已发生结果，after.result 提供真实部分统计。
     * @param worldId 目标世界 ID。
     * @param dimensionId 放置结构的维度。
     * @param origin 结构偏移为零时对应的绝对整数坐标。
     * @param structure 结构对象或已注册的命名空间 ID。按结构定义的顺序执行原版写入并回读结果。
     * @param options 调用选项。signal 和 timeoutMs 对已入队操作无效。
     */
    placeStructure(worldId: WorldId, dimensionId: DimensionId, origin: Vec3i, structure: WorldStructure | ItemIdentifier, options?: RequestOptions): Promise<WorldStructurePlacementResult>;
    /**
     * @side both
     * 读取 0.15.10 世界时间 tick。客户端返回当前连接世界的本地可见副本。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getTime(worldId: WorldId, options?: RequestOptions): Promise<number>;
    /** @side both。读取 Level::isDayCycleActive 的当前值副本。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getDayCycleActive(worldId: WorldId, options?: RequestOptions): Promise<boolean>;
    /** @side both。读取 Level::getSpawnEntities 的当前运行期值。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getSpawnEntities(worldId: WorldId, options?: RequestOptions): Promise<boolean>;
    /** @side server。读取 LevelData::getSpawnMobs 的持久化自然生物生成开关。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getNaturalMobSpawning(worldId: WorldId, options?: RequestOptions): Promise<boolean>;
    /** @side server。读取当前 MobFactory 的敌对生物生成开关。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。 */
    getHostileMobSpawning(worldId: WorldId, options?: RequestOptions): Promise<boolean>;
    /**
     * @side both
     * 在游戏线程读取 Level::getSeed 的无符号种子值副本。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。普通宿主调用当前不读取 signal 或 timeoutMs。 */
    getSeed(worldId: WorldId, options?: RequestOptions): Promise<number>;
    /**
     * @side both
     * 读取游戏线程中的世界难度。当前宿主已接入，结果为当前 Level 的值副本。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getDifficulty(
      worldId: WorldId,
      options?: RequestOptions
    ): Promise<"peaceful" | "easy" | "normal" | "hard">;
    /** @side server。客户端写入返回 SERVER_ONLY_API。 */
    /** 在服务端游戏线程设置世界难度。当前宿主已接入，结果包含 executedOn 与 authoritative。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param difficulty 目标难度，可选 peaceful、easy、normal 或 hard。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    setDifficulty(
      worldId: WorldId,
      difficulty: "peaceful" | "easy" | "normal" | "hard",
      options?: RequestOptions
    ): Promise<CommandBatchResult>;
    /**
     * @side both
     * 读取指定维度的天气状态。客户端返回当前连接世界本地维度的值副本，不能代表远程服务端确认。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 维度标识，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param options 请求选项。当前通用宿主请求不支持 signal 或 timeoutMs 中止。 */
    getWeather(
      worldId: WorldId,
      dimensionId: DimensionId,
      options?: RequestOptions
    ): Promise<WorldWeatherSnapshot>;
    /** @side server。需要 world.write。在游戏线程创建已登记维度，重复调用返回同一维度元数据。自定义 ID 在世界打开时与存档目录匹配并持久保存。 */
    /** @throws DIMENSION_NOT_FOUND、DIMENSION_CREATE_FAILED、SERVER_ONLY_API。 */
    /** @param worldId 当前连接世界的非空标识。 */
    /** @param dimensionId 已登记并存在当前存档目录的内建或自定义维度 ID。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    createDimension(worldId: WorldId, dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>;
    /** @side both。需要 world.read。在游戏线程枚举当前 Level 已创建的维度，返回独立元数据值数组。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    listDimensions(worldId: WorldId, options?: RequestOptions): Promise<readonly WorldDimensionInfo[]>;
    /**
     * @side both
     * 在游戏线程读取维度元数据快照。只复制 Dimension 的值字段，不向 Node 暴露 Dimension*。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param options 调用选项。普通宿主调用当前不读取 signal 或 timeoutMs。 */
    getDimensionInfo(
      worldId: WorldId,
      dimensionId: DimensionId,
      options?: RequestOptions
    ): Promise<WorldDimensionInfo>;
    /**
     * @side both
     * 世界级天气写入。雨量和闪电计时保存在 LevelData，天气事件广播到整个 Level。
     * world.weather.set.before 可取消，20 个游戏 tick 超时默认拒绝。
     */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param weather 至少包含 rain 或 lightning 之一。level 范围为 0 到 1，显式 durationSeconds 范围为 0 到 107374182 整数秒；省略时使用原版随机持续时间。 */
    /** @param options 调用选项。事件 gate 超时按游戏 tick 计算；普通 signal/timeoutMs 不取消已入队请求。 */
    setWeather(worldId: WorldId, weather: WorldWeatherUpdate, options?: RequestOptions): Promise<WorldWeatherMutationResult>;
    /** @side both。需要 world.write；客户端只在本地 Level 创建粒子，服务端还会向相关且兼容的客户端广播。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param particleType ParticleType 中的原版数字粒子代码，不接受 10、16 或 33。 */
    /** @param position 粒子位置，各坐标须为有限数且绝对值不超过 30000000；y 还须位于目标维度高度内。 */
    /** @param options 仅 Bubble、FallingDust、MobSpell、MobSpellAmbient、Spell、WitchSpell 使用整数 data；before gate 最多等待 20 个游戏 tick。 */
    /** @throws INVALID_PARTICLE_TYPE、INVALID_PARTICLE_OPTIONS、PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED、DIMENSION_NOT_FOUND、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 */
    spawnParticle(worldId: WorldId, dimensionId: DimensionId, particleType: ParticleType, position: Vec3, options?: ParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write。按已注册的粒子 ID 生成；兼容联网客户端使用各自的同名定义。 */
    /** @throws PARTICLE_NOT_FOUND 未注册该自定义粒子。INVALID_PARTICLE_RESOURCE ID 格式无效。 */
    /** @param worldId 当前连接世界的非空标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param particleId 已注册且资源可用的命名空间粒子 ID。 */
    /** @param position 有限世界坐标，目标区块须已加载且 y 位于维度有效高度。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    spawnParticle(worldId: WorldId, dimensionId: DimensionId, particleId: ItemIdentifier, position: Vec3, options?: RequestOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write；创建 ParticleTerrain 方块资源粒子，服务端向支持命名空间粒子的相关客户端广播。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param blockId 已加载的命名空间方块资源 ID。 */
    /** @param position 粒子位置，各坐标须为有限数且绝对值不超过 30000000；所在区块必须已加载。 */
    /** @param options aux 方块辅助值范围为 0..255。 */
    /** @throws INVALID_PARTICLE_RESOURCE、INVALID_PARTICLE_OPTIONS、BLOCK_NOT_FOUND、PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED、PLAYER_DIMENSION_MISMATCH、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 */
    spawnBlockParticle(worldId: WorldId, dimensionId: DimensionId, blockId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write；创建 ParticleItemBreak 物品资源粒子，服务端向支持命名空间粒子的相关客户端广播。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param itemId 已加载的命名空间物品资源 ID。 */
    /** @param position 粒子位置，各坐标须为有限数且绝对值不超过 30000000；所在区块必须已加载。 */
    /** @param options aux 物品辅助值范围为 0..32767。 */
    /** @throws INVALID_PARTICLE_RESOURCE、INVALID_PARTICLE_OPTIONS、ITEM_NOT_FOUND、PARTICLE_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED、PLAYER_DIMENSION_MISMATCH、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 */
    spawnItemParticle(worldId: WorldId, dimensionId: DimensionId, itemId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side server。需要 world.write；生成经验球并触发 world.experienceOrb.spawn.before/after。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 目标坐标，各坐标绝对值不超过 30000000，y 必须在维度有效高度内且所在区块已加载。 */
    /** @param amount 经验值整数，范围 1..2477。 */
    /** @param options 调用选项；before gate 最多等待 20 个游戏 tick。 */
    /** @throws SERVER_ONLY_API、EXPERIENCE_ORB_AMOUNT_OUT_OF_RANGE、EXPERIENCE_ORB_POSITION_OUT_OF_RANGE、CHUNK_NOT_LOADED、ENTITY_ADD_FAILED、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 */
    spawnExperienceOrb(worldId: WorldId, dimensionId: DimensionId, position: Vec3, amount: number, options?: RequestOptions): Promise<WorldExperienceOrbSpawnResult>;
    /** @side server。需要 world.write；生成掉落物品并触发 world.item.spawn.before/after。所在区块必须已加载且可写。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 目标坐标，x/z 为 ±30000000，y 必须位于维度有效高度。 */
    /** @param item 命名空间物品描述，数量须为 1..254 且不超过物品堆叠上限。 */
    /** @param options pickupDelayTicks 为 0..2147483647 整数，缺省为 10；velocity 每分量须为有限 -10..10 数值，省略使用原版随机初速度；lifetimeTicks 为 1..2147483647 整数，缺省为 6000，随实体存档保留。before gate 最多等待 20 个游戏 tick，恢复时复核区块与物品 identity；signal/timeoutMs 不取消入队操作。 */
    /** @throws INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、ITEM_PICKUP_DELAY_OUT_OF_RANGE、INVALID_ITEM_SPAWN_OPTIONS、ITEM_LIFETIME_OUT_OF_RANGE、INVALID_ITEM_VELOCITY、ITEM_VELOCITY_OUT_OF_RANGE、CHUNK_NOT_LOADED、CHUNK_IDENTITY_CHANGED、ITEM_IDENTITY_CHANGED、ENTITY_ADD_FAILED、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT。 */
    spawnItem(worldId: WorldId, dimensionId: DimensionId, position: Vec3, item: ItemDescriptor, options?: WorldItemSpawnOptions): Promise<WorldItemSpawnResult>;
    /**
     * @side server
     * 提交玩家维度切换。显式 position 跳过传送门换算，省略时使用原版传送门流程。before 可取消，20 个游戏 tick 超时默认拒绝。
     * @permission 需要 world.write。
     * @param worldId 当前服务器世界标识。
     * @param playerId 当前世界的非空玩家名或十进制玩家唯一 ID。
     * @param dimensionId 已创建的内建或自定义维度，须与玩家当前维度不同。远端玩家需要协商自定义维度同步协议，并在连接时通过目录定义校验。
     * @param options signal/timeoutMs 为兼容字段，事件 gate 按游戏 tick 计算截止时间。
     */
    changeDimension(
      worldId: WorldId,
      playerId: PlayerId,
      dimensionId: DimensionId,
      options?: WorldDimensionChangeOptions
    ): Promise<WorldDimensionChangeResult>;
    /**
     * @side both
     * 读取 Level::getDefaultSpawn 的出生点副本。当前宿主已接入，结果为独立坐标值。
     */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getSpawnPosition(worldId: WorldId, options?: RequestOptions): Promise<Vec3i>;
    /**
     * @side both
     * 在游戏线程设置世界时间。客户端只修改当前连接世界的本地副本。
     */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param time 目标时间 tick，必须是有限整数，宿主按 192000 tick 周期规范化。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    setTime(worldId: WorldId, time: number, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。世界默认点写入 LevelData；已连接客户端不即时收到此更新，新连接从 StartGamePacket 接收新点。Before gate 超时 20 个游戏 tick 后拒绝。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param position 整数方块坐标，x/z 为 ±30000000，y 为 -2048..2048。 */
    /** @param options 调用选项。before gate 最多等待 20 个游戏 tick。 */
    setSpawnPosition(
      worldId: WorldId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<CommandBatchResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。before gate 可取消，20 个游戏 tick 超时拒绝。 */
    /** @permission 需要 world.write。调用 Level::setDayCycleActive，服务端通过 SetTimePacket 同步状态。 */
    /** @param worldId 目标世界标识。 */
    /** @param active true 启用昼夜循环，false 停止循环并保留停止时间。 */
    /** @param options 调用选项。事件 gate 可取消，普通 RequestOptions.signal/timeoutMs 不取消已入队请求。 */
    setDayCycleActive(worldId: WorldId, active: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。before gate 可取消，20 个游戏 tick 超时拒绝。此值只修改当前 Level 运行期状态，不持久化。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param enabled 是否允许 Level 运行期实体生成。 */
    /** @param options 调用选项。 */
    setSpawnEntities(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。before gate 可取消，20 个游戏 tick 超时拒绝。 */
    /** @permission 需要 world.write。设置 LevelData::spawnMobs 并保存世界数据。 */
    /** @param worldId 目标世界标识。 */
    /** @param enabled 是否允许自然生物生成。 */
    /** @param options 调用选项。 */
    setNaturalMobSpawning(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。设置当前 MobFactory 的敌对生物生成开关，不改变难度，也不清除已有怪物。所有已加载模组均可拦截，任一取消即拒绝；before gate 最多等待 20 个游戏 tick。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param enabled 是否允许 MobFactory 生成敌对生物。 */
    /** @param options 调用选项。普通 signal/timeoutMs 不取消已入队请求。 */
    setHostileMobSpawning(worldId: WorldId, enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /**
     * @side both
     * 客户端调用要求 worldId 属于当前连接世界，否则返回 WORLD_NOT_CONNECTED。
     */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度标识，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getBlock(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<BlockState | null>;
    /** 在游戏线程读取 BlockSource::getExtraData() 返回的 unsigned short。 */
    /** @side both。需要 world.read；worldId 必须是当前连接世界，目标维度区块必须已加载。值范围 0..65535，无写事件。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getBlockExtraData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<number>;
    /** 读取当前格的真实流体身份、相位和深度，普通方块或空气返回 null。 */
    /** @side both。需要 world.read；游戏线程返回值副本，维度必须已创建，目标区块必须已完成加载。 */
    /** @param worldId 当前连接的目标世界标识。 */
    /** @param dimensionId 已创建的 overworld、nether 或自定义命名空间维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127。 */
    /** @param options 请求选项；signal/timeoutMs 不取消已入队宿主请求。 */
    /** @throws BLOCK_NOT_FOUND 当前方块定义缺失；FLUID_DEFINITION_MISMATCH 原生流体身份或相位无法解释；FLUID_STATE_CAPTURE_FAILED 原生状态读取抛错。 */
    getFluid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<FluidState | null>;
    /** 通过原生方块替换放置流体，可覆盖普通方块和资料已解析的方块实体。null 只清除流体，普通方块为空操作。 */
    /** @side server。需要 world.write。world.fluid.set.before 可取消，最多等待 20 游戏 tick。实际替换前重验完整 BE 资料和直接依赖；空操作仍核对目标身份、方块与定义。 */
    /** 相位切换、凝固和后续流动沿原生物理执行。结果只报告目标格，原生异常及邻居副作用不承诺回滚。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param dimensionId 已创建的原版或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127，目标区块须已加载且可写；实际替换还要求直接依赖区块可用。 */
    /** @param fluid 规范流体 ID 与可选 data 0..15、phase；默认 0/flowing。null 仅清除当前流体。 */
    /** @param options 请求选项；signal/timeoutMs 不取消已入队写入，取消由 before 事件处理。 */
    /** @throws FLUID_STATE_CHANGED 等待期间资料或直接依赖改变；BLOCK_ENTITY_DATA_UNRESOLVED 拒绝覆盖未解析库存、物品或自定义 BE 资料；BLOCK_ENTITY_SAVE_FAILED 或 BLOCK_ENTITY_NBT_ENCODE_FAILED 拒绝无法完整保存的目标。 */
    setFluid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, fluid: FluidDescriptor | null, options?: RequestOptions): Promise<FluidMutationResult>;
    /** 修改当前位置方块的 aux 状态，沿原生同 ID 写入保留现有方块实体与其内容，触发更新通知。相同 aux 成功返回 changed=false。 */
    /** @side server。需要 world.write。before 最多等待 20 游戏 tick，复核区块、方块/定义、旧 aux 与方块实体实例。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param dimensionId 已创建的原版或自定义维度。 */
    /** @param position 方块整数坐标，x/z ±30000000、y 0..127，区块须已完成加载且可写。 */
    /** @param value 最终 aux，0..255 的整数；直接选择该 aux 的几何与原生状态。 */
    /** @param options 兼容请求选项，不取消已排队宿主操作。world.blockData.set.before 可取消。 */
    /** @throws BLOCK_DATA_STATE_CHANGED 等待期间目标状态或实例改变；BLOCK_DATA_NATIVE_EXCEPTION 原生回调抛错，after 中报告已发生写入及实际 current，不承诺回滚。 */
    setBlockData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockDataMutationResult>;
    /** 设置指定方块的 BlockSource extraData unsigned short。该值保存在区块方块数据中并按原生路径写入。 */
    /** @side both。需要 world.write；目标维度区块须已加载且可写。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 当前已创建维度。 */
    /** @param position 方块整数坐标，x/z ±30000000，y 0..127。 */
    /** @param value 无符号整数 0..65535。 */
    /** @param options world.blockExtraData.set.before 可取消，最多等待 20 个游戏 tick。 */
    setBlockExtraData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockExtraDataMutationResult>;
    /** 设置 x/z 列草色 RGB，原生方块更新包不保证立即跨端广播该列颜色。 */
    /** @side both。需要 world.write，区块必须已加载且可写；触发 world.grassColor.set.before/after。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000、y 0..127；y 仅作通知锚点。 */
    /** @param color 24 位 RGB 整数，范围 0..0xffffff，不控制 alpha。 */
    /** @param options 调用选项，不取消已入队操作；before gate 最多等待 20 游戏 tick。 */
    setGrassColor(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, color: number, options?: RequestOptions): Promise<GrassColorWriteResult>;
    /** 直接读取原生 sky/block 层的存储 nibble，返回 0..15，不归一化。 */
    /** @side both。需要 world.read，只要求目标区块已加载，支持 Nether 的原始 sky 层。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000，y 0..127。 */
    /** @param layer 原生存储层 sky 或 block，必须显式提供。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getBrightness(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, options?: RequestOptions): Promise<number>;
    /** 写入单格原生亮度存储，不传播光照、不广播亮度包，后续原生重算可能覆盖。 */
    /** @side both。需要 world.write，区块必须已加载且可写；触发 world.brightness.set.before/after。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000，y 0..127。 */
    /** @param layer 原生存储层 sky 或 block，必须显式提供。 */
    /** @param value 亮度 nibble，整数 0..15。相同值也可成功。 */
    /** @param options 调用选项，不取消已入队操作；before gate 最多等待 20 游戏 tick。 */
    setBrightness(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, value: number, options?: RequestOptions): Promise<BrightnessWriteResult>;
    /** 调用原生邻居通知，成功仅表示已提交调用，不报告实际执行的邻居回调次数。 */
    /** @side server。需要 world.write，中心及所有有效六邻格的区块必须已加载且可写。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数中心方块，x/z ±30000000，y 0..127；高度范围外邻格按原生空气规则跳过。 */
    /** @param options 调用选项，world.neighbors.update.before/after gate 可取消，20 游戏 tick 超时拒绝。 */
    updateNeighborsAt(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldNeighborsUpdateResult>;
    /** 将包含该方块列的已加载区块标记为待保存。原生保存流程负责写盘。 */
    /** @side server。需要 world.write。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param x 方块列 X 坐标，范围 ±30000000 的整数。不是区块坐标。 */
    /** @param z 方块列 Z 坐标，范围 ±30000000 的整数。负数转换时向下取整。 */
    /** @param options 兼容调用选项。world.chunk.markUnsaved.before 可取消。 */
    markChunkUnsaved(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<WorldChunkMarkUnsavedResult>;
    /** 读取区块 heightmap 原生 short，高度为 0..127。 */
    /** @side both。需要 world.read；目标柱所在区块必须已加载。 */
    /** @param worldId 目标世界。 */
    /** @param dimensionId 当前已创建维度。 */
    /** @param x 柱坐标整数，范围 ±30000000。 */
    /** @param z 柱坐标整数，范围 ±30000000。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getHeightmap(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<number>;
    /** 查询原生最高固体方块高度。返回高度可为 128，0 表示没有符合条件的顶端方块。 */
    /** @side both。需要 world.read；目标柱所在区块必须已加载。 */
    /** @param worldId 目标世界。 */
    /** @param dimensionId 当前已创建维度。 */
    /** @param x 柱坐标整数，范围 ±30000000。 */
    /** @param z 柱坐标整数，范围 ±30000000。 */
    /** @param includeWater 是否把水纳入顶部方块查找，必须显式布尔值。 */
    /** @param includeLeaves 是否把树叶纳入顶部方块查找，必须显式布尔值。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getTopSolidBlock(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, includeWater: boolean, includeLeaves: boolean, options?: RequestOptions): Promise<number>;
    /** 读取 BlockSource::canSeeSky(position) 原生天空可见性结果。 */
    /** @side both。需要 world.read；坐标区块必须已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canSeeSky(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询坐标列中最高挡雨方块位置，空列 y=-1。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param x 世界柱坐标 x，整数范围 -30000000..30000000。 */
    /** @param z 世界柱坐标 z，整数范围 -30000000..30000000。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getTopRainBlockPos(worldId: WorldId, dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<Vec3i>;
    /** 读取原生雪温判断。查询 x/z biome 列，y 只按标准坐标范围校验。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isSnowTemperature(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 读取原生 biome 湿润度判断。查询 x/z biome 列，y 只按标准坐标范围校验。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHumidAt(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询指定方块的上下文 solidity/blocking 状态，包含自定义 geometry flags。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isSolidBlockingBlock(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询方块是否提供原生顶部支撑面，覆盖 stairs/slab/fence/snow 与自定义 geometry。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isTopSolidBlocking(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 比较完整位置是否等于该列原生最高挡雨点，空列的 y=-1 可直接传回。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数位置，x/z ±30000000，y -1..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    checkIsTopRainBlockPos(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 使用原生液面高度判断指定位置是否位于水或岩浆之下。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param liquidType 液体类型，只支持 water 或 lava。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isPositionUnderLiquid(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, liquidType: "water" | "lava", options?: RequestOptions): Promise<boolean>;
    /** 查询世界点所在方块的原生墙体状态，内部按 floor 转为方块坐标。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 有限世界点。转为原生 float 并取 floor 后，方块坐标 x/z 须在 ±30000000 内，y 须在 0..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isInWall(worldId: WorldId, dimensionId: DimensionId, position: Vec3, options?: RequestOptions): Promise<boolean>;
    /** 读取原生结冰条件，包含温度、方块光和源水判断。 */
    /** @side both。需要 world.read，checkNeighbors=true 时还要求四个水平邻格所在区块已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param checkNeighbors 是否检查水平邻格，raw 接口必须显式传布尔值。 */
    /** @param options 调用选项，不取消已入队读取。 */
    shouldFreeze(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, checkNeighbors: boolean, options?: RequestOptions): Promise<boolean>;
    /** 读取原生融冰条件，包含暖温度和冰块判断，不检查方块光。 */
    /** @side both。需要 world.read，checkNeighbors=true 时还要求四个水平邻格所在区块已加载。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param checkNeighbors 是否检查冰或泥土材质的四面包围，raw 接口必须显式传布尔值。 */
    /** @param options 调用选项，不取消已入队读取。 */
    shouldThaw(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, checkNeighbors: boolean, options?: RequestOptions): Promise<boolean>;
    /** @side both。读取指定维度坐标的天空光、方块光和亮度副本。区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 当前连接世界的非空标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getLighting(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<WorldLightingSnapshot>;
    /** @side both。读取指定维度坐标的气候与环境布尔状态副本。区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 当前连接世界的非空标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getClimate(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<WorldClimateSnapshot>;
    /** @side both。读取指定方块位置所属的生物群系快照；区块必须已经加载。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项。普通宿主调用当前不读取 signal 或 timeoutMs。 */
    getBiome(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<BiomeSnapshot>;
    /** 设置已加载方块列的生物群系并同步给跟踪此位置的客户端。 */
    /** @side server。需要 world.write，并复核区块实例、当前生物群系和草色。 */
    /** @param worldId 当前世界标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 目标整数方块坐标。x/z 选列，y 用于位置相关性和原生草色采样。 */
    /** @param biomeId 已注册的命名空间生物群系 ID。 */
    /** @param options 兼容调用选项。world.biome.set.before 可取消。 */
    setBiome(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, biomeId: BiomeIdentifier, options?: RequestOptions): Promise<WorldBiomeSetResult>;
    /** @side both。读取指定方块的碰撞、选取、视觉、遮挡盒和附加三角面数量。区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 当前连接世界的非空标识。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getBlockGeometry(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<BlockGeometrySnapshot>;
    /** @side both。需要 world.read；读取材质语义、破坏/爆炸/摩擦、光照、渲染层和方块行为 flags 副本。区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param worldId 目标世界标识。 */
    /** @param dimensionId 方块所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getBlockProperties(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<BlockPropertiesSnapshot>;
    /**
     * @side both
     * 服务端在本地 tick 执行。客户端请求需要 world.write，并可能被远程服务端返回 REMOTE_SERVER_REJECTED。
     */
    /** @permission 需要 world.write。每个命令仍会在游戏线程校验。 */
    /** @param worldId 目标世界标识。 */
    /** @param commands 按顺序提交的游戏命令。含 setBlock、removeEntity 或 teleportEntity 时须只提交该一条命令。单条 setBlock 在 before 后重验完整目标资料与定义，未知 BE 资料拒绝覆盖。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    enqueue(
      worldId: WorldId,
      commands: readonly GameCommand[],
      options?: RequestOptions
    ): Promise<CommandBatchResult>;
  }

  /** 天气分量的单次更新值。 */
  export interface WorldWeatherComponentUpdate {
    /** 目标强度，范围为 0 到 1。 */
    readonly level: number;
    /** 持续秒数，范围为 0 到 107374182。省略时雨量随机为 300 到 899 秒，闪电随机为 30 到 44 秒。 */
    readonly durationSeconds?: number;
  }

  /** 世界级天气更新。至少提供 rain 或 lightning 之一；未指定的分量保持不变。 */
  export interface WorldWeatherUpdate {
    /** 雨量更新。 */
    readonly rain?: WorldWeatherComponentUpdate;
    /** 闪电强度更新。 */
    readonly lightning?: WorldWeatherComponentUpdate;
  }

  /** Weather 写入完成或拒绝后的世界级 LevelData 值快照。 */
  export interface WorldWeatherCurrentState {
    readonly rainLevel: number;
    readonly rainTimeTicks: number;
    readonly lightningLevel: number;
    readonly lightningTimeTicks: number;
  }

  /** 世界天气写入结果。客户端执行不代表远程服务端已修改。 */
  export interface WorldWeatherMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly tick: number;
    /** 宿主请求序列号，不是远程服务端确认版本。 */
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: WorldWeatherCurrentState;
  }

  /** 游戏线程读取出的维度天气值副本。 */
  export interface WorldWeatherSnapshot {
    /** 天气所属维度。 */
    readonly dimensionId: DimensionId;
    /** 当前雨量是否大于零。 */
    readonly raining: boolean;
    /** 当前雨量强度，范围为 0 到 1。 */
    readonly rainLevel: number;
    /** 当前闪电强度是否大于零。 */
    readonly lightning: boolean;
    /** 当前闪电强度，范围为 0 到 1。 */
    readonly lightningLevel: number;
    /** 读取快照的本地执行端。 */
    readonly observedOn: RuntimeSide;
    /** 是否在权威服务端 Level 读取。 */
    readonly authoritative: boolean;
  }

  /** 游戏线程读取出的维度元数据值副本。 */
  export interface WorldDimensionInfo {
    /** 维度标识。 */
    readonly dimensionId: DimensionId;
    /** MCPE 内部整型维度 ID。overworld 为 0，nether 为 1，自定义维度由存档保留稳定槽位。 */
    readonly numericId: number;
    /** Dimension::getName() 返回的稳定名称。 */
    readonly name: string;
    /** 该维度使用的基础生成器。overworld 复用当前世界的主世界生成设置。 */
    readonly generator: "overworld" | "nether";
    /** 原版下界门的生效目标。内建维度保留原版互通，自定义维度未配置或目标为自身时为 null。 */
    readonly portalTarget: DimensionId | null;
    /** 是否由自定义命名空间目录登记。 */
    readonly custom: boolean;
    /** 当前是否保留至少一个已完成生成及后处理的区块。 */
    readonly loaded: boolean;
    /** 当前已达到 PostProcessed 状态的驻留区块数。 */
    readonly loadedChunkCount: number;
    /** 维度有效高度。 */
    readonly height: number;
    /** 是否具有顶盖。 */
    readonly hasCeiling: boolean;
    /** 是否为自然维度。 */
    readonly natural: boolean;
    /** 是否允许玩家重生。 */
    readonly mayRespawn: boolean;
    /** 是否具有地面。 */
    readonly hasGround: boolean;
    /** 是否为超暖维度。 */
    readonly ultraWarm: boolean;
    /** 读取快照的本地执行端。 */
    readonly observedOn: RuntimeSide;
    /** 是否在权威服务端 Level 读取。 */
    readonly authoritative: boolean;
  }

  /** 游戏 API 根对象。 */
  export interface GameApi {
    /** 当前版本的世界 API。 */
    readonly world: GameWorldApi;
    /** 当前版本的玩家 API。 */
    readonly player: GamePlayerApi;
    /** 实体查询和生命周期 API。新增方法按宿主版本逐步开放。 */
    readonly entity: GameEntityApi;
    /** 指令执行与注册 API。执行和注册以服务端为权威端。 */
    readonly command: GameCommandApi;
    /** 方块实体数据 API。 */
    readonly blockEntity: BlockEntityApi;
    /** 内容注册 API。 */
    readonly registry: RegistryApi;
    /** 游戏内 UI 调度 API。本机 toast 需要客户端表面，broadcast 由服务端向目标玩家广播。 */
    readonly ui: GameUiApi;
    /** 纯数据计算 API，不访问游戏对象。 */
    readonly math: MathApi;
    /** Node 线程上的异步调度 API。 */
    readonly system: SystemApi;
  }

  /** 实体的稳定标识。 */
  export type EntityId = string;
  /** 玩家实体的稳定标识。 */
  export type PlayerId = string;
  /** 方块实体的稳定标识。 */
  export type BlockEntityId = string;
  /** 游戏维度标识。 */
  export type DimensionId = string;

  /** 世界或实体查询的球形范围。 */
  export interface SpatialQuery {
    /** 查询中心坐标。 */
    readonly center: Vec3;
    /** 最大半径，单位为方块。 */
    readonly radius: number;
  }

  /** 实体查询过滤器。 */
  export interface EntityFilter {
    /** 显式限定已创建维度，支持 overworld、nether 和命名空间自定义维度。省略时查询本地玩家当前维度，无本地玩家时使用 overworld。未知或尚未创建的维度返回 DIMENSION_NOT_FOUND。 */
    readonly dimensionId?: DimensionId;
    /** 非 minecraft 命名空间按自定义 ID 精确匹配，原版名称按原生实体类型匹配。支持 minecraft:player 与 Player。省略时查询 Mob 分类，包含 Player，每个玩家只出现一次。 */
    readonly type?: string;
    /** all-of 标签集合，实体须包含每一项，重复项合并。每项为非空有效 UTF-8，最多 32766 字节，数量不另设上限。空数组不筛选。客户端未协商 bit17 或候选实体标签尚未同步时明确拒绝。 */
    readonly tags?: readonly string[];
    /** 可选的空间范围。省略时以本地玩家坐标为中心，无本地玩家时使用原点，半径为 64。显式 dimensionId 保留相同坐标范围。 */
    readonly within?: SpatialQuery;
    /** 多个原生空间范围的并集。与 within 互斥，非空；实体按首次命中顺序去重后返回，limit 对并集生效。适用于多台机器共享附近实体读取。 */
    readonly withinAny?: readonly SpatialQuery[];
    /** 结果数量限制，默认 64，当前允许整数 1..256。超过时返回 QUERY_LIMIT_EXCEEDED，结果保持原生遍历顺序。 */
    readonly limit?: number;
  }

  /** 游戏线程返回的实体只读快照。 */
  export interface EntitySnapshot {
    /** 实体标识。 */
    readonly id: EntityId;
    /** 当前原生对象实例的十进制身份。实体卸载后重建会改变，用于异步事务的 expected.entityInstanceId，避免把延迟写入提交给同 ID 的新对象。 */
    readonly entityInstanceId: string;
    /** 世界标识。 */
    readonly worldId: WorldId;
    /** 实体当前维度的资源 ID，内建维度为 overworld/nether，自定义维度为保存目录中的命名空间 ID。可直接用于显式维度 API。 */
    readonly dimensionId: DimensionId;
    /** 原生维度枚举整数，始终保留数值，不替代 API 使用的维度名称。 */
    readonly nativeDimensionId: number;
    /** 自定义实体返回注册的命名空间 ID。 */
    readonly type: string;
    /** 自定义实体沿用的原生实体类型。 */
    readonly baseType?: string;
    /** 仅 Mob 提供。Mob::getTarget 当前能解析到仍存活 Mob 时返回其十进制 EntityUniqueID，否则为 null。 */
    readonly targetEntityId?: EntityId | null;
    /** 仅 TamableAnimal 提供。保存的驯服主人 EntityUniqueID，十进制字符串；-1 哨兵返回 null，主人离线时仍保留 ID。 */
    readonly ownerEntityId?: EntityId | null;
    /** Entity::isRide() 返回值，表示当前是否有乘员。 */
    readonly isRide: boolean;
    /** Entity::riderIDs 的十进制 EntityUniqueID 值列表，不解引用乘员对象；无乘员时为空数组。 */
    readonly riderEntityIds: readonly EntityId[];
    /** 仅 AgableMob 提供的原生年龄计数；幼体为负，0 表示成年且无年龄冷却，正值为成年冷却计数；客户端始终返回 null。该值按原生 AI 步进更新，不保证每游戏 tick 只变化 1。 */
    readonly ageTicks?: number | null;
    /** 实体位置。 */
    readonly position: Vec3;
    /** Entity::getEyeHeight() 返回的眼睛高度偏移，单位为世界坐标；保留具体实体类型的虚函数覆写值。 */
    readonly eyeHeight: number;
    /** Entity::getHeadHeight() 返回的头部高度偏移，单位为世界坐标；不同于 eyeHeight，保留各实体虚函数覆写。 */
    readonly headHeight: number;
    /** Entity::getRidingHeight() 返回的实体自身作为乘坐者时使用的垂直偏移，单位为世界坐标；即使当前没有乘坐对象也会返回。 */
    readonly ridingHeight: number;
    /** Entity::getRideHeight() 返回的该实体作为坐骑时使用的座位垂直偏移，单位为世界坐标；即使当前没有乘坐者也会返回。 */
    readonly rideHeight: number;
    /** 实体旋转角。 */
    readonly rotation: Vec3;
    /** 当前速度。 */
    readonly velocity: Vec3;
    /** 实体名称标签文本。 */
    readonly nameTag: string;
    /** Player 原生分数，仅 Player 快照提供。 */
    readonly score?: number;
    /** Player::isInCreativeMode() 的原生结果，仅 Player 快照提供。 */
    readonly isInCreativeMode?: boolean;
    /** Player 是否有个人重生点，仅 Player 快照提供。 */
    readonly hasRespawnPosition?: boolean;
    /** Player 和实际带原生 Container 的实体（如 Horse）提供。false 表示历史库存尚未解析，原始资料保留且库存读写与转移暂停。 */
    readonly inventoryAvailable?: boolean;
    /** Mob/Player 提供。false 表示独立 Armor 原始资料尚未解析，护甲读写、耐久和掉落暂停。 */
    readonly armorAvailable?: boolean;
    /** HumanoidMonster 提供。false 表示 ItemInHand 原始资料尚未解析，手持物品使用、替换和掉落暂停。 */
    readonly carriedItemAvailable?: boolean;
    /** EnderMan 提供。false 表示 carried/carriedData 原始资料尚未解析，携带方块不激活，拾取/放置 AI 暂停。 */
    readonly carryingBlockAvailable?: boolean;
    /** FallingBlock 提供。false 表示 Tile/Data/Time 原始 Tag 尚未解析，完整原值保留，重力、落地、超时移除和冲击伤害暂停。兼容定义恢复后重新载入可恢复。 */
    readonly fallingBlockAvailable?: boolean;
    /** Villager 提供。false 表示原 Offers 含未知物品/字段或非法资料，完整原 Tag 保留未激活；true 表示交易资料已完整解析或没有待解析资料。当前快照只报告原生资料状态。 */
    readonly offersAvailable?: boolean;
    /** ItemEntity 提供。false 表示历史独立 Item 尚未解析，详细状态可从 getItemState 读取。 */
    readonly itemAvailable?: boolean;
    /** 实体当前是否存活。 */
    readonly alive: boolean;
    /** Entity::isRemoved() 的实例状态；与 alive 分开表示。 */
    readonly removed: boolean;
    /** Entity::isInWorld() 的实例状态。 */
    readonly inWorld: boolean;
    /** Entity::ticksExisted 的原版实体 tick 计数。 */
    readonly ticksExisted: number;
    /** 实体是否接触地面。 */
    readonly onGround: boolean;
    /** Entity 的原始 fallDistance 浮点值，表示下落期间累计的世界距离；着陆时会消费并重置，在熔岩中会减半，NBT 载入值不裁剪。 */
    readonly fallDistance: number;
    /** 当前传送门冷却剩余 tick 整数；不同于 getPortalCooldown() 返回的重置时长。 */
    readonly portalCooldownTicks: number;
    /** Entity::getPortalWaitTime() 返回的传送门转换门槛 tick 数；这是阈值，不是当前 portalTime 进度。 */
    readonly portalWaitTimeTicks: number;
    /** Entity::getPortalEntranceAxis() 的原生轴枚举值。 */
    readonly portalEntranceAxis: number;
    /** Entity::isGlobal() 原生标志。 */
    readonly isGlobal: boolean;
    /** Entity::isInClouds() 原生高度区间判定，直接表示 y 是否位于云层区间。 */
    readonly inClouds: boolean;
    /** Entity::getControllingPlayer() 返回的控制玩家十进制 EntityUniqueID；未由玩家控制时为 null。 */
    readonly controllingPlayerEntityId: EntityId | null;
    /** 实体当前是否着火。 */
    readonly onFire: boolean;
    /** Entity::onFire 的原始燃烧 tick 计数。正数继续倒计时，旧 NBT 中的负值保留。客户端副本仅保存同步燃烧标志，数值不代表服务端剩余时长。 */
    readonly remainingFireTicks: number;
    /** 仅 PrimedTnt、MinecartTNT 和 Creeper 动态类型提供的原生爆炸状态。精确剩余 tick 以权威快照为准。 */
    readonly explosion?: EntityExplosionState;
    /** 实体是否处于水中。 */
    readonly inWater: boolean;
    /** Mob 隐身标志，由 isInvisible() 返回。效果或玩家模式更新仍可能重新计算。 */
    readonly isInvisible: boolean;
    /** 实体是否处于熔岩中。 */
    readonly inLava: boolean;
    /** Entity::isInWall() 在实体位置加头部高度处查询单个方块的结果，不代表完整碰撞箱检测；未加载区块按空气处理。 */
    readonly isInWall: boolean;
    /** 实体是否为幼体。 */
    readonly baby: boolean;
    /** 实体是否处于潜行状态。 */
    readonly sneaking: boolean;
    /** 实体是否允许被推动。 */
    readonly pushable: boolean;
    /** 实体当前是否正在骑乘其他实体。 */
    readonly isRiding: boolean;
    /** 当前座驾的十进制 EntityUniqueID；实体没有座驾时为 null。 */
    readonly rideEntityId: EntityId | null;
    /** 实体当前是否被拴绳。 */
    readonly isLeashed: boolean;
    /** 拴绳持有者的十进制 EntityUniqueID；未拴绳时为 null。 */
    readonly leashHolderEntityId: EntityId | null;
    /** 可选生命值。 */
    readonly health?: number;
    /** 可选最大生命值。 */
    readonly maxHealth?: number;
    /** Mob 是否处于睡眠状态，仅 Mob 快照提供。 */
    readonly sleeping?: boolean;
    /** Mob 是否处于疾跑状态，仅 Mob 快照提供。 */
    readonly sprinting?: boolean;
    /** Mob 是否要求持久保存；对应 NBT Persistent 标记。仅 Mob 快照提供。 */
    readonly persistent?: boolean;
    /** Mob 当前的跳跃意图，仅 Mob 快照提供；这是瞬时状态，不保证已发生物理跳跃。 */
    readonly jumping?: boolean;
    /** Mob 的拾取战利品开关，仅 Mob 快照提供；仅权威服务端 Mob tick 会据此拾取物品。 */
    readonly canPickUpLoot?: boolean;
    /** TamableAnimal 当前是否已驯服，仅适用于该原生类型。 */
    readonly isTame?: boolean;
    /** TamableAnimal 当前是否坐下，仅适用于该原生类型。 */
    readonly sitting?: boolean;
    /** Mob 当前受伤计时，仅 Mob 快照提供。 */
    readonly hurtTime?: number;
    /** Mob 受伤计时上限，仅 Mob 快照提供。 */
    readonly hurtDuration?: number;
    /** Mob 死亡计时，仅 Mob 快照提供。 */
    readonly deathTime?: number;
    /** Mob 当前攻击计时。 */
    readonly attackTimeTicks?: number;
    /** Mob 伤害冷却计时。 */
    readonly damageCooldownTicks?: number;
    /** Mob 最近一次受伤量。 */
    readonly lastDamageAmount?: number;
    /** Mob 最近受伤前生命值。 */
    readonly healthBeforeLastDamage?: number;
    /** 最近伤害该 Mob 的 Mob ID；无来源时为 null。 */
    readonly lastHurtByMobEntityId?: EntityId | null;
    /** 最近 Mob 伤害来源剩余有效 tick。 */
    readonly lastHurtByMobTicksRemaining?: number;
    /** 最近伤害该 Mob 的 Player ID；无来源时为 null。 */
    readonly lastHurtByPlayerEntityId?: EntityId | null;
    /** 最近 Player 伤害来源剩余有效 tick。 */
    readonly lastHurtByPlayerTicksRemaining?: number;
    /** 该 Mob 最近一次造成伤害的目标 ID；无目标时为 null。 */
    readonly lastHurtMobEntityId?: EntityId | null;
    /** 最近造成伤害时间戳，沿用 Mob 原生 ticksExisted 域。 */
    readonly lastHurtMobTimestamp?: number;
    /** Mob 原生 immobile 判定。 */
    readonly immobile?: boolean;
    /** Mob 原生 shootable 判定。 */
    readonly shootable?: boolean;
    /** Mob 原生 pickable 判定。 */
    readonly pickable?: boolean;
    /** Mob 原生可否由乘员控制判定。 */
    readonly canBeControlledByRider?: boolean;
    /** Mob 原生可否被拴绳判定。 */
    readonly canBeLeashed?: boolean;
    /** Entity::getAirSupply() 的原始有符号整数；溺水倒计时期间可能为负数，不保证限制在 0..300。 */
    readonly airSupply: number;
    /** Entity::TOTAL_AIR_SUPPLY 原版参考常量，当前为 300；它不是 airSupply 的上下界。 */
    readonly maxAirSupply: number;
    /** 标签集合的稳定排序值副本。文字区分大小写，推荐模组使用命名空间前缀。读取前应检查 tagsAvailable。 */
    readonly tags: readonly string[];
    /** 服务端标签存档可解释或客户端收到 bit17 权威副本时为 true。旧协议、尚未同步或未知存档形式时为 false，空数组不能据此判断实体没有标签。 */
    readonly tagsAvailable: boolean;
    /** 实体快照实际读取端。 */
    readonly observedOn: "client" | "server";
    /** 当前快照是否来自权威服务端 Level。 */
    readonly authoritative: boolean;
  }

  /** 实体标签写入前的只读副本。 */
  export interface EntityTagBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    readonly tag: string;
    readonly previous: readonly string[];
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityTagMutationResult extends Omit<EntityTagBeforePayload, "sourceModId" | "previous"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: readonly string[];
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  /** 拒绝在首次目标检查之前发生时，previous 可以省略。 */
  export interface EntityTagAfterPayload extends Omit<EntityTagBeforePayload, "previous"> {
    readonly previous?: readonly string[];
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly current?: readonly string[];
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  /** 生成实体的请求。 */
  export interface SpawnEntityRequest {
    /** 世界标识。 */
    readonly worldId: WorldId;
    /** 原版类型标识，或已注册的自定义实体命名空间 ID。 */
    readonly entityId: string;
    /** 目标维度，支持已创建的自定义维度。省略时保存当前本地玩家 region 的维度，等待门禁期间保持该目标。 */
    readonly dimensionId?: DimensionId;
    /** 生成坐标。 */
    readonly position: Vec3;
    /** 初始角度。x 为俯仰 -90..90 度，y 为有限水平角度并归一到 [-180,180)，z 必须为 0。省略时沿现有生成入口使用零角度。 */
    readonly rotation?: Vec3;
    /** 初始每游戏 tick 位移向量。各轴为有限 -10..10，省略时保留该原生类型的构造初速度。在 addEntity 前设置并进入首次生成包。 */
    readonly velocity?: Vec3;
    /** 初始标签，创建后、addEntity 前应用并持久化。每项为非空有效 UTF-8，最多 32766 字节，数量不另设上限，重复项合并。 */
    readonly tags?: readonly string[];
    /** 预留组件初始数据，当前生成入口暂不应用。 */
    readonly data?: Readonly<Record<string, JsonValue>>;
  }

  /** 实体写入操作的结果。 */
  export interface EntityMutationResult {
    /** 生成请求实际接受的数量。删除和传送结果省略此字段。 */
    readonly accepted?: number;
    /** 生成请求执行所在的 tick。删除和传送结果省略此字段。 */
    readonly tick?: number;
    /** 实体标识。 */
    readonly entityId: EntityId;
    /** 所属世界。 */
    readonly worldId: WorldId;
    /** 宿主请求序列号。不是服务端确认版本。 */
    readonly revision: number;
    /** 生成实际执行的一端。 */
    readonly executedOn?: RuntimeSide;
    readonly authoritative?: boolean;
    /** 生成 API 经 entity.spawn.before 门禁后提交时为 true。 */
    readonly gated?: true;
  }

  export interface EntitySpawnRequestSnapshot {
    readonly operation: "spawnEntity";
    readonly batchIndex: number;
    /** 请求中的原版类型字符串或自定义命名空间类型 ID。 */
    readonly entityType: string;
    readonly dimensionId: DimensionId;
    readonly nativeDimensionId: number;
    readonly position: Vec3;
    /** 仅显式请求时提供，已经转换为原生 float 并归一水平角。 */
    readonly rotation?: Vec3;
    /** 仅显式请求时提供的原生初速度副本。 */
    readonly velocity?: Vec3;
    readonly baseType: string;
    readonly nativeEntityType: number;
    readonly chunkInstanceId: string;
    /** 自定义实体登记记录，包含定义本身、所属模组与该记录的 revision。 */
    readonly registration?: RegistryResult;
  }

  export interface EntitySpawnBatchMessageSnapshot {
    readonly operation: "sendMessage";
    readonly batchIndex: number;
    readonly playerId: PlayerId;
    readonly text: string;
    readonly playerUniqueId?: string;
    readonly playerInstanceId?: string;
  }

  export interface EntitySpawnBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    readonly operation: "spawnEntity";
    readonly executedOn: RuntimeSide;
    readonly authoritative: boolean;
    /** 原始批次顺序。单条生成 API 也使用长度为 1 的数组。 */
    readonly requests: readonly (EntitySpawnRequestSnapshot | EntitySpawnBatchMessageSnapshot)[];
  }

  export interface EntitySpawnResultSnapshot extends Partial<EntitySpawnRequestSnapshot> {
    readonly operation: "spawnEntity";
    readonly batchIndex: number;
    readonly spawned: boolean;
    readonly status: "spawned" | "failed" | "notSubmitted";
    /** 仅实际 addEntity 成功后返回。 */
    readonly entityId?: EntityId;
    readonly entity?: EntitySnapshot;
    readonly reason?: string;
  }

  export interface EntitySpawnAfterPayload extends Omit<EntitySpawnBeforePayload, "requests"> {
    /** 前置校验失败时可能仅包含已经完成校验的请求。 */
    readonly requests: readonly (EntitySpawnRequestSnapshot | EntitySpawnBatchMessageSnapshot)[];
    readonly accepted: boolean;
    readonly spawnedCount: number;
    readonly results: readonly EntitySpawnResultSnapshot[];
    readonly tick: number;
    readonly revision: number;
    readonly reason?: string;
  }

  /** 删除实体成功后的结果。目标玩家不允许删除。 */
  export interface EntityRemovalResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly removed: true;
    /** 删除后的实体状态已不存在时可能为空对象。 */
    readonly current?: Partial<EntityRemoveCurrentState>;
  }

  /** 设置实体每 tick 世界位移向量后的当前值结果。 */
  /** 游戏线程中的原生存储朝向，以及骑乘规则计算后的有效朝向。 */
  export interface EntityRotationState {
    /** 原生 Entity.rotation，x 为俯仰角，y 为偏航角，z 固定为 0。 */
    readonly rotation: Vec3;
    /** Entity.getRotation() 的值，旋转乘坐者的坐骑可能附加自身朝向。 */
    readonly effectiveRotation: Vec3;
    /** Mob 与 Player 的头部偏航角，其他实体为 null。 */
    readonly headYaw: number | null;
  }

  export interface EntityRotationBeforePayload {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly sourceModId: ModId;
    /** 请求的存储朝向，偏航角已规范到 [-180,180)。 */
    readonly rotation: Vec3;
    readonly previous: EntityRotationState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityRotationAfterPayload extends Omit<EntityRotationBeforePayload, "previous"> {
    /** 初次校验失败时可能尚未取得旧状态。 */
    readonly previous?: EntityRotationState;
    readonly current: EntityRotationState | null;
    readonly accepted: boolean;
    /** 只报告本次写入实际造成的存储朝向或头部角度变化。 */
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly reason?: string;
    /** 世界关闭或宿主停止时的拒绝通知可以省略游戏线程计数。 */
    readonly tick?: number;
    readonly revision?: number;
    readonly gated?: boolean;
  }

  export interface EntityRotationMutationResult extends EntityRotationAfterPayload {
    readonly previous: EntityRotationState;
    readonly current: EntityRotationState;
    readonly accepted: true;
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  export interface EntityVelocityMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly velocity: Vec3 };
  }

  /** 非玩家 Mob 原生治疗成功的权威服务端回执，healed 可为 0，不会复活死亡实体。 */
  export interface EntityHealResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
    readonly amount: number;
    readonly entityType: number;
    readonly previous: EntityHealthState;
    readonly healed: number;
    readonly current: EntityHealCurrentState;
  }

  /** 已执行原生伤害入口的回执，实际扣血量由原生护甲、附魔、效果与无敌帧决定。 */
  export interface EntityHurtResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly entityInstanceId: string;
    readonly amount: number;
    readonly cause: PlayerDamageCause;
    readonly sourceEntityId: EntityId | null;
    readonly damagingEntityId: EntityId | null;
    /** 原生虚函数的布尔结果，具体生物的行为可能与生命减少量不同。 */
    readonly hurt: boolean;
    /** 实际浮点生命减少量，可为 0。原生回调令生命属性无效时为 null。 */
    readonly actualDamage: number | null;
    /** 实际浮点生命增量，扣血时为负值。原生回调令生命属性无效时为 null。 */
    readonly healthChange: number | null;
    readonly previous: EntityHurtHealthState;
    readonly current: EntityHurtHealthState | null;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 设置 Mob AI 目标后的服务端结果。targetEntityId 为 null 表示清除目标。 */
  export interface EntityTargetMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly targetEntityId: EntityId | null;
    readonly current: { readonly targetEntityId: EntityId | null };
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 原位替换成功后的实际状态与同步提交结果。 */
  export interface EntityItemStackMutationResult extends EntityItemStackBeforePayload {
    readonly accepted: true;
    readonly changed: boolean;
    readonly writeInvoked: boolean;
    readonly synchronized: true;
    readonly current: EntityItemState;
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  /** 掉落物年龄或寿命写入成功后的真实结算。设置年龄或寿命不立即移除实体，原生下一 tick 继续检查到期。 */
  export interface EntityItemLifetimeMutationResult extends EntityItemLifetimeBeforePayload {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityItemState;
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  /** 设置 ItemEntity 服务端拾取延迟后的结果。该状态不写入实体存档或单独发包同步。 */
  export interface EntityPickupDelayMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
    readonly pickupDelayTicks: number;
    readonly current: EntityPickupDelayState;
  }

  /** 修改实体名称标签、可见性或点燃状态后的游戏线程结果。 */
  export interface EntityWriteResult {
    /** 写入是否成功。成功 Promise 的该字段为 true，失败通过 Promise 拒绝。 */
    readonly accepted: true;
    /** 实体标识。 */
    readonly entityId: EntityId;
    /** 所属世界。 */
    readonly worldId: WorldId;
    /** 实体当前所在维度。 */
    readonly dimensionId: DimensionId;
    /** 实际执行的游戏 tick。 */
    readonly tick: number;
    /** 宿主请求序列号，不是远程服务端确认版本。 */
    readonly revision: number;
    /** 当前本地 Level 的执行端。 */
    readonly executedOn: "server" | "client";
    /** 是否在权威服务端 Level 执行。客户端本地写入为 false。 */
    readonly authoritative: boolean;
    /** 写入后实体字段值副本。 */
    readonly current: EntityFieldWriteCurrentState;
  }

  /** 设置 Mob 潜行状态后的结果快照。 */
  export interface EntitySneakingMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly sneaking: boolean };
  }

  /** 设置 Mob 疾跑状态后的结果快照。 */
  export interface EntitySprintingMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly sprinting: boolean };
  }

  /** 设置 Mob 瞬时跳跃意图后的结果，不代表物理跳跃已发生。 */
  export interface EntityJumpingMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly jumping: boolean };
  }

  /** 设置 Mob 隐身标志后的结果快照；同步名称标签可见状态也会返回。 */
  export interface EntityInvisibleMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly isInvisible: boolean; readonly nameTagVisible: boolean };
  }

  /** 设置 Mob 拾取战利品开关后的结果。 */
  export interface EntityCanPickUpLootMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly canPickUpLoot: boolean };
  }

  /** 将 Mob 标记为需要持久化的结果。 */
  export interface PersistentEntityMutationResult {
    readonly accepted: true;
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly current: { readonly persistent: true };
  }

  /** 可写入 Mob persistenceRequired 标志的服务端结果。 */
  export interface EntityPersistenceRequiredMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly persistent: boolean;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly current: { readonly persistent: boolean };
  }

  /** 修改 Mob 拴绳 holder 后的服务端结果。 */
  export interface EntityLeashHolderMutationResult extends Omit<EntityWriteResult, "current"> {
    readonly current: EntityFieldWriteCurrentState & {
      readonly isInvisible: boolean;
      readonly isLeashed: boolean;
      readonly leashHolderEntityId: EntityId | null;
      readonly sneaking: boolean;
      readonly sprinting: boolean;
      readonly canPickUpLoot: boolean;
      readonly persistent: boolean;
      readonly jumping: boolean;
    };
  }

  /** 修改 TamableAnimal 主人后的服务端结果。 */
  export interface EntityOwnerMutationResult extends EntityLeashHolderMutationResult {
    readonly current: EntityLeashHolderMutationResult["current"] & {
      readonly isTame: boolean;
      readonly ownerEntityId: EntityId | null;
    };
  }

  /** 单个实体属性的游戏线程快照。 */
  export interface EntityAttributeSnapshot {
    readonly name: string;
    readonly default: number;
    readonly min: number;
    readonly max: number;
    readonly current: number;
    readonly clientSyncable: boolean;
    /** 是否为 registerCustom("attribute", ...) 物化的属性。 */
    readonly custom: boolean;
    /** 自定义属性是否保存到实体 NBT。内建属性沿用原生保存路径。 */
    readonly persistent: boolean;
    readonly modifiers: readonly EntityAttributeModifierSnapshot[];
  }

  /** 属性原生默认基值范围。数值转为 float 后须有限，min <= default <= max。 */
  export interface EntityAttributeRange {
    readonly min: number;
    readonly default: number;
    readonly max: number;
  }

  export interface EntityAttributeLifecycleBeforePayload extends EntityFieldWriteBeforePayload {
    readonly operation: "attribute.attach" | "attribute.remove" | "attribute.range.set";
    readonly attribute: string;
    readonly previous: EntityAttributeSnapshot | null;
    readonly defaultValues: readonly number[];
    readonly range?: EntityAttributeRange;
    readonly attached: false;
    readonly removed: false;
    readonly current: { readonly attribute: EntityAttributeSnapshot | null };
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityAttributeLifecycleAfterPayload extends EntityFieldWriteBeforePayload {
    readonly attribute?: string;
    readonly previous?: EntityAttributeSnapshot | null;
    readonly range?: EntityAttributeRange;
    readonly attached?: boolean;
    readonly removed?: boolean;
    readonly current?: { readonly attribute: EntityAttributeSnapshot | null };
    readonly accepted: boolean;
    readonly reason?: string;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick?: number;
    readonly revision?: number;
  }

  /** 附加、移除或修改范围后的服务端回执。重复附加和移除缺失项均可成功且对应标志为 false。 */
  export interface EntityAttributeLifecycleResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly attribute: string;
    readonly attached: boolean;
    readonly removed: boolean;
    readonly previous: EntityAttributeSnapshot | null;
    readonly current: { readonly attribute: EntityAttributeSnapshot | null };
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityAttributeModifierSnapshot {
    /** 标准 8-4-4-4-12 UUID 字符串。快照使用小写，添加时在同一属性内必须唯一。 */
    readonly id: string;
    /** 原生修饰器名称，UTF-8 编码后最多 65535 字节。 */
    readonly name: string;
    /** 原生 float 金额，须为有限数。 */
    readonly amount: number;
    /** 0 为加值，1 为按加值后的基值累加比例，2 为连续乘以 1+amount。 */
    readonly operation: number;
    /** 0 作用于最小值，1 作用于最大值，2 作用于当前值的默认基值。 */
    readonly operand: number;
    /** 是否随原生属性 NBT 保存。 */
    readonly serializable: boolean;
  }

  /** 原生属性修饰器写入定义，复用快照字段并限定原生操作与目标下标。 */
  export type EntityAttributeModifierDefinition = Omit<EntityAttributeModifierSnapshot, "operation" | "operand"> & {
    readonly operation: 0 | 1 | 2;
    readonly operand: 0 | 1 | 2;
  };

  export interface EntityAttributeModifierBeforePayload extends EntityFieldWriteBeforePayload {
    readonly attribute: string;
    readonly modifierId: string;
    /** 添加时为待添加值，删除时为该 UUID 的旧值，找不到时为 null。 */
    readonly modifier: EntityAttributeModifierSnapshot | null;
    readonly entityInstanceId: string;
    readonly previous: EntityAttributeSnapshot;
    /** 原生 defaultValues[0..2]，分别为未加修饰器的 min/max/current 基值。 */
    readonly defaultValues: readonly number[];
    readonly removed: false;
    readonly current: { readonly attribute: EntityAttributeSnapshot };
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityAttributeModifierAfterPayload extends Omit<EntityFieldWriteAfterPayload, "current"> {
    readonly attribute: string;
    readonly modifierId: string;
    readonly modifier: EntityAttributeModifierSnapshot | null;
    readonly previous?: EntityAttributeSnapshot;
    readonly removed: boolean;
    readonly current?: { readonly attribute: EntityAttributeSnapshot };
  }

  /** 服务端原生属性修饰器变更结果。 */
  export interface EntityAttributeModifierMutationResult {
    readonly accepted: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly attribute: string;
    readonly modifierId: string;
    readonly modifier: EntityAttributeModifierSnapshot | null;
    /** 只有删除实际存在的 UUID 时为 true，添加和删除不存在的 UUID 时为 false。 */
    readonly removed: boolean;
    readonly previous: EntityAttributeSnapshot;
    readonly current: { readonly attribute: EntityAttributeSnapshot };
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 实体全部属性的游戏线程快照。 */
  export interface EntityAttributesSnapshot {
    readonly entityId: EntityId;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly attributes: readonly EntityAttributeSnapshot[];
    readonly observedOn: RuntimeSide;
    readonly authoritative: boolean;
  }

  /** 实体读取与写入 API。客户端读写仅作用于当前连接世界的本地副本，游戏命令队列不设容量上限，普通请求的 signal/timeoutMs 当前不取消已入队操作。 */
  /** 非玩家 Mob 原生控制器的游戏线程值副本。请求由后续原生控制器 tick 消费。 */
  /** 原生骑乘图中的实例身份。维度使用原生整数，与顶层 dimensionId 资源标识对应。 */
  export interface EntityRideIdentity {
    readonly entityId: EntityId;
    readonly instanceId: string;
    readonly dimensionId: number;
  }

  /** 同一实体的完整双向骑乘资料，passengers 与 passengerIds 保留原生顺序。 */
  export interface EntityRideRelationSnapshot {
    readonly entity: EntityRideIdentity;
    readonly mount: EntityRideIdentity | null;
    readonly passengers: readonly EntityRideIdentity[];
    readonly passengerIds: readonly EntityId[];
    /** 骑乘 API 门禁在相关实体当前区块上保存的实例标识。 */
    readonly chunkInstanceId?: string;
  }

  /** 非玩家实体跨维度搬移选项。普通 signal/timeoutMs 不取消已入队的宿主操作。 */
  export interface EntityDimensionTransferOptions extends RequestOptions {
    /** 存在骑乘、乘客或拴绳关系时必须明确指定。preserve 搬移双向关系连通图，detach 解除主体关联并只搬主体。 */
    readonly relations?: "preserve" | "detach";
  }

  /** 进入跨维度 before 时确定的单个搬移成员。 */
  export interface EntityDimensionTransferMember {
    readonly entityId: EntityId;
    readonly instanceId: string;
    readonly type: string;
    readonly previousPosition: Vec3;
    /** 以主体请求位置为基准，保留各成员原有相对位置。 */
    readonly position: Vec3;
  }

  export interface EntityDimensionTransferBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly fromDimensionId: DimensionId;
    readonly toDimensionId: DimensionId;
    readonly position: Vec3;
    /** 无关系且省略选项时为 none。 */
    readonly relations: "none" | "preserve" | "detach";
    readonly members: readonly EntityDimensionTransferMember[];
    /** 包含 detach 时留在来源维度的关联实体，保留完整双向骑乘顺序。 */
    readonly riding: readonly EntityRideRelationSnapshot[];
    readonly leashes: readonly { readonly entityId: EntityId; readonly holderEntityId: EntityId }[];
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 整组已完成搬移的服务端结果。ID、实例、装备和效果随原实体保留，存档沿目标区块正常保存。 */
  export interface EntityDimensionTransferResult {
    readonly accepted: true;
    readonly gated: true;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly fromDimensionId: DimensionId;
    readonly toDimensionId: DimensionId;
    readonly position: Vec3;
    readonly relations: "none" | "preserve" | "detach";
    readonly members: readonly EntitySnapshot[];
    /** 搬移的 Mob 清除来源区域中的寻路、AI 目标和待消费的移动、朝向、跳跃请求，后续原生 AI 可重新设置。 */
    readonly navigationReset: true;
    readonly tick: number;
    readonly revision: number;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityDimensionTransferAfterPayload extends EntityDimensionTransferBeforePayload {
    readonly accepted: boolean;
    readonly result?: EntityDimensionTransferResult;
    readonly reason?: string;
  }

  /** 游戏线程取得的原生燃烧状态。 */
  export interface EntityFireState {
    /** Entity::onFire 的原始有符号 tick 值。 */
    readonly remainingFireTicks: number;
    /** 原生计时或同步状态标志是否表示着火。 */
    readonly onFire: boolean;
    /** 原生 fireImmune 标志，决定自然倒计时每次减少 4 或 1 tick。 */
    readonly fireImmune: boolean;
  }

  /** 三类原生爆炸实体的值快照，点燃操作保留物种自身引信与声音/广播行为。 */
  export interface EntityExplosionState {
    readonly kind: "tnt" | "tntMinecart" | "creeper";
    /** TNT/矿车表示原生组件 isPrimed，Creeper 表示 _isIgnited 强制点燃标志。AI 正在膨胀也可能为 false。 */
    readonly primed: boolean;
    /** TNT/矿车未点燃时为 null。Creeper 为 30-swellTicks，表示距原生膨胀门槛的剩余进度，AI 未强制点燃时可回退。 */
    readonly remainingFuseTicks: number | null;
    /** TNT/矿车当前组件初始时长，原版默认80。Creeper膨胀门槛为30。 */
    readonly fuseLengthTicks: number;
    /** 原生爆炸强度，已计入充能 Creeper 的2倍系数。 */
    readonly power: number;
    readonly causesFire: boolean;
    /** 当前原生免火标志，TNT矿车点燃时暂设true，API解除时恢复点燃前状态。 */
    readonly fireImmune: boolean;
    /** 仅 Creeper 提供的当前原生膨胀进度。 */
    readonly swellTicks?: number;
    /** 仅 Creeper 提供的原生方向，-1/0/1。 */
    readonly swellDirection?: number;
    /** 仅 Creeper 提供的充能状态。 */
    readonly powered?: boolean;
  }

  export interface EntityExplosionPrimeBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly operation: "primeExplosion";
    readonly previous: EntityExplosionState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 早期拒绝时可能没有 previous，只有成功提交时提供 current。 */
  export interface EntityExplosionPrimeAfterPayload extends Omit<EntityExplosionPrimeBeforePayload, "previous"> {
    readonly previous?: EntityExplosionState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly current?: EntityExplosionState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityExplosionPrimeMutationResult extends Omit<EntityExplosionPrimeBeforePayload, "sourceModId"> {
    readonly accepted: true;
    /** 实际新点燃时为 true，原本已点燃时为 false，不重设剩余引信。 */
    readonly changed: boolean;
    readonly current: EntityExplosionState;
    readonly gated: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 可调整剩余引信的原生实体状态。 */
  export type EntityExplosionFuseState = EntityExplosionState & { readonly kind: "tnt" | "tntMinecart" };

  export interface EntityExplosionFuseSetBeforePayload extends Omit<EntityExplosionPrimeBeforePayload, "operation" | "previous"> {
    readonly operation: "setExplosionFuseTicks";
    /** 0..2147483647 的整数，或null解除点燃。 */
    readonly fuseTicks: number | null;
    readonly previous: EntityExplosionFuseState;
  }

  export interface EntityExplosionFuseSetAfterPayload extends Omit<EntityExplosionFuseSetBeforePayload, "previous"> {
    readonly previous?: EntityExplosionFuseState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly current?: EntityExplosionFuseState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityExplosionFuseMutationResult extends Omit<EntityExplosionFuseSetBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityExplosionFuseState;
    readonly gated: true;
    readonly tick: number;
    readonly revision: number;
  }

  export type EntityCreeperExplosionState = EntityExplosionState & {
    readonly kind: "creeper";
    readonly swellTicks: number;
    readonly swellDirection: number;
    readonly powered: boolean;
  };

  export interface EntityCreeperPoweredSetBeforePayload extends Omit<EntityExplosionPrimeBeforePayload, "operation" | "previous"> {
    readonly operation: "setCreeperPowered";
    readonly powered: boolean;
    readonly previous: EntityCreeperExplosionState;
  }

  export interface EntityCreeperPoweredSetAfterPayload extends Omit<EntityCreeperPoweredSetBeforePayload, "previous"> {
    readonly previous?: EntityCreeperExplosionState;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly current?: EntityCreeperExplosionState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityCreeperPoweredMutationResult extends Omit<EntityCreeperPoweredSetBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityCreeperExplosionState;
    readonly gated: true;
    readonly tick: number;
    readonly revision: number;
  }

  /** 模组 API 熄灭前的状态，支持活动 Entity 及 Player。 */
  export interface EntityExtinguishBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly operation: "extinguish";
    readonly previous: EntityFireState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 只有成功提交时提供 current，早期校验拒绝时可能没有 previous。 */
  export interface EntityExtinguishAfterPayload extends Omit<EntityExtinguishBeforePayload, "previous"> {
    readonly previous?: EntityFireState;
    readonly accepted: boolean;
    /** 实际原始计时值或燃烧同步标志是否发生变化。 */
    readonly changed: boolean;
    readonly current?: EntityFireState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityExtinguishMutationResult extends Omit<EntityExtinguishBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityFireState;
    readonly gated: true;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityLeashRelationSnapshot {
    readonly entity: EntityRideIdentity;
    readonly nativeType: number;
    readonly type: string;
    readonly leashHolderEntityId: EntityId | null;
  }

  export interface EntityLeashRelationGraph {
    /** 按数值EntityUniqueID排序的完整双向拴绳连通组，包含关联骑乘成员。 */
    readonly entities: readonly EntityLeashRelationSnapshot[];
    readonly riding: readonly EntityRideRelationSnapshot[];
  }

  export interface EntityLeashFenceState {
    readonly isLeashed: boolean;
    readonly leashHolderEntityId: EntityId | null;
  }

  export interface EntityLeashFenceBindBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId?: ModId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly operation: "bindLeashToFence";
    readonly position: Vec3i;
    /** 目标围栏原本已有的knot，无则为null。 */
    readonly knotEntityId: EntityId | null;
    readonly previous: EntityLeashFenceState;
    readonly relations: EntityLeashRelationGraph;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  /** 早期校验拒绝时previous/relations可能缺失，只有成功时提供current。 */
  export interface EntityLeashFenceBindAfterPayload extends Omit<EntityLeashFenceBindBeforePayload, "previous" | "relations"> {
    readonly previous?: EntityLeashFenceState;
    readonly relations?: EntityLeashRelationGraph;
    readonly accepted: boolean;
    readonly changed: boolean;
    /** 本次是否已真实创建knot。创建后再复核失败时仍为true，knotEntityId报告已创建实体。 */
    readonly createdKnot: boolean;
    readonly current?: EntityLeashFenceState;
    readonly reason?: string;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityLeashFenceMutationResult extends Omit<EntityLeashFenceBindBeforePayload, "sourceModId" | "knotEntityId"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly createdKnot: boolean;
    readonly knotEntityId: EntityId;
    /** 提交后的实际主体holder，relations与previous仍保留before快照。 */
    readonly current: EntityLeashFenceState;
    readonly gated: true;
    readonly tick: number;
    readonly revision: number;
  }

  export interface EntityRidingCurrentState {
    readonly rideEntityId: EntityId | null;
    readonly riderEntityIds: readonly EntityId[];
    readonly position: Vec3;
    /** 包含主体、目标坐骑和离开的旧坐骑，按实体 ID 数值排序。 */
    readonly relations?: readonly EntityRideRelationSnapshot[];
    readonly relationsError?: string;
  }

  export interface EntityRidingBeforePayload {
    readonly worldId: WorldId;
    readonly sourceModId: ModId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly operation: "startRiding" | "stopRiding";
    /** 请求挂载的目标。解除骑乘请求为 null，实际当前坐骑见 previous 或 current。 */
    readonly mountEntityId: EntityId | null;
    /** 主体与目标坐骑的完整连通骑乘图，包含旧坐骑和全部关联乘员。 */
    readonly previous: readonly EntityRideRelationSnapshot[];
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityRidingAfterPayload extends Omit<EntityRidingBeforePayload, "previous"> {
    /** 前置校验失败时可能为 null。 */
    readonly previous: readonly EntityRideRelationSnapshot[] | null;
    readonly accepted: boolean;
    readonly changed: boolean;
    readonly current?: EntityRidingCurrentState;
    readonly tick: number;
    readonly revision: number;
    readonly reason?: string;
  }

  export interface EntityRidingMutationResult extends Omit<EntityRidingBeforePayload, "sourceModId"> {
    readonly accepted: true;
    readonly changed: boolean;
    readonly current: EntityRidingCurrentState;
    readonly tick: number;
    readonly revision: number;
    readonly gated: true;
  }

  export interface EntityControlState {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly look: {
      /** 是否存在尚未消费的朝向请求。 */
      readonly pending: boolean;
      /** 控制器最后保存的世界坐标，即使 pending=false 也保留该值。 */
      readonly target: Vec3;
      /** 一次原生 tick 允许转动的最大水平角度。 */
      readonly yawLimit: number;
      /** 一次原生 tick 允许转动的最大俯仰角度。 */
      readonly pitchLimit: number;
    };
    readonly move: {
      /** 是否存在尚未消费的直接移动请求。 */
      readonly pending: boolean;
      /** 控制器最后保存的世界坐标。 */
      readonly target: Vec3;
      /** 相对于 MOVEMENT_SPEED 属性的速度倍率。 */
      readonly speedModifier: number;
    };
    /** 是否存在尚未消费的 JumpControl 请求。 */
    readonly jumpPending: boolean;
  }

  /** 只确认原生控制器收到请求。实际动作继续受原生 AI、地形和物理条件控制。 */
  export interface EntityControlMutationResult extends EntityControlState {
    readonly accepted: true;
    readonly queued: true;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityControlBeforePayload {
    readonly sourceModId: string;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly previous: EntityControlState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityLookControlBeforePayload extends EntityControlBeforePayload {
    readonly target: Vec3;
    readonly yawLimit: number;
    readonly pitchLimit: number;
  }

  export interface EntityMoveControlBeforePayload extends EntityControlBeforePayload {
    readonly target: Vec3;
    readonly speedModifier: number;
  }

  export type EntityControlAfterPayload<T extends EntityControlBeforePayload> = T & {
    readonly accepted: boolean;
    readonly result?: EntityControlMutationResult;
    readonly reason?: string;
  };

  /** 原生 Mob 寻路配置。每次至少提供一个字段，省略项保留当前值。 */
  export interface EntityNavigationConfiguration {
    /** 寻路是否避开水。 */
    readonly avoidWater?: boolean;
    /** 是否裁剪暴露在天空下的路线，沿用原生避阳规则。 */
    readonly avoidSun?: boolean;
    /** 是否允许路线经过门，仍受具体门与生物行为约束。 */
    readonly canPassDoors?: boolean;
    /** 寻路是否允许把可打开的门作为可通行位置。 */
    readonly canOpenDoors?: boolean;
    /** 是否允许在液体中更新路径和上浮。 */
    readonly canFloat?: boolean;
    /** 正的有限 float 速度倍率，相对于生物 MOVEMENT_SPEED 属性。 */
    readonly speedModifier?: number;
  }

  /** 游戏线程复制的寻路状态。原生 AI 可以在后续 tick 更新或替换路线。 */
  export interface EntityNavigationState {
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    /** 路径已经完成且没有攀爬备用目标时为 true。 */
    readonly done: boolean;
    /** 当前原生速度倍率，尚未启动过寻路时可能为 0。 */
    readonly speedModifier: number;
    readonly avoidWater: boolean;
    readonly avoidSun: boolean;
    readonly canPassDoors: boolean;
    readonly canOpenDoors: boolean;
    readonly canFloat: boolean;
    /** 路线节点的值副本，index 表示原生下一节点索引。没有路线时为 null。 */
    readonly path: { readonly index: number; readonly nodes: readonly Vec3i[] } | null;
    /** 蜘蛛类寻路器使用的攀爬备用目标，普通寻路器为 null。 */
    readonly climbingTarget: Vec3i | null;
  }

  export interface EntityNavigationMutationResult extends EntityNavigationState {
    readonly accepted: true;
    /** 寻路路线、配置或攀爬目标是否发生变化。自然节点推进不计入此字段。 */
    readonly changed: boolean;
    /** 仅 navigateTo 返回，表示原生寻路器接受了路线或攀爬目标，不保证最终抵达。 */
    readonly started?: boolean;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityNavigationBeforePayload {
    readonly sourceModId: string;
    readonly worldId: WorldId;
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    /** 进入 before 前采样的完整状态副本。 */
    readonly previous: EntityNavigationState;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface EntityNavigateBeforePayload extends EntityNavigationBeforePayload {
    /** 此次请求的目标世界坐标。 */
    readonly target: Vec3;
    /** 此次请求的正数速度倍率。 */
    readonly speedModifier: number;
  }

  export interface EntityNavigationConfigureBeforePayload extends EntityNavigationBeforePayload {
    readonly configuration: EntityNavigationConfiguration;
  }

  export type EntityNavigationAfterPayload<T extends EntityNavigationBeforePayload> = T & {
    /** before 获准且实体、维度、寻路器和旧路线复核通过时为 true。 */
    readonly accepted: boolean;
    readonly result?: EntityNavigationMutationResult;
    readonly reason?: string;
  };

  export interface GameEntityApi {
    /** 读取下落方块的原生资料。@side server。需要 world.read，未知原值返回 fallingBlockAvailable=false/block=null。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId FallingBlock 的十进制实体唯一 ID。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param options 请求选项，signal/timeoutMs 不取消已入队读取。 */
    /** @throws ENTITY_NOT_FALLING_BLOCK，以及标准世界、维度、实体、权限与 side 错误。 */
    getFallingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityFallingBlockSnapshot>;
    /** 替换尚在下落的 FallingBlock 原生方块资料。@side server。需要 world.write，使用 entity.fallingBlock.set.before/after。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId FallingBlock 的十进制实体唯一 ID。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param block 非 AIR 命名空间方块 ID 和 0..255 aux，省略 aux 为 0。null、额外字段及命名 states 均拒绝，原生资料不保存方块实体内容。 */
    /** @param options 请求选项，before 最多等待 20 游戏 tick。恢复时复核原实例、原可写区块、资料变更代次、原方块及定义、移除与冲击状态。自然同区块下落和时间推进可以继续，写入保留位置、运动及当前 fallTimeTicks，按新原生 HeavyBlock 更新冲击派生值。 */
    /** @throws FALLING_BLOCK_DATA_UNRESOLVED 保留未知原值并拒覆盖，FALLING_BLOCK_REMOVAL_PENDING 拒绝已落地清理中的实体。另有 ENTITY_NOT_FALLING_BLOCK、INVALID_FALLING_BLOCK、FALLING_BLOCK_AIR_UNSUPPORTED、BLOCK_DATA_OUT_OF_RANGE、BLOCK_*、ENTITY_FALLING_BLOCK_STATE_CHANGED、EVENT_GATE_*、ENTITY_FALLING_BLOCK_NATIVE_EXCEPTION。 */
    setFallingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, block: EntityFallingBlockDescriptor, options?: RequestOptions): Promise<EntityFallingBlockMutationResult>;
    /** 读取 EnderMan 携带方块值副本。@side server。需要 world.read，未知原资料返回 carryingBlockAvailable=false/block=null。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId EnderMan 的十进制 EntityUniqueID，支持以 EnderMan 为基础的自定义实体。 */
    /** @param dimensionId 目标所在的已创建内建或自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队读取。 */
    /** @throws ENTITY_NOT_ENDERMAN，以及标准世界、维度、实例、权限和 side 错误。 */
    getCarryingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityCarryingBlockSnapshot>;
    /** 设置或清空 EnderMan 携带槽。@side server。需要 world.write，使用 entity.carryingBlock.set.before/after。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId EnderMan 的十进制 EntityUniqueID。 */
    /** @param dimensionId 目标所在的已创建内建或自定义维度。 */
    /** @param block 命名空间方块资源名和 0..255 aux，null 清空。air 仅允许 aux=0 并按清空处理。携带槽只保存原生 id/aux，额外字段直接拒绝。调用只修改携带槽，保留原生取放方块与死亡掉落行为。 */
    /** @param options 调用选项，before 最多等待 20 游戏 tick，signal/timeoutMs 不取消已入队写入。恢复时重验原实例、原可写区块、携带变更代次、相关定义、权限和世界世代。 */
    /** @throws CARRYING_BLOCK_DATA_UNRESOLVED 表示保留未知原资料并拒绝覆盖。另有 ENTITY_NOT_ENDERMAN、INVALID_CARRYING_BLOCK、BLOCK_DATA_OUT_OF_RANGE、BLOCK_NOT_FOUND、BLOCK_DEFINITION_UNAVAILABLE、ENTITY_CARRYING_BLOCK_STATE_CHANGED、EVENT_GATE_*、ENTITY_CARRYING_BLOCK_NATIVE_EXCEPTION。 */
    setCarryingBlock(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, block: EntityCarryingBlockDescriptor | null, options?: RequestOptions): Promise<EntityCarryingBlockMutationResult>;
    /** 读取 Villager 的交易资料值副本。@side server。需要 world.read，含原生 Villager 与以其为基础的自定义实体。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId Villager 的十进制 EntityUniqueID。 */
    /** @param dimensionId Villager 当前所在的已创建内建或自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队读取。 */
    /** @throws ENTITY_NOT_VILLAGER、MERCHANT_OFFERS_UNRESOLVED、ITEM_SNAPSHOT_UNAVAILABLE，以及标准世界/维度/实体/权限错误。 */
    getOffers(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityOffersSnapshot>;
    /** 完整替换 Villager 交易资料。@side server。需要 world.write，使用 entity.offers.set.before/after。 */
    /** @param worldId 权威世界的稳定标识。 */
    /** @param entityId Villager 的十进制 EntityUniqueID。 */
    /** @param dimensionId Villager 当前所在的已创建内建或自定义维度。 */
    /** @param offers 完整新列表，空数组清空。buyA/sell 必填、buyB 可省略或 null，物品支持命名空间 ID 和既有 typed userData。uses/maxUses 省略为 0/7，rewardExp 省略 true。无额外配方数量上限。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队写入。before 最多 20 个游戏 tick，恢复时重验世界世代、权限、原实体/区块/交易代次及原始资料和相关物品定义。 */
    /** @throws MERCHANT_OFFERS_UNRESOLVED 表示未知原 Tag 保留且拒绝覆盖。另有 ENTITY_NOT_VILLAGER、ENTITY_OFFERS_STATE_CHANGED、INVALID_TRADE_OFFERS、INVALID_TRADE_OFFER、TRADE_USAGE_OUT_OF_RANGE、ITEM_*、NBT_*、EVENT_GATE_*、ENTITY_OFFERS_NATIVE_EXCEPTION。 */
    setOffers(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, offers: readonly EntityTradeOfferDescriptor[], options?: RequestOptions): Promise<EntityOffersMutationResult>;
    /** 设置 Entity 存储朝向，并将 Mob/Player 头部偏航角对齐请求值。@side server。需要 world.write，使用 entity.rotation.set.before/after。 */
    /** @param worldId 当前权威世界的稳定标识。 */
    /** @param entityId 实体或玩家的十进制唯一 ID。 */
    /** @param dimensionId 实体当前所在的已创建维度资源 ID。 */
    /** @param rotation 角度向量，x 为 -90..90 俯仰角，y 为有限偏航角并规范到 [-180,180)，z 必须为 0。设置的是存储朝向，坐骑可能影响有效朝向。 */
    /** @param options 调用选项，signal/timeoutMs 不会取消已入队操作。before 最多等待 20 游戏 tick，重验实例、区块及原朝向与头部角度。 */
    setRotation(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, rotation: Vec3, options?: RequestOptions): Promise<EntityRotationMutationResult>;
    /** 读取实体完整标签集合。@side both。需要 world.read，Player 也支持。 */
    /** @param worldId 当前连接世界的标识。 */
    /** @param entityId 实体十进制唯一 ID。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    /** @throws ENTITY_TAGS_PROTOCOL_UNSUPPORTED 表示客户端缺 bit17，ENTITY_TAGS_NOT_AVAILABLE 表示副本尚未同步或存档标签形式不可解释。 */
    getTags(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<readonly string[]>;
    /** 判断实体是否包含完整、区分大小写的标签。@side both。需要 world.read。 */
    /** @param worldId 当前连接世界的标识。 */
    /** @param entityId 实体十进制唯一 ID。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param tag 非空有效 UTF-8 文本，最多 32766 字节，保留空格、大小写与 Unicode 文本。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    hasTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<boolean>;
    /** 向实体添加持久标签。@side server。需要 world.write，entity.tag.add.before 可取消，20 游戏 tick 超时拒绝。 */
    /** @param worldId 当前连接世界的标识。 */
    /** @param entityId 实体或玩家十进制唯一 ID。 */
    /** @param dimensionId 主体当前所在的已创建内建或自定义维度。 */
    /** @param tag 非空有效 UTF-8 文本，最多 32766 字节。重复添加返回 changed=false。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    /** @throws ENTITY_TAG_STATE_CHANGED 表示门禁等待期间标签代次、实体实例、维度或所在区块变化。 */
    addTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>;
    /** 移除实体的持久标签。@side server。需要 world.write，entity.tag.remove.before 可取消。 */
    /** @param worldId 当前连接世界的标识。 */
    /** @param entityId 实体或玩家十进制唯一 ID。 */
    /** @param dimensionId 主体当前所在的已创建内建或自定义维度。 */
    /** @param tag 要移除的完整标签文本。不存在时返回 changed=false。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    removeTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>;
    /** 将区块持有的非玩家实体搬到已创建的另一维度，保留实体 ID 与实例。@side server。需要 world.write。 */
    /** preserve 原子预检并搬移骑乘、乘客、双向拴绳连通图，保留相对位置。detach 原生下车并解除主体的传入/传出拴绳，掉落对应 lead，旧空拴绳结保留。 */
    /** 来源、目标和附着支持区块均须已加载且可写。绘画与拴绳结要求整数格平移，并通过目标位置的原生 survives 校验。ItemFrame 在此版本属于方块实体。 */
    /** Player 主体须使用 World.changeDimension，preserve 图含 Player 时拒绝。全局实体返回 ENTITY_TRANSFER_GLOBAL_UNSUPPORTED。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 非玩家实体的十进制 EntityUniqueID。 */
    /** @param fromDimensionId 实体当前来源维度，支持已创建的自定义资源标识。 */
    /** @param toDimensionId 已创建且有匹配注册定义的目标维度。 */
    /** @param position 主体的精确目标世界坐标，x/z ±30000000，y 为 0 到小于目标高度。 */
    /** @param options 存在关系时必须选择 preserve 或 detach，独立实体可省略。 */
    /** @throws ENTITY_TRANSFER_STATE_CHANGED 表示等待 before 时位置、关系、区块实例或注册资料发生变化，移动中的组也可能被拒绝。gate 取消/超时分别返回 EVENT_GATE_CANCELED/EVENT_GATE_TIMEOUT。 */
    changeDimension(worldId: WorldId, entityId: EntityId, fromDimensionId: DimensionId, toDimensionId: DimensionId, position: Vec3, options?: EntityDimensionTransferOptions): Promise<EntityDimensionTransferResult>;
    /** 让非玩家 Mob 使用原生 startRiding 挂载同维度实体，可替换旧坐骑。容量与种类按目标 canAddRider 判断，目标可为原生允许的玩家。 */
    /** @side server。需要 world.write。所有关联实体与区块必须有效，双向骑乘关系必须一致且无循环。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 主体与坐骑所在的内建或自定义维度。 */
    /** @param mountEntityId 目标坐骑的十进制 EntityUniqueID。自身或后代坐骑会被拒绝。 */
    /** @param options 兼容调用选项。entity.riding.start.before 可取消，20 游戏 tick 超时拒绝。 */
    startRiding(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, mountEntityId: EntityId, options?: RequestOptions): Promise<EntityRidingMutationResult>;
    /** 让非玩家 Mob 使用原生安全下车流程解除当前骑乘，主体已有乘员继续保留。未骑乘时返回 changed=false。 */
    /** @side server。需要 world.write。恢复时复核主体实例、完整关系图、区块和世界代数。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 主体当前维度。 */
    /** @param options 兼容调用选项。entity.riding.stop.before 可取消，20 游戏 tick 超时拒绝。 */
    stopRiding(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRidingMutationResult>;
    /** 读取非玩家 Mob 的朝向、移动和跳跃请求。@side server。需要 world.read。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项，普通 signal/timeoutMs 不取消入队请求。 */
    getControls(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityControlState>;
    /** 向原生 LookControl 提交一次朝向请求。@side server。需要 world.write，经 entity.control.look.before/after。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param target 目标世界坐标，x/z ±30000000，y 为 0 到小于 128。 */
    /** @param yawLimit 非负有限 float，下一次原生控制 tick 允许转动的最大水平角度，单位度。 */
    /** @param pitchLimit 非负有限 float，下一次原生控制 tick 允许转动的最大俯仰角度，单位度。 */
    /** @param options 调用选项，before 可取消且最多等待 20 个游戏 tick。普通 signal/timeoutMs 不取消入队请求。 */
    /** @throws ENTITY_CONTROL_CHANGED 表示等待期间该控制器目标/配置已被替换，另有通用实体与 gate 错误。 */
    setLookTarget(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, target: Vec3, yawLimit: number, pitchLimit: number, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 向原生 MoveControl 提交一次直接移动请求，后续原生寻路器或 AI 可以覆盖该请求。@side server。需要 world.write。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param target 目标世界坐标，x/z ±30000000，y 为 0 到小于 128，目标区块须已加载。 */
    /** @param speedModifier 正的有限 float，相对于 MOVEMENT_SPEED，乘积溢出以 NAVIGATION_SPEED_OVERFLOW 拒绝。 */
    /** @param options 调用选项，entity.control.move.before 可取消，普通 signal/timeoutMs 不取消入队请求。 */
    setMoveTarget(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, target: Vec3, speedModifier: number, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 向原生 JumpControl 提交一次跳跃请求。@side server。需要 world.write，entity.control.jump.before 可取消。queued=true确认请求进入控制器，实际跳跃取决于原生条件。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项，普通 signal/timeoutMs 不取消入队请求。 */
    requestJump(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 读取非玩家 Mob 的完整原生寻路状态。@side server。需要 world.read。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的内建或自定义维度。 */
    /** @param options 调用选项，普通 signal/timeoutMs 不取消已入队操作。 */
    getNavigation(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityNavigationState>;
    /** 让原生寻路器计算并开始路线。@side server。需要 world.write。 */
    /** 路线计算在 before 获准后的游戏线程执行。started=false 表示原生未能开始路线，旧路线仍由原生处理。原生 AI 可在后续 tick 覆盖目标。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param target 有限世界坐标，x/z 为 ±30000000，y 为 0 到小于 128，目标区块须已加载。 */
    /** @param speedModifier 正的有限 float 速度倍率，相对于 MOVEMENT_SPEED 属性。乘积超出 float 范围时返回 NAVIGATION_SPEED_OVERFLOW。 */
    /** @param options 调用选项，before 可取消，20 个游戏 tick 超时拒绝。普通 signal/timeoutMs 不取消入队请求。 */
    /** @throws ENTITY_NOT_AVAILABLE、PLAYER_ENTITY_NOT_SUPPORTED、ENTITY_DIMENSION_MISMATCH、ENTITY_NAVIGATION_UNAVAILABLE、ENTITY_NAVIGATION_CHANGED、CHUNK_NOT_LOADED 及通用 gate 错误。 */
    navigateTo(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, target: Vec3, speedModifier: number, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 停止当前路线、攀爬备用目标和未消费的移动请求。@side server。需要 world.write。后续 AI 可以重新启动寻路。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项，before 可取消，普通 signal/timeoutMs 不取消入队请求。 */
    stopNavigation(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 修改原生寻路配置。@side server。需要 world.write。等待期间路线或配置变化时以 ENTITY_NAVIGATION_CHANGED 拒绝。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param configuration 至少一个已知配置字段，省略字段保留当前值，不立即重算已有路线。 */
    /** @param options 调用选项，before 可取消，普通 signal/timeoutMs 不取消入队请求。 */
    configureNavigation(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, configuration: EntityNavigationConfiguration, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 读取指定 Mob 的原生装备槽值副本，不返回原生装备容器或物品指针。 */
    /** @side server。需要 world.read；拒绝 Player 与非 Mob。普通 signal/timeoutMs 不取消已入队读取。 */
    /** @param worldId 目标世界标识。 */
    /** @param entityId Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @throws INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、PLAYER_ENTITY_NOT_SUPPORTED、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH、ENTITY_NOT_AVAILABLE、ARMOR_DATA_UNRESOLVED、CARRIED_ITEM_DATA_UNRESOLVED。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getEquipment(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEquipmentSnapshot>;
    /** 设置 HumanoidMonster 的手持或护甲槽；null 清空槽位。仅 HumanoidMonster 支持写入。 */
    /** @side server。需要 world.write；entity.equipment.slot.set.before/after gate 复核原实体/可写区块、完整装备和 replacement NBT，并重验原生 wearable 槽及最大堆叠数。同区块内移动允许继续，原区块失效会在 setter/发包前拒绝。 */
    /** @param worldId 目标世界标识。 */
    /** @param entityId HumanoidMonster 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param slot hand、helmet、chestplate、leggings 或 boots。 */
    /** @param item 命名空间物品描述或 null 清槽；护甲物品必须匹配装备槽且数量不超过原生最大堆叠数。 */
    /** @throws CARRIED_ITEM_DATA_UNRESOLVED 只拒绝未解析手持的 hand 写入，独立护甲槽仍可写。另有 ARMOR_DATA_UNRESOLVED、PLAYER_ENTITY_NOT_SUPPORTED、ENTITY_EQUIPMENT_UNSUPPORTED、ENTITY_EQUIPMENT_STATE_INVALID、ITEM_NOT_VALID_FOR_ARMOR_SLOT、ITEM_COUNT_OUT_OF_RANGE、ENTITY_STATE_CHANGED 及标准实体、物品、side/gate 错误。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    setEquipmentSlot(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, slot: EntityEquipmentSlot, item: ItemDescriptor | null, options?: RequestOptions): Promise<EntityEquipmentMutationResult>;
    /** 设置非玩家 Entity 的原生有符号 short 空气计数，包括掉落物与 Mob。负值原样保留，NBT Air 按原生 short 保存。 */
    /** @side server。需要 world.write；entity.airSupply.set.before/after gate 复核原实例、维度、可写区块、旧空气值及 short metadata。原生呼吸改变旧值会拒绝，同区块内正常移动允许继续。Mob 沿原生 EntityData 脏数据路径同步，current 报告服务端实际值。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId 非玩家 Entity 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param airSupply 有符号整数，范围 -32768..32767。异步 gate 期间自然呼吸变化会导致 ENTITY_STATE_CHANGED。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    /** @throws PLAYER_ENTITY_NOT_SUPPORTED、CHUNK_NOT_LOADED、ENTITY_AIR_SUPPLY_STATE_INVALID、ENTITY_STATE_CHANGED 及标准参数/实体/side/gate/生命周期错误。 */
    setAirSupply(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, airSupply: number, options?: RequestOptions): Promise<EntityAirSupplyMutationResult>;
    /** 调用支持 SitGoal 的 TamableAnimal 原生坐姿 setter。 */
    /** @side server。需要 world.write，触发 entity.sitting.set.before/after，20 游戏 tick 超时拒绝。提交前复核原实体和可写区块、SitGoal 身份/所属动物、旧坐下标志和原生坐下意图，AI 意图变化使旧请求失效，同一区块内正常移动允许继续。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param entityId 驯服动物的十进制唯一 ID。 */
    /** @param dimensionId 动物当前所在的内建或自定义维度。 */
    /** @param sitting 是否坐下，必须是布尔值。 */
    /** @param options 调用选项，不取消已入队写入。 */
    /** @throws UNSUPPORTED_SIT_GOAL、CHUNK_NOT_LOADED、ENTITY_STATE_CHANGED 及通用实体/权限/side/gate/生命周期错误。 */
    setSitting(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sitting: boolean, options?: RequestOptions): Promise<EntitySittingMutationResult>;
    /** 调用 Mob::heal(amount) 治疗非玩家 Mob，保留原生 health delegate 与范围裁剪，不直接设置生命值或复活。满血或 delegate 拒绝时也可成功且 healed=0。 */
    /** @side server。需要 world.write；entity.health.heal.before/after 广播所有模组，任一取消或 20 个游戏 tick 超时即拒绝。恢复时复核原实体和可写区块、完整生命属性及默认值/modifier/delegate、属性附加代数和伤害变更代数。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId Mob 当前维度，可使用已创建的自定义维度。 */
    /** @param amount 正整数 1..2147483647，最终恢复量受实际原生 delegate 与生命上界影响。 */
    /** @param options 仅兼容 signal/timeoutMs，不取消或中断已入队操作；其他字段拒绝。 */
    /** @throws INVALID_ENTITY_HEAL_REQUEST、INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_HEAL_AMOUNT_OUT_OF_RANGE、ENTITY_NOT_FOUND、PLAYER_TARGET_REQUIRES_PLAYER_API、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH、ENTITY_NOT_AVAILABLE、CHUNK_NOT_LOADED、ENTITY_HEALTH_UNAVAILABLE、ENTITY_NOT_ALIVE、ENTITY_TARGET_CHANGED、EVENT_GATE_STATE_CHANGED 及通用权限/side/gate/世界生命周期错误。 */
    heal(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, amount: number, options?: RequestOptions): Promise<EntityHealResult>;
    /** 对非玩家 Mob 调用原生虚函数 hurt，保留物种行为、无敌帧、护甲、附魔、效果及死亡回调。实际生命变化通过 actualDamage/healthChange 返回。 */
    /** @side server。需要 world.write。entity.health.hurt.before/after 广播全部模组，20 游戏 tick 超时拒绝。恢复时复核目标和伤害源的原实例/维度/可写区块、生命/吸收属性及附加代数、护甲、效果与原生伤害状态，允许实际 Mob tick 产生的效果和冷却自然倒计时。 */
    /** @param worldId 已连接的世界标识。 */
    /** @param entityId 非玩家 Mob 的十进制 EntityUniqueID。玩家使用 Game.player.hurt。 */
    /** @param dimensionId 目标当前所在的已创建维度，伤害源实体须在同一维度。 */
    /** @param amount 请求伤害点数，整数 1..1000000，沿用玩家 hurt 的范围。 */
    /** @param cause 原版 PlayerDamageCause，省略默认 0 Generic，13 未定义。 */
    /** @param options sourceEntityId 指归因实体，damagingEntityId 指直接致伤实体且要求提供归因实体。普通 signal/timeoutMs 不取消已入队操作。 */
    /** @throws INVALID_ENTITY_HURT_REQUEST、ENTITY_HURT_AMOUNT_OUT_OF_RANGE、ENTITY_DAMAGE_CAUSE_OUT_OF_RANGE、PLAYER_TARGET_REQUIRES_PLAYER_API、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_NOT_ALIVE、ENTITY_NOT_AVAILABLE、CHUNK_NOT_LOADED、ENTITY_HEALTH_UNAVAILABLE、ENTITY_DAMAGE_STATE_INVALID、ENTITY_DIMENSION_MISMATCH、ENTITY_DAMAGE_SOURCE_NOT_FOUND、ENTITY_DAMAGE_SOURCE_DIMENSION_MISMATCH、EVENT_GATE_STATE_CHANGED 及通用权限/side/gate/生命周期错误。 */
    hurt(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, amount: number,
      cause?: PlayerDamageCause, options?: EntityHurtOptions): Promise<EntityHurtResult>;
    /** 设置或清除 Mob 的 AI 目标。targetEntityId 为 null 时清除目标。 */
    /** @side server。需要 world.write；entity.target.set.before/after gate 复核主体/旧目标/请求目标的原实例和可写区块及目标写入代数。Wolf 核对主人代数/驯服/愤怒状态；PigZombie/凋灵骷髅核对完整移动速度属性和附加代数，Skeleton 核对亚型，并预检原生 modifier 中间及最终值有限。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId 主体 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 主体当前维度，可使用已创建的自定义维度。 */
    /** @param targetEntityId 目标 Mob 的十进制 EntityUniqueID，或 null 清除目标。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队操作。 */
    /** @throws INVALID_ENTITY_ID、ENTITY_NOT_FOUND、ENTITY_NOT_MOB、ENTITY_DIMENSION_MISMATCH、TARGET_NOT_FOUND、TARGET_NOT_MOB、TARGET_DIMENSION_MISMATCH、TARGET_NOT_AVAILABLE、CHUNK_NOT_LOADED、ENTITY_TARGET_STATE_INVALID、ATTRIBUTE_MODIFIER_CALCULATION_OVERFLOW、ENTITY_STATE_CHANGED 及通用 gate/生命周期错误。 */
    setTarget(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, targetEntityId: EntityId | null, options?: RequestOptions): Promise<EntityTargetMutationResult>;
    /** 设置 Mob 的 persistenceRequired 标志，true/false 均可；状态参与后续 despawn 判断和正常 NBT 存档。 */
    /** @side server。需要 world.write；entity.persistent.set.before/after gate 复核原实体/维度/可写区块和旧 persistent。同区块内移动允许继续，原区块或旧值变化会拒绝，true/false 均可写。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param persistent 是否要求持久化。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队操作。 */
    setPersistenceRequired(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, persistent: boolean, options?: RequestOptions): Promise<EntityPersistenceRequiredMutationResult>;
    /** 设置或清除可拴绳 Mob 的 holder。目标只允许同维度 Player 或 LeashKnot。 */
    /** @side server。需要 world.write；entity.leashHolder.set.before/after gate 复核主体/请求 holder 的双向拴绳及骑乘完整图、全部原可写区块和拴绳变更代数。其他成员或关系改后还原会拒绝，同区块内自然移动允许继续。null 保留原生悬空旧 holder 清理。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId 可拴绳 Mob 的十进制 EntityUniqueID。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param holderEntityId 同维度 Player 或 LeashKnot 的十进制 ID，传 null 解除。 */
    /** @param options 可选解除行为和兼容调用选项，signal 与 timeoutMs 不取消已排队动作。 */
    /** @param options.dropItem 解除时是否掉落拴绳物品，默认 false。 */
    /** @throws ENTITY_NOT_LEASHABLE、ENTITY_NOT_AVAILABLE、ENTITY_ALREADY_LEASHED、HOLDER_NOT_FOUND、HOLDER_NOT_SUPPORTED、HOLDER_DIMENSION_MISMATCH、HOLDER_NOT_AVAILABLE、CHUNK_NOT_LOADED、ENTITY_STATE_CHANGED、ENTITY_TRANSFER_LEASH_INVALID 及关系图/实体/gate 错误。 */
    setLeashHolder(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, holderEntityId: EntityId | null, options?: RequestOptions & { readonly dropItem?: boolean }): Promise<EntityLeashHolderMutationResult>;
    /** 将可拴绳非玩家Mob绑定到围栏，创建或复用原生knot，允许从已有Player/knot holder迁移。 */
    /** @side server。需要world.write，经过entity.leash.fence.bind.before/after。使用世界写入权限创建关系。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 可拴绳活动Mob的十进制唯一ID。 */
    /** @param dimensionId Mob及目标围栏所在维度。 */
    /** @param position 目标围栏整数方块坐标。围栏必须具有原生Fence属性，区块已加载、可写且完成处理。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    /** @throws ENTITY_NOT_LEASHABLE、LEASH_FENCE_REQUIRED、ENTITY_LEASH_FENCE_STATE_CHANGED、LEASH_KNOT_CREATE_FAILED及标准实体/区块/关系/side/gate错误。原生距离行为继续运行，过远时后续tick可自动断绳。 */
    bindLeashToFence(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<EntityLeashFenceMutationResult>;
    /** 设置同维度在线 Player 为 TamableAnimal 主人，允许替换主人但不能传 null 清除。原生 species override 副作用继续运行，不触发 TameSuccess telemetry 或粒子。 */
    /** @side server。需要 world.write；entity.owner.set.before/after gate 复核主体、旧主人/新主人、主人写入代数和原可写区块。Wolf 另核对完整生命/攻击属性、默认值/modifier/delegate/附加代数及伤害代数和目标 goal，Ocelot 核对被移除 goal 的身份/成员顺序/优先级，允许 AI running/pending 自然推进。 */
    /** @param worldId 已连接世界标识。 */
    /** @param entityId TamableAnimal 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param ownerPlayerId 同维度在线 Player 的十进制 EntityUniqueID。 */
    /** @param options 兼容调用选项，动作仍由 before gate 和生命周期结算。 */
    /** @throws CHUNK_NOT_LOADED、ENTITY_OWNER_STATE_INVALID、ENTITY_STATE_CHANGED 及通用实体/owner/权限/side/gate/生命周期错误。 */
    setOwner(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ownerPlayerId: PlayerId, options?: RequestOptions): Promise<EntityOwnerMutationResult>;
    /** @side both。客户端读取仅限当前连接世界的本地副本。 */
    /** 读取实体快照。当前宿主已接入，需要 world.read。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体标识。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(worldId: WorldId, entityId: EntityId, options?: RequestOptions): Promise<EntitySnapshot | null>;
    /** @side both。需要 world.read；支持所有 Entity 的共用 BaseAttributeMap。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 实体十进制唯一 ID。 */
    /** @param dimensionId 实体当前所属的已创建维度。 */
    /** @param options 兼容调用选项，读取在游戏线程生成独立值快照。 */
    getAttributes(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAttributesSnapshot>;
    /** @side both。需要 world.read；读取指定属性。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 实体十进制唯一 ID。 */
    /** @param dimensionId 实体当前所属维度。 */
    /** @param name 原生完整属性名或已注册的命名空间自定义属性 ID。 */
    /** @param options 兼容调用选项，读取已排队后不由 signal 或 timeoutMs 中断。 */
    getAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityAttributeSnapshot>;
    /** 向任意 Entity 附加已注册的自定义原生属性，初始值使用定义的 default，已有属性返回 attached:false。 */
    /** @side server。需要 world.write，通过 entity.attribute.attach.before/after；实体实例、属性附加代次或旧状态改变时拒绝。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 任意 Entity 的十进制唯一 ID，包括 Mob、Player 和物品/载具/投射物。 */
    /** @param dimensionId 实体当前所在的已创建维度。 */
    /** @param name registerCustom("attribute", ...) 登记的命名空间属性 ID。 */
    /** @param options 兼容 signal/timeoutMs，不取消已入队请求。 */
    attachAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: ItemIdentifier,
      options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** 从任意 Entity 移除自定义属性和其保存记录，内建属性不可移除。持久属性保存移除记录，避免自动附加在重载后恢复。 */
    /** @side server。需要 world.write，通过 entity.attribute.remove.before/after。缺失项返回 removed:false。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 任意 Entity 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param name 自定义属性 ID，包括保留的未激活存档记录。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    removeAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: ItemIdentifier,
      options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** 修改已附加属性的三个默认基值，保留当前值，并按现有 modifier 重算范围后裁剪当前值。 */
    /** @side server。需要 world.write，通过 entity.attribute.range.set.before/after。原生 health 保留整数范围约束与 delegate。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 任意 Entity 的十进制唯一 ID。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param name 已附加的内建属性名称或命名空间自定义属性 ID。 */
    /** @param range min/default/max 为有限 float 范围。修饰器中间计算溢出时拒绝，整个属性保持旧值。 */
    /** @param options 兼容调用选项。任一模组取消、20 游戏 tick 超时或恢复时旧状态改变均拒绝。 */
    setAttributeRange(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string,
      range: EntityAttributeRange, options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** 设置实体每游戏 tick 的世界位移向量并在服务端发送 SetEntityMotionPacket。 */
    /** @side both。需要 world.write；客户端只修改本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID，支持由当前 Level 持有的玩家。 */
    /** @param dimensionId 实体当前维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param velocity 有限 x/y/z 向量，每个分量绝对值不超过 10。 */
    /** @param options entity.velocity.set.before 可取消，gate 恢复时复核旧速度、原实体与区块实例以及玩家维度状态。 */
    /** @throws INVALID_ENTITY_ID、DIMENSION_NOT_FOUND、ENTITY_NOT_FOUND、ENTITY_DIMENSION_MISMATCH、ENTITY_NOT_AVAILABLE、VELOCITY_OUT_OF_RANGE、ENTITY_STATE_CHANGED、EVENT_GATE_TIMEOUT、EVENT_GATE_CANCELED、EVENT_GATE_STALE。 */
    setVelocity(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, velocity: Vec3, options?: RequestOptions): Promise<EntityVelocityMutationResult>;
    /** 读取 PathfinderMob 原生活动范围，需要 world.read。普通 Mob 和玩家没有该字段。 */
    /** @side server。仅活动 PathfinderMob 子类有效，返回真实中心、半径和主体位置判断。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 非玩家 PathfinderMob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，读取在游戏线程完成。 */
    getRestriction(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRestrictionState>;
    /** 调用原生 restrictTo 或 clearRestriction，结果报告真实 changed 和 current。 */
    /** @side server。需要 world.write，entity.restriction.set.before 可取消，20 游戏 tick 超时拒绝。原生 AI 后续仍可覆写，范围为运行期状态。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 非玩家 PathfinderMob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param restriction 三维球形范围或 null，原生使用严格小于半径的判断，清除时保留旧中心。 */
    /** @param options 兼容调用选项，before gate 复核旧范围、原实体和可写区块实例。 */
    setRestriction(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, restriction: EntityRestriction | null, options?: RequestOptions): Promise<EntityRestrictionMutationResult>;
    /** 读取活动 ItemEntity 的完整物品、年龄、寿命、拾取延迟、来源及健康值副本。 */
    /** @side server。需要 world.read，目标区块须已加载。新版客户端等待权威移除包，旧客户端可能按默认 6000 提前消失。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 掉落物十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，已入队的游戏线程读取由世界生命周期结算。 */
    getItemState(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityItemState>;
    /** @side server。需要 world.write。原位替换活动 ItemEntity 的完整堆叠，保存原生 Item NBT，保留年龄、寿命、拾取延迟及来源。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 已解析掉落物的十进制 EntityUniqueID，历史未知 Item 返回 ITEM_DATA_UNRESOLVED。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param item 非空物品描述。count 默认 1，范围 1..254 且不超过原生实际最大堆叠；aux 默认 0，范围 -32768..32767；userData 为完整 typed compound NBT。清除实体使用 remove。 */
    /** @param options 经过 entity.item.stack.set.before/after，20 游戏 tick 超时拒绝；复核原实例、原可写区块、完整旧物品、注册定义及相关观察者会话和追踪代次。signal/timeoutMs 不取消入队请求。 */
    /** @throws ITEM_STACK_PROTOCOL_UNSUPPORTED 表示相关远程观察者缺少 bit18 协商；状态变化、取消、超时和同步失败按对应错误拒绝。同步失败可能已写入，after 的 changed/writeInvoked/current 保留真实结果，未发送 revision 会继续重试。 */
    setItemStack(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, item: ItemDescriptor, options?: RequestOptions): Promise<EntityItemStackMutationResult>;
    /** @side server。需要 world.read。读取 AgableMob 子类的真实 Age、ForcedAge、幼年状态与尺寸。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 动物或村民等 AgableMob 的十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前的原版或已创建自定义维度。 */
    /** @param options 兼容选项，不取消已经入队的读取。 */
    getAge(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAgeSnapshot>;
    /** @side server。需要 world.write。调用原生 setAge，更新幼年标志和碰撞尺寸，Age/ForcedAge 沿原生 NBT 保存。保留 setter 原有行为，成年职业 AI 回调仍由原来的成长路径触发。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 支持原生年龄的 AgableMob 子类标识。Zombie/Player 等不属于该基类。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param ageTicks -2147483648..2147483647 的整数，负数为幼年，正数为繁殖冷却。自然倒计时按实体实际执行次数重验。 */
    /** @param options 经过 entity.age.set.before/after，20 游戏 tick 超时拒绝。显式同值改写、原实体/区块、ForcedAge 或基础尺寸变化拒绝旧批准，signal/timeoutMs 不取消入队操作。 */
    setAge(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ageTicks: number, options?: RequestOptions): Promise<EntityAgeMutationResult>;
    /** @side server。需要 world.write。仅对 Zombie 原生派生实体调用 setBaby，更新同步标志、日光燃烧策略与实际尺寸。幼年速度加成属于原生生成阶段，完整属性修改可通过属性 API 控制。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId Zombie、ZombieVillager、Husk 等原生或自定义 Zombie 子类的十进制标识。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param baby 请求的幼年标志。AgableMob 动物和村民使用 setAge 控制成长计时。 */
    /** @param options entity.baby.set.before/after 可取消，20 游戏 tick 超时拒绝，复核显式修改代次、原实例/区块、维度和完整相关旧态。 */
    setBaby(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, baby: boolean, options?: RequestOptions): Promise<EntityBabyMutationResult>;
    /** 设置原生掉落物年龄，按实体实际递增累计重验旧态。达到寿命后由下一原生 tick 移除。 */
    /** @side server。需要 world.write，经过 entity.item.age.set.before/after，Age 使用 Int NBT 保存并兼容旧 Short。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 掉落物十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param ticks -2147483648..2147483647 的整数，允许负年龄。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝，普通 signal/timeoutMs 不取消入队操作。 */
    setItemAgeTicks(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>;
    /** 设置原生掉落物寿命阈值，提交前复核实际年龄推进、计时变更代数、完整物品及原实体和可写区块。 */
    /** @side server。需要 world.write，经过 entity.item.lifetime.set.before/after，Lifetime 使用 Int NBT 保存。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 掉落物十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param ticks 0..2147483647 的整数，年龄达到此阈值后在原生 tick 移除。显式负年龄仍须先递增到阈值。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝，普通 signal/timeoutMs 不取消入队操作。 */
    setItemLifetimeTicks(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>;
    /** 设置 ItemEntity 在服务端的拾取延迟。值按实体实际 tick 递减，等待 gate 时也会自然减少。 */
    /** @side server。需要 world.write；该值不持久化且不单独网络同步。 */
    /** @param worldId 世界标识。 */
    /** @param entityId ItemEntity 十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param ticks 非负整数，范围 0..2147483647。 */
    /** @param options before gate 可取消；执行前按 ItemEntity 的实际递减累计校验旧值，中途改值、重载、完整物品 NBT 或原区块实例变化会拒绝。 */
    /** @throws INVALID_OPERATION_ARGUMENTS、PERMISSION_NOT_DECLARED、SERVER_ONLY_API、INVALID_ENTITY_ID、GAME_COMMAND_REJECTED、GAME_COMMAND_STALE、WORLD_NOT_FOUND、ENTITY_NOT_FOUND、ITEM_ENTITY_REQUIRED、DIMENSION_NOT_FOUND、ENTITY_DIMENSION_MISMATCH、ENTITY_NOT_AVAILABLE、CHUNK_NOT_LOADED、ITEM_SNAPSHOT_UNAVAILABLE、EVENT_GATE_INVALID_REQUEST、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE、ENTITY_STATE_CHANGED。 */
    setItemPickupDelay(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityPickupDelayMutationResult>;
    /** 按过滤器读取实体快照。当前宿主已接入，需要 world.read。客户端只能查询当前连接世界。 */
    /** @side both。客户端只查询当前连接世界的本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param filter 可选维度、实体类型、all-of 标签、空间范围与数量限制。省略维度时保持本地玩家维度或 overworld，标签先于数量限制筛选。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    query(worldId: WorldId, filter?: EntityFilter, options?: RequestOptions): Promise<readonly EntitySnapshot[]>;
    /** 生成原版或已注册自定义实体，经过 entity.spawn.before/after。执行前复核目标维度、区块实例、注册资料与宿主/世界代数。 */
    /** @side both。客户端提交只表示本地队列接受，不表示远程服务端提交。 */
    /** @param request 实体类型、位置与可选目标维度。目标区块必须加载且可写，y 位于维度高度内。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    /** @param request 目标世界、类型、位置与可选维度、初始角度和初速度。 */
    /** @param options 兼容请求选项，已排队的原生生成由世界生命周期和 before gate 结算。 */
    spawn(request: SpawnEntityRequest, options?: RequestOptions): Promise<EntityMutationResult>;
    /** 设置实体名称标签文本，可由 entity.nameTag.set.before 取消。提交时复核原实体、区块、旧名称及关联容器名称，20 个游戏 tick 超时默认拒绝。 */
    /** @side both。需要 world.write；客户端结果只表示当前连接 Level 的本地执行。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 十进制 EntityUniqueID 字符串。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param name 名称标签文本，UTF-8 编码后最多 32766 字节。 */
    /** @param options 调用选项。事件 gate 超时以游戏 tick 计，普通 RequestOptions.signal/timeoutMs 不取消入队操作。 */
    setNameTag(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 设置实体名称标签是否可见。可由 entity.nameTagVisible.set.before 取消，提交时复核原实体、区块和旧可见状态，20 个游戏 tick 超时默认拒绝。 */
    /** @side both。需要 world.write；客户端结果只表示当前连接 Level 的本地执行。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 十进制 EntityUniqueID 字符串。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param visible 是否显示名称标签。 */
    /** @param options 调用选项。事件 gate 超时以游戏 tick 计，普通 RequestOptions.signal/timeoutMs 不取消入队操作。 */
    setNameTagVisible(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, visible: boolean, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 设置 Mob/Player 潜行状态。通过 entity.sneaking.set.before/after，复核世界代数、原实体与区块实例、玩家可用性和旧状态。 */
    /** @side both。需要 world.write；客户端结果仅反映本地 Level。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度，目前支持 overworld/nether。 */
    /** @param sneaking 是否潜行。 */
    /** @param options before gate 的异步等待选项。普通 timeoutMs/signal 不取消已入队请求。 */
    setSneaking(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sneaking: boolean, options?: RequestOptions): Promise<EntitySneakingMutationResult>;
    /** 设置 Mob/Player 疾跑状态。复核原实例、区块、旧标志及移动速度属性的代数、默认值、范围与完整 modifier，预检有限计算后调用原生 setSprinting。 */
    /** @side both。需要 world.write；客户端结果仅反映本地 Level。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度，目前支持 overworld/nether。 */
    /** @param sprinting 是否疾跑。 */
    /** @param options 普通 timeoutMs/signal 不取消已入队请求。 */
    setSprinting(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, sprinting: boolean, options?: RequestOptions): Promise<EntitySprintingMutationResult>;
    /** 设置 Mob 瞬时跳跃意图。该状态不同步，可能被 AI/JumpControl 覆写，accepted 不保证物理上已跳起。 */
    /** @side both。需要 world.write；客户端仅写入本地 Level。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标 Mob 当前维度。 */
    /** @param jumping 跳跃意图。 */
    /** @param options gate 可取消写入。 */
    setJumping(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, jumping: boolean, options?: RequestOptions): Promise<EntityJumpingMutationResult>;
    /** 设置 Mob/Player 隐身状态，同时修改名称标签可见标志。后续效果或玩家模式逻辑仍可能重新计算隐身状态。 */
    /** @side both。需要 world.write；客户端结果仅反映本地 Level。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度，目前支持 overworld/nether。 */
    /** @param invisible 是否隐身。 */
    /** @param options 普通 timeoutMs/signal 不取消已入队请求。 */
    setInvisible(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, invisible: boolean, options?: RequestOptions): Promise<EntityInvisibleMutationResult>;
    /** 设置 Mob 的拾取战利品标志；只有服务端 Mob tick 会按此状态尝试拾取，客户端修改只是本地副本。 */
    /** @side both。需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度。 */
    /** @param canPickUpLoot 是否允许拾取掉落物。 */
    /** @param options gate 可取消写入；普通 signal/timeoutMs 不取消已入队请求。 */
    setCanPickUpLoot(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, canPickUpLoot: boolean, options?: RequestOptions): Promise<EntityCanPickUpLootMutationResult>;
    /** 将 Mob 标记为持久实体。该操作单向，写入 Mob NBT Persistent 字段并可随存档保存；没有清除标记的方法。 */
    /** @side both。需要 world.write；客户端执行不代表服务端持久化。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度。 */
    /** @param options gate 可取消写入；普通 signal/timeoutMs 不取消已入队请求。 */
    markPersistent(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PersistentEntityMutationResult>;
    /** 调用原生点燃入口并保留更长的既有火计时。基础 Entity 在水或雨中忽略点燃，Mob 按护甲火焰保护缩短时间。before 可取消，提交时允许自然倒计时并复核其他燃烧变更、原实例、区块与原生输入，20 游戏 tick 超时拒绝。 */
    /** @side both。需要 world.write；客户端结果只表示当前连接 Level 的本地执行。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 十进制 EntityUniqueID 字符串。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param seconds 点燃持续秒数，必须为 1 到 1638 的整数。 */
    /** @param options 调用选项。事件 gate 超时以游戏 tick 计，普通 RequestOptions.signal/timeoutMs 不取消入队操作。 */
    setOnFire(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, seconds: number, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 调用原生熄灭入口，将燃烧计时和同步燃烧标志清零，成功返回实际 changed 与 current。 */
    /** @side server。需要 world.write。entity.fire.extinguish.before 可取消，20 游戏 tick 超时拒绝。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 活动 Entity 的十进制唯一 ID，支持玩家。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，signal/timeoutMs 不取消已入队操作。 */
    /** @throws ENTITY_FIRE_STATE_CHANGED、ENTITY_NOT_AVAILABLE、CHUNK_NOT_LOADED、PLAYER_NOT_AVAILABLE 及标准世界/权限/side/gate 错误。原生自然倒计时允许继续，重新点燃、环境熄灭、载入或实例/区块变更会拒绝。 */
    extinguish(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityExtinguishMutationResult>;
    /** 调用 TNT 的 triggerFuse、TNT矿车的 primeFuse 或 Creeper 的 _ignite 原生入口。 */
    /** @side server。需要 world.write，经过 entity.explosion.prime.before/after。已点燃时成功返回 changed=false 并保留剩余时长。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 活动 PrimedTnt、MinecartTNT 或 Creeper 的十进制唯一 ID，支持以这些原生类型为基础的自定义实体。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，不传入自定义引信或强度。signal/timeoutMs 不取消已入队操作。 */
    /** @throws ENTITY_EXPLOSION_UNSUPPORTED、ENTITY_EXPLOSION_STATE_INVALID、ENTITY_EXPLOSION_STATE_CHANGED、ENTITY_EXPLOSION_NOT_PRIMED 及标准实体/区块/权限/side/gate错误。 */
    primeExplosion(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityExplosionPrimeMutationResult>;
    /** 设置 TNT 或 TNT矿车的实际剩余引信。数值从 before获准的提交时开始递减，保持原生初始引信时长。 */
    /** @side server。需要world.write，通过entity.explosion.fuse.set.before/after。新协商客户端同步剩余tick与解除状态，旧客户端自定义引信视觉可能与服务端不同。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 活动 PrimedTnt 或 MinecartTNT 的十进制唯一ID，支持对应原生基础类型的自定义实体。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param ticks 整数0..2147483647，null解除点燃并停止倒计时。0在下一原生tick起爆。解除后primeExplosion按原生初始时长重新点燃。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    /** @throws ENTITY_EXPLOSION_FUSE_UNSUPPORTED（含Creeper）、ENTITY_EXPLOSION_STATE_CHANGED、ENTITY_EXPLOSION_FUSE_NOT_SET及标准参数/实体/区块/side/gate错误。Fuse存档使用int并兼容旧byte。 */
    setExplosionFuseTicks(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, ticks: number | null, options?: RequestOptions): Promise<EntityExplosionFuseMutationResult>;
    /** 设置或清除原生Creeper充能标志，实际爆炸强度沿原生充能2倍系数计算。 */
    /** @side server。需要world.write，经过entity.creeper.powered.set.before/after，提交前重验原生实例/组件/代次、配置、维度与区块。 */
    /** @param worldId 当前权威世界标识。 */
    /** @param entityId 活动Creeper的十进制唯一ID，支持以Creeper为基础的自定义实体。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param powered 是否充能，必须为布尔值。原值相同时成功返回changed=false。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    /** @throws ENTITY_CREEPER_REQUIRED、ENTITY_CREEPER_POWERED_NOT_SET、ENTITY_EXPLOSION_STATE_CHANGED及标准参数/实体/区块/side/gate错误。 */
    setCreeperPowered(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, powered: boolean, options?: RequestOptions): Promise<EntityCreeperPoweredMutationResult>;
    /** @side both。需要 world.write；写入通过 entity.attribute.set.before/after gate。 */
    /** @param worldId 当前世界标识。 */
    /** @param entityId 实体十进制唯一 ID。 */
    /** @param dimensionId 实体当前所属维度。 */
    /** @param name 已附加的原生属性完整名称或自定义属性 ID。 */
    /** @param value 有限的目标当前值，必须位于该属性有效范围。 */
    /** @param options 兼容请求选项，等待 before 时会复核实例与原属性状态。 */
    setAttribute(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string, value: number, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 为任意 Entity 的指定属性添加原生修饰器，经过 entity.attribute.modifier.add.before/after。 */
    /** @side server。需要 world.write，同 UUID 已存在时拒绝，提交前逐步检查原生 float 计算溢出。 */
    /** @param worldId 已连接的权威世界标识。 */
    /** @param entityId 十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在的原版或已创建自定义维度。 */
    /** @param name BaseAttributeMap 中已存在的完整属性名称。 */
    /** @param modifier 六字段定义，id 为标准 UUID，原生无效修饰器哨兵 UUID 保留。amount 转为 float 后须有限，operation/operand 为 0..2。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    addAttributeModifier(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string,
      modifier: EntityAttributeModifierDefinition, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>;
    /** 按 UUID 删除原生属性修饰器，经过 entity.attribute.modifier.remove.before/after。 */
    /** @side server。需要 world.write，找不到 UUID 时成功返回 removed:false。 */
    /** @param worldId 已连接的权威世界标识。 */
    /** @param entityId 十进制 EntityUniqueID。 */
    /** @param dimensionId 目标实体所在维度。 */
    /** @param name BaseAttributeMap 中已存在的完整属性名称。 */
    /** @param modifierId 标准 UUID，大小写不影响身份比较。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    removeAttributeModifier(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, name: string,
      modifierId: string, options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>;
    /** 读取 Mob/Player 的有效效果列表，复用玩家效果字段，支持动态效果资源 ID。 */
    /** @side server。需要 world.read。 */
    /** @param worldId 已连接的权威世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前维度，支持原版和已创建的命名空间维度。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    getEffects(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEffectsSnapshot>;
    /** 添加或合并 Mob/Player 状态效果，复用 Mob::addEffect 原生保存、属性、粒子和同步行为。 */
    /** @side server。需要 world.write，经过 entity.effect.add.before/after。提交前复核原实例/可写区块、效果定义身份和权限，保留实际效果 tick 的自然递减与到期。同区块内移动允许继续。 */
    /** 按原生合并后的 amplifier 和 remove→apply 顺序预检 buff/modifier 中间及最终计算，失败返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW 并保留原效果与属性。 */
    /** @param worldId 已连接的权威世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param effectId 原版效果整数 1..23，或已注册原版/动态效果的命名空间资源 ID。 */
    /** @param durationTicks 沿用玩家效果接口范围 1..1728000 个游戏 tick。 */
    /** @param amplifier 效果强度整数，0..255。 */
    /** @param showParticles 是否显示效果粒子。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    addEffect(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, effectId: EffectIdentifier,
      durationTicks: number, amplifier: number, showParticles: boolean, options?: RequestOptions): Promise<EntityEffectMutationResult>;
    /** 移除指定效果，不存在或 gate 中自然到期时成功返回 removed:false。 */
    /** @side server。需要 world.write，经过 entity.effect.remove.before/after。复核原实例/可写区块、定义身份、权限及效果变更代数，保留实际 tick 的自然递减与到期。 */
    /** 移除 modifier 或重置 Absorption 的属性预检失败时返回 ENTITY_EFFECT_ATTRIBUTE_CALCULATION_OVERFLOW，在原生状态改变前拒绝。 */
    /** @param worldId 已连接的权威世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param effectId 原版整数 1..23 或已注册原版/动态命名空间资源 ID。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    removeEffect(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, effectId: EffectIdentifier,
      options?: RequestOptions): Promise<EntityEffectMutationResult>;
    /** 删除实体。需要 world.write；使用可取消 entity.remove.before/after gate。 */
    /** @side both。客户端写入只作用于当前连接世界的本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID 字符串。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param options 所有已加载模组可取消 before gate，最多等待 20 个游戏 tick。 */
    /** @throws INVALID_ENTITY_ID、ENTITY_NOT_FOUND、DIMENSION_NOT_FOUND、ENTITY_DIMENSION_MISMATCH、PLAYER_REMOVE_FORBIDDEN、ENTITY_NOT_AVAILABLE、EVENT_GATE_CANCELED、EVENT_GATE_TIMEOUT、EVENT_GATE_STALE、EVENT_GATE_STATE_CHANGED。 */
    remove(worldId: WorldId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRemovalResult>;
    /** 移动实体。当前宿主已接入，坐标和实体代数在游戏线程重新校验。 */
    /** @side both。客户端写入只作用于当前连接世界的本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param entityId 实体标识。 */
    /** @param position 目标位置。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    teleport(worldId: WorldId, entityId: EntityId, position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>;
  }

  /** 玩家读取和写入 API。客户端仅访问当前连接世界的本地视图，游戏命令队列不设容量上限，普通请求的 signal/timeoutMs 当前不取消已入队操作。 */
  export interface GamePlayerApi {
    /** @side both。客户端只读取当前连接世界的本地玩家视图。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家标识，省略时使用本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getPosition(
      worldId: WorldId,
      playerId?: PlayerId,
      options?: RequestOptions
    ): Promise<PlayerPositionSnapshot>;
    /** 读取玩家完整实体快照。需要 world.read。目标缺失或当前不可用时返回 null。 */
    /** @side both。客户端读取仅限当前连接世界的本地玩家视图。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家名称或十进制唯一 ID。省略、null 或空字符串选择当前执行侧的本机玩家。本地集成服的权威执行侧通过前端玩家唯一 ID 映射 ServerPlayer。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<EntitySnapshot | null>;
    /** 读取玩家背包数值快照。空槽省略，不提供物品写入操作。 */
    /** @side both。客户端只读当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getInventory(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerInventorySnapshot>;
    /** 读取玩家完整热栏映射与实际手持物品值快照，热栏索引和物理背包槽索引分别返回。 */
    /** @side both。需要 world.read；客户端只允许读取本地玩家。无写入事件，读取执行前复核世界与宿主代数。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或十进制 EntityUniqueID；省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项。signal/timeoutMs 不取消已经入队的读取。 */
    /** @throws INVALID_GAME_READ_REQUEST 参数无效；PLAYER_NOT_FOUND 目标不存在；PLAYER_TARGET_NOT_LOCAL 客户端读取其他玩家；PLAYER_INVENTORY_UNAVAILABLE 缺少背包；HOST_STATE_INCONSISTENT 热栏数量、选中槽或物理链接越界。 */
    getHotbar(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHotbarSnapshot>;
    /** 将热栏位置重新链接到可见背包的物理槽，或使用 null 取消链接。目标槽已被其他位置引用时会交换映射。 */
    /** @side server。需要 world.write；player.hotbar.link.before/after gate 广播所有模组，before 可取消，20 个游戏 tick 超时默认拒绝。恢复时复核玩家连接、维度、使用会话代数、整个热栏快照与目标物品。 */
    /** @param worldId 已连接的目标世界标识。 */
    /** @param slot 热栏位置，整数 0..8。 */
    /** @param inventorySlot 可见物理背包槽 9..44，或 null 取消链接。 */
    /** @param playerId 必填非空玩家名或十进制 EntityUniqueID。 */
    /** @param options 必须包含 dimensionId（overworld 或 nether）；signal/timeoutMs 兼容接收但不取消写入，其他字段拒绝。 */
    /** @throws PLAYER_HOTBAR_SLOT_OUT_OF_RANGE、INVENTORY_SLOT_OUT_OF_RANGE、PLAYER_USING_ITEM、INVENTORY_HOTBAR_MAPPING_INVALID、INVENTORY_HOTBAR_MAPPING_SHARED、ITEM_SNAPSHOT_UNAVAILABLE、EVENT_GATE_STATE_CHANGED 及通用权限/side/玩家/gate 错误。 */
    linkHotbarSlot(worldId: WorldId, slot: number, inventorySlot: number | null, playerId: PlayerId, options: PlayerHotbarLinkOptions): Promise<PlayerHotbarLinkMutationResult>;
    /** 读取玩家四个护甲槽的数值快照。数组固定为 Head、Torso、Legs、Feet 顺序，空槽为 null。 */
    /** @throws ARMOR_DATA_UNRESOLVED 表示独立 Armor 存档尚未完整解析，原始资料继续保存；可从玩家一般快照的 armorAvailable 发现该状态。 */
    /** @side both。客户端只读当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getArmor(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerArmorSnapshot>;
    /** 读取玩家经验数值副本。 */
    /** @side both。客户端只读当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getExperience(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceSnapshot>;
    /** 读取原生 Player::getExperienceReward() 死亡经验奖励值，不从等级和进度自行重算。 */
    /** @side both。需要 world.read；客户端只读取本地玩家，服务端可指定玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getExperienceReward(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceRewardSnapshot>;
    /** 查询玩家背包是否包含指定命名空间物品资源 ID；当前宿主按资源 ID 扫描背包副本。 */
    /** @side both。需要 world.read；客户端只读取本地玩家，服务端可指定玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param resourceId 要查询的命名空间物品资源 ID，支持已注册自定义物品。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    hasResource(worldId: WorldId, resourceId: ItemIdentifier, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHasResourceSnapshot>;
    /** 读取玩家生命值、饥饿值、饱和度和 exhaustion 的数值副本。 */
    /** @side both。客户端只读取当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getVitals(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsSnapshot>;
    /** 读取玩家受伤计时、伤害冷却和最近一次伤害的原生数值副本。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID；省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队读取。 */
    getHurtStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHurtStatusSnapshot>;
    /** 读取玩家原生游戏类型和 viewer 标志。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID；省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getGameType(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameTypeSnapshot>;
    /** 读取 Player::getChunkRadius() 当前有效区块半径，API 不额外裁剪。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID；省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerChunkRadiusSnapshot>;
    /** 读取 ServerPlayer 请求的区块视距原值；非 ServerPlayer 返回 available=false 与 null。区别于经原生有效视距逻辑处理的 getChunkRadius。 */
    /** @side both。需要 world.read；客户端只读取本地玩家，服务端可指定目标。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getRequestedChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerRequestedChunkRadiusSnapshot>;
    /** 调用 ServerPlayer 原生 setter 保存请求半径、更新有效视距并发送半径包；后续客户端请求仍可覆盖。原生客户端处理半径包后额外加 2，不保证两端 getChunkRadius 相等。 */
    /** @side server。需要 world.write，目标必须是 ServerPlayer，触发 player.chunkRadius.requested.set.before/after。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 非空目标玩家名或十进制唯一 ID。 */
    /** @param radius signed int32 原始请求值；API 保留该值，实际有效半径交由原生计算。下游半径或预加载坐标计算不安全时拒绝。 */
    /** @param options 仅允许 signal 与有限非负 timeoutMs，兼容接收但不取消已入队写入；未知字段拒绝。 */
    /** @throws PLAYER_NOT_SERVER_PLAYER、PLAYER_CHUNK_RADIUS_SYNC_UNAVAILABLE、PLAYER_CHUNK_RADIUS_OUT_OF_RANGE 或玩家/gate 错误。 */
    setRequestedChunkRadius(worldId: WorldId, playerId: PlayerId, radius: number, options?: RequestOptions): Promise<PlayerChunkRadiusMutationResult>;
    /** 读取 ServerPlayer 的原生最大区块半径，其他玩家类型 available=false、maxChunkRadius=null。 */
    /** @side both。需要 world.read；客户端只允许本地玩家，服务端可指定玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getMaxChunkRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMaxChunkRadiusSnapshot>;
    /** 读取 LocalPlayer 的原生视距块数，其他玩家类型 available=false、viewBlockRadius=null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getViewBlockRadius(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerViewBlockRadiusSnapshot>;
    /** 读取 LocalPlayer 的原生自动跳跃开关，其他玩家类型 available=false、isAutoJumpEnabled=null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isAutoJumpEnabled(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAutoJumpSnapshot>;
    /** 读取 ServerPlayer 的命名空间容器数据包能力，其他玩家类型 available=false、值为 null。 */
    /** @side both。需要 world.read；客户端只允许本地玩家，服务端可指定玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    supportsNamespacedContainerData(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerNamespacedContainerDataSnapshot>;
    /** 读取 ServerPlayer 的等待 spawn 标志；其他 Player 类型返回 available=false、isWaitingForSpawn=null。 */
    /** @side both。需要 world.read；客户端只读取本地玩家，server 可指定目标。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isWaitingForSpawn(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerWaitingForSpawnSnapshot>;
    /** 仅读取 LocalPlayer::getLoadingState()；其他玩家类型返回 available=false、loadingState=null，不转换其他 loading 状态。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getLoadingState(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerLoadingStateSnapshot>;
    /** 读取 LocalPlayer 的世界界面模式字符串，区别于玩家自身 getGameType。其他类型 available=false、值为 null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getGameModeString(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameModeStringSnapshot>;
    /** 读取 LocalPlayer 的原生预加载 float，不夹到 0..1。其他类型 available=false、值为 null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getPreloadingProgress(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPreloadingProgressSnapshot>;
    /** 读取 LocalPlayer 的原生骑乘跳跃蓄力 float，不夹值。其他类型 available=false、值为 null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；省略或 null 使用本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getJumpRidingScale(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerJumpRidingScaleSnapshot>;
    /** 读取 ServerPlayer 对指定实体的跟踪相关性；非 ServerPlayer 返回 unavailable/null。 */
    /** @side server。需要 world.read、显式 playerId/entityId/dimensionId。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param entityId 目标实体的十进制唯一 ID。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isEntityRelevant(worldId: WorldId, playerId: PlayerId, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerEntityRelevantSnapshot>;
    /** 读取 ServerPlayer 对指定方块坐标的原生位置相关性。非 ServerPlayer 返回 unavailable/null。 */
    /** @side server。需要 world.read，显式指定玩家及维度。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 非空玩家名或十进制唯一 ID。 */
    /** @param dimensionId 与玩家相同的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isPositionRelevant(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerPositionRelevantSnapshot>;
    /** 读取原版附魔路径使用的 seed；不修改 seed、不消耗 RNG，也不预抽附魔结果。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家，服务端可指定玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getEnchantmentSeed(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEnchantmentSeedSnapshot>;
    /** 严格读取 Player::isBouncing()，不由 onGround 或 velocity 推算。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isBouncing(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerBouncingSnapshot>;
    /** 直接调用 Player::canUseCarriedItemWhileMoving()，不从物品快照重新推导。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canUseCarriedItemWhileMoving(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMovingItemUseSnapshot>;
    /** 直接读取 Player::isHungry()，不根据 hunger 数值自行推导。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHungry(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHungrySnapshot>;
    /** 直接读取 Player::isHurt() 原生生命状态谓词。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHurt(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHurtSnapshot>;
    /** 直接调用 Player::isHiddenFrom()，要求目标实体是指定维度内可解析的 Mob。 */
    /** @side both。需要 world.read；客户端只允许本地玩家。保留原生对 skeleton/zombie/creeper 头部与 aux 的判断，其他 Mob 原生结果可为 false。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；选择本地玩家时必须显式传 null 占位。 */
    /** @param entityId 目标 Mob 的十进制唯一 ID。 */
    /** @param dimensionId 玩家和目标 Mob 所在维度。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isHiddenFrom(worldId: WorldId, playerId: PlayerId | null, entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerHiddenFromSnapshot>;
    /** 直接读取 Player::isInTrialMode()，客户端读取 LocalPlayer/GameMode trial 状态，服务端沿用原生 Player 基类结果。 */
    /** @side both。需要 world.read；客户端只允许本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isInTrialMode(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerTrialModeSnapshot>;
    /** 直接读取 Player::isInCreativeMode()。 */
    /** @side both。需要 world.read；客户端只读取本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isInCreativeMode(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCreativeModeSnapshot>;
    /** 直接调用 Player::canStartSleepInBed()，不从睡眠状态、天气或床位条件自行推导。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canStartSleepInBed(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCanStartSleepSnapshot>;
    /** 读取玩家有效状态效果的标量与字符串副本。过滤 ID 0、越界或未注册效果及 duration <= 0 的效果。 */
    /** @side both。客户端只读当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getEffects(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectsSnapshot>;
    /** 读取玩家物品上的原版或命名空间附魔。空槽返回空 enchantments；自定义附魔联网同步仍需兼容客户端支持。 */
    /** @side both。客户端读取当前连接 Level 的本地副本，服务端读取目标玩家的 Level 状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。 */
    /** @param slot 背包槽位，允许 0..44。 */
    /** @param options 调用选项。 */
    getEnchantments(worldId: WorldId, playerId: PlayerId, slot: number, options?: RequestOptions): Promise<PlayerEnchantmentsSnapshot>;
    /** 读取玩家睡眠状态数值副本。sleepingLongEnough 等价于 isSleeping && sleepTimer > 99。 */
    /** @side both。客户端只读当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getSleepStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSleepStatusSnapshot>;
    /** 读取玩家名称、分数、原始游戏类型数值和观察者标志。 */
    /** @side both。客户端只读取当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getProfile(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerProfileSnapshot>;
    /** 读取玩家个人重生点，不会回退到世界默认出生点。 */
    /** @side both。客户端只读取当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getRespawnPoint(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerRespawnPointSnapshot>;
    /** 保存个人重生点维度与坐标并发送原生坐标包，不检测床或安全站位，不触发重生/传送。 */
    /** @side server。需要 world.write，触发 player.respawnPoint.set.before/after，20 游戏 tick 超时拒绝。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 非空玩家名或十进制唯一 ID。 */
    /** @param dimensionId 个人重生点的内建或自定义维度，远端玩家需要完成维度目录同步。 */
    /** @param position 原生整数坐标，x/z ±30000000，y 为 signed int32，负 y 保留原生无个人重生点语义；另拒绝预加载半径计算的实际溢出。 */
    /** @param options 调用选项，不取消已入队写入。 */
    /** @throws PLAYER_SPAWN_SYNC_UNAVAILABLE、BLOCK_POSITION_OUT_OF_RANGE 或玩家/维度/身份/gate 错误。 */
    setRespawnPoint(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerRespawnPointMutationResult>;
    /** 读取玩家物品使用状态。using=false 时 item 为 null 且时长字段均为 0。 */
    /** @side both。客户端只读取当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getItemUseStatus(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerItemUseStatusSnapshot>;
    /** 停止服务端玩家当前原生使用会话；不调用 release/complete，不射箭或完成消耗，保留原生地图 aux 回写。idle 可成功且 stopped=false。 */
    /** @side server。需要 world.write。player.itemUse.stop.before/after 广播给全部模组；before 可取消，20 个游戏 tick 超时默认拒绝。恢复时复核世界、玩家身份/连接/维度、会话代数、物品与热栏；自然倒计时允许继续。 */
    /** @param worldId 已连接的目标世界标识。 */
    /** @param playerId 必填非空玩家名或十进制 EntityUniqueID。 */
    /** @param options 必含玩家当前 dimensionId：overworld 或 nether；兼容接收 signal/timeoutMs 但不会取消/中断入队操作，其他字段拒绝。 */
    /** @throws INVALID_PLAYER_WRITE_REQUEST 参数错误；DIMENSION_NOT_FOUND 维度无效；PLAYER_NOT_FOUND、PLAYER_TARGET_CHANGED、PLAYER_DIMENSION_MISMATCH、PLAYER_NOT_AVAILABLE 玩家不可用；ITEM_SNAPSHOT_UNAVAILABLE 物品快照错误；HOST_STATE_INCONSISTENT 使用状态不一致；EVENT_GATE_STATE_CHANGED 会话/物品/热栏已改变；通用 EVENT_GATE_* 为取消、超时或代数失效。 */
    stopUsingItem(worldId: WorldId, playerId: PlayerId, options: PlayerStopUsingItemOptions): Promise<PlayerStopUsingItemResult>;
    /** 经 GameMode::releaseUsingItem 释放原生当前使用物品，保留创造模式 aux 保护及物品原生回调；蓄力弓可能发射。 */
    /** @side server。需要 world.write，触发 player.itemUse.release.before/after；20 游戏 tick 超时拒绝。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 非空玩家名或十进制唯一 ID。 */
    /** @param options 必须包含玩家当前 dimensionId；signal/timeoutMs 兼容接收但不中断入队操作，未知字段拒绝。 */
    /** @throws GAME_MODE_NOT_AVAILABLE、PLAYER_EQUIPMENT_SYNC_UNAVAILABLE、INVENTORY_HOTBAR_MAPPING_INVALID 或原生会话/玩家/gate 错误。 */
    releaseUsingItem(worldId: WorldId, playerId: PlayerId, options: PlayerReleaseUsingItemOptions): Promise<PlayerReleaseUsingItemResult>;
    /** 读取当前容器模型或协商工作台会话。活动工作台返回 workbenchSessionId、workbenchPosition 和 containerType=1。 */
    /** @side both。客户端仅允许当前本地玩家。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项，普通宿主请求不支持 signal/timeoutMs 中断已入队操作。 */
    getOpenContainer(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerOpenContainerSnapshot>;
    /** 直接调用 Player::canOpenContainerScreen() 原生判定，保留骑乘驯服 Equine 和 containerManager 条件。 */
    /** @side both。需要 world.read；客户端只允许本地玩家。不要从 getOpenContainer 结果反推此谓词。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 玩家名或十进制唯一 ID；可选时省略或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canOpenContainerScreen(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerCanOpenContainerScreenSnapshot>;
    /** 读取玩家个人与全局权限等级的原始数值。客户端只允许本地玩家。 */
    /** @side both。需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家标识。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项。 */
    getPermissions(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPermissionsSnapshot>;
    /** 读取当前玩家的六项能力标志值副本，可通过 setAbilities 修改。 */
    /** @side both。客户端只读取当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 的本地玩家。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getAbilities(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAbilitiesSnapshot>;
    /** 增加玩家经验。值在游戏线程校验范围并异步执行。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param amount 要增加的非负经验点数，最大为 1000000。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    addExperience(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 增加或扣除玩家经验等级。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param levels 经验等级变化量，范围 -10000 到 10000。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    addLevels(worldId: WorldId, levels: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 精确设置服务端玩家存档中的经验等级和进度，并通知原生属性监听器；不模拟拾取经验，也不修改分数。 */
    /** @side server。需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param level 经验等级整数，范围 0..24791。 */
    /** @param progress 当前等级进度，有限浮点数，范围 [0, 1)。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串；省略/null/空字符串使用本地玩家。 */
    /** @param options 所有已加载模组可取消 player.experience.set.before；20 个游戏 tick 超时拒绝。 */
    setExperience(worldId: WorldId, level: number, progress: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperienceMutationResult>;
    /** 设置玩家经验拾取延迟，0 立即解除冷却。该字段随玩家实际 tick 递减，保持临时运行期状态。 */
    /** @side server。需要 world.write，允许真实自然递减，其他冷却改值、等级重置或重载使旧请求失效。 */
    /** @param worldId 目标世界标识。 */
    /** @param ticks 非负整数，范围 0..2147483647。 */
    /** @param playerId 玩家标识；省略/null/空字符串使用本地玩家。 */
    /** @param options 所有已加载模组可取消 player.experience.pickupDelay.set.before，提交时复核原玩家、维度、区块、连接及计时变更代数，20 游戏 tick 超时拒绝。 */
    setXpTakeDelay(worldId: WorldId, ticks: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerExperiencePickupDelayResult>;
    /** 设置玩家整数生命值。最大值由目标玩家当前 maxHealth 决定。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param health 目标生命值整数，范围 0 到该玩家的最大生命值。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    setHealth(worldId: WorldId, health: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHealthSetResult>;
    /** 调用原版 Player::heal 治疗玩家。原生无敌、冷却或已满血规则可能使 health 不变。 */
    /** @side server。仅服务端写入，目标需存活并保持同一连接。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param amount 治疗量整数，范围 1..1000000。 */
    /** @param playerId 玩家名或 EntityUniqueID，省略/null/空字符串使用本地玩家。 */
    /** @param options before 可取消，提交时复核完整生命/吸收属性、装备、效果与伤害代数及原玩家和区块，允许实际效果和冷却自然倒计时。 */
    heal(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDamageMutationResult>;
    /** 调用原版 Player::hurt(EntityDamageSource(cause), amount)。cause 仅指定伤害来源类别，不包含攻击者。 */
    /** @side server。仅服务端写入，目标需存活并保持同一连接。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param amount 伤害量整数，范围 1..1000000。 */
    /** @param cause 原版原因代码，默认 0 Generic；13 未定义，其余 0..19 可用。 */
    /** @param playerId 玩家名或 EntityUniqueID，省略/null/空字符串使用本地玩家。 */
    /** @param options before 可取消，复核完整伤害相关旧态、原玩家和区块，以及睡眠床和起身位置，允许实际效果和冷却自然倒计时。 */
    hurt(worldId: WorldId, amount: number, cause?: PlayerDamageCause, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDamageMutationResult>;
    /** 设置玩家游戏类型。0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer。 */
    /** @side both。服务端可指定玩家；客户端只允许当前本地玩家。服务端同步 SetPlayerGameTypePacket。 */
    /** @permission 需要 world.write。trial 模式玩家拒绝修改。 */
    /** @param worldId 目标世界标识。 */
    /** @param gameType 目标游戏类型，限定为 0、1、2 或 3。 */
    /** @param playerId 服务端目标玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项。before gate 可由任一已加载模组取消，普通 signal/timeoutMs 不取消已入队请求。 */
    setGameType(worldId: WorldId, gameType: PlayerGameType, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGameTypeMutationResult>;
    /** 唤醒正在睡觉的玩家并执行原版起床逻辑。 */
    /** @side server。客户端调用返回 SERVER_ONLY_API。成功调用 stopSleepInBed 并由服务端发送 AnimatePacket。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 调用选项。所有已加载模组都可观察并取消 player.sleep.wake.before，普通 signal/timeoutMs 不取消已入队请求。 */
    wake(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerWakeMutationResult>;
    /** 请求关闭玩家当前原生容器或协商工作台会话。工作台关闭门禁绑定原会话 ID。 */
    /** @side server。远程 ServerPlayer 立即关闭模型并发送关闭包，本地 UI 可能在回执后收尾。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家标识，省略、空字符串或 null 使用本地玩家。 */
    /** @param options 所有已加载模组都可观察并取消 player.container.close.before，20 个游戏 tick 超时默认拒绝。 */
    closeContainer(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerContainerCloseResult>;
    /** 请求打开目标玩家当前维度指定位置的原生容器。本地玩家与已协商扩展自定义容器能力的远程玩家可打开具有正整数原生槽位数的自定义容器。容量使用 int 表示并受可用内存约束；远程未支持该能力时返回 PLAYER_CONTAINER_PROTOCOL_UNSUPPORTED。 */
    /** @side server。需要 world.write；目标方块区块必须加载，玩家与方块距离不超过 8 格。 */
    /** @param worldId 目标世界标识。 */
    /** @param position 目标方块整数坐标。支持箱、陷阱箱、熔炉、酿造台、漏斗、发射器、投掷器、铁砧和附魔台。本地主机或协商 AuthoritativeWorkbenchCrafting 的远程玩家可打开工作台。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串；省略/null/空字符串使用本地玩家。 */
    /** @param options 所有已加载模组可取消 player.container.open.before；gate 后会复核玩家、维度、容器世代及方块实体。 */
    openContainerAt(worldId: WorldId, position: Vec3i, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerContainerOpenResult>;
    /** 设置玩家存档中的个人权限等级，不修改 globalLevel。 */
    /** @side server。ServerPlayer::setPermissions 会通过 AdventureSettingsPacket 同步。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param userLevel 个人等级整数，范围 0..3；2 为原版默认等级，3 使原版 super-user 判定成立。 */
    /** @param playerId 玩家标识。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options gate 可由任一已加载模组取消。 */
    setPermissions(worldId: WorldId, userLevel: 0 | 1 | 2 | 3, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerPermissionsMutationResult>;
    /** 设置玩家会话的原生全局权限值。原生存档只持久化个人权限。 */
    /** @side server。需要 world.write，远端 ServerPlayer 实际值变化时走原生同步。 */
    /** @param worldId 当前连接世界标识。 */
    /** @param playerId 显式玩家名或 EntityUniqueID 的十进制字符串。 */
    /** @param globalLevel 原生 GlobalPermissionsLevel 的 signed int32 数值。 */
    /** @param options 兼容调用选项。player.permissions.global.set.before 可取消。 */
    setGlobalPermissions(worldId: WorldId, playerId: PlayerId, globalLevel: number, options?: RequestOptions): Promise<PlayerGlobalPermissionsMutationResult>;
    /** 请求播放原版挥手动作。 */
    /** @side both。客户端只允许本地玩家；服务端会广播给相关观察者。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家标识。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。 */
    swingArm(worldId: WorldId, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSwingArmMutationResult>;
    /** 通过原版规则增加玩家营养和饱和度，不消耗物品。 */
    /** @side server。需要 world.write，目标玩家必须存活；0 nutrition 为 no-op。 */
    /** @param worldId 目标世界标识。 */
    /** @param nutrition 非负 int32 营养值。 */
    /** @param saturationModifier 非负有限倍率，nutrition × 倍率 × 2 不得超出 float 范围。 */
    /** @param playerId 玩家标识。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 事件 gate 可取消，普通 signal/timeoutMs 不会中断已入队请求。 */
    addNutrition(worldId: WorldId, nutrition: number, saturationModifier: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsMutationResult>;
    /** 通过原版逻辑给玩家添加 exhaustion。创造模式由游戏原版忽略，累积阈值由后续 tick 结算。 */
    /** @side server。需要 world.write，目标玩家必须存活。 */
    /** @param worldId 目标世界标识。 */
    /** @param amount 非负有限 float 数值。0 为 no-op。 */
    /** @param playerId 玩家标识。省略、空字符串或 null 使用当前 Level 本地玩家。 */
    /** @param options 事件 gate 可取消，普通 signal/timeoutMs 不会中断已入队请求。 */
    addExhaustion(worldId: WorldId, amount: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerVitalsMutationResult>;
    /** 让玩家在所在维度指定床位开始睡眠。position 可为双格床的头部或脚部坐标。 */
    /** @side server。服务端调用原生 startSleepInBed，成功后占用床并同步玩家睡眠状态。 */
    /** @permission 需要 world.write。trial 模式、无效床或不安全维度会被拒绝。 */
    /** @param worldId 目标世界标识。 */
    /** @param position 玩家当前维度中的床头或床脚方块坐标，x/z ±30000000、y 0..127。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用 Level 本地玩家。 */
    /** @param options 所有已加载模组都可观察并取消 player.sleep.start.before，20 个游戏 tick 超时默认拒绝。 */
    sleepAt(worldId: WorldId, position: Vec3i, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerSleepMutationResult>;
    /** 设置玩家的饥饿、饱和度和消耗量。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param vitals 饥饿、饱和度和 exhaustion 值对象。饥饿、饱和度范围为 0 到 20，exhaustion 范围为 0 到 4。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    setVitals(worldId: WorldId, vitals: PlayerVitalsUpdate, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 给玩家添加状态效果。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param effectId 原版效果整数 ID，或已注册动态效果资源 ID。 */
    /** @param durationTicks 持续 tick 数，范围 1 到 1728000。 */
    /** @param amplifier 效果强度整数，范围 0 到 255。 */
    /** @param showParticles 是否显示效果粒子。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    /** before 捕获 previous 效果、原玩家/连接/区块和定义，复核效果代数与实际 tick，允许自然递减/到期。服务端按合并后强度预检属性，客户端保留本地效果副本行为。 */
    addEffect(worldId: WorldId, effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectMutationResult>;
    /** 移除玩家当前的指定状态效果。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param effectId 原版效果整数 ID，或已注册动态效果资源 ID。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    /** before 后重验原玩家/连接/区块、定义、效果代数和实际 tick，允许缺失或自然到期。服务端移除前复用属性有限值预检，客户端只修改本地玩家副本。 */
    removeEffect(worldId: WorldId, effectId: EffectIdentifier, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerEffectMutationResult>;
    /** 设置玩家的六项公开能力标志。flying 为 true 时 mayfly 必须为 true。 */
    /** @side both。客户端只修改当前连接 Level 的本地玩家状态。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param abilities flying、mayfly、invulnerable、instabuild、noclip、lightning 六个布尔值。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 调用选项。普通宿主写请求入队后不支持取消或超时中断。 */
    setAbilities(worldId: WorldId, abilities: PlayerAbilitiesUpdate, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerAbilitiesMutationResult>;
    /** 整体替换指定槽位的原版/动态附魔列表。数组先完整校验，成功后一次性写回 NBT。 */
    /** @side both。客户端只能修改本地玩家，服务端可以指定玩家。 */
    /** @permission 需要 world.write。会触发 player.item.enchantments.set.before/after。 */
    /** @param worldId 目标世界标识。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。 */
    /** @param slot 背包槽位，允许 0..44。 */
    /** @param enchantments 仅含 { id, level } 的附魔数组，id 为 namespaced string。原版与已注册动态附魔均可读写，不能重复 ID，空数组清除全部附魔。 */
    /** @param options before gate 最多等待 20 个游戏 tick，执行前会复核物品快照。 */
    /** @throws ENCHANTMENTS_UNAVAILABLE、ITEM_NOT_FOUND、ENCHANTMENT_LIST_INVALID、ENCHANTMENT_ENTRY_INVALID、ENCHANT_NOT_FOUND、ENCHANT_DUPLICATE_ID、ENCHANT_LEVEL_OUT_OF_RANGE、ENCHANT_NOT_APPLICABLE、ENCHANT_INCOMPATIBLE、EVENT_GATE_STATE_CHANGED。 */
    /** 托管本地与远程玩家均通过原生 Player 同步背包和手持装备，保留完整物品数据。 */
    setEnchantments(worldId: WorldId, playerId: PlayerId, slot: number, enchantments: readonly PlayerEnchantmentInput[], options?: RequestOptions): Promise<PlayerEnchantmentsMutationResult>;
    /** 选择玩家快捷栏活动槽位；服务端通过 MobEquipmentPacket 同步目标玩家与观察者。 */
    /** @side both。客户端只可修改本地玩家；服务端可指定世界中的玩家。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 目标世界标识。 */
    /** @param slot 快捷栏槽位，必须为 0 到 8 的整数。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options 玩家写入 before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** 服务端支持托管本地和远程玩家，更新目标选择并向观察者同步手持装备。 */
    selectHotbarSlot(worldId: WorldId, slot: number, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerHotbarMutationResult>;
    /** 写入背包快捷栏逻辑槽 0..8 或可见背包物理槽 9..44。当前运行时按 minecraft 命名空间解析原版物品。 */
    /** @side both。客户端只能修改本地玩家；服务端可以指定玩家。 */
    /** @permission 需要 world.write。player.inventory.slot.set.before 可取消，完成后派发 after。 */
    /** @throws INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、NBT_*。 */
    /** @param worldId 目标世界标识。 */
    /** @param slot 背包槽位，允许 0..44。快捷栏 0..8 使用其逻辑映射，9..44 为可见物理槽。 */
    /** @param item 命名空间物品描述；传 null 清空槽位。原版物品使用 minecraft:<物品名>。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** 服务端支持托管本地和远程玩家，原生同步会更新本地背包界面和观察者手持装备。 */
    setInventorySlot(worldId: WorldId, slot: number, item: ItemDescriptor | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerInventorySlotMutationResult>;
    /** 按当前热栏映射解析两个逻辑槽位后交换物品，保留 typed NBT，并同步背包和实际手持装备。 */
    /** @side server。需要 world.write；player.inventory.slots.swap.before/after 可取消，20 游戏 tick 超时拒绝。 */
    /** @param worldId 当前连接的世界标识。 */
    /** @param playerId 非空玩家名或十进制唯一 ID，不能使用本地玩家空占位。 */
    /** @param dimensionId 玩家当前所在的内建或自定义维度。 */
    /** @param firstSlot 第一个逻辑槽，整数 0..44；0..8 通过热栏映射解析，9..44 直接作为物理槽。 */
    /** @param secondSlot 第二个逻辑槽，整数 0..44；解析到相同物理槽或同一物品指针时成功且 changed=false。 */
    /** @param options 仅允许 signal 与有限非负 timeoutMs，兼容接收但不取消已入队操作；未知字段拒绝。 */
    /** @throws PLAYER_USING_ITEM、INVENTORY_HOTBAR_SLOT_UNLINKED、INVENTORY_HOTBAR_MAPPING_INVALID、PLAYER_EQUIPMENT_SYNC_UNAVAILABLE、EVENT_GATE_STATE_CHANGED，以及玩家、维度和 gate 错误。 */
    swapInventorySlots(worldId: WorldId, playerId: PlayerId, dimensionId: DimensionId, firstSlot: number, secondSlot: number, options?: RequestOptions): Promise<PlayerInventorySwapMutationResult>;
    /** 尽可能把物品合并到玩家现有堆叠，再逐堆叠填入可见背包槽。 */
    /** @side both。客户端只能修改本地玩家；服务端可以指定玩家。 */
    /** @permission 需要 world.write。player.inventory.item.give.before 可取消，完成后派发 after。 */
    /** @throws INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、NBT_*。 */
    /** @param worldId 目标世界标识。 */
    /** @param item 命名空间物品描述，count 为请求总数。原版物品使用 minecraft:<物品名>。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** 服务端支持托管本地和远程玩家，并通过 Player 的原生库存和装备同步路径结算。 */
    giveItem(worldId: WorldId, item: GiveItemDescriptor, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerGiveItemMutationResult>;
    /** 替换玩家头盔、胸甲、护腿或靴子槽位。只能放入与目标槽位匹配的可穿戴物品。 */
    /** @side both。客户端只能修改本地玩家；服务端可以指定玩家。 */
    /** @permission 需要 world.write。player.armor.slot.set.before 可取消，完成后派发 after。 */
    /** @throws ARMOR_DATA_UNRESOLVED、ARMOR_SLOT_OUT_OF_RANGE、ITEM_NOT_VALID_FOR_ARMOR_SLOT、INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、NBT_*。 */
    /** @param worldId 目标世界标识。 */
    /** @param slot 护甲槽位，0 为头部、1 为躯干、2 为腿部、3 为脚部。 */
    /** @param item 命名空间物品描述；传 null 清空槽位。物品必须是符合 slot 的护甲。原版物品使用 minecraft:<物品名>。 */
    /** @param playerId 玩家名或 EntityUniqueID 十进制字符串。省略、空字符串或 null 使用本地玩家。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** 服务端支持托管本地和远程玩家，更新目标护甲界面并向观察者发送完整护甲数据。 */
    setArmorSlot(worldId: WorldId, slot: number, item: ItemDescriptor | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerArmorSlotMutationResult>;
    /** 丢弃玩家槽位中的指定数量，成功才减少物品并生成掉落实体。 */
    /** @side server。仅服务端。快捷栏槽 0..8 映射到对应 backing slot，其他槽允许 9..44。 */
    /** @permission 需要 world.write。 */
    /** @param worldId 世界标识。 */
    /** @param slot 快捷栏逻辑槽 0..8 或物理槽 9..44。 */
    /** @param count 正整数 1..255 且不超过该堆叠数量。 */
    /** @param randomly false 按玩家朝向，true 使用随机方向，省略默认 false。 */
    /** @param playerId 玩家标识。省略/null/空字符串使用本地玩家。 */
    /** @param options 可取消的 before gate 最多等待 20 tick。 */
    dropInventoryItem(worldId: WorldId, slot: number, count: number, randomly?: boolean, playerId?: PlayerId | null, options?: RequestOptions): Promise<PlayerDropInventoryItemResult>;
    /** 向玩家发送客户端消息。当前宿主已接入，需要 world.write；客户端只能定位当前连接内可见玩家。 */
    /** @side both。客户端调用不代表远程服务端已接受消息。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家标识，省略时使用本地玩家。 */
    /** @param text 消息文本。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    sendMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<void>;
    /** 把玩家移动到目标位置。当前宿主已接入，需要 world.write；客户端副本变更不代表服务端已提交。 */
    /** @side both。客户端写入只作用于当前连接世界的本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param playerId 玩家标识。 */
    /** @param position 目标位置。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    teleport(worldId: WorldId, playerId: PlayerId | null, position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>;
  }

  /** 游戏指令执行结果。 */
  export interface CommandResult {
    /** 是否执行成功。 */
    readonly success: boolean;
    /** 可显示给玩家的结果文本。 */
    readonly message?: string;
    /** 指令返回数值。 */
    readonly value?: number;
  }

  /** 指令执行上下文。 */
  export interface CommandContext {
    /** 当前世界标识。 */
    readonly worldId: WorldId;
    /** 发起指令的玩家标识，控制台或系统调用可能为空。 */
    readonly playerId?: PlayerId;
    /** 原始命令参数数组，不包含命令名称。省略的可选参数以空字符串占位。 */
    readonly args: readonly string[];
    /** 句柄注销、模组卸载或世界关闭时触发的信号。Handler 应主动检查并停止其异步工作。 */
    readonly signal: ModAbortSignal;
  }

  /** 模组注册指令的描述。 */
  export interface CommandDeclaration {
    /** 指令名称，不含前缀斜线；仅允许 ASCII 字母、数字、下划线、连字符和点，最多 64 字节。 */
    readonly name: string;
    /** 帮助说明，最多 1024 字节。当前 ServerCommandParser 不显示此字段。 */
    readonly description: string;
    /** 预留权限元数据。远程斜杠调用使用原生管理员权限，模组访问 API 的能力由 manifest 控制。 */
    readonly permission?: string;
    /** 旧版 ServerCommandParser 参数语法，仅支持 s（文本）、n（整数）和可选参数分隔符 |，例如 s|nn。 */
    readonly usage?: string;
  }

  /** 注册表写入结果。 */
  export interface RegistryResult {
    /** 是否写入成功。错误响应会通过 Promise 拒绝。 */
    readonly ok: boolean;
    /** find 查询是否命中。注册写入和 get 成功结果通常省略此字段。 */
    readonly found?: boolean;
    /** 注册种类。 */
    readonly kind: string;
    /** 资源标识。 */
    readonly id: string;
    /** 所属模组。 */
    readonly owner: ModId;
    /** 状态修订号。 */
    readonly revision: number;
    /** 成功时返回规范化定义。 */
    readonly definition?: JsonValue;
  }

  /** 注册表批量读取结果。list 返回修订号和当前可见的定义条目，不直接返回数组。 */
  export interface RegistryListResult {
    /** 是否读取成功。错误响应会通过 Promise 拒绝。 */
    readonly ok: boolean;
    /** 传入 kind 时回显筛选类型，省略筛选时不返回。 */
    readonly kind?: string;
    /** 注册表全局修订号，便于调用方检测定义集合是否变化。 */
    readonly revision: number;
    /** 当前模组可见的定义条目。 */
    readonly entries: readonly RegistryListEntry[];
  }

  /** 注册表 list 的单条定义快照。 */
  export interface RegistryListEntry {
    /** 注册种类。 */
    readonly kind: string;
    /** 资源标识。 */
    readonly id: string;
    /** 所属模组。 */
    readonly owner: ModId;
    /** 该定义的状态修订号。 */
    readonly revision: number;
    /** 已解析的 JSON 定义副本。 */
    readonly definition: JsonValue;
  }

  /** 自定义注册类型冻结并物化的结果。materializeCustom 会冻结注册表，返回指定自定义 kind 的定义快照。 */
  export interface RegistryMaterializeResult {
    /** 是否物化成功。错误响应会通过 Promise 拒绝。 */
    readonly ok: true;
    /** 已冻结并物化的自定义类型名。 */
    readonly kind: string;
    /** 该类型已进入冻结状态。 */
    readonly frozen: true;
    /** 注册表全局修订号。 */
    readonly revision: number;
    /** 物化时可见的定义条目。 */
    readonly entries: readonly RegistryListEntry[];
  }

  /** Node 回调登记句柄。id 是当前 Node callback ID，宿主另分配 registration ID 并由句柄内部保留。 */
  export interface RegistrationHandle {
    /** 当前 Node 运行时的 callback ID 字符串；不等于宿主 registration ID。 */
    readonly id: string;
    /** 已注册命令名称。 */
    readonly name: string;
    /** 宿主注册完成时 resolve undefined；同名、世界或参数错误时以对应宿主错误拒绝。 */
    readonly ready: Promise<void>;
    /** 注册是否仍然有效。 */
    readonly active: boolean;
    /** 幂等注销。提交时立即撤销回调身份，尚未安装的登记无法在卸载后写入指令表；已安装指令按原注册实例移除。等待中的调用以 COMMAND_UNREGISTERED 完成，模组卸载和首入口失败自动注销。 */
    unregister(): Promise<void>;
  }

  /** 指令执行和注册 API。注册回调异步排回 Node 线程并可并发执行。普通请求 signal/timeoutMs 不会中断已入队操作。 */
  export interface GameCommandApi {
    /** @side server。客户端直接调用返回 SERVER_ONLY_API。 */
    /** 执行服务端已安装的模组指令。需要 command.execute。 */
    /** @param worldId 世界标识。 */
    /** @param command 不含前缀斜线的指令文本。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    execute(worldId: WorldId, command: string, options?: RequestOptions): Promise<CommandResult>;
    /** @side server。客户端直接调用返回 SERVER_ONLY_API。 */
    /** 注册模组指令并立即返回本地句柄。宿主注册结果通过 handle.ready 异步通知；内置或其他模组已有同名指令时 ready 以 COMMAND_NAME_TAKEN 拒绝。 */
    /** @param declaration 指令名称、说明和权限声明。 */
    /** @param handler 指令回调，可异步等待其他 API。返回对象必须包含 boolean success；message 必须是 string，value 必须是有限数值，序列化结果上限 65536 UTF-8 字节。 */
    /** @param context 执行指令时提供的世界、发起玩家（可能省略）、原始字符串参数和取消信号。参数类型不匹配时 execute 返回 success=false 的 CommandResult，不会调用 handler。 */
    /** @param options signal 可在宿主注册前后自动触发注销。priority/concurrency 在当前指令路由中不使用。 */
    register(
      declaration: CommandDeclaration,
      handler: (context: CommandContext) => CommandResult | Promise<CommandResult>,
      options?: ListenerOptions
    ): RegistrationHandle;
  }

  /** 方块实体的只读数据副本。 */
  export interface BlockEntitySnapshot {
    /** 成功响应标志。宿主错误通过 Promise 拒绝。 */
    readonly ok?: boolean;
    /** 扩展兼容标识。原生实例比较使用 blockEntityId 与 chunkInstanceId。 */
    readonly id?: BlockEntityId;
    /** 当前原生方块实体实例标识。十进制字符串，事务比较时须原样回传。 */
    readonly blockEntityId: string;
    /** 当前驻留区块实例标识。卸载并重新载入后改变，事务比较时须原样回传。 */
    readonly chunkInstanceId: string;
    /** 世界标识。 */
    readonly worldId: WorldId;
    /** 方块实体所在维度。 */
    readonly dimensionId: DimensionId;
    /** 方块坐标。 */
    readonly position: Vec3i;
    /** 原版方块实体名称或自定义类型的命名空间 ID。 */
    readonly type: string;
    /** JSON 兼容的数据副本。自定义状态使用 typed NBT，并可附带原生容器槽位。 */
    readonly data: Readonly<Record<string, JsonValue>> & {
      /** 自定义方块实体提供。false 表示历史 CustomState 与当前定义不兼容，原始 NBT 仍完整保存在存档中，此时省略 customState 并拒绝覆盖。 */
      readonly customStateAvailable?: boolean;
      /** 原生 Container 方块实体提供。false 表示历史 Items 与当前物品注册或槽布局不兼容，原始列表保留，容器访问与自动化暂停。 */
      readonly itemsAvailable?: boolean;
      /** 展示框提供。false 表示独立 Item 或附属资料尚未解析，原始 NBT 保留且拒绝替换/旋转。 */
      readonly itemAvailable?: boolean;
      /** 自定义方块实体提供。true 表示已声明且完整恢复的容器可用；false 时省略 container，历史未解析物品仍保存在原始 NBT 中。 */
      readonly containerAvailable?: boolean;
      readonly customState?: BlockEntityCustomState;
      readonly container?: BlockEntityContainerSnapshot;
    };
    /** 当前 MCPE 0.15.10 可写的移动状态。 */
    readonly isMovable?: boolean;
    /** 宿主状态修订号。 */
    readonly revision: number;
  }

  /** 当前宿主支持的方块实体更新字段。快照 data 是 NBT 值副本，本更新 data 是 MCPE 方块实体整数数据字段。 */
  export interface BlockEntityUpdate {
    /** 是否允许活塞等游戏机制移动该方块实体。 */
    readonly isMovable?: boolean;
    /** 方块实体原始整数数据字段。必须为有符号 32 位整数。 */
    readonly data?: number;
    /** @side server。完整替换自定义状态，字段及 NBT 类型必须与已登记的定义一致。历史状态未解析时返回 BLOCK_ENTITY_CUSTOM_STATE_UNRESOLVED。 */
    readonly customState?: BlockEntityCustomState;
    /** @side server。只替换列出的槽位，整批通过验证后才写入。历史库存未解析时返回 BLOCK_ENTITY_CONTAINER_UNRESOLVED，原始 Items 不被覆盖。 */
    readonly containerSlots?: readonly BlockEntityContainerSlotUpdate[];
  }

  /** 自定义方块实体可读且同步到客户端的 typed NBT compound。 */
  export type BlockEntityCustomState = ItemUserData;

  /** 自定义方块实体原生容器的槽位副本。 */
  export interface BlockEntityContainerSnapshot {
    /** 原生容器容量，为 int 可表示的正整数。远程交互由服务端确认槽位和转移结果。 */
    readonly size: number;
    /** 下标即 0 起始的槽位号。空槽为 null。 */
    readonly slots: readonly (ItemSnapshot | null)[];
  }

  export interface BlockEntityContainerSlotUpdate {
    /** 0 到容器容量减一。单次请求内每个槽位只能出现一次。 */
    readonly slot: number;
    /** 物品命名空间 ID、数量、aux 与可选 typed NBT。null 清空槽位。 */
    readonly item: ItemDescriptor | null;
  }

  /** 门禁中被冻结的写入字段副本。容器列表只含本次涉及的槽位。 */
  export interface BlockEntityWriteFields {
    readonly isMovable?: boolean;
    readonly data?: number;
    readonly customState?: BlockEntityCustomState;
    readonly containerSlots?: readonly { readonly slot: number; readonly item: ItemSnapshot | null }[];
  }

  export interface BlockEntitySetBeforePayload {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly sourceModId: ModId;
    readonly blockId: BlockIdentifier;
    readonly blockData: number;
    readonly blockEntityId: string;
    readonly blockEntityType: string;
    readonly executedOn: "server";
    readonly authoritative: true;
    readonly previous: BlockEntityWriteFields;
    readonly requested: BlockEntityWriteFields;
  }

  export interface BlockEntitySetAfterPayload extends BlockEntitySetBeforePayload {
    readonly accepted: boolean;
    /** 提交成功时记录实际写入的字段。 */
    readonly current?: BlockEntityWriteFields;
    readonly reason?: string;
  }

  /** 一次方块实体事务所依赖的完整旧值。 */
  export interface BlockEntityTransactionExpected {
    /** 从 BlockEntitySnapshot.blockEntityId 取得的实例字符串。 */
    readonly blockEntityId: string;
    /** 从 BlockEntitySnapshot.chunkInstanceId 取得的区块实例字符串。 */
    readonly chunkInstanceId: string;
    /** 从快照原样取得的原版或自定义方块实体类型。 */
    readonly type: string;
    /** 快照 data.container.slots 的完整数组。无容器时使用空数组。 */
    readonly slots: readonly (ItemSnapshot | null)[];
    /** 本次写 customState 时必须提供完整旧 typed NBT compound。提供后即参与比较。 */
    readonly customState?: BlockEntityCustomState;
  }

  /** 同一世界中的一个事务目标。同一维度和坐标只能列出一次。 */
  export interface BlockEntityTransactionChange {
    /** 显式目标维度，支持 overworld、nether 与已创建的自定义维度。 */
    readonly dimensionId: DimensionId;
    /** 整数方块坐标，x/z 范围 ±30000000，y 为 0..127。 */
    readonly position: Vec3i;
    /** 调用前读取的完整旧库存、实例和可选旧状态。门禁结束后再次比较。 */
    readonly expected: BlockEntityTransactionExpected;
    /** 本次要替换的物理槽位，null 清空槽位。全部目标验证成功后整批写入。 */
    readonly containerSlots?: readonly BlockEntityContainerSlotUpdate[];
    /** 完整替换自定义状态，NBT 类型与结构须符合已登记的定义。 */
    readonly customState?: BlockEntityCustomState;
  }

  export interface BlockEntityTransactionBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly changes: readonly BlockEntityTransactionChange[];
    /** 第三个参数中的同批玩家和普通方块更新。 */
    readonly effects?: BlockEntityTransactionOptions;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface BlockEntityTransactionAfterPayload extends Partial<BlockEntityTransactionBeforePayload> {
    readonly accepted: boolean;
    /** 成功时与输入 changes 顺序相同的原生提交后快照。 */
    readonly current?: readonly BlockEntitySnapshot[];
    readonly reason?: string;
  }

  /** 与方块实体状态同时提交的玩家物理槽位。 */
  export interface BlockEntityTransactionPlayerChange {
    /** 认证玩家名或实体唯一标识，须为当前世界在线玩家。 */
    readonly playerId: PlayerId;
    readonly dimensionId: DimensionId;
    /** 省略或 inventory 使用背包，armor 使用原生护甲槽。 */
    readonly container?: "inventory" | "armor";
    /** inventory 为 0..44 的逻辑库存槽，快捷栏按链接定位。armor 为 0..3。 */
    readonly slot: number;
    readonly expected: {
      /** inventory 必须提供当前选中快捷栏位置，armor 可省略。 */
      readonly selectedSlot?: number;
      /** 可选的选中快捷栏所链接的真实背包槽。提供时拒绝等待期间的热栏重新映射。 */
      readonly selectedInventorySlot?: number;
      /** 该物理槽的完整旧物品快照，空槽为 null。 */
      readonly item: ItemSnapshot | null;
      /** 可选的玩家实例标识，提供后须与游戏线程实例匹配。 */
      readonly instanceId?: string;
    };
    /** 替换物品描述，null 清空槽位。 */
    readonly item: ItemDescriptor | null;
  }

  /** 与方块实体、玩家槽位共同提交的普通方块替换。 */
  export interface BlockEntityTransactionBlockChange {
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** 旧规范方块 ID 和 aux，提交前复核实例及相同旧值。 */
    readonly expected: { readonly id: BlockIdentifier; readonly aux: number };
    /** 新规范方块 ID 和 aux。目标须没有方块实体。同值只校验旧方块。 */
    readonly block: { readonly id: BlockIdentifier; readonly aux: number };
    /** 显式销毁源方块实体及库存。需要 expectedBlockEntity，无自动掉落。 */
    readonly destroyBlockEntity?: boolean;
    /** 源实体的完整身份、库存和现有 customState，须逐字段原样回传。null 校验该位置没有方块实体。 */
    readonly expectedBlockEntity?: BlockEntityTransactionExpected | null;
  }

  /** 只列出需要改变或限定的世界坐标轴。 */
  export interface BlockEntityTransactionMotionAxes {
    readonly x?: number;
    readonly y?: number;
    readonly z?: number;
  }

  /** 门禁前后分别用当时原生速度准备，最终计算结果与扣料共同提交。 */
  export interface BlockEntityTransactionMotion {
    /** 运算顺序为 set、add、normalizeHorizontal、min/max。未指定的轴保留最新原生值。 */
    readonly set?: BlockEntityTransactionMotionAxes;
    readonly add?: BlockEntityTransactionMotionAxes;
    readonly min?: BlockEntityTransactionMotionAxes;
    readonly max?: BlockEntityTransactionMotionAxes;
    readonly normalizeHorizontal?: {
      readonly speed: number;
      /** 最新水平速度须严格大于此值，默认 0。条件不满足则拒绝整批并保留电量。 */
      readonly minSpeed?: number;
    };
    /** 对操作前的最新原生速度检查闭区间，失败时整个事务不扣料。 */
    readonly when?: {
      readonly min?: BlockEntityTransactionMotionAxes;
      readonly max?: BlockEntityTransactionMotionAxes;
    };
  }

  export interface BlockEntityTransactionEntityRange {
    readonly center: Vec3;
    readonly radius: number;
    /** true 只比较 x/z 距离，省略时比较三维距离。 */
    readonly horizontal?: boolean;
  }

  /** 同一原子批次中的既有实体旧值与写入。位置直接使用 EntitySnapshot.position 坐标。 */
  export interface BlockEntityTransactionEntityChange {
    readonly entityId: EntityId;
    readonly dimensionId: DimensionId;
    readonly expected: {
      /** 必填的原生实体实例身份，防实体 ID 重用。 */
      readonly entityInstanceId: string;
      readonly type?: string;
      /** 显式提供的字段保持精确比较，也可仅提供旧值作读依赖。 */
      readonly health?: number;
      readonly position?: Vec3;
      readonly velocity?: Vec3;
      /** x 为 pitch，y 为 yaw，z 必须为 0。 */
      readonly rotation?: Vec3;
      readonly fireTicks?: number;
      readonly item?: ItemSnapshot | null;
    };
    /** 0..原生生命上限的绝对生命值，归零触发原生死亡、掉落及玩家死亡流程。 */
    readonly health?: number;
    /** 同维度传送，目标区块须已加载且可写。需 expected.position 或 within 来源条件。 */
    readonly position?: Vec3;
    /** 三轴各为 -10..10。 */
    readonly velocity?: Vec3;
    /** 使用最新原生速度的声明式运算，与绝对 velocity 互斥。未提供 expected.velocity 时不比较自然变化的旧速度。 */
    readonly motion?: BlockEntityTransactionMotion;
    /** 门禁前后均复核实体仍在作用范围内，可单独作为读取守卫。 */
    readonly within?: BlockEntityTransactionEntityRange;
    readonly rotation?: Vec3;
    /** 大于等于 0 的整数燃烧 tick。 */
    readonly fireTicks?: number;
    /** 最新原生状态上执行绝对点燃，无需旧 tick。与 fireTicks 互斥，0 熄火。 */
    readonly igniteTicks?: number;
    /** 仅 ItemEntity 可写。null 等同删除掉落物。保留完整 typed NBT。 */
    readonly item?: ItemDescriptor | null;
    /** 删除非玩家实体。掉落物须同时提供 expected.item，与其他变更字段互斥。 */
    readonly remove?: boolean;
  }

  export interface BlockEntityTransactionSpawn {
    /** 原版或已注册的 namespaced 实体类型。支持真实 Arrow 等非 Mob 工厂类型。 */
    readonly type: string;
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly rotation?: Vec3;
    readonly velocity?: Vec3;
    readonly nameTag?: string;
    readonly persistent?: boolean;
    readonly health?: number;
    /** 原生持久实体标签，在加入世界之前安装。 */
    readonly tags?: readonly string[];
  }

  export interface BlockEntityTransactionDrop {
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly item: ItemDescriptor;
    readonly pickupDelayTicks?: number;
    readonly lifetimeTicks?: number;
    readonly velocity?: Vec3;
  }

  /** 核心值完整提交后执行原生 Explosion 的破坏、伤害、掉落、声音与网络同步。 */
  export interface BlockEntityTransactionExplosion {
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    /** 有限正数，且须能被原生浮点射线步进及整数伤害表示。 */
    readonly radius: number;
    readonly fire?: boolean;
  }

  export interface BlockEntityTransactionSpawnReceipt {
    readonly entityId: EntityId;
    readonly entityInstanceId: string;
    readonly type: string;
    readonly dimensionId: DimensionId;
    readonly position: Vec3;
    readonly velocity: Vec3;
  }

  export interface BlockEntityTransactionResult {
    readonly blockEntities: readonly BlockEntitySnapshot[];
    readonly effects: {
      readonly spawns: readonly BlockEntityTransactionSpawnReceipt[];
      readonly drops: readonly BlockEntityTransactionSpawnReceipt[];
      readonly explosions: readonly {
        readonly executed: boolean;
        readonly affectedBlockCount: number;
      }[];
    };
  }

  export interface BlockEntityTransactionOptions {
    /** 参与同一事务的玩家物理槽位更新。 */
    readonly players?: readonly BlockEntityTransactionPlayerChange[];
    /** 只读玩家和真实原生菜单守卫，门禁结束后再次校验，失败时整批不写入。 */
    readonly playerGuards?: readonly BlockEntityTransactionPlayerGuard[];
    /** 同批方块旧态校验或替换。销毁源方块实体须显式提供完整旧态。 */
    readonly blocks?: readonly BlockEntityTransactionBlockChange[];
    readonly entities?: readonly BlockEntityTransactionEntityChange[];
    readonly spawns?: readonly BlockEntityTransactionSpawn[];
    readonly drops?: readonly BlockEntityTransactionDrop[];
    readonly explosions?: readonly BlockEntityTransactionExplosion[];
    /** true 时返回生成实体身份及爆炸执行回执，省略时保持原快照数组返回值。 */
    readonly returnEffects?: boolean;
  }

  export interface BlockEntityTransactionPlayerGuard {
    readonly playerId: PlayerId;
    readonly dimensionId: DimensionId;
    readonly expected: {
      readonly entityInstanceId: string;
      readonly containerGeneration: string;
    };
    /** 提供后必须匹配真实 BlockEntityContainerMenu 目标，且菜单自身的 BE、区块、玩家和距离会话有效。 */
    readonly containerPosition?: Vec3i;
    /** 用最新原生玩家位置检查来源范围。 */
    readonly within?: BlockEntityTransactionEntityRange;
  }

  /** 当前模组独有的方块实体 NBT compound。值使用可逆 typed NBT envelope。 */
  export type BlockEntityModData = ItemUserData;

  /** 替换模组私有方块实体数据后的结果。 */
  export interface BlockEntityModDataMutationResult {
    readonly accepted: boolean;
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    readonly executedOn: "server" | "client";
    readonly authoritative: boolean;
    readonly tick?: number;
    readonly revision?: number;
    readonly current?: BlockEntityModData;
    readonly data?: BlockEntityModData;
  }

  /** 方块实体数据 API。普通请求的 signal/timeoutMs 当前不取消已入队操作。 */
  export interface BlockEntityApi {
    /**
     * @side server。需要 world.write。比较所有目标的完整旧库存、实例及可选状态，原子提交槽位与机器状态。
     * @param worldId 当前活动世界标识，所有 changes 必须属于此世界。
     * @param changes 事务列表。expected 从 get 的快照取得，禁止重复目标和重复物理槽位。仅提交 effects 时可为空。
     * @param options 同批玩家库存、护甲、方块及实体操作。统一门禁前后比较旧值。实体先构造，预留所有权后再提交物品与状态，最后执行原生通知和爆炸。
     * @returns 与 changes 顺序一致的整批提交快照，记录原生通知前的结果。邻接回调可能随后移除已失去支撑的方块。冲突、取消、超时和旧世界以 Promise 拒绝。
     * @throws BLOCK_ENTITY_TRANSACTION_CONFLICT 目标实例、区块实例、类型、完整库存或指定旧状态改变。
     * @example
     * const old = await Game.blockEntity.get(worldId, "overworld", position);
     * const result = await Game.blockEntity.transaction(worldId, [{
     *   dimensionId: "overworld", position,
     *   expected: { blockEntityId: old.blockEntityId, chunkInstanceId: old.chunkInstanceId,
     *     type: old.type, slots: old.data.container?.slots ?? [] },
     *   containerSlots: [{ slot: 0, item: null }]
     * }]);
     */
    transaction(worldId: WorldId, changes: readonly BlockEntityTransactionChange[], options: BlockEntityTransactionOptions & { readonly returnEffects: true }): Promise<BlockEntityTransactionResult>;
    /**
     * @param worldId 当前活动世界标识。
     * @param changes 包含完整旧态的方块实体事务条目。
     * @param options 同批原生效果，returnEffects 省略或为 false 时返回方块实体数组。
     */
    transaction(worldId: WorldId, changes: readonly BlockEntityTransactionChange[], options?: BlockEntityTransactionOptions & { readonly returnEffects?: false }): Promise<readonly BlockEntitySnapshot[]>;
    /**
     * @param worldId 当前活动世界标识。
     * @param changes 包含完整旧态的方块实体事务条目。
     * @param options 动态 returnEffects 的效果配置，调用方据配置判断返回结构。
     */
    transaction(worldId: WorldId, changes: readonly BlockEntityTransactionChange[], options: BlockEntityTransactionOptions): Promise<readonly BlockEntitySnapshot[] | BlockEntityTransactionResult>;
    /** @side both。客户端读取只针对当前连接世界的可见快照。 */
    /** 读取方块实体数据。当前宿主已接入，需要 world.read。 */
    /** @param worldId 世界标识。 */
    /** @param dimensionId 目标维度标识，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockEntitySnapshot>;
    /** 更新方块实体允许的数据字段并返回快照，需要 world.write。写入 customState 或 containerSlots 会触发服务端 blockEntity.set.before/after。 */
    /** @side both。客户端写入只作用于当前连接世界的本地副本。 */
    /** @param worldId 世界标识。 */
    /** @param dimensionId 目标维度标识，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param data 可写的 isMovable 布尔值与 data 有符号 32 位整数。服务端另支持完整 typed customState 和指定 containerSlots，提交前复核实体与旧值。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    set(
      worldId: WorldId,
      dimensionId: DimensionId,
      position: Vec3i,
      data: BlockEntityUpdate,
      options?: RequestOptions
    ): Promise<BlockEntitySnapshot>;
    /** 读取只属于当前模组的 ModData 子 compound，不返回其他模组的私有值。 */
    /** @side both。客户端读取当前连接 Level 的本地副本。 */
    /** @permission 需要 world.read。 */
    /** @param worldId 世界标识。 */
    /** @param dimensionId 方块实体所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项。普通请求入队后不支持 signal/timeoutMs 中断。 */
    getModData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockEntityModData>;
    /** 完整替换当前模组的 ModData 子 compound，不修改其他模组的数据；传空 compound 清除此模组的数据。 */
    /** @side both。需要 world.write。客户端只更新本地副本，服务端成功后同步完整 BlockEntityDataPacket。 */
    /** @param worldId 世界标识。 */
    /** @param dimensionId 方块实体所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param data 根 type 必须为 compound 的 typed NBT envelope。所有已加载模组均可观察并取消 blockEntity.modData.set.before。 */
    /** @param options 调用选项。before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    setModData(worldId: WorldId, dimensionId: DimensionId, position: Vec3i, data: BlockEntityModData, options?: RequestOptions): Promise<BlockEntityModDataMutationResult>;
  }

  /** 注册表状态记录的描述。当前接口只登记定义状态，不保证生成 MCPE 内容。 */
  export interface RegistryDefinition {
    /** 注册资源标识。 */
    readonly id: string;
    /** 显示名称。 */
    readonly name?: string;
    /** JSON 兼容定义数据。 */
    readonly data?: Readonly<Record<string, JsonValue>>;
  }

  /** 当前 MobFactory 的 36 种非玩家原生基础类型，复用 EntityType 名称映射。复合名称同时接受原生紧凑拼写和下划线别名。 */
  export type EntityRegistryBase =
    | "minecraft:chicken" | "minecraft:cow" | "minecraft:mushroomcow" | "minecraft:mushroom_cow"
    | "minecraft:pig" | "minecraft:sheep" | "minecraft:wolf" | "minecraft:ocelot" | "minecraft:bat" | "minecraft:rabbit"
    | "minecraft:horse" | "minecraft:donkey" | "minecraft:mule"
    | "minecraft:skeletonhorse" | "minecraft:skeleton_horse" | "minecraft:zombiehorse" | "minecraft:zombie_horse"
    | "minecraft:squid" | "minecraft:villager" | "minecraft:irongolem" | "minecraft:iron_golem"
    | "minecraft:snowgolem" | "minecraft:snow_golem" | "minecraft:creeper" | "minecraft:zombie" | "minecraft:husk"
    | "minecraft:zombievillager" | "minecraft:zombie_villager" | "minecraft:skeleton"
    | "minecraft:witherskeleton" | "minecraft:wither_skeleton" | "minecraft:stray" | "minecraft:spider"
    | "minecraft:cavespider" | "minecraft:cave_spider" | "minecraft:slime" | "minecraft:enderman"
    | "minecraft:pigzombie" | "minecraft:pig_zombie" | "minecraft:silverfish"
    | "minecraft:lavaslime" | "minecraft:lava_slime" | "minecraft:ghast" | "minecraft:blaze" | "minecraft:witch"
    | "minecraft:tripodcamera" | "minecraft:tripod_camera" | "minecraft:camera";

  /** 注册可通过 Game.entity.spawn 创建的自定义实体。原生基础类型提供自身行为、碰撞与渲染。 */
  export interface EntityRegistryDefinition {
    readonly id: ItemIdentifier;
    /** 可选的初始原生名称标签，UTF-8 最多 256 字节。 */
    readonly name?: string;
    readonly data: {
      /** 原生基础类型。支持当前 factory 的全部非玩家 Mob，包括村民、末影人、马/僵尸/骷髅变体和相机。生成、存档与网络保留具体基础类型，同时保存此定义的命名空间 ID。 */
      readonly base: EntityRegistryBase;
      /** 初始与最大生命值，整数 1..1024。省略时使用原生值。 */
      readonly maxHealth?: number;
      /** 新实例入场前的权威属性初值，键为精确原生属性名或已登记的自定义属性 ID。自定义属性须先登记，生成时已物化，引用后会附加至新实例。仅影响新生成，NBT 恢复沿已保存值。原生属性按原 clientSyncable 仅同步 Current/range，完整 Base 以服务端存档为准；自定义属性沿已协商扩展包同步 defaults/values。与 maxHealth 同时配置 generic.health 返回 ENTITY_INVALID_DEFINITION。 */
      readonly initialAttributes?: Readonly<Record<string, EntityInitialAttributeDefinition>>;
      /** true 启用原生持久化标志，省略或 false 时沿用原生规则。 */
      readonly persistent?: boolean;
      /** true 时跳过原生物种 AI、重力与自主移动，服务端逐 tick 仅按当前 motion 调用碰撞移动。生命、攻击、伤害、网络身份和存档继续由原生实体持有。此标志与碰撞尺寸同步至客户端并保存到实体 NBT。 */
      readonly scriptControlled?: boolean;
      /** 可选的有限正 float 碰撞尺寸。省略时沿用基础实体尺寸，原生射线选取使用该碰撞盒。 */
      readonly collision?: { readonly width: number; readonly height: number };
      /** 由客户端根据自定义实体 ID、基础类型和活动资源包应用。 */
      readonly appearance?: EntityAppearanceDefinition;
    };
  }

  /** 自定义实体新生成时的属性初值，按完整列表预检后赋值。 */
  export interface EntityInitialAttributeDefinition {
    /** 有限 float，写原生 default[2]，保留原生 min/max。须处于该实例原默认范围内，按已有 modifier 预览实际范围和计算结果。 */
    readonly base: number;
    /** 可选初始 current[2]。有限且位于 modifier 后实际范围内。省略时使用新 base 和已有 modifier 的计算结果。 */
    readonly current?: number;
  }

  export interface EntityAppearanceDefinition {
    /** 活动资源包 InUserPackage 中的主模型纹理键，最多 256 字符。缺失时使用基础实体纹理。 */
    readonly texture?: string;
    /** 活动资源包 mob.models 中的 geometry.* 键。猪、牛、羊、鸡、僵尸、普通骷髅和苦力怕具有自定义骨骼适配；其他基础类型、缺失模型或骨骼不匹配时使用该基础实体的原生模型。 */
    readonly geometry?: `geometry.${string}`;
    /** 仅 minecraft:sheep 可用。剪毛后使用的 geometry.* 键，省略时保留原版剪毛模型。 */
    readonly shearedGeometry?: `geometry.${string}`;
    /** 模型整体渲染倍率，范围 0.25..4，默认 1。碰撞、交互和移动使用原生几何。 */
    readonly scale?: number;
    /** 原版行走动画的相位倍率，范围 0..4，默认 1。0 固定行走相位。 */
    readonly walkAnimationSpeed?: number;
  }

  /** 在注册阶段使用 registerCustom("dimension", definition) 登记自定义维度。多人连接要求两端拥有同一命名空间 ID、名称、生成器和 portalTarget，目录校验完成后使用整型维度协议同步开局、切换、重生点与确认。 */
  export interface DimensionRegistryDefinition {
    /** 当前模组命名空间内的小写资源 ID，最多 128 字符。 */
    readonly id: ItemIdentifier;
    /** 可选的非空名称，最多 128 字符。 */
    readonly name?: string;
    readonly data: {
      /** 复用当前世界的主世界生成设置，或下界生成器。每个维度拥有独立区块、实体与维度保存数据。已有存档中的生成器不可更改。 */
      readonly generator: "overworld" | "nether";
      /** 原版下界门的自动跨维目标，可为 overworld、nether 或本次已注册的自定义维度，注册顺序不限。省略时该自定义来源停用自动跨维。 */
      /** 可随模组升级更改或省略，保留原存档槽位与生成器。模组缺席时旧路由清空，重新安装后按当前定义恢复。内建维度保留原版目标。 */
      /** 不同生成器之间沿原版 x/z 1/8 或 8 倍换算，同生成器不缩放，出口转向沿目标生成器的原版规则。 */
      readonly portalTarget?: DimensionId;
    };
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  /** 在 registerCustom("terrain_rule", definition) 中登记新生成区块的替换规则。 */
  export interface TerrainRuleRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: {
      readonly dimension: "overworld" | "nether";
      /** 匹配的方块和可选 aux。省略 aux 匹配该方块的任意状态。 */
      readonly replace: { readonly id: ItemIdentifier; readonly aux?: number };
      /** 替换结果，aux 省略时为 0。两边的 aux 均为 0..255 的整数。 */
      readonly result: { readonly id: ItemIdentifier; readonly aux?: number };
      /** 闭区间的最低和最高 y，均为 0..127 的整数。 */
      readonly minY: number;
      readonly maxY: number;
      /** 每个匹配格独立确定性抽样，整数 1..1000000，默认 1000000。 */
      readonly chancePerMillion?: number;
    };
  }

  /**
   * 在 registerCustom("structure_generation", definition) 中启用具名结构的自然生成。
   * 边界框须完全容纳于单个区块，当前最多 1024 格和 32 条生成规则。
   * 支持完整 typed BE、容器、ModData、内部连接和地图副本。含其他模组资料时，规则所属模组须声明 world.modData.writeAny。
   * worker 仅产出值计划，原生后处理结束后在游戏线程安装。富模板在此时恢复完整格子，原版后处理对这些格子的改动会被覆盖。
   * 未完成区块不参与正常读取、tick 或发送。缺模组或注册资料变化时保留原计划与进度，恢复相同定义后继续。
   * 安装进度与固定地图映射随区块保存，重载不会重分配地图 ID 或重复覆盖已完成 BE。
   */
  export interface StructureGenerationRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: {
      /** 通过 registerCustom("structure", ...) 提前登记的结构 ID。 */
      readonly structure: ItemIdentifier;
      readonly dimension: "overworld" | "nether";
      /** 最低结构格的 y 闭区间，整数 0..127。上界按结构高度收窄。 */
      readonly minY: number;
      readonly maxY: number;
      /** 每个区块的候选概率，整数 1..1000000，默认 1000000。 */
      readonly chancePerMillion?: number;
      /** air 要求目标格均为空气，any 可覆盖基础地形。默认 air。 */
      readonly replace?: "air" | "any";
    };
  }

  /** 可扩展的有命名空间注册定义。data 是调用方 JSON 描述，未适配的类型不会自动获得引擎行为。 */
  /** 原生命名空间属性。需要 registry.attribute，定义在 Entity/MobEffect 初始化前物化。 */
  export interface AttributeRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: EntityAttributeRange & {
      /** 默认 true。协商能力 bit 15 后，服务器同步目录、完整状态与移除。false 时保留为服务端属性。 */
      readonly clientSyncable?: boolean;
      /** 默认 true，保存实体实例的完整范围、当前值和可序列化修饰器。缺定义时原始记录保持未激活并保留。 */
      readonly persistent?: boolean;
      /** 精确实体类型列表，原版使用 minecraft: 命名空间，自定义使用注册 ID。省略或空数组表示只通过 attachAttribute 显式附加。 */
      readonly entityTypes?: readonly ItemIdentifier[];
    };
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  export interface ExtensibleRegistryDefinition {
    /** 当前模组命名空间内唯一的资源 ID，例如 example:custom_frost。 */
    readonly id: ItemIdentifier;
    /** 可选的显示名称。 */
    readonly name?: string;
    /** 类型专属的 JSON 字段，例如流体密度、附魔等级规则或效果属性。 */
    readonly data?: Readonly<Record<string, JsonValue>>;
  }

  /** 自定义流体的流动参数。所有字段会在游戏线程物化为动态/静态流体方块参数。 */
  export interface FluidFlowDefinition {
    /** 每次流动 tick 的延迟，范围 1..32767。 */
    readonly tickDelay?: number;
    /** 水平传播时每次增加的深度，范围 1..8。 */
    readonly dropOff?: number;
    /** 是否允许多个源块生成新的源块。 */
    readonly infiniteSources?: boolean;
    /** 仅 lava profile 使用：是否让流动熔岩按原版路径固化相邻水或在向下遇水时生成石头。false 时不会覆盖水。 */
    readonly solidifiesWater?: boolean;
  }

  /** 自定义流体的方块纹理。当前由 flowing/still 两个方块对象读取。 */
  export interface FluidTexturesDefinition {
    readonly flowing: string;
    readonly still: string;
  }

  /** 自定义流体的可选命名空间桶物品。字段省略时使用默认 ID、名称和 profile 对应的原版桶图标。 */
  export interface FluidBucketDefinition {
    /** 模组命名空间内的桶物品 ID，省略时为 `<fluidId>.bucket`。必须与物品、方块、流体及其他桶 ID 不冲突。 */
    readonly id?: ItemIdentifier;
    /** 桶物品显示名称，省略时为流体名称加 ` Bucket`。 */
    readonly name?: string;
    /** 桶物品按游戏语言显示的名称，回退规则与 ItemRegistryDefinition 相同。 */
    readonly nameTranslations?: Readonly<Record<string, string>>;
    /** 物品图标图集键或活动资源包中的纹理路径，省略时按 water/lava profile 使用原版水桶/岩浆桶图标。 */
    readonly icon?: string;
  }

  /** 流体注册数据。材质 profile 复用 Water/Lava 运行时语义，同时为每个流体保存独立 identity。同一流体的 flowing/still 共享身份；流向、液面高度与邻接面按该身份采样，不与相同 profile 的其他流体合并。 */
  export interface FluidDefinitionData {
    /** 只能使用 water 或 lava，决定材质、碰撞和原版交互模板。 */
    readonly materialProfile: "water" | "lava";
    /** flowing/still 方块使用的 terrain atlas 纹理。 */
    readonly textures: FluidTexturesDefinition;
    /** 可选流动参数。 */
    readonly flow?: FluidFlowDefinition;
    /** 声明后资源加载阶段注册可拾取/放置该流体源的 namespaced 桶物品。省略 bucket 时，原版空桶不会拾取此自定义流体。 */
    readonly bucket?: FluidBucketDefinition;
  }

  /** 流体注册描述。资源加载阶段会创建 namespaced `<id>.flowing` 与 `<id>` 方块 pair 及对应 BlockItem；声明 data.bucket 时还会创建 maxStackSize=1 的桶物品，桶 aux 使用 0。玩家与发射器都可拾取源流体并放置流体。兼容客户端和服务端需加载一致定义；当前初始握手不会拒绝缺少流体模组的客户端。 */
  export interface FluidRegistryDefinition {
    /** 当前模组命名空间内唯一的流体资源 ID。 */
    readonly id: ItemIdentifier;
    /** 可选的显示名称。 */
    readonly name?: string;
    /** 自定义流体方块与对应方块物品的本地化显示名称，回退规则与 BlockRegistryDefinition 相同。 */
    readonly nameTranslations?: Readonly<Record<string, string>>;
    readonly data: FluidDefinitionData;
  }

  /** 动态附魔可使用的装备/工具槽名称。 */
  export type EnchantmentSlot = "helmet" | "chestplate" | "boots" | "leggings" | "sword" | "bow" | "hoe" | "shears" | "flintAndSteel" | "axe" | "pickaxe" | "shovel" | "fishingRod" | "carrotOnAStick" | "armor" | "digging";

  /** 运行时查询中展开后的附魔原子槽名，不包含 armor/digging 组合别名。 */
  export type EnchantmentAtomicSlot = Exclude<EnchantmentSlot, "armor" | "digging">;

  /** 已物化附魔定义的服务端游戏线程值快照。 */
  export interface EnchantmentDefinitionSnapshot {
    /** 原版或动态附魔命名空间资源 ID，用于持久化和 API 引用。 */
    readonly id: EnchantmentIdentifier;
    /** 当前会话的原生数值槽，仅供诊断，不可用于存档或网络资源引用。 */
    readonly numericId: number;
    /** 原版附魔的本地化名称，或动态定义原样显示名称。 */
    readonly name: string;
    /** 是否为数据定义的动态附魔。 */
    readonly dataDefined: boolean;
    /** 原版频率权重：veryRare=1、rare=2、uncommon=5、common=10。 */
    readonly frequency: 1 | 2 | 5 | 10;
    /** 原子主要槽位数组；armor/digging 组合别名已展开。 */
    readonly primarySlots: readonly EnchantmentAtomicSlot[];
    /** 原子次要槽位数组；armor/digging 组合别名已展开。 */
    readonly secondarySlots: readonly EnchantmentAtomicSlot[];
    /** 实际运行时激活方式。 */
    readonly activation: "equipped" | "held" | "self";
    /** 定义支持的最低附魔等级。 */
    readonly minLevel: number;
    /** 定义支持的最高附魔等级。 */
    readonly maxLevel: number;
    /** 仅在原版组内或动态组内比较的兼容组整数，两类组相互独立。 */
    readonly compatibilityGroup: number;
    /** 仅本定义显式列出的冲突资源 ID，未合并反向声明、兼容组或其他原版规则。 */
    readonly conflicts: readonly EnchantmentIdentifier[];
    /** 查询执行端固定为服务端。 */
    readonly observedOn: "server";
    /** 快照来自权威服务端 Level。 */
    readonly authoritative: true;
    /** 实际读取的游戏 tick。 */
    readonly tick: number;
    /** 宿主请求序列号。 */
    readonly revision: number;
  }

  /** 原生 getMinCost/getMaxCost 的查询结果，不代表扣除玩家经验。 */
  export interface EnchantmentCostsSnapshot {
    /** 附魔命名空间资源 ID。 */
    readonly id: EnchantmentIdentifier;
    /** 本次查询的附魔等级。 */
    readonly level: number;
    /** 对应等级的原生随机附魔最低成本。 */
    readonly minCost: number;
    /** 对应等级的原生随机附魔最高成本。 */
    readonly maxCost: number;
    /** 查询执行端固定为服务端。 */
    readonly observedOn: "server";
    /** 快照来自权威服务端 Level。 */
    readonly authoritative: true;
    /** 实际读取的游戏 tick。 */
    readonly tick: number;
    /** 宿主请求序列号。 */
    readonly revision: number;
  }

  /** 原生动态附魔定义数据。基础定义已进入运行时附魔槽、兼容性、成本与伤害计算路径。 */
  export interface EnchantmentDefinitionData {
    /** 附魔何时激活，必须指定。 */
    readonly activation: "equipped" | "held" | "self";
    /** 附魔表出现频率，省略时使用 common。 */
    readonly frequency?: "common" | "uncommon" | "rare" | "veryRare";
    /** 主要适用槽位，数组必填。 */
    readonly primarySlots: readonly EnchantmentSlot[];
    /** 次要适用槽位，数组必填；与 primarySlots 至少有一个槽位。 */
    readonly secondarySlots: readonly EnchantmentSlot[];
    /** 最低等级，默认 1，范围 1..32767。 */
    readonly minLevel?: number;
    /** 最高等级，默认 1，范围 1..32767。 */
    readonly maxLevel?: number;
    /** 生成成本公式参数；默认 { base: 1, perLevel: 10 }。 */
    readonly minCost?: { readonly base: number; readonly perLevel: number };
    /** 生成成本公式参数；默认 { base: 6, perLevel: 10 }。 */
    readonly maxCost?: { readonly base: number; readonly perLevel: number };
    /** 可选非负整数。相同且大于 0 的自定义组互相冲突，不与原版组数值合并。 */
    readonly compatibilityGroup?: number;
    /** 声明与哪些已注册命名空间附魔冲突；冲突关系按双向处理。未知目标返回 ENCHANT_CONFLICT_NOT_FOUND，自身 ID 返回 ENCHANT_INVALID_DEFINITION。 */
    readonly conflicts?: readonly EnchantmentIdentifier[];
    /** 每级提供的通用伤害加成，必须是有限非负数。 */
    readonly damageBonusPerLevel?: number;
    /** 每级提供的伤害保护值，必须是非负整数。 */
    readonly damageProtectionPerLevel?: number;
  }

  /** 动态附魔注册定义。基础定义已接入槽位、兼容性、成本、附魔书、NBT 和伤害效果计算；联机双方须安装相同模组版本及兼容定义。NamespacedEnchantList capability 只确认协议格式支持，不比较实际定义或注册表指纹。 */
  export interface EnchantmentRegistryDefinition {
    /** 当前模组命名空间内唯一的附魔资源 ID。 */
    readonly id: EnchantmentIdentifier;
    readonly name?: string;
    readonly data: EnchantmentDefinitionData;
  }

  /** 可物化的原生数据状态效果定义。注册描述会在资源初始化阶段创建 MobEffect，并分配不小于 24 的动态数值 ID。 */
  export interface EffectRegistryDefinition {
    /** 当前模组命名空间内唯一的状态效果资源 ID。 */
    readonly id: ItemIdentifier;
    /** 可选的显示名称。 */
    readonly name?: string;
    /** 必填的效果属性对象。登记时校验结构和数值，并要求原生属性已存在或自定义属性定义已登记；物化时要求实际原生 Attribute 已存在。字段错误返回 EFFECT_INVALID_DEFINITION，缺属性返回 EFFECT_ATTRIBUTE_NOT_FOUND。 */
    readonly data: EffectDefinitionData;
  }

  /** 原生数据状态效果属性。 */
  export interface EffectDefinitionData {
    /** 是否为有害效果；缺省为 false。 */
    readonly harmful?: boolean;
    /** RGB 颜色整数，不含 alpha，范围 0x000000..0xffffff。 */
    readonly color?: number;
    /** 原版效果 atlas 图标槽位，整数范围 -1..255，-1 表示无 atlas 图标；字符串表示活动资源包 InUserPackage 中的纹理路径，详情页与主 HUD 都会尝试直接加载，不存在或无法加载时不绘制自定义图标。 */
    readonly icon?: number | string;
    /** 持续时间系数，必须为可转换成有限 float 且大于 0 的数值；缺省时 harmful 效果为 0.5，其他效果为 1。 */
    readonly durationModifier?: number;
    /** 效果施加时使用的属性修改器，接受实际原生 Attribute 名称或预先登记的自定义属性资源 ID。 */
    readonly modifiers?: readonly EffectAttributeModifierDefinition[];
    /** 原生属性 buff 列表。每项 ID 在此效果内唯一，数量不另设上限。 */
    readonly buffs?: readonly EffectAttributeBuffDefinition[];
    /** 默认 false。true 要求至少一个 instant buff，且无 temporal buff/modifiers。应用后立即结算属性，不保留 ActiveEffects 项；持续时间参数保留原调用范围。 */
    readonly instantaneous?: boolean;
  }

  /** 原生 AttributeBuffType 的公开有效值。名字沿引擎枚举，生命 delegate 的行为由下方说明决定。 */
  export type EffectAttributeBuffType = "health" | "hunger" | "saturation" | "poison" | "regeneration"
    | "absorption" | "fatalPoison" | "damageBoost" | "healBoost";

  export type EffectValueAmplifierDefinition =
    /** 替代 baseAmount，实际数量为 (amplifier + 1) * multiplier；沿原生 MultiplyValueAmplifier 忽略 splash scale。 */
    { readonly kind: "multiply"; readonly multiplier: number }
    /** 替代 baseAmount，实际数量为 multiplier * floor(ldexp(float(baseValue), amplifier) * scale + 0.5)。baseValue 为 int32，multiplier 为有限 float。 */
    | { readonly kind: "shifted"; readonly baseValue: number; readonly multiplier: number };

  /** 由实际 InstantaneousAttributeBuff 或 TemporalAttributeBuff 执行。operand 固定为当前值 2。 */
  export interface EffectAttributeBuffDefinition {
    /** 此效果内唯一的非空小写本地 ID，仅含 a-z、0-9、_、-、.。引擎按效果资源 ID 与本地 ID 保留独立身份，避免与原生或其他效果串用。 */
    readonly id: string;
    /** 已存在的原生属性名，例如 generic.health，或预先注册的命名空间属性 ID。物化时必须存在该原生 Attribute，目标未附加该属性时沿原生逻辑跳过。 */
    readonly attribute: string;
    /** instant 在效果每次真实应用时立即执行；temporal 持续到该效果实际 duration，并在更新时先移除旧 buff 再安装合并后的新值。 */
    readonly mode: "instant" | "temporal";
    /** 原生类型。对生命属性，health 的减少走饥饿伤害，poison 走治疗且亡灵反转，regeneration/absorption 走魔法伤害且 regeneration 对亡灵反转，fatalPoison 走凋零伤害，damageBoost 走保留至少 1 生命的魔法伤害，healBoost 按增减走治疗/魔法伤害。hunger/saturation 不附加生命专有回调。其他属性由其原生 delegate 决定。 */
    readonly buffType: EffectAttributeBuffType;
    /** 有限且可表示为 float 的正/负数量。instant 默认直接使用此值；temporal 无 durationAmplifier 时每次实际属性 tick 使用 baseAmount / 实际效果 duration；有周期配置时每次触发使用 baseAmount。 */
    readonly baseAmount: number;
    /** 可选原生数值 amplifier，提供时按该公式替代 baseAmount。实际等级与 splash scale 均在应用前执行有限值预检，溢出拒绝。 */
    readonly valueAmplifier?: EffectValueAmplifierDefinition;
    /** 仅 temporal 可用。baseTickInterval 为 1..2147483647 整数，间隔为 max(1, floor(baseTickInterval / 2^amplifier))。buff 从 lifeTimer=-1 开始，属性 tick 先递增，再在 (duration-lifeTimer) % interval == 0 时触发。省略时每个属性 tick 执行。 */
    readonly durationAmplifier?: { readonly kind: "shifted"; readonly baseTickInterval: number };
  }

  /** 已物化 MobEffect 的游戏线程只读快照。返回 JSON 值副本，不暴露或修改运行时对象。 */
  export interface EffectDefinitionSnapshot {
    /** 状态效果资源 ID。 */
    readonly id: ItemIdentifier;
    /** 运行时数值 ID，原版通常为 1..23，动态效果从 24 开始。 */
    readonly numericId: number;
    /** 原版翻译键或注册时提供的显示名称。 */
    readonly descriptionId: string;
    /** 是否为有害效果。 */
    readonly harmful: boolean;
    /** 不含 alpha 的 RGB 颜色整数。 */
    readonly color: number;
    /** atlas 图标槽位、资源包纹理路径或 null。 */
    readonly icon: number | string | null;
    /** 持续时间系数。 */
    readonly durationModifier: number;
    /** 是否为瞬时效果。 */
    readonly instantaneous: boolean;
    /** 是否被运行时禁用。 */
    readonly disabled: boolean;
    /** 已注册属性修改器的值快照。 */
    readonly modifiers: readonly EffectAttributeModifierSnapshot[];
    /** 实际原生 buff 模板的值副本，保留定义顺序；无 buff 时返回空数组。 */
    readonly buffs: readonly EffectAttributeBuffSnapshot[];
    /** 观察到该快照的一端。 */
    readonly observedOn: RuntimeSide;
    /** 当前运行时是否为权威端。 */
    readonly authoritative: boolean;
    /** 游戏 tick 快照。 */
    readonly tick: number;
    /** 宿主命令修订号。 */
    readonly revision: number;
  }

  /** 已存在的原生 amplifier 参数副本。native 表示存在其他原生实现，其参数没有公开读取接口。 */
  export type EffectAmplifierSnapshot =
    { readonly kind: "multiply"; readonly multiplier: number | null }
    | { readonly kind: "shifted"; readonly baseValue: number; readonly multiplier: number | null }
    | { readonly kind: "shifted"; readonly baseTickInterval: number }
    | { readonly kind: "native" };

  /** 已物化 MobEffect 的原生 buff 模板。实际持续时间由应用请求决定。 */
  export interface EffectAttributeBuffSnapshot {
    /** 原生运行期 buff ID，与注册输入的效果内字符串 ID 分别表示。 */
    readonly numericId: number;
    /** 实际原生 Attribute 名称或自定义命名空间 ID。 */
    readonly attribute: string;
    /** 模板的原生类型，瞬时施加入口仍沿原语将模板转换为即时 buff。 */
    readonly mode: "instant" | "temporal";
    /** 引擎有效枚举名。原生 invalid 或其他未知数值返回 null，具体值保留在 nativeBuffType。 */
    readonly buffType: EffectAttributeBuffType | null;
    /** 原生 AttributeBuffType 整数值。 */
    readonly nativeBuffType: number;
    /** 原生操作数槽位，0 为最小值、1 为最大值、2 为当前值。 */
    readonly operand: number;
    /** 未经 value amplifier 放大的基础数量。temporal 取原始总量，非有限值返回 null。 */
    readonly baseAmount: number | null;
    /** 原生模板是否参与属性 buff 存档。 */
    readonly serializable: boolean;
    /** 实际使用的数量 amplifier，优先模板自身，缺省读取效果全局值；没有时为 null。参数中的非有限数值返回 null。 */
    readonly valueAmplifier: EffectAmplifierSnapshot | null;
    /** temporal 实际使用的周期 amplifier，同样优先模板自身再读效果全局值。instant 或没有周期 amplifier 时为 null。 */
    readonly durationAmplifier: EffectAmplifierSnapshot | null;
  }

  /** 已物化 MobEffect 属性修改器的只读快照。 */
  export interface EffectAttributeModifierSnapshot {
    /** 实际原生 Attribute 名称或已注册的自定义属性资源 ID。 */
    readonly attribute: string;
    /** 修改量。 */
    readonly amount: number;
    /** 操作类型。 */
    readonly operation: number;
    /** 操作数类型。 */
    readonly operand: number;
    /** 是否为瞬时修改器。 */
    readonly instantaneous: boolean;
  }

  /** 状态效果的原生属性修改器。 */
  export interface EffectAttributeModifierDefinition {
    /** 实际原生 Attribute 名称或预先登记的自定义属性资源 ID，物化时要求对应原生 Attribute 已存在。 */
    readonly attribute: string;
    /** 有限数值且须可转换成有限 float。 */
    readonly amount: number;
    /** 操作类型整数，范围 0..2。 */
    readonly operation: number;
    /** 操作数类型整数，范围 0..2。 */
    readonly operand: number;
  }

  /** 配方原料。字符串是物品命名空间 ID；对象形式只允许 id、aux 和 count=1。 */
  export type RecipeIngredientDefinition = ItemIdentifier | {
    /** 物品命名空间 ID。 */
    readonly id: ItemIdentifier;
    /** 物品辅助值，范围 -1..32767；省略时为 0。 */
    readonly aux?: number;
    /** 每种原料每个格子只能消耗一件。 */
    readonly count?: 1;
  };

  /** 配方产物。count 省略时为 1，运行时还要求 count 不超过该物品的最大堆叠数。 */
  export interface RecipeResultDefinition {
    /** 已注册物品的命名空间 ID。 */
    readonly id: ItemIdentifier;
    /** 产出数量，范围 1..255，并且不能超过物品最大堆叠数。 */
    readonly count?: number;
    /** 物品辅助值，范围 0..32767；省略时为 0。 */
    readonly aux?: number;
  }

  /** shaped 3×3 内的配方数据。pattern 为 1..3 行，每行 1..3 个字符且宽度一致，空格表示空格。 */
  export interface ShapedRecipeDefinition {
    /** 必须是 shaped。 */
    readonly type: "shaped";
    /** 1..3 行的配方图样，行宽 1..3；每个非空字符都要在 key 中定义。 */
    readonly pattern: readonly string[];
    /** 单字符到物品原料的映射；每项原料每个格子只消耗一件，且所有 key 字符都必须被使用。 */
    readonly key: Readonly<Record<string, RecipeIngredientDefinition>>;
    /** 单一配方产物。 */
    readonly result: RecipeResultDefinition | ItemIdentifier;
  }

  /** shapeless 3×3 内的配方数据。 */
  export interface ShapelessRecipeDefinition {
    /** 必须是 shapeless。 */
    readonly type: "shapeless";
    /** 1..9 种原料，每种原料每格消耗一件。 */
    readonly ingredients: readonly RecipeIngredientDefinition[];
    /** 单一配方产物。 */
    readonly result: RecipeResultDefinition | ItemIdentifier;
  }

  /** smelting 熔炉配方数据。 */
  export interface SmeltingRecipeDefinition {
    /** 必须是 smelting。 */
    readonly type: "smelting";
    /** 单件输入物品；aux=-1 匹配该物品的任意辅助值。 */
    readonly input: RecipeIngredientDefinition;
    /** 单一熔炼产物。 */
    readonly result: RecipeResultDefinition | ItemIdentifier;
  }

  /** 注册定义引用，可用简写 ID 或带可选类型/可选标记的对象。 */
  export interface RegistryDefinitionReference {
    readonly id: string;
    readonly kind?: string;
    readonly optional?: boolean;
  }

  /** 共享库引用可附加版本范围和作用域元数据。 */
  export interface RegistryLibraryReference extends RegistryDefinitionReference {
    readonly version?: string;
    readonly scope?: string;
  }

  /** 由 registerCustom("structure", definition) 注册的具名方块结构。 */
  export interface WorldStructureRegistryDefinition {
    /** 当前模组命名空间内的结构 ID。 */
    readonly id: ItemIdentifier;
    /** 可选的显示名称。 */
    readonly name?: string;
    /** 完整相对模板，支持 typed BE 与地图值，按结构的原生可表示性校验。 */
    readonly data: WorldStructure;
    /** 定义在注册阶段依赖的其他资源。 */
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    /** 定义在注册阶段依赖的模组库。 */
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  /** 在 registerCustom("block_entity", definition) 登记有类型的方块实体默认字段。 */
  export interface BlockEntityRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: {
      readonly defaultState: BlockEntityCustomState;
      /** 可选的原生容器，初始为空。size 为 int 可表示的正整数，实际创建受可用内存约束；托管世界本地玩家可打开其双栏界面。 */
      readonly container?: {
        /** 真实库存槽数，必须为正整数。 */
        readonly size: number;
        /** 按真实库存索引声明玩家及自动化操作规则，未列出的槽沿用一般容器行为。 */
        readonly slots?: readonly ContainerSlotRule[];
        /** 默认状态中顶层 byte 字段名，值非零时禁止玩家取放全部槽，机器事务和自动化按各自规则执行。 */
        readonly playerLockField?: string;
        /** 默认状态中顶层 int 字段名，按各槽 playerMaskBit 检查玩家可用槽。 */
        readonly playerSlotMaskField?: string;
      };
    };
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  /** 原生配方定义。支持 3×3 shaped/shapeless 工作台配方和 smelting 熔炉配方。注册阶段校验结构，Item 定义物化后解析物品，成功配方由 CraftingDataPacket 同步。CraftingEvent 输入校验仍沿用原版逻辑。 */
  export interface RecipeRegistryDefinition {
    /** 当前模组命名空间内唯一的配方 ID。 */
    readonly id: ItemIdentifier;
    /** 可选的非空显示名称。 */
    readonly name?: string;
    /** shaped、shapeless 或 smelting 配方数据。 */
    readonly data: ShapedRecipeDefinition | ShapelessRecipeDefinition | SmeltingRecipeDefinition;
    /** 可选的配方资源依赖引用。 */
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    /** 可选的共享库依赖引用。 */
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  /** 数据型生物群系定义。注册后可通过 World.setBiome 应用于已加载区块列。 */
  export interface BiomeRegistryDefinition {
    /** 当前模组命名空间内唯一的生物群系 ID。 */
    readonly id: BiomeIdentifier;
    /** 显示名称，默认使用 id。 */
    readonly name?: string;
    /** 原生生物群系属性，可传空对象使用默认值。 */
    readonly data: BiomeRegistryProperties;
    /** 可选的资源定义依赖引用。 */
    readonly dependsOn?: readonly (string | RegistryDefinitionReference)[];
    /** 可选的已声明共享库依赖引用。 */
    readonly libraries?: readonly (string | RegistryLibraryReference)[];
  }

  export interface BiomeRegistryProperties {
    /** 原生温度值，须为有限 float，默认 0.5。 */
    readonly temperature?: number;
    /** 原生降水值，范围 0..1，默认 0.5。 */
    readonly downfall?: number;
    /** 是否允许降雨，默认 true。 */
    readonly rain?: boolean;
    /** 水体颜色，无符号 32 位 ARGB。默认使用原生值。 */
    readonly waterColor?: number;
    /** 水下颜色，无符号 32 位 ARGB。默认使用原生值。 */
    readonly underwaterColor?: number;
    /** 普通树叶色，24 位 RGB。省略时原生逻辑根据温度与降水着色。 */
    readonly foliageColor?: number;
    /** 原生积雪累积下界，0..31.875，默认 0。 */
    readonly snowAccumulationMin?: number;
    /** 原生积雪累积上界，0..31.875，默认 0.125，必须不小于下界。 */
    readonly snowAccumulationMax?: number;
    /** 原生地形深度值，须为有限 float，默认 0.1。 */
    readonly depth?: number;
    /** 原生地形变化尺度，须为有限 float，默认 0.2。 */
    readonly scale?: number;
  }

  /** 可通过 Game.world.spawnParticle 原生创建的自定义粒子。 */
  export interface ParticleRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data?: {
      /** 活动资源包 InUserPackage 中的纹理键，最多 256 字符。省略时使用原版粒子图集首格。 */
      readonly texture?: string;
      /** 生命周期整数，1..200 游戏 tick，默认 12。 */
      readonly lifetimeTicks?: number;
      /** 粒子宽高，0.02..4 格，默认 0.2。 */
      readonly size?: number;
      /** 原生粒子重力系数，-8..8，默认 0。每 tick 的竖直速度减 gravity × 0.04。 */
      readonly gravity?: number;
      /** 渲染 RGBA 乘数，每个分量均在 0..1，默认不着色。a 省略时为 1。 */
      readonly color?: { readonly r: number; readonly g: number; readonly b: number; readonly a?: number };
    };
  }

  /** 注册原生声音事件。id 可用于 Game.ui.playSound 及方块的声音属性。 */
  export interface SoundRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: {
      /** 1..16 个不重复的 `sounds/` 资源键，扩展名为 .ogg、.wav 或 .fsb。活动资源包资源清单须包含对应键，单个音频最多 4 MiB。 */
      readonly files: readonly string[];
      /** 音量乘数，范围 0..1，默认 1。 */
      readonly volume?: number;
      /** 音调乘数，范围 0.125..4，默认 1。自定义声音的最终音调限制在相同范围。 */
      readonly pitch?: number;
      /** 原生 3D 衰减开始距离，范围 0.1..64 格，默认 1。 */
      readonly minDistance?: number;
    };
  }

  /** 一次原生加权抽样中的物品或空结果。 */
  export type LootTableEntry = {
    readonly item: ItemIdentifier;
    readonly empty?: never;
    /** 1..64 个物品，默认 1。按物品堆叠上限拆分掉落。 */
    readonly count?: number;
    /** 0..255 或被破坏方块的原生资源辅助值，默认 0。 */
    readonly aux?: number | "block";
    /** 相对权重，整数 1..65535，默认 1。 */
    readonly weight?: number;
  } | {
    readonly empty: true;
    readonly item?: never;
    readonly count?: never;
    readonly aux?: never;
    /** 抽中后无掉落，相对权重为整数 1..65535，默认 1。 */
    readonly weight?: number;
  };

  export interface LootTablePool {
    /** 独立有放回的抽取次数，整数 1..16。整张表最多 32 次。 */
    readonly rolls: number;
    /** 每池 1..64 项。每次抽取至多选一项。 */
    readonly entries: readonly LootTableEntry[];
  }

  /** 命名空间掉落表。通过 BlockLootDefinition.table 配置到自定义方块。 */
  export interface LootTableRegistryDefinition {
    readonly id: ItemIdentifier;
    readonly name?: string;
    readonly data: {
      /** 按数组次序处理最多 16 池。空数组表示无普通掉落。 */
      readonly pools: readonly LootTablePool[];
    };
  }

  /** 位于一个方块局部坐标系中的轴对齐盒。坐标须为有限数值且在 0 到 1 之间，每轴 min 必须严格小于 max。textures 只对最终 visualBoxes 中的盒子有效，非 visual 列表中的 textures 会被忽略。 */
  export interface BlockBox {
    /** 盒子的最小角点，坐标相对于所在方块的局部原点。 */
    readonly min: Vec3;
    /** 盒子的最大角点，坐标相对于所在方块的局部原点。 */
    readonly max: Vec3;
    /** 可选的逐盒逐面纹理，仅在此盒子属于最终 visualBoxes 时使用；未指定的面回退到 BlockRegistryDefinition.textures，再回退到 texture。 */
    readonly textures?: BlockFaceTextures;
  }

  /** 自定义方块的几何分组。一个列表可由多个盒子组成，分别用于不同引擎查询。 */
  export interface BlockShapeDefinition {
    /** 方块的基础盒子列表。未提供时为完整方块；未单独指定用途列表时，各用途继承此列表。 */
    readonly boxes?: readonly BlockBox[];
    /** 实体与方块移动碰撞时使用的盒子列表。省略时继承 boxes，显式传空数组表示无碰撞盒。并集覆盖完整方块时派生 SolidBlocking；完整覆盖顶面或底面时分别派生对应支撑标记。 */
    readonly collisionBoxes?: readonly BlockBox[];
    /** 玩家瞄准、挖掘和方块选取时使用的盒子列表。省略时继承 boxes，显式传空数组表示不可选取。 */
    readonly selectionBoxes?: readonly BlockBox[];
    /** 方块网格生成时绘制的盒子列表。省略时继承 boxes，显式传空数组表示不绘制盒子。 */
    readonly visualBoxes?: readonly BlockBox[];
    /** 附加绘制的三角网格。不替换 visualBoxes，也不改变碰撞、选取或遮挡；仅使用三角网格时设 visualBoxes: []。 */
    readonly triangles?: readonly BlockTriangle[];
    /** 按方块 aux 位掩码选择的几何变体。变体按最具体匹配优先。面级遮挡和完整不透明渲染判定使用 aux 变换后的 occlusionBoxes；上下文支撑与整格遮挡查询使用当前 aux 变换后的碰撞/遮挡盒并集，覆盖范围限定为当前单位方块；全局静态 solidity/lightBlock、BlockType 属性及依赖静态 solidity 的 AO 路径仍由基础 shape 派生。 */
    readonly variants?: readonly BlockGeometryVariant[];
    /** 按当前 aux 和六向邻格条件追加的几何片段。游戏与渲染线程直接读取各自原生视图，条件不会写回方块 aux。 */
    readonly parts?: readonly BlockConnectedPart[];
    /** 用于邻接面遮挡判断的盒子列表。省略时继承 boxes，显式传空数组表示不遮挡邻接面。并集覆盖完整方块时派生 isSolid、光照遮挡和完整不透明/AO 状态。 */
    readonly occlusionBoxes?: readonly BlockBox[];
  }

  /** 一个邻格可匹配的命名空间方块与可选辅助值。 */
  export interface BlockConnectedMatch {
    /** 原版或已注册的自定义方块 ID。宿主在所有方块登记后解析引用。 */
    readonly id: BlockIdentifier;
    /** 可选的精确 aux 值，整数 0..255。省略时接受该方块的任意 aux。 */
    readonly aux?: number;
  }

  /** 六向邻格条件。any/none 要求 blocks 与 sameBlock 择一。loaded/unloaded 只接受 offset 与 match。 */
  export interface BlockConnectedNeighbor {
    /** 相对当前方块的世界轴偏移，只允许六个单位方向，不随几何旋转。 */
    readonly offset: Vec3i;
    /** 匹配名单，非空，名单内各项采用 OR。 */
    readonly blocks?: readonly BlockConnectedMatch[];
    /** true 时要求邻格与当前方块具有相同运行时 ID。与 blocks 互斥。 */
    readonly sameBlock?: true;
    /** 可选，true 时额外要求邻格 aux 与当前 aux 一致。 */
    readonly sameAux?: boolean;
    /** any 为符合上述条件，none 为不符合，默认 any。未加载邻格均不匹配。loaded/unloaded 专门判断邻格可读取性，不可同时提供 blocks、sameBlock 或 sameAux。 */
    readonly match?: "any" | "none" | "loaded" | "unloaded";
  }

  /** 满足条件时向各用途追加盒体。未提供的用途不追加，现有基础几何保留。 */
  export interface BlockConnectedPart {
    readonly when?: {
      /** world 仅有世界区域时匹配，inventory 仅物品/背包预览时匹配。省略时不限制用途上下文。 */
      readonly context?: "world" | "inventory";
      /** 当前方块 aux 的匹配掩码，0..255。与 stateValue 同时提供。 */
      readonly stateMask?: number;
      /** 当前 aux 与 stateMask 相与后的目标值，0..255，不能设置掩码以外的位。 */
      readonly stateValue?: number;
      /** 邻格条件列表，所有条件采用 AND。省略或空列表只检查当前 aux。 */
      readonly neighbors?: readonly BlockConnectedNeighbor[];
    };
    /** 追加可视盒，可使用已有 BlockBox.textures 为每个面选择图集键。 */
    readonly visualBoxes?: readonly BlockBox[];
    /** 追加实体与移动碰撞盒。 */
    readonly collisionBoxes?: readonly BlockBox[];
    /** 追加选取与挖掘射线盒。 */
    readonly selectionBoxes?: readonly BlockBox[];
    /** 追加面级遮挡盒。 */
    readonly occlusionBoxes?: readonly BlockBox[];
  }

  /** 根据方块状态选择一组几何变换。stateMask/stateValue 必填且组合不可重复；按掩码位数最多的匹配项优先，匹配位数相同时按声明顺序选首项。变换先按 Y、X、Z 顺序旋转，再绕中心缩放，最后平移。translation/scale 会影响盒与三角面的几何值。 */
  export interface BlockGeometryVariant {
    /** 必填的 aux 匹配掩码，整数范围 0..255。 */
    readonly stateMask: number;
    /** 必填的 aux 目标值，整数范围 0..255，不能设置 stateMask 未包含的位。 */
    readonly stateValue: number;
    /** 绕 X 轴旋转的 90 度次数，必须是 -3..3 的整数。 */
    readonly rotateXQuarterTurns?: number;
    /** 绕 Y 轴旋转的 90 度次数，必须是 -3..3 的整数。 */
    readonly rotateYQuarterTurns?: number;
    /** 绕 Z 轴旋转的 90 度次数，必须是 -3..3 的整数。 */
    readonly rotateZQuarterTurns?: number;
    /** 旋转后沿三个轴缩放，围绕方块中心 (0.5, 0.5, 0.5) 缩放；每个分量须为有限数值且在 (0, 4]，省略时为 1。90 度旋转使用精确轴置换，法线先旋转再按各轴逆缩放并归一化。 */
    readonly scale?: Vec3;
    /** 缩放后沿三个轴平移；各分量须为有限数值且在 -1..1，省略时为 0。最终几何可超出基础方块的 0..1 局部范围。碰撞与射线按全部已物化几何的实际正负空间界查找原方块所属格，渲染遮挡比较真正接触的世界平面。渲染包围、读取视图和脏区重建也覆盖跨格部分。 */
    readonly translation?: Vec3;
  }

  /** 方块模型使用的二维 UV 坐标，两个分量都是 0..1 的有限数值。 */
  export interface BlockVec2 {
    /** U 轴纹理坐标。 */
    readonly x: number;
    /** V 轴纹理坐标。 */
    readonly y: number;
  }

  /** 自定义三角面的顶点颜色，各通道都是 0..1 的有限数值。 */
  export interface BlockVertexColor {
    /** 红色分量。 */
    readonly r: number;
    /** 绿色分量。 */
    readonly g: number;
    /** 蓝色分量。 */
    readonly b: number;
    /** alpha 分量；省略时为 1。 */
    readonly a?: number;
  }

  /** 三角形顶点，位置和 UV 按相同顺序一一对应。 */
  export interface BlockTriangleVertex {
    /** 方块局部空间的位置，各分量须为有限数值且在 0..1。 */
    readonly position: Vec3;
    /** 对应的纹理 UV，两个分量须为有限数值且在 0..1。 */
    readonly uv: BlockVec2;
    /** 可选顶点颜色，省略时为白色；各通道乘以方块整体颜色和面方向光照，alpha 参与顶点混合并随三角形插值。 */
    readonly color?: BlockVertexColor;
    /** 可选顶点法线，每分量须为有限数值且在 -1..1；不能是零向量，宿主会归一化。省略时使用三角形绕序叉乘得到的平面法线。 */
    readonly normal?: Vec3;
  }

  /** 自定义方块的一个视觉三角面。 */
  export interface BlockTriangle {
    /** 恰好三个按绕序排列的顶点，顺序叉乘方向定义平面法线。三个位置不能共线。 */
    readonly vertices: readonly [BlockTriangleVertex, BlockTriangleVertex, BlockTriangleVertex];
    /** 此三角面使用的 atlas 纹理名；省略时回退至方块级 texture，不采用方块的逐面 textures。 */
    readonly texture?: string;
    /** 是否双面渲染；为 true 时背面使用反向法线，省略时为 false。 */
    readonly doubleSided?: boolean;
  }

  /** 方块面名称，与 Facing 原始方向顺序对应。 */
  export type BlockFace = "down" | "up" | "north" | "south" | "west" | "east";

  /** 方块六个方向面的纹理名。未写入的面使用 BlockRegistryDefinition.texture。 */
  export interface BlockFaceTextures {
    /** 顶面纹理名，对应 up / Facing::UP。 */
    readonly up?: string;
    /** 底面纹理名，对应 down / Facing::DOWN。 */
    readonly down?: string;
    /** 北面纹理名，对应 north / Facing::NORTH。 */
    readonly north?: string;
    /** 南面纹理名，对应 south / Facing::SOUTH。 */
    readonly south?: string;
    /** 西面纹理名，对应 west / Facing::WEST。 */
    readonly west?: string;
    /** 东面纹理名，对应 east / Facing::EAST。 */
    readonly east?: string;
  }

  /** placement.orientation 的 yaw4 方向值，键必须恰好为 0、1、2、3。 */
  export interface BlockPlacementYaw4Orientation {
    readonly kind: "yaw4";
    readonly mask: number;
    readonly values: Readonly<Record<"0" | "1" | "2" | "3", number>>;
  }

  /** placement.orientation 的点击面方向值，六个 BlockFace 键必须全部提供。 */
  export interface BlockPlacementClickedFaceOrientation {
    readonly kind: "clickedFace";
    readonly mask: number;
    readonly values: Readonly<Record<BlockFace, number>>;
  }

  /** placement.orientation 的轴向值。DOWN/UP 读取 y，NORTH/SOUTH 读取 z，WEST/EAST 读取 x。 */
  export interface BlockPlacementAxisFromFaceOrientation {
    readonly kind: "axisFromFace";
    readonly mask: number;
    readonly values: Readonly<{ readonly x: number; readonly y: number; readonly z: number }>;
  }

  export type BlockPlacementOrientation =
    | BlockPlacementYaw4Orientation
    | BlockPlacementClickedFaceOrientation
    | BlockPlacementAxisFromFaceOrientation;

  /** 方块放置时写入 aux 的确定性规则。 */
  export interface BlockPlacementHalf {
    readonly kind: "faceAndHitY";
    readonly mask: number;
    readonly topValue: number;
    readonly bottomValue: number;
  }

  /** 自定义方块的放置数据规则。原生放置预检与实际写入共用最终 aux，实体碰撞按该 aux 的变体碰撞盒检查。 */
  export interface BlockPlacementDefinition {
    /** 基础 aux，省略时为 input。input 保留自定义方块物品 aux 的低 8 位，随后按 orientation 和 half 的 mask 覆写。 */
    readonly base?: "input" | "zero";
    /** 可选方向覆盖。 */
    readonly orientation?: BlockPlacementOrientation;
    /** 可选上下半区覆盖，可与 orientation 组合。 */
    readonly half?: BlockPlacementHalf;
  }

  /** Fortune 对方块掉落数量的附加规则。 */
  export interface BlockLootFortune {
    /** 每级 Fortune 增加的基础数量，范围 0..255。 */
    readonly extraPerLevel: number;
    /** 附加数量上限，范围 0..255。 */
    readonly maxExtra: number;
  }

  /** 自定义方块的一项普通掉落。 */
  export interface BlockLootEntry {
    /** 掉落物命名空间 ID。 */
    readonly item: ItemIdentifier;
    /** 基础掉落数量，范围 1..255。 */
    readonly count: number;
    /** 辅助值，传 block 时使用方块原生资源辅助值。 */
    readonly aux?: number | "block";
    /** 掉落判定概率，范围 0..1；与原版调用者 chance 相乘。 */
    readonly chance?: number;
    /** 仅在 playerDestroy 提供 Fortune 等级时增加数量。 */
    readonly fortune?: BlockLootFortune;
  }

  /** Silk Touch 路径使用的自定义掉落。 */
  export interface BlockSilkDrop {
    /** Silk Touch 掉落物命名空间 ID。 */
    readonly item: ItemIdentifier;
    /** 辅助值，传 block 时使用被破坏方块的资源辅助值。 */
    readonly aux?: number | "block";
  }

  /** 自定义方块掉落规则。存在 loot 时替代普通 item drop loop。 */
  export type BlockLootDefinition = ({
    /** 普通掉落项列表，可为空数组。 */
    readonly drops: readonly BlockLootEntry[];
    readonly table?: never;
  } | {
    /** 已注册掉落表 ID。普通方块掉落经世界随机数加权抽取，每次抽取沿用调用方的掉落概率。 */
    readonly table: ItemIdentifier;
    readonly drops?: never;
  }) & {
    /** 可选 Silk Touch 掉落，需 silkTouchable=true 且物品带内置附魔 16。 */
    readonly silkDrop?: BlockSilkDrop;
  };

  /** MCPE 0.15.10 已注册的方块材质类别名称。any 不允许用于新方块。 */
  export type BlockMaterial =
    | "air" | "dirt" | "wood" | "stone" | "metal" | "water" | "lava"
    | "leaves" | "plant" | "replaceablePlant" | "sponge" | "cloth" | "bed"
    | "fire" | "sand" | "decoration" | "glass" | "explosive" | "ice"
    | "packedIce" | "topSnow" | "snow" | "cactus" | "clay" | "vegetable"
    | "portal" | "cake" | "web" | "redstoneWire" | "carpet" | "buildableGlass"
    | "slime" | "piston" | "allow" | "deny";

  /** MCPE 0.15.10 已存在的原版方块声音预设名。 */
  export type BlockSoundProfile =
    | "normal" | "wood" | "gravel" | "grass" | "stone" | "metal" | "glass"
    | "cloth" | "sand" | "snow" | "ladder" | "anvil" | "slime" | "silent";

  /** 自定义方块音效。事件名必须是声音定义中已有的完整音效事件 ID；宿主不增加前缀，也不会自动打包声音文件。 */
  export interface BlockSoundDefinition {
    /** 踩踏方块时播放的完整音效事件 ID，不自动添加前缀。 */
    readonly stepSound: string;
    /** 跳跃时播放的完整音效事件 ID，不自动添加前缀。 */
    readonly jumpSound: string;
    /** 破坏方块时播放的完整音效事件 ID，不自动添加前缀。 */
    readonly breakSound: string;
    /** 放置方块时播放的完整音效事件 ID，不自动添加前缀。 */
    readonly placeSound: string;
    /** 底层原版音量基值，必须是大于或等于 0 的有限数值；省略时为 1。各播放路径还会进行原版缩放，因此它不是最终音量，需静音请使用 soundProfile: "silent"。 */
    readonly volume?: number;
    /** 音效音调，必须是大于 0 的有限数值；省略时为 1。 */
    readonly pitch?: number;
  }

  /** 方块的 FireBlock 燃烧配置，与 Material::isFlammable 分开控制。 */
  export interface BlockFlammabilityDefinition {
    /** 邻近空位火焰蔓延概率计算使用的 spread odds，必须是 0..2147483647 整数。 */
    readonly spreadOdds: number;
    /** 邻接方块被烧毁或转为火焰的随机判定使用的 burn odds，必须是 0..2147483647 整数。 */
    readonly burnOdds: number;
  }

  /** 已有的创造模式物品栏分类。 */
  export type BlockCreativeCategory =
    | "all" | "buildingBlocks" | "decorations" | "tools" | "miscellaneous";

  /** 方块的自定义地图颜色。通道值范围为 0..1。alpha 参与颜色身份和空颜色哨兵判断，但不会作为地图像素透明度。 */
  export interface BlockMapColor {
    /** 红色分量，必须是 0..1 的有限数值。 */
    readonly r: number;
    /** 绿色分量，必须是 0..1 的有限数值。 */
    readonly g: number;
    /** 蓝色分量，必须是 0..1 的有限数值。 */
    readonly b: number;
    /** alpha 分量，必须是 0..1 的有限数值；省略时为 1。地图图像仍使用不透明 RGB 像素。 */
    readonly a?: number;
  }

  /** 方块表面固定 RGBA 乘数。颜色量化成 8 位 ARGB 后用于方块各渲染路径。 */
  export interface BlockTintColor {
    /** 红色乘数，必须是 0..1 的有限数值。 */
    readonly r: number;
    /** 绿色乘数，必须是 0..1 的有限数值。 */
    readonly g: number;
    /** 蓝色乘数，必须是 0..1 的有限数值。 */
    readonly b: number;
    /** Alpha 乘数，必须是 0..1 的有限数值；省略时为 1。 */
    readonly a?: number;
  }

  /** 世界方块面是否采用确定性的 UV 朝向旋转。 */
  export interface BlockTextureIsotropicFaces {
    readonly up?: boolean;
    readonly down?: boolean;
    readonly north?: boolean;
    readonly south?: boolean;
    readonly west?: boolean;
    readonly east?: boolean;
  }

  /** 方块注册定义。资源加载前会创建动态 Block 与对应 BlockItem，形状由可组合的局部盒子描述。 */
  export interface BlockRegistryDefinition {
    /** 自定义方块命名空间 ID，必须属于注册模组，例如 example:marker。 */
    readonly id: ItemIdentifier;
    /** 方块显示名称。 */
    readonly name: string;
    /** 游戏语言到显示名称的映射，例如 { zh_CN: "电炉", en_US: "Electric furnace" }。按完整语言、同语言、en_US、name 顺序回退，语言切换后生效。 */
    readonly nameTranslations?: Readonly<Record<string, string>>;
    /** terrain atlas 中非空的全表面兜底纹理名。textures 未指定的方向面使用此纹理。 */
    readonly texture: string;
    /** 可选的逐面纹理名。可只覆写部分方向，省略的方向回退到 texture。 */
    readonly textures?: BlockFaceTextures;
    /** 方块挖掘硬度。 */
    readonly hardness: number;
    /** 方块爆炸抗性。 */
    readonly explosionResistance: number;
    /** 可选的方向性直接红石输出。传 0..15 数值时六个方向使用相同强度；传方向对象时只设置列出的方向，未列出的方向输出 0。显式 0 或全 0 对象仍会注册为信号源。 */
    readonly directSignal?: number | Partial<Record<BlockFace, number>>;
    /** 可选的放置 aux 组合规则。mask 为 1..255，写入值只能位于自身 mask，orientation 与 half 的 mask 不得重叠；无效规则返回 BLOCK_PLACEMENT_INVALID。 */
    readonly placement?: BlockPlacementDefinition;
    /** 可选的方块掉落规则。物品初始化后解析 drops、silkDrop 和 table 引用。缺失引用会阻止物化。 */
    readonly loot?: BlockLootDefinition;
    /** 启用原生随机或计划刻，通过 block.tick 异步观察。 */
    readonly ticks?: BlockTickDefinition;
    /** 可选的原版材质类别，会沿用该类别的可燃、可替换、液体、阻挡移动、透明度及破坏规则；不会自动选择 renderLayer、collisionBoxes 或 occlusionBoxes。any 不可用于注册。省略时使用 stone。 */
    readonly material?: BlockMaterial;
    /** 可选的方块发光强度，有限数值 0..1。底层转换为 0..15 的亮度级别并向下取整；省略时为 0。 */
    readonly lightEmission?: number;
    /** 可选的方块光线阻挡级别，整数 0..15；显式值覆盖遮挡形状派生值，省略时按遮挡盒是否完整覆盖方块派生为 15 或 0。 */
    readonly lightBlock?: number;
    /** 可选的地面摩擦系数，必须是大于 0 的有限数值；省略时为 0.6。 */
    readonly friction?: number;
    /** 可选的破坏粒子重力系数，有限非负且转 float 后仍有限；省略时为 1。仅影响方块破坏时 TerrainParticle 每 tick 的竖直速度变化 gravity * 0.04，不改变掉落方块或实体物理。无效值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly gravity?: number;
    /** 可选的实体碰撞厚度，有限非负且转 float 后仍有限；省略为 0。参与 collisionThickness 回填和实体阴影高度，并且厚度大于 0 时原版 water-blocking 判断为 false；它不会改变任何 shape box 列表。无效时返回 BLOCK_PROPERTIES_INVALID。 */
    readonly thickness?: number;
    /** 可选的原始渲染层槽位索引，整数 0..8，对应引擎的九个渲染层；省略时为 3。 */
    readonly renderLayer?: number;
    /** 可选的光照 gamma 指数，须为有限非负数且转 float 后仍有限；省略时保留基础 Block 默认值 1.0。应用于世界平面着色与 AO 的 pow(shade, gamma)，gamma=0 时这些 shade 项为全亮。非法值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly brightnessGamma?: number;
    /** 可选季节着色开关，省略时为 false。true 必须显式配合 renderLayer 6 或 7，否则注册/物化返回 BLOCK_PROPERTIES_INVALID。启用后使用现有季节材质与 tint 路径，不提供叶片专用的生物群系植被色。 */
    readonly seasonTinted?: boolean;
    /** 可选的方块放置覆盖语义，省略时为 false。true 时允许原版方块放置/替换路径覆盖此方块；无效类型返回 BLOCK_PROPERTIES_INVALID。 */
    readonly canBuildOver?: boolean;
    /** 可选的火焰表概率设置，必须同时提供 spreadOdds 与 burnOdds 两个 0..2147483647 整数。省略时保留原始 FireBlock 表值；只影响原版 FireBlock，不改变 Material::isFlammable。无效值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly flammability?: BlockFlammabilityDefinition;
    /** 可选红石附着标记，省略时为 true。false 会影响按钮侧面支撑与红石火把侧面放置检查；顶部支撑采用独立判断。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly redstoneAttachable?: boolean;
    /** 是否创建原生红石 ConsumerComponent，省略为 false。true 在放置和区块重新加载时登记输入节点，Game.world.getCircuitState 可读取电力；实体创建及电路求值均由游戏线程执行。 */
    readonly redstoneConsumer?: boolean;
    /** 可选箱子遮挡开关。省略时沿用 isSolid()；显式值只控制上方材质通过 isSolidBlocking() 预检查后的开箱阻挡，不改一般 solidity、碰撞或渲染。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly obstructsChests?: boolean;
    /** 可选流体阻挡覆盖值。省略时保留原版判断：thickness>0 时不阻挡，否则依据材质 blocksMotion/solid；显式值覆盖最终结果。仅影响 LiquidBlockDynamic 水/熔岩流动，不改变方块形状或渲染。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly waterBlocking?: boolean;
    /** 可选寻路判定覆盖值。省略时沿用 !material.blocksMotion；显式值只影响寻路节点分类，不改变碰撞或几何。true 可能让寻路规划穿过仍有碰撞的方块。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly pathable?: boolean;
    /** 可选的水流覆盖掉落开关，省略时为 true。false 时水流或水桶覆盖方块前不调用 spawnResources；熔岩流动的特殊分支不受影响。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly waterSpreadDropsResources?: boolean;
    /** 可选比较器模拟输入，严格整数 0..15。省略表示不是比较器信号源；显式 0 也会设置 hasComparatorSignal。只供原版比较器读取，不产生直接红石电源，也不创建方块实体或容器。非法值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly comparatorSignal?: number;
    /** 可选资源掉落经验，整数 0..2147483647，省略为 0。只在 spawnResources 路径产生经验球，丝绸之触直接弹出资源不产生经验。经验球按原版拆分，单球最多 2477。非法值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly experienceDrop?: number;
    /** 可选丝绸之触掉落开关，省略为 true。false 时挖掘不会直接掉落方块物品，而是走普通 spawnResources/fortune 掉落流程。严格布尔值，非法值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly silkTouchable?: boolean;
    /** 可选永久火焰支撑标记，省略时为 false。true 时上方 FireBlock 不因雨、年龄增长或无燃料自灭而熄灭，邻格燃烧/蔓延仍继续。只设置 BurnsForever 属性，不改材质可燃性或火焰概率。非法类型返回 BLOCK_PROPERTIES_INVALID。 */
    readonly supportsEternalFire?: boolean;
    /** 可选活塞移动开关，省略或 true 时保持原版可移动行为。false 设置 Immovable 属性，活塞推进或粘性回缩遇到此方块会被阻止，不会因此破坏方块或改变方块实体规则。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly pistonMovable?: boolean;
    /** 关联 registerCustom("block_entity", ...) 登记的命名空间类型。 */
    readonly blockEntity?: ItemIdentifier;
    /** 可选的可滑动标记，省略或 false 时不标记。true 使 HeavyBlock 列扫描/下落逻辑将此方块视为可滑动方块；普通自定义 Block 不会因此自行启动掉落。非布尔值返回 BLOCK_PROPERTIES_INVALID。 */
    readonly canSlide?: boolean;
    /** 可选的原版步行、破坏和放置声音预设；省略时为 normal。 */
    readonly soundProfile?: BlockSoundProfile;
    /** 可选的自定义声音，与 soundProfile 不能同时指定；soundProfile 冲突或字段无效时返回 BLOCK_PROPERTIES_INVALID。 */
    readonly sound?: BlockSoundDefinition;
    /** 可选的创造模式物品栏分类；省略时为 all。 */
    readonly creativeCategory?: BlockCreativeCategory;
    /** 可选世界贴图方向随机化开关。true 对六面启用，false/省略禁用；也可按面传布尔对象，缺省面为 false。仅旋转世界表面 UV，不影响 GUI/手持图标。对象只接受六个面键，类型/字段错误返回 BLOCK_PROPERTIES_INVALID。 */
    readonly textureIsotropic?: boolean | BlockTextureIsotropicFaces;
    /** 可选的方块地图颜色，省略时保留所选 material 的默认颜色；显式颜色覆盖材质色。各分量必须在 0..1。 */
    readonly mapColor?: BlockMapColor;
    /** 可选的固定世界/GUI RGBA 表面乘数，通道为有限 0..1 数值，省略时为白色。它与 mapColor 独立，不是脚本回调；无效结构或通道返回 BLOCK_PROPERTIES_INVALID。 */
    readonly tintColor?: BlockTintColor;
    /** 可选的方块形状。省略时使用完整方块；用途列表省略时继承 boxes。boxes 继承为默认 visualBoxes 时逐盒 textures 生效，显式 visualBoxes 会替换 boxes 的视觉几何。可视盒每个面的纹理回退顺序为 Box.textures、方块级 textures、texture。三角网格叠加到盒子视觉之上。 */
    readonly shape?: BlockShapeDefinition;
    /** 模组自定义方块数据，保存为 JSON 对象供内容适配器和脚本读取。 */
    readonly data?: Readonly<Record<string, JsonValue>>;
  }

  /** 原生数据物品定义。客户端和服务端必须加载兼容的模组引擎及一致的物品定义。 */
  export interface ItemRegistryDefinition {
    /** 自定义物品命名空间 ID，必须属于注册模组，例如 example:token。 */
    readonly id: ItemIdentifier;
    /** 物品显示名称，不能为空。 */
    readonly name: string;
    /** 游戏语言到显示名称的映射。名称在客户端显示时读取当前游戏语言，物品 ID 与存档标识使用命名空间 ID。 */
    readonly nameTranslations?: Readonly<Record<string, string>>;
    /** 最大堆叠数，范围 1 到 255；省略时使用 64。 */
    readonly maxStackSize?: number;
    /** 最大耐久值，范围 0 到 32767；省略或传 0 表示不可损耗。 */
    readonly maxDamage?: number;
    /** 物品图标标识。先匹配 atlas.items tile；未命中时若包含 /、反斜杠或 .，则按 InUserPackage 纹理路径加载，路径需由活动资源包资源清单解析。省略、空字符串或纹理资源缺失时显示 error 图标。动态纹理缓存随资源包 generation 变化清除，首次使用时在 UI/渲染线程同步加载。 */
    readonly icon?: string;
    /** 是否使用手持姿势；省略时为 false。 */
    readonly handEquipped?: boolean;
    /** 是否以 aux 区分堆叠；省略时为 false。 */
    readonly stackedByData?: boolean;
    /** 使用动画；可选 none/eat/drink/block/bow/camera。food 存在且省略时默认 eat。 */
    readonly useAnimation?: "none" | "eat" | "drink" | "block" | "bow" | "camera";
    /** 最大使用时长，单位为整数 tick。food 存在且省略时默认 32。 */
    readonly useDuration?: number;
    /** 创造模式物品栏分类；省略时为 miscellaneous。 */
    readonly category?: "all" | "buildingBlocks" | "decorations" | "tools" | "miscellaneous";
    /** 可参与原版附魔台与脚本附魔的槽位。省略时为空数组。 */
    readonly enchantSlots?: readonly EnchantmentSlot[];
    /** 原版附魔台权重，整数 0..32767；省略时为 0。 */
    readonly enchantValue?: number;
    /** 可选的食物组件，字段与 0.15.10 FoodItemComponent 对应。 */
    readonly food?: FoodItemComponentDefinition;
    /** 可选的种子组件。registerItem 只校验结构；实际方块引用在物品物化时解析。 */
    readonly seed?: SeedItemComponentDefinition;
    /** 可选的原生工具行为，进入攻击伤害、挖掘速度、特殊采集判定与耐久扣减路径。引用方块在物品物化时解析。 */
    readonly tool?: ItemToolDefinition;
    /** 可选的原生护甲组件。slot 与 defense 必填，其他字段控制附魔值和耐久。 */
    readonly armor?: ItemArmorDefinition;
    /** 玩家使用或发射器激活时生成原版投射物。与 food 互斥。 */
    readonly projectile?: ItemProjectileDefinition;
    /** 可选的熔炉燃料定义。可直接给燃烧 tick 数，也可传 { burnTicks, aux? }；范围与辅助值语义见 ItemFuelDefinition。 */
    readonly fuel?: ItemFuelDefinition | number;
    /** 模组自定义物品数据，保存为 JSON 对象供内容适配器和脚本读取。 */
    readonly data?: Readonly<Record<string, JsonValue>>;
  }

  /** 投掷采用所选原版类型的速度、命中行为、实体外观、存档与联网格式。 */
  export interface ItemProjectileDefinition {
    readonly type: "snowball" | "egg" | "experienceBottle";
  }

  /** 自定义方块的原生刻配置。 */
  export interface BlockTickDefinition {
    /** 已进入模拟范围的区块按原版随机取样。默认 false。 */
    readonly random?: boolean;
    /** 权威服务端原生放置后开始计时，计划刻沿区块 tick 队列存档。 */
    readonly scheduled?: {
      /** 延迟的游戏 tick 数，整数 1..12000。 */
      readonly delay: number;
      /** true 时按实际处理时间重新计时，默认 false。 */
      readonly repeat?: boolean;
    };
  }

  /** 自定义原生工具配置。全部字段可选，空对象保留基础 Item 默认行为；不自动设置堆叠数、耐久上限、手持姿势或附魔槽。 */
  export interface ItemToolDefinition {
    /** 原生基础攻击伤害，整数 0..2147483647，默认 0；其他战斗规则和附魔仍由原版路径处理。 */
    readonly attackDamage?: number;
    /** 默认挖掘速度，须为正数且可表示为有限正 float，默认 1。实际速度还乘原版效率附魔系数，乘积饱和到 float 最大值。 */
    readonly defaultDestroySpeed?: number;
    /** 指定方块的挖掘速度覆盖表；键是已注册小写命名空间方块 ID，值须为可表示为有限正 float 的数。默认空表。 */
    readonly destroySpeeds?: Readonly<Partial<Record<BlockIdentifier, number>>>;
    /** canDestroySpecial 判定允许的方块资源 ID 列表，默认空数组，不允许重复。方块存在性在物品物化时解析，不保证其他掉落规则一定产出物品。 */
    readonly harvestBlocks?: readonly BlockIdentifier[];
    /** hurtEnemy 路径每次耐久消耗，整数 0..32767，默认 2；实际损耗还受原版耐久/附魔规则影响。 */
    readonly attackDurabilityCost?: number;
    /** mineBlock 路径每次耐久消耗，整数 0..32767，默认 2；实际损耗还受原版耐久/附魔规则影响。 */
    readonly miningDurabilityCost?: number;
    /** 原生工具生效的 aux 上界，不包含该值，整数 0..32767。省略时所有 aux 均生效。达到上界后使用耗尽伤害/速度，并关闭特殊采集权限。 */
    readonly activeUntilAux?: number;
    /** 达到 activeUntilAux 后的基础攻击伤害，非负整数，省略为 0。每次攻击读取当前 ItemInstance 的 aux。 */
    readonly depletedAttackDamage?: number;
    /** 达到 activeUntilAux 后的挖掘速度，有限正 float，省略为 1。每次挖掘读取当前 ItemInstance 的 aux。 */
    readonly depletedDestroySpeed?: number;
  }

  /** 自定义原生护甲配置。护甲物品物化时 maxStackSize 固定为 1，显式指定其他值返回 ITEM_INVALID_ARMOR。纹理只适用于原版 Humanoid armor 层。 */
  export interface ItemArmorDefinition {
    /** 装备槽，必须为 helmet、chestplate、leggings 或 boots。 */
    readonly slot: "helmet" | "chestplate" | "leggings" | "boots";
    /** 护甲值，整数 0..25。运行时总护甲值会限制为 25。 */
    readonly defense: number;
    /** 原版附魔台权重，整数 0..32767，省略为 0。 */
    readonly enchantValue?: number;
    /** 耐久上限，整数 0..32767；省略时沿用物品顶层 maxDamage。 */
    readonly durability?: number;
    /** helmet/chestplate/boots 通用 Humanoid armor 层纹理路径。按活动资源包 InUserPackage 加载，非空且最长 512 字符，禁止 NUL、.. 和反斜杠；缺失文件遵循 TextureGroup 默认回退。无有效层纹理时不绘制该层。 */
    readonly texture?: string;
    /** leggings 独立 Humanoid armor 层纹理路径，校验同 texture；省略时沿用 texture。 */
    readonly leggingsTexture?: string;
    /** 是否支持原版炼药锅染色/清洗。省略为 false。为 true 时 customColor NBT 保存染色值；需有对应 Humanoid armor texture 层才会显示染色，否则颜色值保留但不绘制。 */
    readonly dyeable?: boolean;
  }

  /** 自定义物品的熔炉燃料定义。FurnaceBlockEntity 和燃料槽控制器使用同一份已物化配置，未匹配自定义燃料时继续查询原版燃料表。
   * @remarks 新客户端和服务端通过 namespacedContainerData 握手能力位后，可同步熔炉最近燃料来源的动态物品资源 ID；普通容器槽本身已有资源 ID 序列化。
   */
  export interface ItemFuelDefinition {
    /** 燃烧 tick 数，必须是整数，范围 1..32767。 */
    readonly burnTicks: number;
    /** 匹配物品 aux 的整数。省略或设为 -1 时匹配该物品的任意 aux；0..32767 时仅匹配相同 aux。 */
    readonly aux?: number;
  }

  /** 0.15.10 原生食物物品组件定义。 */
  export interface FoodItemComponentDefinition {
    /** 食用后恢复的饥饿值，必须是整数；省略时为 0。 */
    readonly nutrition?: number;
    /** 饱和度系数，可传有限数值或 poor/low/normal/good/max/supernatural；省略时为 normal。 */
    readonly saturation_modifier?: number | "poor" | "low" | "normal" | "good" | "max" | "supernatural";
    /** 是否按肉类食物处理；省略时为 false。 */
    readonly is_meat?: boolean;
    /** 食用后转换成的原版物品名或命名空间物品 ID；省略时不转换。 */
    readonly using_converts_to?: string;
    /** 食用音效事件名；省略时为 random.burp。 */
    readonly eat_sound?: string;
    /** 食用后尝试施加的状态效果。 */
    readonly effects?: readonly FoodItemEffectDefinition[];
  }

  /** 食用后施加的原版或自定义 MobEffect。使用小写名称或资源 ID，例如 speed、example:chill。 */
  export interface FoodItemEffectDefinition {
    /** MobEffect 名称或小写资源 ID。资源初始化时先物化已注册状态效果，再构建 Item/FoodItemComponent，因此已注册的自定义效果可被解析。未注册或拼写不匹配的名称仍按原版行为忽略。 */
    readonly name?: string;
    /** 效果持续秒数，必须是非负整数且不超过 int 安全转换上限。省略时为 1 秒。 */
    readonly duration?: number;
    /** 效果强度，必须是整数；省略时为 1。 */
    readonly amplifier?: number;
    /** 触发概率，必须为有限数值；省略时为 1。 */
    readonly chance?: number;
  }

  /** 0.15.10 原生种子物品组件定义。 */
  export interface SeedItemComponentDefinition {
    /** 播种后生成的方块名；registerItem 阶段只校验字符串，物品物化时解析方块引用。 */
    readonly crop_result: string;
    /** 允许播种的地面方块名；物品物化时解析方块引用，缺失引用会使该批物品物化失败。 */
    readonly plant_at: string;
  }

  /** 内容注册 API。方块、BlockItem 和数据物品对象可动态创建。自定义内容需要客户端和服务端运行兼容引擎并加载一致定义。 */
  export interface RegistryApi {
    /** @side server。客户端调用返回 SERVER_ONLY_API。 */
    /** 注册自定义方块定义。需要 registry.block；运行时创建动态 Block 与对应 BlockItem。 */
    /** @param definition 命名空间 ID、名称、terrain 纹理、挖掘硬度、爆炸抗性及可选的复合盒子形状。 */
    /** @throws BLOCK_TEXTURES_INVALID 方块级 textures 或最终 visualBoxes 中 Box.textures 不是对象、包含未知面名、非字符串或空纹理名。 */
    /** @throws BLOCK_SHAPE_INVALID 形状/三角结构无效、顶点数不为 3、未知外层字段、坐标/UV/color/normal 通道无效或越界、normal 为零向量、三个位置共线。 */
    /** @throws BLOCK_TEXTURES_INVALID 方块级 textures、最终 visualBoxes 中 Box.textures 或 triangle.texture 无效。 */
    /** @throws BLOCK_PROPERTIES_INVALID 材质、声音预设/自定义声音冲突、物品栏分类、地图颜色或数值属性不受支持或超出范围。 */
    registerBlock(definition: BlockRegistryDefinition): Promise<RegistryResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。 */
    /** 注册自定义原生数据物品。需要 registry.item；在资源初始化阶段创建动态 Item 对象。客户端和服务端需使用兼容引擎及一致定义。 */
    /** @param definition 命名空间 ID、显示名、堆叠/耐久上限、图标、使用动画/时长、分类和可选组件；food/seed/fuel/tool 结构在此处校验，seed/tool 方块 ID 在物品物化时解析。tool 提供原生攻击、挖掘、特殊采集与耐久行为；handEquipped/enchantSlots/enchantValue/maxDamage 仍须按需显式设置。 */
    /** @throws ITEM_INVALID_TOOL 工具含未知字段、类型/范围错误、无效资源 ID 或重复 harvestBlocks；ITEM_TOOL_BLOCK_NOT_FOUND 工具引用的方块在物化时不存在，该批物品物化失败并中止开世界。 */
    /** @throws ITEM_INVALID_PROJECTILE 投射物类型或字段无效，或同时定义 food。ITEM_PROJECTILE_PROFILE_UNAVAILABLE 所选原生投掷行为未初始化，物化失败。 */
    /** @throws REGISTRY_INVALID_DEFINITION fuel 不是整数 tick 数或 { burnTicks, aux? }、燃烧时长/aux 越界；ITEM_COMPONENT_INVALID_DEFINITION food/seed 结构或字段类型不合法，或 seed 引用方块不存在。已注册 MobEffect 的 food.effects.name 会在 Item 构建前解析，未注册或不匹配名称按原版行为忽略。 */
    registerItem(definition: ItemRegistryDefinition): Promise<RegistryResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。 */
    /** 登记自定义实体。需要 registry.entity；通过 Game.entity.spawn 生成。 */
    /** @param definition 当前模组命名空间实体 ID、可选名称和原生基础类型、生命及外观配置。 */
    /** @throws ENTITY_INVALID_DEFINITION 原生类型或实体属性无效。 */
    registerEntity(definition: EntityRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.fluid；资源加载阶段创建独立 identity 的动态/静态流体方块 pair 和 BlockItem，data.bucket 可创建可拾取/放置流体源的 namespaced 桶物品。客户端与服务端需加载一致定义。 */
    /** @param definition 流体 ID、可选名称以及 materialProfile、flowing/still 纹理、可选 flow 和 bucket 参数。 */
    /** @throws FLUID_INVALID_DEFINITION materialProfile、textures 或必填字段无效；FLUID_INVALID_BUCKET bucket 结构错误；FLUID_INVALID_FLOW 流动参数越界；REGISTRY_ID_CONFLICT 桶 ID 冲突；FLUID_ITEM_MATERIALIZATION_FAILED 流体或桶物品创建失败。 */
    registerFluid(definition: FluidRegistryDefinition): Promise<RegistryResult>;
    /** 在注册阶段登记生物群系，资源加载阶段物化。需要 registry.biome。 */
    /** @param definition 命名空间 ID、可选名称、原生属性及依赖。 */
    registerBiome(definition: BiomeRegistryDefinition): Promise<RegistryResult>;
    /** 从当前已连接世界读取一个已物化生物群系。两端均可调用，需要 registry.read。 */
    /** @param resourceId 命名空间 ID 或原版兼容别名。结果始终返回规范 ID。 */
    /** @param options 通用兼容选项。 */
    getBiomeDefinition(resourceId: BiomeIdentifier, options?: RequestOptions): Promise<BiomeDefinitionSnapshot>;
    /** 返回已物化的原版和模组生物群系，按规范 ID 排序。两端均可调用，需要 registry.read。 */
    /** @param options 通用兼容选项。 */
    listBiomes(options?: RequestOptions): Promise<readonly BiomeDefinitionSnapshot[]>;
    /** @side server。需要 registry.enchantment；附魔 ID 是当前模组命名空间资源 ID。定义用于原版附魔槽、兼容性、成本、附魔书、NBT 与伤害效果计算，冲突目标必须已注册且不能指向自身。联机双方需加载兼容定义。 */
    /** @param definition 命名空间附魔 ID、可选名称和必需 data。primarySlots 与 secondarySlots 都须为数组且至少一者非空，conflicts 只能引用已注册附魔。 */
    /** @throws REGISTRY_INVALID_DEFINITION 字段/槽位或数值无效；ENCHANT_CONFLICT_NOT_FOUND conflicts 目标未注册；ENCHANT_INVALID_DEFINITION conflicts 指向自身；REGISTRY_MOD_NAMESPACE ID 不属于当前模组；REGISTRY_ID_CONFLICT 重复 ID。 */
    registerEnchantment(definition: EnchantmentRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.effect；状态效果会物化为动态 MobEffect，分配数值 ID >=24。资源初始化时动态 MobEffect 先于 Item/FoodItemComponent 物化，以支持食物引用自定义效果。所有使用动态效果的兼容客户端需预载相同定义。 */
    /** @param definition 命名空间效果 ID、可选名称和必填 data，包含 harmful/color/icon/durationModifier/modifiers。icon 字符串使用活动资源包 InUserPackage 纹理路径，详情页与主 HUD 均可绘制；主 HUD 按屏幕可用空间容纳效果，不限制效果 ID。 */
    /** @throws EFFECT_INVALID_DEFINITION data 缺失、含未知字段或字段类型/数值不合法；EFFECT_ID_CONFLICT 资源 ID 已注册。 */
    registerEffect(definition: EffectRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.read；在游戏线程读取已物化 MobEffect 的只读 JSON 快照。 */
    /** @param resourceId 已注册的原版或动态状态效果资源 ID。 */
    /** @throws EFFECT_NOT_FOUND 资源 ID 未注册；WORLD_NOT_CONNECTED 未连接世界。 */
    getEffectDefinition(resourceId: ItemIdentifier): Promise<EffectDefinitionSnapshot>;
    /** @side server。需要 registry.read；在游戏线程读取已物化附魔的值快照，无写入事件。执行前复核宿主与世界代数。 */
    /** @param resourceId 原版或动态附魔的非空命名空间资源 ID。numericId 仅作会话诊断；兼容组与显式 conflicts 的边界见 EnchantmentDefinitionSnapshot。 */
    /** @throws INVALID_OPERATION_ARGUMENTS 参数不是非空字符串；ENCHANT_NOT_FOUND 未注册；WORLD_NOT_CONNECTED 未连接世界；SERVER_ONLY_API 客户端调用。 */
    getEnchantmentDefinition(resourceId: EnchantmentIdentifier): Promise<EnchantmentDefinitionSnapshot>;
    /** @side server。需要 registry.read；调用原生附魔成本虚方法，返回值副本，不扣除经验、不修改物品、无写入事件。 */
    /** @param resourceId 原版或动态附魔的非空命名空间资源 ID。 */
    /** @param level 附魔等级整数，须位于定义 minLevel..maxLevel。 */
    /** @throws INVALID_OPERATION_ARGUMENTS 参数类型错误；ENCHANT_NOT_FOUND 未注册；ENCHANT_LEVEL_OUT_OF_RANGE 等级超出定义范围；WORLD_NOT_CONNECTED 未连接世界；SERVER_ONLY_API 客户端调用。 */
    getEnchantmentCosts(resourceId: EnchantmentIdentifier, level: number): Promise<EnchantmentCostsSnapshot>;
    /** @side server。需要 registry.recipe；注册时校验 shaped/shapeless/smelting 字段，物品存在性延迟到 Item 表物化后解析。 */
    /** @param definition 3×3 工作台或熔炉配方 ID、可选名称、图样/输入和单一结果。工作台每格原料固定一件，结果数量不能超过物品堆叠上限。 */
    /** @throws RECIPE_INVALID_DEFINITION 不支持的配方结构、未知字段/userData、原料数量或产物堆叠数不合法；RECIPE_ITEM_NOT_FOUND 物化时找不到原料或产物，物化失败会中止开世界。 */
    registerRecipe(definition: RecipeRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.particle。通过 Game.world.spawnParticle 使用登记的 ID。 */
    /** @param definition 当前模组命名空间粒子 ID、可选名称和生命周期、大小、重力、颜色及纹理配置。 */
    /** @throws PARTICLE_INVALID_DEFINITION 不支持的属性、数值范围或纹理键。 */
    registerParticle(definition: ParticleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.sound。已加载客户端按注册 ID 从活动资源包解析并播放。 */
    /** @param definition 当前模组命名空间声音 ID、可选名称以及资源包文件、音量和音高。 */
    /** @throws SOUND_INVALID_DEFINITION 音频资源键或声音参数不合法。 */
    registerSound(definition: SoundRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.lootTable。自定义方块通过 loot.table 引用加权掉落表。 */
    /** @param definition 当前模组命名空间掉落表 ID 和加权掉落池，池项引用原版或已注册物品。 */
    /** @throws LOOT_TABLE_INVALID 掉落表结构无效。物品初始化后找不到引用会报 LOOT_TABLE_ITEM_NOT_FOUND。 */
    registerLootTable(definition: LootTableRegistryDefinition): Promise<RegistryResult>;
    /** @side server。登记 attribute 时需要 registry.attribute，其他扩展类型需要 registry.custom。 */
    /** @param kind 内容类型名，只能使用小写英文字母、数字、下划线、连字符和句点，长度最多 64。内置类型须使用对应的专用方法。 */
    /** @param definition 由当前模组命名空间提供的资源 ID、可选名称和 JSON 兼容数据。未接入原生运行时的类型会保留为定义。 */
    registerCustom(kind: "block_entity", definition: BlockEntityRegistryDefinition): Promise<RegistryResult>;
    /** @param kind 结构类型标识，填写 structure。 */
    /** @param definition 可供 placeStructure 按 ID 放置的完整结构定义。 */
    registerCustom(kind: "structure", definition: WorldStructureRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.custom；按相同种子和坐标在生成新地形时应用。最多 64 条。 */
    /** @param kind 维度类型标识，填写 dimension。 */
    /** @param definition 当前模组命名空间维度 ID 和基础生成器配置。 */
    registerCustom(kind: "dimension", definition: DimensionRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.attribute；验证有限 min/default/max、默认clientSyncable/persistent=true以及精确entityTypes自动附加规则。 */
    /** @param kind 原生自定义属性类型。 */
    /** @param definition 当前模组命名空间内的定义，注册冻结后拒绝。 */
    registerCustom(kind: "attribute", definition: AttributeRegistryDefinition): Promise<RegistryResult>;
    /** 在新生成区块应用替换规则。 */
    /** @param kind 地形替换规则类型标识，填写 terrain_rule。 */
    /** @param definition 当前模组命名空间规则 ID 和维度、方块、垂直范围及确定性概率条件。 */
    registerCustom(kind: "terrain_rule", definition: TerrainRuleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.custom。最多 32 条生成规则，每个新区块最多生成一个具名结构。 */
    /** @param kind 结构生成规则类型标识，填写 structure_generation。 */
    /** @param definition 当前模组命名空间规则 ID、结构引用及新区块选位条件。 */
    registerCustom(kind: "structure_generation", definition: StructureGenerationRegistryDefinition): Promise<RegistryResult>;
    /** @param kind 小写扩展类型名，内置内容使用对应的专用方法。 */
    /** @param definition 当前模组命名空间资源 ID 和 JSON 数据，运行时行为取决于该类型的原生适配器。 */
    registerCustom(kind: string, definition: ExtensibleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.read。读取任意内置或扩展类型已经登记的定义。 */
    /** @param kind 内容类型名。 */
    /** @param id 完整命名空间资源标识。 */
    get(kind: string, id: string): Promise<RegistryResult>;
    /** @side server。需要 registry.read；未找到时返回 found:false 的结构化结果。 */
    /** @param kind 要查询的内置或扩展内容类型名。 */
    /** @param id 完整命名空间资源标识。 */
    find(kind: string, id: string): Promise<RegistryResult>;
    /** @side server。需要 registry.read；返回当前模组可见的定义副本和注册表修订号，省略 kind 时返回全部类型。 */
    /** @param kind 可选内容类型名，省略时枚举当前可见的全部类型。 */
    list(kind?: string): Promise<RegistryListResult>;
    /** @side server。需要 registry.read；冻结整个注册表并返回自定义 kind 定义快照，不能用于内置 block/item/entity/enchantment/effect。kind="fluid" 返回定义 JSON 快照；资源加载阶段会另外物化已注册流体方块对和可选桶物品，本方法不会触发该流程。调用前应完成全部注册写入。 */
    /** @param kind 非空自定义类型名。 */
    materializeCustom(kind: string): Promise<RegistryMaterializeResult>;
  }

  /** 游戏内 UI 操作请求。文本 UTF-8 最多 65535 字节且不得含 NUL。 */
  export interface UiMessageOptions {
    /** 当前 toast 不接受该字段，提供时返回 UI_TOAST_DURATION_UNSUPPORTED。 */
    readonly durationMs?: number;
    /** 远程客户端默认允许 toast；显式 false 时返回 UI_TOAST_REMOTE_WORLD_DISABLED。 */
    readonly remoteWorld?: boolean;
  }

  export interface UiTextResult {
    readonly accepted: true;
    readonly playerCount: number;
  }

  export interface UiTargetTextResult {
    readonly accepted: true;
    readonly playerCount: 1;
    /** 实际接收玩家名。 */
    readonly playerId: PlayerId;
  }

  export interface UiToastOptions extends RequestOptions {
    /** 兼容字段，当前传入任意值都会返回 UI_TOAST_DURATION_UNSUPPORTED。 */
    readonly durationMs?: number;
    /** 默认 true，false 时在连接远程世界的客户端返回 UI_TOAST_REMOTE_WORLD_DISABLED。 */
    readonly remoteWorld?: boolean;
  }

  /** 本地原版音效播放参数。 */
  export interface UiSoundOptions extends RequestOptions {
    /** 音量比例，范围 0..1，默认 1。 */
    readonly volume?: number;
    /** 音调比例，必须为正有限数值，默认 1。 */
    readonly pitch?: number;
  }

  /** 本地音效请求已接受。客户端静音设置仍可使声音不可听。 */
  export interface UiSoundResult {
    readonly accepted: true;
    readonly playerCount: 1;
    readonly soundId: string;
  }

  /** 普通玩家消息的发送 Promise 无业务结果对象。 */
  export type PlayerMessageSendResult = void;

  /** 游戏内 UI host API。所有 before/after gate 使用独立可重入调度和每模组冻结 payload，不阻塞普通事件 FIFO。 */
  /** 客户端原生模组对话框内容。所有长度限制均按 UTF-8 字节计。 */
  export interface UiDialogDefinition {
    /** 非空标题，最多 512 字节。 */
    readonly title: string;
    /** 正文，最多 4096 字节，可为空。 */
    readonly message: string;
    /** 确认按钮文本，非空且最多 128 字节。 */
    readonly acceptLabel: string;
    /** 第二个按钮的文本，非空且最多 128 字节。省略时只显示确认按钮。 */
    readonly declineLabel?: string;
  }

  /** 玩家选择了确认、第二个按钮，或通过返回键或界面切换关闭。 */
  export type UiDialogChoice = "accepted" | "declined" | "dismissed";

  /** 原生界面控件坐标使用 designWidth/designHeight，默认设计空间为 1000×600。 */
  export interface UiScreenControlBase {
    /** 界面内唯一、稳定的非空控件标识，最多 128 UTF-8 字节。 */
    readonly id: string;
    /** 控件相对内容区域左上角的设计坐标，须为 0..16384 的有限数值。 */
    readonly x: number;
    readonly y: number;
    /** 控件设计尺寸，须大于 0 且不超过 16384。 */
    readonly width: number;
    readonly height: number;
    /** 默认 true。按钮与滚动列表为 false 时停止接受操作。 */
    readonly enabled?: boolean;
    /** 默认 true。false 隐藏控件。 */
    readonly visible?: boolean;
  }

  export type UiScreenColor = readonly [number, number, number] | readonly [number, number, number, number];

  export interface UiScreenButton extends UiScreenControlBase {
    readonly type: "button";
    /** 原生按钮文字，最多 16384 UTF-8 字节。 */
    readonly text?: string;
    /** 点击时送入 ui.screen.action.action 的字符串，默认 click。 */
    readonly action?: string;
    /** 可选原生纹理按钮图像，路径相对活动资源包 InUserPackage。 */
    readonly texture?: string;
    /** 按钮图像的像素原点，默认 [0,0]。 */
    readonly uv?: readonly [number, number];
    /** 按钮图像的像素区域宽高，默认等于 textureSize。 */
    readonly uvSize?: readonly [number, number];
    /** 完整按钮材质的像素宽高，各分量大于 0，默认 [256,256]。 */
    readonly textureSize?: readonly [number, number];
    /** 仅 mode:"hud"。按下立即发送 value:true，松开、失焦或取消发送 value:false。持有期间的界面更新保留按压状态。关闭与世界退出时也应在 ui.screen.closed/level.leave 处理器清除脚本按压状态。 */
    readonly hold?: boolean;
  }

  export interface UiScreenLabel extends UiScreenControlBase {
    readonly type: "label";
    /** 原样显示并按原生字体换行的文字，最多 16384 UTF-8 字节。 */
    readonly text?: string;
    /** 各分量为 0..1 的 RGB 或 RGBA，默认白色。 */
    readonly color?: UiScreenColor;
  }

  export interface UiScreenProgress extends UiScreenControlBase {
    readonly type: "progress";
    /** 0..1 的有限填充比例，默认 0。 */
    readonly value?: number;
    /** 原生进度条中间的可选文字。 */
    readonly text?: string;
    /** 0..1 的 RGB 或 RGBA 填充色。 */
    readonly color?: UiScreenColor;
    /** 填充方向：0 从下向上，1 从右向左，2 从上向下，3 从左向右；默认 3。 */
    readonly direction?: 0 | 1 | 2 | 3;
    /** 可选进度材质。按 value 裁剪纹理与目标区域，路径相对活动资源包 InUserPackage。 */
    readonly texture?: string;
    /** 进度材质的像素原点，默认 [0,0]。 */
    readonly uv?: readonly [number, number];
    /** 材质中完整进度图的像素宽高，默认等于 textureSize。 */
    readonly uvSize?: readonly [number, number];
    /** 完整材质的像素宽高，默认 [256,256]，各分量必须大于 0。 */
    readonly textureSize?: readonly [number, number];
  }

  export interface UiScreenImage extends UiScreenControlBase {
    readonly type: "image";
    /** 活动资源包 InUserPackage 中的相对纹理路径，最多 512 字节。 */
    readonly texture: string;
    /** 纹理像素原点，默认 [0,0]。 */
    readonly uv?: readonly [number, number];
    /** 选取的纹理像素区域尺寸，默认等于 textureSize。 */
    readonly uvSize?: readonly [number, number];
    /** 完整纹理像素宽高，默认 [256,256]，各分量必须大于 0。 */
    readonly textureSize?: readonly [number, number];
  }

  export interface UiScreenScrollItem {
    /** 同一滚动列表内唯一的非空项目标识。 */
    readonly id: string;
    /** 按原生字体拆行的正文，每项最多 16384 UTF-8 字节。 */
    readonly text: string;
    /** 提供后该项可点击，事件 value 为该项目 id。 */
    readonly action?: string;
    readonly enabled?: boolean;
  }

  export interface UiScreenScroll extends UiScreenControlBase {
    readonly type: "scroll";
    /** 最多 4096 项，支持触摸拖动、滚轮和原生滚动条。 */
    readonly items?: readonly UiScreenScrollItem[];
  }

  export interface UiScreenDisplayItem {
    /** 已注册的原版或自定义命名空间物品 ID。 */
    readonly id: ItemIdentifier;
    /** 默认 1，范围 1..255。 */
    readonly count?: number;
    /** 默认 0，范围 0..32767。 */
    readonly aux?: number;
  }

  export interface UiScreenItem extends UiScreenControlBase {
    readonly type: "item";
    /** 由原生 ItemRenderer 绘制的只读物品图示，null 显示空槽。 */
    readonly item?: UiScreenDisplayItem | null;
  }

  export type UiScreenControl = UiScreenButton | UiScreenLabel | UiScreenProgress | UiScreenImage | UiScreenScroll | UiScreenItem;

  /** 原生库存槽操作规则。slot 始终是实际库存索引，role 和 label 只描述用途。玩家与自动化规则在原生执行，机器内部事务仍可写入产物。 */
  export interface ContainerSlotRule {
    /** 真实库存索引，必须处于 0 到 size - 1，同一规则数组中唯一。 */
    readonly slot: number;
    /** 原模组界面的槽 ID，用于对应原布局。 */
    readonly guiSlotId?: number;
    /** 槽位用途，例如 input、output、fuel、catalyst、charge。用途名称不自动增加限制。 */
    readonly role?: string;
    /** 客户端显示的槽位标签，模组应按本机游戏语言提供。 */
    readonly label?: string;
    /** 是否允许玩家放入，默认 true。 */
    readonly canInsert?: boolean;
    /** 是否允许玩家取出，默认 true。 */
    readonly canExtract?: boolean;
    /** 是否允许漏斗等自动化插入，默认 true。 */
    readonly automationInsert?: boolean;
    /** 是否允许自动化抽取，默认 true。 */
    readonly automationExtract?: boolean;
    /** 外来插入的物品白名单，省略为任意物品，空数组拒绝插入。aux 省略时接受该物品全部辅助值。 */
    readonly allowedItems?: readonly { readonly id: ItemIdentifier; readonly aux?: number }[];
    /** 该槽允许的最大堆叠数，整数 1 到 255，同时受物品本身的上限约束。 */
    readonly maxCount?: number;
    /** playerSlotMaskField 指定的 int 中必须置位的索引，范围 0 到 30。 */
    readonly playerMaskBit?: number;
    /** 控制界面是否显示该槽，默认 true。原生玩家权限仍由注册规则验证。 */
    readonly visible?: boolean;
    /** 破坏库存时不掉落该槽内容，适用于只读的配方示意物品。 */
    readonly noDrop?: boolean;
  }

  export interface UiScreenDefinition {
    /** 默认 screen。hud 将原生控件叠加在游戏 HUD，保留其它区域的游戏输入，菜单打开时暂停显示。hud 使用 button/label/progress/image/item，容器和滚动列表沿用 screen 模式。 */
    readonly mode?: "screen" | "hud";
    /** machine 使用原生熔炉式布局：全宽标题、左侧完整背包、右侧独立机器工作区，槽位与控件共享该工作区设计坐标。无 container 的零槽界面使用全内容区。仅用于 screen。 */
    readonly layout?: "machine";
    /** 非空原生界面标题，最多 512 UTF-8 字节。 */
    readonly title: string;
    /** 设计空间宽高，范围 1..16384，默认分别为 1000 和 600。 */
    readonly designWidth?: number;
    readonly designHeight?: number;
    /** 最多 256 个原生控件，id 在该界面内唯一。 */
    readonly controls: readonly UiScreenControl[];
    /** 绑定本机玩家可访问的原生方块实体容器。库存由原生菜单持有；默认 controls 位于底部，layout:"machine" 时位于右侧工作区。本地绑定可直接打开，无需先调用 openContainerAt。 */
    readonly container?: {
      /** 必须显式填写玩家当前维度。远程客户端须已有同位置的原生容器会话。 */
      readonly dimensionId: DimensionId;
      /** 整数方块坐标，目标需已加载并位于玩家 8 格交互范围内。 */
      readonly position: Vec3i;
      /** 对应真实库存索引的标签与显示状态。界面不能改写方块实体注册时的权限。 */
      readonly slots?: readonly UiScreenContainerSlot[];
    };
  }

  /** 物理槽位的界面描述。坐标只影响显示与命中区域，不能改写注册的服务端库存权限。 */
  export interface UiScreenContainerSlot extends ContainerSlotRule {
    /** layout:"machine" 中的槽位左上角设计坐标，省略时由原生布局排列。 */
    readonly x?: number;
    readonly y?: number;
    /** 槽位设计宽高，必须大于 0。四个坐标/尺寸字段需一同提供。 */
    readonly width?: number;
    readonly height?: number;
  }

  export interface UiScreenReceipt {
    /** 当前模组及宿主/世界世代中的唯一界面实例 ID。 */
    readonly screenId: string;
    /** 更新时须原样回传的会话标识。 */
    readonly sessionId: string;
    /** 当前修订号，打开时为 0，每次成功更新加 1。 */
    readonly revision: number;
  }

  export interface UiScreenControlPatch {
    readonly id: string;
    /** 更新既有控件在设计空间中的横、纵坐标，各为 0..16384 的有限数值；尺寸与 action 绑定保持不变。 */
    readonly x?: number;
    readonly y?: number;
    readonly text?: string;
    readonly value?: number;
    readonly enabled?: boolean;
    readonly visible?: boolean;
    /** 仅用于 scroll 控件。 */
    readonly items?: readonly UiScreenScrollItem[];
    /** 仅用于只读 item 控件。 */
    readonly item?: UiScreenDisplayItem | null;
    /** 仅用于 image/progress/button 控件，更新活动资源包内的相对材质路径。 */
    readonly texture?: string;
    /** 更新材质完整像素宽高，各分量大于 0，最多 32768。 */
    readonly textureSize?: readonly [number, number];
    /** 材质像素原点，各分量 0..32768。 */
    readonly uv?: readonly [number, number];
    /** 选取的材质像素区域宽高，各分量 0..32768。 */
    readonly uvSize?: readonly [number, number];
    /** 仅用于 progress 控件，0 下到上、1 右到左、2 上到下、3 左到右。 */
    readonly direction?: 0 | 1 | 2 | 3;
  }

  export interface UiScreenPatch {
    readonly sessionId: string;
    /** 从最近一次成功的打开或更新回执取得，须与当前修订完全相同。 */
    readonly expectedRevision: number;
    readonly title?: string;
    /** 已存在控件的内容更新，标题单独更新时可传空数组。 */
    readonly controls: readonly UiScreenControlPatch[];
    /** 更新已绑定库存的标签与显示状态，slot 集合须与打开界面时相同，不能更换目标容器。 */
    readonly containerSlots?: readonly UiScreenContainerSlot[];
  }

  export interface UiScreenCloseResult extends UiScreenReceipt { readonly closed: true; }

  export interface UiScreenBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    /** open 阶段为空字符串，update/close 阶段为原样回传的实例 ID。 */
    readonly screenId: string;
    readonly requested: UiScreenDefinition | UiScreenPatch | Readonly<Record<string, never>>;
    readonly executedOn: "client";
    readonly authoritative: false;
  }

  export interface UiScreenAfterPayload extends Partial<UiScreenBeforePayload> {
    readonly accepted: boolean;
    readonly result: UiScreenReceipt | UiScreenCloseResult | null;
    readonly reason?: string;
  }

  export interface UiScreenActionPayload extends UiScreenReceipt {
    readonly modId: ModId;
    readonly worldId: WorldId;
    readonly controlId: string;
    /** 按钮或列表的 action。容器操作为 transfer。 */
    readonly action: string;
    /** HUD hold 控件的原生逐次按压序号，十进制字符串。按下、松开及取消均递增。门控完成时仅接受当前原生序号和值。after 中的 false 释放即使被其它模组取消也应清除对应脚本输入，按序号忽略迟到旧值。 */
    readonly holdSequence?: string;
    /** 列表项目 id，或容器 {fromPlayer,slot,queued} 请求结果。queued 表示已排入原生转移队列。 */
    readonly value?: JsonValue;
  }

  export interface UiScreenActionBeforePayload extends UiScreenActionPayload {
    readonly sourceModId: ModId;
    readonly executedOn: "client";
    readonly authoritative: false;
  }

  export interface UiScreenActionAfterPayload extends Partial<UiScreenActionBeforePayload> {
    readonly accepted: boolean;
    readonly result?: UiScreenActionPayload | null;
    readonly reason?: string;
  }

  export interface UiScreenClosedPayload extends UiScreenReceipt {
    readonly modId: ModId;
    readonly worldId: WorldId;
    readonly reason: string;
  }

  /** client 方法需要客户端表面与活动世界。本地房主的 both 模组可在 Runtime.side 为 server 时使用，由宿主转发到客户端表面。server 方法在权威世界发送消息。 */
  export interface GameUiApi {
    /** @side client。需要 ui.message。在游戏线程读取本机选择的语言，例如 zh_CN 或 en_US，可在进入世界前调用。 */
    getLocale(): Promise<string>;
    /**
     * @side client。需要 ui.message、活动世界和客户端表面。使用游戏原生 screen、button、label、scroll 与容器控件。
     * @param definition 标题、设计尺寸及原生控件。container 绑定本机玩家的真实方块实体库存。
     * @returns 界面实例、会话和初始修订号。玩家点击通过 ui.screen.action 通知所属模组。
     */
    openScreen(definition: UiScreenDefinition): Promise<UiScreenReceipt>;
    /**
     * @side client。需要 ui.message。会话、世代和修订号在游戏界面线程再次核对。
     * @param screenId openScreen 返回的本模组界面实例 ID。
     * @param patch 原样回传 sessionId，expectedRevision 为最近成功回执的 revision，controls 只更新内容。
     * @throws UI_SCREEN_STALE_PATCH 会话或修订号不匹配。
     */
    updateScreen(screenId: string, patch: UiScreenPatch): Promise<UiScreenReceipt>;
    /**
     * @side client。需要 ui.message。主动关闭触发 ui.screen.close.before/after 与一次 ui.screen.closed。
     * @param screenId 本模组打开且仍处于当前世界世代的界面实例 ID。
     */
    closeScreen(screenId: string): Promise<UiScreenCloseResult>;
    /**
     * @side client。需要 ui.message、活动世界和可用的客户端表面。打开前触发可取消的 ui.dialog.show.before。
     * @param definition 对话框标题、正文、确认按钮和可选第二个按钮。
     * @param options 调用选项。已入队的对话框由游戏生命周期或玩家操作结束。
     * @returns 玩家选择。连接关闭或引擎停止时 Promise 拒绝。
     */
    showDialog(definition: UiDialogDefinition, options?: RequestOptions): Promise<UiDialogChoice>;
    /** @side client。需要 ui.message。远程客户端也可调用，除非 remoteWorld=false。 */
    /** 通过原版 ToastManager 显示约 3 秒的普通通知，不触发成就、邀请或商城点击事件。需要 ui.message。 */
    /** @param text 非空 UTF-8 文本，不能含 NUL，最多 65535 字节。 */
    /** @param options durationMs 当前不支持；remoteWorld 默认允许远程世界，false 时拒绝远程客户端。 */
    toast(text: string, options?: UiToastOptions): Promise<void>;
    /** @side client。需要 ui.message，只在本客户端本地 SoundEngine 播放。 */
    /** @param soundId 已注册的原版或模组音效资源 ID。 */
    /** @param options volume 为 0..1，pitch 为正有限数值，两者默认 1；尊重客户端静音、音量和设备设置。 */
    /** @throws UI_SOUND_RESOURCE_UNAVAILABLE 已注册的自定义声音没有可播放的本地资源。 */
    playSound(soundId: string, options?: UiSoundOptions): Promise<UiSoundResult>;
    /** @side server。客户端调用返回 SERVER_ONLY_API。 */
    /** 向当前世界广播消息。需要 ui.message。客户端调用返回 SERVER_ONLY_API。 */
    /** @param worldId 世界标识。 */
    /** @param text 消息文本。 */
    /** @param options 调用选项。成功返回 accepted/playerCount。 */
    broadcast(worldId: WorldId, text: string, options?: RequestOptions): Promise<UiTextResult>;
    /** @side server。向一个玩家显示约 40 tick 的 tip，下一条 tip 会覆盖同一栏。 */
    /** @param worldId 目标世界。 */
    /** @param text 非空 UTF-8 文本，不能含 NUL，最多 65535 字节。 */
    /** @param playerId 目标玩家名或 EntityUniqueID，省略/null/空字符串使用主机玩家。 */
    /** @param options 调用选项。 */
    showTip(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
    /** @side server。通过原版 TextPacket Type 3 向单个玩家显示 HUD popup，标题由接收端 I18n 解析，正文原样显示。 */
    /** @param worldId 目标世界标识。 */
    /** @param title 非空文本，不能含 NUL，UTF-8 最多 65535 字节。 */
    /** @param subtitle 可选正文，null/省略按空字符串处理，不能含 NUL且 UTF-8 最多 65535 字节。 */
    /** @param playerId 目标玩家名或 EntityUniqueID，省略/null/空字符串使用主机玩家。 */
    /** @param options 请求选项。 */
    showPopup(worldId: WorldId, title: string, subtitle?: string | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
    /** @side server。通过原版 TextPacket Type 5 向单个玩家显示无署名系统聊天文本，原版强制可见约 200 tick。 */
    /** @param worldId 目标世界标识。 */
    /** @param text 非空文本，不能含 NUL，UTF-8 最多 65535 字节。 */
    /** @param playerId 目标玩家名或 EntityUniqueID，省略/null/空字符串使用主机玩家。 */
    /** @param options 请求选项。 */
    showSystemMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
  }

  /** 轴对齐包围盒。 */
  export interface Aabb {
    /** 最小角。 */
    readonly min: Vec3;
    /** 最大角。 */
    readonly max: Vec3;
  }

  /** 射线与轴对齐包围盒的相交结果。 */
  export interface RayAabbResult {
    /** 是否命中。 */
    readonly hit: boolean;
    /** 命中点沿 direction 的参数距离，未命中时为 null。 */
    readonly distance: number | null;
    /** 最近命中点，未命中时为 null。 */
    readonly point: Vec3 | null;
    /** 射线进入的盒面法线，射线从盒内开始时可能是零向量，未命中时为 null。 */
    readonly normal: Vec3 | null;
  }

  /** 纯数据数学 API，不访问游戏对象，不需要权限。 */
  export interface MathApi {
    /** 使用 Number() 转换三个输入并创建冻结坐标，不额外检查结果是否有限。 */
    /** @side both。纯 Node 线程数据计算。 */
    /** @param x X 轴分量，按 JavaScript Number() 规则转换。 */
    /** @param y Y 轴分量，按 JavaScript Number() 规则转换。 */
    /** @param z Z 轴分量，按 JavaScript Number() 规则转换。 */
    vec3(x: number, y: number, z: number): Vec3;
    /** 将两点坐标分量用 Number() 转换后计算欧氏距离。 */
    /** @side both。纯 Node 线程数据计算。 */
    /** @param left 第一个坐标。 */
    /** @param right 第二个坐标。 */
    distance(left: Vec3, right: Vec3): number;
    /** 按 Math.min(Math.max(Number(value), Number(minimum)), Number(maximum)) 计算。上下界次序不会单独校验。 */
    /** @side both。纯 Node 线程数据计算。 */
    /** @param value 输入数值。 */
    /** @param minimum 最小值。 */
    /** @param maximum 最大值。 */
    clamp(value: number, minimum: number, maximum: number): number;
    /** 使用 JavaScript 比较运算判断点是否在包围盒范围内，不额外校验坐标有限性或边界顺序。 */
    /** @side both。纯 Node 线程数据计算。 */
    /** @param point 要测试的坐标。 */
    /** @param box 轴对齐包围盒。 */
    contains(point: Vec3, box: Aabb): boolean;
    /** 计算两个有限 Vec3 的逐分量和，并冻结返回值。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个有限三维向量。 */
    /** @param right 第二个有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 结果超出有限数值范围。 */
    vec3Add(left: Vec3, right: Vec3): Vec3;
    /** 计算两个有限 Vec3 的逐分量差，并冻结返回值。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 被减向量。 */
    /** @param right 减去的向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 结果超出有限数值范围。 */
    vec3Subtract(left: Vec3, right: Vec3): Vec3;
    /** 将有限 Vec3 的每个分量乘以同一个有限标量，并冻结结果。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要缩放的向量。 */
    /** @param scale 有限缩放系数，可以为负数。 */
    /** @throws TypeError 向量或缩放系数不是有限数值；RangeError 结果超出有限数值范围。 */
    vec3Scale(vector: Vec3, scale: number): Vec3;
    /** 返回两个有限 Vec3 的点积。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个有限三维向量。 */
    /** @param right 第二个有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 点积超出有限数值范围。 */
    vec3Dot(left: Vec3, right: Vec3): number;
    /** 返回两个有限 Vec3 的叉积向量并冻结结果。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个有限三维向量。 */
    /** @param right 第二个有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 结果超出有限数值范围。 */
    vec3Cross(left: Vec3, right: Vec3): Vec3;
    /** 返回有限 Vec3 的欧氏长度。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要测量长度的有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 长度超出有限数值范围。 */
    vec3Length(vector: Vec3): number;
    /** 返回有限 Vec3 的单位向量。零向量输入时返回零向量。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要归一化的有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3。 */
    vec3Normalize(vector: Vec3): Vec3;
    /** 对有限 Vec3 的三个分量分别向下取整。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要取整的有限三维向量。 */
    vec3Floor(vector: Vec3): Vec3;
    /** 对有限 Vec3 的三个分量分别向上取整。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要取整的有限三维向量。 */
    vec3Ceil(vector: Vec3): Vec3;
    /** 对有限 Vec3 的三个分量分别按 JavaScript Math.round 规则取整。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param vector 要取整的有限三维向量。 */
    vec3Round(vector: Vec3): Vec3;
    /** 返回两个有限 Vec3 之间的平方距离，避免为排序或范围查询额外开平方。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个有限三维向量。 */
    /** @param right 第二个有限三维向量。 */
    /** @throws TypeError 输入不是有限 Vec3；RangeError 结果超出有限数值范围。 */
    vec3DistanceSquared(left: Vec3, right: Vec3): number;
    /** 判断两个合法 Aabb 是否相交。边界相接也算相交。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个包围盒，min 各轴不得大于 max。 */
    /** @param right 第二个包围盒，min 各轴不得大于 max。 */
    /** @throws TypeError 坐标缺失、非有限，或任一盒子的 min 大于 max。 */
    aabbIntersects(left: Aabb, right: Aabb): boolean;
    /** 返回两个合法 Aabb 的交集。无交集返回 null；边界相接时返回 min 与 max 相等的零厚度盒。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个包围盒，min 各轴不得大于 max。 */
    /** @param right 第二个包围盒，min 各轴不得大于 max。 */
    /** @throws TypeError 坐标缺失、非有限，或任一盒子的 min 大于 max。 */
    aabbIntersection(left: Aabb, right: Aabb): Aabb | null;
    /** 返回能包住两个合法 Aabb 的最小轴对齐包围盒。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param left 第一个包围盒，min 各轴不得大于 max。 */
    /** @param right 第二个包围盒，min 各轴不得大于 max。 */
    /** @throws TypeError 坐标缺失、非有限，或任一盒子的 min 大于 max。 */
    aabbUnion(left: Aabb, right: Aabb): Aabb;
    /** 将包围盒的 min/max 同时平移指定偏移量。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param box 合法轴对齐包围盒。 */
    /** @param offset 有限平移向量。 */
    aabbTranslate(box: Aabb, offset: Vec3): Aabb;
    /** 在三个轴向分别扩张包围盒。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param box 合法轴对齐包围盒。 */
    /** @param amount 三个轴向的非负扩张量。 */
    /** @throws RangeError amount 含负值或结果超出有限数值范围。 */
    aabbExpand(box: Aabb, amount: Vec3): Aabb;
    /** 判断点是否在合法 Aabb 内，边界点视为包含。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param box 合法轴对齐包围盒。 */
    /** @param point 要测试的有限点。 */
    aabbContains(box: Aabb, point: Vec3): boolean;
    /** 对射线和 Aabb 做 slab 相交测试，返回最近命中点及进入面的法线。 */
    /** @side both。在 Node isolate 同步执行，不访问游戏对象。 */
    /** @param origin 射线起点。 */
    /** @param direction 射线方向，不要求归一化。distance 会使用该方向的参数值。 */
    /** @param box 合法轴对齐包围盒。 */
    /** @param maxDistance 最大参数距离，省略时为 Infinity。 */
    rayAabb(origin: Vec3, direction: Vec3, box: Aabb, maxDistance?: number): RayAabbResult;
    /** 将最多 64 个数值交给 Compute worker 异步求和。worker 队列不设容量上限。 */
    /** @side both。输入仅为有限数值，至少 1 项且最多 64 项。 */
    /** @param values 参与求和的数值列表，至少 1 项且最多 64 项。 */
    add(...values: readonly number[]): Promise<number>;
    /** 异步减法。 */
    /** @side both。按从左到右的顺序依次相减。 */
    /** @param values 运算数值，首项为被减数，至少 1 项且最多 64 项。 */
    subtract(...values: readonly number[]): Promise<number>;
    /** 异步乘法。 */
    /** @side both。计算所有输入数值的乘积。 */
    /** @param values 相乘的数值列表，至少 1 项且最多 64 项。 */
    multiply(...values: readonly number[]): Promise<number>;
    /** 异步除法。 */
    /** @side both。用 left 除以 right，除数不能为零。 */
    /** @param left 被除数。 */
    /** @param right 除数，不能为零。 */
    divide(left: number, right: number): Promise<number>;
    /** 异步最小值。 */
    /** @side both。返回输入数值中的最小值。 */
    /** @param values 比较的数值列表，至少 1 项且最多 64 项。 */
    min(...values: readonly number[]): Promise<number>;
    /** 异步最大值。 */
    /** @side both。返回输入数值中的最大值。 */
    /** @param values 比较的数值列表，至少 1 项且最多 64 项。 */
    max(...values: readonly number[]): Promise<number>;
    /** 异步线性插值，参数为起点、终点和比例。 */
    /** @side both。按 left + (right - left) * amount 计算，不自动限制 amount 范围。 */
    /** @param left 插值起点。 */
    /** @param right 插值终点。 */
    /** @param amount 插值比例。 */
    lerp(left: number, right: number, amount: number): Promise<number>;
    /** 异步绝对值。 */
    /** @side both。返回数值的非负绝对值。 */
    /** @param value 输入数值。 */
    abs(value: number): Promise<number>;
    /** 异步平方根。 */
    /** @side both。输入不能小于零。 */
    /** @param value 非负输入数值。 */
    sqrt(value: number): Promise<number>;
    /** 异步正弦。 */
    /** @side both。输入角度单位为弧度。 */
    /** @param value 弧度角。 */
    sin(value: number): Promise<number>;
    /** 异步余弦。 */
    /** @side both。输入角度单位为弧度。 */
    /** @param value 弧度角。 */
    cos(value: number): Promise<number>;
  }

  /** Node 线程异步调度 API。defer 只排入微任务，没有取消句柄；sleep 支持 signal。 */
  export interface SystemApi {
    /** 在当前 Node 事件循环的后续微任务执行回调。排队后没有单独的取消句柄。 */
    /** @side both。在当前模组的 Node isolate 执行。 */
    /** @param callback 要执行的回调。 */
    defer(callback: () => void | Promise<void>): void;
    /** 等待指定毫秒数，signal 中止时拒绝。模组卸载撤销已登记等待并以 MOD_UNLOADED 拒绝。 */
    /** @side both。在当前 Node isolate 的定时器队列完成等待。 */
    /** @param milliseconds 等待时长。 */
    /** @param options 用于 signal 取消休眠。休眠时长由 milliseconds 决定。 */
    sleep(milliseconds: number, options?: RequestOptions): Promise<void>;
    /** 读取墙上时钟的 Unix 毫秒值。 */
    /** @side both。不读取游戏对象或世界状态。 */
    now(): Promise<number>;
    /** 读取单调时钟的毫秒值，适合测量时长。 */
    /** @side both。不读取游戏对象或世界状态。 */
    monotonic(): Promise<number>;
    /** 读取宿主报告的 CPU 逻辑线程数。 */
    /** @side both。不读取游戏对象或世界状态。 */
    cpuCount(): Promise<number>;
    /** 读取宿主编译目标架构。 */
    /** @side both。不读取游戏对象或世界状态。 */
    architecture(): Promise<string>;
  }

  /** 宿主管理的 Java 对象句柄。只允许创建该句柄的 mod 传回使用，不暴露 JNI 指针；Java.release、所属 loader 注销或 Java bridge 关闭时清理引用。失效句柄返回 JAVA_HANDLE_INVALID，跨模组使用返回 JAVA_HANDLE_NOT_OWNED。 */
  export interface JavaObject {
    /** Java 完整类名。 */
    readonly className: string;
    /** 对应模组 id，宿主类对象可能没有此字段。 */
    readonly modId?: ModId;
    /** 宿主内部句柄编号。 */
    readonly handle: number;
  }

  /** Java.release 的句柄引用回收结果。 */
  export interface JavaReleaseResult {
    /** 本次是否回收了一个活动桥引用或回调。重复释放返回 false。 */
    readonly released: boolean;
  }

  /** Java 类的实际加载器类别。ModJavaBridge 将非 bootstrap 加载器统一标记为 host。 */
  export type JavaLoaderId = "boot" | "host";

  /** 可用于公开 Java API 调用的类句柄。 */
  export interface JavaClass<T extends JavaObject = JavaObject> {
    /** Java 完整类名。 */
    readonly className: string;
    /** ModJavaBridge 返回的加载器类别，不是每个模组独有的加载器编号。 */
    readonly loaderId: JavaLoaderId;
    /** 解析模组 Dex 类时使用的模组标识。解析宿主类时可能省略。 */
    readonly modId?: ModId;
    /** 使用 Java.library() 解析时，记录已绑定的库 ID；modId 是清单所选提供者。 */
    readonly libraryId?: LibraryId;
    /** 泛型实例类型标记，仅用于 TypeScript 推断。 */
    readonly __instanceType?: T;
  }

  /** Java.reflect.describe 返回的公开 Java 字段元数据。 */
  export interface JavaFieldDescription {
    /** 字段名。 */
    readonly name: string;
    /** Java 类型完整名称。 */
    readonly type: string;
    /** 是否为静态字段。 */
    readonly static: boolean;
  }

  /** Java.reflect.describe 返回的公开 Java 方法元数据。 */
  export interface JavaMethodDescription {
    /** 方法名。 */
    readonly name: string;
    /** 返回值的 Java 类型完整名称。 */
    readonly returnType: string;
    /** 是否为静态方法。 */
    readonly static: boolean;
    /** 参数的 Java 类型完整名称，顺序与方法声明一致。 */
    readonly parameters: readonly string[];
  }

  /** 公开反射描述。包含继承得到的公开字段和方法，不包含构造器或非公开成员。类以 Class.forName(..., false, loader) 解析，不触发静态初始化。 */
  export interface JavaReflectionDescription extends JavaClass {
    /** 类的公开实例字段和静态字段。 */
    readonly fields: readonly JavaFieldDescription[];
    /** 类的公开实例方法和静态方法。 */
    readonly methods: readonly JavaMethodDescription[];
  }

  /** Java 公开成员元数据查询接口。需要 java.reflection。 */
  export interface JavaReflectionApi {
    /** @side both。仅 Android 构建且 trusted loader 可用时受支持。 */
    /** 以非初始化方式解析类，列出目标类的公开字段和方法元数据，不读取字段值或调用方法。 */
    /** @permission 需要 java.reflection。 */
    /** @param target Java 类或对象句柄。桥接层按其 className 与可选 modId 解析要描述的类。 */
    /** @param options 调用选项。普通 Java bridge 当前不读取 signal 或 timeoutMs。 */
    describe(
      target: JavaClass | JavaObject,
      options?: JavaCallOptions
    ): Promise<JavaReflectionDescription>;
  }

  /** Java 调用的线程和兼容选项。普通 Java bridge 请求的 signal/timeoutMs 当前不取消已提交操作。 */
  export interface JavaCallOptions extends RequestOptions {
    /** 兼容字段，当前宿主忽略此值。需要 Android 主线程时调用 Android.ui.call。 */
    /** @deprecated 当前宿主不读取 thread。 */
    readonly thread?: "node" | "ui";
  }

  /** Java Future 支持的标量。Java Void 的 JS 对应值是 undefined 或 null。 */
  export type JavaCallbackResult = string | boolean | number | null | void;

  /** 回调在 Node 微任务中运行。R 指定 Java void 或 Future 泛型对应的 JS 返回类型。 */
  export type JavaCallback<R extends JavaCallbackResult = JavaCallbackResult> = (
    ...args: readonly JavaValue[]
  ) => R | PromiseLike<R>;

  /** Java public interface 的方法名到 JS 回调的映射。同名重载共用一个回调。 */
  export interface JavaCallbacks {
    /** @param methodName Java 接口方法名。 */
    readonly [methodName: string]: JavaCallback;
  }

  /** Java Proxy 回调代理句柄。Future 结果在 Java 执行器完成。 */
  export interface JavaCallbackRef extends JavaObject {
    /** Java 接口完整名称。 */
    readonly interfaceName: string;
    /** 异步注册结果。成功后 handle 可传给 Java API。 */
    readonly ready: Promise<void>;
    /** 代理是否仍可接收回调。 */
    readonly active: boolean;
    /** 注册或桥接失败时的错误文本，成功时省略。 */
    readonly error?: string;
    /** 幂等释放。立即停用 JS 回调，再在 Java 执行器移除代理并异常完成未完成的 Future。 */
    release(): Promise<void>;
  }

  /** 指定模组 DexClassLoader 的类型解析视图。此视图仍使用调用方模组的权限和句柄所有权。 */
  export interface JavaModLoader {
    /** 以指定模组 DexClassLoader 解析类。类描述符保留目标 modId，之后创建的对象句柄仍属于调用方模组。目标 loader 尚未注册时会回退到宿主 ClassLoader。需要 java.call。 */
    /** @permission 需要 java.call。 */
    /** @param className Java 完整类名。 */
    type<T extends JavaObject = JavaObject>(
      className: string
    ): Promise<JavaClass<T>>;
  }

  /** 通过调用方清单选中的 Dex 库解析公开类。 */
  export interface JavaLibraryLoader {
    /** 以非初始化方式解析所选库定义的公开类，需要 java.call。 */
    /** @param className 所选 Dex 库自身定义的公开类的完整名称，包含外层类时外层类也须为 public。 */
    type<T extends JavaObject = JavaObject>(className: string): Promise<JavaClass<T>>;
  }

  /** 公开 Java 和 Android Java API 的异步桥接。文件读写、网络连接、进程启动、反射和 Native 加载按实际目标继续检查 fs.read/fs.write/network.connect/process.spawn/java.reflection/native.call。已安装 Dex/Native 属于同进程可信代码。普通 bridge 请求的 signal/timeoutMs 当前不取消已提交操作。 */
  export interface JavaApi {
    /** @side both。限 Android 且宿主 Java loader 可用。按调用方清单和当前世界上下文校验执行侧，类解析本身不按 Android 类名划分执行侧。Android.getActivity 与 Android.ui.call 另需客户端表面。 */
    /** 以非初始化方式解析 Java 类。需要 java.call。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。 */
    /** @permission 需要 java.call。 */
    /** @param className Java 完整类名。 */
    type<T extends JavaObject = JavaObject>(
      className: string
    ): Promise<JavaClass<T>>;
    /** 取得模组 DexClassLoader 视图。Android 构建已接入。 */
    /** @param modId 目标模组标识。 */
    mod(modId: ModId): JavaModLoader;
    /** 取得 libraryDependencies 中 kind: "dex" 对应的库视图。 */
    /** @param libraryId 当前模组清单中已声明的 Dex 库标识。 */
    library(libraryId: LibraryId): JavaLibraryLoader;
    /** 公开成员反射描述 API，需要 java.reflection。 */
    readonly reflect: JavaReflectionApi;
    /** 读取 Java 对象的公开实例字段。需要 java.call，资源对象另按实际类型核对高风险能力。宿主管理成员拒绝访问。无效句柄返回 JAVA_HANDLE_INVALID，跨模组句柄返回 JAVA_HANDLE_NOT_OWNED。 */
    /** @permission 需要 java.call。 */
    /** @param target Java 对象句柄。 */
    /** @param memberName 字段名称。 */
    /** @param options 线程与调用选项。当前 Java bridge 不读取 signal 或 timeoutMs。 */
    get<T = JavaValue>(
      target: JavaObject,
      memberName: string,
      options?: JavaCallOptions
    ): Promise<T>;
    /** 读取 Java 类的公开静态字段。需要 java.call。 */
    /** @permission 需要 java.call。 */
    /** @param target Java 类句柄。 */
    /** @param memberName 字段名称。 */
    /** @param options 线程与调用选项。当前 Java bridge 不读取 signal 或 timeoutMs。 */
    getStatic<T = JavaValue>(
      target: JavaClass,
      memberName: string,
      options?: JavaCallOptions
    ): Promise<T>;
    /** @side both。限 Android，沿用调用方清单执行侧，在 Java executor 执行。 */
    /** 写入对象的公开可变字段。转换完整成功后执行一次原生 Field.set，final 字段返回 JAVA_FIELD_FINAL。需要 java.call，沿实际目标继续检查资源来源能力与宿主管理成员边界。成功完成时返回 undefined。 */
    /** @permission 需要 java.call。 */
    /** @param target 由当前模组拥有的 Java 对象句柄。 */
    /** @param memberName 公开字段名称，须为非空字符串且不含 NUL。 */
    /** @param value 按字段声明类型转换的新值，支持类描述符、递归数组、Uint8Array 和当前模组对象或回调句柄。引用字段接受 null，整数目标要求有限整数且在目标范围内。 */
    /** @param options 兼容调用选项。字段写入在 Java executor 执行，thread、signal 与 timeoutMs 当前为保留字段。 */
    set(target: JavaObject, memberName: string, value: JavaValue, options?: JavaCallOptions): Promise<void>;
    /** @side both。限 Android，沿用调用方清单执行侧，在 Java executor 执行。 */
    /** 写入类的公开可变静态字段。目标类按原 loader 解析，嵌套类参数复核调用方选中的 Dex 库，final 字段返回 JAVA_FIELD_FINAL。成功完成时返回 undefined。 */
    /** @permission 需要 java.call。 */
    /** @param target Java 类描述符，所选 Dex 库须仍由当前模组声明并加载。 */
    /** @param memberName 公开 static 字段名称，须为非空字符串且不含 NUL。 */
    /** @param value 按字段声明类型完整转换的新值，使用与 Java.set 相同的值复制、类型范围与句柄所有权规则。 */
    /** @param options 兼容调用选项。字段写入在 Java executor 执行，thread、signal 与 timeoutMs 当前为保留字段。 */
    setStatic(target: JavaClass, memberName: string, value: JavaValue, options?: JavaCallOptions): Promise<void>;
    /** 调用首个参数匹配的公开实例或静态方法。非公开实现类的实例方法沿同签名公开基类或接口调用，保留实际覆盖实现。标准 CompletableFuture.get()/join()/get(long,TimeUnit) 通过完成回调返回原结果，Java executor 继续处理其他请求；带超时 get 超时仅结束本次等待。子类重写等待方法或 whenComplete 时保留其原实现，其他 Dex 业务方法沿普通调用执行。需要 java.call。文件、网络、进程、反射和 load/loadLibrary 在执行前检查对应能力。Method.invoke/Constructor.newInstance/Field/可追溯 MethodHandle 继续核对实际目标，无法核验的句柄组合拒绝。标准 Future 阻塞方法经反射或 MethodHandle 转发须改用直接 Java.call，错误为 JAVA_FUTURE_WAIT_REQUIRES_DIRECT_CALL。无效句柄返回 JAVA_HANDLE_INVALID，跨模组句柄返回 JAVA_HANDLE_NOT_OWNED。 */
    /** @permission 需要 java.call。 */
    /** @param target Java 对象或类句柄。 */
    /** @param methodName 方法名称。 */
    /** @param args 复制后传给 Java 方法的值，支持类描述符、递归数组和 Uint8Array。数组元素须匹配实际 Java 参数类型，整数目标不截断小数或溢出。 */
    /** @param options 线程与调用选项。当前 Java bridge 不读取 signal 或 timeoutMs。 */
    call<T = JavaValue>(
      target: JavaObject | JavaClass,
      methodName: string,
      args?: readonly JavaValue[],
      options?: JavaCallOptions
    ): Promise<T>;
    /** 构造公开 Java 对象并返回其拥有的 JavaObject 句柄，String/Number/Boolean 包装对象同样保留引用。需要 java.call，文件流、Socket 等构造器另需对应高风险能力。动态 ClassLoader/字节码定义须使用清单声明的可信 Dex 路径。 */
    /** @permission 需要 java.call。 */
    /** @param type Java 类句柄。 */
    /** @param args 按实际构造器类型转换的参数，支持类描述符、递归数组和 Uint8Array；所有元素转换成功后才调用构造器。 */
    /** @param options 线程与调用选项。当前 Java bridge 不读取 signal 或 timeoutMs。 */
    construct<T extends JavaObject = JavaObject>(
      type: JavaClass<T>,
      args?: readonly JavaValue[],
      options?: JavaCallOptions
    ): Promise<T>;
    /** @side both。仅 Android 构建支持，沿用调用方清单执行侧。 */
    /** 回收调用方的 Java 对象句柄引用。普通对象仍可被 Java 代码或其他桥句柄持有，业务资源应先按类型调用 close。回调代理会复用完整释放流程，禁用 Node 回调并异常完成待处理 Future。 */
    /** @permission 需要 java.call。 */
    /** @param target 已创建的 Java 对象或 JavaCallbackRef。回调尚在注册时等待 ready，普通失效句柄和重复释放返回 released:false。 */
    release(target: JavaObject): Promise<JavaReleaseResult>;
    /** @side both。仅 Android 构建支持。 */
    /** 为 public Java interface 创建异步代理。方法可以声明 void 或 CompletionStage<T>/CompletableFuture<T>，T 可为 Void、String、Boolean 或 Byte/Short/Integer/Long/Float/Double。 */
    /** @permission 需要 java.call。 */
    /** @param interfaceName Java 接口完整名称。 */
    /** @param callbacks 方法名集合须精确匹配接口。void 回调返回 undefined，异常经 Runtime 上报；Future 回调可返回标量或 Promise，异常交给 Java Future。 */
    implement(
      interfaceName: string,
      callbacks: JavaCallbacks
    ): JavaCallbackRef;
  }

  /** Android 或宿主能力的授权状态。 */
  export type PermissionState =
    | "granted"
    | "denied"
    | "denied-permanently"
    | "not-declared";

  /** 权限名称到授权状态的映射。 */
  export interface PermissionResult {
    /** @param permissionName Android 权限或宿主能力名称。 */
    readonly [permissionName: string]: PermissionState;
  }

  /** Android 主线程 UI 调度 API。普通 UI bridge 请求的 signal/timeoutMs 当前仅保留兼容形状。 */
  export interface AndroidUiApi {
    /** @side client。Android 构建已接入，服务端调用返回 CLIENT_ONLY_API。 */
    /** 在 Android UI 线程调用公开方法，需 java.call。UI 入队后 Java executor 继续处理其他请求，Runnable 显式携带本次能力副本，入队和实际执行前均核对 Activity 可用状态及调用方存活。标准 CompletableFuture.get/join 共享普通 Java.call 的非阻塞完成路径。JS Promise 完成回调回到 Node 线程。无效句柄返回 JAVA_HANDLE_INVALID，跨模组句柄返回 JAVA_HANDLE_NOT_OWNED。 */
    /** @permission 需要 java.call。 */
    /** @param target Activity 或其他 UI Java 对象。 */
    /** @param methodName 方法名称。 */
    /** @param args 方法参数，类描述符、数组和 Uint8Array 共享普通 Java 调用的值复制与类型转换。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    call<T = JavaValue>(
      target: JavaObject,
      methodName: string,
      args?: readonly JavaValue[],
      options?: RequestOptions
    ): Promise<T>;
  }

  /** Android 系统权限请求。使用应用清单和系统当前授权状态，仅对尚未授予的运行时权限请求系统授权。 */
  export interface AndroidPermissionsApi {
    /** @side client。服务端调用返回 CLIENT_ONLY_API。 */
    /** 在 Android 主线程请求权限，结果回到 Node。Activity 销毁、切换世界或引擎关闭会拒绝尚在等待的 Promise。 */
    /** @param names 权限名称数组。 */
    /** @permission 每个 names 项必须先在 mod.json 声明。APK 清单缺少的项返回 not-declared。 */
    /** @param options 兼容选项，当前不读取 signal 或 timeoutMs。 */
    request(
      names: readonly string[],
      options?: RequestOptions
    ): Promise<PermissionResult>;
  }

  /** Android 宿主对象和 UI 能力根对象。 */
  export interface AndroidApi {
    /** @side client。Android 构建已接入，服务端调用返回 CLIENT_ONLY_API。 */
    /** 获取当前 Activity 的受控 Java 对象，需要 java.call。非 Android 构建返回 JAVA_MODULE_ANDROID_ONLY。 */
    /** @permission 需要 java.call。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getActivity(options?: RequestOptions): Promise<JavaObject>;
    /** Android 主线程 API。 */
    readonly ui: AndroidUiApi;
    /** 权限请求 API。 */
    readonly permissions: AndroidPermissionsApi;
  }

  /** Native 模块 on_call 的同步 C ABI 函数形状。宿主把 JSON 参数排入专用串行执行器并异步返回结果，等待队列不设容量上限。 */
  export type NativeFunction<
    TArgs extends readonly unknown[] = readonly unknown[],
    TResult = unknown
  > = (...args: [...TArgs]) => TResult;

  /** 提取同步或异步函数的最终返回值。 */
  export type AwaitedReturn<T> = T extends PromiseLike<infer R> ? R : T;

  /** Native C ABI 函数的业务参数列表。当前桥接层不会从参数中剥离 RequestOptions。 */
  export type NativeCallArgs<T> =
    T extends (...values: infer A) => unknown ? [...A] : never;

  /** 未显式声明导出表时的动态 JSON 函数表，不接受函数、指针或其他非 JSON 参数。 */
  export type NativeFunctionTable = Readonly<Record<string, NativeFunction<readonly JsonValue[], JsonValue>>>;

  /** 保留具体参数列表的函数返回类型，不以 unknown[] 参数反向约束业务函数。 */
  export type NativeCallResult<T> =
    T extends (...values: infer _Args) => infer R ? AwaitedReturn<R> : never;

  /** 已加载 Native 模组的类型化函数表。 */
  export interface NativeModule<TFunctions extends object = NativeFunctionTable> {
    /** @side both。调用受调用方模组的 execution.side 约束。mcpe.native.v1 没有逐导出函数的 side 字段。 */
    /** 调用 Native 模组导出的函数。结果经当前 jsoncpp Reader 解释并规范化为单个 JSON 值，非有限数拒绝，原始和规范化结果均限 1 MiB。宿主停止取消待执行请求，在途调用完成后卸载。 */
    /** @param functionName ABI 函数名称。 */
    /** @param args 按顺序传给 on_call 的全部 JSON 业务参数，尾随对象也作为业务数据传入。 */
    /** @permission 需要 native.call，且目标 Native 模组必须是调用方模组或其已解析依赖闭包中的成员。 */
    call<K extends keyof TFunctions>(
      functionName: K,
      ...args: NativeCallArgs<TFunctions[K]>
    ): Promise<NativeCallResult<TFunctions[K]>>;
  }

  /** 通过清单解析绑定的 Native 库函数表。 */
  export interface NativeLibrary<TExports extends object = NativeFunctionTable> {
    /**
     * @side both。限 Android，调用受调用方模组的 execution.side 约束。
     * 调用选中库的 mcpe.native.v1 on_call，并异步返回其 JSON 结果。
     * 结果经当前 jsoncpp Reader 解释后规范化，保留其可解释输入形式。非有限数拒绝，原始和规范化结果均限 1 MiB。
     * @param functionName 由提供者的 on_call 分派的非空业务函数名。
     * @param args 全部作为 JSON 业务参数按顺序传给 on_call，尾随对象也作为业务数据传入。
     * @permission 需要 native.call 和已解析的 kind: "native" 库依赖。
     * @throws 缺少声明返回 LIBRARY_NOT_DECLARED，可选库未解析或加载失败返回 NATIVE_LIBRARY_NOT_LOADED。
     */
    call<K extends string & keyof TExports>(
      functionName: K,
      ...args: NativeCallArgs<TExports[K]>
    ): Promise<NativeCallResult<TExports[K]>>;
  }

  /** 宿主引擎和设备 ABI 信息。 */
  export interface EngineInfo {
    /** 游戏版本。 */
    readonly gameVersion: string;
    /** Mod Host API 版本。 */
    readonly apiVersion: string;
    /** Native C ABI 版本名称。 */
    readonly nativeAbi: string;
    /** 当前 Android 设备 ABI。 */
    readonly androidAbi: string;
  }

  /** Native 侧只读宿主信息 API。返回 ModHost 启动时捕获的不可变值快照。 */
  export interface NativeGameApi {
    /** 读取 ModHost 启动时复制的游戏版本、API 版本、Native ABI 和 Android ABI 字符串。不会暴露运行时对象或指针。需要 native.call。 */
    /** @permission 需要 native.call。 */
    getBuildInfo(): Promise<EngineInfo>;
  }

  /** Native 模组和库 API 根对象。调用排入同一个专用串行 C ABI 执行器。 */
  export interface NativeApi {
    /** 宿主只读构建信息。 */
    readonly game: NativeGameApi;
    /** 获取 Native 模组函数表。 */
    /** @param modId Native 模组标识。 */
    mod<TFunctions extends object = NativeFunctionTable>(
      modId: ModId
    ): NativeModule<TFunctions>;
    /** 同步取得 Native 库调用句柄，调用时由宿主选择已解析的提供者。私有库仅限提供者包调用。 */
    /** @param libraryId 清单中的非空 Native 库标识。 */
    library<TExports extends object = NativeFunctionTable>(
      libraryId: LibraryId
    ): NativeLibrary<TExports>;
  }

  /** 提交到 HUD 渲染队列的文本绘制命令。 */
  export interface RenderTextCommand {
    /** 绘制带阴影的文本。 */
    readonly op: "text";
    /** 非空文本，UTF-8 字节数最多 4096。 */
    readonly text: string;
    /** HUD 逻辑像素横坐标，必须有限且绝对值不超过 32768。 */
    readonly x: number;
    /** HUD 逻辑像素纵坐标，必须有限且绝对值不超过 32768。 */
    readonly y: number;
    /** 文本颜色，格式为 #RRGGBB 或 #RRGGBBAA。 */
    readonly color: string;
  }

  /** 矩形绘制范围，使用 HUD 逻辑像素。四条边坐标必须有限且绝对值不超过 32768。 */
  export interface RenderRectangleBounds {
    /** 左边坐标。 */
    readonly x: number;
    /** 上边坐标。 */
    readonly y: number;
    /** 宽度，必须为有限正数且不超过 32768。 */
    readonly width: number;
    /** 高度，必须为有限正数且不超过 32768。 */
    readonly height: number;
  }

  /** 填充单色矩形。 */
  export interface RenderRectangleCommand extends RenderRectangleBounds {
    /** 绘制实心矩形。 */
    readonly op: "rect";
    /** 填充颜色，格式为 #RRGGBB 或 #RRGGBBAA。 */
    readonly color: string;
  }

  /** 绘制从左到右填充的进度条。 */
  export interface RenderProgressCommand extends RenderRectangleBounds {
    /** 绘制背景及已完成进度。 */
    readonly op: "progress";
    /** 已完成部分的颜色，格式为 #RRGGBB 或 #RRGGBBAA。 */
    readonly color: string;
    /** 整条进度条的底色，格式为 #RRGGBB 或 #RRGGBBAA。 */
    readonly backgroundColor: string;
    /** 已完成比例，有限数值，范围为 0 到 1。 */
    readonly fraction: number;
  }

  /** 把活动资源包中的完整纹理缩放到指定矩形。 */
  export interface RenderTextureCommand extends RenderRectangleBounds {
    /** 绘制纹理。 */
    readonly op: "texture";
    /** 资源包内以 textures/ 开头的相对路径，例如 textures/ui/mod_badge.png。 */
    readonly texture: string;
  }

  /** HUD 支持的文本、矩形、进度条和纹理命令。 */
  export type RenderCommand = RenderTextCommand | RenderRectangleCommand | RenderProgressCommand | RenderTextureCommand;

  /** 世界空间线框绘制命令，受游戏世界深度遮挡。 */
  export interface WorldRenderCommand {
    /** line 用于绘制线段，box 用于绘制轴对齐线框盒。 */
    readonly op: "line" | "box";
    /** 线段起点或线框盒的最小坐标。 */
    readonly from: Vec3;
    /** 线段终点或线框盒的最大坐标。盒子的三个分量都必须大于 from。 */
    readonly to: Vec3;
    /** 线条颜色，格式为 #RRGGBB 或 #RRGGBBAA。 */
    readonly color: string;
  }

  /** 世界空间绘制批次回执。 */
  export interface WorldRenderReceipt {
    /** 渲染通道。 */
    readonly passId: "world";
    /** 本次渲染的维度。 */
    readonly dimensionId: DimensionId;
    /** 世界绘制帧序号。 */
    readonly frameId: number;
    /** 绘制命令数量。 */
    readonly commandCount: number;
  }

  /** 渲染队列接受命令后的回执。 */
  export interface RenderReceipt {
    /** 已绘制的 HUD 通道。 */
    readonly passId: "hud";
    /** 绘制命令实际完成的 HUD 帧序号。 */
    readonly frameId: number;
    /** 本次绘制的命令数量。 */
    readonly commandCount: number;
  }

  /** 持久 HUD 层在渲染线程更新的回执。 */
  export interface RenderLayerReceipt {
    /** 渲染通道。 */
    readonly passId: "hud";
    /** 更新所属的 HUD 帧。 */
    readonly frameId: number;
    /** 模组内的层 ID。 */
    readonly layerId: string;
    /** 此次设置的命令数量。 */
    readonly commandCount: number;
  }

  /** 持久 HUD 层移除的回执。 */
  export interface RenderLayerRemovalReceipt extends Omit<RenderLayerReceipt, "commandCount"> {
    /** 是否找到并移除了指定层。 */
    readonly removed: boolean;
  }

  export interface VisualSceneFace {
    /** 活动 InUserPackage 相对纹理路径，省略时继承盒体或对象纹理。 */
    readonly texture?: string;
    /** 归一化 u0/v0/u1/v1，默认使用完整纹理，可翻转坐标。 */
    readonly uv?: readonly [number, number, number, number];
  }

  export interface VisualSceneBox {
    /** 以对象原点为中心的本地坐标，单位为方块，每轴 min 必须小于 max。 */
    readonly min: Vec3;
    readonly max: Vec3;
    readonly texture?: string;
    readonly faces?: Partial<Readonly<Record<"down" | "up" | "north" | "south" | "west" | "east", VisualSceneFace>>>;
  }

  /** 纯客户端可视对象。entityId 可锚定仍具有原生碰撞和生命的真实实体。 */
  export interface VisualSceneObject {
    readonly id: string;
    /** 世界坐标，或 entityId 锚点的相对偏移，各分量绝对值不超过 30000000。 */
    readonly position: Vec3;
    /** 分别绕 X/Y/Z 轴的角度，单位为度。 */
    readonly rotation?: Vec3;
    readonly scale?: number | Vec3;
    readonly boxes?: readonly VisualSceneBox[];
    readonly texture?: string;
    /** 由原生物品渲染器绘制的物品模型。 */
    readonly item?: UiScreenDisplayItem;
    /** 深度测试的世界文字，与 boxes/item 可同时提供。 */
    readonly text?: string;
    readonly color?: UiScreenColor;
    /** 字体像素到世界方块的倍率，默认 0.02666667。 */
    readonly textScale?: number;
    readonly billboard?: boolean;
    /** 更新到新 position/rotation/scale 的插值毫秒数，默认 0。 */
    readonly interpolateMs?: number;
    readonly entityId?: EntityId;
    /** 仅同模组命名空间的锚定实体可隐藏其基础模型，原生攻击与碰撞仍保留。 */
    readonly hideEntityModel?: boolean;
  }

  export interface VisualScenePatch {
    /** 先清除此 scene 的旧对象，默认 false。 */
    readonly clear?: boolean;
    /** 按 id 完整替换或新增对象。 */
    readonly objects?: readonly VisualSceneObject[];
    readonly remove?: readonly string[];
  }

  export interface VisualSceneReceipt {
    readonly sceneId: string;
    readonly revision: number;
    readonly objectCount: number;
  }

  export interface VisualSceneRemovalReceipt {
    readonly sceneId: string;
    readonly removed: boolean;
  }

  export interface VisualSceneBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly sceneId: string;
    /** update 时提供目标维度。 */
    readonly dimensionId?: DimensionId;
    readonly requested: VisualScenePatch | Readonly<Record<string, never>>;
    readonly executedOn: "client";
    readonly authoritative: false;
  }

  export interface VisualSceneAfterPayload extends Partial<VisualSceneBeforePayload> {
    readonly accepted: boolean;
    readonly result: VisualSceneReceipt | VisualSceneRemovalReceipt | null;
    readonly reason?: string;
  }

  export interface PublishedVisualSceneBeforePayload {
    readonly sourceModId: ModId;
    readonly worldId: WorldId;
    readonly sceneId: string;
    /** publish 时提供已存在的目标维度。 */
    readonly dimensionId?: DimensionId;
    readonly requested: VisualScenePatch | Readonly<Record<string, never>>;
    readonly executedOn: "server";
    readonly authoritative: true;
  }

  export interface PublishedVisualSceneAfterPayload extends Partial<PublishedVisualSceneBeforePayload> {
    readonly accepted: boolean;
    readonly result: VisualSceneReceipt | VisualSceneRemovalReceipt | null;
    readonly reason?: string;
  }

  export interface NetworkMessagePayload {
    readonly worldId: WorldId;
    /** 当前模组的精确命名空间通道，例如 example:ui。 */
    readonly channel: string;
    readonly value: JsonValue;
    readonly source: "server" | "client";
    /** source=client 时由服务端 GUID 对应的真实玩家 EntityUniqueID 生成，十进制字符串。source=server 时为 null。消息 value 中的玩家字段不参与该身份判定。 */
    readonly playerId: PlayerId | null;
  }

  export interface NetworkMessageReceipt {
    /** 已提交至兼容连接或本地目标的数量。回执不代表业务处理已经成功。 */
    readonly sent: number;
  }

  export interface NetworkApi {
    /** @side both。需要 network.message。客户端只向当前服务端发送，服务端可定向真实在线玩家或广播给支持 ModMessages 协议的玩家。连接会话、世界与每方向递增序号拒绝旧消息与重复消息。 */
    /** @param channel 当前模组命名空间通道，允许注册表资源 ID 的字符，禁止选择其它模组。 */
    /** @param value 普通 JSON 值副本。typed NBT envelope 若需传递，由调用者保留其编码，不自动解释业务字段。 */
    /** @param playerId 仅服务端可提供真实在线 EntityUniqueID 十进制字符串。省略时服务端广播，客户端向服务端发送。 */
    send(channel: string, value: JsonValue, playerId?: PlayerId): Promise<NetworkMessageReceipt>;
  }

  /** 当前模组的 OOP 消息门面，复用 NetworkApi。 */
  export interface Network extends NetworkApi {}

  /** 客户端 HUD 与世界场景渲染 API。 */
  export interface RenderApi {
    /** @side server。需要 render.submit。向协商 PublishedVisualScenes 能力的客户端发布当前模组场景，包含本机房主的前端。专用服务端也可调用。普通更新传增量，晚加入客户端收到完整快照，实体锚点可在 AddEntity 到达后绑定。 */
    /** @param dimensionId 权威世界中已创建的目标维度。 */
    /** @param sceneId 当前模组内的稳定场景 ID，规则同 updateScene。 */
    /** @param patch 通过全部内容和权威实体身份校验后提交的场景增量。 */
    /** @param options 请求选项。已入队动作经过异步 before 门控，提交前重验世界世代。 */
    publishScene(dimensionId: DimensionId, sceneId: string, patch: VisualScenePatch, options?: RequestOptions): Promise<VisualSceneReceipt>;
    /** @side server。撤回本模组发布的场景。删除修订号使迟到旧状态不能重新显示，世界退出清空该世界的发布器。 */
    /** @param sceneId 要撤回的已发布场景 ID。 */
    /** @param options 请求选项。已入队动作经过异步 before 门控。 */
    removePublishedScene(sceneId: string, options?: RequestOptions): Promise<VisualSceneRemovalReceipt>;
    /** 更新当前模组与世界世代内的持久视觉场景，全部对象与纹理预检后一次替换。世界退出清空场景。需要 render.submit 与客户端表面。 */
    /** @param dimensionId 绘制对象的维度。 */
    /** @param sceneId 1..128 字符，允许 ASCII 字母、数字及 _ . : / -。 */
    /** @param patch 清除、完整对象 upsert 和删除列表。同一对象 ID 在本批只能出现一次。 */
    /** @param options 请求选项，已入队请求由游戏线程执行。 */
    updateScene(dimensionId: DimensionId, sceneId: string, patch: VisualScenePatch, options?: RequestOptions): Promise<VisualSceneReceipt>;
    /** 移除当前模组拥有的持久视觉场景。需要 render.submit 与客户端表面。 */
    /** @param sceneId 要移除的场景 ID。 */
    /** @param options 请求选项，已入队请求由游戏线程执行。 */
    removeScene(sceneId: string, options?: RequestOptions): Promise<VisualSceneRemovalReceipt>;
    /**
     * @side client。需要 render.submit。通过世界绘制线程在指定维度绘制单帧线段和线框盒。
     * @param dimensionId 客户端当前视角所在维度。
     * @param commands 世界坐标绘制命令，坐标分量必须有限且绝对值不超过 30000000。
     * @param options 调用选项。signal 和 timeoutMs 对已入队绘制无效。
     */
    submitWorld(dimensionId: DimensionId, commands: readonly WorldRenderCommand[], options?: RequestOptions): Promise<WorldRenderReceipt>;
    /**
     * @side client。需要 render.submit。设置按每个 HUD 帧重复绘制的层，重新设置相同 ID 会替换内容。
     * @param layerId 当前模组内的层 ID，1 到 128 字节，允许小写字母、数字、_、-、.、/。
     * @param commands 层内每帧按顺序绘制的命令。缺少指定纹理会保留旧层并拒绝请求。
     * @param options 调用选项。signal 和 timeoutMs 对已入队更新无效。
     */
    setLayer(layerId: string, commands: readonly RenderCommand[], options?: RequestOptions): Promise<RenderLayerReceipt>;
    /**
     * @side client。需要 render.submit。移除由当前模组创建的层。
     * @param layerId 要移除的模组内层 ID。
     * @param options 调用选项。signal 和 timeoutMs 对已入队更新无效。
     */
    removeLayer(layerId: string, options?: RequestOptions): Promise<RenderLayerRemovalReceipt>;
    /**
     * 向 HUD 提交按顺序绘制的命令。纹理缺失时整批以 RENDER_TEXTURE_NOT_FOUND 拒绝。
     * @side client。需要 render.submit、活动世界和可用的客户端表面。
     * @param passId 渲染通道标识，使用 "hud"。
     * @param commands 由 text、rect、progress 或 texture 绘制命令组成的数组。
     * @param options 调用选项。signal 和 timeoutMs 对已入队绘制无效。
     */
    submit(
      passId: "hud",
      commands: readonly RenderCommand[],
      options?: RequestOptions
    ): Promise<RenderReceipt>;
  }

  /** 存储键的值副本。found 区分缺失键与实际保存的 JSON null。 */
  export type StorageEntry =
    | { readonly found: false; readonly value: null }
    | { readonly found: true; readonly value: JsonValue };

  /** 比较交换结果。比较未通过时 applied 为 false，current 是该次原子操作读到的现值。 */
  export interface StorageCompareAndSetResult {
    readonly applied: boolean;
    /** 成功时为提交后的值，比较失败时为当时的值。 */
    readonly current: StorageEntry;
  }

  /** 批量写入操作。省略 expected 表示无条件，显式 expected:undefined 要求键缺失，expected:null 要求值为 JSON null。 */
  export type StorageBatchOperation =
    | {
        readonly op: "set";
        /** 非空键，UTF-8 编码后最多 512 字节，不能含 NUL。 */
        readonly key: string;
        /** JSON 值副本，序列化后最多 1 MiB。 */
        readonly value: JsonValue;
        /** 对批次开始时的值进行结构比较，对象键顺序忽略，数组顺序保留，布尔值与数字分别比较。 */
        readonly expected?: JsonValue | undefined;
      }
    | {
        readonly op: "remove";
        /** 非空键，UTF-8 编码后最多 512 字节，不能含 NUL。 */
        readonly key: string;
        /** 省略时无条件删除，显式 undefined 匹配缺失键。 */
        readonly expected?: JsonValue | undefined;
      };

  /** 一个批量操作对应键的最终状态。 */
  export type StorageBatchEntry = StorageEntry & { readonly key: string };

  /** 全部条件通过时一次提交。任何条件不匹配时整批 applied:false。 */
  export interface StorageBatchResult {
    readonly applied: boolean;
    /** 按输入操作顺序返回每个键的状态，重复键均指向最终状态。空批次返回 []。 */
    readonly current: readonly StorageBatchEntry[];
  }

  /** 当前模组隔离 JSON 存储 API。业务值按 JS JSON.stringify 的 JSON 语义复制，-0 保存为 0。字符串及嵌套对象字段名保留 NUL、中文、emoji 和孤立 UTF-16 单元，有限数字保留该次 JSON 序列化的数值。普通 Storage 请求的 signal/timeoutMs 当前不取消已入队操作。 */
  export interface StorageApi {
    /** @side both。服务端和客户端使用不同的模组数据根目录，不自动同步。 */
    /** 读取一个模组私有键。 */
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @permission 需要 storage.read。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get<T extends JsonValue = JsonValue>(
      key: string,
      options?: RequestOptions
    ): Promise<T | null>;
    /** 原子写入一个模组私有键。 */
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @param value JSON 兼容值，序列化后最多 1 MiB，文档最多 4 MiB。undefined、非有限数字、函数、Symbol、BigInt 及其嵌套值以 STORAGE_INVALID_VALUE 拒绝。 */
    /** @permission 需要 storage.write。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    set<T extends JsonValue>(
      key: string,
      value: T,
      options?: RequestOptions
    ): Promise<void>;
    /** 删除一个模组私有键。 */
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @permission 需要 storage.write。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    remove(key: string, options?: RequestOptions): Promise<void>;
    /** 清空当前模组的全部存储键。当前存储文档最多 4 MiB。 */
    /** @permission 需要 storage.write。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    clear(options?: RequestOptions): Promise<void>;
    /** 在同一次 Storage worker 请求内比较并替换键，返回 applied 和当前状态。 */
    /** @side both。需要 storage.write，服务端与客户端存储分别保存。 */
    /** @param key 非空键，UTF-8 编码后最多 512 字节，不能含 NUL。 */
    /** @param expected 预期 JSON 值，undefined 匹配缺失键，null 匹配实际保存的 JSON null。对象按字段和值比较，数组保留顺序，数字按 JSON 数值比较，布尔值与数字分别比较。 */
    /** @param replacement 匹配后保存的 JSON 值，undefined 删除键。预期与替换值均须在序列化后不超过 1 MiB，文档最多 4 MiB。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    compareAndSet(key: string, expected: JsonValue | undefined, replacement: JsonValue | undefined,
      options?: RequestOptions): Promise<StorageCompareAndSetResult>;
    /** 校验整个批次和全部可选条件，然后按顺序执行 set/remove，并一次原子提交 JSON 文档。 */
    /** @side both。需要 storage.write。任一条件不匹配时返回 applied:false，current 返回本次读到的值。文件写入失败时 Promise 拒绝，保留原文档。 */
    /** @param operations 结构化操作数组，调用时复制。全部 expected 针对批次开始时的同一份文档比较。重复键按操作顺序修改，返回该键最终值。空数组成功返回 applied:true 和 current:[]。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    batch(operations: readonly StorageBatchOperation[], options?: RequestOptions): Promise<StorageBatchResult>;
  }

  /** 依赖项的运行时种类。 */
  export type DependencyKind = "mod" | "js" | "dex" | "native" | "pack" | "library";
  /** 库依赖是否仅对提供者私有或可共享。 */
  export type LibraryScope = "private" | "shared";

  /** 宿主能力对当前模组的状态。 */
  export type CapabilityState =
    | "granted"
    | "denied"
    | "not-declared"
    | "not-supported";

  /** 依赖图解析后的版本记录。 */
  export interface ResolvedDependency {
    /** 依赖项标识。 */
    readonly id: string;
    /** 锁定后的精确版本。 */
    readonly version: string;
    /** 依赖项运行时种类。 */
    readonly kind: DependencyKind;
    /** 库的作用域。 */
    readonly scope: LibraryScope;
    /** 依赖来源。 */
    readonly source: "bundled" | "local" | "registry";
  }

  /** Runtime.current 返回的直接依赖声明。version 保留 manifest 中的版本范围，不保证是最终选中的精确版本。 */
  export interface RuntimeDependencyInfo {
    /** 模组或库标识。 */
    readonly id: string;
    /** manifest 中声明的 SemVer 版本范围。 */
    readonly version: string;
    /** 依赖类别。 */
    readonly kind: "mod" | "library";
    /** 当前解析出的库作用域或模组依赖默认作用域。 */
    readonly scope: LibraryScope;
    /** 当前来源标记。 */
    readonly source: "local" | "bundled";
  }

  /** Runtime.current 返回的模组信息快照。 */
  export interface CurrentModInfo {
    /** 当前模组标识。 */
    readonly modId: ModId;
    /** 当前模组版本。 */
    readonly version: string;
    /** manifest 中直接声明的模组和库依赖。 */
    readonly dependencies: readonly RuntimeDependencyInfo[];
    /** 清单声明的执行范围，不代表当前实际运行端。 */
    readonly executionSide: ExecutionSide;
  }

  /** 当前宿主发现的模组及其依赖解析状态。resolved 表示进入加载计划。 */
  export interface ModLoadPlanEntry {
    /** 清单模组标识。 */
    readonly modId: ModId;
    /** 安装包的精确版本。 */
    readonly version: string;
    /** 清单允许的执行端。 */
    readonly executionSide: ExecutionSide;
    /** 发现、校验、解析或阻塞状态。脚本异步初始化错误另通过宿主日志报告。 */
    readonly state: "discovered" | "validated" | "resolved" | "blocked";
  }

  /** 依赖图选定的库提供者，描述解析与暂存计划。 */
  export interface ModLibrarySelection {
    /** 声明使用此库的消费者。 */
    readonly consumerModId: ModId;
    /** 库标识。 */
    readonly libraryId: LibraryId;
    /** 清单中提供此库的模组。 */
    readonly providerModId: ModId;
    /** 选中库的精确 SemVer 版本。 */
    readonly version: string;
    /** 实际运行时类别。 */
    readonly kind: "js" | "dex" | "native";
    /** 提供者声明的库作用域。 */
    readonly scope: LibraryScope;
  }

  /** 解析、暂存或同步加载过程中记录的诊断。 */
  export interface ModLoadDiagnostic {
    /** 相关模组标识，宿主全局诊断为空字符串。 */
    readonly modId: string;
    /** 稳定诊断码，例如 DEPENDENCY_MISSING 或 LOAD_ORDER_CYCLE_EDGE_IGNORED。 */
    readonly code: string;
    /** 当前诊断的具体原因。 */
    readonly message: string;
    /** true 表示警告，false 表示对应步骤失败。 */
    readonly warning: boolean;
  }

  /** 当前依赖解析与暂存加载计划的 JSON 值副本。 */
  export interface ModLoadPlanSnapshot {
    /** 经过依赖排序且可进入同步加载的模组标识顺序。 */
    readonly order: readonly ModId[];
    /** 当前启动执行侧扫描到的模组状态，包含受阻模组。 */
    readonly mods: readonly ModLoadPlanEntry[];
    /** 解析选中的库。可选提供者后来暂存失败时，这里仍保留解析记录。 */
    readonly libraries: readonly ModLibrarySelection[];
    /** 当前计划保存的诊断。异步脚本错误写入宿主日志。 */
    readonly diagnostics: readonly ModLoadDiagnostic[];
  }

  /** 当前模组运行时、依赖和能力查询 API。 */
  export interface RuntimeApi {
    /** 读取模组信息和 manifest 直接依赖声明。version 是声明的版本范围，精确库版本另用 resolveLibrary 查询。executionSide 是许可范围，不等于当前实际运行端。 */
    current(): Promise<CurrentModInfo>;
    /** @side both。读取宿主在互斥锁内复制的依赖解析与暂存计划，启动阶段也可查询。resolved 与 order 描述加载计划，脚本异步错误通过 MCPE-Mod 日志报告。无需额外清单能力。 */
    getLoadPlan(): Promise<ModLoadPlanSnapshot>;
    /** 返回当前模组默认的世界执行侧。本地房主的 both 模组使用共享服务端，明确 client 模组使用本机视图；无活动世界为 none。 */
    side(): Promise<RuntimeSide>;
    /** 判断当前脚本是否运行在服务端上下文。 */
    isServer(): Promise<boolean>;
    /** 判断活动世界是否为客户端世界副本。界面、渲染和 Android 方法请用 hasClientSurface 判断。 */
    isClient(): Promise<boolean>;
    /** 判断宿主是否有客户端表面且清单允许使用。both 房主的 side 为 server 时也可使用本机界面；server 清单返回 false，可在进入世界前查询。 */
    hasClientSurface(): Promise<boolean>;
    /** 读取当前世界连接状态。客户端未进世界时 connected 为 false。 */
    connection(): Promise<RuntimeConnection>;
    /**
     * @side both。同步读取当前模组 Node 上下文从原生世界事件收到的最新刻数，无需额外清单权限。
     * world.created 入队时先建立刻数为 0 的新世界代次，该事件开始派发后读数才有效。world.tick 进入 Node 时立即推进缓存，即使旧事件回调仍在 await 中也能读到最新值。
     * world.stopping 进入 Node 时立即失效。无世界、worldId 不匹配、同 ID 世界重开后新的 world.created 尚未开始派发时返回 null。
     * 非法 worldId 同步抛出 TypeError，模组上下文已卸载时同步抛出 MOD_UNLOADED。
     * @param worldId 要读取刻数的世界标识，必须为非空且不含 NUL 的字符串。
     * @example
     * events.on("world.tick", event => {
     *   const latest = Runtime.observedWorldTick(event.worldId);
     *   if (latest !== null) console.log(latest, Math.max(0, latest - event.tick));
     * });
     */
    observedWorldTick(worldId: WorldId): number | null;
    /** 查询当前模组可见的已解析库。 */
    /** @param libraryId 库标识。 */
    resolveLibrary(
      libraryId: LibraryId
    ): Promise<ResolvedDependency>;
    /** 读取清单声明能力的授权状态。当前文件/网络/进程能力用于 Java 桥，还需要 java.call。 */
    capabilities(): Promise<Readonly<Record<string, CapabilityState>>>;
    /** 查询一项能力是否已声明并获准使用。 */
    /** @param name 能力或 Android 权限名称。 */
    hasCapability(name: string): Promise<boolean>;
    /** 返回能力声明、当前 side 和连接状态的详细检查结果。fs.read/fs.write/network.connect/process.spawn 缺少 java.call 时为 denied，java.reflection 的 describe 和 Native 调用保留独立支持。 */
    /** @param name 能力或 Android 权限名称。 */
    checkCapability(name: string): Promise<CapabilityCheck>;
  }

  /** 持有冻结世界标识的面向对象包装。异步调用复用 Game.world 路由，游戏命令队列不设容量上限。 */
  export interface World {
    /** 非空世界标识。World 构造器拒绝非字符串或空字符串。 */
    readonly id: WorldId;
    /** @side server。需要 world.read。读取存档默认游戏模式。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getDefaultGameType(options?: RequestOptions): Promise<WorldDefaultGameType>;
    /** @side server。需要 world.write。保存默认模式，在线玩家个人模式使用 Player.setGameType。 */
    /** @param gameType survival 或 creative。 */
    /** @param options before gate 可由任一已加载模组取消。 */
    setDefaultGameType(gameType: WorldDefaultGameType, options?: RequestOptions): Promise<WorldDefaultGameTypeResult>;
    /** @side server。需要 world.read。读取持久化 ForceGameType。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getForceGameType(options?: RequestOptions): Promise<boolean>;
    /** @side server。需要 world.write。只影响之后创建的远程玩家。 */
    /** @param enabled 是否强制新远程玩家采用默认世界模式。 */
    /** @param options before gate 可由任一已加载模组取消。 */
    setForceGameType(enabled: boolean, options?: RequestOptions): Promise<WorldForceGameTypeResult>;
    /** @side both。需要 world.read。返回当前 Level AdventureSettings 值副本。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getAdventureSettings(options?: RequestOptions): Promise<AdventureSettings>;
    /** @side server。需要 world.write。更新运行期设置，成功向已握手玩家发送 AdventureSettingsPacket，世界关闭后重置。 */
    /** @param settings 至少一个允许的布尔字段。 */
    /** @param options before gate 可由任一已加载模组取消。 */
    setAdventureSettings(settings: AdventureSettingsUpdate, options?: RequestOptions): Promise<AdventureSettingsMutationResult>;
    /** @side server。需要 world.read。读取显示名称。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getName(options?: RequestOptions): Promise<string>;
    /** @side server。需要 world.write。保存显示名称，不改变世界 ID。 */
    /** @param name 有效 UTF-8 文本最多 32767 字节，不能是 ASCII 空白或含控制符/行段分隔符。 */
    /** @param options gate 可取消，保存失败会恢复旧名称。 */
    setName(name: string, options?: RequestOptions): Promise<WorldNameResult>;
    /** 读取世界快照。 */
    /** @side both。客户端要求当前存在连接世界。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    snapshot(options?: RequestOptions): Promise<WorldSnapshot>;
    /**
     * @side both。需要 world.read，采集已加载区域的完整存档式模板。包含 BE 时须为权威服务端，其他模组 ModData 另需 world.modData.readAny。
     * @param dimensionId 区域所在维度。
     * @param min 包含在区域内的最小整数坐标。
     * @param max 包含在区域内的最大整数坐标，区域最多 4096 格。
     * @param options 调用选项。signal 和 timeoutMs 对已入队操作无效。
     */
    captureStructure(dimensionId: DimensionId, min: Vec3i, max: Vec3i, options?: RequestOptions): Promise<WorldStructure>;
    /**
     * @side both。需要 world.read，沿线段返回首个可选取的方块。
     * @param dimensionId 查询所在维度。
     * @param start 射线起点的世界坐标。
     * @param end 射线终点的世界坐标。
     * @param options 流体命中与方块碰撞形状筛选规则。
     */
    raycastBlocks(dimensionId: DimensionId, start: Vec3, end: Vec3, options?: BlockRaycastOptions): Promise<BlockRaycastHit | null>;
    /**
     * @side both。需要 world.read。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项。
     */
    getBlockTickSchedule(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockTickSchedule>;
    /**
     * @side server。需要 world.read。
     * @param dimensionId 电路所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项。
     */
    getCircuitState(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<CircuitState>;
    /**
     * @side server。需要 world.write，调用原生电路强度 setter，生产者可能到下次原生求值才应用。
     * @param dimensionId 电路所在维度。
     * @param position 整数方块坐标。
     * @param strength 0 到 15 的整数，后续原生计算可能覆盖。
     * @param options 调用选项。
     */
    setCircuitStrength(dimensionId: DimensionId, position: Vec3i, strength: number, options?: RequestOptions): Promise<CircuitStrengthResult>;
    /**
     * @side server。需要 world.write，为当前非空气方块排队。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param delayTicks 获准提交后等待的 tick 数，范围为 1 到 2147483647。
     * @param options 调用选项。
     */
    scheduleBlockTick(dimensionId: DimensionId, position: Vec3i, delayTicks: number, options?: RequestOptions): Promise<BlockTickMutationResult>;
    /**
     * @side server。需要 world.write，撤销该位置当前方块类型的计划刻。
     * @param dimensionId 方块所在维度。
     * @param position 整数方块坐标。
     * @param options 调用选项。
     */
    cancelBlockTicks(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockTickMutationResult>;
    /**
     * @side both。需要 world.read，返回首个未被方块遮挡的可选取实体。
     * @param dimensionId 查询所在维度。
     * @param start 射线起点的世界坐标。
     * @param end 射线终点的世界坐标，原生格跨度最多 512。
     * @param options 方块遮挡规则和可选的排除实体 ID。
     */
    raycastEntities(dimensionId: DimensionId, start: Vec3, end: Vec3, options?: EntityRaycastOptions): Promise<EntityRaycastHit | null>;
    /**
     * @side both。需要 world.write。
     * @param dimensionId 音效所在维度。
     * @param soundId 原版音效名称或已注册的命名空间音效 ID。
     * @param position 播放声源的世界坐标。
     * @param options 音量和音高。取消请使用 world.sound.play.before。
     */
    playSound(dimensionId: DimensionId, soundId: string, position: Vec3, options?: WorldSoundOptions): Promise<WorldSoundResult>;
    /**
     * @side server。需要 world.write，接入可取消的结构摘要事件。其他模组 ModData 另需 world.modData.writeAny。
     * 完整 BE/Items/CustomState 由原生加载，内部连接重定位、外链断开，地图每次分配新 ID。原生副作用与中途部分结果会保留并在 after.result 结算。
     * @param dimensionId 放置结构的维度。
     * @param origin 结构偏移为零时对应的绝对整数坐标。
     * @param structure 结构对象或已注册的命名空间 ID，按结构中的方块顺序提交。
     * @param options 调用选项。signal 和 timeoutMs 对已入队操作无效。
     */
    placeStructure(dimensionId: DimensionId, origin: Vec3i, structure: WorldStructure | ItemIdentifier, options?: RequestOptions): Promise<WorldStructurePlacementResult>;
    /** @side both。读取 0.15.10 Level::getSeed 的数值副本，客户端返回当前连接世界的本地副本。 */
    /** @permission 需要 world.read。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    seed(options?: RequestOptions): Promise<number>;
    /** @side both。读取 0.15.10 世界时间 tick，客户端返回当前连接世界的本地副本。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    time(options?: RequestOptions): Promise<number>;
    /** @side both。读取当前世界难度，客户端返回当前连接世界的本地副本。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    difficulty(options?: RequestOptions): Promise<"peaceful" | "easy" | "normal" | "hard">;
    /** @side server。修改世界难度，客户端调用返回 SERVER_ONLY_API。 */
    /** @permission 需要 world.write。 */
    /** @param difficulty 目标难度，可选 peaceful、easy、normal 或 hard。 */
    /** @param options 调用选项。before gate 可由任一已加载模组取消，普通 signal/timeoutMs 不取消已入队请求。 */
    setDifficulty(difficulty: "peaceful" | "easy" | "normal" | "hard", options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side both。读取当前世界出生点坐标副本，客户端返回当前连接世界的本地副本。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    spawnPosition(options?: RequestOptions): Promise<Vec3i>;
    /** @side both。读取昼夜循环启用状态副本。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getDayCycleActive(options?: RequestOptions): Promise<boolean>;
    /** @side server。修改昼夜循环状态，20 个游戏 tick gate 可取消。 */
    /** @permission 需要 world.write。服务端通过 SetTimePacket 同步时间与循环状态。 */
    /** @param active 是否启用昼夜循环。 */
    /** @param options before gate 等待选项；普通 signal/timeoutMs 不会中断已入队请求。 */
    setDayCycleActive(active: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side both。读取 Level 运行期实体生成开关，不代表自然生物生成持久化设置。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。 */
    getSpawnEntities(options?: RequestOptions): Promise<boolean>;
    /** @side server。修改 Level 运行期实体生成开关，不持久化到存档。所有已加载模组均可拦截，任一取消即拒绝；before gate 最多等待 20 个游戏 tick。 */
    /** @permission 需要 world.write。 */
    /** @param enabled 是否允许该 Level 当前生成实体。 */
    /** @param options 调用选项。 */
    setSpawnEntities(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。读取 LevelData 中持久化的自然生物生成开关。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getNaturalMobSpawning(options?: RequestOptions): Promise<boolean>;
    /** @side server。读取当前 MobFactory 的敌对生物生成开关。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。 */
    getHostileMobSpawning(options?: RequestOptions): Promise<boolean>;
    /** @side server。设置 MobFactory 敌对生物生成开关，不更改难度、不清理现有实体。before gate 会广播给所有已加载模组，任一取消即拒绝，最多等待 20 个游戏 tick。 */
    /** @permission 需要 world.write。 */
    /** @param enabled 是否允许 MobFactory 生成敌对生物。 */
    /** @param options 调用选项。 */
    setHostileMobSpawning(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。设置并保存 LevelData.spawnMobs。所有已加载模组均可拦截，任一 before 监听器取消即拒绝。 */
    /** @permission 需要 world.write。 */
    /** @param enabled 是否允许自然生物生成。 */
    /** @param options before gate 最多等待 20 个游戏 tick。 */
    setNaturalMobSpawning(enabled: boolean, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side server。设置世界默认出生点。坐标会持久化到 LevelData。已连接客户端不会即时收到世界默认点更新，新连接通过 StartGamePacket 读取更新后的点。所有已加载模组均可拦截，任一 before 监听器取消即拒绝。 */
    /** @permission 需要 world.write。before gate 最多等待 20 个游戏 tick。 */
    /** @param position 整数方块坐标，x/z 为 ±30000000，y 为 -2048..2048。 */
    /** @param options 调用选项。 */
    setSpawnPosition(position: Vec3i, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side both。异步设置世界时间。服务端写入会在游戏 tick 执行，客户端只修改当前连接世界的本地副本。 */
    /** @permission 需要 world.write。 */
    /** @param time 目标时间 tick，宿主按 192000 tick 周期规范化。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    setTime(time: number, options?: RequestOptions): Promise<CommandBatchResult>;
    /** @side both。需要 world.read。客户端返回连接世界本地副本。 */
    /** @param dimensionId 非空维度标识，支持 overworld、nether 和已创建的自定义维度。非法值以 TypeError 拒绝。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    weather(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldWeatherSnapshot>;
    /** @side both。世界级雨量与闪电更新会广播到整个 Level。before 可取消，超时 20 个游戏 tick 后默认拒绝。 */
    /** @permission 需要 world.write。 */
    /** @param weather 至少包含 rain 或 lightning 之一，未指定的分量保持不变。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    setWeather(weather: WorldWeatherUpdate, options?: RequestOptions): Promise<WorldWeatherMutationResult>;
    /** @side both。需要 world.write；客户端只在本地 Level 创建粒子，服务端还会向位置相关的兼容客户端广播。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param particleType 有效 ParticleType 原版数字代码，不接受 10、16 或 33。 */
    /** @param position 粒子位置，各坐标须为有限数且绝对值不超过 30000000，且 y 在维度有效高度内、区块已加载。 */
    /** @param options 仅 Bubble/FallingDust/MobSpell/MobSpellAmbient/Spell/WitchSpell 接受整数 data。before gate 最多等待 20 tick。 */
    spawnParticle(dimensionId: DimensionId, particleType: ParticleType, position: Vec3, options?: ParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write。通过已经登记的命名空间 ID 生成自定义粒子。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param particleId 已注册且资源可用的命名空间粒子 ID。 */
    /** @param position 有限世界坐标，目标区块须已加载且 y 位于维度有效高度。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    spawnParticle(dimensionId: DimensionId, particleId: ItemIdentifier, position: Vec3, options?: RequestOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write；以已加载的命名空间方块资源创建原版 Terrain 粒子。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param blockId 已注册的命名空间方块 ID。 */
    /** @param position 粒子位置，所在区块必须已加载且 y 位于维度有效高度。 */
    /** @param options aux 方块辅助值 0..255。 */
    spawnBlockParticle(dimensionId: DimensionId, blockId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side both。需要 world.write；以已加载的命名空间物品资源创建原版 ItemBreak 粒子。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param itemId 已注册的命名空间物品 ID。 */
    /** @param position 粒子位置，所在区块必须已加载且 y 位于维度有效高度。 */
    /** @param options aux 物品辅助值 0..32767。 */
    spawnItemParticle(dimensionId: DimensionId, itemId: ItemIdentifier, position: Vec3, options?: ResourceParticleOptions): Promise<WorldParticleSpawnResult>;
    /** @side server。需要 world.write；触发 world.experienceOrb.spawn.before/after gate。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 经验球位置，所在区块必须已加载且 y 位于维度有效高度。 */
    /** @param amount 单个经验球的经验值整数 1..2477。 */
    /** @param options before gate 最多等待 20 个游戏 tick；signal/timeoutMs 不取消入队操作。 */
    spawnExperienceOrb(dimensionId: DimensionId, position: Vec3, amount: number, options?: RequestOptions): Promise<WorldExperienceOrbSpawnResult>;
    /** @side server。需要 world.write；在指定维度生成服务器掉落物实体。区块和物品运行时 identity 会在可取消 before gate 后重新校验。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 掉落位置，所在区块必须已加载且可写。 */
    /** @param item 命名空间物品，数量须不超过单堆 254 和物品最大堆叠数。 */
    /** @param options pickupDelayTicks 为 0..2147483647 整数，省略为 10；velocity 每分量须为有限 -10..10 数值，省略使用原版随机初速度；lifetimeTicks 为 1..2147483647 整数，省略为 6000，随实体存档保留。before gate 最多等待 20 个游戏 tick；signal/timeoutMs 不取消入队操作。 */
    spawnItem(dimensionId: DimensionId, position: Vec3, item: ItemDescriptor, options?: WorldItemSpawnOptions): Promise<WorldItemSpawnResult>;
    /** @side both。需要 world.read。读取已创建维度的元数据值副本，可传内建 ID 或当前世界目录中的自定义命名空间 ID。 */
    /** @param dimensionId 非空维度标识。非法值以 TypeError 拒绝。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    dimensionInfo(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>;
    /** @side server。需要 world.write。创建已登记维度并返回元数据，可重复调用。 */
    /** @param dimensionId 已登记并存在当前存档目录的内建或自定义维度 ID。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    createDimension(dimensionId: DimensionId, options?: RequestOptions): Promise<WorldDimensionInfo>;
    /** @side both。需要 world.read。枚举当前世界已创建维度及其当前加载状态，每项为独立值快照。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    listDimensions(options?: RequestOptions): Promise<readonly WorldDimensionInfo[]>;
    /** @side server。需要 world.write。提交原生维度切换，仅等待请求入队。涉及自定义维度要求显式 position；远端玩家需要完成维度目录同步。 */
    /** @param playerId 当前世界的非空玩家名或十进制玩家唯一 ID。 */
    /** @param dimensionId 已创建的内建或自定义维度，须与玩家当前维度不同。 */
    /** @param options 与 Game.world.changeDimension 相同。 */
    changeDimension(playerId: PlayerId, dimensionId: DimensionId, options?: WorldDimensionChangeOptions): Promise<WorldDimensionChangeResult>;
    /** 读取指定坐标的方块。 */
    /** @side both。读取由游戏线程执行，要求有限整数坐标，坐标和结果均为独立值副本。非法坐标在 Node 侧以 TypeError 拒绝。 */
    /** @param dimensionId 方块所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    getBlock(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockState | null>;
    /** 读取 BlockSource::getExtraData() unsigned short，区块须已加载。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getBlockExtraData(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<number>;
    /** 读取真实流体状态，普通方块或空气返回 null。 */
    /** @side both。需要 world.read，目标维度与区块须已完成加载。 */
    /** @param dimensionId 已创建的原版或自定义命名空间维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127。 */
    /** @param options 请求选项，不取消已入队宿主请求。 */
    /** @throws BLOCK_NOT_FOUND 当前方块定义缺失；FLUID_DEFINITION_MISMATCH 流体身份或相位无效。 */
    getFluid(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<FluidState | null>;
    /** 放置规范流体，可覆盖普通方块和资料已解析的 BE。null 仅清除当前流体，结果重读原生回调后的目标格。 */
    /** @side server。需要 world.write。world.fluid.set.before 可取消，20 游戏 tick 超时拒绝；未知资料拒绝覆盖。 */
    /** @param dimensionId 已创建的原版或自定义命名空间维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127，相关区块须已加载且可写。 */
    /** @param fluid 规范流体描述或 null。data 为 0..15 整数，默认 0，phase 默认 flowing。 */
    /** @param options 请求选项，不取消已入队操作。 */
    setFluid(dimensionId: DimensionId, position: Vec3i, fluid: FluidDescriptor | null, options?: RequestOptions): Promise<FluidMutationResult>;
    /** 修改同一方块的 aux，保留当前方块实体与内容；结果 current 是原生回调后的真实状态，相同 aux 为成功空操作。 */
    /** @side server。需要 world.write，world.blockData.set.before 可取消，20 游戏 tick 超时。 */
    /** @param dimensionId 已创建的原版或自定义维度。 */
    /** @param position 方块整数坐标，x/z ±30000000、y 0..127，区块须已加载且可写。 */
    /** @param value 0..255 的最终 aux，非法值由包装器抛出 RangeError。 */
    /** @param options 请求选项，不取消已排队宿主操作。 */
    setBlockData(dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockDataMutationResult>;
    /** 设置方块附加数据 0..65535，需可写区块并经过可取消 gate。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param value 写入值，范围见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    setBlockExtraData(dimensionId: DimensionId, position: Vec3i, value: number, options?: RequestOptions): Promise<BlockExtraDataMutationResult>;
    /** 设置 x/z 列草色 RGB，回执 colorBroadcast 固定 false。 */
    /** @side both。需要 world.write，区块必须已加载且可写；触发 world.grassColor.set.before/after。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000、y 0..127；y 仅作通知锚点。 */
    /** @param color 24 位 RGB 整数 0..0xffffff，非法值由包装器以 RangeError 拒绝。 */
    /** @param options 调用选项，不取消已入队操作。 */
    setGrassColor(dimensionId: DimensionId, position: Vec3i, color: number, options?: RequestOptions): Promise<GrassColorWriteResult>;
    /** 直接读取原生 sky/block 层的存储 nibble，返回 0..15，不归一化。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000，y 0..127。 */
    /** @param layer 原生存储层 sky 或 block，非法值以 TypeError 拒绝。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getBrightness(dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, options?: RequestOptions): Promise<number>;
    /** 写入单格亮度存储，propagated/lightBroadcast 均为 false，mayBeRecalculated 为 true。 */
    /** @side both。需要 world.write，区块必须已加载且可写；触发 world.brightness.set.before/after。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000，y 0..127。 */
    /** @param layer 原生存储层 sky 或 block，非法值以 TypeError 拒绝。 */
    /** @param value 亮度 nibble，整数 0..15，非法值以 RangeError 拒绝。 */
    /** @param options 调用选项，不取消已入队操作。 */
    setBrightness(dimensionId: DimensionId, position: Vec3i, layer: WorldLightLayer, value: number, options?: RequestOptions): Promise<BrightnessWriteResult>;
    /** 调用原生邻居通知；空气、无 tick queue 或 instatick 限制可能让具体邻居回调跳过。 */
    /** @side server。需要 world.write，中心和有效六邻格区块必须已加载且可写。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数中心方块，x/z ±30000000，y 0..127。 */
    /** @param options 调用选项，world.neighbors.update.before/after gate 可取消。 */
    updateNeighborsAt(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldNeighborsUpdateResult>;
    /** 标记指定方块列所属区块为待保存。仅服务端，需 world.write。 */
    /** @param dimensionId 主世界或下界。 */
    /** @param x 方块列 X 坐标。 */
    /** @param z 方块列 Z 坐标。 */
    /** @param options 兼容调用选项。world.chunk.markUnsaved.before 可取消。 */
    markChunkUnsaved(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<WorldChunkMarkUnsavedResult>;
    /** 读取原生柱状 heightmap，返回 0..127。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param x 世界柱坐标 x，整数范围 -30000000..30000000。 */
    /** @param z 世界柱坐标 z，整数范围 -30000000..30000000。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getHeightmap(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<number>;
    /** 查询顶部固体方块高度，includeWater/includeLeaves 缺省 false，空列为 0。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param x 世界柱坐标 x，整数范围 -30000000..30000000。 */
    /** @param z 世界柱坐标 z，整数范围 -30000000..30000000。 */
    /** @param includeWater 是否将水纳入顶部方块查找；OOP 省略为 false。 */
    /** @param includeLeaves 是否将树叶纳入顶部方块查找；OOP 省略为 false。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getTopSolidBlock(dimensionId: DimensionId, x: number, z: number, includeWater?: boolean, includeLeaves?: boolean, options?: RequestOptions): Promise<number>;
    /** 读取 BlockSource::canSeeSky() 原生结果。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canSeeSky(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询最高挡雨方块坐标，空列 y=-1。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param x 世界柱坐标 x，整数范围 -30000000..30000000。 */
    /** @param z 世界柱坐标 z，整数范围 -30000000..30000000。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getTopRainBlockPos(dimensionId: DimensionId, x: number, z: number, options?: RequestOptions): Promise<Vec3i>;
    /** 原生 snow temperature biome-column 判断；y 只做坐标范围校验。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isSnowTemperature(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 原生湿润度 biome-column 判断；y 只做坐标范围校验。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHumidAt(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询该具体方块上下文 solidity/blocking，和静态 BlockPropertiesSnapshot.solidBlocking 不同。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isSolidBlockingBlock(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询顶部支撑面原生判断，包括 stairs/slab/fence/snow 与自定义 geometry。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param position 目标位置，具体整数或小数及高度边界见本方法说明。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isTopSolidBlocking(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 比较完整位置是否等于该列原生最高挡雨点，空列 y=-1 可直接回传。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数位置，x/z ±30000000，y -1..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    checkIsTopRainBlockPos(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<boolean>;
    /** 查询指定位置是否位于水或岩浆的原生液面之下。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param liquidType 液体类型，只支持 water 或 lava。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isPositionUnderLiquid(dimensionId: DimensionId, position: Vec3i, liquidType: "water" | "lava", options?: RequestOptions): Promise<boolean>;
    /** 查询世界点所在方块的原生墙体状态，内部按 floor 转为方块坐标。 */
    /** @side both。需要 world.read，目标区块必须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 有限世界点。转为原生 float 并取 floor 后，方块坐标 x/z 须在 ±30000000 内，y 须在 0..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isInWall(dimensionId: DimensionId, position: Vec3, options?: RequestOptions): Promise<boolean>;
    /** 读取原生结冰条件，包含温度、方块光与源水判断。 */
    /** @side both。需要 world.read，checkNeighbors=true 时中心与四个水平邻格区块均须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param checkNeighbors 是否检查水平邻格，省略时为 false。 */
    /** @param options 调用选项，不取消已入队读取。 */
    shouldFreeze(dimensionId: DimensionId, position: Vec3i, checkNeighbors?: boolean, options?: RequestOptions): Promise<boolean>;
    /** 读取原生暖温度与冰块融化条件，不检查方块光。 */
    /** @side both。需要 world.read，checkNeighbors=true 时中心与四个水平邻格区块均须已加载。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z ±30000000，y 0..127。 */
    /** @param checkNeighbors 是否检查冰或泥土材质的四面包围，省略时为 false。 */
    /** @param options 调用选项，不取消已入队读取。 */
    shouldThaw(dimensionId: DimensionId, position: Vec3i, checkNeighbors?: boolean, options?: RequestOptions): Promise<boolean>;
    /** @side both。需要 world.read；区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getLighting(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldLightingSnapshot>;
    /** @side both。需要 world.read；区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getClimate(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<WorldClimateSnapshot>;
    /** @side both。需要 world.read；读取方块位置所属生物群系快照，区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param dimensionId 目标维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    getBiome(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BiomeSnapshot>;
    /** 设置已加载方块列的生物群系。需要 world.write，仅服务端。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块位置，x/z 选择整列。 */
    /** @param biomeId 已注册的命名空间生物群系 ID。 */
    /** @param options 兼容调用选项。world.biome.set.before 可取消。 */
    setBiome(dimensionId: DimensionId, position: Vec3i, biomeId: BiomeIdentifier, options?: RequestOptions): Promise<WorldBiomeSetResult>;
    /** @side both。需要 world.read；返回方块几何值副本，区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param dimensionId 已创建的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    /** @param options 调用选项，signal 和 timeoutMs 不会撤回已入队请求。 */
    getBlockGeometry(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockGeometrySnapshot>;
    /** @side both。需要 world.read；读取材质语义、破坏/爆炸/摩擦、光照、渲染层和方块行为 flags 副本，区块未加载返回 CHUNK_NOT_LOADED。 */
    /** @param dimensionId 方块所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param position 整数方块坐标，x/z 为 -30000000 到 30000000，y 为 0 到 127。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    blockProperties(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<BlockPropertiesSnapshot>;
    /** 向该世界提交有序命令。setBlock、实体删除和传送必须各自作为单条命令提交。单格写入回执增加真实前后方块、changed 和 writeInvoked，accepted 仍为数值。 */
    /** @side both。需要 world.write。客户端结果仅表示本地 Level 执行，不是远程服务端确认。 */
    /** @param commands 要执行的命令数组。含 setBlock、removeEntity 或 teleportEntity 的批次必须只有一条命令。 */
    /** @param options 当前不用于中断已入队命令。 */
    enqueue(commands: readonly GameCommand[], options?: RequestOptions): Promise<CommandBatchResult>;
    /** 查询该世界中的实体值快照。支持显式已创建维度、实体类型、all-of 标签、空间范围和数量限制。默认 Mob 分类包含 Player，每个玩家只返回一次。 */
    /** @side both。需要 world.read。 */
    /** @param filter 可选 dimensionId、type、tags、within 与 limit，必须是对象。省略维度使用本地玩家维度，无本地玩家时使用 overworld。显式未知或尚未创建维度拒绝，标签先于数量限制筛选。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    queryEntities(filter?: EntityFilter, options?: RequestOptions): Promise<readonly EntitySnapshot[]>;
    /** 在该世界生成实体，复用 entity.spawn.before/after 与完整目标复核。请求中的 worldId 由当前 World 句柄覆盖。 */
    /** @side both。需要 world.write。 */
    /** @param request 实体类型、坐标与可选目标维度、rotation、velocity。rotation 的 x 为 -90..90 度俯仰，y 为水平角，z 为 0。velocity 各轴为有限 -10..10，进入首次生成包。worldId 由句柄补入。 */
    /** @param options 当前不用于中断已入队的宿主请求。 */
    spawnEntity(
      request: Omit<SpawnEntityRequest, "worldId">,
      options?: RequestOptions
    ): Promise<EntityMutationResult>;
    /** 创建玩家值句柄。playerId 必须是字符串，省略或传入空字符串时绑定本地玩家；读取、消息和玩家状态写入可使用本地句柄。null 和其他类型以 TypeError 拒绝。 */
    /** @param playerId 显式玩家名或唯一 ID，省略或空字符串表示本机玩家。后续调用重新解析当前实例。 */
    player(playerId?: PlayerId): Player;
    /** 创建实体值句柄。entityId 必须为非空字符串，实际实体 ID 由宿主校验。 */
    /** @param entityId 当前世界实体的非空唯一 ID。后续调用在游戏线程重新解析并检查实体实例。 */
    entity(entityId: EntityId): Entity;
    /** 创建方块实体值句柄。dimensionId 必须是非空字符串，position 必须符合 x/z ±30000000、y 0..127 边界，参数会复制并冻结。 */
    /** @param dimensionId 方块实体所在的内建或自定义维度，实际读写时复核维度已创建。 */
    /** @param position 整数方块坐标，x/z 为 -30000000..30000000，y 为 0..127。 */
    blockEntity(dimensionId: DimensionId, position: Vec3i): BlockEntity;
    /** 创建绑定到该世界的指令句柄。command 必须为非空字符串。 */
    /** @param command 待执行的非空命令文本，执行权限与宿主状态在 Command.execute 时检查。 */
    command(command: string): Command;
  }

  /** 实体面向对象包装，只保存冻结的世界和实体标识值，不持有游戏对象指针。每次调用由宿主在游戏线程重新校验当前世界与实体，游戏命令队列不设容量上限。普通宿主请求当前不会根据 signal/timeoutMs 中断已入队操作。 */
  export interface Entity {
    /** 读取 Villager 交易资料。@side server。需要 world.read；Player 继承此方法时返回 ENTITY_NOT_VILLAGER。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队读取。 */
    /** @throws MERCHANT_OFFERS_UNRESOLVED 表示完整原始 Offers 仍保留；Entity.get 的 offersAvailable 可发现该状态。 */
    getOffers(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityOffersSnapshot>;
    /** 读取 EnderMan 携带槽。@side server。需要 world.read。Player 显式 ID 继承调用返回 ENTITY_NOT_ENDERMAN，隐式空 ID 返回 ENTITY_ID_REQUIRED。 */
    /** @param dimensionId 目标所在的已创建维度资源标识。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队读取。 */
    getCarryingBlock(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityCarryingBlockSnapshot>;
    /** 读取 FallingBlock 原生资料。@side server。需要 world.read。显式 Player 继承调用返回 ENTITY_NOT_FALLING_BLOCK，隐式空 ID 返回 ENTITY_ID_REQUIRED。 */
    /** @param dimensionId 实体当前所在的已创建维度资源标识。 */
    /** @param options 请求选项，signal/timeoutMs 不取消已入队读取。 */
    getFallingBlock(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityFallingBlockSnapshot>;
    /** 设置仍在下落的 FallingBlock 方块资料。@side server。需要 world.write。显式 Player 返回 ENTITY_NOT_FALLING_BLOCK，隐式空 ID 返回 ENTITY_ID_REQUIRED。 */
    /** @param dimensionId 实体当前所在的已创建维度资源标识。 */
    /** @param block 非 AIR 的命名空间 ID 与 0..255 aux，额外字段拒绝。未知原资料及已落地等待移除状态拒绝写入。 */
    /** @param options 请求选项，before 最多 20 游戏 tick。保留当前自然下落时间、位置和运动，原实例/原区块/资料/定义/移除/冲击状态改变时拒绝旧请求。 */
    setFallingBlock(dimensionId: DimensionId, block: EntityFallingBlockDescriptor, options?: RequestOptions): Promise<EntityFallingBlockMutationResult>;
    /** 设置或清空 EnderMan 原生携带槽。@side server。需要 world.write。Player 显式 ID 继承调用返回 ENTITY_NOT_ENDERMAN，隐式空 ID 返回 ENTITY_ID_REQUIRED。 */
    /** @param dimensionId 目标所在的已创建维度资源标识。 */
    /** @param block 命名空间方块资源名和 0..255 aux，null 清空。仅支持原生 id/aux，其他字段拒绝。未知原资料拒绝覆盖。 */
    /** @param options 调用选项，before 最多等待 20 游戏 tick，恢复时重验原实例、原区块、原携带资料及定义。 */
    /** @throws CARRYING_BLOCK_DATA_UNRESOLVED、ENTITY_NOT_ENDERMAN、ENTITY_CARRYING_BLOCK_STATE_CHANGED，以及 Game.entity.setCarryingBlock 的权限、校验和门禁错误。 */
    setCarryingBlock(dimensionId: DimensionId, block: EntityCarryingBlockDescriptor | null, options?: RequestOptions): Promise<EntityCarryingBlockMutationResult>;
    /** 通过可取消门禁完整替换 Villager 交易资料。@side server。需要 world.write；Player 继承此方法时返回 ENTITY_NOT_VILLAGER。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param offers 完整新列表，空数组清空。原交易无法解析时拒绝覆盖，支持 ItemDescriptor 的命名空间 ID 和 typed userData。 */
    /** @param options 调用选项，before 最多等待 20 个游戏 tick，signal/timeoutMs 不取消已入队写入。 */
    /** @throws ENTITY_NOT_VILLAGER、MERCHANT_OFFERS_UNRESOLVED、ENTITY_OFFERS_STATE_CHANGED，以及 Game.entity.setOffers 的校验、权限与门禁错误。 */
    setOffers(dimensionId: DimensionId, offers: readonly EntityTradeOfferDescriptor[], options?: RequestOptions): Promise<EntityOffersMutationResult>;
    /** 设置存储朝向及 Mob/Player 头部偏航角。@side server。需要 world.write，使用 entity.rotation.set.before/after。Player 继承并要求显式稳定 ID。 */
    /** @param dimensionId 实体当前所在的已创建维度资源 ID。 */
    /** @param rotation x 为 -90..90 俯仰角，y 为有限偏航角，z 固定为 0。坐骑可以附加有效朝向。 */
    /** @param options 调用选项，signal/timeoutMs 不会取消已入队操作。 */
    setRotation(dimensionId: DimensionId, rotation: Vec3, options?: RequestOptions): Promise<EntityRotationMutationResult>;
    /** 读取标签集合。@side both。需要 world.read。Player 继承此方法并使用显式稳定 ID。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    getTags(dimensionId: DimensionId, options?: RequestOptions): Promise<readonly string[]>;
    /** 判断完整标签是否存在。@side both。需要 world.read。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param tag 非空有效 UTF-8 文本，最多 32766 字节，区分大小写。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    hasTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<boolean>;
    /** 添加持久标签。@side server。需要 world.write，使用 entity.tag.add.before/after。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param tag 非空有效 UTF-8 文本，最多 32766 字节，重复添加返回 changed=false。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    addTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>;
    /** 移除持久标签。@side server。需要 world.write，使用 entity.tag.remove.before/after。 */
    /** @param dimensionId 实体当前所在的已创建内建或自定义维度。 */
    /** @param tag 要移除的完整标签文本，不存在时返回 changed=false。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    removeTag(dimensionId: DimensionId, tag: string, options?: RequestOptions): Promise<EntityTagMutationResult>;
    /** 将该非玩家实体或显式选择的关系组搬移到另一维度，复用 Game.entity.changeDimension 的完整校验和事件。 */
    /** @side server。需要 world.write，entity.dimension.change.before 可取消，20 游戏 tick 超时拒绝。 */
    /** @param fromDimensionId 主体当前来源维度。 */
    /** @param toDimensionId 已创建的目标维度，支持自定义资源标识。 */
    /** @param position 主体精确目标坐标，调用时复制。附着实体须为整数格平移且目标满足原生生存规则。 */
    /** @param options 存在骑乘、乘客或拴绳关系时必须明确 preserve/detach，独立实体可省略。 */
    /** @throws ENTITY_TRANSFER_STATE_CHANGED 表示异步等待时位置、完整关系图、区块或注册资料变化。Player 句柄返回 PLAYER_TARGET_REQUIRES_PLAYER_API。 */
    changeDimension(fromDimensionId: DimensionId, toDimensionId: DimensionId, position: Vec3, options?: EntityDimensionTransferOptions): Promise<EntityDimensionTransferResult>;
    /** 让该非玩家 Mob 挂载同维度的原生允许目标，可替换旧坐骑。同一坐骑返回 changed=false。 */
    /** @side server。需要 world.write，复用完整骑乘图与实例门禁。 */
    /** @param dimensionId 主体与目标所在的内建或自定义维度。 */
    /** @param mountEntityId 目标坐骑的十进制 EntityUniqueID。 */
    /** @param options 兼容调用选项，entity.riding.start.before 可取消。 */
    startRiding(dimensionId: DimensionId, mountEntityId: EntityId, options?: RequestOptions): Promise<EntityRidingMutationResult>;
    /** 解除该非玩家 Mob 的当前骑乘，保留它承载的乘员。未骑乘时返回 changed=false。 */
    /** @side server。需要 world.write。 */
    /** @param dimensionId 主体当前所在维度。 */
    /** @param options 兼容调用选项，entity.riding.stop.before 可取消。 */
    stopRiding(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRidingMutationResult>;
    /** 读取非玩家 Mob 原生控制器。@side server。需要 world.read。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项。 */
    getControls(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityControlState>;
    /** 提交一次原生朝向请求。@side server。需要 world.write，before 可取消。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param target 目标世界坐标，高度 0 到小于 128。 */
    /** @param yawLimit 非负有限 float，每次控制 tick 的最大水平转角，单位度。 */
    /** @param pitchLimit 非负有限 float，每次控制 tick 的最大俯仰转角，单位度。 */
    /** @param options 调用选项。 */
    setLookTarget(dimensionId: DimensionId, target: Vec3, yawLimit: number, pitchLimit: number, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 提交一次直接移动请求。@side server。需要 world.write，before 可取消，AI 可在后续覆盖。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param target 已加载目标区块中的有限世界坐标。 */
    /** @param speedModifier 正的有限 float 速度倍率。 */
    /** @param options 调用选项。 */
    setMoveTarget(dimensionId: DimensionId, target: Vec3, speedModifier: number, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 提交一次原生跳跃请求。@side server。需要 world.write，queued=true 只确认控制器接收。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项。 */
    requestJump(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityControlMutationResult>;
    /** 读取非玩家 Mob 的原生寻路状态。@side server。需要 world.read。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项。 */
    getNavigation(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityNavigationState>;
    /** 开始原生寻路，返回 started 表示是否取得路线或攀爬目标。@side server。需要 world.write，before 可取消。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param target 有限世界坐标，目标区块须已加载，高度 0 到小于 128。 */
    /** @param speedModifier 正的有限 float 速度倍率。 */
    /** @param options 调用选项。 */
    navigateTo(dimensionId: DimensionId, target: Vec3, speedModifier: number, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 停止现有路线与攀爬目标。@side server。需要 world.write，before 可取消，后续 AI 可重启寻路。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param options 调用选项。 */
    stopNavigation(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 部分修改寻路器选项。@side server。需要 world.write，before 可取消。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param configuration 至少一个已知配置字段，省略项保留当前值。 */
    /** @param options 调用选项。 */
    configureNavigation(dimensionId: DimensionId, configuration: EntityNavigationConfiguration, options?: RequestOptions): Promise<EntityNavigationMutationResult>;
    /** 世界稳定标识。 */
    readonly worldId: WorldId;
    /** 实体稳定标识。 */
    readonly id: EntityId;
    /** 读取 Mob 装备槽的值副本。Player 与非 Mob 不支持该读取。 */
    /** @throws ARMOR_DATA_UNRESOLVED 或 CARRIED_ITEM_DATA_UNRESOLVED 表示独立护甲或手持尚未解析；Entity.get 提供对应 availability 标记。 */
    /** @side server。需要 world.read。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getEquipment(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEquipmentSnapshot>;
    /** 替换 HumanoidMonster 的指定装备槽；null 清空，护甲须匹配槽位。 */
    /** @throws ARMOR_DATA_UNRESOLVED 表示目标护甲尚未解析；CARRIED_ITEM_DATA_UNRESOLVED 只拒绝未解析手持的 hand 写入，独立护甲槽仍可写。 */
    /** @side server。需要 world.write；通过 entity.equipment.slot.set.before/after gate，提交前重验原实体/可写区块、完整装备和 replacement 物品。同区块内移动允许继续。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param slot hand、helmet、chestplate、leggings 或 boots。 */
    /** @param item 命名空间物品描述或 null。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    setEquipmentSlot(dimensionId: DimensionId, slot: EntityEquipmentSlot, item: ItemDescriptor | null, options?: RequestOptions): Promise<EntityEquipmentMutationResult>;
    /** 设置非玩家 Entity 的原生 Air short 计数，支持掉落物与 Mob，负值原样保留。 */
    /** @side server。需要 world.write；entity.airSupply.set.before/after gate 复核原实例/可写区块、旧 airSupply 和 short metadata，自然呼吸改变旧值会拒绝，同区块内移动允许继续。current 报告服务端实际值。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param airSupply 有符号整数 -32768..32767。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    setAirSupply(dimensionId: DimensionId, airSupply: number, options?: RequestOptions): Promise<EntityAirSupplyMutationResult>;
    /** 调用支持 SitGoal 的 TamableAnimal 原生坐姿 setter，缺少 SitGoal 返回 UNSUPPORTED_SIT_GOAL。 */
    /** @side server。需要 world.write，触发 entity.sitting.set.before/after。原实体/可写区块、SitGoal 身份/所属动物、坐下标志或原生坐下意图变化会拒绝旧请求，同一区块内正常移动允许继续。 */
    /** @param dimensionId 动物当前所在的内建或自定义维度。 */
    /** @param sitting 是否坐下，必须是布尔值。 */
    /** @param options 调用选项，不取消已入队写入。 */
    setSitting(dimensionId: DimensionId, sitting: boolean, options?: RequestOptions): Promise<EntitySittingMutationResult>;
    /** 治疗非玩家 Mob，复用 Game.entity.heal；保留原生生命 delegate/范围语义，不复活，实际 healed 可为 0。玩家须调用 Player.heal(amount)。 */
    /** @side server。需要 world.write；entity.health.heal.before/after gate 可取消，20 个游戏 tick 超时默认拒绝。恢复时完整生命属性、默认值、modifier、delegate、属性附加代数、伤害变更代数及原实例或可写区块变化会拒绝。 */
    /** @param dimensionId Mob 当前维度，可使用已创建的自定义维度。 */
    /** @param amount 正整数 1..2147483647。 */
    /** @param options 兼容接收 signal/timeoutMs，不取消或中断已入队操作；其他字段拒绝。 */
    /** @throws PLAYER_TARGET_REQUIRES_PLAYER_API 玩家目标；其他错误与 Game.entity.heal 相同。 */
    healMob(dimensionId: DimensionId, amount: number, options?: RequestOptions): Promise<EntityHealResult>;
    /** 对该非玩家 Mob 调用原生 hurt，保留物种伤害规则与死亡回调，并返回真实生命变化。 */
    /** @side server。需要 world.write，经过 entity.health.hurt.before/after，复核目标和伤害源的原实例/可写区块与完整生命/吸收属性附加代数。 */
    /** @param dimensionId 目标当前所在的已创建维度。 */
    /** @param amount 请求伤害点数，整数 1..1000000。 */
    /** @param cause 沿用 PlayerDamageCause，默认 0 Generic。 */
    /** @param options 可选归因实体与直接致伤实体。实体实例、生命、装备或效果在 gate 期间变化会拒绝，允许原生 tick 的自然冷却和效果倒计时。 */
    hurt(dimensionId: DimensionId, amount: number, cause?: PlayerDamageCause,
      options?: EntityHurtOptions): Promise<EntityHurtResult>;
    /** 设置或清除该 Mob 的 AI 目标，targetEntityId 为 null 时清除目标。 */
    /** @side server。需要 world.write；主体和目标都须是同维度可用 Mob。复核三者原实例/可写区块与目标写入代数，以及 Wolf 驯服/愤怒状态和 PigZombie/凋灵骷髅完整速度属性，预检原生 modifier 的有限计算后提交虚方法。 */
    /** @param dimensionId 主体当前维度。 */
    /** @param targetEntityId 目标 Mob 的十进制 EntityUniqueID，或 null。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队操作。 */
    setTarget(dimensionId: DimensionId, targetEntityId: EntityId | null, options?: RequestOptions): Promise<EntityTargetMutationResult>;
    /** 设置该 Mob 的 persistenceRequired 标志，true/false 均可。 */
    /** @side server。需要 world.write；before 后复核原实体/可写区块和旧持久化标志，同区块内移动允许继续。写后参与原生 despawn 判断与正常 NBT 存档。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param persistent 是否要求持久化。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队操作。 */
    setPersistenceRequired(dimensionId: DimensionId, persistent: boolean, options?: RequestOptions): Promise<EntityPersistenceRequiredMutationResult>;
    /** 设置或清除可拴绳 Mob 的 holder；只允许同维度 Player 或 LeashKnot。 */
    /** @side server。需要 world.write；复核双向拴绳/骑乘完整图、全部原可写区块和拴绳变更代数，同区块自然移动允许继续。dropItem 默认 false 保留 knot，true 沿原生掉绳与最后成员清理 knot 语义；null 可清理悬空旧 holder。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param holderEntityId holder 的十进制 EntityUniqueID，或 null 解除拴绳。 */
    /** @param options 可选 dropItem 布尔值；普通 signal/timeoutMs 不会中断已入队请求。 */
    setLeashHolder(dimensionId: DimensionId, holderEntityId: EntityId | null, options?: RequestOptions & { readonly dropItem?: boolean }): Promise<EntityLeashHolderMutationResult>;
    /** 设置同维度在线 Player 为主人，不能传 null；保留原生 TamableAnimal::setOwner 的物种覆写副作用。 */
    /** @side server。需要 world.write。门禁复核原实体、可写区块和主人写入代数，以及 Wolf 完整生命/攻击属性和 Wolf/Ocelot 受影响 goal。同一主人重复写入或改值后还原也会使旧请求失效，AI running/pending 自然推进允许继续。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param ownerPlayerId 同维度在线 Player 的十进制 EntityUniqueID。 */
    /** @param options 兼容请求选项，signal 与 timeoutMs 不取消已排队动作。 */
    setOwner(dimensionId: DimensionId, ownerPlayerId: PlayerId, options?: RequestOptions): Promise<EntityOwnerMutationResult>;
    /** @side both。异步读取游戏线程生成的快照；实体不存在时返回 null。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(options?: RequestOptions): Promise<EntitySnapshot | null>;
    /** 读取该实体全部属性快照。需要显式 dimensionId，空 ID 不自动解析本地玩家。 */
    /** @param dimensionId 绑定实体当前所属维度。 */
    /** @param options 兼容请求选项，宿主在游戏线程复制属性值。 */
    getAttributes(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAttributesSnapshot>;
    /** 读取该实体单个属性快照。 */
    /** @param dimensionId 绑定实体当前所属维度。 */
    /** @param name 原生完整属性名或已注册的命名空间自定义属性 ID。 */
    /** @param options 兼容请求选项，宿主返回独立值快照。 */
    getAttribute(dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityAttributeSnapshot>;
    /** @side server。需要 world.write。向句柄绑定的任意 Entity 附加自定义属性，重复附加不重置当前值。 */
    /** @param dimensionId 当前维度。 */
    /** @param name 已注册的命名空间属性 ID。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    attachAttribute(dimensionId: DimensionId, name: ItemIdentifier, options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** @side server。需要 world.write。移除自定义属性或未激活记录，内建属性不能移除。 */
    /** @param dimensionId 当前维度。 */
    /** @param name 自定义属性 ID。 */
    /** @param options 兼容调用选项。 */
    removeAttribute(dimensionId: DimensionId, name: ItemIdentifier, options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** @side server。需要 world.write。保留当前值，按新默认基值与 modifier 重算范围并裁剪当前值。 */
    /** @param dimensionId 当前维度。 */
    /** @param name 已附加的属性名称。 */
    /** @param range 三个有限 float 基值 min/default/max。 */
    /** @param options 兼容调用选项，经过 entity.attribute.range.set.before/after。 */
    setAttributeRange(dimensionId: DimensionId, name: string, range: EntityAttributeRange,
      options?: RequestOptions): Promise<EntityAttributeLifecycleResult>;
    /** @side both。需要 world.write；设置每 tick 世界位移值，服务端向相关客户端发送 SetEntityMotionPacket。 */
    /** @param dimensionId 实体当前维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param velocity 有限的 x/y/z 世界位移向量，每分量绝对值不超过 10。 */
    /** @param options before gate 可取消，复核旧速度、原实体和区块实例以及玩家维度状态，支持当前 Level 持有的玩家句柄。 */
    setVelocity(dimensionId: DimensionId, velocity: Vec3, options?: RequestOptions): Promise<EntityVelocityMutationResult>;
    /** 读取此句柄对应 PathfinderMob 的原生活动范围。 */
    /** @side server。需要 world.read，目标必须为活动 PathfinderMob 子类。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，读取在游戏线程完成。 */
    getRestriction(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRestrictionState>;
    /** 设置或清除原生活动范围，经过 entity.restriction.set.before/after 与旧态复核。 */
    /** @side server。需要 world.write，原生拴绳或村庄 AI 后续仍可改写该运行期范围。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param restriction 原生三维球形范围，或使用 null 清除并保留原生中心。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝。 */
    setRestriction(dimensionId: DimensionId, restriction: EntityRestriction | null, options?: RequestOptions): Promise<EntityRestrictionMutationResult>;
    /** 读取此句柄对应的服务端掉落物真实物品、年龄、寿命和拾取状态。 */
    /** @side server。需要 world.read，目标必须为已加载活动 ItemEntity。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，读取在游戏线程完成。 */
    getItemState(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityItemState>;
    /** @side server。需要 world.write。原位替换已解析 ItemEntity 的完整堆叠，并向当前相关协商客户端同步同一实体。原计时和来源保留。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param item 非空描述，count 默认 1，接受 1..254 且不超过原生最大堆叠；aux 为有符号 short，userData 为完整 typed NBT。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝；提交前复核完整旧物品、定义、原实体/区块及观察者追踪状态。缺协议能力拒绝，发包失败后的实际写入由 after 报告。 */
    setItemStack(dimensionId: DimensionId, item: ItemDescriptor, options?: RequestOptions): Promise<EntityItemStackMutationResult>;
    /** @side server。需要 world.read。读取此 AgableMob 的原生年龄、强制成长与实际尺寸。 */
    /** @param dimensionId 当前维度。 */
    /** @param options 兼容选项，不取消已经入队的读取。 */
    getAge(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityAgeSnapshot>;
    /** @side server。需要 world.write。调用原生 setAge 并保留其成长回调语义，通过 entity.age.set.before/after 复核实际自然倒计时和原实体旧态。 */
    /** @param dimensionId 当前维度。 */
    /** @param ageTicks 原生有符号 32 位年龄，负数为幼年，正数为繁殖冷却。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝。 */
    setAge(dimensionId: DimensionId, ageTicks: number, options?: RequestOptions): Promise<EntityAgeMutationResult>;
    /** @side server。需要 world.write。对 Zombie 派生实体执行原生幼年标志、日光策略和尺寸联动，保留生成阶段速度 modifier 的独立生命周期。 */
    /** @param dimensionId 实体当前维度。 */
    /** @param baby 请求的幼年标志，须为 boolean。 */
    /** @param options before 可取消，20 游戏 tick 超时拒绝。 */
    setBaby(dimensionId: DimensionId, baby: boolean, options?: RequestOptions): Promise<EntityBabyMutationResult>;
    /** 修改此掉落物的有符号原生年龄，实际结果由 entity.item.age.set.before/after 结算，使用 Int NBT 保存。 */
    /** @side server。需要 world.write。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param ticks -2147483648..2147483647 的整数，达到寿命后由下一原生 tick 移除。 */
    /** @param options before 可取消，允许自然年龄推进并复核旧态，20 游戏 tick 超时拒绝。 */
    setItemAgeTicks(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>;
    /** 修改此掉落物的原生寿命阈值，实际结果由 entity.item.lifetime.set.before/after 结算，使用 Int NBT 保存。 */
    /** @side server。需要 world.write。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param ticks 0..2147483647 的整数，小于等于当前年龄时由下一原生 tick 移除。负年龄仍须先递增到阈值。 */
    /** @param options before 可取消，允许自然年龄推进并复核旧态，20 游戏 tick 超时拒绝。 */
    setItemLifetimeTicks(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityItemLifetimeMutationResult>;
    /** @side server。需要 world.write；调整 ItemEntity 的服务器拾取延迟，该值随实体实际 tick 递减，不持久化也不单独同步。 */
    /** @param dimensionId 实体当前维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param ticks 非负整数，范围 0..2147483647。 */
    /** @param options before gate 可取消，提交时复核实体实际递减、计时变更代数、完整物品 NBT 与原可写区块实例。 */
    setItemPickupDelay(dimensionId: DimensionId, ticks: number, options?: RequestOptions): Promise<EntityPickupDelayMutationResult>;
    /** 设置实体名称标签文本。对应 entity.nameTag.set.before/after，提交时复核旧名称、关联容器名称及原实体和区块实例。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param name 名称标签文本，UTF-8 编码后最多 32766 字节。 */
    /** @param options 普通宿主写请求入队后不支持通过 signal/timeoutMs 中断；before 事件 gate 仍可取消。 */
    setNameTag(dimensionId: DimensionId, name: string, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 设置实体名称标签是否可见。对应 entity.nameTagVisible.set.before/after，提交时复核旧可见状态及原实体和区块实例。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param visible 是否显示名称标签。 */
    /** @param options 普通宿主写请求入队后不支持通过 signal/timeoutMs 中断；before 事件 gate 仍可取消。 */
    setNameTagVisible(dimensionId: DimensionId, visible: boolean, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 设置 Mob/Player 的潜行状态。before 可取消，提交时复核原实体和区块实例、玩家可用性和旧状态。 */
    /** @side both。需要 world.write；客户端结果仅表示本地 Level 写入。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param sneaking 是否潜行。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队写入，事件 gate 可取消。 */
    setSneaking(dimensionId: DimensionId, sneaking: boolean, options?: RequestOptions): Promise<EntitySneakingMutationResult>;
    /** 设置 Mob/Player 疾跑状态。before 复核原实体与区块、旧标志及完整移动速度属性和附加代数，预检有限计算后保留原生速度 modifier 效果。 */
    /** @side both。需要 world.write；客户端结果只表示本地 Level 写入。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param sprinting 是否疾跑。 */
    /** @param options gate 可取消写入；普通 signal/timeoutMs 不取消已入队请求。 */
    setSprinting(dimensionId: DimensionId, sprinting: boolean, options?: RequestOptions): Promise<EntitySprintingMutationResult>;
    /** 设置 Mob 瞬时跳跃意图；AI 或 JumpControl 可能在下一 tick 改写，accepted 不保证实际跳跃。 */
    /** @side both。需要 world.write；客户端结果只代表本地副本。 */
    /** @param dimensionId Mob 当前维度。 */
    /** @param jumping 跳跃意图。 */
    /** @param options before/after gate 可取消写入。 */
    setJumping(dimensionId: DimensionId, jumping: boolean, options?: RequestOptions): Promise<EntityJumpingMutationResult>;
    /** 设置 Mob/Player 隐身，Mob::setInvisible 同时改变 nameTagVisible；效果或玩家模式之后仍可能重算该值。 */
    /** @side both。需要 world.write；客户端结果仅表示本地 Level 写入。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param invisible 是否隐身。 */
    /** @param options before gate 可取消，普通 signal/timeoutMs 不取消已入队请求。 */
    setInvisible(dimensionId: DimensionId, invisible: boolean, options?: RequestOptions): Promise<EntityInvisibleMutationResult>;
    /** 设置 Mob 拾取掉落物开关。仅服务端 Mob tick 会使用该标志执行拾取行为。 */
    /** @side both。需要 world.write；客户端写入仅是本地副本。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param canPickUpLoot 是否允许拾取。 */
    /** @param options gate 可取消写入。 */
    setCanPickUpLoot(dimensionId: DimensionId, canPickUpLoot: boolean, options?: RequestOptions): Promise<EntityCanPickUpLootMutationResult>;
    /** 将 Mob 标记为持久实体，写入 NBT Persistent 字段并可随存档保存，没有清除标记的方法。 */
    /** @side both。需要 world.write。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param options gate 可取消写入。 */
    markPersistent(dimensionId: DimensionId, options?: RequestOptions): Promise<PersistentEntityMutationResult>;
    /** 调用原生点燃入口。基础 Entity 检查水雨，Mob 按护甲火焰保护缩短时间。对应 entity.onFire.set.before/after，允许自然倒计时并复核燃烧变更代次、原生输入及实体和区块实例。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。 */
    /** @param seconds 点燃持续秒数，必须为 1 到 1638 的整数。 */
    /** @param options 普通宿主写请求入队后不支持通过 signal/timeoutMs 中断；before 事件 gate 仍可取消。 */
    setOnFire(dimensionId: DimensionId, seconds: number, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 熄灭此句柄对应的活动 Entity，支持玩家。结果包含实际 changed 与 current。 */
    /** @side server。需要 world.write，经过 entity.fire.extinguish.before/after 与完整原生状态复核。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    extinguish(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityExtinguishMutationResult>;
    /** 点燃此句柄对应的 TNT、TNT矿车或 Creeper，保留各自原生计时与副作用。 */
    /** @side server。需要 world.write，复用过程式接口的可取消门禁和完整状态复核。 */
    /** @param dimensionId 实体当前所在的原版或已创建自定义维度。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    primeExplosion(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityExplosionPrimeMutationResult>;
    /** 修改此TNT或TNT矿车的实际剩余引信，保留原生后续爆炸流程。 */
    /** @side server。需要world.write，经过entity.explosion.fuse.set.before/after与完整实例/组件/区块/计时复核。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param ticks 整数0..2147483647，null解除点燃，0下一原生tick起爆。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    setExplosionFuseTicks(dimensionId: DimensionId, ticks: number | null, options?: RequestOptions): Promise<EntityExplosionFuseMutationResult>;
    /** 设置或清除此Creeper的充能标志，返回实际changed与current。 */
    /** @side server。需要world.write，经过可取消的entity.creeper.powered.set.before及结果after。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param powered 是否充能，必须为布尔值。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    setCreeperPowered(dimensionId: DimensionId, powered: boolean, options?: RequestOptions): Promise<EntityCreeperPoweredMutationResult>;
    /** 将此可拴绳Mob绑定或迁移到同维度围栏，复用或创建原生knot。 */
    /** @side server。需要world.write，经过可取消entity.leash.fence.bind.before与实际after。 */
    /** @param dimensionId Mob及围栏所在维度。 */
    /** @param position 目标围栏整数方块坐标。 */
    /** @param options 兼容调用选项，不取消已入队操作。 */
    bindLeashToFence(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<EntityLeashFenceMutationResult>;
    /** 写入该实体属性当前值，经过 entity.attribute.set.before/after gate。 */
    /** @param dimensionId 绑定实体当前所属维度。 */
    /** @param name 已附加属性的完整名称。 */
    /** @param value 位于属性有效范围内的有限目标值。 */
    /** @param options 兼容请求选项，等待 before 后重新复核旧状态。 */
    setAttribute(dimensionId: DimensionId, name: string, value: number, options?: RequestOptions): Promise<EntityWriteResult>;
    /** 添加原生属性修饰器，同 UUID 在同一属性中必须唯一，需要服务端 world.write。 */
    /** @param dimensionId 目标实体所在维度。 */
    /** @param name 已存在的完整属性名。 */
    /** @param modifier 原生六字段定义，amount 须在 float 范围内有限，operation/operand 为 0..2。 */
    /** @param options 所有模组可取消 before，普通 signal/timeoutMs 不取消请求。 */
    addAttributeModifier(dimensionId: DimensionId, name: string, modifier: EntityAttributeModifierDefinition,
      options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>;
    /** 按 UUID 删除属性修饰器，不存在时 removed:false，需要服务端 world.write。 */
    /** @param dimensionId 目标实体所在维度。 */
    /** @param name 已存在的完整属性名。 */
    /** @param modifierId 标准 UUID 字符串。 */
    /** @param options 所有模组可取消 before，普通 signal/timeoutMs 不取消请求。 */
    removeAttributeModifier(dimensionId: DimensionId, name: string, modifierId: string,
      options?: RequestOptions): Promise<EntityAttributeModifierMutationResult>;
    /** 读取绑定 Mob/Player 的有效效果，需要服务端 world.read。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求。 */
    getEffects(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityEffectsSnapshot>;
    /** 添加或合并绑定实体的效果，需要服务端 world.write。 */
    /** 提交前复核原实例/可写区块、效果定义和权限，允许实际效果 tick 的自然递减/到期与同区块移动。 */
    /** 使用原生合并强度按 remove→apply 顺序预检属性，计算溢出在状态改变前拒绝。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param effectId 原版整数 1..23 或已注册命名空间资源 ID。 */
    /** @param durationTicks 沿用玩家接口 1..1728000 tick。 */
    /** @param amplifier 整数强度 0..255。 */
    /** @param showParticles 是否显示粒子。 */
    /** @param options before 可取消，普通 signal/timeoutMs 不取消请求。 */
    addEffect(dimensionId: DimensionId, effectId: EffectIdentifier, durationTicks: number, amplifier: number,
      showParticles: boolean, options?: RequestOptions): Promise<EntityEffectMutationResult>;
    /** 移除绑定实体的效果，不存在时 removed:false，需要服务端 world.write。 */
    /** 复核原实例/可写区块、定义和权限，允许实际 tick 的自然到期，移除后重加使旧请求失效。 */
    /** modifier 移除或 Absorption 重置发生属性计算溢出时，在状态改变前拒绝。 */
    /** @param dimensionId 实体当前所在维度。 */
    /** @param effectId 原版整数或已注册命名空间 ID。 */
    /** @param options before 可取消，普通 signal/timeoutMs 不取消请求。 */
    removeEffect(dimensionId: DimensionId, effectId: EffectIdentifier, options?: RequestOptions): Promise<EntityEffectMutationResult>;
    /** @side both。需要 world.write；删除前调用 entity.remove.before，完成或拒绝后派发 entity.remove.after。 */
    /** @param dimensionId 实体当前所在维度，支持 overworld、nether 和已创建的自定义维度。删除前会复核维度与实体类型。 */
    /** @param options before gate 可取消，最多等待 20 个游戏 tick。 */
    remove(dimensionId: DimensionId, options?: RequestOptions): Promise<EntityRemovalResult>;
    /** @side both。异步排入游戏 tick；执行时实体不存在会以 ENTITY_NOT_FOUND 拒绝。 */
    /** @permission 需要 world.write。 */
    /** @param position 由有限数值 x/y/z 组成的位置，包装器复制后再提交。非法值以 TypeError 拒绝。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    teleport(position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>;
  }

  /** 玩家实体包装。只保存 worldId/playerId 值句柄，所有调用仍由宿主按当前世界和玩家查找结果校验。 */
  export interface Player extends Omit<Entity, "getEffects" | "addEffect" | "removeEffect" | "hurt"> {
    /** 省略 playerId 或传入空字符串时，id 为空字符串并表示当前实例的本地玩家。null 和其他非字符串值会在构造时以 TypeError 拒绝。 */
    readonly id: PlayerId;
    /** @side both。需要 world.read。无连接世界或本地玩家不存在时返回 WORLD_NOT_CONNECTED 或 PLAYER_NOT_FOUND。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    position(options?: RequestOptions): Promise<PlayerPositionSnapshot>;
    /** 读取该玩家的背包快照。空槽不会出现在 slots 中，返回值是跨线程复制的数据对象。 */
    /** @side both。客户端读取当前连接 Level 的本地玩家副本，服务端读取目标 Level 状态。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。普通宿主请求不会因 signal 或 timeoutMs 中断已入队操作。 */
    getInventory(options?: RequestOptions): Promise<PlayerInventorySnapshot>;
    /** 读取完整热栏映射、选择抑制标志与实际手持物品。链接槽 item 不受 selectionSuppressed 影响。 */
    /** @side both。需要 world.read；客户端只读取本地玩家；无写入事件。 */
    /** @param options 调用选项。signal/timeoutMs 不取消已入队读取。 */
    /** @throws PLAYER_NOT_FOUND、PLAYER_TARGET_NOT_LOCAL、PLAYER_INVENTORY_UNAVAILABLE、HOST_STATE_INCONSISTENT，含义与 Game.player.getHotbar 相同。 */
    getHotbar(options?: RequestOptions): Promise<PlayerHotbarSnapshot>;
    /** 读取该玩家四个护甲槽的快照，顺序为头部、躯干、腿部、脚部。 */
    /** @throws ARMOR_DATA_UNRESOLVED 表示独立 Armor 尚未解析，原始资料继续保存；Player.get 可发现 armorAvailable=false。 */
    /** @side both。客户端读取当前连接 Level 的本地玩家副本，服务端读取目标 Level 状态。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。 */
    getArmor(options?: RequestOptions): Promise<PlayerArmorSnapshot>;
    /** 读取该玩家的经验等级、进度和升级所需经验。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getExperience(options?: RequestOptions): Promise<PlayerExperienceSnapshot>;
    /** 读取原生 Player::getExperienceReward() 死亡经验奖励值，不重算。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getExperienceReward(options?: RequestOptions): Promise<PlayerExperienceRewardSnapshot>;
    /** 查询玩家背包是否包含指定命名空间物品资源 ID。 */
    /** @side both。需要 world.read；resourceId 必须是 namespaced item ID。 */
    /** @param resourceId 要查询的命名空间物品资源 ID，支持已注册自定义物品。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    hasResource(resourceId: ItemIdentifier, options?: RequestOptions): Promise<PlayerHasResourceSnapshot>;
    /** 读取该玩家的生命值、饥饿、饱和度和 exhaustion。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getVitals(options?: RequestOptions): Promise<PlayerVitalsSnapshot>;
    /** 读取该玩家受伤计时、伤害冷却与最近伤害的原生字段快照。 */
    /** @side both。需要 world.read；客户端只允许当前连接世界的本地玩家。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队读取。 */
    getHurtStatus(options?: RequestOptions): Promise<PlayerHurtStatusSnapshot>;
    /** 读取该玩家原生游戏类型、survival/creative 模式映射与 viewer 标志。 */
    /** @side both。需要 world.read；客户端只读取本地玩家。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getGameType(options?: RequestOptions): Promise<PlayerGameTypeSnapshot>;
    /** 读取 Player::getChunkRadius() 当前有效区块半径，API 不额外裁剪。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getChunkRadius(options?: RequestOptions): Promise<PlayerChunkRadiusSnapshot>;
    /** 读取 ServerPlayer 请求区块视距；其他 Player 类型返回 unavailable/null，不裁剪原始 int。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getRequestedChunkRadius(options?: RequestOptions): Promise<PlayerRequestedChunkRadiusSnapshot>;
    /** 修改 ServerPlayer 原生请求半径，保留原生有效半径计算；后续客户端请求仍可覆盖。半径包已发送不表示客户端已处理，两端有效半径不保证相等。 */
    /** @side server。需要 world.write，要求句柄含非空玩家 ID 且目标为 ServerPlayer。 */
    /** @param radius signed int32 原始请求值，API 不预先夹取；下游半径或预加载坐标计算不安全时拒绝。 */
    /** @param options 仅允许 signal 与有限非负 timeoutMs，兼容接收但不取消已入队写入；player.chunkRadius.requested.set.before/after gate 可取消。 */
    setRequestedChunkRadius(radius: number, options?: RequestOptions): Promise<PlayerChunkRadiusMutationResult>;
    /** 读取 ServerPlayer 的原生最大区块半径；其他类型 available=false、值为 null。 */
    /** @side both。需要 world.read，客户端限本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getMaxChunkRadius(options?: RequestOptions): Promise<PlayerMaxChunkRadiusSnapshot>;
    /** 读取 LocalPlayer 原生视距块数；其他类型 available=false、值为 null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getViewBlockRadius(options?: RequestOptions): Promise<PlayerViewBlockRadiusSnapshot>;
    /** 读取 LocalPlayer 原生自动跳跃开关；其他类型 available=false、值为 null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isAutoJumpEnabled(options?: RequestOptions): Promise<PlayerAutoJumpSnapshot>;
    /** 读取 ServerPlayer 的命名空间容器数据包能力；其他类型 available=false、值为 null。 */
    /** @side both。需要 world.read，客户端限本地玩家。 */
    /** @param options 调用选项，不取消已入队读取。 */
    supportsNamespacedContainerData(options?: RequestOptions): Promise<PlayerNamespacedContainerDataSnapshot>;
    /** 读取 ServerPlayer 等待 spawn 标志；其他 Player 类型返回 unavailable/null。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isWaitingForSpawn(options?: RequestOptions): Promise<PlayerWaitingForSpawnSnapshot>;
    /** 读取 LocalPlayer 原生 loadingState；ServerPlayer 等其他类型返回 unavailable/null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getLoadingState(options?: RequestOptions): Promise<PlayerLoadingStateSnapshot>;
    /** 读取 LocalPlayer 世界界面的 flat/creative/survival 字符串；其他类型 unavailable/null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getGameModeString(options?: RequestOptions): Promise<PlayerGameModeStringSnapshot>;
    /** 读取 LocalPlayer 原生预加载 float，不夹到 0..1；其他类型 unavailable/null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getPreloadingProgress(options?: RequestOptions): Promise<PlayerPreloadingProgressSnapshot>;
    /** 读取 LocalPlayer 原生骑乘跳跃蓄力 float，不夹值；其他类型 unavailable/null。 */
    /** @side client。需要 world.read 与可用客户端表面；本地房主的 both 模组自动读取本机视图。 */
    /** @param options 调用选项，不取消已入队读取。 */
    getJumpRidingScale(options?: RequestOptions): Promise<PlayerJumpRidingScaleSnapshot>;
    /** 读取该 ServerPlayer 对实体的原生跟踪相关性。 */
    /** @side server。需要 world.read。 */
    /** @param entityId 目标实体的十进制唯一 ID。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isEntityRelevant(entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerEntityRelevantSnapshot>;
    /** 读取该 ServerPlayer 对方块位置的原生相关性，要求句柄包含非空稳定玩家 ID。 */
    /** @side server。需要 world.read。 */
    /** @param dimensionId 与玩家相同的内建或自定义维度。 */
    /** @param position 整数方块坐标，x/z ±30000000、y 0..127。 */
    /** @param options 调用选项，不取消已入队读取。 */
    isPositionRelevant(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerPositionRelevantSnapshot>;
    /** 读取原版附魔路径使用的 seed，不改变后续附魔随机结果。 */
    /** @side both。需要 world.read。客户端和服务端的 seed 视角可能不同。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    getEnchantmentSeed(options?: RequestOptions): Promise<PlayerEnchantmentSeedSnapshot>;
    /** 读取该玩家 Player::isBouncing() 原生旗标。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isBouncing(options?: RequestOptions): Promise<PlayerBouncingSnapshot>;
    /** 读取原生移动中使用手持物品谓词。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canUseCarriedItemWhileMoving(options?: RequestOptions): Promise<PlayerMovingItemUseSnapshot>;
    /** 读取 Player::isHungry() 原生标志。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHungry(options?: RequestOptions): Promise<PlayerHungrySnapshot>;
    /** 读取 Player::isHurt() 原生生命状态谓词。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHurt(options?: RequestOptions): Promise<PlayerHurtSnapshot>;
    /** 直接调用 Player::isHiddenFrom()，保留原生 Mob 类型与头部 aux 判定。 */
    /** @side both。需要 world.read。 */
    /** @param entityId 目标实体的十进制唯一 ID。 */
    /** @param dimensionId 目标当前所在维度，支持内建或已创建的自定义维度。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isHiddenFrom(entityId: EntityId, dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerHiddenFromSnapshot>;
    /** 读取 Player::isInTrialMode() 原生试用模式结果。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isInTrialMode(options?: RequestOptions): Promise<PlayerTrialModeSnapshot>;
    /** 读取 Player::isInCreativeMode() 原生结果。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    isInCreativeMode(options?: RequestOptions): Promise<PlayerCreativeModeSnapshot>;
    /** 读取 Player::canStartSleepInBed() 原生谓词。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canStartSleepInBed(options?: RequestOptions): Promise<PlayerCanStartSleepSnapshot>;
    /** 读取该玩家当前有效状态效果的值快照，包含原版和已物化动态效果的 resourceId。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getEffects(options?: RequestOptions): Promise<PlayerEffectsSnapshot>;
    /** 读取该玩家的睡眠标志、计时器和 sleepingLongEnough。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getSleepStatus(options?: RequestOptions): Promise<PlayerSleepStatusSnapshot>;
    /** 读取该玩家名称、分数、原始游戏类型数值和观察者标志。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getProfile(options?: RequestOptions): Promise<PlayerProfileSnapshot>;
    /** 读取该玩家个人重生点，不回退到世界默认出生点。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getRespawnPoint(options?: RequestOptions): Promise<PlayerRespawnPointSnapshot>;
    /** 保存该玩家个人重生点，不保证最终死亡落点，原生死亡/prepareRegion/recheck 仍可覆盖或回退。 */
    /** @side server。需要 world.write，要求句柄含非空玩家 ID，触发 player.respawnPoint.set.before/after。 */
    /** @param dimensionId 个人重生点的内建或自定义维度，远端玩家需要完成维度目录同步。 */
    /** @param position 原生整数坐标，x/z ±30000000，y 为 signed int32，负 y 按原生规则表示没有个人重生点；另拒绝实际预加载计算溢出。 */
    /** @param options 调用选项，不取消已入队写入。 */
    setRespawnPoint(dimensionId: DimensionId, position: Vec3i, options?: RequestOptions): Promise<PlayerRespawnPointMutationResult>;
    /** 读取该玩家当前物品使用状态。using=false 时 item 为 null。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getItemUseStatus(options?: RequestOptions): Promise<PlayerItemUseStatusSnapshot>;
    /** 停止原生物品使用，不释放箭或完成消耗；保留原版地图 aux 同步，idle 成功返回 stopped=false。 */
    /** @side server。需要 world.write；全部模组可通过 player.itemUse.stop.before/after gate 观察与取消，20 个游戏 tick 超时默认拒绝。要求句柄有非空稳定玩家 ID。 */
    /** @param dimensionId 玩家当前维度，可使用已创建的自定义维度。 */
    /** @param options 可省略或传 RequestOptions；signal/timeoutMs 仅兼容接收，不取消或中断入队操作，其他字段拒绝。 */
    /** @throws PLAYER_ID_REQUIRED 空玩家 ID；TypeError 维度或 options 结构错误；其他错误与 Game.player.stopUsingItem 相同。 */
    stopUsingItem(dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerStopUsingItemResult>;
    /** 经原生 GameMode 释放当前使用物品，蓄力弓可能发射/耗箭/耐久；idle 成功返回 released=false。 */
    /** @side server。需要 world.write，要求句柄含非空稳定玩家 ID，触发 player.itemUse.release.before/after。 */
    /** @param dimensionId 玩家当前所在的内建或自定义维度。 */
    /** @param options 可省略或传 RequestOptions，兼容 signal/timeoutMs 但不中断已入队操作；未知字段拒绝。 */
    releaseUsingItem(dimensionId: DimensionId, options?: RequestOptions): Promise<PlayerReleaseUsingItemResult>;
    /** 读取该玩家六项公开能力标志。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getAbilities(options?: RequestOptions): Promise<PlayerAbilitiesSnapshot>;
    /** @side both。需要 world.write，省略 playerId 时消息投递到本地玩家。 */
    /** @param text 要发送给玩家的消息文本。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    sendMessage(text: string, options?: RequestOptions): Promise<void>;
    /** 给该玩家增加经验点。省略或使用空 ID 的句柄会修改本地玩家。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param amount 要增加的非负经验点数，最大为 1000000。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    addExperience(amount: number, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 增加或扣除该玩家的经验等级。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param levels 经验等级变化量，范围 -10000 到 10000。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    addLevels(levels: number, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 精确设置该玩家的经验等级与进度，不模拟经验拾取或分数变化。 */
    /** @side server。需要 world.write，并复核 gate 前的等级/进度。 */
    /** @param level 经验等级整数，范围 0..24791。 */
    /** @param progress 有限数值，范围 [0, 1)。 */
    /** @param options 所有已加载模组可取消 player.experience.set.before；20 个游戏 tick 超时拒绝。 */
    setExperience(level: number, progress: number, options?: RequestOptions): Promise<PlayerExperienceMutationResult>;
    /** 设置该玩家经验拾取冷却，计时随玩家实际 tick 递减，保持临时运行期状态。 */
    /** @side server。需要 world.write。 */
    /** @param ticks 0..2147483647 的整数；0 立即解除拾取冷却。 */
    /** @param options before 可取消并允许真实自然递减，中途改值、经验球重设、重载、等级重置或原玩家和区块变化会拒绝旧请求。 */
    setXpTakeDelay(ticks: number, options?: RequestOptions): Promise<PlayerExperiencePickupDelayResult>;
    /** 设置该玩家整数生命值。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param health 目标生命值，范围 0 到该玩家的最大生命值。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    setHealth(health: number, options?: RequestOptions): Promise<PlayerHealthSetResult>;
    /** 调用原版 heal 治疗该玩家；原生无敌、冷却或满血规则可能令 health 不变。 */
    /** @side server。需要 world.write。 */
    /** @param amount 治疗量整数，范围 1..1000000。 */
    /** @param options before 可取消，复核完整原生生命相关旧态、原玩家和区块，允许实际效果与冷却自然倒计时。 */
    heal(amount: number, options?: RequestOptions): Promise<PlayerDamageMutationResult>;
    /** 调用原版 hurt(EntityDamageSource(cause), amount)。cause 不含攻击者引用。 */
    /** @side server。需要 world.write。 */
    /** @param amount 伤害量整数，范围 1..1000000。 */
    /** @param cause 原版原因代码，默认 0 Generic，13 未定义，其余 0..19 可用。 */
    /** @param options before 可取消，复核完整伤害相关旧态、睡眠床与起身位置、原玩家和区块，允许实际效果与冷却自然倒计时。 */
    hurt(amount: number, cause?: PlayerDamageCause, options?: RequestOptions): Promise<PlayerDamageMutationResult>;
    /** 设置该玩家游戏类型。数值 0 Survival、1 Creative、2 SurvivalViewer、3 CreativeViewer。 */
    /** @side both。服务端通过 SetPlayerGameTypePacket 同步，客户端仅允许本地玩家。trial 模式玩家拒绝修改。 */
    /** @permission 需要 world.write。 */
    /** @param gameType 目标游戏类型，限定为 0、1、2 或 3。 */
    /** @param options 所有已加载模组都可观察并取消 player.gameType.set.before；普通 signal/timeoutMs 不取消已入队请求。 */
    setGameType(gameType: PlayerGameType, options?: RequestOptions): Promise<PlayerGameTypeMutationResult>;
    /** 唤醒该玩家并释放其占用的床。仅服务端可调用。 */
    /** @side server。成功通过原版 stopSleepInBed 更新床占用/重生点并发送 AnimatePacket。 */
    /** @permission 需要 world.write。目标必须处于有效睡眠状态。 */
    /** @param options before gate 可由任一已加载模组取消，20 个游戏 tick 超时默认拒绝。 */
    wake(options?: RequestOptions): Promise<PlayerWakeMutationResult>;
    /** 读取该玩家当前打开的原生容器模型快照。关闭时 ID 为 null 且 items=[]。 */
    /** @side both。需要 world.read；客户端仅允许本地玩家。 */
    /** @param options 调用选项。 */
    getOpenContainer(options?: RequestOptions): Promise<PlayerOpenContainerSnapshot>;
    /** 直接调用 Player::canOpenContainerScreen()，保留原生骑乘 Equine/containerManager 判定。 */
    /** @side both。需要 world.read，不从当前打开容器状态反推。 */
    /** @param options 调用选项；普通 signal/timeoutMs 不取消已入队宿主操作。 */
    canOpenContainerScreen(options?: RequestOptions): Promise<PlayerCanOpenContainerScreenSnapshot>;
    /** 读取当前玩家 userLevel 与 globalLevel 原始数值。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。 */
    getPermissions(options?: RequestOptions): Promise<PlayerPermissionsSnapshot>;
    /** 关闭该玩家当前容器或协商工作台会话。回执 current.open 表示当时的活动状态。 */
    /** @side server。需要 world.write。 */
    /** @param options 所有已加载模组都可观察并取消 player.container.close.before，20 个游戏 tick 超时默认拒绝。 */
    closeContainer(options?: RequestOptions): Promise<PlayerContainerCloseResult>;
    /** 请求在该玩家当前维度打开原生容器。自定义容器容量为 1..54，支持本地玩家与已协商该能力的远程玩家，远程不支持时返回 PLAYER_CONTAINER_PROTOCOL_UNSUPPORTED。 */
    /** @side server。需要 world.write；区块需已加载，玩家距目标中心不超过 8 格。 */
    /** @param position 整数方块坐标。支持箱、陷阱箱、熔炉、酿造台、漏斗、发射器、投掷器、铁砧和附魔台。本地主机或协商远程玩家可打开经典工作台。 */
    /** @param options 所有已加载模组可取消 player.container.open.before；执行前复核容器状态。 */
    openContainerAt(position: Vec3i, options?: RequestOptions): Promise<PlayerContainerOpenResult>;
    /** 修改该玩家存档中的个人权限等级。2 是原版默认等级，3 启用原版 super-user 判定。 */
    /** @side server。通过 AdventureSettingsPacket 同步。 */
    /** @permission 需要 world.write。 */
    /** @param userLevel 个人等级整数 0..3，不修改 globalLevel。 */
    /** @param options 可由所有已加载模组通过 player.permissions.set.before gate 取消。 */
    setPermissions(userLevel: 0 | 1 | 2 | 3, options?: RequestOptions): Promise<PlayerPermissionsMutationResult>;
    /** 设置具名玩家句柄的会话全局权限。仅服务端，需 world.write。 */
    /** @param globalLevel 原生 GlobalPermissionsLevel 的 signed int32 数值。 */
    /** @param options 兼容调用选项。player.permissions.global.set.before 可取消。 */
    setGlobalPermissions(globalLevel: number, options?: RequestOptions): Promise<PlayerGlobalPermissionsMutationResult>;
    /** 请求播放原版挥手动作。动画冷却期内 Promise 成功但 started=false。 */
    /** @side both。客户端只允许本地玩家。服务端会向观察者广播；客户端需调用本地接口呈现自身视角动画。 */
    /** @permission 需要 world.write。 */
    /** @param options 可由所有已加载模组通过 player.arm.swing.before gate 取消。 */
    swingArm(options?: RequestOptions): Promise<PlayerSwingArmMutationResult>;
    /** 在该玩家当前维度的双格床任一部分开始睡眠。 */
    /** @side server。成功调用原版 startSleepInBed 并占用床；trial 模式及不支持的维度会前置拒绝。 */
    /** @permission 需要 world.write。 */
    /** @param position 床头或床脚方块位置，x/z ±30000000、y 0..127。 */
    /** @param options 所有已加载模组都可观察并取消 player.sleep.start.before，20 个游戏 tick 超时默认拒绝。 */
    sleepAt(position: Vec3i, options?: RequestOptions): Promise<PlayerSleepMutationResult>;
    /** 通过原版规则给该玩家增加营养和饱和度，不消耗物品。 */
    /** @side server。需要 world.write；目标玩家必须存活。 */
    /** @param nutrition 非负 int32 营养值。0 为空操作。 */
    /** @param saturationModifier 非负有限倍率，nutrition × 倍率 × 2 不得超出 float 范围。 */
    /** @param options 所有已加载模组都可观察并取消 player.vitals.nutrition.add.before。 */
    addNutrition(nutrition: number, saturationModifier: number, options?: RequestOptions): Promise<PlayerVitalsMutationResult>;
    /** 按原版规则增加 exhaustion；创造模式下原版忽略，累积阈值由后续 tick 结算。 */
    /** @side server。需要 world.write；目标玩家必须存活。 */
    /** @param amount 非负有限 float 数值，0 为空操作。 */
    /** @param options 所有已加载模组都可观察并取消 player.vitals.exhaustion.add.before。 */
    addExhaustion(amount: number, options?: RequestOptions): Promise<PlayerVitalsMutationResult>;
    /** 设置该玩家的饥饿、饱和度和消耗量。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param vitals 饥饿、饱和度范围为 0 到 20，exhaustion 范围为 0 到 4。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    setVitals(vitals: PlayerVitalsUpdate, options?: RequestOptions): Promise<PlayerMutationResult>;
    /** 给该玩家添加状态效果。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param effectId 原版效果整数 ID，或已注册动态效果资源 ID。 */
    /** @param durationTicks 持续 tick 数，范围 1 到 1728000。 */
    /** @param amplifier 效果强度整数，范围 0 到 255。 */
    /** @param showParticles 是否显示效果粒子。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    /** before 保存 previous 效果并复核原玩家/区块、定义、变更代数与实际 tick，服务端合并后预检属性，客户端仅更新本地效果副本。 */
    addEffect(effectId: EffectIdentifier, durationTicks: number, amplifier: number, showParticles: boolean, options?: RequestOptions): Promise<PlayerEffectMutationResult>;
    /** 移除该玩家的指定状态效果。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param effectId 原版效果整数 ID，或已注册动态效果资源 ID。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    /** 复核原玩家/区块、定义、效果代数和实际 tick，允许自然到期；服务端预检属性移除，客户端保留本地副本行为。 */
    removeEffect(effectId: EffectIdentifier, options?: RequestOptions): Promise<PlayerEffectMutationResult>;
    /** 设置该玩家的六项公开能力标志。flying 为 true 时 mayfly 必须为 true。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param abilities flying、mayfly、invulnerable、instabuild、noclip、lightning 六个布尔值。 */
    /** @param options 普通宿主写请求入队后不支持取消或超时中断。 */
    setAbilities(abilities: PlayerAbilitiesUpdate, options?: RequestOptions): Promise<PlayerAbilitiesMutationResult>;
    /** 整体替换该玩家指定槽位的内置附魔列表。 */
    /** @side both。需要 world.write，客户端只修改当前连接世界的本地玩家。 */
    /** @param slot 背包槽位 0..44。 */
    /** @param enchantments 仅含 { id, level } 的附魔数组，id 为 namespaced string。原版与已注册动态附魔均可读写，空数组清除全部附魔。 */
    /** @param options before gate 最多等待 20 个游戏 tick，执行前会复核物品快照。 */
    /** @throws ITEM_NOT_FOUND、ENCHANTMENT_LIST_INVALID、ENCHANTMENT_ENTRY_INVALID、ENCHANT_NOT_FOUND、ENCHANT_DUPLICATE_ID、ENCHANT_LEVEL_OUT_OF_RANGE、ENCHANT_NOT_APPLICABLE、ENCHANT_INCOMPATIBLE、EVENT_GATE_STATE_CHANGED。 */
    /** 托管本地与远程目标共用原生 Player 背包、物品数据和装备同步路径。 */
    setEnchantments(slot: number, enchantments: readonly PlayerEnchantmentInput[], options?: RequestOptions): Promise<PlayerEnchantmentsMutationResult>;
    /** 读取该玩家指定槽位的内置或动态附魔快照。 */
    /** @side both。需要 world.read。 */
    /** @param slot 背包槽位 0..44。 */
    /** @param options 调用选项，普通 signal/timeoutMs 不取消已入队读取。 */
    getEnchantments(slot: number, options?: RequestOptions): Promise<PlayerEnchantmentsSnapshot>;
    /** 选择该玩家的快捷栏活动槽位，范围为 0 到 8。 */
    /** @side both。需要 world.write；客户端只可选择本地玩家。before 事件可取消。 */
    /** @param slot 快捷栏槽位整数。 */
    /** @param options 普通 signal/timeoutMs 不取消已入队请求，before gate 最多等待 20 个游戏 tick。 */
    /** 服务端支持托管本地玩家，更新目标热栏和观察者装备。 */
    selectHotbarSlot(slot: number, options?: RequestOptions): Promise<PlayerHotbarMutationResult>;
    /** 将热栏位置链接到物理背包槽，或用 null 取消链接。玩家句柄必须有稳定 ID。 */
    /** @side server。需要 world.write；player.hotbar.link.before/after gate 可取消，20 个游戏 tick 超时默认拒绝。 */
    /** @param dimensionId 玩家当前维度，可使用已创建的自定义维度。 */
    /** @param slot 热栏位置整数 0..8。 */
    /** @param inventorySlot 可见背包物理槽 9..44，或 null 取消链接。 */
    /** @param options 可省略或含兼容的 signal/timeoutMs；不会中断入队写入，其他字段拒绝。 */
    /** @throws PLAYER_ID_REQUIRED 空玩家 ID；TypeError 参数结构错误；其他错误与 Game.player.linkHotbarSlot 相同。 */
    linkHotbarSlot(dimensionId: DimensionId, slot: number, inventorySlot: number | null, options?: RequestOptions): Promise<PlayerHotbarLinkMutationResult>;
    /** 设置该玩家的快捷栏或可见背包物品。item 为 null 时清空槽位。 */
    /** @side both。客户端只可修改本地玩家；before gate 可取消。 */
    /** @param slot 快捷栏逻辑槽 0..8 或可见背包物理槽 9..44。 */
    /** @param item 命名空间物品描述；原版物品使用 minecraft:<物品名>。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** @throws INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、NBT_*。 */
    /** 服务端支持托管本地玩家，更新本地背包界面和观察者装备。 */
    setInventorySlot(slot: number, item: ItemDescriptor | null, options?: RequestOptions): Promise<PlayerInventorySlotMutationResult>;
    /** 交换该玩家两个逻辑背包槽中的物品，维持热栏链接，返回解析后的物理槽及前后快照。 */
    /** @side server。需要 world.write，句柄必须含非空玩家 ID，触发 player.inventory.slots.swap.before/after。 */
    /** @param dimensionId 玩家当前所在的内建或自定义维度。 */
    /** @param firstSlot 第一个逻辑槽，整数 0..44；0..8 是热栏索引，9..44 是直接物理槽。 */
    /** @param secondSlot 第二个逻辑槽，整数 0..44；相同物理槽可成功返回 changed=false。 */
    /** @param options 仅允许 signal 与有限非负 timeoutMs，兼容接收但不中断操作。 */
    /** @throws PLAYER_ID_REQUIRED、本地参数 TypeError，或与 Game.player.swapInventorySlots 相同的宿主错误。 */
    swapInventorySlots(dimensionId: DimensionId, firstSlot: number, secondSlot: number, options?: RequestOptions): Promise<PlayerInventorySwapMutationResult>;
    /** 尽可能将物品放入玩家可见背包，返回 requested、accepted 实际件数与 remainder。 */
    /** @side both。客户端只可修改本地玩家；before gate 可取消。 */
    /** @param item 命名空间物品描述，count 为请求总数。原版物品使用 minecraft:<物品名>。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** 托管本地与远程目标共用 Player 原生库存同步路径。 */
    giveItem(item: GiveItemDescriptor, options?: RequestOptions): Promise<PlayerGiveItemMutationResult>;
    /** 设置该玩家头盔、胸甲、护腿或靴子槽位。物品必须匹配指定装备槽。 */
    /** @side both。客户端只能修改本地玩家；before gate 可取消。 */
    /** @param slot 护甲槽位，0 为头部、1 为躯干、2 为腿部、3 为脚部。 */
    /** @param item 命名空间物品描述；传 null 清空。原版物品使用 minecraft:<物品名>。 */
    /** @param options before gate 最多等待 20 个游戏 tick；普通 signal/timeoutMs 不取消已入队请求。 */
    /** @throws ARMOR_DATA_UNRESOLVED、ARMOR_SLOT_OUT_OF_RANGE、ITEM_NOT_VALID_FOR_ARMOR_SLOT、INVALID_ITEM_ID、ITEM_NOT_FOUND、ITEM_COUNT_OUT_OF_RANGE、ITEM_AUX_OUT_OF_RANGE、NBT_*。 */
    /** 服务端支持托管本地玩家，更新目标界面和观察者护甲数据。 */
    setArmorSlot(slot: number, item: ItemDescriptor | null, options?: RequestOptions): Promise<PlayerArmorSlotMutationResult>;
    /** 从该玩家槽位丢弃物品，成功后才生成掉落实体并减少堆叠。 */
    /** @side server。需要 world.write；槽位 0..8 是快捷栏逻辑槽，9..44 是物理槽。 */
    /** @param slot 源槽位索引。 */
    /** @param count 正整数 1..255 且不超过槽中堆叠数量。 */
    /** @param randomly false 按玩家朝向，true 随机方向，默认 false。 */
    /** @param options before gate 可取消，20 个游戏 tick 超时默认拒绝。 */
    dropInventoryItem(slot: number, count: number, randomly?: boolean, options?: RequestOptions): Promise<PlayerDropInventoryItemResult>;
    /** 使用 Game.player.get 查询玩家快照。显式 ID 按玩家名或唯一 ID 解析，空 ID 句柄选择当前执行侧的本机玩家。目标缺失或当前不可用时返回 null。 */
    /** @side both。需要 world.read。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(options?: RequestOptions): Promise<EntitySnapshot | null>;
    /** 玩家不支持删除。有稳定 ID 的句柄沿实体删除路由拒绝，空 ID 句柄返回 PLAYER_ID_REQUIRED。 */
    /** @side both。需要 world.write；该调用不会成功返回。 */
    /** @param dimensionId 当前维度，可使用已创建的自定义维度。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    remove(dimensionId: DimensionId, options?: RequestOptions): Promise<never>;
    /** 使用 Game.player.teleport 路由，在游戏线程按玩家名/ID 定位；空 ID 句柄会传 null 选择当前实例本地玩家。仅执行同维度 moveTo，不进行维度切换。 */
    /** @side both。需要 world.write；客户端只写入当前连接世界的本地副本。 */
    /** @param position 玩家目标位置，由有限数值 x/y/z 构成。非法值以 TypeError 拒绝。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    teleport(position: Vec3, options?: RequestOptions): Promise<EntityTeleportResult>;
  }

  /** 方块实体包装，只保存冻结的世界、维度和坐标值副本，不持有方块实体指针。每次调用由游戏线程重新定位并校验，普通宿主请求当前不会根据 signal/timeoutMs 中断已入队操作。 */
  export interface BlockEntity {
    readonly worldId: WorldId;
    readonly dimensionId: DimensionId;
    readonly position: Vec3i;
    /** @side both。异步读取游戏线程生成的数据快照。实体不存在或世界失效时以 BLOCK_ENTITY_NOT_FOUND 或 BLOCK_ENTITY_WORLD_NOT_AVAILABLE 拒绝。 */
    /** @permission 需要 world.read。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    get(options?: RequestOptions): Promise<BlockEntitySnapshot>;
    /** @side both。异步把 JSON 值副本排入游戏线程，执行时重新校验实体。客户端本地接受不代表远程服务端提交。 */
    /** @permission 需要 world.write。 */
    /** @param data 可写的 isMovable 布尔值与 data 有符号 32 位整数。服务端另支持完整 typed customState 和指定 containerSlots，提交前复核实体与旧值。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    set(data: BlockEntityUpdate, options?: RequestOptions): Promise<BlockEntitySnapshot>;
    /** @side both。读取该方块实体里只属于当前模组的 typed NBT compound。 */
    /** @permission 需要 world.read。 */
    /** @param options 普通请求入队后不支持 signal/timeoutMs 中断。 */
    getModData(options?: RequestOptions): Promise<BlockEntityModData>;
    /** @side both。完整替换当前模组私有 compound。服务端会同步完整 BlockEntityDataPacket，客户端只写本地副本。 */
    /** @permission 需要 world.write。 */
    /** @param data typed NBT compound，传 `{type:"compound",value:{}}` 清除此模组数据。 */
    /** @param options 所有已加载模组都可观察并取消 blockEntity.modData.set.before，20 个游戏 tick 超时默认拒绝。 */
    setModData(data: BlockEntityModData, options?: RequestOptions): Promise<BlockEntityModDataMutationResult>;
  }

  /** 绑定世界的冻结指令值句柄。执行请求进入游戏线程，不同步等待游戏线程，普通宿主请求当前不会根据 signal/timeoutMs 中断已入队操作。 */
  export interface Command {
    readonly worldId: WorldId;
    readonly command: string;
    /** @side server。客户端调用返回 SERVER_ONLY_API。当前宿主已接入，指令表不可用时返回 COMMAND_NOT_REGISTERED，底层异步错误直接传回。 */
    /** @param options 调用选项。通用宿主调用当前不读取 signal 或 timeoutMs。 */
    execute(options?: RequestOptions): Promise<CommandResult>;
  }

  /** 内容注册面向对象包装。方块、BlockItem 与数据物品对象可动态创建，实体和扩展类型按实际宿主适配状态执行。模组卸载后调用以 MOD_UNLOADED 拒绝。 */
  export interface Registry {
    /** @side server。需要 registry.block。客户端和服务端需加载兼容引擎及匹配定义。 */
    /** @param definition 当前模组命名空间方块 ID、名称、terrain 纹理、硬度、爆炸抗性和可选原生属性。 */
    registerBlock(definition: BlockRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.item。自定义数据物品会创建运行时 Item 对象，客户端和服务端需加载兼容引擎及匹配定义。 */
    /** @param definition fuel 可使用燃烧 tick 数或 { burnTicks, aux? }，需要客户端与服务端加载兼容定义以保持燃料槽判断一致。 */
    /** @throws REGISTRY_INVALID_DEFINITION fuel 时长不是 1..32767 整数，或 aux 不是 -1..32767 整数。 */
    registerItem(definition: ItemRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.entity。实体可通过 Game.entity.spawn 或 World.spawnEntity 创建。 */
    /** @param definition 当前模组命名空间实体 ID、可选名称和原生基础类型、生命及外观配置。 */
    registerEntity(definition: EntityRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.fluid；资源加载阶段创建独立 identity 的动态/静态流体方块 pair、BlockItem 和可选 bucket 定义的 namespaced 桶物品。兼容客户端与服务端需加载一致定义。 */
    /** @param definition 当前模组命名空间流体 ID、可选名称和材质、两种纹理、流动及桶物品配置。 */
    registerFluid(definition: FluidRegistryDefinition): Promise<RegistryResult>;
    /** 在资源加载前登记可物化的生物群系。需要 registry.biome。 */
    /** @param definition 命名空间 ID、可选名称、原生属性及依赖。 */
    registerBiome(definition: BiomeRegistryDefinition): Promise<RegistryResult>;
    /** 读取当前世界已物化的生物群系副本。需要 registry.read。 */
    /** @param resourceId 命名空间 ID 或原版兼容别名。 */
    /** @param options 通用兼容选项。 */
    getBiomeDefinition(resourceId: BiomeIdentifier, options?: RequestOptions): Promise<BiomeDefinitionSnapshot>;
    /** 枚举已物化生物群系，按规范 ID 排序。需要 registry.read。 */
    /** @param options 通用兼容选项。 */
    listBiomes(options?: RequestOptions): Promise<readonly BiomeDefinitionSnapshot[]>;
    /** @side server。需要 registry.enchantment；注册命名空间动态附魔定义。conflicts 目标必须已注册且不能指向自身，联网双方需加载兼容定义。 */
    /** @param definition 命名空间附魔 ID 和动态附魔字段定义。activation、primarySlots、secondarySlots 为必需字段，conflicts 只能引用已注册附魔。 */
    /** @throws ENCHANT_CONFLICT_NOT_FOUND、ENCHANT_INVALID_DEFINITION conflicts 目标缺失或指向自身。 */
    registerEnchantment(definition: EnchantmentRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.effect；定义物化为动态 MobEffect，分配数值 ID >=24。兼容客户端需预载相同定义。icon 字符串从活动资源包 InUserPackage 加载，详情页与主 HUD 均可显示动态效果的自定义纹理图标。 */
    /** @param definition 当前模组命名空间效果 ID、可选名称和颜色、图标、持续时间系数及属性修改器。 */
    registerEffect(definition: EffectRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.read；读取已物化 MobEffect 的不可变值快照，不返回运行时对象引用。 */
    /** @param resourceId 已注册的原版或动态状态效果资源 ID。 */
    /** @throws EFFECT_NOT_FOUND 资源 ID 未注册；WORLD_NOT_CONNECTED 未连接世界。 */
    getEffectDefinition(resourceId: ItemIdentifier): Promise<EffectDefinitionSnapshot>;
    /** @side server。需要 registry.read；复用 Game.registry.getEnchantmentDefinition，返回运行时值快照，执行前复核世界与宿主代数，不派发写入事件。 */
    /** @param resourceId 原版或动态附魔的非空命名空间资源 ID。numericId 仅作会话诊断，不用于持久化或网络引用。 */
    /** @throws TypeError resourceId 非非空字符串；ENCHANT_NOT_FOUND 未注册；WORLD_NOT_CONNECTED 未连接世界；SERVER_ONLY_API 客户端调用。 */
    getEnchantmentDefinition(resourceId: EnchantmentIdentifier): Promise<EnchantmentDefinitionSnapshot>;
    /** @side server。需要 registry.read；复用 Game.registry.getEnchantmentCosts，不扣除玩家经验或修改物品，不派发写入事件。 */
    /** @param resourceId 原版或动态附魔的非空命名空间资源 ID。 */
    /** @param level 1..32767 整数，且位于定义 minLevel..maxLevel。 */
    /** @throws TypeError 资源 ID 或等级格式不合法；ENCHANT_NOT_FOUND 未注册；ENCHANT_LEVEL_OUT_OF_RANGE 超出定义等级范围；WORLD_NOT_CONNECTED 未连接世界；SERVER_ONLY_API 客户端调用。 */
    getEnchantmentCosts(resourceId: EnchantmentIdentifier, level: number): Promise<EnchantmentCostsSnapshot>;
    /** @side server。需要 registry.recipe；注册时校验 shaped/shapeless/smelting 结构，配方表初始化后物化。缺少物品引用会中止开世界。 */
    /** @param definition 当前模组命名空间配方 ID、可选名称和有序、无序或熔炉配方数据。 */
    registerRecipe(definition: RecipeRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.particle。通过 mcpe.world(...).spawnParticle 使用登记的 ID。 */
    /** @param definition 当前模组命名空间粒子 ID、可选名称和生命周期、大小、重力、颜色及纹理配置。 */
    registerParticle(definition: ParticleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.sound。已加载客户端按注册 ID 从活动资源包解析并播放。 */
    /** @param definition 当前模组命名空间声音 ID、可选名称以及资源包文件、音量和音高。 */
    registerSound(definition: SoundRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.lootTable。自定义方块通过 loot.table 引用加权掉落表。 */
    /** @param definition 当前模组命名空间掉落表 ID 和加权掉落池，池项引用原版或已注册物品。 */
    registerLootTable(definition: LootTableRegistryDefinition): Promise<RegistryResult>;
    /** @side server。attribute 使用 registry.attribute，其他类型使用 registry.custom；登记模组内容类型的 JSON 定义。未实现原生适配器的类型保持为注册描述。 */
    /** @param kind 小写内容类型名，最多 64 个字符，内置类型使用专用注册方法。 */
    /** @param definition 当前模组命名空间中的资源 ID、可选名称和扩展 JSON 数据。 */
    registerCustom(kind: "block_entity", definition: BlockEntityRegistryDefinition): Promise<RegistryResult>;
    /** @param kind 结构类型标识，填写 structure。 */
    /** @param definition 可供 World.placeStructure 按 ID 放置的完整结构定义。 */
    registerCustom(kind: "structure", definition: WorldStructureRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.custom；使用已初始化的方块，在生成新地形时应用。 */
    /** @param kind 维度类型标识，填写 dimension。 */
    /** @param definition 当前模组命名空间维度 ID 和基础生成器配置。 */
    registerCustom(kind: "dimension", definition: DimensionRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.attribute；验证有限 min/default/max、默认clientSyncable/persistent=true以及精确entityTypes自动附加规则。 */
    /** @param kind 原生自定义属性类型。 */
    /** @param definition 当前模组命名空间内的定义，注册冻结后拒绝。 */
    registerCustom(kind: "attribute", definition: AttributeRegistryDefinition): Promise<RegistryResult>;
    /** 在新生成区块应用替换规则。 */
    /** @param kind 地形替换规则类型标识，填写 terrain_rule。 */
    /** @param definition 当前模组命名空间规则 ID 和维度、方块、垂直范围及确定性概率条件。 */
    registerCustom(kind: "terrain_rule", definition: TerrainRuleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.custom。在同一区块内生成具名结构。 */
    /** @param kind 结构生成规则类型标识，填写 structure_generation。 */
    /** @param definition 当前模组命名空间规则 ID、结构引用及新区块选位条件。 */
    registerCustom(kind: "structure_generation", definition: StructureGenerationRegistryDefinition): Promise<RegistryResult>;
    /** @param kind 小写扩展类型名，内置内容使用对应的专用方法。 */
    /** @param definition 当前模组命名空间资源 ID 和 JSON 数据，运行时行为取决于该类型的原生适配器。 */
    registerCustom(kind: string, definition: ExtensibleRegistryDefinition): Promise<RegistryResult>;
    /** @side server。需要 registry.read；未找到时以 REGISTRY_NOT_FOUND 拒绝。 */
    /** @param kind 要读取的内置或扩展内容类型名。 */
    /** @param id 完整命名空间资源标识。 */
    get(kind: string, id: string): Promise<RegistryResult>;
    /** @side server。需要 registry.read；未找到时返回 found:false 的结构化结果。 */
    /** @param kind 要查询的内置或扩展内容类型名。 */
    /** @param id 完整命名空间资源标识。 */
    find(kind: string, id: string): Promise<RegistryResult>;
    /** @side server。需要 registry.read；异步返回当前模组可见的定义副本和注册表修订号。 */
    /** @param kind 可选内容类型名，省略时枚举当前可见的全部类型。 */
    list(kind?: string): Promise<RegistryListResult>;
    /** @side server。需要 registry.read；冻结整个注册表并返回自定义 kind 定义快照，不能用于内置 block/item/entity/enchantment/effect。kind="fluid" 返回定义 JSON 快照；资源加载阶段会另外物化已注册流体方块对和可选桶物品，本方法不会触发该流程。调用前应完成全部注册写入。 */
    /** @param kind 非空自定义类型名。 */
    materializeCustom(kind: string): Promise<RegistryMaterializeResult>;
  }

  /** 游戏内 UI 包装。需要 ui.message。client 方法要求客户端表面与活动世界，支持本地 both 房主的服务端默认上下文。server 方法在权威世界发送消息。 */
  export interface Ui {
    /** @side client。需要 ui.message。读取本机游戏语言，返回与 Game.ui.getLocale 相同的语言代码。 */
    getLocale(): Promise<string>;
    /** @side client。需要 ui.message。通过 Game.ui.openScreen 构造游戏原生界面。 */
    /** @param definition 原生控件与可选的物理容器绑定，坐标使用 designWidth/designHeight。 */
    openScreen(definition: UiScreenDefinition): Promise<UiScreenReceipt>;
    /** @side client。通过 Game.ui.updateScreen 校验本模组界面会话与修订号后更新。 */
    /** @param screenId 打开回执中的界面实例 ID。 */
    /** @param patch 会话标识、预期修订号与控件内容补丁。 */
    updateScreen(screenId: string, patch: UiScreenPatch): Promise<UiScreenReceipt>;
    /** @side client。主动关闭原生界面并取得关闭回执。 */
    /** @param screenId 当前模组的活动界面实例 ID。 */
    closeScreen(screenId: string): Promise<UiScreenCloseResult>;
    /**
     * @side client。调用原生对话框，等待玩家选择。
     * @param definition 标题、正文、确认按钮和可选第二个按钮。
     * @param options 调用选项。已入队的对话框由游戏生命周期或玩家操作结束。
     */
    showDialog(definition: UiDialogDefinition, options?: RequestOptions): Promise<UiDialogChoice>;
    /** @side client。需要 ui.message。ToastManager 按原版显示约 3 秒。 */
    /** @param text 非空 UTF-8 文本，最多 65535 字节，不能含 NUL。 */
    /** @param options remoteWorld 默认 true，false 拒绝远程世界。durationMs 传入时返回 UI_TOAST_DURATION_UNSUPPORTED。 */
    toast(text: string, options?: UiToastOptions): Promise<void>;
    /** @side client。需要 ui.message；只在本地 SoundEngine 播放，不广播到网络。 */
    /** @param soundId 已注册的原版或模组声音资源 ID。 */
    /** @param options volume 为 0 到 1，pitch 为正有限数值，均默认 1，并沿用客户端音量设置。 */
    playSound(soundId: string, options?: UiSoundOptions): Promise<UiSoundResult>;
    /** @side server。需要 ui.message；向当前世界在线玩家发送普通聊天消息。 */
    /** @param worldId 当前连接的权威世界标识。 */
    /** @param text 非空 UTF-8 文本，最多 65535 字节，不能含 NUL。 */
    /** @param options 调用选项，ui.broadcast.before 可由任一已加载模组取消。 */
    broadcast(worldId: WorldId, text: string, options?: RequestOptions): Promise<UiTextResult>;
    /** @side server。定向玩家显示约 40 tick 的 tip。 */
    /** @param worldId 当前连接的权威世界标识。 */
    /** @param text 非空 UTF-8 文本，最多 65535 字节，不能含 NUL。 */
    /** @param playerId 玩家名或十进制 EntityUniqueID，省略、null 或空字符串时选择宿主本地玩家。 */
    /** @param options 调用选项，ui.tip.show.before 可取消发送。 */
    showTip(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
    /** @side server。通过 TextPacket Type 3 向玩家显示 HUD popup，title 由接收端 I18n 解析，subtitle 原样显示。 */
    /** @param worldId 当前连接的权威世界标识。 */
    /** @param title 由接收端本地化的非空标题，UTF-8 最多 65535 字节，不能含 NUL。 */
    /** @param subtitle 原样显示的正文，省略或 null 时为空字符串，UTF-8 最多 65535 字节，不能含 NUL。 */
    /** @param playerId 玩家名或十进制 EntityUniqueID，省略、null 或空字符串时选择宿主本地玩家。 */
    /** @param options 调用选项，ui.popup.show.before 可取消发送。 */
    showPopup(worldId: WorldId, title: string, subtitle?: string | null, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
    /** @side server。通过 TextPacket Type 5 向玩家显示无署名系统文本，原版强制可见约 200 tick。 */
    /** @param worldId 当前连接的权威世界标识。 */
    /** @param text 非空 UTF-8 文本，最多 65535 字节，不能含 NUL。 */
    /** @param playerId 玩家名或十进制 EntityUniqueID，省略、null 或空字符串时选择宿主本地玩家。 */
    /** @param options 调用选项，ui.systemMessage.show.before 可取消发送。 */
    showSystemMessage(worldId: WorldId, text: string, playerId?: PlayerId | null, options?: RequestOptions): Promise<UiTargetTextResult>;
  }

  /** 面向对象存储包装。键限定在当前模组命名空间。业务 JSON 的字符串、对象字段名与有限数字沿 StorageApi 的相同语义保留，-0 按 JS JSON 序列化保存为 0。 */
  export interface Storage {
    /** 所有方法均在 Storage worker 执行，命名空间固定为当前模组。键 UTF-8 编码后最多 512 字节且不能含 NUL，单值 JSON 序列化后最多 1 MiB，存储文档最多 4 MiB。模组卸载后新请求以 MOD_UNLOADED 拒绝，已排队请求由 generation 校验结束。 */
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @param options 兼容请求选项，signal 与 timeoutMs 不会取消已入队的存储读取。 */
    get<T extends JsonValue = JsonValue>(key: string, options?: RequestOptions): Promise<T | null>;
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @param value JSON 兼容值，序列化后最多 1 MiB，文档最多 4 MiB。undefined、非有限数字、函数、Symbol、BigInt 及其嵌套值以 STORAGE_INVALID_VALUE 拒绝。 */
    /** @param options 兼容请求选项，signal 与 timeoutMs 不会撤销已入队的写入。 */
    set<T extends JsonValue>(key: string, value: T, options?: RequestOptions): Promise<void>;
    /** @param key 非空存储键，UTF-8 编码后最多 512 字节，不能包含 NUL。 */
    /** @param options 兼容请求选项，signal 与 timeoutMs 不会取消已入队的删除。 */
    remove(key: string, options?: RequestOptions): Promise<void>;
    /** 清空当前模组全部存储键。 */
    /** @param options 兼容请求选项，signal 与 timeoutMs 不会取消已入队的清空操作。 */
    clear(options?: RequestOptions): Promise<void>;
    /** 原子比较并替换当前模组的一个键，需要 storage.write，允许 both。 */
    /** @param key 非空键，UTF-8 编码后最多 512 字节，不能含 NUL。 */
    /** @param expected 预期 JSON 值，undefined 表示缺失，null 表示已保存的 JSON null。对象字段顺序忽略，数组保留顺序，布尔值与数字分别比较。 */
    /** @param replacement 新 JSON 值，undefined 表示删除。单值最多 1 MiB，文档最多 4 MiB。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    compareAndSet(key: string, expected: JsonValue | undefined, replacement: JsonValue | undefined,
      options?: RequestOptions): Promise<StorageCompareAndSetResult>;
    /** 原子批量执行结构化 set/remove，需要 storage.write，允许 both。 */
    /** @param operations 调用时复制的操作数组，全部条件比较同一份批前文档，重复键按顺序应用。 */
    /** @param options 调用选项，signal/timeoutMs 不取消已入队请求。 */
    batch(operations: readonly StorageBatchOperation[], options?: RequestOptions): Promise<StorageBatchResult>;
  }

  /** 面向对象 HUD 渲染包装。 */
  export interface Render extends RenderApi {
    /**
     * @side client。批次实际绘制后返回，模组卸载后以 MOD_UNLOADED 拒绝。
     * @param passId 渲染通道标识，使用 "hud"。
     * @param commands 文本、矩形、进度条或纹理绘制命令，按数组顺序绘制。
     * @param options 调用选项。signal 和 timeoutMs 对已入队绘制无效。
     */
    submit(passId: "hud", commands: readonly RenderCommand[], options?: RequestOptions): Promise<RenderReceipt>;
  }

  /** 面向对象事件包装。dispatch 的 signal 取消 before 默认阶段，timeoutMs 不适用。 */
  export interface Events extends EventBus {
    /** 卸载后订阅操作返回 active 为 false 的句柄，dispatch 以 MOD_UNLOADED 拒绝。 */
    /** 派发事件并等待 before、默认阶段和 after。返回取消状态而不是默认行为对象指针。 */
    /** @param name 当前模组要派发的自定义事件名称。 */
    /** @param data 本次派发复制的事件载荷。 */
    /** @param options signal 可取消 before 默认阶段，timeoutMs 不在此入口生效。 */
    dispatch<T = unknown>(
      name: string,
      data: T,
      options?: RequestOptions
    ): Promise<EventDispatchResult>;
  }

  /** OOP 服务端指令门面，方法复用 Game.command 路由。 */
  export interface Commands extends GameCommandApi {}

  /** OOP 计算门面。同步向量/AABB 操作在 Node isolate 执行，数值 worker 方法异步排队。 */
  export interface Compute extends MathApi {}

  /** OOP Node 调度与运行信息门面。 */
  export interface System extends SystemApi {}

  /** 面向对象运行时包装。 */
  export interface Runtime extends RuntimeApi {
    /** 返回当前模组默认的世界执行侧。本地 both 房主默认为 server，client 清单使用客户端视图，无活动世界时为 none。 */
    side(): Promise<RuntimeSide>;
    /** 当前模组默认使用服务端世界上下文时返回 true，无活动世界时返回 false。 */
    isServer(): Promise<boolean>;
    /** 当前模组默认使用客户端世界上下文时返回 true，无活动世界时返回 false。客户端表面另用 hasClientSurface 查询。 */
    isClient(): Promise<boolean>;
    /** 根据连接快照创建当前世界句柄。无活动世界或没有有效 worldId 时返回 null。句柄绑定快照中的 ID，后续调用仍由宿主校验当前连接。 */
    /** @param options 可选桥接参数。普通宿主请求当前不会根据 signal/timeoutMs 中断已入队操作。 */
    currentWorld(options?: RequestOptions): Promise<World | null>;
    /** @side both。根据连接快照创建当前世界的本地玩家句柄。无活动世界或没有有效 worldId 时返回 null，不在 Node 层探测玩家指针。 */
    /** @param options 可选桥接参数。普通宿主请求当前不会根据 signal/timeoutMs 中断已入队操作。 */
    currentPlayer(options?: RequestOptions): Promise<Player | null>;
    /** 查询能力、side 和连接状态的组合诊断。 */
    /** @param name 清单能力名称，例如 world.read、world.write 或 render.submit。 */
    checkCapability(name: string): Promise<CapabilityCheck>;
  }

  export interface McpeApi {
    /** 过程式游戏 API，与全局 Game 指向同一模组上下文。 */
    readonly Game: GameApi;
    /** Java、Android 和 Native 桥接 API。 */
    readonly Java: JavaApi;
    readonly Android: AndroidApi;
    readonly Native: NativeApi;
    /** 世界构造器和值句柄工厂。 */
    /** @param worldId 非空世界标识，保存为冻结值，后续调用由宿主复核。 */
    readonly World: new (worldId: WorldId) => World;
    /** 实体构造器。 */
    /** @param worldId 实体所属的非空世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID 字符串，不能为空。 */
    readonly Entity: new (worldId: WorldId, entityId: EntityId) => Entity;
    /** 玩家构造器。 */
    /** @param worldId 玩家所属的非空世界标识。 */
    /** @param playerId 玩家名或十进制 EntityUniqueID，省略或空字符串表示当前实例本地玩家。 */
    readonly Player: new (worldId: WorldId, playerId?: PlayerId) => Player;
    /** 方块实体构造器。 */
    /** @param worldId 方块实体所属的非空世界标识。 */
    /** @param dimensionId 方块实体所在的已创建维度资源 ID。 */
    /** @param position 有限整数方块坐标，构造时复制并冻结。 */
    readonly BlockEntity: new (worldId: WorldId, dimensionId: DimensionId, position: Vec3i) => BlockEntity;
    /** 指令构造器。 */
    /** @param worldId 目标权威世界的非空标识。 */
    /** @param command 已安装模组指令的非空文本，不含前缀斜线。 */
    readonly Command: new (worldId: WorldId, command: string) => Command;
    /** 指令 service 构造器。 */
    readonly Commands: new () => Commands;
    /** 计算 service 构造器。 */
    readonly Compute: new () => Compute;
    /** Node 系统调度 service 构造器。 */
    readonly System: new () => System;
    /** 注册和界面包装构造器。 */
    readonly Registry: new () => Registry;
    /** 当前模组界面包装构造器，与已创建的 ui 实例使用相同上下文。 */
    readonly Ui: new () => Ui;
    /** 当前模组的过程式存储 API。实例包装使用 storage，构造器使用 StorageClass。 */
    readonly Storage: StorageApi;
    /** 当前模组的过程式渲染 API。实例包装使用 render，构造器使用 RenderClass。 */
    readonly Render: RenderApi;
    /** 当前模组的过程式消息通路。 */
    readonly Network: NetworkApi;
    /** 事件包装构造器。 */
    readonly Events: new () => Events;
    /** 当前模组的过程式运行时 API。实例包装使用 runtime，构造器使用 RuntimeClass。 */
    readonly Runtime: RuntimeApi;
    /** 当前模组的 OOP 存储包装构造器。 */
    readonly StorageClass: new () => Storage;
    /** 当前模组的 OOP 渲染包装构造器。 */
    readonly RenderClass: new () => Render;
    /** 当前模组的消息门面构造器。 */
    readonly NetworkClass: new () => Network;
    /** 当前模组的 OOP 运行时包装构造器。 */
    readonly RuntimeClass: new () => Runtime;
    /** 由世界标识创建值句柄。 */
    /** @param worldId 世界连接快照中的稳定标识，后续方法会在宿主复核该世界仍有效。 */
    world(worldId: WorldId): World;
    /** @param worldId 实体所属世界标识。 */
    /** @param entityId 实体十进制 EntityUniqueID 字符串。 */
    entity(worldId: WorldId, entityId: EntityId): Entity;
    /** @param worldId 玩家所属世界标识。 */
    /** @param playerId 玩家名称或十进制唯一 ID，省略时表示该世界的本地玩家。 */
    player(worldId: WorldId, playerId?: PlayerId): Player;
    /** @param worldId 方块实体所属世界标识。 */
    /** @param dimensionId 已创建的原版名称或自定义命名空间维度。 */
    /** @param position 方块实体整数坐标，构造时复制保存。 */
    blockEntity(worldId: WorldId, dimensionId: DimensionId, position: Vec3i): BlockEntity;
    /** @param worldId 指令执行的目标世界标识。 */
    /** @param command 要执行的已注册模组指令文本，不带开头斜杠。 */
    command(worldId: WorldId, command: string): Command;
    /** OOP 命令 facade，复用 Game.command.execute/register。 */
    readonly commands: Commands;
    /** OOP 同步几何/向量与异步数值计算 facade。 */
    readonly compute: Compute;
    /** OOP Node 微任务、sleep 和运行信息 facade。 */
    readonly system: System;
    readonly registry: Registry;
    readonly ui: Ui;
    readonly storage: Storage;
    readonly render: Render;
    readonly network: NetworkApi;
    readonly events: Events;
    readonly runtime: Runtime;
    /** 自引用，require("@mcpe/api").mcpe 与顶层 mcpe 相同。 */
    readonly mcpe: McpeApi;
  }

  /** 当前脚本模组的事件总线。 */
  export const events: EventBus;
  /** 游戏世界和玩家 API。服务端直接执行，客户端要求存在已连接世界。 */
  export const Game: GameApi;
  /** Java 异步桥。 */
  export const Java: JavaApi;
  /** Android Activity、UI 和权限 API。 */
  export const Android: AndroidApi;
  /** Native 模组和共享库 API。 */
  export const Native: NativeApi;
  /** 声明式渲染队列 API。 */
  export const Render: RenderApi;
  /** 需要 network.message 的双向模组 JSON 消息通路。 */
  export const Network: NetworkApi;
  /** 模组隔离存储 API。 */
  export const Storage: StorageApi;
  /** 当前模组运行时 API。 */
  export const Runtime: RuntimeApi;
  /** 面向对象的 MCPE 模组 API。可直接使用全局 `mcpe` 或 `require("@mcpe/api")`。 */
  export const mcpe: McpeApi;
}

/** 默认脚本上下文中的全局面向对象 API，与 require("@mcpe/api") 返回同一模组作用域对象。 */
declare const mcpe: import("@mcpe/bridge").McpeApi;

/**
 * 面向模组公开的顶层 API 入口。
 * 宿主运行时把它映射到当前模组上下文的 `mcpe` 值句柄集合。
 */
declare module "@mcpe/api" {
  export * from "@mcpe/bridge";
}

/** 已在 mod.json 的 libraryDependencies 中声明的 JS 库。具体导出类型由库作者提供。 */
declare module "@mcpe/lib/*" {
  const libraryExports: unknown;
  export = libraryExports;
}
