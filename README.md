# D1.1 DNA Replication · Helix Notes

A concise, two-part IB Biology D1.1 study site. The design language is adapted from the supplied `biology-JH/A3.1biodiversity` template: forest/fern palette, Fraunces display type, large figure cards and a syllabus rail. The content and diagrams are specific to D1.1.

## Live site

- Production: https://d11-dna-replication.vercel.app
- Repository: https://github.com/biology-JH/d11-dna-replication

## Pages

| Page | Focus | Syllabus points |
| --- | --- | --- |
| `index.html` | Overview, two-part pathway and complete syllabus map | All D1.1 points |
| `part-1.html` | The copying mechanism | D1.1.1–D1.1.3 (SL + HL); D1.1.6–D1.1.7 (HL only) |
| `part-2.html` | PCR, gels, DNA profiling, HL enzymes and proofreading | D1.1.4–D1.1.5 (SL + HL); D1.1.8–D1.1.9 (HL only) |

Both part pages follow the same lesson arc: a short starter, What/Why/How learning objectives, a bilingual English–Traditional Chinese keyword table, the syllabus notes, a quick check and video, then a closing plenary with exit-ticket questions and model answers.

## Syllabus split

The official IB Biology Guide (first assessment 2025) states:

- **SL and HL:** D1.1.1, D1.1.2, D1.1.3, D1.1.4, D1.1.5
- **Additional higher level:** D1.1.6, D1.1.7, D1.1.8, D1.1.9
- Teaching time: 2 hours SL/HL + 2 hours AHL

The site labels every section with one of these badges: `SL + HL` or `HL only`.

## Study-guide alignment

Part 2 follows **Study Guide pp. 47–50** (PDF pages; printed book pp. 40–43), sections 5–9:

1. Applications of PCR and gel electrophoresis / DNA profiles
2. Direction of replication (5′ → 3′)
3. Leading and lagging strands
4. Functions of the replication enzymes
5. DNA proofreading

## Image provenance

All content diagrams are extracted from the two supplied PowerPoint decks:

- `D1.1DNA-Replication-The-Copying-of-Life's-Blueprint.pptx` (Part 1)
- `D1.1DNA-Replication-Applications-&-Mechanisms.pptx` (Part 2)

They were composited onto white backgrounds for consistent display. No AI-generated diagrams are used. The social preview image combines the supplied DNA-helix image with the site title. The images remain the property of their original creators.

The two page headers use credited photographs from the web. Part 1 uses “Dna double helix render on blue” by Braňo on Unsplash (Unsplash License). Part 2 uses “Agarose gel electrophoresis in UV light” by YTEDG72.k on Wikimedia Commons (CC BY 4.0). Both files were resized and compressed for the web; full attribution and modification notes are in `HEADER_CREDITS.md`.

## Videos

- Part 1: [DNA replication – 3D](https://www.youtube.com/watch?v=TNKWgcFPHqw) by yourgenome
- Part 2: [PCR (Polymerase Chain Reaction)](https://www.youtube.com/watch?v=a5jmdh9AnS4) by Amoeba Sisters
- Optional Part 2 follow-up: [Gel Electrophoresis](https://www.youtube.com/watch?v=ZDZUAleWX78) by Amoeba Sisters

## Local preview

```bash
npm run preview
```

Then open `http://localhost:4173`.

## Build

```bash
npm run build
```

The static output is written to `dist/`. There are no runtime dependencies.

## Deploy to Vercel

The repository is already linked to the `d11-dna-replication` Vercel project, and every push to `main` triggers a production deployment.

For a new project, import the GitHub repository, choose the **Other** framework preset, set the build command to `npm run build`, set the output directory to `dist`, and deploy.

`vercel.json` already sets the build command, output directory, clean URLs and asset cache headers.

## Notes

- Body text is 22px; headings scale above it.
- The syllabus checkboxes save progress in `localStorage`.
- The site is not affiliated with the IB.
- The IB Biology Guide 2025 is linked from the footer for syllabus reference.

The supplied animated giraffe GIF is kept as a GIF and credited to Ms. Joyce Ho immediately after the Quick Check on both part pages.
