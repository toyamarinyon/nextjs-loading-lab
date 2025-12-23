# 7) When to use this pattern (and pitfalls)

## Purpose
- Prevent misuse and provide guardrails.

## Bridge
- Previous: how to implement.
- Next: summarize the core lesson and decision rule.

## Key points (must hit)
- Best for entrances: task creation, generation, checkout-like flows, “start something” actions.
- Pitfalls to explicitly cover:
  - failure states and recovery (dismiss overlay / show error)
  - double-submit / repeated navigation
  - ensuring overlay is dismissed correctly
  - avoiding “lying UI” (show believable progress/shell)

## Assets / demo notes
- Optional: short checklist or “decision tree” box.

## Repo references (optional)
- `components/overlay.tsx`
- `components/settings-panel.tsx` (if discussing toggles/testing)

## Draft
[[ASSET: box | Optional: decision checklist (“Use overlay when… / Don’t when…”)]]

(Write the chapter prose here.)


