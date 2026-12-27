# SURI V49 — Database & Storage Report

- Database name and existing IndexedDB stores are unchanged.
- No destructive migration or clearing of records.
- V49 records use existing `contextForms` store with new `imsKind` values:
  - `suri-v49-form-v1`
  - `suri-v49-loto-v1`
- Stable record `id` remains immutable internal identifier; document number is stored in `meta['Document number']`.
- Revision history stored inside each record's `history` array; previous revision retained when creating new revision.
- Attachments/images stored in record `attachments` as data URLs (compressed JPEG for images) — avoid localStorage for large images.
- Preferences/numbering sequences/drafts stored in localStorage keys `suri.v49.prefs.v1`, `suri.v49.numbering.v1`, `suri.v49.draft.v1`.
- Existing backup/restore format compatibility retained because records stay in native stores.
