import { addPalette, initPalettesIfEmpty, removePalette } from './data/data-store';
import { copyTextToClipboard } from './utils';
import { renderSite } from './render-functions/render-site';
import { renderPalettes } from './render-functions/render-palettes';
import './style.css'

const main = () => {
  initPalettesIfEmpty();
  const { paletteUl, addPaletteForm } = renderSite();

  renderPalettes(paletteUl);
  addPaletteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    addPalette(Object.fromEntries(new FormData(e.target)));
    renderPalettes(paletteUl)
    e.target.reset();
  });

  paletteUl.addEventListener('click', (e) => {
    const tag = e.target
    if (tag.matches('.copy-color')) {
      copyTextToClipboard(tag.dataset.color, tag);
    } else if (tag.matches('.delete-palette')) {
      removePalette(tag.dataset.uuid);
      tag.closest('.palette').remove();
    }
  });
}

main();