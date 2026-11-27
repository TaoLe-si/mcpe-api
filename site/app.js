"use strict";

const categories = {
  events: "事件",
  game: "游戏世界",
  java: "Java",
  android: "Android",
  native: "Native",
  render: "渲染",
  storage: "存储"
};

const apiEntries = [
  {
    id: "events.on",
    category: "events",
    signature: "events.on<T>(name: string, listener: (event: T) => void | Promise<void>, options?: ListenerOptions): Subscription",
    description: "订阅引擎或游戏事件。默认按模组串行处理事件回调，监听器可以异步等待 API 结果。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。卸载模组时订阅会自动清理。",
    example: "events.on(\"world.tick\", async event => {\n  const snapshot = await Game.world.snapshot(event.worldId);\n  console.log(snapshot.tick);\n});"
  },
  {
    id: "events.once",
    category: "events",
    signature: "events.once<T>(name: string, listener: (event: T) => void | Promise<void>, options?: ListenerOptions): Subscription",
    description: "订阅一次事件后自动取消。回调仍在 Node 线程执行。",
    returns: "Subscription",
    thread: "Node 线程",
    async: "同步注册",
    errors: "事件名无效时抛出 TypeError。模组卸载会取消尚未触发的订阅。",
    example: "events.once(\"world.created\", async event => {\n  console.log(\"world\", event.worldId);\n});"
  },
  {
    id: "Game.world.snapshot",
    category: "game",
    signature: "Game.world.snapshot(worldId: WorldId, options?: RequestOptions): Promise<WorldSnapshot>",
    description: "取得指定世界的不可变快照。快照包含 tick 和 revision，可安全地在脚本线程读取。",
    returns: "Promise<WorldSnapshot>",
    thread: "游戏队列 -> Node",
    async: "异步",
    errors: "世界关闭时以 WORLD_CLOSED 结束。取消或超时分别返回 ABORTED、TIMEOUT。",
    example: "const snapshot = await Game.world.snapshot(worldId);\nconsole.log(snapshot.tick, snapshot.revision);"
  },
  {
    id: "Game.world.getBlock",
    category: "game",
    signature: "Game.world.getBlock(worldId: WorldId, position: Vec3i, options?: RequestOptions): Promise<BlockState | null>",
    description: "在游戏线程读取方块状态，并把副本返回给脚本。无效坐标或未加载区块返回 null。",
    returns: "Promise<BlockState | null>",
    thread: "游戏队列 -> Node",
    async: "异步",
    errors: "世界关闭、取消和超时会产生对应的 MCPE API 错误。",
    example: "const block = await Game.world.getBlock(worldId, {\n  x: 8,\n  y: 64,\n  z: 8\n});"
  },
  {
    id: "Game.world.enqueue",
    category: "game",
    signature: "Game.world.enqueue(worldId: WorldId, commands: readonly GameCommand[], options?: RequestOptions): Promise<CommandBatchResult>",
    description: "把有序命令批次排入下一次游戏 tick。函数不在线程间传递 JS 闭包或游戏对象指针。",
    returns: "Promise<CommandBatchResult>",
    thread: "游戏 tick -> Node",
    async: "异步",
    errors: "队列达到上限时返回 QUEUE_FULL。非法命令会在提交前校验并返回 INVALID_COMMAND。",
    example: "await Game.world.enqueue(worldId, [{\n  op: \"setBlock\",\n  position: { x: 8, y: 64, z: 8 },\n  block: { id: \"example:marker\" }\n}]);"
  },
  {
    id: "Game.player.getPosition",
    category: "game",
    signature: "Game.player.getPosition(worldId: WorldId, playerId?: string, options?: RequestOptions): Promise<Vec3>",
    description: "读取指定玩家或本地玩家的位置，返回独立的数值对象。",
    returns: "Promise<Vec3>",
    thread: "游戏队列 -> Node",
    async: "异步",
    errors: "玩家离开世界时返回 PLAYER_NOT_FOUND。",
    example: "const position = await Game.player.getPosition(worldId);"
  },
  {
    id: "Java.type",
    category: "java",
    signature: "Java.type<T>(className: string): Promise<JavaClass<T>>",
    description: "按类名解析宿主或 Android 的公开 Java 类。模组 .dex 类通过 Java.mod(modId).type() 解析。",
    returns: "Promise<JavaClass<T>>",
    thread: "Node -> Java bridge",
    async: "异步",
    errors: "类不可见时以 JAVA_CLASS_NOT_FOUND 结束。Java 桥会使用模组对应的 ClassLoader。",
    example: "const BuildVersion = await Java.type(\"android.os.Build$VERSION\");\nconst sdk = await Java.getStatic(BuildVersion, \"SDK_INT\");"
  },
  {
    id: "Java.mod",
    category: "java",
    signature: "Java.mod(modId: ModId): JavaModLoader",
    description: "取得指定模组的 Java 类加载器视图，供脚本访问该模组已加载的 .dex 类。",
    returns: "JavaModLoader",
    thread: "Node 线程",
    async: "同步取得句柄",
    errors: "模组没有声明或加载 .dex 时抛出 JAVA_MODULE_NOT_FOUND。",
    example: "const Entry = await Java.mod(\"example.allinone\")\n  .type(\"com.example.allinone.Entry\");"
  },
  {
    id: "Java.getStatic",
    category: "java",
    signature: "Java.getStatic<T>(type: JavaClass, field: string, options?: JavaCallOptions): Promise<T>",
    description: "读取公开 Java 静态字段。返回值转换为 JS 基础值或宿主管理的 Java 对象句柄。",
    returns: "Promise<T>",
    thread: "Java bridge -> Node",
    async: "异步",
    errors: "字段不可访问、类型不支持或类加载器已关闭时 Promise 会拒绝。",
    example: "const BuildVersion = await Java.type(\"android.os.Build$VERSION\");\nconst sdk = await Java.getStatic(BuildVersion, \"SDK_INT\");"
  },
  {
    id: "Java.call",
    category: "java",
    signature: "Java.call<T>(target: JavaObject | JavaClass, method: string, args?: readonly JavaValue[], options?: JavaCallOptions): Promise<T>",
    description: "调用公开 Java 实例或静态方法。JNI 引用由桥接层管理，Java 异常会转换为带类型的拒绝。",
    returns: "Promise<T>",
    thread: "Java bridge -> Node",
    async: "异步",
    errors: "重载不明确时返回 JAVA_OVERLOAD_AMBIGUOUS。需要 UI 线程的调用应使用 Android.ui.call。",
    example: "const Uri = await Java.type(\"android.net.Uri\");\nconst uri = await Java.call(Uri, \"parse\", [\"content://example/item\"]);"
  },
  {
    id: "Java.construct",
    category: "java",
    signature: "Java.construct<T extends JavaObject>(type: JavaClass<T>, args?: readonly JavaValue[], options?: JavaCallOptions): Promise<T>",
    description: "调用公开 Java 构造方法，并返回由桥接层跟踪的对象句柄。",
    returns: "Promise<T>",
    thread: "Java bridge -> Node",
    async: "异步",
    errors: "构造方法不可访问、参数不匹配或类加载器已关闭时 Promise 会拒绝。",
    example: "const UriBuilder = await Java.type(\"android.net.Uri$Builder\");\nconst builder = await Java.construct(UriBuilder);"
  },
  {
    id: "Java.implement",
    category: "java",
    signature: "Java.implement(interfaceName: string, callbacks: JavaCallbacks): JavaCallbackRef",
    description: "为异步兼容的 Java 接口创建代理。Java 线程发起的回调会排回 Node 线程；同步阻塞式接口不支持。",
    returns: "JavaCallbackRef",
    thread: "Java -> Node thread-safe queue",
    async: "回调异步排队",
    errors: "模组卸载时代理失效。Java 接口若要求同步返回 JS 结果，将在注册时拒绝。",
    example: "const listener = Java.implement(\"example.AsyncListener\", {\n  onResult(value) {\n    console.log(value);\n  }\n});"
  },
  {
    id: "Android.getActivity",
    category: "android",
    signature: "Android.getActivity(options?: RequestOptions): Promise<JavaObject>",
    description: "获取当前 Activity 的受控 Java 对象句柄。Activity 重建后由宿主更新当前句柄。",
    returns: "Promise<JavaObject>",
    thread: "Android bridge -> Node",
    async: "异步",
    errors: "Activity 尚未创建或正在销毁时以 ACTIVITY_UNAVAILABLE 结束。",
    example: "const activity = await Android.getActivity();"
  },
  {
    id: "Android.ui.call",
    category: "android",
    signature: "Android.ui.call<T>(target: JavaObject, method: string, args?: readonly JavaValue[], options?: RequestOptions): Promise<T>",
    description: "把指定 Java UI 方法调用投递到 Android 主线程。JS 回调自身始终留在 Node 线程。",
    returns: "Promise<T>",
    thread: "Android UI -> Node",
    async: "异步",
    errors: "Activity 销毁、方法不可访问或参数不匹配时 Promise 会拒绝。",
    example: "const activity = await Android.getActivity();\nawait Android.ui.call(activity, \"setVolumeControlStream\", [3]);"
  },
  {
    id: "Android.permissions.request",
    category: "android",
    signature: "Android.permissions.request(names: readonly string[], options?: RequestOptions): Promise<PermissionResult>",
    description: "由宿主 Activity 发起系统权限申请。权限需预先声明在宿主 APK 清单中。",
    returns: "Promise<PermissionResult>",
    thread: "Android UI -> Node",
    async: "异步",
    errors: "宿主未声明权限时返回 PERMISSION_NOT_DECLARED。用户拒绝通过结果状态返回。",
    example: "const result = await Android.permissions.request([\n  \"android.permission.VIBRATE\"\n]);"
  },
  {
    id: "Native.mod",
    category: "native",
    signature: "Native.mod<TFunctions extends object>(modId: ModId): NativeModule<TFunctions>",
    description: "取得已通过 mcpe.native.v1 注册的 Native 模组函数表。每个调用都经声明过的线程目标排队。",
    returns: "NativeModule<TFunctions>",
    thread: "Native executor -> Node",
    async: "句柄同步取得，调用异步",
    errors: "模块未加载时抛出 NATIVE_MODULE_NOT_FOUND。ABI 不匹配时模块会在初始化阶段被拒绝。",
    example: "interface FastApi {\n  findPath(start: Vec3, end: Vec3): readonly Vec3[];\n}\nconst fast = Native.mod<FastApi>(\"example.fast\");\nconst path = await fast.call(\"findPath\", start, end);"
  },
  {
    id: "Native.library",
    category: "native",
    signature: "Native.library<TExports extends object>(libraryId: string): NativeLibrary<TExports>",
    description: "取得模组清单声明的 C ABI 函数库。只调用注册过的 extern C 导出，不解析任意 C++ 符号。",
    returns: "NativeLibrary<TExports>",
    thread: "Native executor -> Node",
    async: "句柄同步取得，调用异步",
    errors: "ABI、架构或函数签名不匹配时以 NATIVE_ABI_MISMATCH 结束。",
    example: "interface AudioExports {\n  setModGain(value: number): void;\n}\nconst audio = Native.library<AudioExports>(\"example.audio\");\nawait audio.call(\"setModGain\", 0.8);"
  },
  {
    id: "Native.game.getBuildInfo",
    category: "native",
    signature: "Native.game.getBuildInfo(options?: RequestOptions): Promise<EngineInfo>",
    description: "读取宿主引擎版本、API ABI 和设备 ABI 等只读信息。",
    returns: "Promise<EngineInfo>",
    thread: "Native executor -> Node",
    async: "异步",
    errors: "宿主进入关闭阶段时以 ENGINE_STOPPING 结束。",
    example: "const info = await Native.game.getBuildInfo();\nconsole.log(info.gameVersion, info.androidAbi);"
  },
  {
    id: "Render.submit",
    category: "render",
    signature: "Render.submit(passId: string, commands: readonly RenderCommand[], options?: RequestOptions): Promise<RenderReceipt>",
    description: "将声明式绘制命令提交到渲染队列。脚本不直接持有 EGL、OpenGL 上下文或 GPU 资源指针。",
    returns: "Promise<RenderReceipt>",
    thread: "Render queue -> Node",
    async: "异步",
    errors: "资源句柄失效或渲染通道未注册时以对应的渲染错误结束。",
    example: "await Render.submit(\"hud\", [{\n  op: \"text\",\n  text: \"Hello mod\",\n  x: 12,\n  y: 12,\n  color: \"#ffffff\"\n}]);"
  },
  {
    id: "Storage.get",
    category: "storage",
    signature: "Storage.get<T extends JsonValue>(key: string, options?: RequestOptions): Promise<T | null>",
    description: "读取当前模组隔离目录中的 JSON 值。数据属于调用模组，不跨模组共享。",
    returns: "Promise<T | null>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors: "数据损坏时以 STORAGE_CORRUPT 结束，并保留原始文件供恢复。",
    example: "const settings = await Storage.get(\"settings\");"
  },
  {
    id: "Storage.set",
    category: "storage",
    signature: "Storage.set<T extends JsonValue>(key: string, value: T, options?: RequestOptions): Promise<void>",
    description: "保存 JSON 值。宿主先写入临时文件，再执行原子替换。",
    returns: "Promise<void>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors: "磁盘空间不足、值不可序列化或模组正在卸载时 Promise 会拒绝。",
    example: "await Storage.set(\"settings\", { sound: true });"
  },
  {
    id: "Storage.remove",
    category: "storage",
    signature: "Storage.remove(key: string, options?: RequestOptions): Promise<void>",
    description: "删除当前模组目录中的一个数据键。",
    returns: "Promise<void>",
    thread: "Storage worker -> Node",
    async: "异步",
    errors: "模组正在卸载或文件操作失败时 Promise 会拒绝。",
    example: "await Storage.remove(\"temporary-cache\");"
  },
  {
    id: "Runtime.current",
    category: "events",
    signature: "Runtime.current(): Promise<CurrentModInfo>",
    description: "读取当前脚本所属模组及锁文件解析出的直接依赖和库版本。",
    returns: "Promise<CurrentModInfo>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "模组已进入卸载状态时以 MOD_UNLOADING 结束。",
    example: "const current = await Runtime.current();\nconsole.log(current.modId, current.dependencies);"
  },
  {
    id: "Runtime.resolveLibrary",
    category: "events",
    signature: "Runtime.resolveLibrary(libraryId: LibraryId): Promise<ResolvedDependency>",
    description: "查询当前模组依赖图中声明并解析完成的库版本，不允许扫描其他模组私有库。",
    returns: "Promise<ResolvedDependency>",
    thread: "Runtime queue -> Node",
    async: "异步",
    errors: "库未声明或未解析时以 LIBRARY_NOT_DECLARED 或 DEPENDENCY_UNRESOLVED 结束。",
    example: "const dependency = await Runtime.resolveLibrary(\"example.shared-native\");\nconsole.log(dependency.version, dependency.scope);"
  }
];

