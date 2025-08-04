import { getPalettes } from '../data/data-store';

const renderEachPalette = (palettesUl) => (palette) => {
  const { title, colors, temperature, uuid } = palette;
  const paletteLi = document.createElement('li');
  const titleH3 = document.createElement('h3');
  const previewContainer = document.createElement('div');
  const temperatureEl = document.createElement('p');
  const deleteButton = document.createElement('button');

  paletteLi.className = "palette";
  titleH3.textContent = title;
  previewContainer.className = "preview-container";
  temperatureEl.textContent = temperature;
  temperatureEl.classList.add(temperature, 'temperature');
  deleteButton.textContent = "Delete Palette"
  deleteButton.className = "delete-palette";
  deleteButton.dataset.uuid = uuid;

  colors.forEach(color => {
    previewContainer.innerHTML += `
    <div class="color-preview" style="background: ${color}">
      <p><span class="white">Text </span> <span class="black">Example</span></p>
    </div>
    <button class="copy-color" data-color=${color}> Copy ${color}</button>
    `;
  });

  paletteLi.append(titleH3, previewContainer, deleteButton, temperatureEl);
  palettesUl.append(paletteLi);
}

export const renderPalettes = (palettesUl) => {
  palettesUl.innerHTML = ''
  getPalettes().forEach(renderEachPalette(palettesUl))
}