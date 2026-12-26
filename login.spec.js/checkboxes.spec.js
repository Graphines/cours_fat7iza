const { test, expect } = require('@playwright/test');

test('Test des cases à cocher', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page des cases à cocher
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  // 2) Prendre la première case à cocher
  const premiereCase = page.locator('#checkboxes input').first();

  // 3) Cocher la case
  await premiereCase.check();

  // 4) Vérifier que la case est bien cochée
  await expect(premiereCase).toBeChecked();
});