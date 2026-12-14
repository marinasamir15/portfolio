# Marina Samir: Portfolio

Built with Next.js, Tailwind CSS and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Updating content

- All text, links, skills and projects: `lib/data.ts`
- CV download: replace `public/Marina-Samir-CV.pdf`
- Portrait: replace `public/marina.jpg`, or delete it to show the "MS" monogram. The hover effect uses `marina-cutout.webp` and `marina-backdrop.webp`, made from that photo: if you change it, remake them or set `photoHover` to `null` in `lib/data.ts`
- Project screenshots: `public/projects/`
- Colors: the variables at the top of `app/globals.css`
"# portfolio" 
