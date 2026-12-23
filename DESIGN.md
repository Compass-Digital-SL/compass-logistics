# Design

**Direction.** Global movement, industrial precision. The page borrows from the things cargo travels with: container walls, waybills, transit diagrams and route maps.

## Signature

The tracking tool is the side of a shipping container, with rails, corrugation and corner castings. When a container number is read, its last digit is boxed, as it is painted on real containers. This is the one loud moment on the page. Do not reuse the corrugation elsewhere.

## Recurring devices

- **The route line.** Orange, with 45° bends, square ends and round stops. It appears in the hero, service drawings, process, map and header progress bar. It always means movement from one place to another, so never use it as a divider.
- **The sheet.** The quote form is a grid of boxed cells that share their rules, like an air waybill.
- **The bays.** Industries stand side by side like containers seen end-on, and one opens at a time.

## Colour

| Token | Hex | Use |
|---|---|---|
| midnight | `#101D2D` | Header, plates, map, footer, text |
| orange | `#FF6B35` | Main actions, the route line, the container |
| silver | `#C9D1D9` | About, quiet panels, secondary text on dark |
| paper | `#F4F5F2` | Page ground |
| graphite | `#252C33` | Reasons section |
| slate | `#718096` | Map land, empty values |

Text on orange is always midnight (6:1). Orange text appears only on dark grounds: on paper it fails contrast. Slate is too light for small text on paper, so `--slate-ink` (`#46535F`) does that job.

## Type

- **Sofia Sans Extra Condensed**, 800, uppercase: headlines and panel titles.
- **Sofia Sans**: everything people read or fill in.
- **Martian Mono**: codes, references and short data labels only.

All self-hosted under the SIL Open Font License.

## Motion

One-time and short: the hero marker sails its route, map routes draw when chosen, the process line extends on scroll, and the team photo slides open. Nothing loops. Everything stops under `prefers-reduced-motion`, and content never waits on an animation to be visible.

## Copy rules

No invented figures, offices, clients, certifications or delivery promises. Example routes are labelled as illustrative wherever they appear. Anything not connected says so.

## Breakpoints

1100px menu button, 992px single column, 768px mobile hero, 576px stacked form.
