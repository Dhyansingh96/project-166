# Project memory

## Product intent & audience

- Web app with reusable image/photo slots that users can upload images into.
- Production-quality, polished UI expected.

## Brand personality & voice

- Assistant tone: concise, direct; states what changed, what was intentionally left unchanged, and build status.

## Visual design & UX direction

- Shared `ImageSlot` component used across the app.
- Each slot has a placeholder frame before an image is uploaded.
- Image slots display image only — no caption bar (removed by user request).
- Framework: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias for `src/`.

## Decisions, constraints & rationale

- Caption bars removed from every image slot; placeholder frames preserved.
- Caption removal was done at the shared component level to affect all instances.
- Build verification used as a completion checkpoint.

## Open questions & assumptions

- App type/purpose not yet specified (gallery, portfolio, profile, etc.).
- Whether captions might return in a different form is unresolved.
- No global state management approach confirmed yet.