const { test, expect } = require('@playwright/test');

test('SauceDemo - Terminer une commande (checkout)', async ({ page }) => {
  // Site d'entraînement e-commerce fait pour les testeurs QA
  // 1) Ouvrir le site SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2) Se connecter
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3) Ajouter le sac à dos au panier
  await page.click('#add-to-cart-sauce-labs-backpack');

  // 4) Ouvrir le panier
  await page.click('.shopping_cart_link');

  // 5) Cliquer sur le bouton Checkout
  await page.click('#checkout');

  // 6) Remplir les informations de livraison
  await page.fill('#first-name', 'Inas');
  await page.fill('#last-name', 'Test');
  await page.fill('#postal-code', 'H1H 1H1');

  // 7) Cliquer sur Continue
  await page.click('#continue');

  // 😎 Cliquer sur Finish pour terminer la commande
  await page.click('#finish');

  // 9) Vérifier le message de confirmation de la commande
  await expect(page.locator('.complete-header')).toContainText('Thank you for your order!');
});