const { test, expect } = require('@playwright/test');

test('SauceDemo - Test négatif : panier vide', async ({ page }) => {
  // Test négatif : on essaie d'aller au paiement avec un panier vide
  // Le site devrait refuser et nous garder sur la page du panier
  // 1) Ouvrir le site SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2) Se connecter avec l'utilisateur standard
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3) Aller au panier sans ajouter aucun produit
  await page.click('.shopping_cart_link');

  // 4) Cliquer sur le bouton Checkout
  await page.click('#checkout');

  // 5) Vérifier qu'on reste sur la page du panier (le site doit refuser)
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});
