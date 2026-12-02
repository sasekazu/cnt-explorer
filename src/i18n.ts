export type Lang = 'en' | 'ja';
const messages = {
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
    "継ぎ目の結合は円筒が閉じたときに表示されます。",
    "Seam bonds appear when the tube is fully closed."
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
    "p軌道（模式図）",
    "p orbitals (schematic)"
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
    "理想グラフェンの C–C 距離 0.142 nm。円筒への幾何学的写像であり、構造緩和・電子状態計算は行いません。開放端の未終端原子を含みます。",
    "Ideal graphene C–C distance: 0.142 nm. Geometric mapping to a cylinder only; no structural relaxation or electronic-state calculation. Open, unpassivated ends."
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
