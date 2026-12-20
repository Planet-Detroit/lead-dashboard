# Changelog

Plain-language log of significant changes to the dashboard. Newest first.
(Every individual change is also recorded in the git commit history.)

## December 20, 2026

**Compliance headline recalculated against systems that must replace lines**
(method recommended by Elin Betanzo)
- The yellow summary under "Compliance Status Breakdown" on the Overview
  page used to divide by all 1,383 water systems, including the 863 with
  no lead lines and the 11 wholesale-only systems, which have no
  replacement requirement. It read "28% of systems (382) are below the
  25% replacement requirement or have incomplete inventories."
- It now removes those 874 systems from the baseline and reports
  non-compliant systems alone: "62% of water systems that must replace
  lead service lines (314 of 509) are below the 25% average replacement
  requirement." The 68 systems without a complete inventory are stated
  separately instead of being counted as non-compliant.
- The Population toggle uses the same method (about 64%: 3.4 million of
  5.3 million residents). Bars and tooltips are unchanged; the footnote
  explains the denominator.

## December 8, 2026

**Compliance threshold wording fixed to 25%** (requested by Elin Betanzo)
- The expanded-row sentence on the Search Systems page said "below the 20%
  replacement requirement" while the status badges and legend already said
  25%. The sentence, the tick mark on the progress bar, and the README now
  all use 25%. Status badges and colors are unchanged.

## November 12, 2026

**Search Systems redesign (Nina's requests, built with Claude Code)**
- One search box now runs the page. Typing filters the table and shows
  suggestions; picking a suggestion (or clicking a row) selects that system:
  the System Trends charts switch to it, its row is highlighted and
  expanded, and the table stays filtered to the search. The × in the search
  box clears the selection.
- The System Trends panel (annual lead service line replacements and 90th
  percentile lead levels over time) moved here from the Overview tab. It
  sits between the search controls and the table, charts side by side on
  wide screens, and shows City of Detroit until a system is selected.
- The big status legend block is gone. A small "Legend and definitions"
  link next to the results count opens a popover with the status colors and
  the progress formula; the Progress column header has an ⓘ that shows the
  formula on hover.
- A selected system is reflected in the page address (for example
  `?system=MI0002310`), so a story can link straight to one system's charts.
- Overview keeps the statewide totals, the composition pie, the compliance
  breakdown, and the Current Lead Action Level Exceedances table. Clicking
  a system in that table opens Search Systems with the system selected.

## October 24, 2026

No dashboard changes. The state deleted the open data portal dataset that
feeds lead 90th percentile results, so automatic lead-test updates are
paused until EGLE replies or we build a fallback. Full notes and next steps
in `docs/session-log.md`. Five noisy monitor alerts closed on GitHub.

## August 31, 2026

Work session with Claude Code (Nina), following the Aug 31 call with Elin.

**Data updates**
- Refreshed 90th percentile lead testing data from the state API through
  Aug 30, 2026: 76 new monitoring rows (mostly the June 2026 period) and
  1 correction. Four new action level exceedances appeared: Hermansville
  Housing Commission (29 ppb), Corewell Health–Berrien Center (18 ppb),
  Garden City (16 ppb), Chateaux du Lac Condominiums (16 ppb).
- Updated lead service line replacement data through 2025 from EGLE's
  corrected LSLR file (posted July 1, 2026). The corrected file was treated
  as authoritative for all years, which fixed a long-standing gap: the
  original data merge had dropped replacement counts for any year where a
  system didn't also have a lead test that year (369 system-year values
  restored). New statewide totals: 98,253 lines replaced 2021–2025 (16.9%),
  with 28,332 in 2025 — the biggest year yet.

**New features**
- "Current Lead Action Level Exceedances" table on the Overview tab,
  listing systems whose latest test exceeds the action level; clicking a
  system shows its trend.
- Exceedance badges in Search Systems and map popups now derive from the
  auto-updatable monitoring history instead of a static file.
- System Trends chart defaults to City of Detroit.

**Process**
- New repeatable update scripts: `scripts/update_history_from_socrata.py`
  (testing data) and `scripts/update_replacements_from_lslr.py`
  (replacement data). See DATA-UPDATES.md.
- The daily monitor now also watches EGLE's LSLR progress page and
  cc's @ninaplanetdetroit on alert issues so they trigger emails.
- Closed out the backlog of 7 unreviewed data alert issues.

## May 2026

- Searchable combobox for System Trends; automatic GitHub Pages deploys;
  visualization and data cleaning improvements from the University of
  Michigan student team (Vaibhav Sen Malla, Xiao Dong).

## 2025

- Initial dashboard built in collaboration with Safe Water Engineering
  (Elin Betanzo): 2021–2024 replacement data, inventory, map, directory.
