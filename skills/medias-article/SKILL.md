---
name: medias-article
description: >-
  Génère des images et des vidéos courtes à la demande pour illustrer et
  promouvoir un article OkoolTrip sur le Sénégal (couverture 16:9, illustrations,
  formats Reels/Shorts 9:16, storyboard et génération vidéo via gemini-api/Veo
  ou outil vidéo connecté), avec noms de fichiers SEO et textes alternatifs alt.
  À utiliser lorsque l'utilisateur demande des images, visuels ou vidéos pour un
  article OkoolTrip.
---

# Générer des images et vidéos à la demande — OkoolTrip

Ce workflow crée les visuels (images et capsules vidéo courtes) adaptés à un article du Guide de Voyage **OkoolTrip**, uniquement à la demande de l'utilisateur.

## Étape 1 — Cadrage des médias demandés

Identifier (ou proposer un pack rapide) :
- **Article / sujet** : titre, région du Sénégal concernée, ambiance et saison.
- **Type de média** :
  - **Images** : couverture d'article (`16:9`), illustrations de sections (`4:3` ou `3:2`), visuel social (`1:1` ou `9:16`).
  - **Vidéo courte** : teaser d'article (`16:9`) ou capsule Reel / Short / TikTok (`9:16`, 6 à 30 secondes).
- **Direction visuelle OkoolTrip** : lumière naturelle du Sénégal (ocres, bleu atlantique, mangroves du Saloum, vert Casamance, architecture Saint-Louis/Gorée), réalisme photographique ou éditorial chaleureux, respectueux et authentique — jamais de clichés caricaturaux ni de texte illisible incrusté dans l'image.

## Étape 2 — Génération d'images à la demande

Pour chaque image demandée :
1. Préparer un prompt précis (sujet réel, lieu sénégalais cohérent, lumière, cadrage, absence de texte superposé).
2. Appeler l'outil natif **`generate_image`** d'Antigravity (ou un outil d'image exposé par `gemini-api` si l'utilisateur le demande explicitement) avec le ratio adapté (`16:9`, `4:3`, `3:2`, `1:1`, `9:16`) et un nom de fichier propre.
3. Livrer systématiquement pour chaque image :
   - l'image générée ;
   - le **nom de fichier SEO** recommandé (ex. `casamance-pirogue-bolongs-coucher-soleil.png`) ;
   - le **texte alternatif (`alt`)** descriptif (80 à 125 caractères, naturel, sans bourrage de mots-clés) ;
   - la **légende** et l'emplacement exact dans l'article (`sous H1`, `sous H2 Budget`, etc.).

## Étape 3 — Génération de vidéo à la demande

Pour chaque vidéo demandée :
1. Concevoir un **mini-storyboard** clair :
   - Format (`9:16` Reel/Short ou `16:9` teaser), durée cible ;
   - Découpage en 3 à 5 plans (visuel, mouvement de caméra, lumière) ;
   - Script voix-off / sous-titres en français (ton Teranga, accroche dans les 2 premières secondes, CTA final vers OkoolTrip).
2. **Génération vidéo** :
   - Si le plugin **`gemini-api`** (Veo) ou un autre serveur MCP vidéo connecté est disponible dans la session, proposer/lancer la génération vidéo directe via cet outil (en vérifiant les paramètres attendus : prompt, ratio, durée).
   - Si aucun outil de rendu vidéo n'est actif ou authentifié dans la session, fournir le **prompt vidéo Veo prêt à l'emploi** + la commande/procédure exacte pour le générer dès connexion, sans jamais prétendre qu'une vidéo a été rendue si elle ne l'a pas été.

## Étape 4 — Intégration dans le brouillon OkoolTrip

Si l'utilisateur souhaite rattacher les légendes, emplacements ou balises `alt` à son brouillon sur `https://redaction.okooltrip.sn/mcp`, inspecter les champs médias pris en charge par le serveur MCP **`articles`** et proposer la mise à jour du brouillon.
