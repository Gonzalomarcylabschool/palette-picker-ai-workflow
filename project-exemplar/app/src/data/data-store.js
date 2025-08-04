import { v4 as uuidv4 } from 'uuid';
import paletteData from './palettes.json';

const PALETTE_KEY = 'palettes';

const setLocalStorageKey = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getLocalStorageKey = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (error) {
    console.error(error);
    return null;
  }
}

// Read and write
export const getPalettes = () => getLocalStorageKey(PALETTE_KEY) || [];

export const setPalettes = (newMovies) => {
  setLocalStorageKey(PALETTE_KEY, newMovies);
}

// Helpers
export const initPalettesIfEmpty = () => {
  if (!getPalettes().length) setLocalStorageKey(PALETTE_KEY, paletteData);
}

export const removePalette = (uuid) => {
  const newPalettes = getPalettes().filter(palette => palette.uuid !== uuid);
  setPalettes(newPalettes);
}

export const addPalette = ({ title, color1, color2, color3, temperature }) => {
  const newPalette =  {
    uuid: uuidv4(),
    title,
    colors: [color1, color2, color3],
    temperature,
  };
  setPalettes([newPalette, ...getPalettes() ]);
}
