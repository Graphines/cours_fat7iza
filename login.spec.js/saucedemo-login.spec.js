const { test, expect } = require('@playwright/test');

test('SauceDemo - Test de connexion', async ({ page }) => {
  // Site d'entraînement e-commerce fait pour les testeurs QA
  // 1) Ouvrir le site SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2) Écrire le nom d'utilisateur
  await page.fill('#user-name', 'standard_user');

  // 3) Écrire le mot de passe
  await page.fill('#password', 'secret_sauce');

  // 4) Cliquer sur le bouton LOGIN
  await page.click('#login-button');

  // 5) Vérifier que l'adresse est bien celle de la page des produits
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // 6) Vérifier que le titre de la page est Products
  await expect(page.locator('.title')).toContainText('Products');
});