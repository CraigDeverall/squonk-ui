## What and why

<!-- The problem and the change. Link the issue: "Closes #123". -->

## How I checked it

<!-- The checks you ran, and what you looked at in Storybook (light and dark). -->

## Checklist

- [ ] The PR title and every commit follow [Conventional Commits](https://github.com/squonkstack/ui/blob/main/CONTRIBUTING.md#commits), with the type that matches the effect on the published package
- [ ] `npm run lint`, `npm run typecheck` and `npm run test:unit` pass
- [ ] Component rendering changes: `npm test` passes, and snapshots were updated only for intended changes
- [ ] Public API changes: JSDoc on new props, `skills/use-squonk-ui/SKILL.md` and `npm run catalog:generate` updated
- [ ] Breaking change: marked with `!` and a migration note in the commit body
