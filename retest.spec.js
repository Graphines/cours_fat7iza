const { test, expect } = require('@playwright/test');

test('SauceDemo corrigé - Retest du bug panier vide', async ({ page }) => {
  // Retest : le développeur a corrigé le bug, on revérifie le même scénario
  // Ici on teste la version corrigée du site (fichier local site-corrige.html)
  // 1) Ouvrir la version corrigée du site
  await page.goto('file:///C:/Users/graph/tests/site-corrige.html');

  // 2) Se connecter avec l'utilisateur standard
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3) Aller au panier sans ajouter aucun produit
  await page.click('.shopping_cart_link');

  // 4) Cliquer sur le bouton Checkout
  await page.click('#checkout');

  // 5) Vérifier que le site refuse : le message d'erreur s'affiche
  await expect(page.locator('#erreur-panier')).toContainText('Le panier est vide');
});
