# CNT Explorer

カーボンナノチューブの原子構造・共有結合を観察する教材用 Web アプリ。Three.js / TypeScript / Vite。

## 実行

```sh
npm install
npm run dev
npm test
npm run build
```

## 機能

- カイラル指数 (n,m)、長さの変更、Zigzag / Armchair / Chiral のプリセット
- 平面グラフェンから円筒への巻き上げ。周期境界の結合を色分け
- 3D 回転・ズーム、原子の選択、結合長・結合角
- σ結合の骨格と p 軌道の模式図

## モデルの前提

C–C 距離 0.142 nm の理想蜂の巣格子を、Ch = n a1 + m a2 に沿って巻く幾何学モデル。直径 = |Ch| / π。整数格子の周期境界を用いて結合を生成する。端部は開放・未終端。巻き上げ中は継ぎ目の結合を非表示とする。曲率による弦長の変化は表示されるが、原子位置の構造緩和は未実装。p 軌道は局所法線方向の二葉模式図であり、量子化学計算や電子密度の可視化ではない。層数変更、力学解析、WebXR は今後の候補。

参考: [Carbon nanotubes: properties, synthesis, purification, and medical applications (2014)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4141964/)

## GitHub Pages

Settings → Pages → Build and deployment → Source → GitHub Actions を選択し、Actions の Deploy CNT Explorer ワークフローを実行する。Vite の base は相対パス設定済み。
