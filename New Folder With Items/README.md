# README — 02-TP-logique-planity (w08)

## Objectifs de la séance

À l'issue de cette journée, tu seras capable de :
- Décomposer un problème en étapes (pseudocode) avant de coder
- Utiliser les valeurs truthy/falsy et les opérateurs `!`, `||`, `&&`, `??`, ternaire
- Simplifier des conditions avec des early returns
- Valider un formulaire avec `===` et `.trim()`

Ces notions sont indispensables au **projet Planity** (clone de prise de RDV) que tu construiras jeudi-vendredi.

## Contenu

Ce dossier contient les **6 mini-TP du mardi**. Chaque mini-TP cible un cluster de notions. Les apprenants les réalisent dans l'ordre, chacun dans son propre sous-dossier.

## Structure

```
02-TP-logique-planity/
├── README.md                     ← ce fichier
├── grader.mjs                    ← grader unique (évalue les 6 sous-dossiers)
├── grader-policy.json
├── grader-bin/
├── mini-01-pseudocode/           ← ~1h15 | décomposition, pseudocode avant de coder
├── mini-02-truthy-falsy/        ← ~45 min | 6 valeurs falsy, conditions
├── mini-03-operateurs/           ← ~1h | !, ||, &&
├── mini-04-conditions-early-return/  ← ~1h | conditions imbriquées, early returns
├── mini-05-ternaire-nullish/     ← ~1h | ternaire, ??
└── mini-06-pieges-validation/     ← ~1h15 | === vs ==, validation formulaire
```

## Les 6 mini-TP

| # | Slug | Notions couvertes | Durée |
|---|------|-------------------|-------|
| 01 | `pseudocode` | Décomposer un problème en étapes, pseudocode en commentaire, logigramme optionnel (losange/rectangle) | ~1h15 |
| 02 | `truthy-falsy` | Les 6 valeurs falsy, tout le reste truthy, utiliser dans une condition | ~45 min |
| 03 | `operateurs` | Opérateurs `!`, `||`, `&&` et leurs retours (court-circuit) | ~1h |
| 04 | `conditions-early-return` | Conditions imbriquées, early returns pour simplifier | ~1h |
| 05 | `ternaire-nullish` | Ternaire, `??` (nullish coalescing) | ~1h |
| 06 | `pieges-validation` | `===` vs `=`, validation simple (champs remplis, créneau libre) | ~1h15 |

**Rythme** : Prévoir des pauses ou debriefs de 5–10 min entre les mini-TP, et une marge de 30 min en fin de journée pour rattrapage ou synthèse.

## Contrat pédagogique

- Stack : HTML, CSS, JavaScript vanilla (pas de fetch, pas d'API cette semaine)
- Chaque mini-TP a **sa propre base de code** dans son sous-dossier
- Pseudocode obligatoire en commentaire pour les parties logiques
- **Accessibilité** : Les consignes s'adressent à tous les profils. Des adaptations (temps supplémentaire, support pair, rappels) sont possibles — n'hésite pas à en parler au formateur.

## Méthode

- **Raisonnement oral** : Avant de valider un mini-TP, expliquer à voix haute son raisonnement (pseudocode → code) à un pair ou au formateur.
- **Débogage** : En cas de blocage, utiliser `console.log` pour tracer les valeurs avant d'afficher le résultat.

## Auto-vérification

Depuis la racine de ce dossier, lancer le grader :

```bash
./grader-bin/macos-arm64/grader
```

ou selon votre OS :

```bash
./grader-bin/linux-x64/grader
./grader-bin/windows-x64/grader.exe
```

Le grader évalue les 6 mini-TP et affiche un résumé 🟢/🔴 par section.
