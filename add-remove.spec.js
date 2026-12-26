const { test, expect } = require('@playwright/test');

test('Test des boutons Ajouter et Supprimer', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page Ajouter / Supprimer des éléments
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  // 2) Cliquer sur le bouton Add Element (Ajouter)
  await page.click('button[onclick="addElement()"]');

  // 3) Prendre le bouton Delete (Supprimer) qui vient d'apparaître
  const boutonDelete = page.locator('#elements button');

  // 4) Vérifier que le bouton Delete est bien visible
  await expect(boutonDelete).toBeVisible();

  // 5) Cliquer sur le bouton Delete
  await boutonDelete.click();

  // 6) Vérifier que le bouton Delete a bien disparu
  await expect(boutonDelete).toBeHidden();
});