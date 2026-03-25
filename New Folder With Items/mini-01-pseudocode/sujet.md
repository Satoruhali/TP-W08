# Mini-TP 01 — Pseudocode et décomposition

Dans ce mini-TP, tu pratiques la **méthode analyste-programmeur** : comprendre le problème, le décomposer en étapes en français (pseudocode), puis coder.

**Rappel DOM** : `document.getElementById("result")` permet de récupérer un élément HTML par son id ; `.textContent = "..."` met à jour le texte affiché.

**Logigramme** (optionnel) : schéma du flux logique. Un **losange** = question (oui/non), un **rectangle** = action. Tu peux le dessiner en texte ou sur papier.

## Contexte

Dans le clone Planity, les créneaux sont affichés par plage horaire. Un petit programme doit déterminer la **plage** d'un créneau donné (heure entre 0 et 23) :
- **Matin** : 0 à 11
- **Après-midi** : 12 à 17
- **Soir** : 18 à 23

Tu dois d'abord écrire le pseudocode en commentaire (avec validation de l'entrée), dessiner un logigramme, puis coder.

## Livrables

- `index.html`
- `script.js`

## Livrables obligatoires

- Un fichier HTML avec un titre et une zone d'affichage (ex. `id="result"`).
- Un fichier `script.js` qui : contient un **bloc de commentaire** avec le pseudocode (étapes en français, incluant la validation 0-23), puis le code qui affiche "matin", "après-midi" ou "soir" selon l'heure (tu peux fixer une heure en dur pour tester, ex. 9, 14 ou 20).

## Étape 1 — Écrire le pseudocode

**Objectif concret** : avoir le raisonnement en français dans un commentaire avant de coder.

**Consigne actionnable** : en haut de `script.js`, écris un commentaire (bloc) qui décrit en **5 à 8 étapes** comment :
1. Valider que l'heure est bien entre 0 et 23 (sinon, gérer le cas invalide)
2. Déterminer la plage (matin, après-midi, soir) selon les bornes

Exemple d'étape : "Si l'heure est strictement inférieure à 12, alors c'est le matin."

**Checklist** :
- [ ] Un commentaire contenant au moins 5 étapes en français
- [ ] Les étapes décrivent la logique (conditions, validation), pas du code
- [ ] **Optionnel** : un logigramme (texte ou schéma) — losanges pour les questions (« heure valide ? », « heure < 12 ? », « heure < 18 ? »), rectangles pour les actions (« matin », « après-midi », « soir », « invalide »)

<details>
<summary>📚 Indice raisonnement</summary>

Le pseudocode décrit *ce qu'on fait* avec des mots, pas avec la syntaxe JavaScript. On commence par valider l'entrée (0 ≤ heure ≤ 23), puis on enchaîne les tests : si < 12 → matin, sinon si < 18 → après-midi, sinon → soir. L'idée est de poser toutes les règles avant de coder.
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- Commentaire : `/* ... */`
- En français : "Si", "alors", "sinon", "heure", "entre 0 et 23", "strictement inférieur à 12", "strictement inférieur à 18"
</details>

<details>
<summary>✅ Solution</summary>

```javascript
/*
  Pseudocode (créneau Planity — plage horaire) :
  1. On a une heure (nombre entier).
  2. Si l'heure n'est pas un nombre valide (NaN, undefined) ou pas entre 0 et 23 (inclus), alors afficher "invalide" et terminer.
  3. Si l'heure est strictement inférieure à 12, alors c'est le matin.
  4. Sinon, si l'heure est strictement inférieure à 18, alors c'est l'après-midi.
  5. Sinon, c'est le soir.

  Logigramme (texte) :
  [Début] → [heure entre 0 et 23 ?] → Non → [Afficher "invalide"]
                                    → Oui → [heure < 12 ?] → Oui → [matin]
                                                                  → Non → [heure < 18 ?] → Oui → [après-midi]
                                                                                                        → Non → [soir]
*/
const heure = 14; // ou 9 (matin), 20 (soir), -1 (invalide) pour tester
let periode;
if (typeof heure !== "number" || Number.isNaN(heure) || heure < 0 || heure > 23) {
  periode = "invalide";
} else if (heure < 12) {
  periode = "matin";
} else if (heure < 18) {
  periode = "après-midi";
} else {
  periode = "soir";
}
document.getElementById("result").textContent = periode;
```
</details>

