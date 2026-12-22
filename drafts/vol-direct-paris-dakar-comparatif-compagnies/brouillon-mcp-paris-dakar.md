# Pack Brouillon MCP — `https://redaction.okooltrip.sn/mcp` (`articles:draft`)

Ce pack regroupe tous les champs prêts à envoyer au serveur MCP **`articles`** depuis votre session **Antigravity Desktop** ou **`agy` CLI** connectée en OAuth au plugin `okooltrip-redaction`.

---

## 1. Métadonnées du brouillon

```yaml
title: "Vols directs Paris–Dakar et compagnies aériennes : le comparatif complet (direct ou escale)"
slug: "vol-direct-paris-dakar-comparatif-compagnies"
meta_title: "Vols directs Paris Dakar : compagnies & escales | OkoolTrip"
meta_description: "Air France, Air Sénégal, Transavia ou vol avec escale : comparez durées, bagages, services et prix en FCFA/€ pour choisir votre vol Paris-Dakar."
category: "vols"
author: "Abdoul Doro Diallo"
updated_at: "2026-12-22"
status: "draft"
tags:
  - "vols directs Paris Dakar"
  - "Paris Dakar vol direct"
  - "Air France Paris Dakar"
  - "Air Sénégal Paris Dakar"
  - "Vol Paris Dakar Transavia"
cover_image_filename: "vols-directs-paris-dakar-aeroport-blaise-diagne.webp"
cover_image_alt: "Avion long-courrier en approche au-dessus de la côte atlantique et des baobabs près de Dakar au coucher du soleil"
```

---

## 2. Visuels WebP légers à téléverser dans la médiathèque (`redaction.okooltrip.sn`)

1. **Couverture (`1200 × 675 px`, 66 Ko)** : `vols-directs-paris-dakar-aeroport-blaise-diagne.webp`
   - `alt` : `Avion long-courrier en approche au-dessus de la côte atlantique et des baobabs près de Dakar au coucher du soleil`
2. **Illustration 1 (`900 × 600 px`, 65 Ko)** : `hublot-vol-paris-dakar-cote-atlantique-senegal.webp`
   - `alt` : `Vue depuis le hublot d'un avion sur la côte atlantique et les plages de la presqu'île du Cap-Vert à Dakar`
3. **Illustration 2 (`900 × 600 px`, 68 Ko)** : `arrivee-aeroport-blaise-diagne-ter-dakar-senegal.webp`
   - `alt` : `Sortie ensoleillée de l'aéroport international Blaise-Diagne à Diass avec voyageurs rejoignant les transferts privés et la gare du TER`

---

## 3. Corps HTML simpliste (sans base64, natif `okooltrip.sn`, sommaire replié + comparateur + JSON-LD)

*(Remplacez `/uploads/...` par les URLs renvoyées par votre médiathèque après upload des 2 illustrations WebP.)*

