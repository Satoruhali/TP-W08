# Mini-TP 04 — Conditions et early return

Dans ce mini-TP, tu simplifies des **conditions imbriquées** en utilisant des **early returns** (retours anticipés) : sortir de la fonction dès qu'une condition permet de conclure, au lieu d'imbriquer des `if` dans des `else`.

## Contexte

Dans Planity, avant de confirmer une réservation, on vérifie plusieurs conditions (âge valide, créneau libre, champs remplis). Une fonction doit retourner un message selon l'âge et le statut "membre" (ex. "Tarif réduit", "Tarif plein", "Non admis"). Tu dois écrire une fonction qui utilise des **early returns** (return dès qu'une condition est vraie) au lieu d'imbriquer plusieurs `if/else`. Avant de coder, tu peux schématiser le flux avec un logigramme (losange = question, rectangle = action).

**Note** : si le paramètre `estMembre` n'est pas fourni (undefined), il est considéré comme falsy → "Tarif plein" sera retourné.

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec une zone d'affichage (`id="result"`).
- Un fichier `script.js` qui : définit une **fonction** prenant au moins un paramètre (ex. `age`, optionnellement `estMembre`), utilise au moins **deux** `return` précoces (early return) pour des cas particuliers avant le cas par défaut, et affiche le résultat de l'appel à cette fonction dans la page.

## Étape 1 — Écrire une fonction avec early returns

**Objectif concret** : une fonction qui retourne immédiatement pour les cas "limite", puis traite le cas normal.

**Consigne actionnable** : écris une fonction, par exemple `function tarif(age, estMembre) { ... }`. Si l'âge est invalide (ex. < 0 ou > 120), faire `return "Âge invalide";` tout de suite. Si la personne est mineure, faire `return "Non admis";`. Sinon, retourner "Tarif réduit" si membre, "Tarif plein" sinon. Appelle la fonction avec des valeurs de test et affiche le résultat dans `#result`.

**Checklist** :

- Une fonction avec au moins un paramètre
- Au moins deux `return` avant la fin de la fonction (early returns)
- Affichage du résultat de l'appel dans le DOM

📚 Indice raisonnement

Au lieu d'écrire if { if { if { ... } } }, on traite chaque cas et on sort tout de suite avec return. Ainsi le "cœur" de la fonction reste au même niveau d'indentation.



💡 Indice mots-clés

- `function tarif(age, estMembre) {`
- `if (age < 0 || age > 120) return "Âge invalide";`
- `if (age < 18) return "Non admis";`
- `if (estMembre) return "Tarif réduit"; return "Tarif plein";`

✅ Solution

```javascript
function tarif(age, estMembre) {
  if (typeof age !== "number" || Number.isNaN(age) || age < 0 || age > 120) return "Âge invalide";
  if (age < 18) return "Non admis";
  if (estMembre) return "Tarif réduit";
  return "Tarif plein";
}
const message = tarif(25, true);
document.getElementById("result").textContent = message;
```



**Rappel** : Avant de valider, explique à voix haute ton raisonnement à un pair ou au formateur.

## Pour aller plus loin

- **Refactoriser** : écris d'abord une version avec des `if` imbriqués, puis refactorise en early returns et compare la lisibilité.
- **Logigramme** : dessine le logigramme du flux (losanges pour les questions, rectangles pour les actions).

## Auto-vérification

Lancer le grader depuis la racine du TP.

## Convention d'implémentation

- Zone d'affichage : `id="result"`.

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Une fonction avec au moins un paramètre
- Au moins deux early returns (return avant la fin de la fonction)
- Affichage du résultat de l'appel dans le DOM

