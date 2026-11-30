// semantic-release runs in the release job of .github/workflows/ci.yml on every push to main.
// It reads the version from git tags, publishes @squonkstack/ui and @squonkstack/ui-mcp
// to npmjs.com at the same version (trusted publishing over OIDC, with provenance), tags it and creates a
// GitHub Release with the notes. It commits nothing back to main, so
// package.json keeps the 0.0.0-development placeholder.
export default {
  branches: ["main"],
  repositoryUrl: "https://github.com/squonkstack/ui.git",
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    "@semantic-release/npm",
    // @squonkstack/ui-mcp ships with the library at the same version.
    ["@semantic-release/npm", { pkgRoot: "packages/ui-mcp" }],
    // Build after the npm plugins have written the release version into both
    // package.json files: semantic-release runs every plugin's prepare step
    // before any publish step, so the built files (such as
    // dist/stories/manifest.json) carry the real version, not the placeholder.
    [
      "@semantic-release/exec",
      { prepareCmd: "npm run build && npm run build -w @squonkstack/ui-mcp" },
    ],
    "@semantic-release/github",
  ],
};
