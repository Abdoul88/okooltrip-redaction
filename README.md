# OkoolTrip Rédaction

Plugin Antigravity permettant de connecter le serveur MCP officiel **OkoolTrip — rédaction d'articles** (`https://redaction.okooltrip.sn/mcp`) et d'accompagner la rédaction, la relecture et l'enregistrement de brouillons pour le [Guide de Voyage OkoolTrip](https://okooltrip.sn/guide-voyage).

## Contenu du plugin

| Composant | Fichier | Rôle |
| --- | --- | --- |
| **Manifeste** | `plugin.json` | Métadonnées du plugin, logo et prompts suggérés |
| **Serveur MCP distant** | `mcp_config.json` (`articles`) | Connexion Streamable HTTP vers `https://redaction.okooltrip.sn/mcp` (OAuth 2.0 + PKCE + DCR) |
| **MCP App « Atelier OkoolTrip »** | `scripts/workshop-server.mjs` + `assets/workshop.html` | Bouton avec logo dans la barre latérale gauche (**Plugins**) + panneau latéral interactif pour la création et l'optimisation d'articles (Antigravity App) |
| **Agent Workshop** | `agents/okooltrip-workshop.md` | Agent principal dédié (`okooltrip-workshop`) pour démarrer une conversation d'atelier Création & Optimisation |
| **Règles éditoriales** | `rules/AGENTS.md` | Ligne éditoriale OkoolTrip (ton Teranga, précision terrain Sénégal, prix FCFA / `≈ €`, SEO, usage du scope `articles:draft`) |
| **Skill `/rediger-article`** | `skills/rediger-article/SKILL.md` | Workflow complet de cadrage, plan SEO, rédaction terrain, checklist qualité et enregistrement en brouillon via MCP |
| **Skill `/relire-article`** | `skills/relire-article/SKILL.md` | Audit éditorial et SEO d'un brouillon existant, réécriture ciblée et synchronisation MCP |

## Installation

### Depuis GitHub (Antigravity CLI)

```bash
agy plugin install https://github.com/Abdoul88/okooltrip-redaction
```

### Depuis un dossier local

```bash
agy plugin install ./okooltrip-redaction
```

Vous pouvez aussi copier le dossier `okooltrip-redaction/` dans :

- `.agents/plugins/` (au niveau d'un projet) ;
- `~/.gemini/config/plugins/` (au niveau global sur votre poste).

## Authentification OAuth 2.0

Le serveur `https://redaction.okooltrip.sn/mcp` expose les métadonnées OAuth 2.0 (`/.well-known/oauth-protected-resource/mcp` et `/.well-known/oauth-authorization-server`) avec :

- **Flux** : Authorization Code + PKCE (`S256`) et Refresh Token
- **Dynamic Client Registration (RFC 7591)** : `https://redaction.okooltrip.sn/register`
- **Scope** : `articles:draft`

Lors de la première utilisation dans Antigravity (**Plugins > Installed > OkoolTrip Rédaction**), le navigateur s'ouvre automatiquement pour autoriser la connexion.

> **Note pour l'administrateur du serveur MCP** : si `https://redaction.okooltrip.sn/register` applique une liste blanche de `redirect_uris`, autorisez les deux URL de callback Antigravity :
>
> - `https://antigravity.google/oauth-callback` (Antigravity App, CLI et IDE)
> - `https://antigravity.google.com/oauth/callback` (Antigravity Remote Agents)

## Exemples d'utilisation

- `/rediger-article` — lancer la rédaction complète d'un nouvel article (plan SEO, contenu terrain, FAQ et enregistrement en brouillon).
- `/relire-article` — auditer et améliorer un brouillon existant selon la ligne éditoriale OkoolTrip.
- Prompts directs :
  - *« Rédige un brouillon d'article sur les meilleures plages de la Petite Côte et enregistre-le dans OkoolTrip »*
  - *« Propose un plan SEO pour un guide sur le Sine-Saloum en janvier puis crée le brouillon »*

## Validation locale

```bash
agy plugin validate --strict .
```

## Licence

MIT — voir [LICENSE](LICENSE).
