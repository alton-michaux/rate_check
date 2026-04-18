# Roadmap

Track of what's been shipped, what needs fixing, and what's planned.

---

## Bugs

_No known bugs._

---

## Tweaks

- [ ] Debounce search input (currently fires on every keystroke)
- [ ] Add smooth open/close animation to the compare tray on mobile
- [ ] Show a "tie" indicator in the comparison table when multiple cards share the best value
- [ ] Improve best-value highlighting logic beyond fee=None (e.g. numerically compare APR ranges)
- [ ] Add a card count badge to the compare tray when it's collapsed

---

## Features

- [ ] **Catalog filtering & sorting** — filter by annual fee, network, credit score tier; sort by APR or rewards rate
- [ ] **"Find my card" wizard** — ask the user what they care about (travel, cashback, no fee, rebuilding credit) and surface the best matches
- [ ] **Saved comparisons** — store named comparisons in localStorage so users can return to them
- [ ] **Card detail page** — full breakdown for a single card at `/cards/[id]`
- [ ] **Apply button** — link out to the card's application page (affiliate or direct)
- [ ] **Live card data API** — replace seeded dataset with a third-party data source
- [ ] **Dark mode toggle** — manual override in addition to system preference
- [ ] **Share comparison URL** — encode selected card IDs in the URL so comparisons are shareable
