# Durga Mukhesh Chennuboina – Portfolio

React + Vite portfolio. Each menu item opens its own page (Home, About, Skills, Projects, Contact).
Pages use `#/page` links, so it works on any static host without extra settings.

## Deploy the ready-made site (fastest)
Upload the **`dist`** folder:
- **Netlify:** drag and drop `dist` at app.netlify.com/drop
- **Vercel / GitHub Pages:** upload the contents of `dist` (or push this project and use the build settings below)

## Run or edit the source
```
npm install
npm run dev      # local preview
npm run build    # creates a fresh dist folder
```
Build settings for Vercel/Netlify: command `npm run build`, output directory `dist`.

## Change your content
Open `src/App.jsx` and edit the blocks at the top (`ME`, `SKILLS`, `CERTS`, `PROJECTS`).
Replace `public/photo.jpg` and `public/Durgamukhesh_Chennuboina_Resume.pdf` to update your photo and CV.
Colours are the variables at the top of `src/styles.css`.
