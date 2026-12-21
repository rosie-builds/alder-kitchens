# Alder — Perth kitchen design & renovations

Marketing site for Alder, a Perth kitchen design and renovation studio. One page, eleven
sections: hero with three project cards, sketch-to-breakfast story, kitchen detail carousel,
an interactive 3D kitchen studio, process, enquiry form, a Somerset case page, service areas,
FAQ and footer, plus a three-step booking modal behind every call to action.

React 19 + Vite. No UI library, no third-party requests: fonts are self-hosted and every
image ships with the repo.

## The 3D kitchen section

`src/components/Kitchen3D.jsx` is a real WebGL scene built with **three.js** (no external
model files). One canvas holds three kitchen layouts you can orbit and zoom; cabinets open
on click, worktops and oak floor are generated as canvas textures at runtime, and the
lighting uses a room environment map. On small screens it drops the orbit control and
renders a lighter view.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static build into dist/
npm run preview    # preview the production build
```

`vite.config.js` sets `base: './'`, so the built `dist/` also works from any subfolder or a
plain file server. `vercel.json` and `netlify.toml` are both included.

## Structure

```
index.html            shell, font preloads, meta
src/
  main.jsx            entry
  App.jsx             section order
  data/site.js        all copy, prices and image references in one place
  components/         one component per section + Kitchen3D + QuizModal + Icons
  styles/             one CSS file per component, plus tokens.css and base.css
public/images/        the 20 images used by the site
public/fonts/         Instrument Serif + Instrument Sans (self-hosted)
images-generated/     the same images at 1600px
screenshots/          desktop and mobile captures of the running build
scripts/shots.mjs     puppeteer script that produced the screenshots
```

Palette, type scale, radii and easing all come from `src/styles/tokens.css`.

## Notes

- Copy, address, phone, prices and project names are written for this build and live in
  `src/data/site.js`.
- The booking modal validates name, phone, email and postcode and shows a confirmation
  state; it does not post anywhere yet.
- Responsive breakpoints at 1100 / 900 / 640; mobile is its own layout, not a shrunk desktop.

## Screenshots

![Hero](screenshots/01-hero.jpg)
![3D kitchen](screenshots/04-kitchens.jpg)
![Enquiry](screenshots/07-enquiry.jpg)
