import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages expects an index.html in the root directory
  // so just run npm build before pushing to GitHub and this will rebuild our assets to the root
  build: { outDir: '..' },
  // This repo is private so github pages hosts it at the root of a custom url, so the next line isn't necessary
  // base: '/2-3-0-solo-project_palette-picker/', // needed for github pages just put the repo name here
});