# 零基礎程式學院 — 從零開始學程式

跟 AI 一起，從零變工程師。假設你什麼都不會，從「資料夾是什麼」開始，一步一步變成能用 **JavaScript** 與 **React** 打造真實作品的人。

## 🔗 線上位置

| 項目 | 網址 |
| --- | --- |
| **線上課程網站（GitHub Pages）** | <https://eeella.github.io/ai-study/> |
| 原始碼（GitHub Repo） | <https://github.com/eeella/ai-study> |

### 各單元直達連結

| 單元 | 線上位置 |
| --- | --- |
| 首頁 | <https://eeella.github.io/ai-study/> |
| JS 課程・章節地圖 | <https://eeella.github.io/ai-study/jscode/map.html> |
| JS 課程・課程內頁 | <https://eeella.github.io/ai-study/jscode/lesson.html> |
| React 課程・章節地圖 | <https://eeella.github.io/ai-study/reactcode/index.html> |
| React 課程・課程內頁 | <https://eeella.github.io/ai-study/reactcode/lesson.html> |

## 課程內容

- **2 套課程・28 章節・約 33 小時・零先備知識**

### 01 從零開始學 JS（14 章）

| # | 章節 | 內容 |
| --- | --- | --- |
| 01 | 認識瀏覽器與 JS | JS 從哪裡來、做什麼、跑在哪 |
| 02 | 你的第一段 JS | 變數、console、寫個小腳本 |
| 03 | 資料型別與運算 | 字串、數字、布林、型別轉換 |
| 04 | 流程控制 | if、switch、for、while |
| 05 | 函式 | 宣告、參數、回傳、作用域 |
| 06 | 陣列與物件 | 結構、常用方法、解構 |
| 07 | ES6+ 現代語法 | 把 JS 寫得短又乾淨 |
| 08 | DOM 與事件 | 抓元素、改畫面、聽使用者 |
| 09 | 非同步 JS | callback → Promise → async/await |
| 10 | 跟伺服器對話 | fetch、JSON、API 串接 |
| 11 | 錯誤與除錯 | try/catch、DevTools、debug 思路 |
| 12 | 模組與工具鏈 | import/export、npm、Vite |
| 13 | 進階觀念 | this、原型、閉包、事件迴圈 |
| 14 | 做一個 Todo App | 從零到部署上線 |

### 02 從零開始學 React（14 章）

| # | 章節 | 內容 |
| --- | --- | --- |
| 01 | 認識 React | React 是什麼、解決什麼問題 |
| 02 | 元件與 Props | 把畫面切成塊、傳資料進去 |
| 03 | State 與 useState | 讓畫面會動的關鍵 |
| 04 | 條件渲染與列表 | if 與 map 在 JSX 裡 |
| 05 | useEffect — 副作用 | 畫完之後要做的事 |
| 06 | 串 API | fetch + useEffect |
| 07 | 表單處理 | 受控元件、驗證、送出 |
| 08 | Context — 跨元件共享 | props drilling 的解法 |
| 09 | 自訂 Hook | 把邏輯抽出來重用 |
| 10 | useRef — 跳出 React 的世界 | 操作 DOM、存非 state 的值 |
| 11 | 效能優化入門 | memo、useMemo、useCallback |
| 12 | React Router — 多頁面切換 | SPA 的路由 |
| 13 | React 的樣式方案 | CSS Module、styled、Tailwind |
| 14 | 完整作品：個人筆記 App | 組合所有學過的東西 |

## 專案結構

```
ai-study/
├── index.html          # 首頁（兩套課程入口）
├── .nojekyll           # 關閉 GitHub Pages 的 Jekyll 處理
├── jscode/             # JS 課程
│   ├── index.html      # 課程首頁
│   ├── map.html        # 章節地圖
│   ├── lesson.html     # 課程內頁
│   ├── data.js         # 課程內容資料（CHAPTERS）
│   ├── map.js / lesson.js / progress.js
│   └── styles.css
└── reactcode/          # React 課程
    ├── index.html      # 章節地圖
    ├── lesson.html     # 課程內頁
    ├── data.js         # 課程內容資料（CHAPTERS）
    ├── map.js / lesson.js / progress.js
    └── theme.css
```

## 技術說明

- 純靜態網站：HTML + CSS + 原生 JavaScript，**無需建置流程、無相依套件**
- 課程內容集中在各課程資料夾的 `data.js`（`CHAPTERS` 陣列）
- 學習進度以 `progress.js` 存於瀏覽器 `localStorage`
- 部署於 GitHub Pages，`main` 分支根目錄

## 本機開啟

```bash
git clone https://github.com/eeella/ai-study.git
cd ai-study
python3 -m http.server 8000
# 瀏覽器開啟 http://localhost:8000/
```