const list = document.querySelector("#function-list");
const detail = document.querySelector("#function-detail");
const search = document.querySelector("#api-search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
const categoryButtons = [...document.querySelectorAll("[data-category]")];
let selectedCategory = "all";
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
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function getVisibleEntries() {
  const query = search.value.trim().toLocaleLowerCase();
  return apiEntries.filter(entry => {
    const matchesCategory = selectedCategory === "all" || entry.category === selectedCategory;
    const searchableText = [
      entry.id,
      entry.signature,
      entry.description,
      entry.thread,
      entry.returns,
      categories[entry.category]
    ].join(" ").toLocaleLowerCase();
    return matchesCategory && (!query || searchableText.includes(query));
  });
}

function renderDetail(entry) {
  detail.replaceChildren();

  const headingGroup = document.createElement("div");
  headingGroup.append(
    makeElement("div", "detail-category", categories[entry.category]),
    makeElement("h3", "detail-title", entry.id)
  );
  const header = makeElement("div", "detail-header");
  header.append(headingGroup, makeElement("span", "async-badge", entry.async));

  const signature = makeElement("pre", "signature-block");
  signature.append(makeElement("code", "", entry.signature));
  const example = makeElement("pre", "example-block");
  example.append(makeElement("code", "", entry.example));

  const meta = makeElement("div", "detail-meta");
  [
    ["调用线程", entry.thread],
    ["返回类型", entry.returns]
  ].forEach(([label, value]) => {
    const item = makeElement("div", "detail-meta-item");
    item.append(
      makeElement("span", "detail-meta-label", label),
      makeElement("div", "detail-meta-value", value)
    );
    meta.append(item);
  });

  detail.append(
    header,
    makeElement("p", "detail-description", entry.description),
    makeElement("span", "signature-label", "签名"),
    signature,
    meta,
    makeElement("span", "example-label", "示例"),
    example,
    makeElement("div", "error-note", "错误与取消  " + entry.errors)
  );
}

function renderList() {
  const entries = getVisibleEntries();
  list.replaceChildren();
  count.textContent = entries.length + " 个函数";
  empty.hidden = entries.length > 0;

  if (!entries.some(entry => entry.id === selectedId)) {
    selectedId = entries[0]?.id;
  }

  entries.forEach(entry => {
    const button = makeElement("button", "api-row");
    button.type = "button";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(entry.id === selectedId));

    const main = makeElement("span", "api-row-main");
    main.append(
      makeElement("span", "api-row-name", entry.id),
      makeElement("span", "api-row-description", entry.description)
    );

    button.append(main, makeElement("span", "thread-badge", entry.thread));
    button.addEventListener("click", () => {
      selectedId = entry.id;
      renderList();
      renderDetail(entry);
    });
    list.append(button);
  });

  const selectedEntry = entries.find(entry => entry.id === selectedId);
  if (selectedEntry) {
    renderDetail(selectedEntry);
  } else {
    detail.replaceChildren();
    const placeholder = makeElement("div", "detail-placeholder");
    placeholder.append(
      makeElement("span", "placeholder-mark", "API"),
      makeElement("h3", "", "没有匹配的函数"),
      makeElement("p", "", "调整搜索内容或选择其他函数分类。")
    );
    detail.append(placeholder);
  }
}

search.addEventListener("input", renderList);
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach(item => item.classList.toggle("is-active", item === button));
    renderList();
  });
});

document.querySelector("#copy-import").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(
      'const { events, Game, Java, Android, Native, Render, Storage } = require("@mcpe/bridge");'
    );
    showToast("导入示例已复制");
  } catch {
    showToast("复制失败，请检查浏览器剪贴板权限");
  }
});

document.addEventListener("keydown", event => {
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
