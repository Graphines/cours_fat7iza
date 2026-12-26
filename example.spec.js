const { test, expect } = require('@playwright/test');

test('Test de connexion avec un mot de passe incorrect', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page de connexion
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2) Saisir un nom d'utilisateur valide et un mot de passe incorrect
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'mauvaismotdepasse');

  // 3) Cliquer sur le bouton de connexion
  await page.click('button[type="submit"]');

  // 4) Vérifier que le message d'erreur s'affiche
  await expect(page.locator('#flash')).toContainText('invalid');
});

test('Test de connexion avec un mot de passe correct', async ({ page }) => {
  // Site d'entraînement fait pour pratiquer les tests (ne bloque pas les robots)
  // 1) Ouvrir la page de connexion
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2) Saisir un nom d'utilisateur valide et le bon mot de passe
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');

  // 3) Cliquer sur le bouton de connexion
  await page.click('button[type="submit"]');

  // 4) Vérifier que le message de succès s'affiche
  await expect(page.locator('#flash')).toContainText('You logged into a secure area');
});