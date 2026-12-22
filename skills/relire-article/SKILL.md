---
name: relire-article
description: >-
  Relit, audite et améliore un brouillon d'article OkoolTrip (clarté, SEO,
  ancrage terrain Sénégal, prix FCFA/€, ton Teranga) et met à jour le brouillon
  via le serveur MCP redaction.okooltrip.sn. À utiliser lorsque l'utilisateur
  souhaite corriger, enrichir ou optimiser un article existant.
---

# Relire et optimiser un article OkoolTrip

Ce workflow permet d'auditer un texte existant (collé dans le chat, issu d'un fichier local ou récupéré depuis le serveur MCP OkoolTrip si un outil de lecture est exposé) puis de proposer une version améliorée.

## Étape 1 — Récupération du brouillon

1. Si l'utilisateur fournit un identifiant ou un titre d'article stocké dans OkoolTrip, consulter les outils disponibles sur le serveur MCP `https://redaction.okooltrip.sn/mcp` pour charger le brouillon.
2. Sinon, travailler à partir du texte ou du fichier fourni par l'utilisateur.

## Étape 2 — Diagnostic éditorial et SEO

Évaluer l'article selon cinq axes et présenter un diagnostic synthétique (points forts + améliorations prioritaires) :

1. **Intention et structure SEO** : pertinence du `H1`, qualité du chapô, clarté des `H2`/`H3`, méta-description (`140–160` caractères), présence d'une FAQ.
2. **Précision terrain Sénégal** : cohérence géographique, temps de trajet, saisonnalité, conseils réellement exploitables sur place.
3. **Prix et transparence** : présence systématique des montants en **FCFA** et de leur équivalent en **euros** (`≈ XX €`), signalement des données potentiellement obsolètes ou `[À vérifier]`.
4. **Style et ton Teranga** : suppression des tournures génériques ou redondantes, phrases fluides, valorisation des acteurs locaux.
5. **Maillage et conversion douce** : pertinence des renvois vers les offres OkoolTrip (hébergements, circuits, guides certifiés, navettes AIBD, autres guides).

## Étape 3 — Réécriture ciblée

Produire la version améliorée en conservant la voix et les informations validées par l'auteur, sans inventer de faits nouveaux. Lister clairement les changements clés effectués.

## Étape 4 — Synchronisation avec le serveur MCP

- Demander confirmation avant d'écraser un brouillon existant (sauf si l'utilisateur a déjà demandé la mise à jour directe).
- Si le serveur MCP expose un outil de mise à jour ou de création de brouillon, enregistrer la version révisée en respectant le schéma attendu et retourner le statut de l'opération.
