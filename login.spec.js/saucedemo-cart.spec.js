const { test, expect } = require('@playwright/test');

test('SauceDemo - Ajouter un produit au panier', async ({ page }) => {
  // Site d'entraînement e-commerce fait pour les testeurs QA
  // 1) Ouvrir le site SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2) Écrire le nom d'utilisateur
  await page.fill('#user-name', 'standard_user');

  // 3) Écrire le mot de passe
  await page.fill('#password', 'secret_sauce');

  // 4) Cliquer sur le bouton LOGIN
  await page.click('#login-button');

  // 5) Cliquer sur Add to cart pour le sac à dos (premier produit)
  await page.click('#add-to-cart-sauce-labs-backpack');

  // 6) Vérifier que le badge du panier affiche 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // 7) Cliquer sur l'icône du panier
  await page.click('.shopping_cart_link');

  // 😎 Vérifier que le produit est bien dans le panier
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Backpack');
});