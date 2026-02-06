const ctaButton = document.querySelector('[data-action="cta"]');

if (ctaButton) {
  ctaButton.addEventListener('click', () => {
    ctaButton.textContent = 'Thanks for joining!';
    ctaButton.setAttribute('disabled', 'true');
  });
}
