# QED-AI public visual system

The public website uses the same cool palette as the current Studio and public platform. [`assets/theme.css`](../assets/theme.css) owns the color and font tokens. [`assets/styles.css`](../assets/styles.css) imports it and supplies the shared page shell. Every current page loads that stylesheet, including the tools catalog and glossary.

## For every new or revised page

- Load `assets/styles.css` with the correct relative path. Reuse the shared header, navigation, footer, cards, and typography where they fit.
- Use `--paper`, `--paper-deep`, `--white`, `--ink`, `--ink-soft`, `--muted`, and `--line` for ordinary surfaces and text.
- Use `--surface-deep` for dark panels, `--accent` and `--accent-hover` for actions, and `--accent-soft` or `--accent-bright` for emphasis. Use `--pending` and `--pending-soft` for incomplete states; use `--success` and `--success-soft` for completed states.
- Keep color meaning supported by text, shape, or line style. The glossary map distinguishes tentative links with dashed lines and labels, even when colors are similar.
- The old orange, gold, tan, and forest palette is retired for general page styling. The `--forest`, `--green`, and `--coral` names in `theme.css` are compatibility aliases for older selectors, not design choices for new code.
- Keep task text readable, keyboard focus visible, and layouts usable on narrow screens.

Run `node scripts/check-visual-system.mjs` before publishing. It checks that public pages load the shared stylesheet and that retired warm colors have not returned. The separate signing room uses its own `app/theme.css`, aligned to these core values.
