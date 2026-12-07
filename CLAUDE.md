# Quantum Systems website: notes for Claude

Client project by Speedolive for Quantum Systems (laptop/computer repair and sales, Chennai). This is separate from the KML/STARR work in the parent folder.

- Next.js 16 App Router + TypeScript + Tailwind v4. `npm run build` must pass before handing anything over.
- All business facts live in `src/data/*.ts`. Never hard-code a phone, address or hours in a component.
- **Before any content, metadata or page change, read `CLAUDE-SEO.md`.** It has the target locations, keyword map and the list of claims we must not make.
- Never invent prices, warranties, turnaround times, certifications, reviews or branch addresses. If something is needed but unconfirmed, add it to `docs/UNVERIFIED.md`.
- Service-area pages (Avadi, Hindu College, Nemilichery, Thiruninravur) must state there is no shop there and name the nearest branch.
- Images: originals go in `_source/original-images/`, run `npm run images`, then record each image in `docs/ASSET-MANIFEST.md`.
- `_source/` and `_shots/` are working folders, not deployed.