```html
<!-- Sommaire replié par défaut -->
<details style="margin:0 0 24px;background:#FFF7EC;border:1px solid #E7E2DA;border-radius:12px;">
  <summary style="list-style:none;cursor:pointer;padding:13px 16px;font-size:14px;font-weight:700;color:#111827;display:flex;align-items:center;justify-content:space-between;">
    <span>Au sommaire (9 parties)</span>
    <span style="color:#FD541E;font-size:13px;" aria-hidden="true">▼</span>
  </summary>
  <ol style="margin:0;padding:8px 16px 16px 34px;border-top:1px solid #E7E2DA;font-size:14px;line-height:1.8;">
    <li><a href="#comparateur" style="color:#374151;text-decoration:none;">Comparateur pratique Paris–Dakar (bagages inclus)</a></li>
    <li><a href="#compagnies-directes" style="color:#374151;text-decoration:none;">Quelles compagnies proposent un vol direct Paris–Dakar ?</a></li>
    <li><a href="#duel-air-france-air-senegal" style="color:#374151;text-decoration:none;">Air France vs Air Sénégal : le duel des vols directs</a></li>
    <li><a href="#transavia-paris-dakar" style="color:#374151;text-decoration:none;">Vol Paris–Dakar avec Transavia : Orly vs province</a></li>
    <li><a href="#vols-avec-escale" style="color:#374151;text-decoration:none;">Vols avec escale : meilleures compagnies et hubs</a></li>
    <li><a href="#duree-porte-a-porte" style="color:#374151;text-decoration:none;">Durée du trajet : temps de vol vs porte-à-porte et TER AIBD</a></li>
    <li><a href="#services-bagages-vrai-cout" style="color:#374151;text-decoration:none;">Services à bord, bagages et vrai coût valise incluse</a></li>
    <li><a href="#criteres-de-choix" style="color:#374151;text-decoration:none;">Six critères pour choisir selon votre profil</a></li>
    <li><a href="#faq" style="color:#374151;text-decoration:none;">Questions fréquentes</a></li>
  </ol>
</details>

<p>Quand on prépare un voyage entre Paris et Dakar, la première surprise vient souvent du décalage entre les idées reçues et la réalité des pistes. Seules deux compagnies assurent aujourd'hui des <strong>vols directs Paris–Dakar</strong> : <strong>Air France</strong> et <strong>Air Sénégal</strong>, toutes deux au départ de Roissy-Charles-de-Gaulle (CDG) vers l'aéroport international Blaise-Diagne (AIBD, code DSS), en <strong>5 h 30 à 6 heures</strong>. Aucun vol direct régulier ne part de Paris-Orly vers la capitale sénégalaise, et <strong>Transavia</strong> ne relie Dakar sans escale que depuis sept villes de province en saison.</p>

<p>Accepter une correspondance à Casablanca, Lisbonne, Madrid, Bruxelles, Barcelone ou Istanbul porte le trajet entre <strong>8 h 30 et 15 heures</strong>, mais allège souvent la facture de <strong>65 600 à 164 000 FCFA (≈ 100 à 250 €)</strong> sur un aller-retour. Encore faut-il comparer à bagages égaux : un billet affiché sans valise en soute perd vite son avantage au moment de payer. Ce comparatif — chiffré en francs CFA et en euros (parité fixe officielle : 1 € = 655,957 FCFA, arrondie à 1 € ≈ 656 FCFA) — passe en revue les compagnies, la durée porte-à-porte, les services à bord et les vrais critères pour choisir sans regret.</p>

<!-- Comparateur simpliste natif -->
<section id="comparateur" style="margin:26px 0 30px;padding:18px;border:1px solid #E7E2DA;border-radius:14px;background:#FFF9F6;">
  <div style="font-size:16px;font-weight:700;color:#111827;margin:0 0 12px;">Comparer les compagnies Paris → Dakar (bagages inclus)</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;font-size:13px;">
    <select id="ok-type" aria-label="Type de vol" style="font-size:13px;color:#111827;background:#FFFFFF;border:1px solid #E7E2DA;border-radius:8px;padding:7px 10px;">
      <option value="all">Directs + escales</option>
      <option value="direct">Vols directs (CDG)</option>
      <option value="escale">Avec escale (CDG / Orly)</option>
      <option value="province">Province &amp; Bruxelles</option>
    </select>
    <select id="ok-bag" aria-label="Bagages en soute" style="font-size:13px;color:#111827;background:#FFFFFF;border:1px solid #E7E2DA;border-radius:8px;padding:7px 10px;">
      <option value="0">Cabine seule (0 valise)</option>
      <option value="1" selected>1 valise de 23 kg</option>
      <option value="2">2 valises de 23 kg</option>
    </select>
    <select id="ok-season" aria-label="Période" style="font-size:13px;color:#111827;background:#FFFFFF;border:1px solid #E7E2DA;border-radius:8px;padding:7px 10px;">
      <option value="mid" selected>Moyenne saison (mars, mai, oct.–nov.)</option>
      <option value="peak">Haute saison (été, Noël)</option>
    </select>
    <select id="ok-curr" aria-label="Devise" style="font-size:13px;color:#111827;background:#FFFFFF;border:1px solid #E7E2DA;border-radius:8px;padding:7px 10px;">
      <option value="both" selected>FCFA + €</option>
      <option value="fcfa">FCFA seul</option>
      <option value="eur">Euros seuls</option>
    </select>
  </div>
  <div style="overflow-x:auto;border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
      <thead>
        <tr>
          <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:10px 12px;">Compagnie</th>
          <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:10px 12px;">Départ &amp; escale</th>
          <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:10px 12px;">Durée</th>
          <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:10px 12px;">Bagages</th>
          <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:right;padding:10px 12px;">Estimation A/R</th>
        </tr>
      </thead>
      <tbody id="ok-comp-body"></tbody>
    </table>
  </div>
  <div style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;color:#6B7280;">
    <span>Ordres de grandeur indicatifs fin 2026 (non contractuels).</span>
    <a href="https://okooltrip.sn/vols" style="display:inline-block;background:#FD541E;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:700;padding:8px 16px;border-radius:999px;">Voir les prix du jour →</a>
  </div>
</section>

<h2 id="compagnies-directes" style="color:#F24F1C;">Quelles compagnies proposent un vol direct Paris–Dakar ?</h2>
<p>Un <strong>Paris–Dakar vol direct</strong> emprunte toujours le même couloir : départ de Paris-Charles-de-Gaulle (CDG) et atterrissage à l'aéroport international Blaise-Diagne (AIBD / <strong>DSS</strong>), situé à Diass à environ 45 à 55 kilomètres de Dakar. L'ancien aéroport Léopold-Sédar-Senghor de Yoff n'accueille plus les vols commerciaux depuis décembre 2017, même si le code « DKR » continue d'apparaître sur certains moteurs pour désigner la ville.</p>
<p>Deux transporteurs se partagent cette ligne sans escale toute l'année : <strong>Air France</strong> et <strong>Air Sénégal</strong>, soit une moyenne de quatorze rotations directes par semaine, renforcée en période estivale. Quant à <strong>Corsair</strong>, souvent citée par habitude, la compagnie a cessé de desservir Dakar dès janvier 2019 pour recentrer son réseau sur Abidjan, Bamako et Cotonou.</p>
<p>Ce duopole explique le niveau soutenu des prix au départ de Paris. Entre la diaspora sénégalaise, les voyages professionnels et la saison sèche touristique (de novembre à mai), les avions se remplissent tôt : sur cette ligne, les billets directs de dernière minute sont presque toujours les plus chers.</p>

<h2 id="duel-air-france-air-senegal" style="color:#F24F1C;">Air France vs Air Sénégal : le duel des vols directs Paris–Dakar</h2>
<p>Sur le papier, Air France et Air Sénégal relient Roissy à Diass dans les mêmes délais. Dans les faits, la flotte exploitée, la ponctualité, la franchise bagages et la protection juridique séparent nettement les deux offres.</p>

<div style="overflow-x:auto;border:1px solid #E7E2DA;border-radius:14px;margin:20px 0 24px;background:#FFFFFF;">
  <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
    <thead>
      <tr>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Critère</th>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Air France (AF718 / AF719)</th>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Air Sénégal (HC403 / HC404)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Fréquence</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Quotidien toute l'année (jusqu'à 10/sem. en été)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Quotidien annoncé (ajustements ponctuels)</td></tr>
      <tr style="background:#FFF7EC;"><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Appareils</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Flotte propre Boeing 777</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Avions loués avec équipage (ACMI : B777-200ER / A330-300)</td></tr>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Soute (Éco)</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">0 kg en <em>Light</em> · 1 × 23 kg en <em>Standard</em></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>2 × 23 kg inclus</strong> (vérifier sur l'e-billet)</td></tr>
      <tr style="background:#FFF7EC;"><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Cabine</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">1 bagage + 1 accessoire (12 kg total)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">8 à 12 kg selon sources (viser 8 kg max)</td></tr>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Classes</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Economy, Premium Economy, Business</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Economy, Business (Premium absente sur certains avions loués)</td></tr>
      <tr style="background:#FFF7EC;"><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Fidélité</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Flying Blue (SkyTeam)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Teranga (hors alliance)</td></tr>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>CE 261/2004</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Aller <strong>et</strong> retour couverts</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Aller Paris → Dakar uniquement</td></tr>
    </tbody>
  </table>
</div>

<h3 style="color:#F24F1C;">Air France Paris–Dakar : régularité et confort prévisible</h3>
<p>Réserver un vol <strong>Air France Paris Dakar</strong> revient d'abord à miser sur la fiabilité. La compagnie opère ses propres gros-porteurs Boeing 777 avec écrans individuels, repas chaud inclus et un réseau de réacheminement solide en cas d'imprévu. Pour les voyageurs qui enchaînent avec un TGV ou un rendez-vous à Dakar, cette stabilité compte autant que le prix.</p>
<p>Le point de vigilance se cache dans les gammes tarifaires. Hors vacances scolaires, un aller-retour démarre souvent entre <strong>459 200 et 524 800 FCFA (≈ 700 à 800 €)</strong>, mais ce prix d'appel correspond au tarif <em>Light</em> sans valise en soute. Avant de payer, comparez toujours l'ajout d'une valise en ligne avec le billet <em>Standard</em>, qui inclut 23 kg et assouplit les conditions de modification. Tous les détails sur les terminaux et cabines sont regroupés dans notre guide du <a href="https://okooltrip.sn/guide-voyage/vols/vol-paris-dakar-air-france">vol Paris–Dakar avec Air France</a>.</p>

<h3 style="color:#F24F1C;">Air Sénégal Paris–Dakar : deux valises incluses mais vigilance horaire</h3>
<p>Pour les familles et la diaspora, <strong>Air Sénégal Paris Dakar</strong> conserve un avantage concret : <strong>deux bagages de 23 kg inclus en soute</strong> en classe économique. Quand on transporte des effets personnels et des cadeaux, ces 46 kg évitent jusqu'à 131 200 FCFA (≈ 200 €) d'excédent aller-retour. Les billets oscillent couramment autour de <strong>524 800 à 606 800 FCFA (≈ 800 à 925 €)</strong>, ce qui redevient avantageux face à Air France dès la deuxième valise.</p>
<p>Sur le plan opérationnel, mieux vaut partir averti. Les deux Airbus A330neo propres à la compagnie étant immobilisés depuis 2025, la rotation Paris–Dakar est assurée par des avions loués avec équipage (contrats ACMI : Boeing 777-200ER puis Airbus A330-300 fin 2026). La cabine réelle peut donc différer des photos promotionnelles, et les retards ou changements d'horaires reviennent régulièrement dans les avis passagers.</p>
<div style="margin:20px 0;padding:14px 16px;background:#FFF7EC;border:1px solid #E7E2DA;border-radius:12px;font-size:14.5px;">
  <p style="margin:0;"><strong>Bon réflexe sur Air Sénégal :</strong> réservez en direct sur <a href="https://flyairsenegal.com/" target="_blank" rel="noopener">le site officiel d'Air Sénégal</a> pour recevoir les alertes d'horaires sans intermédiaire, et gardez une nuit de marge avant tout vol intérieur vers Ziguinchor ou Cap Skirring (où la franchise retombe à 1 × 23 kg). Au départ de Paris, le <a href="https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_fr.htm" target="_blank" rel="noopener">règlement européen CE 261/2004</a> prévoit jusqu'à <strong>393 600 FCFA (600 €)</strong> d'indemnisation en cas de retard de plus de trois heures ou d'annulation injustifiée, mais il ne couvre pas le retour Dakar → Paris sur une compagnie non européenne.</p>
</div>

<h2 id="transavia-paris-dakar" style="color:#F24F1C;">Vol Paris–Dakar avec Transavia : ce qui existe vraiment entre Orly et la province</h2>
<p>La recherche <strong>« Vol Paris Dakar Transavia »</strong> alimente un malentendu fréquent : non, <strong>Transavia ne propose pas de vol direct régulier entre Paris-Orly et Dakar</strong>. Si son nom ressort sur une recherche Paris–Dakar, il s'agit d'un itinéraire avec correspondance via son outil <em>Smart Connect</em>.</p>
<p>La confusion tient à deux faits bien réels. Depuis Paris-Orly, Transavia dessert le Sénégal en direct uniquement vers <strong>Cap Skirring</strong> en Casamance, durant la saison touristique. En revanche, la compagnie low-cost du groupe Air France-KLM assure des vols directs vers Dakar (en Boeing 737-800) depuis <strong>sept aéroports de province</strong> en hiver (fin octobre à fin mars, parfois prolongés) : <strong>Bordeaux, Lille, Lyon, Marseille, Nantes, Nice et Toulouse</strong>.</p>
<p>Certains voyageurs franciliens en profitent en combinant un TGV d'une heure vers <strong>Lille</strong> (ou vers Nantes) avec un vol direct Transavia, dont les allers simples démarrent vers <strong>65 600 à 98 400 FCFA (≈ 100 à 150 €)</strong> hors soute. Faites toutefois l'addition complète — billet de train, marge de sécurité (un retard SNCF n'engage pas la compagnie), valise en soute payante et absence de repas gratuit — avant de conclure à une bonne affaire. Le détail par aéroport figure dans notre guide des <a href="https://okooltrip.sn/guide-voyage/vols/villes-francaises-vols-dakar">villes françaises desservant Dakar</a>.</p>

<h2 id="vols-avec-escale" style="color:#F24F1C;">Vols Paris–Dakar avec escale : les meilleures compagnies et leurs hubs</h2>
<p>Accepter une escale ouvre l'accès à <strong>Paris-Orly</strong> — relié au centre de Paris par la ligne 14 du métro — et fait souvent économiser <strong>65 600 à 164 000 FCFA (≈ 100 à 250 €)</strong> par aller-retour, voire davantage en juillet-août et à Noël.</p>
<p><strong>Royal Air Maroc (via Casablanca)</strong> est la correspondance la plus connue depuis CDG et Orly : 8 h 30 à 12 heures de trajet et une franchise bagages souvent avantageuse selon la classe choisie. <strong>TAP Air Portugal (via Lisbonne)</strong> mise sur un terminal compact et plusieurs créneaux quotidiens, mais son tarif <em>Discount</em> exclut la soute. <strong>Iberia (via Madrid)</strong> affiche régulièrement les prix les plus bas (dès <strong>249 300 à 393 600 FCFA / ≈ 380 à 600 €</strong> hors bagage), avec un terminal 4S vaste et un personnel peu francophone.</p>
<p>Pour un confort supérieur, <strong>Brussels Airlines (via Bruxelles)</strong> se distingue par sa ponctualité, ses Airbus A330 en configuration 2-4-2 et ses arrivées à Dakar en journée. Aux deux extrémités du marché, <strong>Vueling</strong> (via Barcelone depuis Orly) cible les voyageurs très légers avec un service 100 % payant, tandis que <strong>Turkish Airlines</strong> (via Istanbul) offre un excellent confort long-courrier au prix d'un long détour de 13 h 30 à 17 heures.</p>
<p>Quelle que soit la compagnie, achetez toujours vos deux tronçons sur un <strong>billet unique</strong> (même référence de dossier) pour être protégé en cas de retard, et évitez les escales de moins de <strong>1 h 30 à 2 heures</strong>.</p>

<figure style="margin:24px 0;">
  <img src="/uploads/hublot-vol-paris-dakar-cote-atlantique-senegal.webp" alt="Vue depuis le hublot d'un avion sur la côte atlantique et les plages de la presqu'île du Cap-Vert à Dakar" style="width:100%;max-width:640px;max-height:340px;object-fit:cover;border-radius:10px;display:block;" loading="lazy" />
  <figcaption style="font-size:13px;color:#6B7280;margin-top:8px;">En approche de Dakar : moins de six heures de vol sans escale depuis Roissy-CDG.</figcaption>
</figure>

<h2 id="duree-porte-a-porte" style="color:#F24F1C;">Durée du trajet : temps de vol affiché vs réalité porte-à-porte</h2>
<p>La fatigue réelle ne se lit pas sur le seul temps de vol. Sur un <strong>vol direct depuis Roissy-CDG</strong> (5 h 45 dans les airs), comptez <strong>10 à 11 heures porte-à-porte</strong> en ajoutant l'accès à l'aéroport, les 2 h 30 à 3 heures d'anticipation et le transfert depuis l'AIBD. Sur une escale de 10 à 12 heures, le voyage complet atteint facilement <strong>15 à 17 heures</strong>.</p>
<p>À l'aller, le décalage horaire joue pour vous : il est <strong>une heure plus tôt</strong> à Dakar en hiver et <strong>deux heures plus tôt</strong> en été. Surveillez pourtant l'heure locale d'atterrissage. Beaucoup de correspondances (Casablanca, Madrid, Lisbonne) se posent entre <strong>23 heures et 2 heures du matin</strong>, ce qui change complètement l'organisation de la sortie d'aéroport.</p>

<h3 style="color:#F24F1C;">Rejoindre Dakar ou Saly depuis l'AIBD</h3>
<p>Depuis le <strong>28 septembre 2026</strong>, le <strong>TER (Train Express Régional)</strong> relie directement l'AIBD à la gare de Dakar-Plateau en <strong>environ 55 minutes</strong>, sans embouteillages, pour environ <strong>4 000 FCFA (≈ 6 €)</strong> en seconde classe et <strong>7 500 FCFA (≈ 11,50 €)</strong> en première classe. Pour une arrivée en journée avec un bagage raisonnable, c'est l'option la plus fluide.</p>
<p>De nuit, en famille ou si vous rejoignez directement <strong>Saly, la Somone ou Mbour</strong> (à 35–45 minutes de Diass, plus proches que Dakar), la route reste préférable. Un taxi officiel se négocie autour de <strong>20 000 à 30 000 FCFA (≈ 30 à 46 €)</strong> selon l'horaire. Pour arriver l'esprit libre sans négocier à minuit, vous pouvez réserver une <a href="https://okooltrip.sn/navettes">navette privée AIBD OkoolTrip dès 15 000 FCFA (≈ 23 €)</a>, péages inclus et suivi de vol en direct. Retrouvez tous les détails pratiques dans notre <a href="https://okooltrip.sn/guide-voyage/vols/aeroport-international-dakar-aibd">guide de l'aéroport Blaise-Diagne</a>.</p>

<figure style="margin:24px 0;">
  <img src="/uploads/arrivee-aeroport-blaise-diagne-ter-dakar-senegal.webp" alt="Sortie ensoleillée de l'aéroport international Blaise-Diagne à Diass avec voyageurs rejoignant les transferts privés et la gare du TER" style="width:100%;max-width:640px;max-height:340px;object-fit:cover;border-radius:10px;display:block;" loading="lazy" />
  <figcaption style="font-size:13px;color:#6B7280;margin-top:8px;">À la sortie de l'AIBD (Diass) : accès direct au TER en journée ou transfert privé vers Dakar et la Petite Côte.</figcaption>
</figure>

<h2 id="services-bagages-vrai-cout" style="color:#F24F1C;">Services à bord, bagages et vrai coût « valise incluse »</h2>
<p>Comparer deux tarifs sans vérifier la franchise en soute fausse presque toujours le résultat. En moyenne saison (mars, mai ou novembre hors vacances), l'ajout d'une ou deux valises de 23 kg inverse régulièrement le classement :</p>
<div style="margin:20px 0;padding:14px 16px;background:#FFF7EC;border:1px solid #E7E2DA;border-radius:12px;font-size:14.5px;">
  <p style="margin:0 0 10px;"><strong>Avec 1 valise de 23 kg (aller-retour moyenne saison) :</strong> escale Iberia/TAP ~282 000 FCFA (≈ 430 €) + soute ~72 200 FCFA (≈ 110 €) = <strong>≈ 354 200 FCFA (≈ 540 €)</strong> · Air France Standard (1 × 23 kg) <strong>≈ 459 200 à 524 800 FCFA (≈ 700 à 800 €)</strong> · Air Sénégal direct (2 × 23 kg) <strong>≈ 524 800 à 590 400 FCFA (≈ 800 à 900 €)</strong>.</p>
  <p style="margin:0;"><strong>Avec 2 valises de 23 kg (famille / diaspora) :</strong> Air France Standard + 2ᵉ valise ≈ <strong>610 000 FCFA (≈ 930 €)</strong> · Air Sénégal direct (2 × 23 kg inclus) <strong>≈ 524 800 à 590 400 FCFA (≈ 800 à 900 €)</strong> · Royal Air Maroc (tarif 2 × 23 kg) <strong>≈ 341 000 à 459 200 FCFA (≈ 520 à 700 €)</strong>.</p>
</div>
<p>Côté confort en cabine, trois gammes se dessinent. Les gros-porteurs d'<strong>Air France</strong>, <strong>Brussels Airlines</strong> et <strong>Turkish Airlines</strong> incluent repas chaud, boissons et écran individuel. <strong>Royal Air Maroc</strong>, <strong>TAP</strong> et <strong>Iberia</strong> utilisent souvent des monocouloirs (B737 ou A320/A321) plus sobres. Sur <strong>Transavia</strong> et <strong>Vueling</strong>, tout reste à la carte et l'espace aux jambes est plus compté : prévoyez votre encas avant d'embarquer.</p>

<h2 id="criteres-de-choix" style="color:#F24F1C;">Six critères concrets pour choisir votre vol Paris–Dakar selon votre profil</h2>
<p>Avant de réserver, arbitrez sur six critères simples : <strong>le nombre de valises</strong>, <strong>la durée du séjour</strong> (sur moins d'une semaine, une escale coûte cher en temps utile), <strong>votre besoin de ponctualité</strong>, <strong>l'heure d'atterrissage à l'AIBD</strong> (TER de jour vs transfert nocturne), <strong>l'aéroport le plus proche</strong> (CDG, Orly ligne 14 ou province) et <strong>l'anticipation</strong> (quatre à six mois d'avance pour l'été, Noël, la Tabaski ou la Korité).</p>

<div style="overflow-x:auto;border:1px solid #E7E2DA;border-radius:14px;margin:20px 0 24px;background:#FFFFFF;">
  <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
    <thead>
      <tr>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Profil</th>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Premier choix</th>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Alternative</th>
        <th style="background:#0F7B5F;color:#FFFFFF;font-weight:700;text-align:left;padding:11px 12px;">Piège à éviter</th>
      </tr>
    </thead>
    <tbody>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Famille / Diaspora (2 valises)</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Air Sénégal direct</strong> (dates souples) ou <strong>Air France Standard</strong> (impératif horaire)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Royal Air Maroc via Casablanca (billet unique)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Comparer un tarif nu sans additionner les valises</td></tr>
      <tr style="background:#FFF7EC;"><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Pro / Court séjour (3–6 j)</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Air France direct</strong> (ponctualité + Flying Blue)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Brussels Airlines (arrivée de jour)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Escale nocturne qui ampute le premier jour</td></tr>
      <tr><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Petit budget / Léger</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Iberia</strong> (Madrid) ou <strong>TAP</strong> (Lisbonne)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">TGV Lille + <strong>Transavia direct</strong> en hiver</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Deux billets séparés sans protection retard</td></tr>
      <tr style="background:#FFF7EC;"><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Résident en province</strong></td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;"><strong>Transavia direct</strong> (7 villes en hiver)</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Billet unique Air France via CDG</td><td style="padding:11px 12px;border-top:1px solid #E7E2DA;">Payer la soute au comptoir à l'aéroport</td></tr>
    </tbody>
  </table>
</div>

<p>Côté formalités, les voyageurs français sont dispensés de visa pour un séjour de moins de 90 jours avec un passeport valable plus de six mois après l'entrée (<a href="https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/senegal/" target="_blank" rel="noopener">France Diplomatie</a>). Pour affiner vos dates d'achat, lisez ensuite notre méthode pour <a href="https://okooltrip.sn/guide-voyage/vols/trouver-vol-paris-dakar-pas-cher">trouver un vol Paris–Dakar pas cher</a> et notre guide pour <a href="https://okooltrip.sn/guide-voyage/vols/organiser-vol-retour-dakar-paris-sans-stress">organiser son vol retour Dakar–Paris sans stress</a>. Une fois vos dates calées, comparez les tarifs en direct sur <a href="https://okooltrip.sn/vols">OkoolTrip Vols</a>.</p>

<h2 id="faq" style="color:#F24F1C;">Questions fréquentes sur les vols Paris–Dakar</h2>
<div>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Quelles compagnies proposent un vol direct Paris–Dakar sans escale ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">Seules deux compagnies assurent des vols directs entre Paris et Dakar : Air France et Air Sénégal. Tous les vols sans escale décollent de Paris-Charles-de-Gaulle (CDG) et atterrissent à l'aéroport international Blaise-Diagne (AIBD / DSS). Aucun vol direct régulier ne part de Paris-Orly vers Dakar, et Corsair a quitté cette ligne en janvier 2019.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Air France ou Air Sénégal : quelle compagnie choisir pour un Paris–Dakar direct ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">Air France convient mieux si vous cherchez la régularité des horaires, une flotte propre en Boeing 777, le programme Flying Blue et la protection européenne CE 261/2004 à l'aller comme au retour. Air Sénégal devient plus intéressante dès que vous voyagez avec deux valises de 23 kg incluses en économie et des dates suffisamment souples.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Existe-t-il un vol direct Paris–Dakar avec Transavia ou depuis Paris-Orly ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">Non. Transavia ne propose pas de liaison directe entre Paris-Orly et Dakar. La compagnie dessert Dakar sans escale uniquement depuis sept villes de province en saison : Bordeaux, Lille, Lyon, Marseille, Nantes, Nice et Toulouse. Depuis Orly, Transavia vole en direct vers Cap Skirring en saison ; pour Dakar, il faut passer par une escale.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Combien de temps dure un vol Paris–Dakar direct par rapport à un vol avec escale ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">Un vol direct depuis Paris-CDG dure entre 5 h 30 et 6 h dans les airs, soit environ 10 à 11 heures porte-à-porte jusqu'au centre de Dakar. Avec une escale à Casablanca, Lisbonne, Madrid ou Bruxelles, le temps de trajet total se situe entre 8 h 30 et 13 heures, et peut monter jusqu'à 15 à 17 heures via Barcelone ou Istanbul.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Quelle est la franchise bagages sur un vol Paris–Dakar selon les compagnies ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">Chez Air France, le tarif Light n'inclut aucun bagage en soute, alors que les billets Standard et Flex incluent une valise de 23 kg (plus 12 kg en cabine). Air Sénégal inclut deux bagages de 23 kg en classe économique sur Paris–Dakar. Chez Transavia et Vueling, la soute est facturée en option. Vérifiez toujours la mention inscrite sur votre billet électronique.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Vol direct ou avec escale : quelle économie réelle espérer en FCFA et en euros ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">En moyenne saison, accepter une escale fait souvent économiser entre 65 600 et 164 000 FCFA (environ 100 à 250 €) sur un aller-retour. En revanche, l'écart se resserre vite si le billet avec escale n'inclut pas de valise en soute : comparez toujours le prix final une fois vos bagages ajoutés dans les deux sens.</p>
  </details>
  <details style="border:1px solid #E7E2DA;border-radius:12px;background:#FFFFFF;margin-bottom:10px;padding:13px 16px;">
    <summary style="list-style:none;cursor:pointer;font-weight:700;font-size:15px;color:#111827;display:flex;justify-content:space-between;gap:12px;"><span>Comment rejoindre Dakar ou Saly depuis l'aéroport AIBD après l'atterrissage ?</span><span>+</span></summary>
    <p style="margin:10px 0 0;font-size:14.5px;">L'aéroport Blaise-Diagne se trouve à Diass, à 45 à 55 km du centre de Dakar. En journée, le TER (en service depuis le 28 septembre 2026) rejoint le centre de Dakar en environ 55 minutes dès 4 000 FCFA (environ 6 €). Pour une arrivée tardive, en famille ou vers Saly et la Petite Côte, un transfert privé réservé à l'avance démarre à 15 000 FCFA (environ 23 €).</p>
  </details>
</div>

<script>
(function(){
  var RATE=656,ROUTES=[
    {name:"Air France",type:"direct",dep:"Paris-CDG",leg:"Direct · B777",dur:"5 h 45",bag:"0 Light · 1×23 kg Standard",base:{mid:640,peak:930},add:{0:0,1:110,2:290}},
    {name:"Air Sénégal",type:"direct",dep:"Paris-CDG",leg:"Direct · ACMI",dur:"5 h 45",bag:"2×23 kg inclus",base:{mid:820,peak:1020},add:{0:0,1:0,2:0}},
    {name:"Royal Air Maroc",type:"escale",dep:"CDG / Orly",leg:"Casablanca",dur:"9 h 30 – 12 h",bag:"1 à 2×23 kg selon tarif",base:{mid:470,peak:690},add:{0:0,1:30,2:95}},
    {name:"Iberia",type:"escale",dep:"Orly / CDG",leg:"Madrid",dur:"9 h 30 – 13 h",bag:"0 Basic · 1×23 kg Optima",base:{mid:420,peak:640},add:{0:0,1:110,2:240}},
    {name:"TAP Air Portugal",type:"escale",dep:"Orly / CDG",leg:"Lisbonne",dur:"9 h – 12 h 30",bag:"0 Discount · 1×23 kg",base:{mid:435,peak:660},add:{0:0,1:105,2:235}},
    {name:"Brussels Airlines",type:"province",dep:"Via Bruxelles",leg:"Direct BRU · A330",dur:"9 h – 11 h",bag:"0 Light · 1×23 kg Classic",base:{mid:580,peak:820},add:{0:0,1:100,2:250}},
    {name:"Transavia France",type:"province",dep:"7 villes prov.",leg:"Direct hiver (hors Paris)",dur:"5 h 20 – 6 h 20",bag:"Soute payante",base:{mid:290,peak:520},add:{0:0,1:95,2:200}},
    {name:"Vueling",type:"escale",dep:"Paris-Orly",leg:"Barcelone",dur:"10 h 30 – 14 h 30",bag:"Soute payante",base:{mid:350,peak:570},add:{0:0,1:120,2:260}}
  ];
  function fmt(e,m){
    var lE=Math.round((e*0.92)/10)*10,hE=Math.round((e*1.1)/10)*10;
    var lF=Math.round((lE*RATE)/1000)*1000,hF=Math.round((hE*RATE)/1000)*1000;
    var f=lF.toLocaleString("fr-FR")+" – "+hF.toLocaleString("fr-FR")+" FCFA";
    var eu=lE.toLocaleString("fr-FR")+" – "+hE.toLocaleString("fr-FR")+" €";
    if(m==="fcfa")return "<strong>"+f+"</strong>";
    if(m==="eur")return "<strong>"+eu+"</strong>";
    return "<strong>"+f+"</strong><span style='display:block;font-size:12px;color:#6B7280;'>≈ "+eu+"</span>";
  }
  function render(){
    var t=document.getElementById("ok-type").value,b=+document.getElementById("ok-bag").value,s=document.getElementById("ok-season").value,c=document.getElementById("ok-curr").value;
    var rows=ROUTES.filter(function(r){return t==="all"||r.type===t;}).map(function(r){return Object.assign({},r,{tot:r.base[s]+r.add[b]});}).sort(function(a,b){return a.tot-b.tot;});
    document.getElementById("ok-comp-body").innerHTML=rows.map(function(r,i){
      var bg=i%2===1?"background:#FFF7EC;":"";
      return "<tr style='"+bg+"'><td style='padding:10px 12px;border-top:1px solid #E7E2DA;'><strong>"+r.name+"</strong></td><td style='padding:10px 12px;border-top:1px solid #E7E2DA;'>"+r.dep+"<span style='display:block;font-size:12px;color:#6B7280;'>"+r.leg+"</span></td><td style='padding:10px 12px;border-top:1px solid #E7E2DA;'>"+r.dur+"</td><td style='padding:10px 12px;border-top:1px solid #E7E2DA;'>"+r.bag+"</td><td style='padding:10px 12px;border-top:1px solid #E7E2DA;text-align:right;white-space:nowrap;'>"+fmt(r.tot,c)+"</td></tr>";
    }).join("");
  }
  ["ok-type","ok-bag","ok-season","ok-curr"].forEach(function(id){document.getElementById(id).addEventListener("change",render);});
  render();
})();
</script>
```

