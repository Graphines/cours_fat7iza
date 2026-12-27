const {
    test,
    expect
} = require('@playwright/test');

test('SauceDemo - Smoke Test rapide', async ({
    page
}) => {
    // Smoke Test : on vérifie juste l'essentiel, rapidement
    // 1) Ouvrir le site SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // 2) Se connecter avec l'utilisateur standard
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // 3) Vérifier que la page des produits s'affiche
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toContainText('Products');
});