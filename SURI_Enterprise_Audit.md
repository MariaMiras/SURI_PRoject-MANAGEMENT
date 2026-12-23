# SURI enterprise refactoring — initial technical audit

Date: 2026-12-23. Scope: current active standalone HTML and supplied `deepseek_html_20261222_44540d.html`; static inspection plus targeted browser tests as separately recorded. This is an initial audit, not a claim that every code path was dynamically verified.

## Entry point and architecture

- Active file: `SURI_V36_Safety_Engineering_Updated.html`, 3,735,647 characters; 32 inline scripts and 99 style blocks. It is a standalone document with layered scripts and CSS appended over time.
- The original `NAV` array and `NAV_LABEL` are mutated by subsequent scripts. `renderShell` constructs navigation and dispatches hash routes through a conditional chain and `window.s36Routes`. Dashboard and module rendering have additional wrappers. `v20Defs` / `v20SourceCatalog` supply contextual form definitions and are wrapped by multiple `v20Doc` / `v20Preview` overrides.
- Existing UI uses the `h` DOM builder, SVG helpers, modal infrastructure, CRUD factory, route-specific workspaces, organization studio, central library and design studio. These should be adapted, not replaced before dependencies are verified.
- External CDN scripts include docx, xlsx, pptxgenjs, mammoth and pdf.js. Features depending on these libraries may be unavailable offline; the app must not claim otherwise.

## Module inventory and overlap

Core routes include dashboard, companies, projects, calendar, incidents, inspections, corrective actions, toolbox, training, permits, PPE, HIRAC, JHA, investigation, employees, attendance, leave, payroll, document tools, settings and diagnostics. Later route registrations add department workspaces, Safety Engineering workspace, warehouse floor plan/forms, meeting workspaces, central library, appointment drafts and warehouse inspection/rack/tool records. The source code also contains other dynamically assembled routes; the final runtime inventory is required for a complete mapping.

Known overlap: separate JHA register, older generator and compact context-form worksheet; HIRA/HIRAC and risk-assessment form wrappers; organization studio appointment editor and standalone appointment draft register; Central Library and media-library link; existing warehouse stock workspace and separate rack/inspection/tool records. They do not necessarily share schemas. Do not merge records merely because labels overlap.

## Storage inventory

- Active database: IndexedDB `suri_db`, version 4. Stores: companies, projects, employees, attendance, leaveRequests, incidents, inspections, trainings, toolbox, correctiveActions, manhours, permits, ppe, hirac, jha, investigations, humanRights, payroll, payslips, legalReferences, documents, reports, auditLog, imports, tasks, notifications, designations, custom_templates, hira, contextForms, employeeFiles.
- Supplied HTML independently opens `suri_v28` version 1, with additional stores such as mediaLibrary, appointmentLetters and warehouse-related stores. It is not automatically synchronized with `suri_db`.
- Preference access includes `suri.theme`, `suri.sidebar`, `suri.sidebar.mode`, `suri.nav.groups`, `suri.nav.scroll`, `suri.dashboard.skin.v1`, `suri-jha-custom-ppe-v1` and other dynamically constructed keys. Further runtime inventory is needed; this list is not exhaustive. No existing preferences should be cleared or overwritten for migration.
- Compact JHA and newer appointment/warehouse records use distinct markers in `contextForms`; older JHA records remain in their original formats. Attachments may be stored as blobs or data URLs.

## Navigation dependencies

`NAV` → sidebar and labels; hash routes → `renderShell` conditional dispatcher / `window.s36Routes`; context form definitions → `v20Doc` / `v20Preview`; department and studio links also set hashes directly. Legacy route hashes and direct links must remain valid. `NAV` is modified by multiple later script blocks; replacing it too early can be undone by subsequent code or strand routes. Registries need to be initialized only after all current registrations.

## Risks and limitations

1. Git branch `main` has unrelated modified and untracked files; active HTML is untracked. Do not reset, checkout or overwrite unrelated files. A branch checkout is deferred to avoid disturbing this shared working tree.
2. `suri_v28` versus `suri_db` has no approved ID mapping or conflict policy. No automatic transfer, merge, deletion or seeding is safe.
3. Existing records cannot be counted from source. Browser-origin data and attachments need a separate read-only before/after comparison in the user's real profile; isolated test profiles are not evidence of production record preservation.
4. Duplicate function names in a large file are not necessarily duplicate implementations: many are nested functions. Deletion requires scope and behavior analysis. Multiple global wrappers and event listeners warrant runtime tracing.
5. Closing and redrawing forms may discard uncommitted edits; undo/redo and approval semantics require targeted verification. Local approval fields are not authenticated signatures.
6. The supplied dashboard seeds demo racks when empty; do not copy that behavior.
7. Full route graph, circular dependencies, listener lifetime, print behavior, accessibility and performance have not yet been exhaustively verified. No unsupported feature is considered complete based solely on a label.

## Strategy and sequence

1. Preserve a byte-identical original; develop a separate standalone HTML release. No storage migrations and no Git checkout.
2. Inventory the final runtime navigation and route dispatch after all registrations. Create a non-destructive registry adapter and diagnostics; preserve legacy IDs and handlers.
3. Improve navigation incrementally, without removing routes or pretending unavailable workflows exist; validate responsive states and direct links.
4. Unify form metadata only after each document's actual implementation and saved schemas are mapped. Keep JHA, JSA, HIRA/HIRAC, RA, SWMS and SOP distinct.
5. Improve JHA and PPE against real persisted data; never mark a draft approved or infer PPE suitability.
6. Test using isolated browser profiles and compare with the real-profile baseline only when available. Report all unexecuted tests and remaining conflicts explicitly.

## Preservation and rollback

Original SHA-256: `8e1cafbed674f855d517b596665c093f971af15f23e8d9c639aad364d0e2af19`. Use the untouched backup to roll back application code. Browser data are independent of the HTML backup; export the existing application data separately before any future approved migration. No database migration is planned in this phase.