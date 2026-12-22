---
name: relire-article
description: >-
  Audite, compare et optimise un brouillon ou article OkoolTrip existant
  (analyse concurrentielle Firecrawl, scorecard 15 critères /75, score E-E-A-T
  /100 avant/après, couche GEO citabilité IA, prix FCFA/€, ton Teranga) puis
  synchronise le brouillon via redaction.okooltrip.sn. Peut générer images et
  vidéos à la demande.
---

# Relire et optimiser un article OkoolTrip

Ce workflow audite un article existant (collé, fichier local, URL publique scrapée via **Firecrawl**, ou brouillon récupéré depuis `https://redaction.okooltrip.sn/mcp`), le compare aux standards SEO/GEO/E-E-A-T et produit une version nettement supérieure.

## Choix du mode

- **Optimisation approfondie (NLP + SERP Firecrawl + 4 étapes validées)** : suivre le mode `OPTIMISATION` du skill `okooltrip-seo-nlp` (scraping Top 3 Firecrawl + données `marketing-mcp` si disponible + validation d'Abdoul à chaque étape).
- **Optimisation directe** : suivre les 4 étapes ci-dessous.

---

## Étape 1 — Collecte du brouillon et contexte concurrentiel

1. Charger l'article cible (via le serveur MCP `articles`, Firecrawl si URL publiée, ou texte fourni).
2. Si **Firecrawl** est activé et demandé : analyser rapidement le Top 3 SERP sur le mot-clé cible pour repérer les angles, tableaux et FAQ manquants.
3. Si **`marketing-mcp`** est activé : relever les requêtes/clics/positions Search Console de la page pour cibler les quick wins SEO.

## Étape 2 — Diagnostic chiffré (Scorecard /75 + E-E-A-T /100 + GEO)

Produire un diagnostic clair :
1. **Scorecard sur 15 critères (`/75`)** : ton Teranga, style, intentions, structure, profondeur terrain Sénégal, intro réponse d'abord, Hn, mots-clés, richesse sémantique, transparence FCFA/€, CTA, réassurance, SEO on-page/schema, différenciation, conversion & citabilité IA.
2. **Score E-E-A-T sur 100** (Expérience /25, Expertise /25, Autorité /25, Fiabilité /25 + modificateur thématique) + fraîcheur éditoriale.
3. **Audit GEO & anti-contenu creux** : passages génériques/IA à supprimer (extrait → correction), paragraphes trop longs ou non extractibles, données manquantes ou à actualiser.
4. **Plan d'action priorisé** (`P1 / P2 / P3`, impact × effort).

## Étape 3 — Réécriture ciblée

Produire la version optimisée en conservant les faits validés de l'auteur (sans jamais inventer de chiffre ni d'expérience) :
- Intro réponse d'abord, paragraphes 2–4 phrases extractibles, blocs autonomes sous chaque H2 ;
- Prix vérifiés en **FCFA (`≈ €`)**, au moins un tableau comparatif, FAQ (≥ 5 questions) + JSON-LD `FAQPage` ;
- Tableau **avant / après** sur la scorecard `/75` et le score **E-E-A-T /100**, + liste des changements majeurs et placeholders `[À COMPLÉTER]`.

## Étape 4 — Synchronisation MCP et médias à la demande

- Demander confirmation avant d'écraser un brouillon existant (sauf demande explicite).
- Mettre à jour le brouillon via le serveur MCP **`articles`** (`https://redaction.okooltrip.sn/mcp`, scope `articles:draft`).
- **À la demande uniquement** : proposer de générer ou renouveler les visuels/vidéo via `/medias-article`.
