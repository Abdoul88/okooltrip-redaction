# OkoolTrip Rédaction (`v1.2.0`)

Plugin Antigravity complet pour le [Guide de Voyage OkoolTrip](https://okooltrip.sn/guide-voyage) :

- **Méthode NLP + SEO + GEO + E-E-A-T /100 en 4 étapes validées** (Création & Optimisation)
- **Analyse concurrentielle Firecrawl** (SERP Top 3, scraping structure Hn/FAQ/prix, mapping interne)
- **Synergie `marketing-mcp`** (Google Search Console, Google Ads, Bing Webmaster Tools si installé)
- **Génération d'images et de vidéos courtes à la demande** (couverture 16:9, illustrations, Reels/Shorts 9:16 via `generate_image` et `gemini-api`/Veo)
- **Atelier visuel « Atelier OkoolTrip »** (bouton avec logo dans la barre latérale gauche + panneau latéral)
- **Connexion directe OAuth 2.0 au serveur MCP `https://redaction.okooltrip.sn/mcp`** (brouillons `articles:draft`)

## Contenu du plugin

| Composant | Fichier | Rôle |
| --- | --- | --- |
| **Manifeste & Logo** | `plugin.json`, `assets/logo.svg` | Métadonnées du plugin, icône barre latérale et prompts suggérés |
| **Serveur MCP distant (`articles`)** | `mcp_config.json` | Connexion Streamable HTTP vers `https://redaction.okooltrip.sn/mcp` (OAuth 2.0 + PKCE + DCR, scope `articles:draft`) |
| **MCP App « Atelier OkoolTrip » (`workshop`)** | `scripts/workshop-server.mjs`, `assets/workshop.html` | Bouton avec logo dans la barre latérale gauche (**Plugins**) + panneau latéral 3 onglets (**Création**, **Optimisation**, **Médias**) avec historique local des briefs |
| **Agent Workshop** | `agents/okooltrip-workshop.md` | Agent principal dédié (`okooltrip-workshop`) pour mener les sessions Création, Optimisation & Médias |
| **Règles éditoriales** | `rules/AGENTS.md` | Ligne Teranga, terrain Sénégal, prix FCFA / `≈ €`, couche GEO, E-E-A-T /100, zéro contenu IA creux |
| **Skill `/okooltrip-seo-nlp`** | `skills/okooltrip-seo-nlp/SKILL.md` + `references/` | Méthode complète NLP + SEO + GEO + E-E-A-T /100 en 4 étapes validées (Firecrawl + `marketing-mcp` + brouillon MCP) |
| **Skill `/rediger-article`** | `skills/rediger-article/SKILL.md` | Création complète ou express + checklist SEO/GEO/E-E-A-T + brouillon MCP |
| **Skill `/relire-article`** | `skills/relire-article/SKILL.md` | Audit chiffré (`/75` + E-E-A-T `/100`), réécriture GEO/Teranga et synchronisation MCP |
| **Skill `/medias-article`** | `skills/medias-article/SKILL.md` | Génération d'images (`generate_image`, noms SEO + `alt`) et de vidéos courtes (storyboard + `gemini-api`/Veo) à la demande |

## Installation / Mise à jour

```bash
agy plugin uninstall okooltrip-redaction
agy plugin install https://github.com/Abdoul88/okooltrip-redaction
```

## Authentification OAuth 2.0

Le serveur `https://redaction.okooltrip.sn/mcp` expose OAuth 2.0 + PKCE (`S256`) + Dynamic Client Registration (`https://redaction.okooltrip.sn/register`) avec le scope `articles:draft`. Connectez-vous dans **Plugins > Installed > OkoolTrip Rédaction** (ou `/plugin` dans `agy`).

## Validation locale

```bash
agy plugin validate --strict .
```

## Licence

MIT — voir [LICENSE](LICENSE).
