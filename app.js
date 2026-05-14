/* ────────────────────────────────────────────────────
   MARIUS — Pesées du Fournil | app.js
   React (JSX via Babel standalone) — aucune dépendance
   ──────────────────────────────────────────────────── */

const { useState, useEffect } = React;

const STORAGE_KEY = 'marius-pesees-v3';
const ICONS = ['🥖','🍞','🥐','🫓','🌾','🎂','🥨','🧆','🫔','🥙','🍰','🧇'];

/* ════════════════════════════════════════════════════
   RECETTES PAR DÉFAUT
   % boulangers : farine totale = base 100 %
   Les ingrédients liquides (eau / bassinage / lait)
   sont affichés en mL ou L dans le calcul.
   ════════════════════════════════════════════════════ */
const DEFAULT_RECIPES = [

  /* ── BAGUETTE TRADITION ── */
  {
    id: 'baguette-tradition',
    name: 'Baguette Tradition',
    desc: 'T65 · Fermentation lente',
    icon: '🥖',
    ingredients: [
      { name: 'Farine T65', pct: 100  },
      { name: 'Eau',        pct: 70   },
      { name: 'Sel',        pct: 1.8  },
      { name: 'Levure',     pct: 0.5  }
    ],
    formats: [], process: null, declinaisons: []
  },

  /* ── PAIN DE CAMPAGNE ── */
  {
    id: 'pain-campagne',
    name: 'Pain de Campagne',
    desc: 'Gaude + T80 · Levain pur',
    icon: '🍞',
    ingredients: [
      { name: 'Farine T80',      pct: 92   },
      { name: 'Farine de gaude', pct: 8    },
      { name: 'Eau principale',  pct: 80   },
      { name: 'Bassinage',       pct: 10   },
      { name: 'Levain dur',      pct: 30   },
      { name: 'Sel',             pct: 2.2  }
    ],
    formats: [
      { label: 'Grosse pièce', poids: 2000 },
      { label: 'Petite pièce', poids: 1200 }
    ],
    process: {
      petrissage:   '6 min V1  ·  8 min V2 + bassinage',
      pointage:     '3h  ·  rabat toutes les 1h si nécessaire',
      fermentation: '4 °C jusqu\'au lendemain',
      cuisson:      '260 °C voûte / 270 °C sole  ·  Baisse 20 °C/20 min pendant 1h  ·  Séchage porte ouverte 15 min',
      finition:     'Ressuage sur grille'
    },
    declinaisons: [
      { name: 'Sportif',             patePoids: 1050, ajout: '150 g fruits secs' },
      { name: 'Courges / Tournesol', patePoids: 1080, ajout: '120 g graines'     },
      { name: 'Pain aux noix',       patePoids: 2000, ajout: '300 g noix'        }
    ]
  },

  /* ── PAIN COMPLET ── */
  {
    id: 'pain-complet',
    name: 'Pain Complet',
    desc: 'T150 complète · Levain dur',
    icon: '🌾',
    ingredients: [
      { name: 'Farine T150 complète', pct: 100  },
      { name: 'Eau principale',       pct: 80   },
      { name: 'Bassinage',            pct: 10   },
      { name: 'Levain dur de blé',    pct: 30   },
      { name: 'Sel',                  pct: 2.2  }
    ],
    formats: [{ label: 'Pièce 1,2 kg', poids: 1200 }],
    process: {
      petrissage:   '6 min V1  ·  8 min V2 + bassinage',
      pointage:     '3h  ·  rabat toutes les heures si nécessaire',
      fermentation: '4 °C jusqu\'au lendemain',
      cuisson:      '260 °C voûte / 270 °C sole  ·  −20 °C toutes les 20 min pendant 1h  ·  Séchage 15 min porte ouverte',
      finition:     'Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── PAIN PAYSAN ── */
  {
    id: 'pain-paysan',
    name: 'Pain Paysan',
    desc: 'T65 + Épeautre + Gaude · Levain',
    icon: '🫓',
    ingredients: [
      { name: 'Farine T65',            pct: 78.95 },
      { name: 'Farine petit épeautre', pct: 15.79 },
      { name: 'Farine de gaude',       pct: 5.26  },
      { name: 'Eau',                   pct: 88.42 },
      { name: 'Levain dur de blé',     pct: 31.58 },
      { name: 'Sel',                   pct: 2.32  }
    ],
    formats: [{ label: 'Pièce 1,2 kg', poids: 1200 }],
    process: {
      petrissage:   '6 min V1  ·  8 min V2',
      pointage:     '3h  ·  rabat toutes les 1h si nécessaire',
      fermentation: '4 °C jusqu\'au lendemain',
      cuisson:      '260 °C voûte / 270 °C sole  ·  −20 °C toutes les 20 min pendant 1h  ·  Séchage 15 min porte ouverte',
      finition:     'Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── PAIN 6 GRAINES ── */
  {
    id: 'pain-6-graines',
    name: 'Pain 6 Graines',
    desc: 'T150 + T170 · Levain liquide',
    icon: '🌾',
    ingredients: [
      { name: 'Farine T150',       pct: 60   },
      { name: 'Farine T170',       pct: 40   },
      { name: 'Eau',               pct: 100  },
      { name: 'Levain liquide',    pct: 50   },
      { name: 'Mélange 6 graines', pct: 40   },
      { name: 'Sel',               pct: 2    },
      { name: 'Levure',            pct: 0.5  }
    ],
    formats: [{ label: 'Pièce ~650 g', poids: 650 }],
    process: {
      petrissage:  '15 min en 1ère vitesse',
      pointage:    '1 heure',
      miseEnForme: 'Façonner puis rouler dans les graines',
      appret:      '30 min à 1h de pousse',
      cuisson:     'Départ 260 °C  ·  Four dégressif 45 à 50 min',
      finition:    'Démouler  ·  Séchage ~15 min  ·  Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── BIS GRAINES ── */
  {
    id: 'bis-graines',
    name: 'Bis Graines',
    desc: 'T150 + T65 · Levain dur',
    icon: '🥖',
    ingredients: [
      { name: 'Farine T150',     pct: 50  },
      { name: 'Farine T65',      pct: 50  },
      { name: 'Eau principale',  pct: 80  },
      { name: 'Bassinage',       pct: 13  },
      { name: 'Levain dur',      pct: 40  },
      { name: 'Mélange graines', pct: 15  },
      { name: 'Sel',             pct: 2   }
    ],
    formats: [{ label: 'Pièce 1,2 kg', poids: 1200 }],
    process: {
      petrissage:   '6 min V1  ·  8 min V2 + bassinage',
      pointage:     '3h  ·  rabat toutes les 1h si nécessaire',
      fermentation: '4 °C jusqu\'au lendemain',
      cuisson:      'Même procédé que Pain de Campagne',
      finition:     'Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── BLÉ DE POPULATION ── */
  {
    id: 'ble-population',
    name: 'Blé de Population',
    desc: 'Farine ancienne · Levain liquide',
    icon: '🌾',
    ingredients: [
      { name: 'Farine blé de population', pct: 100  },
      { name: 'Eau',                      pct: 100  },
      { name: 'Levain liquide de blé',    pct: 40   },
      { name: 'Sel',                      pct: 2.2  }
    ],
    formats: [{ label: 'Pièce ~2,25 kg', poids: 2250 }],
    process: {
      petrissage:  '15 min en 1ère vitesse',
      pointage:    '3 heures',
      miseEnForme: 'Mise en moule  ·  Topping multi-graines  ·  Lamer à la corne',
      appret:      'Environ 20 min',
      cuisson:     'Départ 270 °C  ·  Chaleur dégressive 1h à 1h20',
      finition:    'Démouler  ·  Séchage ~30 min  ·  Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── PETIT ÉPEAUTRE ── */
  {
    id: 'petit-epeautre',
    name: 'Petit Épeautre',
    desc: 'Farine ancienne · Levain épeautre',
    icon: '🌾',
    ingredients: [
      { name: 'Farine petit épeautre', pct: 100  },
      { name: 'Eau',                   pct: 90   },
      { name: 'Levain petit épeautre', pct: 40   },
      { name: 'Sel',                   pct: 2.2  }
    ],
    formats: [{ label: 'Pièce ~2,25 kg', poids: 2250 }],
    process: {
      petrissage:  '15 min en 1ère vitesse',
      pointage:    '3 heures',
      miseEnForme: 'Mise en moule  ·  Lamer à la corne',
      appret:      'Environ 20 min',
      cuisson:     'Départ 270 °C  ·  Chaleur dégressive 1h à 1h20',
      finition:    'Démouler  ·  Séchage ~30 min  ·  Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── TOURTE DE SEIGLE ── */
  {
    id: 'tourte-seigle',
    name: 'Tourte de Seigle',
    desc: 'T170 · Levain liquide · Miel',
    icon: '🍞',
    ingredients: [
      { name: 'Farine T170',    pct: 100  },
      { name: 'Eau (≥ 45 °C)', pct: 90   },
      { name: 'Levain liquide', pct: 50   },
      { name: 'Sel',            pct: 2.08 },
      { name: 'Miel',           pct: 2.92 }
    ],
    formats: [{ label: 'Pièce ~1,47 kg', poids: 1470 }],
    process: {
      petrissage:   '8 min en 1ère vitesse',
      pointage:     '45 min à 1h',
      fermentation: 'Mise au froid jusqu\'au lendemain',
      miseEnForme:  'Diviser en 2 pâtons  ·  Façonner en bannetons, clé en dessous',
      appret:       'Environ 20 min',
      cuisson:      'Départ 270 °C  ·  Four dégressif ~1h  ·  Séchage 15 à 30 min',
      finition:     'Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── RIZ SARRASIN (SANS GLUTEN) ── */
  {
    id: 'riz-sarrasin',
    name: 'Riz Sarrasin ✦ SG',
    desc: 'Sans gluten · Levain de riz',
    icon: '🫓',
    glutenFree: true,
    ingredients: [
      { name: 'Farine riz/sarrasin', pct: 100    },
      { name: 'Eau très chaude',     pct: 119.47 },
      { name: 'Levain de riz',       pct: 88.5   },
      { name: 'Sel',                 pct: 1.77   },
      { name: 'Levure',              pct: 1.77   },
      { name: 'Psyllium',            pct: 1.33   },
      { name: "Huile d'olive",       pct: 2.21   }
    ],
    formats: [{ label: 'Pièce ~900 g', poids: 900 }],
    process: {
      petrissage:  "10 min V1  ·  Incorporer l'huile  ·  15 à 20 sec vitesse rapide",
      miseEnForme: 'Mise en moule directe',
      appret:      'Environ 20 min',
      cuisson:     'Départ 270 °C  ·  Chaleur dégressive ~1h',
      finition:    'Démouler  ·  Séchage 15 à 20 min  ·  Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── PAIN DE MIE ── */
  {
    id: 'pain-de-mie',
    name: 'Pain de Mie',
    desc: 'T65 · Viennoiserie · Moule',
    icon: '🍞',
    ingredients: [
      { name: 'Farine T65',    pct: 100  },
      { name: 'Lait',          pct: 30   },
      { name: 'Eau',           pct: 25   },
      { name: 'P.F viennoise', pct: 25   },
      { name: 'Beurre',        pct: 15   },
      { name: 'Sucre',         pct: 12.5 },
      { name: 'Sel',           pct: 1.5  },
      { name: 'Levure',        pct: 1.5  }
    ],
    formats: [
      { label: 'Pièce 200 g',      poids: 200  },
      { label: 'Moule (5 pièces)', poids: 1000 }
    ],
    process: {
      petrissage:  '6 à 8 min V1  ·  Puis V2 jusqu\'au décollement',
      pointage:    '20 à 30 min',
      miseEnForme: '200 g par pièce, bouler  ·  5 pièces par moule',
      appret:      '2h30 à 27 °C',
      cuisson:     '160 °C pendant 45 min',
      finition:    'Démouler  ·  Ressuage sur grille'
    },
    declinaisons: []
  },

  /* ── BUNS ── */
  {
    id: 'buns',
    name: 'Buns',
    desc: 'T65 · Beurre · Miel',
    icon: '🥐',
    ingredients: [
      { name: 'Farine T65', pct: 100 },
      { name: 'Lait',       pct: 45  },
      { name: 'Beurre',     pct: 25  },
      { name: 'Oeufs',      pct: 15  },
      { name: 'Sucre',      pct: 8   },
      { name: 'Miel',       pct: 4   },
      { name: 'Sel',        pct: 2   },
      { name: 'Levure',     pct: 2   }
    ],
    formats: [{ label: 'Pièce 150 g', poids: 150 }],
    process: {
      petrissage:  '5 à 8 min V1  ·  Puis V2 jusqu\'au décollement',
      pointage:    '20 à 30 min',
      miseEnForme: '150 g par pièce',
      appret:      '27 °C pendant environ 2h30',
      cuisson:     '170 °C pendant 12 min',
      finition:    'Ressuage sur grille'
    },
    declinaisons: []
  }

]; // fin DEFAULT_RECIPES

/* ════════════════════════════════════════════════════
   HELPERS
   ════════════════════════════════════════════════════ */
function isLiquid(name) {
  const n = name.toLowerCase();
  return n.includes('eau') || n.includes('bassinage') || n.includes('lait');
}
function formatVolume(poids) {
  return poids >= 1000 ? (poids / 1000).toFixed(2) + ' L' : poids + ' mL';
}
function fmt(n) { return new Intl.NumberFormat('fr-FR').format(n); }

function calcPesees(recipe, mode, nbPatons, poidsUnitaire, poidsCible, margePerte) {
  const nb = parseFloat(nbPatons) || 0;
  const pu = parseFloat(poidsUnitaire) || 0;
  const pc = parseFloat(poidsCible) || 0;
  const mg = parseFloat(margePerte) || 0;
  const poidsBrut = mode === 'patons' ? nb * pu : pc;
  if (poidsBrut <= 0) return null;
  const poidsAvecMarge = poidsBrut * (1 + mg / 100);
  const sumPct = recipe.ingredients.reduce((s, i) => s + i.pct, 0);
  if (sumPct === 0) return null;
  const farineRaw = poidsAvecMarge / (sumPct / 100);
  const lignes = recipe.ingredients.map(ing => {
    const poids = Math.ceil(farineRaw * ing.pct / 100);
    const liquid = isLiquid(ing.name);
    const isBassinage = ing.name.toLowerCase().includes('bassinage');
    return { ...ing, poids, isLiquid: liquid, isBassinage, display: liquid ? formatVolume(poids) : fmt(poids) + ' g' };
  });
  return { poidsBrut: Math.round(poidsBrut), poidsAvecMarge: Math.round(poidsAvecMarge), lignes };
}

/* ════════════════════════════════════════════════════
   COMPOSANTS
   ════════════════════════════════════════════════════ */

function ProcessSection({ process }) {
  if (!process) return null;
  const rows = [
    { label: 'Pétrissage',    val: process.petrissage   },
    { label: 'Pointage',      val: process.pointage     },
    { label: 'Mise en forme', val: process.miseEnForme  },
    { label: 'Fermentation',  val: process.fermentation },
    { label: 'Apprêt',       val: process.appret       },
    { label: 'Cuisson',       val: process.cuisson      },
    { label: 'Finition',      val: process.finition     }
  ].filter(r => r.val);
  if (!rows.length) return null;
  return (
    <div className="process-card">
      <div className="process-card-title">Notes de process</div>
      {rows.map((row, i) => (
        <div className="process-row" key={i}>
          <span className="process-label">{row.label}</span>
          <span className="process-val">{row.val}</span>
        </div>
      ))}
    </div>
  );
}

function DeclinaisonsSection({ declinaisons }) {
  if (!declinaisons?.length) return null;
  return (
    <div className="decl-card">
      <div className="decl-card-header">
        <div className="decl-card-title">Déclinaisons</div>
        <div className="decl-card-sub">Poids par pièce — production séparée de la base</div>
      </div>
      <table className="decl-table">
        <thead><tr><th>Variante</th><th>Pâte / pièce</th><th>Ajout / pièce</th></tr></thead>
        <tbody>
          {declinaisons.map((d, i) => (
            <tr key={i}>
              <td style={{ fontWeight: 600 }}>{d.name}</td>
              <td className="td-poids">{fmt(d.patePoids)} g</td>
              <td className="td-ajout">{d.ajout}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AddRecipeForm({ onSave, onCancel }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [icon, setIcon] = useState('🥖');
  const [ingredients, setIngredients] = useState([
    { name: 'Farine', pct: '100' }, { name: 'Eau', pct: '' }, { name: 'Sel', pct: '' }
  ]);
  const [formats, setFormats] = useState([]);
  const [showFormats, setShowFormats] = useState(false);
  const [showProcess, setShowProcess] = useState(false);
  const [process, setProcess] = useState({ petrissage: '', pointage: '', fermentation: '', appret: '', cuisson: '', finition: '' });
  const [error, setError] = useState('');

  const updateIngr   = (i, field, val) => { const u = [...ingredients]; u[i] = { ...u[i], [field]: val }; setIngredients(u); };
  const removeIngr   = (i) => { if (ingredients.length <= 2) return; setIngredients(ingredients.filter((_, idx) => idx !== i)); };
  const updateFormat = (i, field, val) => { const u = [...formats]; u[i] = { ...u[i], [field]: val }; setFormats(u); };
  const removeFormat = (i) => setFormats(formats.filter((_, idx) => idx !== i));

  const handleSave = () => {
    setError('');
    if (!name.trim()) { setError('Le nom de la recette est requis.'); return; }
    const valid = ingredients.filter(ing =>
      ing.name.trim() && ing.pct !== '' && !isNaN(parseFloat(ing.pct)) && parseFloat(ing.pct) > 0
    );
    if (valid.length < 2) { setError('Minimum 2 ingrédients valides.'); return; }
    if (!valid.some(ing => Math.abs(parseFloat(ing.pct) - 100) < 0.001)) {
      setError('Un ingrédient doit être à 100 % (farine de base).'); return;
    }
    const validFormats = formats
      .filter(f => f.label?.trim() && parseFloat(f.poids) > 0)
      .map(f => ({ label: f.label.trim(), poids: parseFloat(f.poids) }));
    const cleanProcess = Object.fromEntries(Object.entries(process).map(([k, v]) => [k, v.trim()]));
    const hasProcess = Object.values(cleanProcess).some(v => v.length > 0);
    onSave({
      id: Date.now().toString(), name: name.trim(), desc: desc.trim(), icon,
      ingredients: valid.map(ing => ({ name: ing.name.trim(), pct: parseFloat(ing.pct) })),
      formats: validFormats,
      process: hasProcess ? cleanProcess : null,
      declinaisons: []
    });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <div className="modal-title">Nouvelle recette</div>
        <div className="modal-sub">% boulangers — farine de base = 100 %</div>
        <label>Icône</label>
        <div className="icon-grid">
          {ICONS.map(ic => (
            <div key={ic} className={`icon-opt${icon === ic ? ' selected' : ''}`} onClick={() => setIcon(ic)}>{ic}</div>
          ))}
        </div>
        <label>Nom *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="ex : Ciabatta, Brioche, Focaccia…" />
        <label>Description</label>
        <input type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder="ex : T65 · Poolish 12h" />
        <hr className="modal-divider" />
        <div className="ingr-hint">Colonne gauche = nom · Droite = % boulanger · Farine = 100 %</div>
        {ingredients.map((ing, i) => (
          <div className="ingr-row" key={i}>
            <input type="text"   className="ingr-name-in" value={ing.name} onChange={e => updateIngr(i, 'name', e.target.value)} placeholder="Ingrédient" />
            <input type="number" className="ingr-pct-in"  value={ing.pct}  onChange={e => updateIngr(i, 'pct',  e.target.value)} placeholder="%" step="0.1" min="0" />
            <button className="ingr-del" onClick={() => removeIngr(i)}>×</button>
          </div>
        ))}
        <button className="add-ingr-btn" onClick={() => setIngredients([...ingredients, { name: '', pct: '' }])}>+ Ajouter un ingrédient</button>
        <hr className="modal-divider" />
        <button className="collapsible-toggle" onClick={() => setShowFormats(!showFormats)}>
          {showFormats ? '▾' : '▸'} Formats de division (optionnel)
        </button>
        {showFormats && (
          <div>
            <div className="ingr-hint">ex : Grosse pièce 2000 g — Petite pièce 1200 g</div>
            {formats.map((f, i) => (
              <div className="format-modal-row" key={i}>
                <input type="text"   style={{ flex: 2, marginBottom: 0 }} value={f.label || ''} onChange={e => updateFormat(i, 'label', e.target.value)} placeholder="Nom du format" />
                <input type="number" style={{ flex: 1, marginBottom: 0 }} value={f.poids || ''} onChange={e => updateFormat(i, 'poids', e.target.value)} placeholder="g" min="1" />
                <button className="ingr-del" onClick={() => removeFormat(i)}>×</button>
              </div>
            ))}
            <button className="add-ingr-btn" style={{ marginTop: 8 }} onClick={() => setFormats([...formats, { label: '', poids: '' }])}>+ Ajouter un format</button>
          </div>
        )}
        <hr className="modal-divider" />
        <button className="collapsible-toggle" onClick={() => setShowProcess(!showProcess)}>
          {showProcess ? '▾' : '▸'} Notes de process (optionnel)
        </button>
        {showProcess && (
          <div>
            {[
              ['petrissage', 'Pétrissage'],
              ['pointage',   'Pointage'],
              ['fermentation','Fermentation'],
              ['appret',     'Apprêt'],
              ['cuisson',    'Cuisson'],
              ['finition',   'Finition']
            ].map(([key, label]) => (
              <div key={key}>
                <label>{label}</label>
                <textarea
                  value={process[key] || ''}
                  onChange={e => setProcess({ ...process, [key]: e.target.value })}
                  placeholder={`Notes ${label.toLowerCase()}…`}
                  rows={2}
                />
              </div>
            ))}
          </div>
        )}
        {error && <div className="modal-error">{error}</div>}
        <div className="modal-actions">
          <button className="btn-primary"   onClick={handleSave}>Enregistrer</button>
          <button className="btn-secondary" onClick={onCancel}>Annuler</button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   APP PRINCIPALE
   ════════════════════════════════════════════════════ */
function App() {
  const [recipes, setRecipes] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? JSON.parse(s) : DEFAULT_RECIPES;
    } catch { return DEFAULT_RECIPES; }
  });
  const [selectedId,    setSelectedId]    = useState(recipes[0]?.id || null);
  const [mode,          setMode]          = useState('patons');
  const [nbPatons,      setNbPatons]      = useState('10');
  const [poidsUnitaire, setPoidsUnitaire] = useState('2000');
  const [customFormat,  setCustomFormat]  = useState(false);
  const [poidsCible,    setPoidsCible]    = useState('10000');
  const [margePerte,    setMargePerte]    = useState('2');
  const [searchQuery,   setSearchQuery]   = useState('');
  const [showAddForm,   setShowAddForm]   = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes)); } catch {}
  }, [recipes]);

  useEffect(() => {
    const recipe = recipes.find(r => r.id === selectedId);
    if (recipe?.formats?.length > 0) {
      setPoidsUnitaire(recipe.formats[0].poids.toString()); setCustomFormat(false);
    } else {
      setPoidsUnitaire('350'); setCustomFormat(true);
    }
  }, [selectedId]);

  const selectedRecipe = recipes.find(r => r.id === selectedId) || recipes[0];
  const filteredRecipes = searchQuery.trim()
    ? recipes.filter(r =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.desc?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : recipes;
  const calc = selectedRecipe
    ? calcPesees(selectedRecipe, mode, nbPatons, poidsUnitaire, poidsCible, margePerte)
    : null;

  const selectFormat = (poids) => { setPoidsUnitaire(poids.toString()); setCustomFormat(false); };
  const addRecipe    = recipe  => { setRecipes([...recipes, recipe]); setSelectedId(recipe.id); setShowAddForm(false); };
  const deleteRecipe = id => {
    if (recipes.length <= 1) { alert('Impossible de supprimer la dernière recette.'); return; }
    if (!window.confirm('Supprimer cette recette définitivement ?')) return;
    const updated = recipes.filter(r => r.id !== id);
    setRecipes(updated);
    if (selectedId === id) setSelectedId(updated[0].id);
  };
  const resetToDefaults = () => {
    if (!window.confirm('Réinitialiser toutes les recettes ? Les recettes ajoutées manuellement seront perdues.')) return;
    setRecipes(DEFAULT_RECIPES);
    setSelectedId(DEFAULT_RECIPES[0].id);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  return (
    <>
      {/* ── Topbar ── */}
      <div className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div className="brand-badge"><span>MARIUS</span></div>
          <div>
            <div className="brand-name">MARIUS</div>
            <div className="brand-sub">Dealer de Miches</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="topbar-tagline">Pesées du fournil</div>
          <button className="btn-reset" onClick={resetToDefaults}>↺ Reset</button>
        </div>
      </div>

      <div className="container">

        {/* ── ÉTAPE 1 : Choisir la recette ── */}
        <div className="step-card">
          <div className="step-header">
            <div className="step-num">1</div>
            <div className="step-title">Choisir la recette</div>
          </div>
          <div className="search-wrap">
            <input
              className="search-input" type="text"
              placeholder="Rechercher une recette…"
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="recipe-grid-wrap">
            <div className="recipe-grid">
              {filteredRecipes.map(recipe => (
                <div
                  key={recipe.id}
                  className={`recipe-card${selectedId === recipe.id ? ' selected' : ''}`}
                  onClick={() => setSelectedId(recipe.id)}
                >
                  <div className="recipe-icon">{recipe.icon}</div>
                  <div className="recipe-name">
                    {recipe.name}
                    {recipe.glutenFree && <span className="sg-badge">SG</span>}
                  </div>
                  {recipe.desc && <div className="recipe-desc">{recipe.desc}</div>}
                  <button className="recipe-delete-btn" onClick={e => { e.stopPropagation(); deleteRecipe(recipe.id); }}>
                    Supprimer
                  </button>
                </div>
              ))}
              <div className="recipe-card add-card" onClick={() => setShowAddForm(true)}>
                <div style={{ fontSize: '28px', color: '#B09070', lineHeight: 1 }}>+</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#B09070', marginTop: '6px' }}>Nouvelle</div>
              </div>
            </div>
          </div>
          <div className="recipe-count">{recipes.length} recette{recipes.length > 1 ? 's' : ''}</div>
        </div>

        {/* ── ÉTAPE 2 : Production ── */}
        <div className="step-card">
          <div className="step-header">
            <div className="step-num">2</div>
            <div className="step-title">Définir la production</div>
          </div>
          <div className="mode-toggle">
            <div className={`mode-btn${mode === 'patons' ? ' active' : ''}`} onClick={() => setMode('patons')}>Nombre de pâtons</div>
            <div className={`mode-btn${mode === 'poids'  ? ' active' : ''}`} onClick={() => setMode('poids')}>Poids total de pâte</div>
          </div>

          {mode === 'patons' && selectedRecipe?.formats?.length > 0 && (
            <div>
              <div className="section-label">Format de pièce</div>
              <div className="format-pills">
                {selectedRecipe.formats.map(f => (
                  <button
                    key={f.label}
                    className={`format-pill${!customFormat && poidsUnitaire == f.poids ? ' active' : ''}`}
                    onClick={() => selectFormat(f.poids)}
                  >
                    {f.label} · {fmt(f.poids)} g
                  </button>
                ))}
                <button className={`format-pill${customFormat ? ' active' : ''}`} onClick={() => setCustomFormat(true)}>
                  Personnalisé
                </button>
              </div>
            </div>
          )}

          {mode === 'patons' ? (
            <div className="input-grid">
              <div className="field">
                <label>Nombre de pâtons</label>
                <input type="number" value={nbPatons} onChange={e => setNbPatons(e.target.value)} min="1" step="1" />
              </div>
              {(customFormat || !selectedRecipe?.formats?.length) && (
                <div className="field">
                  <label>Poids unitaire (g)</label>
                  <input type="number" value={poidsUnitaire} onChange={e => setPoidsUnitaire(e.target.value)} min="1" step="1" />
                </div>
              )}
              <div className="field">
                <label>Marge de perte (%)</label>
                <input type="number" value={margePerte} onChange={e => setMargePerte(e.target.value)} min="0" max="20" step="0.5" />
              </div>
            </div>
          ) : (
            <div className="input-grid two-col">
              <div className="field">
                <label>Poids total de pâte cible (g)</label>
                <input type="number" value={poidsCible} onChange={e => setPoidsCible(e.target.value)} min="1" step="100" />
              </div>
              <div className="field">
                <label>Marge de perte (%)</label>
                <input type="number" value={margePerte} onChange={e => setMargePerte(e.target.value)} min="0" max="20" step="0.5" />
              </div>
            </div>
          )}

          {calc && (
            <div className="poids-info">
              {mode === 'patons' && <span>Poids brut : <strong>{fmt(calc.poidsBrut)} g</strong>　·　</span>}
              Poids avec marge {margePerte} % : <strong style={{ color: 'var(--orange)', marginLeft: '6px' }}>{fmt(calc.poidsAvecMarge)} g</strong>
            </div>
          )}
        </div>

        {/* ── ÉTAPE 3 : Pesées ── */}
        <div className="step-card">
          <div className="step-header">
            <div className="step-num">3</div>
            <div className="step-title">Pesées à préparer</div>
          </div>
          {!calc ? (
            <div className="no-result">Saisir les paramètres pour afficher les pesées.</div>
          ) : (
            <>
              <div className="result-wrapper">
                <div className="result-header">
                  <div className="result-recipe-name">
                    {selectedRecipe.icon} {selectedRecipe.name}
                    {selectedRecipe.glutenFree && <span className="sg-badge">SANS GLUTEN</span>}
                  </div>
                  <div className="total-badge">{fmt(calc.poidsAvecMarge)} g</div>
                </div>
                {calc.lignes.map((ligne, i) => (
                  <div className="result-row" key={i}>
                    <div className="r-name">{ligne.name}</div>
                    {ligne.isBassinage && <span className="r-tag">bassinage</span>}
                    <div className="r-pct">{ligne.pct} %</div>
                    <div className={`r-weight${ligne.isLiquid ? ' liquid' : ''}`}>{ligne.display}</div>
                  </div>
                ))}
              </div>
              <DeclinaisonsSection declinaisons={selectedRecipe.declinaisons} />
              <ProcessSection process={selectedRecipe.process} />
            </>
          )}
        </div>

      </div>{/* end .container */}

      {showAddForm && <AddRecipeForm onSave={addRecipe} onCancel={() => setShowAddForm(false)} />}
    </>
  );
}

/* ── Montage React ── */
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
