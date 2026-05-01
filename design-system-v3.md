# Design System V3 — Component Documentation

> Source: Figma file `op2N4ffSXMEkJVUfTEjq5m` (Design System V3 — WIP)
> Generated: 2026-03-25

---

## Table of Contents

1. [Design Tokens](#design-tokens)
2. [Typography](#typography)
3. [Navigation](#navigation)
4. [Tab](#tab)
5. [Breadcrumbs](#breadcrumbs)
6. [Menu Items](#menu-items)
7. [Context Menu](#context-menu)
8. [Button](#button)
9. [Link Button](#link-button)
10. [Text Field](#text-field)
11. [Selection (Select)](#selection-select)
12. [Text Area](#text-area)
13. [Checkbox](#checkbox)
14. [Radio Button](#radio-button)
15. [Switch](#switch)
16. [Date Picker](#date-picker)
17. [Time Picker](#time-picker)
18. [Upload Document](#upload-document)
19. [Pagination](#pagination)
20. [Data Table](#data-table)
21. [Treeview](#treeview)
22. [Accordion](#accordion)
23. [Card](#card)
24. [Snackbar](#snackbar)
25. [Inline Message](#inline-message)
26. [Dialog](#dialog)
27. [Popover](#popover)
28. [Chip](#chip)
29. [Tag](#tag)
30. [Badge](#badge)
31. [Avatar](#avatar)
32. [Data Value](#data-value)
33. [Skeleton Loading](#skeleton-loading)
34. [Divider](#divider)

---

## Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--ref-pri-blue-500` | `#5959eb` | Primary brand blue — active states, CTAs, focus rings |
| `--ref-pri-blue-400` | `#4545bf` | Primary blue dark — hover on link buttons, visited |
| `--ref-pri-blue-300` | `#3131aa` (approx) | Pressed state |
| `--ref-neu-textdark-100` | `#1a1a1a` | Primary text |
| `--ref-neu-textdark-400` | `#383838` | Dark secondary text |
| `--ref-neu-textdark-500` | `#424242` | Icon color, dark interactive elements |
| `--ref-neu-textdark-600` | `#6d6d6d` | Secondary text, placeholder |
| `--ref-neu-textdark-700` | `#828282` | Tertiary text |
| `--ref-neu-textdark-800` | `#989898` | Metadata, file sizes, dates |
| `--ref-neu-textlight-100` | `#888888` | Light text on dark BG |
| `--ref-neu-textlight-300` | `#b4b4b4` | Disabled text |
| `--ref-neu-textlight-600` | `#ebebeb` | Inverse/light text |
| `--ref-neu-textlight-900` | `#fcfcfc` | White text on colored BG |
| `--ref-neu-bglight-900` | `#ffffff` | Base background |
| `--ref-neu-stroke-600` | `#c2c2c2` | Default border |
| `--ref-neu-stroke-700` | `#d4d4d4` | Light border |
| `--ref-neu-stroke-800` | `#e6e6e6` | Subtle border, progress track |
| `--ref-neu-stroke-900` | `#f8f8f8` | Faintest border |
| `--ref-neu-gray-a-300` | `#424242` | Icon gray |
| `--ref-sem-red-400` | `#c03221` | Error text, error icon |
| `--ref-sem-red-600` | `#f7786f` | Error progress bar |
| `--neutral-ref-palette-neutral-b50` | `#797b7f` | Mid-gray icon |
| `--neutral-ref-palette-neutral-b60` | `#919499` | File type icon |
| `--neutral-ref-palette-neutral-b96` | `#f5f5f5` | Table header bg, light surfaces |
| `--blue-ref-palette-blue-b98` | `#f2f3fa` | Secondary background, hover on tabs/dropzone |

### Semantic State Colors

| State | Background | Border | Text |
|-------|-----------|--------|------|
| Hover | `#f2f2fe` | — | — |
| Pressed | `#e5e5fd` | — | — |
| Selected | `#dedefd` | `#5959eb` | — |
| Selected + Pressed | `#dedefd` | — | — |
| Focus ring | — | 2px `rgba(89,89,235,0.3)` | — |
| Error | `#fbd8d5` | `#c03221` | `#c03221` |
| Warning | `#fef4da` | — | — |
| Info | `#d4ebfa` | — | — |

### Spacing Scale

| Token | Value |
|-------|-------|
| `--2` | 2px |
| `--4` | 4px |
| `--xs` / `--8` | 8px |
| `--s` / `--12` | 12px |
| `--16` | 16px |
| `--m` (approx) | 20px |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radi/mlg` | 8px | Cards, dropzones, dialogs |
| `--4` | 4px | Text fields, buttons, menu items |
| `--10` | 10px | Progress bars |
| `100px` | 100px | Pill/chip shapes |

### Shadows / Elevation

| Token | Value | Usage |
|-------|-------|-------|
| `sys.elevation.medium` | `0px 4px 16px rgba(23,24,25,0.2)` | Dialogs, popovers, menus |

### Icons

All icons use **Font Awesome 6 Pro** with three weight variants:
- `Font_Awesome_6_Pro:Regular` — default icons
- `Font_Awesome_6_Pro:Solid` — emphasis, error states
- `Font_Awesome_6_Pro:Light` — decorative/subtle

---

## Typography

Font family: **Inter** (all weights)

| Style | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| Display/Large | 64px | SemiBold (600) | 72px | -2px | Page titles, hero text |
| Display/Small | 48px | Regular (400) | 56px | -1px | Section headings |
| Headline/Medium | 32px | Medium (500) | 40px | -1px | Section headers |
| Title/Large | 24px | SemiBold (600) | 32px | 0 | Dialog titles |
| Title/Medium | 20px (approx) | SemiBold | 28px | 0 | Card titles, subsection |
| Body/Medium | 16px | Regular (400) | 24px | 0 | Default body text |
| Body/Small | 14px | Regular (400) | 20px | 0 | Secondary text |
| Label/Medium | 14px | Medium (500) | 20px | 0.14px–0.28px | Button labels, form labels |
| Label/Small | 12px | Medium (500) | 16px | 0.24px | Metadata, captions, tab lv1 |

### Capitalization Rules

| Context | Transform |
|---------|-----------|
| Primary buttons | UPPERCASE |
| Tab Level 1 labels | UPPERCASE / Bold 12px |
| "Browse" in upload | Capitalize |
| Page/dialog titles | Capitalize (Title Case) |
| Body copy, form labels | None |

---

## Navigation

**Component:** `NavBarUi`

### Description
Vertical sidebar navigation bar. Provides primary module-level navigation. Collapses to icon-only mode to save horizontal space.

### Variants / Props

| Property | Options | Description |
|----------|---------|-------------|
| `mode` | `Collapsed`, `Expanded` | Collapsed = icons only; Expanded = icons + labels |

### Structure

```
NavBar (56px wide collapsed / wider expanded)
├── Logo area (top)
├── Module list
│   ├── NavItem (Home, Plans, Tests, Resources, Executions, Reports, TestCloud, Admin)
│   └── Each item: 40×40px icon area
└── User/settings area (bottom)
```

### Design Specs

- Background: `#27277d` (dark navy)
- Module item size: 40×40px
- Active state background: `#5959eb`, border-radius 8px
- Icon color active: white
- Icon color inactive: subdued (semi-transparent white or gray)

### Accessibility

- **Role**: `navigation`
- **Keyboard**: Tab to navigate, Enter to activate
- **Screen reader**: Each item announced with module name + "navigation link"

---

## Tab

**Component:** `Tab LV1` / `Tab LV2`

### Description
Two-tier tab system: LV1 for top-level section navigation (underline style), LV2 for sub-section or filter tabs (pill/segment style).

### Variants

| Variant | Style | Use When |
|---------|-------|----------|
| LV1 | Underline indicator, uppercase bold 12px | Top-level section navigation |
| LV2 | Pill/segment container with white active pill | Sub-section filters, category toggles |

### Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `level` | `LV1`, `LV2` | `LV1` | Visual hierarchy level |
| `position` | `Left`, `Center`, `Right`, `Full-width` | `Left` | Tab container alignment |
| `state` | `Active`, `Inactive` | `Inactive` | Active/selected state |

### States

| State | LV1 Visual | LV2 Visual |
|-------|-----------|-----------|
| Active | `#5959eb` underline, bold text | White pill on `#f2f3fa` background |
| Inactive | `#888888` text, no underline | Transparent, gray text on `#f2f3fa` |
| Hover | Text darkens slightly | Background tints |

### Design Specs

- **LV1**: Font 12px, uppercase, Bold. Active color `#5959eb`. Inactive color `#888888`.
- **LV2**: Container bg `#f2f3fa`. Active pill bg `white`. Height 32px.

---

## Breadcrumbs

**Component:** `Breadcrumbs`

### Description
Shows the current page location within a navigation hierarchy. Supports up to 4 visible items. Truncated version collapses middle items into an ellipsis.

### Variants

| Variant | Description |
|---------|-------------|
| Default | Shows all items in full |
| Truncated | Middle items collapsed to `...` icon button |

### Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `type` | `Default`, `Truncated` | `Default` | Whether middle items are collapsed |
| `items` | Array | — | Max 4 visible items |

### Design Specs

- Separator: chevron-right icon
- Active (last) item: Bold weight, `#1a1a1a`
- Inactive items: Medium weight, `#6d6d6d`
- Truncated item: Ellipsis icon button (`...`)

### Accessibility

- **Role**: `nav` with `aria-label="Breadcrumb"`
- Current page: `aria-current="page"`
- **Keyboard**: Tab between items, Enter to navigate

---

## Menu Items

**Components:** `ListItem`, `NestedItem`

### Description
Reusable list item for menus, dropdowns, and sidebars. Supports flat and nested (indented) layouts.

### Variants

| Variant | Description |
|---------|-------------|
| ListItem | Flat list item |
| NestedItem | Indented child item (pl-[36px]) |

### States

| State | Background | Text |
|-------|-----------|------|
| Enabled | Transparent | `#1a1a1a` |
| Hovered | `#f2f2fe` | `#1a1a1a` |
| Pressed | `#e5e5fd` | `#1a1a1a` |
| Selected | `#dedefd` | `#5959eb` |
| Selected + Pressed | `#dedefd` with darker bg | `#5959eb` |
| Disabled | Transparent | `#b4b4b4` |

### Design Specs

- Height: 32px (default), 40px (with sublabel)
- Padding: 8px horizontal
- Leading icon: optional 16px
- Trailing content: optional (icon, badge, tag)
- Nested indent: `pl-[36px]`

---

## Context Menu

**Component:** Context Menu

### Description
Floating menu triggered by right-click or icon button. Contains list of actions for the current element.

### Item Types

| Type | Description |
|------|-------------|
| Text | Plain text action |
| Tag | Action with status tag indicator |

### States (per item)

Enabled / Hovered / Pressed / Selected / Disabled / No options

### Design Specs

- Background: white
- Shadow: `0px 4px 16px rgba(23,24,25,0.2)`
- Border-radius: 4px
- Item height: 32px
- Separator: 1px `#e6e6e6` divider between groups

---

## Button

**Component:** Button

### Description
Primary interactive element. Available in multiple groups, types, sizes, and widths.

### Groups

| Group | Description |
|-------|-------------|
| Primary | Filled background — main actions |
| Secondary | Outlined/bordered — secondary actions |
| No Border | Ghost/text only — tertiary actions |

### Types

| Type | Primary | Secondary | No Border |
|------|---------|-----------|-----------|
| Positive | Blue filled | Blue outlined | Blue text |
| Negative | Red filled | Red outlined | Red text |
| Neutral | Gray filled | Gray outlined | Gray text |

### Sizes

| Size | Height | Font |
|------|--------|------|
| Small | 24px | 12px, Medium |
| Default | 32px | 14px, Medium |
| Large | 40px | 14px, Medium |

### Width

| Width | Description |
|-------|-------------|
| Hug | Wraps content (default) |
| Min 70px | Minimum width enforced |
| Fixed | Explicit width |

### States

Default → Hover → Pressed → Focused → Disabled → Loading

### Button Variants

| Variant | Description |
|---------|-------------|
| Button | Standard single action |
| Dropdown Button | Opens a dropdown menu |
| Split Button | Action + dropdown arrow |
| Button Group | 2-3 buttons joined horizontally |
| Button Set | Spaced group of buttons |

### Design Specs

- Label: UPPERCASE
- Border-radius: 4px
- Focus ring: 2px `rgba(89,89,235,0.3)` offset

### Accessibility

- **Role**: `button`
- **Keyboard**: Tab to focus, Enter/Space to activate
- Disabled: `aria-disabled="true"`
- Loading: `aria-busy="true"`, spinner replaces label

---

## Link Button

**Component:** `LinkButton`

### Description
Inline clickable text that navigates or triggers an action. Two visual treatments.

### Variants

| Variant | Color | Decoration | Use When |
|---------|-------|-----------|----------|
| Highlight | `#4545bf` | Underline | Links that should stand out visually |
| NoHighlight | Inherits context color | None | Inline links blending with text |

### States

| State | Visual |
|-------|--------|
| Default | `#4545bf`, underline (Highlight) |
| Hover | Darker blue, underline |
| Visited | `#313193` |
| Focused | 2px `#a9a9f7` outline border |

### Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `variant` | `Highlight`, `NoHighlight` | `Highlight` | Visual style |
| `external` | boolean | false | Shows external link icon |

---

## Text Field

**Component:** `TextField`

### Description
Single-line text input. Width 360px by default.

### Variants (28 symbol variants)

Combines: Error × Sensitive × TextConfig × State

### States

| State | Border | Background |
|-------|--------|-----------|
| Enabled | `#c2c2c2` (1px) | white |
| Hovered | `#888888` (1px) | white |
| Focused | `#5959eb` (1px) + 2px focus ring `rgba(89,89,235,0.3)` | white |
| Disabled | `#e6e6e6` | `#f5f5f5` |
| Error | `#c03221` (1px) | white |

### Props

| Property | Type | Description |
|----------|------|-------------|
| `label` | string | Field label (top) |
| `placeholder` | string | Placeholder text |
| `helperText` | string | Helper or error text (bottom) |
| `leadingIcon` | boolean | Optional leading icon |
| `prefix` | string | Optional prefix text |
| `suffix` | string | Optional suffix text |
| `infoIcon` | boolean | Info icon next to label |
| `error` | boolean | Error state |
| `disabled` | boolean | Disabled state |
| `sensitive` | boolean | Password/sensitive field |

### Design Specs

- Width: 360px
- Height: 32px (input container)
- Label height: 16px (12px, medium)
- Total component height: 72px (label + input + helper)
- Border-radius: 4px

---

## Selection (Select)

**Component:** Select / Dropdown

### Description
Single-select dropdown with optional label, helper text, leading icon, and prefix. Chevron indicates open/closed state.

### States

| State | Indicator |
|-------|-----------|
| Enabled (closed) | Chevron-down |
| Focused/Open | Chevron-up, `#5959eb` border + focus ring |
| Hovered | `#888888` border |
| Disabled | Muted border + text |
| Error | `#c03221` border |

### Props

| Property | Type | Description |
|----------|------|-------------|
| `label` | string | Field label |
| `placeholder` | string | Placeholder text |
| `value` | string | Selected value |
| `helperText` | string | Helper or error text |
| `leadingIcon` | boolean | Optional leading icon |
| `prefix` | string | Optional prefix inside input |
| `infoIcon` | boolean | Info icon next to label |
| `error` | boolean | Error state |
| `disabled` | boolean | Disabled state |

### Design Specs

- Height: 32px
- Border-radius: 4px
- Focus ring: 2px `rgba(89,89,235,0.3)`
- Chevron icon: Regular, `#6d6d6d`

---

## Text Area

**Component:** TextArea

### Description
Multi-line text input. Supports resize handle and character counter.

### States

Enabled / Hovered / Focused / Disabled × Placeholder / Value × Error / No-error

| State | Border |
|-------|--------|
| Enabled | `#c2c2c2` |
| Hovered | `#888888` |
| Focused | `#5959eb` + 2px focus ring |
| Disabled | `#e6e6e6` |
| Error | `#c03221` |

### Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `label` | string | — | Field label |
| `placeholder` | string | — | Placeholder text |
| `helperText` | string | — | Helper or error message |
| `characterCount` | boolean | false | Show character counter |
| `rows` | number | 3 | Default visible rows |
| `disabled` | boolean | false | Disabled state |
| `error` | boolean | false | Error state |

### Design Specs

- Resize handle: bottom-right corner icon
- Error border: `#c03221`
- Same label/helper text pattern as Text Field

---

## Checkbox

**Component:** Checkbox

### Description
Binary selection control. Two sizes, three check types, multiple interactive states.

### Sizes

| Size | Dimensions |
|------|-----------|
| Small | 16×16px |
| Medium | 24×24px |

### Types

| Type | Icon |
|------|------|
| Unchecked | Empty box |
| Checked | Checkmark (FA icon) |
| Indeterminate | Dash / minus (FA icon) |

### States

Enabled / Hovered / Pressed / Focused / Disabled

| State | Fill | Border |
|-------|------|--------|
| Enabled (unchecked) | White | `#c2c2c2` |
| Enabled (checked) | `#5959eb` | `#5959eb` |
| Focused | Focus ring `rgba(89,89,235,0.3)` | — |
| Disabled | `#f5f5f5` | `#e6e6e6` |

### Accessibility

- **Role**: `checkbox`
- **Keyboard**: Space to toggle
- `aria-checked`: `true` / `false` / `mixed` (indeterminate)

---

## Radio Button

**Component:** Radio Button

### Description
Single-selection within a group. 16px size.

### States

Enabled / Hovered / Pressed / Focused / Disabled × Unchecked / Checked

### Design Specs

- Size: 16×16px
- Checked inner dot: `#5959eb`
- Focus ring: 2px `rgba(89,89,235,0.3)` outline
- Disabled: muted fill, `#e6e6e6` border

### Accessibility

- **Role**: `radio` within `radiogroup`
- **Keyboard**: Arrow keys to move between options
- `aria-checked`: `true` / `false`

---

## Switch

**Component:** Switch / Toggle

### Description
On/off toggle control. Two sizes with icon indicator in thumb when on.

### Sizes

| Size | Dimensions |
|------|-----------|
| Medium | 32×20px |
| Small | 24×14px |

### States

Enabled / Hovered / Pressed / Focused / Disabled × Unchecked / Checked

| State | Track Fill (On) | Thumb |
|-------|----------------|-------|
| Checked | `#5959eb` | White + check icon |
| Unchecked | `#c2c2c2` | White |
| Focused | Focus ring `rgba(89,89,235,0.3)` | — |
| Disabled | `#e6e6e6` | White (muted) |

### Accessibility

- **Role**: `switch`
- **Keyboard**: Space to toggle
- `aria-checked`: `true` / `false`

---

## Date Picker

**Component:** Date Picker / Calendar

### Description
Input field + calendar popover for selecting dates. Supports single date and date range selection.

### Structure

```
DatePicker
├── Input field (with calendar icon)
├── Calendar popover
│   ├── Header (month/year navigation)
│   ├── Day grid (7 columns)
│   └── Footer (optional actions)
```

### States

- Default (closed input)
- Focused (open calendar)
- Date selected
- Date range selected (start, in-range, end)
- Disabled dates
- Disabled field

### Design Specs

- Input: same styles as Text Field (32px height, 4px radius)
- Calendar trigger icon: FA `calendar` (Regular)
- Selected date: `#5959eb` fill, white text
- Today: outlined in `#5959eb`
- Range: `#f2f3fa` background for in-range dates

---

## Time Picker

**Component:** Time Picker

### Description
Input field for time entry. Supports 12-hour and 24-hour formats.

### Structure

```
TimePicker
├── Time Field input
│   ├── Hour segment
│   ├── Minute segment
│   └── AM/PM toggle (12hr mode)
└── Optional clock popover / scroll menu
```

### Variants (12 symbol variants)

Combines: Error / No-error × Placeholder / Value × State

### States

Same as Text Field: Enabled / Hovered / Focused / Disabled / Error

---

## Upload Document

**Component:** SingleUpload, MultipleUpload, DragDropUpload

### Description
File upload interface. Supports single and multiple file uploads with drag-and-drop or browse-click interaction.

### Upload Modes

| Mode | Description |
|------|-------------|
| SingleUpload | One file at a time |
| MultipleUpload | Multiple files with upload list |

### States

| State | Description |
|-------|-------------|
| Not Uploaded | Empty drag-drop zone |
| Uploading | Progress bar visible (20% shown) |
| Uploaded | File listed with download + delete buttons |
| Error_File Size Limit | Red helper text below zone |
| Error_Wrong Format | Red helper text below zone |
| Error_Connection | Red progress bar + red error text |

### DragDropUpload States

| State | Visual |
|-------|--------|
| Enabled | White bg, `#c2c2c2` dashed border |
| Hovered | `#f2f3fa` bg, `#5959eb` dashed border |
| Disabled | White bg, muted text |

### Design Specs

- Width: 480px
- Border: 1px dashed, radius 8px
- Icon: `cloud-arrow-up` FA Regular, `#797b7f`
- Browse link: `#5959eb`, Capitalize
- File list border: 1px solid `#c2c2c2`, radius 4px
- File counter header: `#f5f5f5` bg, 12px Medium
- Progress bar track: `#e6e6e6`, fill `#5959eb`
- Error progress bar: `#f7786f`

### File Types Supported

Icons shown for: PDF, CSV, XLS, IMG (via FileType component)

### Item Actions (per file)

- Download icon (`download` FA Regular) — visible when uploaded
- Delete icon (`trash` FA Regular) — always visible
- Retry icon (`arrows-rotate` FA Regular) — visible when uploading/error

### Error Messages

- File size: "Exceeded file size limit. Please upload again."
- Wrong format: "Wrong file format. Please upload again."
- Connection: "Failed connection. Please try again."

---

## Pagination

**Component:** Pagination

### Description
Navigate through pages of content. Previous/Next buttons + numbered page items.

### Item Types

| Type | Description |
|------|-------------|
| Number | Page number button |
| Previous | ← Previous page |
| Next | Next page → |

### States

| State | Visual |
|-------|--------|
| Default | White bg, no border |
| Hovered | `#f2f2fe` bg |
| Selected | `#dedefd` bg, `#5959eb` border |
| Disabled | Muted, not interactive |

### Design Specs

- Item size: 32×32px
- Border-radius: 4px
- Selected: 1px `#5959eb` border + `#dedefd` fill

---

## Data Table

**Component:** Data Table

### Description
Tabular data display with sortable headers and multiple cell types.

### Header Types

| Type | Description |
|------|-------------|
| No Sort | Static column header |
| Sorting Up | Ascending sort active |
| Sorting Down | Descending sort active |

### Cell States

Enabled / Hovered / Selected × Focus / No Focus × Border / No Border

### Column Types

| Type | Description |
|------|-------------|
| Text | Plain text |
| Date | Formatted date |
| Chip | Status chip |
| Avatar | User avatar |
| Avatar Group | Multiple avatars (stacked) |
| Action | Action buttons/icons |
| Expand-Collapse | Row expansion toggle |
| Comparable | Comparison/delta display |

### Design Specs

- Header: `#f5f5f5` bg, 12px Medium, uppercase possible
- Row hover: `#f2f2fe`
- Row selected: `#dedefd`
- Cell border: 1px `#e6e6e6`
- Checkbox column: optional, leftmost

---

## Treeview

**Component:** TreeView

### Description
Hierarchical data display with expand/collapse nodes. Used for file systems, test suites, nested categories.

### Item Types

| Type | Description |
|------|-------------|
| Branch | Has children, expandable/collapsible |
| Leaf | No children, terminal node |

### Item Anatomy

```
TreeItem
├── Expand/Collapse icon (12px, only on Branch)
├── Checkbox (optional)
├── Item Icon (optional)
└── Label
```

### States (per item)

Default / Hover / Selected / Disabled × Focus / No Focus

### Design Specs

- Expand/collapse icon: 12px
- Indent per level: 16px
- Item height: 24–32px
- Hover: `#f2f2fe`
- Selected: `#dedefd` with `#5959eb` left border

---

## Accordion

**Component:** Accordion

### Description
Expandable/collapsible content sections. Two hierarchy levels for nested content.

### Variants

| Variant | Description |
|---------|-------------|
| `o.Accordion/Lv1` | Top-level section with expand/collapse |
| `o.Accordion/Lv2` | Sub-section within Lv1 (smaller header) |
| `o.Accordion/Lv1OnlyOneExpanded` | Only one item expanded at a time |
| `o.Accordion/WrapperOnlyOneExpanded` | Wrapper enforcing single-expand behavior |

### States

| State | Description |
|-------|-------------|
| Expand=No | Collapsed — shows header only |
| Expand=Yes | Expanded — shows header + content |

### Design Specs

- Width: 748px (default)
- Lv1 header height: 40px (collapsed), 54px+ (expanded)
- Lv2 header height: 28px (collapsed)
- Padding: 16px horizontal
- Expand icon: `chevron-down` / `chevron-up`, right-aligned
- Context variants: Default / AI

### Spacing

- Inner spacing top/bottom: 16px
- Between content items: 8px

---

## Card

**Component:** Card

### Description
Container for related content. Can be non-actionable (with internal buttons) or directly actionable (card itself is clickable). Do not mix both patterns.

### Types

| Type | Visual | Use When |
|------|--------|----------|
| Filled | Solid background (light gray) | Primary content, emphasis, CTAs |
| Outlined | White bg with border | Secondary content, less prominent info |

### Usage Rule
> A card can be a non-actionable container that holds actions like buttons and links, **OR** it can be directly actionable without any buttons or links. An action shouldn't be placed on an actionable surface (no stacking).

### States

| State | Description |
|-------|-------------|
| None/Disable | No interaction, default appearance |
| Enabled | Neutral default |
| Hovered | Subtle lift/color change |
| Focused | Focus ring visible |
| Pressed | Compressed visual feedback |
| Disable | Muted, non-interactive |

### Design Specs

- Default width: 362px
- Border-radius: 8px
- Filled bg: `#f2f3fa` (secondary bg)
- Outlined: White bg + 1px `#e6e6e6` border
- Hover shadow: subtle elevation
- Padding: 16px

---

## Snackbar

**Component:** Snackbar / Toast

### Description
Temporary, non-blocking notification appearing at top-right below the toolbar. Stacks up to 4 at a time.

### Types

| Type | Icon | Timeout |
|------|------|---------|
| Success | `circle-check` green | 2 seconds |
| Info | `info-circle` blue | 2 seconds |
| Error | `circle-exclamation` red | No timeout (manual dismiss) |

### Structure

```
Snackbar
├── Icon (type indicator)
├── Content
│   ├── Header (title)
│   └── Description (max 2 lines)
├── Action Button (optional text link)
└── Close Button (×)
```

### Design Specs

- Width: 500px fixed
- Max 2 lines of text
- Max 4 stacked
- Position: Top-right, below toolbar
- Border-radius: 8px
- Shadow: `0px 4px 16px rgba(23,24,25,0.2)`

---

## Inline Message

**Component:** Inline Message

### Description
In-context feedback message placed near the relevant form element or content area. Does not overlay or block.

### Types

| Type | Background | Icon | Use When |
|------|-----------|------|----------|
| Error | `#fbd8d5` | `circle-exclamation` (Solid, `#c03221`) | Form/action failed |
| Alert/Warning | `#fef4da` | `triangle-exclamation` | Cautionary info |
| Informational | `#d4ebfa` | `info-circle` | Neutral guidance |

### Structure

```
InlineMessage
├── Icon (left, 16px)
├── Message text
├── Action button (optional)
└── Dismiss button (optional ×)
```

### Design Specs

- Width: 411px
- Border-radius: 4px
- Padding: 8px 12px
- Font: 14px Regular, `#1a1a1a`

---

## Dialog

**Component:** Dialog / Modal

### Description
Overlay panel that interrupts the user flow for focused tasks or confirmations.

### Sizes

| Size | Width |
|------|-------|
| S | 400px |
| M | 700px |
| L | 1408px |

### Types

| Type | Description |
|------|-------------|
| Default | Standard task dialog |
| Alert | Confirmation / destructive action dialog |

### Width Behavior

| Mode | Description |
|------|-------------|
| Fixed | Exact width enforced |
| Wrap | Width adapts to content |

### Structure

```
Dialog
├── Header (sticky)
│   ├── Title
│   └── Close button (×)
├── Body (scrollable)
│   └── [swappable content slot]
└── Footer (sticky)
    └── Button group (primary + secondary actions)
```

### Design Specs

- Backdrop: `rgba(0,0,0,0.5)` overlay
- Dialog bg: white
- Shadow: `0px 4px 16px rgba(23,24,25,0.2)`
- Border-radius: 8px
- Header height: 40px
- Footer height: 68px
- Header + Footer: sticky during scroll
- Title font: 16px SemiBold

### Accessibility

- **Role**: `dialog`
- `aria-modal`: `true`
- `aria-labelledby`: references title
- **Keyboard**: Tab trapped inside, Esc to close
- Focus moves to dialog on open, returns to trigger on close

---

## Popover

**Component:** `o.Popover`

### Description
Small overlay panel for contextual info or input. Not a dialog — doesn't interrupt user flow. Always closeable by clicking outside.

### Variants

| Variant | Description |
|---------|-------------|
| With header + close button | Title bar + × dismiss |
| With header, no close button | Title bar, no dismiss button |
| Without header | Content only, no title |

### Available Positions

Bottom-left / Bottom-center / Bottom-right / Top-left / Top-center / Top-right

### Structure

```
Popover
├── Header (optional)
│   ├── Title (14px SemiBold)
│   └── Close button (× icon)
└── Content Slot
    └── [custom content]
```

### Design Specs

- Width: 360px (standard) or 210px (compact)
- Background: white
- Border: 1px `#e6e6e6`
- Border-radius: 8px
- Shadow: `0px 4px 16px rgba(23,24,25,0.2)`
- Padding: 8px top, 12px bottom, 12px horizontal
- Gap between sections: 8px

### Behavior

- Triggered by button click
- Dismissed by: close button or clicking outside
- Scrollable content if needed
- Does not trap keyboard focus (unlike dialog)

---

## Chip

**Component:** Chip (m.Chip)

### Description
Status label / badge used to display state, category, or filterable attribute. Not interactive by default; can have click behavior.

### Variants

| Variant | Description |
|---------|-------------|
| Filled | Solid colored background |

### Type × Color System

**Semantic (status-driven):**
- Green (success/active)
- Blue (informational)
- Red (error/critical)
- Yellow (warning)
- Gray (neutral)

**Categorical (data-driven, no semantic meaning):**
- Green / Blue / Red / Yellow / Gray

### Props

| Property | Type | Description |
|----------|------|-------------|
| `variant` | `Filled` | Visual style |
| `type` | `Semantic`, `Categorical` | Color system |
| `color` | Green/Blue/Red/Yellow/Gray | Color choice |
| `state` | Enabled/Disabled | Interactivity |

### Design Specs

- Height: 24px
- Padding: 4px 8px
- Border-radius: 100px (pill)
- Font: 12px Medium
- Filled: colored bg + matching darker text

---

## Tag

**Component:** `m.Tag`

### Description
Compact label used to show attributes, statuses, or filters. Supports leading icon and dismiss button. Can be interactive (clickable) or static.

### Modes

| Mode | Description |
|------|-------------|
| Non-Interactive | Static label, no hover/click |
| Interactive | Clickable with hover/focus/press states |

### Props

| Property | Options | Description |
|----------|---------|-------------|
| `state` | None / Enabled / Hovered / Focused / Pressed / Disabled | Interaction state |
| `color` | Grey / Green / Blue / Red / Orange / Primary / Purple / Yellow | Color variant |
| `type` | Semantic / Semantic-solid / Categorical | Color style system |
| `leadingIcon` | Yes / No | Optional icon before label |
| `dismissable` | Yes / No | Optional × dismiss button |

### Type System

| Type | Visual |
|------|--------|
| Semantic | Light tinted background, colored text |
| Semantic-solid | Solid colored background, white/dark text |
| Categorical | Multi-color palette, data categorization |

### Design Specs

- Height: 20px
- Padding: 2px 6px
- Border-radius: 100px (pill)
- Font: 12px Medium
- Non-interactive state (`None`): Width 59px
- Interactive state: Width 73px (includes icon/dismiss space)

### States (Interactive)

| State | Visual |
|-------|--------|
| Enabled | Default fill + text |
| Hovered | Slightly darker background |
| Focused | Focus ring `rgba(89,89,235,0.3)` |
| Pressed | Pressed tint |
| Disabled | Muted opacity |

### Tooltip on Truncation

If tag text is truncated, show tooltip on hover revealing full text.

---

## Badge

**Component:** `m.Badge`

### Description
Small indicator attached to other UI elements. Shows count, status dot, or icon badge.

### Types

| Type | Size | Description |
|------|------|-------------|
| Dot | 12×12px | Minimal status indicator |
| Normal (rounded) | 32×16px | Numeric count (rounded) |
| Rectangle | 32×16px | Numeric count (square corners) |
| Icon | 16×16px | Icon badge |

### Contexts (Semantic meaning)

| Context | Use When |
|---------|----------|
| Neutral | No specific semantic |
| New or Updated | Content has changed |
| (With Blue BG) New or Updated | Same, on blue/dark background |
| Successful | Task completed successfully |
| Warning | Needs attention |
| Critical | Error or urgent |

### States

None / Enable / Hover / Focused / Pressed / Disabled

### Design Specs

- Dot: 12px circle, color varies by context
- Normal/Rectangle: 32×16px, 12px Medium text
- Font: 12px Medium
- Icon variant: 16px, uses FA icon

### Usage Contexts

- Navigation icons (top-right dot)
- Toolbar items (numeric count)
- Agent mode tools (icon badge)
- Menu items (count indicator)

---

## Avatar

**Component:** Avatar

### Description
Visual representation of a user or entity. Shows photo, initials, or default icon.

### Types

| Type | Description |
|------|-------------|
| Image | User photo |
| Initials | Two-letter monogram |
| Icon | Default user icon |

### Sizes

Multiple sizes (S, M, L, XL) — exact px determined by context.

### Group Variant

Avatar group: Multiple avatars stacked with overlap (used in data table cells, shared items).

### States

Enabled / Hovered (shows overlay with icon)

### Design Specs

- Shape: Circle
- Image hover: `rgba(66,66,66,0.6)` backdrop + white magnify icon
- Border: 2px white border when in group stacks
- Initials font: Medium weight, white on colored bg

---

## Data Value

**Component:** Data Value

### Description
Read-only display of a labeled value or metric. Used in detail panels, dashboards, and summary cards.

### Structure

```
DataValue
├── Label (12px, medium, gray)
└── Value (16–20px, semibold, dark)
```

### Variants

Supports inline (label left, value right) and stacked (label top, value bottom) layouts.

---

## Skeleton Loading

**Component:** Skeleton Loading

### Description
Placeholder animation shown while content is loading. Maintains layout shape before data arrives.

### Variants

| Variant | Description | Figma name |
|---------|-------------|------------|
| Text | Rounded rectangle for text lines | `.a.Skeleton/Text` |
| Circle | Circle for avatars | `.a.Skeleton/Circular` |
| Rectangle | Sharp-cornered block | `.a.Skeleton/Rectangle` |
| Rounded | Rounded corners block | `.a.Skeleton/Rounded` |

### Animation

- Type: **Pulsate** (fade in/out loop)
- Color: `#f1f1f1` (light gray)
- Reference: MUI Skeleton component pattern

### Templates

Pre-built skeleton layouts:

| Template | Description |
|----------|-------------|
| Data table | Rows with circular avatar + text columns |
| Statistic widget | Small chart skeleton |
| Pie widget | Circular chart skeleton |
| Bar widget | Bar chart skeleton |
| Bar + Line widget | Combined chart skeleton |
| Line widget | Line chart skeleton |
| Advanced Statistic (table) | Tabular stats skeleton |
| Big Number widget | Large number display skeleton |
| Rounded widget | General rounded container |

### Usage Notes

- Width and height of skeleton shapes are decided by the designer, case by case
- Use fade effect (gradient property) for dynamically tall content (vertical scroll)
- Superset Widget skeletons: with metadata vs. no metadata variants available

### Design Specs

- Background: `#f1f1f1`
- Text skeleton: border-radius 4px
- Rounded skeleton: border-radius 4px
- Circle skeleton: 50% border-radius
- Rectangle: 0 border-radius
- Spinner (loading indicator): used in widget center, 16×16px

---

## Divider

**Component:** Divider

### Description
Horizontal or vertical line used to separate content sections.

### Variants

| Variant | Description |
|---------|-------------|
| Horizontal | Full-width horizontal line |
| Vertical | Inline vertical separator |

### Design Specs

- Color: `#e6e6e6` (ref.neu.stroke.800) — standard
- Weight: 1px
- Margin: determined by parent layout context
- Used between: breadcrumb area and content, menu sections, list items

---

## Component Hierarchy Reference

```
Atoms (base primitives)
├── Icon
├── Avatar
├── Badge
├── Tag
├── Chip
├── Typography (text styles)
└── Divider

Molecules (composed of atoms)
├── Button
├── Link Button
├── Checkbox
├── Radio Button
├── Switch
├── Text Field
├── Selection (Select)
├── Text Area
├── Menu Item
├── Breadcrumb Item
└── Data Value

Organisms (complex, composed of molecules)
├── Navigation
├── Tab
├── Breadcrumbs
├── Context Menu
├── Pagination
├── Accordion
├── Card
├── Snackbar
├── Inline Message
├── Dialog
├── Popover
├── Date Picker
├── Time Picker
├── Upload Document
├── Data Table
├── Treeview
└── Skeleton Loading
```

---

## Do's and Don'ts

### Buttons
| ✅ Do | ❌ Don't |
|------|---------|
| Use Primary for the main CTA per screen | Use multiple Primary buttons on one view |
| Keep labels concise and action-oriented | Use vague labels like "Click here" |
| Use Disabled state to prevent interaction | Hide buttons when they can't be used |

### Cards
| ✅ Do | ❌ Don't |
|------|---------|
| Use Filled cards for primary/emphasis content | Mix actionable elements inside clickable cards |
| Use Outlined cards for secondary, lighter content | Put buttons inside a card that is itself clickable |
| Keep card content focused and scannable | Overload a card with too many actions |

### Tags & Chips
| ✅ Do | ❌ Don't |
|------|---------|
| Use Semantic type for status-driven info | Use Categorical colors with semantic meaning |
| Truncate long labels and show tooltip on hover | Let tags overflow their container |
| Show tooltip when text is truncated | Assume truncated labels are readable |

### Forms
| ✅ Do | ❌ Don't |
|------|---------|
| Always show helper text for error messages | Show error without explanation |
| Use labels for all inputs | Rely only on placeholder text |
| Group related fields logically | Mix unrelated fields without dividers |

### Dialogs & Popovers
| ✅ Do | ❌ Don't |
|------|---------|
| Use Dialog for tasks that require user attention | Use Dialog for simple notifications (use Snackbar) |
| Use Popover for contextual info near an element | Use Popover as a full replacement for a dialog |
| Always provide a way to close | Create dialogs without dismiss option |

---

*End of Design System V3 Documentation*
