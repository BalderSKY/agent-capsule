export interface VerifiedGraph {
  readonly root: string;
  readonly size: number;
  has(id: string): boolean;
  ids(base?: string | null): Iterable<string>;
}
export type RoleDetails = Map<string, Map<string, string>>;
export interface GraphDelta {
  root: string; base?: string; size: number; added: Set<string>; roles: RoleDetails;
}

// Both the SQLite snapshot and its in-memory tail expose the same ancestry.
// Database handle lifetimes and page cursors stay inside the implementation.
export interface SealReader {
  hasCopy(id: string): boolean;
  graph(root: string): VerifiedGraph | undefined;
  role(base: string | undefined, kind: string, id: string): string | undefined;
  inheritedRoleIds(base: string, kind: string, ids: readonly string[]): Set<string>;
  fileVerified(id: string): boolean;
  filesVerified(ids: Iterable<string>): Set<string>;
  path(id: string, loose: string): string | undefined;
  audit(): {objects: number; errors: string[]};
}
