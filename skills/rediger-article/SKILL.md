---
name: rediger-article
description: >-
  Rédige un article complet pour le Guide de Voyage OkoolTrip (plan SEO,
  contenu terrain sur le Sénégal, métadonnées, FAQ) puis enregistre le brouillon
  via le serveur MCP redaction.okooltrip.sn. À utiliser lorsque l'utilisateur
  demande de créer, rédiger ou préparer un nouvel article OkoolTrip.
---

# Rédiger un article de voyage OkoolTrip

Ce workflow guide la création d'un article prêt à être relu dans le back-office éditorial OkoolTrip, du cadrage jusqu'à l'enregistrement du brouillon via MCP.

## Étape 1 — Cadrage éditorial

Si le sujet fourni par l'utilisateur est large ou incomplet, clarifier brièvement (ou proposer une hypothèse explicite) :

1. **Sujet et intention de recherche** : guide destination, budget, saisonnalité (« quand partir »), hébergement, gastronomie, transport ou actualité locale.
2. **Public prioritaire** : voyageurs internationaux, diaspora, familles, voyageurs résidents.
3. **Zone géographique et période** : région(s) du Sénégal concernées et saison visée.
4. **Objectif de conversion doux** : lien naturel vers un type de service OkoolTrip pertinent (hébergement, circuit, guide certifié, navette AIBD, *Trip Designer*).

## Étape 2 — Plan SEO et métadonnées

Construire avant la rédaction :

- **Titre H1** orienté bénéfice concret et intention de recherche (éviter les titres vagues).
- **Méta-title** (`50–60` caractères) et **méta-description** (`140–160` caractères).
- **Slug URL** court, en minuscules sans accents ni mots vides (ex. `casamance-guide-voyage-itineraire`).
- **Arborescence `H2` / `H3`** logique, couvrant les questions clés : où aller, quand y aller, comment s'y rendre, budget, bonnes pratiques terrain, FAQ.

Si l'utilisateur demande d'abord un plan ou si le sujet comporte des choix d'angle importants, valider le plan avant de rédiger tout l'article.

## Étape 3 — Rédaction terrain (ligne OkoolTrip)

Rédiger l'article en français soigné en appliquant ces principes :

- **Ouverture utile** : répondre dès le premier paragraphe à la question principale du lecteur, avec un résumé rapide si l'article est long.
- **Détails concrets du Sénégal** : quartiers, distances et temps de trajet réels depuis Dakar ou l'AIBD, saison sèche vs hivernage, conseils de transport local et respect des usages locaux.
- **Prix lisibles** : exprimer chaque budget en **FCFA** avec l'équivalent en **euros** (`≈ XX €`).
- **Mise en forme scannable** : paragraphes courts, sous-titres informatifs, tableaux comparatifs (ex. gammes d'hébergement ou météo par mois) et encadrés « Conseil OkoolTrip ».
- **FAQ finale** : 3 à 5 questions fréquentes avec réponses directes (2 à 4 phrases chacune).
- **Appel à l'action mesuré** : proposer une piste utile vers OkoolTrip (guide local certifié, hébergement, circuit ou navette) cohérente avec le sujet.

## Étape 4 — Contrôle qualité

Avant d'envoyer le brouillon, passer en revue la checklist dans [references/checklist-editorial.md](references/checklist-editorial.md) et corriger tout point faible (notamment les formulations génériques, l'absence de conversion FCFA/€ ou les informations non sourcées à marquer `[À vérifier]`).

## Étape 5 — Enregistrement du brouillon via MCP

1. Inspecter les outils disponibles sur le serveur MCP OkoolTrip (`https://redaction.okooltrip.sn/mcp`) afin de respecter exactement les champs attendus (titre, contenu Markdown/HTML, résumé/extrait, slug, catégorie, tags, métadonnées SEO, etc.).
2. Si un outil de lecture ou de recherche existe, vérifier si un brouillon proche existe déjà afin d'éviter un doublon.
3. Enregistrer l'article en **brouillon** via l'outil MCP approprié.
4. Restituer à l'utilisateur :
   - le récapitulatif du brouillon (titre, slug, méta-description, nombre de mots) ;
   - la confirmation retournée par le serveur MCP (identifiant ou lien du brouillon si fourni) ;
   - les éventuels points `[À vérifier]` à confirmer avant publication.

Si le serveur MCP n'est pas encore authentifié, indiquer à l'utilisateur de terminer la connexion OAuth dans **Plugins > Installed > OkoolTrip Rédaction**, puis proposer d'enregistrer le brouillon dès la reconnexion.
