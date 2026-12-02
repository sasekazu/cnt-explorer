# CNT Explorer

**[Launch the interactive web app / アプリを開く](https://sasekazu.github.io/cnt-explorer/)**

https://sasekazu.github.io/cnt-explorer/

An interactive educational visualization of carbon nanotube atomic structure and bonding. Built with Three.js, TypeScript and Vite. Available in English and Japanese.

カーボンナノチューブの原子構造・共有結合を観察する教材用Webアプリ。英語・日本語に対応。

## Features / 機能

- Chirality indices (n, m), tube length, and zigzag / armchair / chiral presets — カイラル指数・長さ・構造の切替
- Animated graphene-to-nanotube rolling with highlighted periodic seam bonds — 巻き上げアニメーションと継ぎ目の色分け
- Interactive 3D rotation, zoom and atom selection — 3D操作と原子選択
- Viewport-filling workspace with geometry/bonding tabs and a responsive electronic panel — 1画面に収まる操作・電子構造パネル
- Bond lengths, bond angles, diameter, and chiral angle — 結合長・結合角・直径・カイラル角
- Schematic σ-bond framework, individual p orbitals and delocalized π cloud — σ結合・p軌道・非局在π電子雲
- Switch between delocalized bonding and a formal Kekulé-like single/double bond pattern — 非局在化モデル・Kekulé共鳴構造の比較

- Computed electronic bands, band gap, metallic/semiconducting classification and DOS — 電子バンド・バンドギャップ・金属/半導体判定・状態密度

## Electronic model / 電子モデル

Nearest-neighbor π-orbital tight binding of graphene (hopping γ = 2.7 eV), zone-folded with the circumferential periodic condition k·Ch = 2πq and axial Brillouin zone −π/T ≤ k ≤ π/T. Bands are E = ±γ|1 + exp(−ik·a2) + exp(ik·(a1−a2))|. The DOS includes spin degeneracy and is normalized per carbon atom; the histogram is smoothed for display. Only the lowest 12 positive/negative branch pairs are plotted, while the DOS includes every branch. The electronic model assumes an infinite, closed tube and neglects curvature, end effects, spin–orbit coupling and electron interactions. It does not calculate conductivity or the spatial electron density.

グラフェンの最近接π軌道タイトバインディングモデルをゾーンフォールディングし、無限長・閉じたCNTの電子バンドを計算します。曲率等を無視した近似であり、電気伝導率や空間電子密度は計算しません。

Reference: [A Review of Electronic Band Structure of Graphene and Carbon Nanotubes Using Tight Binding](https://doi.org/10.1155/2011/471241).

## Local development / ローカル実行

Requires Node.js 22.12 or later (22 LTS recommended).

```sh
npm install
npm run dev
npm test
npm run build
```

## Model assumptions / モデルの前提

An ideal honeycomb graphene lattice with C–C distance 0.142 nm is rolled along the chiral vector Ch = n a1 + m a2. The diameter is |Ch| / π. Bonds follow the integer lattice topology with circumferential periodicity. Ends are open and unpassivated. Seam bonds appear only when fully closed. The geometric model does not perform structural relaxation or force calculations; the electronic bands are calculated independently. The p-orbital lobes and the π cloud are schematic and do not depict computed electron density. The localized mode uses a maximum bipartite matching to show one formal single/double bond pattern; it does not imply fixed physical bond orders, and open ends can contain unmatched atoms.

理想グラフェン格子（C–C 距離 0.142 nm）をカイラルベクトルに沿って円筒へ写像する幾何学モデル。周方向の周期境界を考慮し、開放端は未終端。構造緩和・力学解析は行わない。電子バンドは別途近似計算する。p軌道は模式的な表示。

Reference: [Carbon nanotubes: properties, synthesis, purification, and medical applications (2014)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4141964/)
