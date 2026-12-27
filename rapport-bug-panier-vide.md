# Rapport de bug — SauceDemo

**Titre :** Le checkout est possible avec un panier vide

**Environnement :** Site d'entraînement SauceDemo (https://www.saucedemo.com) — test automatisé avec Playwright

**Sévérité :** Moyenne

## Étapes pour reproduire

1. Ouvrir le site SauceDemo : https://www.saucedemo.com/
2. Se connecter avec l'utilisateur `standard_user` et le mot de passe `secret_sauce`
3. Cliquer sur l'icône du panier **sans ajouter aucun produit**
4. Cliquer sur le bouton **Checkout**

## Résultat obtenu

Le site passe à la page « Checkout: Your Information » (checkout-step-one.html) et permet de continuer la commande avec un panier vide.

## Résultat attendu

Le site doit refuser le checkout quand le panier est vide : rester sur la page du panier et afficher un message indiquant que le panier est vide.

## Preuve

Test automatisé `negatif.spec.js` (« SauceDemo - Test négatif : panier vide ») : échec à la vérification de l'URL — URL attendue `cart.html`, URL obtenue `checkout-step-one.html`.
