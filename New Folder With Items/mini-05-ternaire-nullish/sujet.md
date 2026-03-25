# Mini-TP 05 — Ternaire et ??

Dans ce mini-TP, tu pratiques l'**opérateur ternaire** (`condition ? valeurSiVrai : valeurSiFaux`) et l'**opérateur nullish coalescing** (`??`) pour choisir une valeur par défaut quand la gauche est `null` ou `undefined`. Le `??` ne remplace que `null` et `undefined` (contrairement à `||` qui remplace aussi `0` et `""`).

## Contexte

Dans Planity, une réservation a un statut (ex. "confirmé", "annulé"). Si le statut n'est pas encore défini (`null` ou `undefined`), on affiche "Non défini". Tu dois utiliser le ternaire pour le libellé et `??` pour la valeur par défaut.

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec une zone d'affichage (`id="result"`).
- Un fichier `script.js` qui : utilise au moins **une fois** l'opérateur **ternaire** (`? :`) pour choisir entre deux chaînes selon une condition, et au moins **une fois** l'opérateur **??** pour fournir une valeur par défaut quand une variable est `null` ou `undefined`, puis affiche le résultat dans la page.

## Étape 1 — Ternaire pour le libellé

**Objectif concret** : utiliser le ternaire pour transformer une valeur en libellé affichable.

**Consigne actionnable** : déclare une variable `statut` (ex. `"confirmé"`, `"annulé"`, ou `""`). Utilise un ternaire pour afficher "Confirmé" si statut vaut "confirmé", sinon "Annulé ou autre". Affiche le résultat dans `#result`.

**Checklist** :

- Au moins un opérateur ternaire (`? :`) dans le code
- Affichage dans le DOM

📚 Indice raisonnement

Le ternaire renvoie une valeur selon la condition : `condition ? valeurA : valeurB`. Ici la condition peut être `statut === "confirmé"`.



💡 Indice mots-clés

- `statut === "confirmé" ? "Confirmé" : "Annulé ou autre"`

✅ Solution

```javascript
const statut = "confirmé";
const libelle = statut === "confirmé" ? "Confirmé" : "Annulé ou autre";
document.getElementById("result").textContent = libelle;
```



## Étape 2 — ?? pour la valeur par défaut

**Objectif concret** : utiliser `??` pour afficher "Non défini" quand la valeur est `null` ou `undefined`.

**Consigne actionnable** : utilise `??` sur une variable qui peut être `null` ou `undefined` (ex. `statut` d'une réservation non encore chargée). Tu peux soit : (A) combiner ternaire et `??` dans une seule expression d'affichage, soit (B) les garder en expressions séparées. L'essentiel est d'avoir au moins un ternaire et un `??` dans ton script. Exemple simple : déclare `const valeur = null;` et utilise `valeur ?? "Non défini"` pour afficher "Non défini".

**Checklist** :

- Au moins un usage de `??` dans le code

📚 Indice raisonnement

`a ?? b` retourne `b` seulement si `a` est `null` ou `undefined`. Pour toute autre valeur (y compris `0`, `""`), il retourne `a`. Donc `valeur ?? "Non défini"` affiche "Non défini" quand valeur est null/undefined.



💡 Indice mots-clés

- `valeur ?? "Non défini"`

✅ Solution

Exemple avec ternaire et ?? séparés :

```javascript
const statut = "confirmé";
const valeur = null;
const libelle = statut === "confirmé" ? "Confirmé" : "Annulé ou autre";
const affichage = valeur ?? "Non défini";
document.getElementById("result").textContent = affichage;
```

Exemple fusionné (ternaire et ?? dans un seul affichage) :

```javascript
const statut = null; // ou "confirmé", "annulé"
const libelle = (statut ?? "Non défini") === "confirmé" ? "Confirmé" : (statut ?? "Non défini") === "annulé" ? "Annulé" : "Non défini";
document.getElementById("result").textContent = libelle;
```

Ou plus lisible avec une variable intermédiaire :

```javascript
const statut = null;
const s = statut ?? "Non défini";
const libelle = s === "confirmé" ? "Confirmé" : s === "annulé" ? "Annulé" : "Non défini";
document.getElementById("result").textContent = libelle;
```



**Rappel** : Avant de valider, explique à voix haute ton raisonnement à un pair ou au formateur.

## Pour aller plus loin

- **Objet Planity simulé** : déclare `const reservation = { statut: null }` et utilise `reservation.statut ?? "Non défini"` pour afficher le statut ou la valeur par défaut.
- **?? vs ||** : teste la différence avec `0` et `""` : `0 ?? "défaut"` retourne `0`, alors que `0 || "défaut"` retourne `"défaut"`.

## Auto-vérification

Lancer le grader depuis la racine du TP.

## Convention d'implémentation

- Zone d'affichage : `id="result"`.

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Zone d'affichage `id="result"` présente dans le HTML
- Au moins un opérateur ternaire (`?` et `:`)
- Au moins un opérateur `??`
- Affichage du résultat dans le DOM

