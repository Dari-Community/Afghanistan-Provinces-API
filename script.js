document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const original = button.textContent;
      button.textContent = 'کپی شد!';
      setTimeout(() => button.textContent = original, 1400);
    } catch (error) {
      button.textContent = 'کپی نشد';
    }
  });
});
