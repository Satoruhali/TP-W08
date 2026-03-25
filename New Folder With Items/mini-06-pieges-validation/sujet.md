# Mini-TP 06 — Pièges et validation simple

Dans ce mini-TP, tu évites le **piège `=` vs `===`** et tu écris une **validation simple** : vérifier qu'un champ n'est pas vide (ou qu'une valeur est valide) avant d'afficher un message de succès.

## Contexte

Comme pour le formulaire de réservation Planity, tu dois valider un champ avant de continuer. Un formulaire a un champ (ex. nom). Tu dois : (1) utiliser **strictement** `===` pour les comparaisons (pas `==`), (2) vérifier que le champ n'est pas vide (après trim) avant d'afficher "Valide", sinon "Champ requis".

> **Piège à éviter** : `==` compare en convertissant les types. Par exemple `0 == ""` peut donner des résultats surprenants. Avec `===`, on compare valeur et type : `nom === ""` est explicite et évite les bugs silencieux.

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec au moins un **champ de formulaire** (input texte) et une zone d'affichage (`id="result"`). Un bouton ou la soumission du formulaire déclenche la validation.
- Un fichier `script.js` qui : écoute la soumission (ou le clic), utilise **.trim()** sur la valeur du champ, utilise **===** (et pas ==) pour au moins une comparaison (ex. comparer le type ou une chaîne), affiche "Valide" si le champ n'est pas vide après trim, "Champ requis" sinon.

## Étape 1 — Formulaire et écouteur

**Objectif concret** : avoir un formulaire avec un champ et réagir à la soumission (ou au clic) sans recharger la page.

**Consigne actionnable** : dans le HTML, crée un formulaire avec l'attribut `novalidate` (pour désactiver la validation HTML5 et n'utiliser que la validation JS), un `<input type="text">` (avec un `id`) et un bouton de soumission. Dans le script, écoute l'événement `submit` sur le formulaire avec `addEventListener("submit", function(e) { ... })`. Le paramètre `e` (ou `event`) est l'objet événement fourni par le navigateur ; `e.preventDefault()` empêche le rechargement de la page. Récupère la valeur du champ avec `getElementById` et `.value`.

**Checklist** :
- [ ] Un formulaire avec `novalidate` et au moins un input texte
- [ ] addEventListener sur "submit" (ou "click" sur le bouton) — le paramètre `e` dans la fonction reçoit l'événement
- [ ] e.preventDefault() appelé pour bloquer le rechargement
- [ ] Valeur du champ récupérée avec .value

<details>
<summary>📚 Indice raisonnement</summary>

Pour valider côté client, on intercepte la soumission, on empêche l'envoi classique, puis on lit les champs et on affiche un message selon qu'ils sont remplis ou non.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `form.addEventListener("submit", function(e) { e.preventDefault(); ... });`
- `input.value`, `input.value.trim()`
</details>

<details>
<summary>✅ Solution</summary>

```javascript
document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const message = nom === "" ? "Champ requis" : "Valide";
  document.getElementById("result").textContent = message;
});
```
</details>

## Étape 2 — Utiliser === et .trim()

**Objectif concret** : validation avec trim et comparaison stricte.

**Consigne actionnable** : après avoir récupéré la valeur, applique `.trim()`. Pour décider si le champ est vide, utilise une comparaison **stricte** (`===`) avec la chaîne vide `""`. N'utilise pas `==`. Affiche "Champ requis" si vide, "Valide" sinon.

**Checklist** :
- [ ] .trim() utilisé sur la valeur
- [ ] Au moins une comparaison avec === (pas ==)

<details>
<summary>📚 Indice raisonnement</summary>

`===` compare valeur et type ; `==` fait des conversions (ex. `0 == ""` peut être vrai dans certains cas). Pour "est vide après trim", on compare `valeurTrimmee === ""`.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `.trim()`
- `valeur === ""`
</details>

<details>
<summary>✅ Solution</summary>

Voir la solution de l'étape 1 (elle contient déjà trim et === "").
</details>

**Rappel** : Avant de valider, explique à voix haute ton raisonnement à un pair ou au formateur.

## Pour aller plus loin

- **Valider 2 champs** : ajoute un champ email et vérifie que nom et email sont remplis avant d'afficher "Valide".
- **Longueur minimale** : ajoute une contrainte (ex. nom d'au moins 2 caractères après trim).

## Auto-vérification

Lancer le grader depuis la racine du TP.

## Convention d'implémentation

- Formulaire : `id="form"` avec `novalidate` pour désactiver la validation HTML5 native (seule la validation JS est utilisée). Champ : `id="nom"`. Zone d'affichage : `id="result"`.

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Au moins un `<input` dans le HTML
- addEventListener sur "submit" ou "click"
- preventDefault() utilisé
- .trim() utilisé sur la valeur du champ
- Au moins une comparaison avec === (et pas de == pour cette logique)

## Critères signalétiques (non bloquants)

- Éviter l'utilisation de == pour les comparaisons de chaînes.
