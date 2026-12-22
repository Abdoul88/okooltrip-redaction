#!/usr/bin/env node
/**
 * Serveur MCP App (stdio) pour l'Atelier OkoolTrip — Création & Optimisation.
 *
 * Expose :
 * - L'outil `ouvrir_atelier_okooltrip` avec les entrypoints Antigravity
 *   `global` (bouton avec logo dans la barre latérale gauche sous Plugins)
 *   et `aux_pane` (panneau latéral à côté de la conversation).
 * - L'outil app-only `atelier_historique` pour persister les briefs récents
 *   dans ${PLUGIN_DATA}/workshop-history.json.
 * - La ressource UI `ui://okooltrip-redaction/workshop.html`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PLUGIN_ROOT = process.env.PLUGIN_ROOT
  ? resolve(process.env.PLUGIN_ROOT)
  : resolve(__dirname, '..');
const PLUGIN_DATA = process.env.PLUGIN_DATA
  ? resolve(process.env.PLUGIN_DATA)
  : join(tmpdir(), 'okooltrip-redaction-data');

const WORKSHOP_UI_URI = 'ui://okooltrip-redaction/workshop.html';
const WORKSHOP_HTML_PATH = join(PLUGIN_ROOT, 'assets', 'workshop.html');
const HISTORY_FILE_PATH = join(PLUGIN_DATA, 'workshop-history.json');
const MCP_APP_MIME_TYPE = 'text/html;profile=mcp-app';
const SERVER_INFO = {
  name: 'okooltrip-workshop',
  version: '1.2.0',
};
const MAX_HISTORY_ITEMS = 30;

function ensureDataDir() {
  if (!existsSync(PLUGIN_DATA)) {
    mkdirSync(PLUGIN_DATA, { recursive: true });
  }
}

function readHistory() {
  try {
    if (!existsSync(HISTORY_FILE_PATH)) {
      return [];
    }
    const raw = readFileSync(HISTORY_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

function writeHistory(items) {
  ensureDataDir();
  const safeItems = Array.isArray(items) ? items.slice(0, MAX_HISTORY_ITEMS) : [];
  writeFileSync(HISTORY_FILE_PATH, JSON.stringify(safeItems, null, 2), 'utf8');
  return safeItems;
}

function loadWorkshopHtml() {
  return readFileSync(WORKSHOP_HTML_PATH, 'utf8');
}

const TOOLS = [
  {
    name: 'ouvrir_atelier_okooltrip',
    title: 'Atelier OkoolTrip',
    description:
      "Ouvre l'Atelier OkoolTrip (création & optimisation NLP/SEO/GEO/E-E-A-T, analyse Firecrawl et médias image/vidéo à la demande) dans la barre latérale ou le panneau latéral d'Antigravity App.",
    inputSchema: {
      type: 'object',
      properties: {
        mode: {
          type: 'string',
          enum: ['creation', 'optimisation', 'medias'],
          description: "Onglet initial à afficher : 'creation', 'optimisation' ou 'medias'.",
        },
        sujet: {
          type: 'string',
          description: "Sujet, titre ou brouillon initial à pré-remplir dans l'atelier.",
        },
        region: {
          type: 'string',
          description: 'Région du Sénégal ciblée (ex. Dakar, Casamance, Sine-Saloum, Saint-Louis).',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    _meta: {
      ui: {
        resourceUri: WORKSHOP_UI_URI,
        visibility: ['model', 'app'],
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'global', title: 'Atelier OkoolTrip' },
          { type: 'aux_pane', title: 'Atelier OkoolTrip' },
        ],
      },
    },
  },
  {
    name: 'atelier_historique',
    title: "Historique des briefs de l'Atelier OkoolTrip",
    description:
      "Lit, enregistre ou supprime un brief de création, d'optimisation ou de médias dans le stockage persistant du plugin.",
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['list', 'save', 'delete'],
          description: 'Action à effectuer sur les briefs enregistrés.',
        },
        item: {
          type: 'object',
          description: 'Brief à enregistrer lorsque action vaut save.',
          properties: {
            id: { type: 'string' },
            mode: { type: 'string', enum: ['creation', 'optimisation', 'medias'] },
            titre: { type: 'string' },
            region: { type: 'string' },
            prompt: { type: 'string' },
            payload: { type: 'object' },
            updatedAt: { type: 'string' },
          },
        },
        id: {
          type: 'string',
          description: 'Identifiant du brief à supprimer lorsque action vaut delete.',
        },
      },
      required: ['action'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
];

const RESOURCES = [
  {
    uri: WORKSHOP_UI_URI,
    name: 'Atelier OkoolTrip',
    description:
      "Interface interactive de création et d'optimisation d'articles pour le Guide de Voyage OkoolTrip.",
    mimeType: MCP_APP_MIME_TYPE,
  },
];

function sendMessage(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function sendResult(id, result) {
  sendMessage({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message) {
  sendMessage({
    jsonrpc: '2.0',
    id,
    error: { code, message },
  });
}

function normalizeMode(raw) {
  if (raw === 'optimisation' || raw === 'medias') return raw;
  return 'creation';
}

function handleToolCall(name, args = {}) {
  if (name === 'ouvrir_atelier_okooltrip') {
    const mode = normalizeMode(args.mode);
    const sujet = typeof args.sujet === 'string' ? args.sujet.trim() : '';
    const region = typeof args.region === 'string' ? args.region.trim() : '';
    const history = readHistory();

    const modeLabel =
      mode === 'optimisation'
        ? 'Optimisation (/okooltrip-seo-nlp ou /relire-article)'
        : mode === 'medias'
          ? 'Médias Image & Vidéo (/medias-article)'
          : 'Création (/okooltrip-seo-nlp ou /rediger-article)';

    const summaryLines = [
      'Atelier OkoolTrip prêt (Création, Optimisation NLP/SEO/GEO/E-E-A-T, Firecrawl & Médias).',
      `- Mode initial : ${modeLabel}`,
    ];
    if (sujet) summaryLines.push(`- Sujet : ${sujet}`);
    if (region) summaryLines.push(`- Région : ${region}`);
    summaryLines.push(`- Briefs sauvegardés : ${history.length}`);
    summaryLines.push(
      'Dans Antigravity CLI, utilisez /okooltrip-seo-nlp, /rediger-article, /relire-article ou /medias-article (ou `agy --agent okooltrip-workshop`).'
    );

    return {
      content: [{ type: 'text', text: summaryLines.join('\n') }],
      structuredContent: {
        mode,
        sujet,
        region,
        history,
      },
    };
  }

  if (name === 'atelier_historique') {
    const action = args.action;
    if (action === 'list') {
      const history = readHistory();
      return {
        content: [{ type: 'text', text: `${history.length} brief(s) enregistré(s).` }],
        structuredContent: { history },
      };
    }

    if (action === 'save') {
      const item = args.item && typeof args.item === 'object' ? args.item : null;
      if (!item || typeof item.prompt !== 'string' || !item.prompt.trim()) {
        return {
          isError: true,
          content: [{ type: 'text', text: 'Brief invalide : le champ prompt est requis.' }],
        };
      }
      const id =
        typeof item.id === 'string' && item.id.trim()
          ? item.id.trim()
          : `brief-${Date.now()}`;
      const record = {
        id,
        mode: normalizeMode(item.mode),
        titre: String(item.titre || 'Brief OkoolTrip').slice(0, 140),
        region: String(item.region || '').slice(0, 80),
        prompt: String(item.prompt).slice(0, 12000),
        payload: item.payload && typeof item.payload === 'object' ? item.payload : {},
        updatedAt: new Date().toISOString(),
      };
      const existing = readHistory().filter((entry) => entry && entry.id !== id);
      const history = writeHistory([record, ...existing]);
      return {
        content: [{ type: 'text', text: `Brief « ${record.titre} » sauvegardé.` }],
        structuredContent: { saved: record, history },
      };
    }

    if (action === 'delete') {
      const targetId = typeof args.id === 'string' ? args.id.trim() : '';
      const history = writeHistory(readHistory().filter((entry) => entry && entry.id !== targetId));
      return {
        content: [{ type: 'text', text: 'Brief supprimé.' }],
        structuredContent: { history },
      };
    }

    return {
      isError: true,
      content: [{ type: 'text', text: `Action inconnue : ${String(action)}` }],
    };
  }

  return null;
}

function handleRequest(req) {
  const { id, method, params } = req;

  // Notifications without an id do not expect a JSON-RPC response.
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      const requestedVersion =
        params && typeof params.protocolVersion === 'string'
          ? params.protocolVersion
          : '2025-06-18';
      sendResult(id, {
        protocolVersion: requestedVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
      });
      return;
    }

    if (method === 'ping') {
      sendResult(id, {});
      return;
    }

    if (method === 'tools/list') {
      sendResult(id, { tools: TOOLS });
      return;
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const toolArgs = params?.arguments ?? {};
      const result = handleToolCall(toolName, toolArgs);
      if (!result) {
        sendError(id, -32602, `Outil inconnu : ${String(toolName)}`);
        return;
      }
      sendResult(id, result);
      return;
    }

    if (method === 'resources/list') {
      sendResult(id, { resources: RESOURCES });
      return;
    }

    if (method === 'resources/read') {
      const uri = params?.uri;
      if (uri !== WORKSHOP_UI_URI) {
        sendError(id, -32602, `Ressource introuvable : ${String(uri)}`);
        return;
      }
      const html = loadWorkshopHtml();
      sendResult(id, {
        contents: [
          {
            uri: WORKSHOP_UI_URI,
            mimeType: MCP_APP_MIME_TYPE,
            text: html,
            _meta: {
              ui: {
                prefersBorder: false,
              },
            },
          },
        ],
      });
      return;
    }

    sendError(id, -32601, `Méthode non prise en charge : ${String(method)}`);
  } catch (err) {
    sendError(id, -32603, err instanceof Error ? err.message : String(err));
  }
}

const rl = createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }
  handleRequest(parsed);
});
