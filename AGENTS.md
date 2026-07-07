<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:project-context -->
# Project Stack
- Framework: Next.js (App Router) with TypeScript
- Styling: Tailwind CSS only — do NOT install or use any external UI libraries
- No backend needed for this task

# File Structure Rules
- Pages go in `app/`
- Reusable UI components go in `components/`
- Do NOT modify `package.json`, `next.config.*`, or any config files unless explicitly told to
<!-- END:project-context -->

<!-- BEGIN:landing-page-task -->
# Task: Build a Landing Page

Create `app/page.tsx` as the main landing page. Break it into components under `components/landing/`.

## Required Sections (in order)
1. **Navbar** — Logo (text) + nav links + CTA button
2. **Hero** — Bold headline, subheadline, primary CTA button, optional background gradient
3. **Features** — 3-column card grid with icon, title, and description per card
4. **Social Proof / Testimonials** — 2–3 quote cards
5. **CTA Banner** — Full-width section with headline + button
6. **Footer** — Links + copyright

## Design Direction
- Style: modern, minimal, dark mode preferred
- Font: use Next.js font optimization (`next/font`) with Inter or Geist
- Responsive: mobile-first, all sections must work on small screens
- No placeholder `lorem ipsum` — use realistic dummy content

## Quality Checklist (verify before finishing)
- [ ] No TypeScript errors
- [ ] All components are properly typed
- [ ] No hardcoded colors outside Tailwind classes
- [ ] Page is fully responsive (check sm, md, lg breakpoints)
- [ ] `app/page.tsx` cleanly imports from `components/landing/`
<!-- END:landing-page-task -->