const { test, expect } = require('@playwright/test');

test('Test de connexion puis déconnexion', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page de connexion
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2) Écrire le nom d'utilisateur correct
  await page.fill('#username', 'tomsmith');

  // 3) Écrire le mot de passe correct
  await page.fill('#password', 'SuperSecretPassword!');

  // 4) Cliquer sur le bouton Login
  await page.click('button[type="submit"]');

  // 5) Vérifier que l'adresse de la page est bien celle de la zone sécurisée
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');

  // 6) Vérifier le message de réussite
  await expect(page.locator('#flash')).toContainText('You logged into a secure area');

  // 7) Cliquer sur le bouton Logout (Déconnexion)
  await page.click('a[href="/logout"]');

  // 😎 Vérifier le message de déconnexion
  await expect(page.locator('#flash')).toContainText('You logged out of the secure area');
});