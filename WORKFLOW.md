<!-- managed:linked-repos -->
## Linked Repositories
- M0NIE/M0NIE
<!-- /managed:linked-repos -->

# VeloSyndicate — Code Workflow

## Repository
The team operates in the `M0NIE/M0NIE` repository. The VeloSyndicate app lives at a path within this repo.

## Branch Strategy
- `main` — production-ready, reviewed code only
- Feature branches branched from `main` with naming: `vs/<initials>/<short-desc>` (e.g. `vs/fe/cap-table-actions`)
- Never commit directly to `main`

## Delivery Process
1. **Member** clones the repo, creates a feature branch, does the work
2. **Member** pushes the branch and creates a Pull Request to `main`
3. **Lead** reviews the PR using `merge_pr` tool — checks code quality, visual fidelity, and Swiss-banking design standards
4. Once approved, **Lead** merges via squash

## Design Standards
- Swiss high-end banking aesthetic: matte obsidian backgrounds, brushed slate panels, gold accents, platinum text
- All UI must use the CSS custom properties from `index.css` (--obsidian, --vault, --gold, --platinum)
- Sharp 0px curves, border: 1px solid #202632 on panels
- JetBrains Mono for all financial data values
- Responsive: tablets (901-1200px) and mobile (≤900px)

## PR Requirements
- Must include a screenshot or summary of visual changes
- Must not break the existing views
- TypeScript: no `any` types in new code