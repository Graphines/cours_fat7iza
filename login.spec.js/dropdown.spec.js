const { test, expect } = require('@playwright/test');

test('Test de la liste déroulante', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page de la liste déroulante
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  // 2) Prendre la liste déroulante
  const liste = page.locator('#dropdown');

  // 3) Choisir l'option numéro 2 dans la liste
  await liste.selectOption('2');

  // 4) Vérifier que la valeur choisie est bien la 2
  await expect(liste).toHaveValue('2');
});