# HKDSE M2 積分工作室

中英雙語 React + TypeScript 積分計算器，提供精確 LaTeX 答案、逐步推導動畫，以及真正不同且經精確驗證的解法比較。積分運算在瀏覽器內完成。

- 程式碼：<https://github.com/kingtmc314/integral-calculator-students>
- Vercel 正式網站：<https://integral-calculator-students.vercel.app/>
- 原有 GitHub Pages：<https://kingtmc314.github.io/integral-calculator-students/>

## 功能與範圍

01 是不定積分計算器，02 是定積分計算器，03 集中公式與方法，04 是多題處理模式。多題模式輸入上下限即作定積分；兩項都留空即作不定積分；只填一項會提示補全。

支援 HKDSE M2 範圍內的已實作方法組合，包括代換、指定三角代換形式 `a sinθ`、`a cosθ`、`a tanθ` 和分部積分。整題分部積分共享最多兩次的限制。未支援的題型會如實提示，不使用小數近似充當精確答案。

不同解法比較提供獨立步驟、高亮、提示、分部次數及播放控制，並可按「辨認／設定／計算／檢查」同步。沒有第二條已驗證路徑時，不會複製同一解法冒充另一條。手機可在比較區內橫向閱讀或切換上下閱讀。

## 本地開發與測試

使用 Node.js 22.x（Vite 7 要求至少 22.12.0）及固定 pnpm 10.4.1。儲存庫包含 lockfile 與 `patches/wouter@3.7.1.patch`，請一併保留。

```bash
npx --yes pnpm@10.4.1 install --frozen-lockfile
npx --yes pnpm@10.4.1 dev
```

開發服務預設使用 port 3000。

```bash
npx --yes pnpm@10.4.1 check
npx --yes pnpm@10.4.1 test:integral
npx --yes pnpm@10.4.1 build:static
npx --yes pnpm@10.4.1 preview
```

`test:integral` 執行四組積分測試：積分引擎、精確代數、推導及替代解法。原有 `test` 指令是舊模板的伺服器測試，不取代積分回歸測試。靜態正式版本輸出到 `dist/public`；preview 使用 port 4173。

## Vercel 部署

將本儲存庫匯入 Vercel，Root Directory 選儲存庫根目錄，Production Branch 使用 `main`。`vercel.json` 已保存下列設定：

- Framework：Vite。
- Install：`npx --yes pnpm@10.4.1 install --frozen-lockfile`。
- Build：`npx --yes pnpm@10.4.1 run build:static`。
- Output：`dist/public`。
- Node.js：由 `package.json` 的 `engines.node` 固定為 22.x。

安裝及建置都明確使用同一 pnpm 版本，不依賴 Vercel 的預設 pnpm 選擇，也不需要啟用實驗性 Corepack。此靜態計算器不需要 Manus 登入、資料庫、Forge API key 或 Express 服務。Google Fonts 提供展示字型；KaTeX 字型會隨 npm 套件打包。

網站採用 hash 路由：`#/`、`#/definite`、`#/formulae`、`#/multi`。Production 資產使用相對路徑 `./`，同時兼容 Vercel 根目錄與 GitHub Pages 子目錄；不要硬編碼 GitHub 專用 base。可用 `VITE_BASE` 明確覆寫，但一般部署不需設定。

連接 GitHub 後，Vercel 可由 `main` 的新提交自動建置部署；其他分支可建立預覽。GitHub Pages 仍沿用原有 `gh-pages` 分支，不改動原網址或 Pages 來源設定。更新 Pages 時，將 `dist/public` 的內容提交到 `gh-pages`，保留 `.nojekyll` 及可能存在的 `CNAME`。

## 程式結構

- `client/src/lib/integralEngine.ts`：積分引擎與整題方法額度。
- `client/src/lib/exactMath.ts`：精確計算。
- `client/src/lib/reasoning.ts`：雙語推導與提示。
- `client/src/lib/solutionPaths.ts`：已驗證替代解法。
- `client/src/components/SolutionComparison.tsx`：並排比較與同步播放。
- `client/src/pages/`：計算器、公式及多題頁面。
- `vitest.integral.config.ts`：積分測試設定。

舊模板的 `server/`、`drizzle/` 及未使用元件保留在儲存庫作相容用途，但不會隨 `build:static` 部署為 Vercel API。原有 `build`／`start` 是舊模板的伺服器流程，Vercel 和 GitHub Pages 必須使用 `build:static`。

## 不應提交的檔案

完整程式包含來源檔、測試、必要設定、lockfile 及 patch；不包含 `node_modules`、環境憑證、部署登入資料、快取或執行時日誌。`.gitignore` 已排除 `.env*`、`.vercel/`、`.vite/`、`.manus-logs/` 和 Manus 開發監測檔案。

部署設定參考：[Vercel Vite 文件](https://vercel.com/docs/frameworks/frontend/vite)、[建置設定](https://vercel.com/docs/deployments/configure-a-build) 及 [Node.js 版本](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)。
