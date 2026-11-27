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

  export interface ModManifest {
    readonly schema: 1;
    readonly id: ModId;
    readonly name: string;
    readonly version: string;
    readonly engine: EngineRequirement;
    readonly dependencies?: Readonly<Record<ModId, SemVerRange>>;
    readonly optionalDependencies?: Readonly<Record<ModId, SemVerRange>>;
    readonly load?: LoadOrder;
    readonly permissions?: readonly string[];
    readonly libraries?: readonly LibraryDeclaration[];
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
    readonly version: SemVerRange;
    readonly kind: LibraryKind;
    readonly scope: LibraryScope;
    readonly entry?: string;
    readonly abi?: "mcpe.native.v1" | "mcpe.java.v1";
    readonly soname?: string;
    readonly libraries?: Partial<Record<AndroidAbi, string>>;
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
    readonly libraries: Readonly<Record<LibraryId, LockedLibrary>>;
  }

  export interface LockedPackage {
    readonly id: ModId;
    readonly version: string;
    readonly source: "local" | "registry";
    readonly dependencies: Readonly<Record<ModId, string>>;
  }

  export interface LockedLibrary {
    readonly id: LibraryId;
    readonly version: string;
    readonly kind: LibraryKind;
    readonly scope: LibraryScope;
    readonly abi?: string;
    readonly arch?: AndroidAbi;
    readonly source: "bundled" | "local" | "registry";
  }
}
