/**
 * The examples on the Forms pages are real files in this repository, shown
 * with `?raw`, so they import from relative paths that only exist here. Show
 * the imports an app writes instead, so the code can be copied as it stands:
 *
 * - `../../components` → `@squonkstack/ui`
 * - `../../components/<group>/<name>/<name>` → `@squonkstack/ui/<name>`
 */
export function asPackageImports(code: string): string {
  return code.replace(/(from\s+["'])(?:\.\.\/)+components(?:\/[\w-]+\/([\w-]+)\/\2)?(["'])/g, (_match, open: string, name: string | undefined, close: string) =>
    `${open}@squonkstack/ui${name ? `/${name}` : ""}${close}`,
  );
}
