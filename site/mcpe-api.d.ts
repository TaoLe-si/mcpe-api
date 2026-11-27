declare module "@mcpe/bridge" {
  export type WorldId = string;
  export type ModId = string;
  export type LibraryId = string;

  export type JsonValue =
    | null
    | boolean
    | number
    | string
    | readonly JsonValue[]
    | { readonly [key: string]: JsonValue };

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

  export interface ModAbortSignal {
    readonly aborted: boolean;
    readonly reason?: string;
    addEventListener(type: "abort", listener: () => void): void;
    removeEventListener(type: "abort", listener: () => void): void;
  }

  export interface RequestOptions {
    readonly signal?: ModAbortSignal;
    readonly timeoutMs?: number;
  }

  export interface ListenerOptions {
    readonly priority?: number;
    readonly concurrency?: "serial" | "parallel";
    readonly signal?: ModAbortSignal;
  }

  export interface Subscription {
    readonly active: boolean;
    unsubscribe(): void;
  }

  export interface EngineEventMap {
    "engine.init": { readonly apiVersion: string };
    "world.created": { readonly worldId: WorldId; readonly seed: number };
    "world.tick": { readonly worldId: WorldId; readonly tick: number };
    "world.stopping": { readonly worldId: WorldId };
    "player.join": { readonly worldId: WorldId; readonly playerId: string };
    "player.leave": { readonly worldId: WorldId; readonly playerId: string };
  }

  export interface EventBus {
    on<K extends keyof EngineEventMap>(
      name: K,
      listener: (event: EngineEventMap[K]) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    on<T = unknown>(
      name: string,
      listener: (event: T) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    once<K extends keyof EngineEventMap>(
      name: K,
      listener: (event: EngineEventMap[K]) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
    once<T = unknown>(
      name: string,
      listener: (event: T) => void | Promise<void>,
      options?: ListenerOptions
    ): Subscription;
  }

  export interface Vec3 {
    readonly x: number;
    readonly y: number;
    readonly z: number;
  }

  export interface Vec3i {
    readonly x: number;
    readonly y: number;
    readonly z: number;
  }

  export interface BlockState {
    readonly id: string;
    readonly aux?: number;
    readonly states?: Readonly<Record<string, JsonValue>>;
  }

  export interface WorldSnapshot {
    readonly worldId: WorldId;
    readonly tick: number;
    readonly revision: number;
    readonly playerIds: readonly string[];
  }

  export type GameCommand =
    | {
        readonly op: "setBlock";
        readonly position: Vec3i;
        readonly block: BlockState;
      }
    | {
        readonly op: "spawnEntity";
        readonly entityId: string;
        readonly position: Vec3;
      }
    | {
        readonly op: "sendMessage";
        readonly playerId?: string;
        readonly text: string;
      };

  export interface CommandBatchResult {
    readonly accepted: number;
    readonly tick: number;
    readonly revision: number;
  }

  export interface GameWorldApi {
    snapshot(worldId: WorldId, options?: RequestOptions): Promise<WorldSnapshot>;
    getBlock(
      worldId: WorldId,
      position: Vec3i,
      options?: RequestOptions
    ): Promise<BlockState | null>;
    enqueue(
      worldId: WorldId,
      commands: readonly GameCommand[],
      options?: RequestOptions
    ): Promise<CommandBatchResult>;
  }

  export interface GamePlayerApi {
    getPosition(
      worldId: WorldId,
      playerId?: string,
      options?: RequestOptions
    ): Promise<Vec3>;
  }

  export interface GameApi {
    readonly world: GameWorldApi;
    readonly player: GamePlayerApi;
  }

  export interface JavaObject {
    readonly className: string;
    readonly modId?: ModId;
    readonly handle: number;
  }

  export interface JavaClass<T extends JavaObject = JavaObject> {
    readonly className: string;
    readonly loaderId: string;
    readonly __instanceType?: T;
  }

  export interface JavaCallOptions extends RequestOptions {
    readonly thread?: "node" | "ui";
  }

  export type JavaCallback = (
    ...args: readonly JavaValue[]
  ) => JavaValue | Promise<JavaValue>;

  export interface JavaCallbacks {
    readonly [methodName: string]: JavaCallback;
  }

  export interface JavaCallbackRef extends JavaObject {
    readonly interfaceName: string;
    release(): void;
  }

  export interface JavaModLoader {
    type<T extends JavaObject = JavaObject>(
      className: string
    ): Promise<JavaClass<T>>;
  }

  export interface JavaApi {
    type<T extends JavaObject = JavaObject>(
      className: string
    ): Promise<JavaClass<T>>;
    mod(modId: ModId): JavaModLoader;
    get<T = JavaValue>(
      target: JavaObject | JavaClass,
      memberName: string,
      options?: JavaCallOptions
    ): Promise<T>;
    getStatic<T = JavaValue>(
      target: JavaClass,
      memberName: string,
      options?: JavaCallOptions
    ): Promise<T>;
    call<T = JavaValue>(
      target: JavaObject | JavaClass,
      methodName: string,
      args?: readonly JavaValue[],
      options?: JavaCallOptions
    ): Promise<T>;
    construct<T extends JavaObject = JavaObject>(
      type: JavaClass<T>,
      args?: readonly JavaValue[],
      options?: JavaCallOptions
    ): Promise<T>;
    implement(
      interfaceName: string,
      callbacks: JavaCallbacks
    ): JavaCallbackRef;
  }

  export type PermissionState =
    | "granted"
    | "denied"
    | "denied-permanently"
    | "not-declared";

  export interface PermissionResult {
    readonly [permissionName: string]: PermissionState;
  }

  export interface AndroidUiApi {
    call<T = JavaValue>(
      target: JavaObject,
      methodName: string,
      args?: readonly JavaValue[],
      options?: RequestOptions
    ): Promise<T>;
  }

  export interface AndroidPermissionsApi {
    request(
      names: readonly string[],
      options?: RequestOptions
    ): Promise<PermissionResult>;
  }

  export interface AndroidApi {
    getActivity(options?: RequestOptions): Promise<JavaObject>;
    readonly ui: AndroidUiApi;
    readonly permissions: AndroidPermissionsApi;
  }

  export type NativeFunction<
    TArgs extends readonly unknown[] = readonly unknown[],
    TResult = unknown
  > = (...args: TArgs) => TResult | Promise<TResult>;

  export type AwaitedReturn<T> = T extends PromiseLike<infer R> ? R : T;

  export interface NativeModule<TFunctions extends object = object> {
    call<K extends keyof TFunctions>(
      functionName: K,
      ...args: TFunctions[K] extends (...values: infer A) => unknown ? A : never
    ): Promise<
      TFunctions[K] extends (...values: readonly unknown[]) => infer R
        ? AwaitedReturn<R>
        : never
    >;
  }

  export interface NativeLibrary<TExports extends object = object> {
    call<K extends keyof TExports>(
      symbolName: K,
      ...args: TExports[K] extends (...values: infer A) => unknown ? A : never
    ): Promise<
      TExports[K] extends (...values: readonly unknown[]) => infer R
        ? AwaitedReturn<R>
        : never
    >;
  }

  export interface EngineInfo {
    readonly gameVersion: string;
    readonly apiVersion: string;
    readonly nativeAbi: string;
    readonly androidAbi: string;
  }

  export interface NativeGameApi {
    getBuildInfo(options?: RequestOptions): Promise<EngineInfo>;
  }

  export interface NativeApi {
    readonly game: NativeGameApi;
    mod<TFunctions extends object = object>(
      modId: ModId
    ): NativeModule<TFunctions>;
    library<TExports extends object = object>(
      libraryId: LibraryId
    ): NativeLibrary<TExports>;
  }

  export type RenderCommand =
    | {
        readonly op: "text";
        readonly text: string;
        readonly x: number;
        readonly y: number;
        readonly color: string;
      }
    | {
        readonly op: "texture";
        readonly assetId: string;
        readonly x: number;
        readonly y: number;
        readonly width: number;
        readonly height: number;
      };

  export interface RenderReceipt {
    readonly passId: string;
    readonly frameId: number;
    readonly commandCount: number;
  }

  export interface RenderApi {
    submit(
      passId: string,
      commands: readonly RenderCommand[],
      options?: RequestOptions
    ): Promise<RenderReceipt>;
  }

  export interface StorageApi {
    get<T extends JsonValue = JsonValue>(
      key: string,
      options?: RequestOptions
    ): Promise<T | null>;
    set<T extends JsonValue>(
      key: string,
      value: T,
      options?: RequestOptions
    ): Promise<void>;
    remove(key: string, options?: RequestOptions): Promise<void>;
  }

  export type DependencyKind = "js" | "dex" | "native" | "pack" | "library";
  export type LibraryScope = "private" | "shared";

  export interface ResolvedDependency {
    readonly id: string;
    readonly version: string;
    readonly kind: DependencyKind;
    readonly scope: LibraryScope;
    readonly source: "bundled" | "local" | "registry";
  }

  export interface RuntimeApi {
    current(): Promise<{
      readonly modId: ModId;
      readonly version: string;
      readonly dependencies: readonly ResolvedDependency[];
    }>;
    resolveLibrary(
      libraryId: LibraryId
    ): Promise<ResolvedDependency>;
  }

  export const events: EventBus;
  export const Game: GameApi;
  export const Java: JavaApi;
  export const Android: AndroidApi;
  export const Native: NativeApi;
  export const Render: RenderApi;
  export const Storage: StorageApi;
  export const Runtime: RuntimeApi;
}