---

## 4. JSON-LD `FAQPage`

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quelles compagnies proposent un vol direct Paris-Dakar sans escale ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Seules deux compagnies assurent des vols directs entre Paris et Dakar : Air France et Air Sénégal. Tous les vols sans escale décollent de Paris-Charles-de-Gaulle (CDG) et atterrissent à l'aéroport international Blaise-Diagne (AIBD / DSS). Aucun vol direct régulier ne part de Paris-Orly vers Dakar, et Corsair a quitté cette ligne en janvier 2019."
      }
    },
    {
      "@type": "Question",
      "name": "Air France ou Air Sénégal : quelle compagnie choisir pour un Paris-Dakar direct ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Air France convient mieux si vous cherchez la régularité des horaires, une flotte propre en Boeing 777, le programme Flying Blue et la protection européenne CE 261/2004 à l'aller comme au retour. Air Sénégal devient plus intéressante dès que vous voyagez avec deux valises de 23 kg incluses en économie et des dates suffisamment souples."
      }
    },
    {
      "@type": "Question",
      "name": "Existe-t-il un vol direct Paris-Dakar avec Transavia ou depuis Paris-Orly ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Transavia ne propose pas de liaison directe entre Paris-Orly et Dakar. La compagnie dessert Dakar sans escale uniquement depuis sept villes de province en saison : Bordeaux, Lille, Lyon, Marseille, Nantes, Nice et Toulouse. Depuis Orly, Transavia vole en direct vers Cap Skirring en saison ; pour Dakar, il faut passer par une escale."
      }
    },
    {
      "@type": "Question",
      "name": "Combien de temps dure un vol Paris-Dakar direct par rapport à un vol avec escale ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Un vol direct depuis Paris-CDG dure entre 5 h 30 et 6 h dans les airs, soit environ 10 à 11 heures porte-à-porte jusqu'au centre de Dakar. Avec une escale à Casablanca, Lisbonne, Madrid ou Bruxelles, le temps de trajet total se situe entre 8 h 30 et 13 heures, et peut monter jusqu'à 15 à 17 heures via Barcelone ou Istanbul."
      }
    },
    {
      "@type": "Question",
      "name": "Quelle est la franchise bagages sur un vol Paris-Dakar selon les compagnies ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Chez Air France, le tarif Light n'inclut aucun bagage en soute, alors que les billets Standard et Flex incluent une valise de 23 kg (plus 12 kg en cabine). Air Sénégal inclut deux bagages de 23 kg en classe économique sur Paris-Dakar. Chez Transavia et Vueling, la soute est facturée en option. Vérifiez toujours la mention inscrite sur votre billet électronique."
      }
    },
    {
      "@type": "Question",
      "name": "Vol direct ou avec escale : quelle économie réelle espérer en FCFA et en euros ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "En moyenne saison, accepter une escale fait souvent économiser entre 65 600 et 164 000 FCFA (environ 100 à 250 €) sur un aller-retour. En revanche, l'écart se resserre vite si le billet avec escale n'inclut pas de valise en soute : comparez toujours le prix final une fois vos bagages ajoutés dans les deux sens."
      }
    },
    {
      "@type": "Question",
      "name": "Comment rejoindre Dakar ou Saly depuis l'aéroport AIBD après l'atterrissage ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "L'aéroport Blaise-Diagne se trouve à Diass, à 45 à 55 km du centre de Dakar. En journée, le TER (en service depuis le 28 septembre 2026) rejoint le centre de Dakar en environ 55 minutes dès 4 000 FCFA (environ 6 €). Pour une arrivée tardive, en famille ou vers Saly et la Petite Côte, un transfert privé réservé à l'avance démarre à 15 000 FCFA (environ 23 €)."
      }
    }
  ]
}
```
