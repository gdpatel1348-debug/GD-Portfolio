# GD Portfolio

The repository contains the compiled portfolio in `index.html` and `assets/`,
with its images, fonts, sounds, and textures in the corresponding root folders.

Run `npm start` to preview locally. Run `npm run build` to assemble the static
site in `dist/`; no dependencies are required.

Vercel uses `vercel.json` to build and publish `dist/`. This explicit output
directory is required: automatic static-site detection can publish `public/`,
which does not contain the JavaScript and CSS bundles used by `index.html`.
The build verifies those entry bundles exist before deployment.
