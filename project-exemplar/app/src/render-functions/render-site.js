export const renderSite = () => {
  const defaultColors = ['#929292', '#2F5A8B', '#327A5F'];
  const colorInputs = defaultColors.map((color, i) => {
    const num = i + 1
    return `<div>
      <label for="color${num}">Color #${num}</label>
      <input id="color${num}" type="color" name="color${num}" value="${color}" />
    </div>`
  }).join('');
  const siteTemplate = `
    <main>
      <h1>Palette Picker</h1>
      <form id="add-palette" aria-labelledby="form-heading">
        <h2 id="form-heading">Add a Palette</h2>
        <div>
          <label for="title">Palette Title:</label>
          <input id="title" type="text" name="title" required />
        </div>
        ${colorInputs}
        <fieldset>
          <legend>Temperature</legend>
          <input id="warm" type="radio" name="temperature" value="warm" />
          <label for="warm">Warm</label>
          <input id="neutral" type="radio" name="temperature" value="neutral" checked />
          <label for="neutral">Neutral</label>
          <input id="cool" type="radio" name="temperature" value="cool" />
          <label for="cool">Cool</label>
        </fieldset>

        <button>Create the palette</button>
      </form>
      <section aria-labelledby="palettes-heading">
        <h2 id="palettes-heading">Palettes</h2>
        <ul id="palettes"></ul>
      </section>
    </main>
  `;

  document.querySelector('#app').innerHTML = siteTemplate;

  return {
    paletteUl: document.querySelector('#palettes'),
    addPaletteForm: document.querySelector('#add-palette'),
  };
}