## Étape 2 — Coder et afficher

**Objectif concret** : le script affiche "matin", "après-midi" ou "soir" (ou "invalide") dans la page.

**Consigne actionnable** : après le commentaire de pseudocode, écris le code qui utilise une variable pour l'heure (tu peux la mettre en dur), des conditions `if/else if/else` pour choisir la plage, et met à jour le contenu de la zone d'affichage.

**Checklist** :
- [ ] Une variable pour l'heure
- [ ] Des conditions `if/else if/else` pour matin/après-midi/soir
- [ ] Mise à jour du DOM (ex. `getElementById`, `textContent`)

<details>
<summary>📚 Indice raisonnement</summary>

Une fois la règle écrite en pseudocode, on la traduit en code : une validation (`heure < 0 || heure > 23`), puis des comparaisons successives (`< 12`, `< 18`), et enfin l'affichage dans l'élément dont l'id est "result".
</details>

<details>
<summary>💡 Indice mots-clés</summary>

- `document.getElementById("result")`
- `.textContent = ...`
- `if (heure < 12) { ... } else if (heure < 18) { ... } else { ... }`
</details>

<details>
<summary>✅ Solution</summary>

```javascript
/*
  Pseudocode (créneau Planity — plage horaire) :
  1. On a une heure (nombre entier).
  2. Si l'heure n'est pas un nombre valide (NaN, undefined) ou pas entre 0 et 23 (inclus), alors afficher "invalide" et terminer.
  3. Si l'heure est strictement inférieure à 12, alors c'est le matin.
  4. Sinon, si l'heure est strictement inférieure à 18, alors c'est l'après-midi.
  5. Sinon, c'est le soir.

  Logigramme (texte) :
  [Début] → [heure entre 0 et 23 ?] → Non → [Afficher "invalide"]
                                    → Oui → [heure < 12 ?] → Oui → [matin]
                                                                  → Non → [heure < 18 ?] → Oui → [après-midi]
                                                                                                        → Non → [soir]
*/
const heure = 14; // ou 9 (matin), 20 (soir), -1 (invalide) pour tester
let periode;
if (typeof heure !== "number" || Number.isNaN(heure) || heure < 0 || heure > 23) {
  periode = "invalide";
} else if (heure < 12) {
  periode = "matin";
} else if (heure < 18) {
  periode = "après-midi";
} else {
  periode = "soir";
}
document.getElementById("result").textContent = periode;
```
</details>

## Pour aller plus loin

- **Tester plusieurs heures** : modifie la variable `heure` et recharge la page pour vérifier matin (9), après-midi (14), soir (20), invalide (-1 ou 25).
- **Validation robuste** : si l'heure peut venir d'une saisie utilisateur, penser à valider `Number.isNaN(heure)` en plus des bornes 0–23.
- **Logigramme visuel** : dessine le logigramme sur papier ou avec un outil (draw.io, Excalidraw) et garde-le dans ton dossier.
- **Réutiliser** : cette logique sera utile pour le projet Planity jeudi-vendredi (affichage des créneaux par plage).

**Rappel** : Avant de valider, explique à voix haute ton raisonnement (pseudocode → code) à un pair ou au formateur. En cas de blocage, utilise `console.log(heure)` pour tracer la valeur avant l'affichage.

## Auto-vérification

Depuis la racine du TP, lancer le grader :

```bash
./grader-bin/macos-arm64/grader
```

(ou équivalent selon ton OS)

## Convention d'implémentation

- Zone d'affichage : `id="result"` dans le HTML.
- Le script doit être chargé à la fin du body (ex. `<script src="script.js"></script>`).

## Critères grader (bloquants)

- Présence de `index.html` et `script.js`
- Zone d'affichage `id="result"` présente dans le HTML
- Script chargé depuis le HTML (ex. `<script src="script.js"></script>`)
- Commentaire contenant du pseudocode (étapes en français, structure logique claire avec validation et plages)
- Utilisation de conditions `if/else if/else` pour matin/après-midi/soir
- Mise à jour du DOM (getElementById + textContent ou innerHTML)

## Critères non bloquants

- Clarté du pseudocode, lisibilité du code, logigramme présent.
