---
name: rediger-article
description: >-
  Rédige un article complet pour le Guide de Voyage OkoolTrip (SEO, couche GEO
  citabilité IA, grille E-E-A-T /100, analyse concurrentielle Firecrawl, données
  marketing-mcp si dispo, prix FCFA/€) puis enregistre le brouillon via le
  serveur MCP redaction.okooltrip.sn. Peut aussi déclencher des images/vidéos à
  la demande.
---

# Rédiger un article de voyage OkoolTrip

Ce workflow crée un article prêt à être relu dans le back-office éditorial OkoolTrip, avec choix entre la **méthode complète NLP + SEO + GEO + E-E-A-T en 4 étapes validées** et le **mode express**.

## Choix du mode

- **Mode complet NLP + SEO + GEO + E-E-A-T** *(recommandé pour les articles piliers et requêtes concurrentielles)* : appliquer intégralement le workflow en 4 étapes validées du skill `okooltrip-seo-nlp` (collecte SERP/Top 3 avec **Firecrawl**, données GSC/Ads via **`marketing-mcp`** si disponible, analyse NLP, cadrage 2B, brief 14 sections, rédaction finale, score E-E-A-T /100 et brouillon MCP).
- **Mode express** *(création rapide sans pause entre étapes)* : suivre les 5 étapes ci-dessous.

---

## Étape 1 — Cadrage éditorial et collecte rapide (Firecrawl / `marketing-mcp`)

1. Clarifier (ou proposer une hypothèse explicite) : sujet et intention de recherche, région(s) du Sénégal, saison, public cible (voyageurs internationaux, diaspora, familles, résidents), service OkoolTrip à relier.
2. Si **Firecrawl** est actif et demandé : récupérer la SERP et la structure (`H1`/`H2`/`FAQ`/prix) des 2–3 meilleurs concurrents pour identifier les manques à combler.
3. Si **`marketing-mcp`** est actif : vérifier les requêtes et performances existantes (Search Console / Bing / Ads) sans jamais inventer de volume absent.

## Étape 2 — Plan SEO + GEO et métadonnées

Préparer avant la rédaction :
- **Méta-titre** (`≤ 60` car.) et **méta-description** (`140–160` car., nombre de caractères affiché).
- **Slug URL** propre (minuscules, tirets, sans accents).
- **Arborescence `H1` / `H2` / `H3`** + **fan-out GEO** (questions et sous-questions réellement posées aux assistants IA).

## Étape 3 — Rédaction terrain (ligne OkoolTrip + citabilité IA)

Rédiger en français soigné :
- **Introduction réponse d'abord** : réponse directe dans les 2–3 premières phrases.
- **Paragraphes extractibles (GEO)** : 2 à 4 phrases, 1 idée clé en tête, compréhensibles cités seuls ; blocs autonomes sous chaque H2.
- **Ancrage terrain Sénégal** : quartiers, distances réelles depuis Dakar/AIBD, saison sèche (nov.–mai) vs hivernage (juin–oct.), valorisation des acteurs locaux (esprit Teranga).
- **Transparence tarifaire** : prix en **FCFA** avec équivalent en **euros (`≈ XX €`)**.
- **Au moins un tableau comparatif** (budget, météo, gammes d'hébergement ou trajets) + **FAQ de 5 questions** (réponses directes 40–60 mots) + bloc **JSON-LD `FAQPage`**.
- **Zéro cliché ni remplissage IA** ; toute donnée non vérifiée est balisée `[À COMPLÉTER : ...]`.

## Étape 4 — Contrôle qualité et score E-E-A-T /100

Vérifier la checklist dans [references/checklist-editorial.md](references/checklist-editorial.md) et calculer le **score E-E-A-T sur 100** (Expérience /25, Expertise /25, Autorité /25, Fiabilité /25 + modificateur thématique, sans jamais inventer de preuve).

## Étape 5 — Enregistrement du brouillon MCP et médias à la demande

1. Inspecter les outils du serveur MCP **`articles`** (`https://redaction.okooltrip.sn/mcp`), vérifier l'absence de doublon si un outil de recherche existe, puis enregistrer l'article en **brouillon** (`articles:draft`).
2. Restituer le récapitulatif (méta, slug, nombre de mots, score E-E-A-T /100, statut/ID MCP, liste des `[À COMPLÉTER]`).
3. **À la demande uniquement** : proposer de générer les visuels (couverture, illustrations, capsule vidéo courte) via le skill `/medias-article`.
