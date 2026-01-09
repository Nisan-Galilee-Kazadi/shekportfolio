# Implementation Plan: Fix Theme Persistence and Scroll Issues

## 1. Theme Logic Overhaul
- **App.jsx**: Update the `useEffect` to manage the `dark` class exclusively on `document.documentElement`.
- **index.css**: Remove manual `body.dark` overrides and rely on Tailwind's `dark:` shorthand within `App.jsx` and components. This prevents specificity issues.

## 2. Horizontal Scroll Mitigation
- **index.css**: Apply `overflow-x-hidden` and `width: 100%` to `html`, `body`, and `#root`.
- **Header.jsx / MobileNavigation.jsx**: Ensure `w-full` is used correctly with `left-0`. Remove `right-0` to avoid potential calculation errors that push width beyond 100%.

## 3. Component Color Fixes
- **General**: Scan components for hardcoded background/text colors that don't have a `dark:` equivalent.

## 4. Verification
- Manual check of the `index.html` structure to ensure no nested elements are forcing a width.
