export type Lang = 'en' | 'ja';
const messages = {
  "workspaceControls": ["操作パネル","Controls"],
  "workspaceElectronic": ["電子バンド","Electronic structure"],
  "geometryTab": ["形状・巻き上げ","Geometry"],
  "bondingTab": ["結合・軌道","Bonds & orbitals"],
  "modelNotes": ["計算モデル・注意事項","Model notes"],
  "electronicTitle": ["05　電子バンド構造","05  Electronic structure"],
  "electronicSubtitle": ["π電子・最近接タイトバインディング近似","π electrons · nearest-neighbor tight binding"],
  "gap": ["バンドギャップ","Band gap"],
  "metal": ["金属型（近似）","Metallic (approx.)"],
  "semi": ["半導体型（近似）","Semiconducting (approx.)"],
  "bandTitle": ["電子バンド E(k)","Electronic bands E(k)"],
  "dosTitle": ["電子状態密度 (DOS)","Density of states (DOS)"],
  "conduction": ["伝導帯","Conduction"],
  "valence": ["価電子帯","Valence"],
  "axisEnergy": ["エネルギー (eV)","Energy (eV)"],
  "axisK": ["軸方向波数 k (nm⁻¹)","Axial k (nm⁻¹)"],
  "axisDos": ["状態数 / (eV・原子)","States / (eV·atom)"],
  "electronicNote": ["閉じた無限長CNTの計算です。巻き上げ率・表示長さ・結合表示モードには依存しません。最近接ホッピング 2.7 eV、曲率・スピン軌道相互作用・端部・電子相互作用は無視。図は低エネルギー側の最大12組のバンドと全バンドのDOS（平滑化）です。","Calculated for an infinite, closed CNT, independent of the roll, displayed length and bonding view. Nearest-neighbor hopping 2.7 eV; curvature, spin–orbit coupling, ends and electron interactions omitted. Plots show up to 12 low-energy band pairs and the smoothed DOS of all bands."],
  "metalNote": ["(n − m) が3の倍数：この近似ではバンドが接触します。非アームチェア型では曲率による小さなギャップが生じる場合があります。","(n − m) is divisible by 3: bands touch in this approximation. Curvature may open a small gap in non-armchair tubes."],
  "semiNote": ["フェルミ準位（0 eV）付近にバンドギャップが存在します。","A band gap separates the bands near the Fermi level (0 eV)."],
  "energyRange": ["表示エネルギー範囲","Energy window"],
  "fermi": ["フェルミ準位","Fermi level"],
  "modeTitle": ["結合モデル","Bonding model"],
  "delocalized": ["非局在化π電子","Delocalized π"],
  "localized": ["Kekulé共鳴構造","Kekulé form"],
  "delocNote": ["全結合をσ骨格として表示。π電子は格子全体に非局在化します。","All bonds share a σ framework; π electrons are delocalized across the lattice."],
  "localNote": ["単結合・二重結合で表した共鳴構造の一例です。実際に固定した二重結合があるわけではありません。開放端では未割当の原子が残ることがあります。","One formal Kekulé-like resonance pattern, not fixed physical double bonds. Some atoms at open ends may remain unmatched."],
  "cloud": ["π電子雲（模式図）","Delocalized π cloud (schematic)"],
  "cloudNote": ["電子雲は面の両側への広がりを示す模式図であり、電子密度の計算結果ではありません。","The cloud illustrates extension on both sides of the lattice; it is not calculated electron density."],
  "cloudLegend": ["π電子雲（両側）","π cloud (both sides)"],
  "doubleLegend": ["形式的な二重結合","Formal double bond"],
  "subtitle": [
    "グラフェンからカーボンナノチューブへ",
    "From graphene to carbon nanotubes"
  ],
  "tag": [
    "単層 CNT · 理想格子",
    "Single-wall CNT · Ideal lattice"
  ],
  "controls": [
    "ドラッグで回転 · ホイールで拡大 · 原子をクリック",
    "Drag to rotate · Scroll to zoom · Click an atom"
  ],
  "reset": [
    "視点リセット",
    "Reset view"
  ],
  "spin": [
    "自動回転",
    "Auto rotate"
  ],
  "chirality": [
    "01　カイラリティ",
    "01  Chirality"
  ],
  "n": [
    "指数 n",
    "Index n"
  ],
  "m": [
    "指数 m",
    "Index m"
  ],
  "length": [
    "長さ（nm）",
    "Length (nm)"
  ],
  "diameter": [
    "直径",
    "Diameter"
  ],
  "angle": [
    "カイラル角",
    "Chiral angle"
  ],
  "atomCount": [
    "原子数",
    "Atoms"
  ],
  "bondCount": [
    "結合数",
    "Bonds"
  ],
  "rolling": [
    "02　巻き上げ",
    "02  Roll up"
  ],
  "roll": [
    "平面 → 円筒",
    "Sheet → Tube"
  ],
  "flat": [
    "平面",
    "Sheet"
  ],
  "play": [
    "再生",
    "Play"
  ],
  "pause": [
    "停止",
    "Stop"
  ],
  "tube": [
    "円筒",
    "Tube"
  ],
  "seamNote": [
    "継ぎ目の結合は円筒が閉じると表示されます。他の結合と同じ種類です。",
    "Seam bonds appear when the tube closes. They are the same type as the other bonds."
  ],
  "orbitals": [
    "03　結合・軌道",
    "03  Bonds & orbitals"
  ],
  "atoms": [
    "炭素原子",
    "Carbon atoms"
  ],
  "sigma": [
    "σ結合（骨格）",
    "σ bonds (framework)"
  ],
  "pi": [
    "各原子のp軌道（模式図）",
    "Individual p orbitals (schematic)"
  ],
  "seams": [
    "継ぎ目を色分け",
    "Highlight seam"
  ],
  "seamLegend": [
    "継ぎ目",
    "Seam"
  ],
  "piLegend": [
    "p軌道の位相（模式）",
    "p-orbital phases (schematic)"
  ],
  "details": [
    "04　原子の詳細",
    "04  Atom details"
  ],
  "select": [
    "原子をクリックして結合長・結合角を確認。",
    "Click an atom to inspect bond lengths and angles."
  ],
  "neighbors": [
    "隣接原子数",
    "Neighbors"
  ],
  "bondLengths": [
    "結合長",
    "Bond lengths"
  ],
  "bondAngles": [
    "結合角",
    "Bond angles"
  ],
  "webgl": [
    "WebGL を利用できません。ブラウザの設定をご確認ください。",
    "WebGL is unavailable. Check your browser settings."
  ],
  "footer": [
    "理想グラフェンの C–C 距離 0.142 nm。円筒への幾何学的写像であり、原子構造は緩和していません。電子バンドは別途近似計算します。開放端の未終端原子を含みます。",
    "Ideal graphene C–C distance: 0.142 nm. Geometric mapping to a cylinder only; no structural relaxation. Electronic bands are calculated separately in an approximate model. Open, unpassivated ends."
  ]
} as const;
export type MessageKey = keyof typeof messages;
let lang: Lang = navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en';
try { const saved = localStorage.getItem('cnt-language'); if(saved==='ja'||saved==='en')lang=saved; } catch {}
export function t(key:MessageKey):string{return messages[key][lang==='ja'?0:1];}
export function applyLanguage(next:Lang=lang){
 lang=next; document.documentElement.lang=lang;
 try{localStorage.setItem('cnt-language',lang);}catch{}
 document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n as MessageKey);});
 for(const option of ['en','ja'])document.getElementById('lang-'+option)?.setAttribute('aria-pressed',String(option===lang));
}
