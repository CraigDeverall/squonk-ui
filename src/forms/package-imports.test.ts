import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { asPackageImports } from "./package-imports.ts";

describe("asPackageImports", () => {
  it("rewrites the barrel import to the package root", () => {
    expect(asPackageImports(`import { Alert, Button } from "../../components";`)).toBe(`import { Alert, Button } from "@squonkstack/ui";`);
  });

  it("rewrites a component file import to its entry point", () => {
    expect(asPackageImports(`import { useAppForm } from "../../components/functional/form/form";`)).toBe(
      `import { useAppForm } from "@squonkstack/ui/form";`,
    );
    expect(asPackageImports(`import { HelpIcon } from '../../components/functional-primitive/icon/icon';`)).toBe(
      `import { HelpIcon } from '@squonkstack/ui/icon';`,
    );
  });

  it("leaves package imports alone", () => {
    const code = `import { z } from "zod";\nimport React from "react";`;
    expect(asPackageImports(code)).toBe(code);
  });

  it("leaves no relative component import in any Forms example, and each maps to a published entry point", () => {
    const examples = path.join(import.meta.dirname, "examples");
    const exportsMap = JSON.parse(readFileSync(path.join(import.meta.dirname, "..", "..", "package.json"), "utf8")).exports as Record<string, unknown>;
    for (const file of readdirSync(examples).filter((f) => f.endsWith(".tsx"))) {
      const shown = asPackageImports(readFileSync(path.join(examples, file), "utf8"));
      expect(shown, file).not.toMatch(/from\s+["']\.\.?\/[^"']*components/);
      for (const [, subpath] of shown.matchAll(/from\s+["']@squonkstack\/ui(\/[\w-]+)?["']/g)) {
        expect(exportsMap[`.${subpath ?? ""}`], `${file}: @squonkstack/ui${subpath ?? ""}`).toBeDefined();
      }
    }
  });
});
