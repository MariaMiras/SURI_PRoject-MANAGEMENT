# SURI V49 — Enterprise Integrated Forms

Standalone single-file SURI V49 application and supporting deliverables.

## Open the app

Open `SURI_V49_Enterprise_Integrated_Forms.html` in a modern browser (Chrome/Edge/Safari).
The app is self-contained: themes, form engines, 611 Master Forms Library templates,
construction/catalog department forms, Design Studio (full-page workspace with floating panels),
LOTO, User Profile & Admin, notifications, signatures, logo upload and bill-style print previews are inlined.

## Folder contents

- `SURI_V49_Enterprise_Integrated_Forms.html` — main standalone application
- `modules/`, `styles/` — synced modular source copies (VDS Design Studio, update layer, etc.)
- `forms/` — `.sfs` form definitions
- `templates/` — supporting templates
- `SURI_V49_Master_Forms_Catalog.json` — 611-form Master Forms Catalog
- `tests/`, `reports/` — test results and implementation reports

## Key updates

- Modern curvy fillable forms with company logo upload, photo evidence and signature pads
- Global bill-style format for all fillable form previews and print outputs (editor print preview matches actual print)
- Prepared / Reviewed / Approved / Acknowledged signature lines with printed-by and date/time metadata
- Print filename includes document title, account owner and timestamp
- Global hide/show Live badge toggle in document previews
- Department forms: Warehouse, QA/QC, Operations and all Master Catalog departments (611 templates)
- Visual & Engineering Design Studio merged with Warehouse Floor Plan: full-page canvas, hideable floating panels, icon-only grouped element library
- Update star badge + in-app notifications (10-minute fade, record-change notifications)

## Reference files

`REFERENCE/` keeps the closest base version (`SURI_Department_Module_Organization.html`) and the reference files (`SURI_Reference_UI.html`, `SURI_Master_Forms_Design_Studio.html`, `SURI_Safety_Forms_Library.html`). Older V20–V32 versions were removed.
