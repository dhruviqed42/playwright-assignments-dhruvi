# Assignment 11 – BEFORE (no POM)

`rawTests.spec.js` contains three tests written **without** Page Objects.

Problems this approach demonstrates (intentional – they get fixed in `after/`):

| Problem | Location |
|---|---|
| `#username`, `#password`, `button[type="submit"]` duplicated in every test | Tests 1 & 2 |
| Navigation (`page.goto('/login')`) repeated | Tests 1 & 2 |
| No reusable `login()` action – the WHAT is buried in HOW | Tests 1 & 2 |
| Inline locator string for `#start button`, `#finish` | Test 3 |

Convert these to POM in `after/` – see `pages/assignment11/after/`.
