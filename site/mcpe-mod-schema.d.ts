declare module "@mcpe/mod-manifest" {
  export type SemVerRange = string;
  export type ModId = string;
  export type LibraryId = string;
  export type AndroidAbi = "arm64-v8a" | "armeabi-v7a" | "x86" | "x86_64";
  export type ModuleKind =
    | "js"
    | "dex"
    | "native"
    | "behavior_pack"
    | "resource_pack";
  export type LibraryKind = "js" | "dex" | "native";
  export type LibraryScope = "private" | "shared";
  /** 模组允许创建的宿主执行上下文。未声明时按 both 兼容处理。 */
  export type ExecutionSide = "server" | "client" | "both";

  /** 模组执行范围声明。side 只描述允许加载的上下文，不代表当前实例。 */
  export interface ExecutionDeclaration {
    readonly side?: ExecutionSide;
  }

  export interface ModManifest {
    readonly schema: 1;
    readonly id: ModId;
    readonly name: string;
    readonly version: string;
    readonly engine: EngineRequirement;
    /** 模组可以在服务端、客户端或两端加载。默认值为 both。 */
    readonly execution?: ExecutionDeclaration;
    /**
     * 旧版宿主兼容字段。首选使用 execution.side。
     * 同时提供两个字段时，二者必须相同，否则清单拒绝加载。
     */
    readonly executionSide?: ExecutionSide;
    readonly dependencies?: Readonly<Record<ModId, SemVerRange>>;
    readonly optionalDependencies?: Readonly<Record<ModId, SemVerRange>>;
    readonly load?: LoadOrder;
    /** 声明后默认启用。Java 普通调用需要 java.call，实际文件读写、网络连接、进程启动、反射和本机库加载另需 fs.read/fs.write/network.connect/process.spawn/java.reflection/native.call。模组 Network.send 和所属通道接收需要 network.message。自定义属性定义需要 registry.attribute，读取实体属性需要 world.read，附加/移除/修改需要 world.write。结构复制其他模组 ModData 另需 world.modData.readAny（捕获）和 world.modData.writeAny（放置）。 */
    readonly permissions?: readonly string[];
    readonly libraries?: readonly LibraryDeclaration[];
    readonly libraryDependencies?: readonly LibraryDependency[];
    readonly modules: readonly ModuleDeclaration[];
  }

  export interface EngineRequirement {
    readonly api: SemVerRange;
    readonly game: string;
    readonly architectures?: readonly AndroidAbi[];
  }

  export interface LoadOrder {
    readonly priority?: number;
    readonly after?: readonly ModId[];
    readonly before?: readonly ModId[];
  }

  export interface LibraryDeclaration {
    readonly id: LibraryId;
    readonly version: string;
    readonly kind: LibraryKind;
    readonly scope: LibraryScope;
    /** JS 库入口或 Dex 库文件的包内相对路径。可用的 js/dex 库必须提供此路径。 */
    readonly entry?: string;
    readonly abi?: "mcpe.native.v1" | "mcpe.java.v1";
    readonly soname?: string;
    readonly libraries?: Partial<Record<AndroidAbi, string>>;
  }

  export interface LibraryDependency {
    /** JS 库使用 require("@mcpe/lib/" + id)，Dex 库使用 Java.library(id)。 */
    readonly id: LibraryId;
    readonly version: SemVerRange;
    readonly kind: LibraryKind;
    readonly optional?: boolean;
  }

  export type ModuleDeclaration =
    | JsModuleDeclaration
    | DexModuleDeclaration
    | NativeModuleDeclaration
    | PackModuleDeclaration;

  export interface JsModuleDeclaration {
    readonly id: string;
    readonly type: "js";
    readonly entry: string;
  }

  export interface DexModuleDeclaration {
    readonly id: string;
    readonly type: "dex";
    readonly dex: string;
    readonly entry: string;
    readonly api?: "mcpe.java.v1";
  }

  export interface NativeModuleDeclaration {
    readonly id: string;
    readonly type: "native";
    readonly abi: "mcpe.native.v1";
    readonly libraries: Partial<Record<AndroidAbi, string>>;
    readonly entrySymbol?: "mcpe_mod_query";
  }

  export interface PackModuleDeclaration {
    readonly id: string;
    readonly type: "behavior_pack" | "resource_pack";
    readonly path: string;
  }

  export interface ModLock {
    readonly schema: 1;
    readonly engine: {
      readonly id: "mcpe-mod-host";
      readonly api: string;
      readonly game: string;
    };
    readonly root: string;
    readonly packages: Readonly<Record<string, LockedPackage>>;
    readonly libraries: Readonly<Record<LibraryLockKey, LockedLibrary>>;
  }

  export type LibraryLockKey = string;

  export interface LockedPackage {
    readonly id: ModId;
    readonly version: string;
    readonly source: "local" | "registry";
    readonly dependencies: Readonly<Record<ModId, string>>;
    readonly libraryDependencies?: Readonly<Record<LibraryId, LibraryLockKey>>;
  }

  export interface LockedLibrary {
    readonly id: LibraryId;
    readonly version: string;
    readonly provider: string;
    readonly kind: LibraryKind;
    readonly scope: LibraryScope;
    readonly abi?: string;
    readonly arch?: AndroidAbi;
    readonly source: "bundled" | "local" | "registry";
  }
}
