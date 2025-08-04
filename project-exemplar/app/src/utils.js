export const copyTextToClipboard = (text, button) => {
  if (!navigator.clipboard) return alert('Your browser does not support the Clipboard API');

  navigator.clipboard.writeText(text)
    .then(() => {
      button.textContent = 'Copied hex!';
      setTimeout(() => button.textContent = `Copy ${text}`, 1000);
    })
    .catch(alert);
}