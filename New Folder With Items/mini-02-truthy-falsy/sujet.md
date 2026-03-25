# Mini-TP 02 — Truthy et Falsy

Dans ce mini-TP, tu utilises les **valeurs truthy et falsy** en JavaScript : une valeur est **truthy** (considérée comme vraie) ou **falsy** (considérée comme fausse) dans les conditions.

## Contexte

En JavaScript, 6 valeurs sont **falsy** : `false`, `0`, `""`, `null`, `undefined`, `NaN`. Tout le reste est **truthy**. Dans Planity, un créneau peut être `null` (pas encore chargé) ou un objet (créneau disponible). Tu vas écrire un programme qui affiche "truthy" ou "falsy" pour une valeur de test (ex. un créneau simulé).

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec une zone d'affichage (ex. `id="result"`).
- Un fichier `script.js` qui : définit une variable de test (ex. `""`, `0`, `"hello"`, `[]`), utilise cette valeur dans une **condition if** (sans comparer explicitement à `true` ou `false`), et affiche "truthy" ou "falsy" dans la page.

## Étape 1 — Utiliser une condition if avec une valeur truthy/falsy

**Objectif concret** : utiliser directement une valeur dans un `if` pour choisir entre "truthy" et "falsy".

**Consigne actionnable** : dans `script.js`, déclare une variable (ex. `const valeur = "";` ou `const valeur = "hello";`). Écris un `if (valeur)` ... `else` ... qui affiche "truthy" si la valeur est truthy et "falsy" si elle est falsy. Affiche le résultat dans la zone d'affichage.

**Checklist** :
- [ ] Une variable contenant une valeur de test
- [ ] Un `if (variable)` sans comparaison à `true`/`false`
- [ ] Affichage "truthy" ou "falsy" dans le DOM

<details>
<summary>📚 Indice raisonnement</summary>

En JavaScript, `if (x)` utilise directement la "vérité" de `x`. Si `x` est l'une des 6 valeurs falsy, le bloc `else` est exécuté. Sinon, le bloc `if` est exécuté. On ne fait pas `if (x === true)`.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `if (valeur) { ... } else { ... }`
- `document.getElementById("result").textContent = "truthy";`
</details>

<details>
<summary>✅ Solution</summary>

```javascript
const valeur = ""; // tester avec "", 0, "hello", []
if (valeur) {
  document.getElementById("result").textContent = "truthy";
} else {
  document.getElementById("result").textContent = "falsy";
}
```
</details>

**Rappel** : Avant de valider, explique à voix haute ton raisonnement à un pair ou au formateur.

## Pour aller plus loin

- **Tester les 6 falsy** : crée un tableau avec les 6 valeurs falsy (`false`, `0`, `""`, `null`, `undefined`, `NaN`) et affiche pour chacune "truthy" ou "falsy".
- **Simuler un créneau Planity** : déclare `const creneau = null` ou `const creneau = { id: 1, heure: 14 }` et affiche "Créneau chargé" si truthy, "Créneau non chargé" si falsy.

## Auto-vérification

Lancer le grader depuis la racine du TP.

## Convention d'implémentation

- Zone d'affichage : `id="result"`.

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Zone d'affichage `id="result"` présente dans le HTML
- Variable utilisée dans une condition `if (variable)` ou équivalent
- Pas de comparaison explicite à `true` ou `false` pour le choix truthy/falsy
- Le code doit contenir les chaînes littérales `"truthy"` et `"falsy"` (affichées selon la condition)
- Affichage du texte "truthy" ou "falsy" dans le DOM
