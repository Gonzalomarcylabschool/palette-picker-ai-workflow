# Outstanding Tasks

## Layout: Structure Issues

- [ ] **Missing h2 for palettes section** - The palettes section doesn't have an h2 element showing "Palettes" or similar
- [ ] **Missing ul/li structure for palettes** - Palettes are rendered as divs instead of using ul/li structure
- [ ] **Missing white/black text overlay** - Colors don't have white and black text overlaid on them
- [ ] **Missing white/black borders** - Colors don't have white and black borders
- [ ] **Copy buttons don't show color names** - Copy buttons just say "copy" instead of showing the color name they would copy
- [ ] **Missing copy button text change** - Copy buttons don't change to "Copied hex!" for 1 second after clicking
- [ ] **Missing temperature-colored banner** - No banner along the bottom colored by temperature (gray=neutral, red=warm, blue=cool)

## Layout: Accessibility Issues

- [ ] **Form aria-label issue** - Form has `aria-labelledby=""` with empty value instead of proper aria-label
- [ ] **Missing section aria-label** - The palettes section doesn't have proper aria-label or aria-labelledby

## Functionality Issues

- [ ] **Title field not required** - The title input doesn't have the `required` attribute
- [ ] **Missing copy button feedback** - No setTimeout to change copy button text to "Copied hex!" for 1 second
- [ ] **Missing default palettes on first visit** - No logic to show 3 default palettes on first visit
- [ ] **Missing default palettes restoration** - If all palettes are deleted, default palettes don't reappear on reload

## Meta Issues

- [ ] **Missing setTimeout usage** - The setTimeout method is not used anywhere in the code 