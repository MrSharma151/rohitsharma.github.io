# rohitsharma.org

Personal site of Rohit Sharma, DevOps Engineer. Live at [rohitsharma.org](https://rohitsharma.org).

## Run it locally

```sh
npm install
npm run dev
```

Then open http://localhost:8080.

## Where things are

- `src/data/portfolio.ts`: all page text, experience, projects, and tools
- `src/lib/infinity.ts`: the 3D infinity loop (plain WebGL, no libraries) and the "Break it" game
- `src/components/`: one file per section
- `index.html`: page title, description, link previews, and structured data
- `public/`: icons, preview image, `robots.txt`, and `sitemap.xml`

Built with React, TypeScript, Vite, and Tailwind CSS.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.
The build also copies `index.html` to `404.html`, so unknown addresses show the site's own "page not found" screen.

## Contact

[rhs.rohitsharma@gmail.com](mailto:rhs.rohitsharma@gmail.com) · [LinkedIn](https://www.linkedin.com/in/rohit-sharma-b320121a3/) · [GitHub](https://github.com/MrSharma151)
