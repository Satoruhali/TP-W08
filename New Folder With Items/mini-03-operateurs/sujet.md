# Mini-TP 03 — Opérateurs !, || et &&

Dans ce mini-TP, tu pratiques les **opérateurs logiques** `!`, `||` et `&&` et leur comportement (court-circuit, valeur retournée).

## Contexte

Dans Planity, pour afficher un créneau, tu dois vérifier : (1) le créneau est-il libre ? (2) la place est-elle disponible ? Tu dois afficher un message selon ces deux conditions (ex. "Tu peux réserver", "Créneau pris", "Indisponible"). Tu utiliseras `!`, `||` et `&&` pour combiner les conditions.

**Rappel** : `&&` et `||` font du *court-circuit* : si `a` est falsy, `a && b` ne calcule pas `b` ; si `a` est truthy, `a || b` ne calcule pas `b`.

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec une zone d'affichage (`id="result"`).
- Un fichier `script.js` qui : définit deux variables booléennes (ex. `creneauLibre`, `placeDisponible`), utilise au moins **une fois** chacun des opérateurs `!`, `||`, `&&` dans des expressions qui déterminent un message à afficher (ex. "Tu peux réserver", "Créneau pris", "Indisponible"), et affiche le résultat dans la page.

## Étape 1 — Définir les variables et utiliser !

**Objectif concret** : utiliser `!` (négation) pour afficher un message quand une condition est fausse.

**Consigne actionnable** : déclare deux variables booléennes (ex. `const creneauLibre = true;`, `const placeDisponible = false;`). Écris une expression qui utilise `!` au moins une fois (ex. "si créneau pris, afficher Créneau pris") et affiche le message approprié.

**Checklist** :
- [ ] Deux variables booléennes
- [ ] Au moins un usage de `!`
- [ ] Affichage dans le DOM

<details>
<summary>📚 Indice raisonnement</summary>

`!condition` vaut `true` si `condition` est falsy, et `false` sinon. On peut l'utiliser pour afficher "Créneau pris" quand `!creneauLibre`.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `!creneauLibre`
- `if (!creneauLibre) { ... }`
</details>

<details>
<summary>✅ Solution</summary>

```javascript
const creneauLibre = true;
const placeDisponible = false;

let message;
if (!creneauLibre || !placeDisponible) {
  if (!creneauLibre) message = "Créneau pris";
  else message = "Indisponible";
} else if (creneauLibre && placeDisponible) {
  message = "Tu peux réserver";
} else {
  message = "Indisponible";
}
document.getElementById("result").textContent = message;
```
</details>

## Étape 2 — Utiliser || et &&

**Objectif concret** : combiner les conditions avec `||` (OU) et `&&` (ET).

**Consigne actionnable** : dans le même script, utilise au moins une expression avec `||` et une avec `&&`. Par exemple : "Tu peux réserver" si `creneauLibre && placeDisponible`, ou "Créneau pris ou indisponible" si `!creneauLibre || !placeDisponible`. Tu peux traiter les étapes 1 et 2 ensemble en une seule solution.

**Checklist** :
- [ ] Au moins un `||` dans le code
- [ ] Au moins un `&&` dans le code

<details>
<summary>📚 Indice raisonnement</summary>

`a && b` est vrai seulement si les deux sont truthy. `a || b` est vrai si au moins l'un est truthy. On peut construire le message avec une seule expression : ex. `creneauLibre && placeDisponible ? "Tu peux réserver" : "Créneau pris ou indisponible"`.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `creneauLibre && placeDisponible`
- `!creneauLibre || !placeDisponible`
</details>

<details>
<summary>✅ Solution</summary>

Voir la solution de l'étape 1 (elle contient déjà `||` dans `!creneauLibre || !placeDisponible` et `&&` dans `creneauLibre && placeDisponible`).
</details>

**Rappel** : Avant de valider, explique à voix haute ton raisonnement à un pair ou au formateur.

## Pour aller plus loin

- **Combiner 3 conditions** : ajoute une 3ᵉ variable (ex. `salonOuvert`) et affiche un message selon les 3 conditions (créneau libre ET place disponible ET salon ouvert).
- **Une seule expression** : réécris la logique avec une seule expression ternaire imbriquée.

## Auto-vérification

Lancer le grader depuis la racine du TP.

## Convention d'implémentation

- Zone d'affichage : `id="result"`.

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Zone d'affichage `id="result"` présente dans le HTML
- Au moins un usage de `!`
- Au moins un usage de `||`
- Au moins un usage de `&&`
- Affichage du message dans le DOM
