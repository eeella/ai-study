// 從零開始學 React — 章節資料
// 結構：章節 → 小節 → 步驟
// 步驟類型：read | readCode | practice | fillBlank | quiz | challenge

const CHAPTERS = [
  /* =========================================================
     CH 01 — React 入門
     ========================================================= */
  {
    id: 1, number: '01', tag: '入門',
    title: '認識 React', subtitle: 'React 是什麼、解決什麼問題',
    lessons: [
      {
        id: '1.1',
        title: 'React 是什麼？',
        subtitle: '用元件打造 UI 的函式庫',
        timeMin: 9,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'React 是什麼？',
            subheading: '由 Facebook 開源、現在地表最流行的前端方案',
            paragraphs: [
              'React 是 Meta（Facebook）開源的**前端函式庫**，專門用來**打造畫面**。它不管你後端怎麼寫、用什麼資料庫，只負責「畫面長什麼樣」、「使用者按了之後要怎麼變」。',
              '它最核心的一個想法是：**把畫面切成一塊一塊的「元件」，然後組起來用**。就像樂高一樣，每個元件做好自己的事，組合起來就是一個完整的網頁。'
            ],
            callout: {
              emoji: '🧩',
              title: '為什麼叫「函式庫」不叫「框架」？',
              body: '`React` 只管畫面，路由、表單、資料管理都要另外裝。所以它是 **library**（工具集），不是 **framework**（整套方案）。'
            },
            points: [
              'React 是**畫面層**的工具，跟後端無關',
              '核心思想：**元件化** — 把畫面拆小、組合使用',
              '同樣的元件可以**重複用**很多次（按鈕、卡片、輸入框都是常見元件）'
            ]
          },
          {
            type: 'read',
            label: '對比',
            heading: '沒有 React 之前，怎麼寫網頁？',
            subheading: '直接動 DOM 很累、很容易出 bug',
            paragraphs: [
              '在 React 出現前，要做一個會動的網頁，得這樣寫：用 `document.querySelector` 找到元素 → 用 `addEventListener` 綁事件 → 在事件裡用 `innerHTML` 或 `appendChild` **手動**改畫面。',
              '網頁越複雜，這種寫法就越混亂 — 你可能不知道現在哪幾個地方該更新、哪幾個地方又忘了更新。',
              'React 的核心承諾是：**你描述「畫面該長什麼樣」，React 幫你算出該怎麼改**。你不再自己跟 DOM 搏鬥。'
            ],
            callout: {
              emoji: '🤖',
              title: '宣告式 vs 命令式',
              body: '`vanilla JS` 是**命令式**（一步一步告訴瀏覽器做什麼），React 是**宣告式**（描述結果，過程交給 React）。寫多了你會感受到差別。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '同樣是「按鈕加 1」，兩種寫法',
            intro: '比較看看 — 都是一個按鈕、按一下數字加 1。**點下方任一行**看每行在做什麼。',
            fileName: 'counter-vanilla-vs-react.js',
            code: [
              '// === 純 JS ===',
              'let count = 0;',
              'const btn = document.querySelector("#btn");',
              'const display = document.querySelector("#count");',
              'btn.addEventListener("click", () => {',
              '  count++;',
              '  display.textContent = count;',
              '});',
              '',
              '// === React ===',
              'function Counter() {',
              '  const [count, setCount] = useState(0);',
              '  return (',
              '    <button onClick={() => setCount(count + 1)}>',
              '      點過 {count} 次',
              '    </button>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '純 JS 要自己宣告變數來追蹤狀態' },
              { line: 3, text: '要自己抓 DOM 元素 — 漏寫一個 querySelector 整個就壞了' },
              { line: 6, text: '改變數**不會自動更新畫面**，必須下一行手動寫' },
              { line: 7, text: '這行就是「手動把畫面跟資料同步」，越多元素越累' },
              { line: 11, text: 'React 把元件寫成**一個函式**' },
              { line: 12, text: '`useState` 幫你管狀態，回傳 `[現在的值, 更新它的函式]`' },
              { line: 13, text: '`return` 出**長相**就好 — React 自己負責更新 DOM' },
              { line: 14, text: '`onClick` 直接寫在 JSX 裡，跟 HTML 很像' },
              { line: 15, text: '`{count}` 把變數塞進畫面，數字一變、畫面就跟著變' }
            ],
            callout: {
              emoji: '🎯',
              title: '注意到了嗎？',
              body: '`React` 版本完全沒出現 `document.querySelector` 或 `addEventListener`。**狀態變、畫面變**，這就是 React 的魔法。'
            }
          },
          {
            type: 'quiz',
            label: '確認觀念',
            heading: 'React 是哪一種東西？',
            question: '從下面三個說法選出**最準確**的描述：',
            options: [
              { text: '一個完整的後端框架，可以做 API、資料庫、登入',
                correct: false,
                feedback: 'React 完全不碰後端，它是前端、而且只負責「畫面」這一塊。' },
              { text: '一個專注在「打造使用者介面」的前端函式庫',
                correct: true,
                feedback: '✓ 對。React 就是負責畫面、用元件組合的函式庫。' },
              { text: '一種程式語言，要學新的語法跟編譯器才能用',
                correct: false,
                feedback: 'React 不是語言，它是用 JavaScript 寫的工具。你用的還是 JS。' }
            ]
          },
          {
            type: 'read',
            label: '核心',
            heading: '元件思維',
            subheading: '把畫面切成一塊一塊',
            paragraphs: [
              '在 React，每一塊畫面都是一個**元件（component）**。一顆按鈕是元件、一張卡片是元件、整個頁面也是一個元件 — 由更小的元件組成。',
              '元件的好處：**重複利用**（一個 `<Button>` 全站都能用）、**邏輯封裝**（卡片要怎麼亮起來，自己管）、**容易思考**（小範圍想，不用一次想整頁）。'
            ],
            callout: {
              emoji: '🪆',
              title: '想像俄羅斯娃娃',
              body: '`App` 裡面放 `Header`、`Main`、`Footer`；`Main` 裡面又放好幾張 `Card`；`Card` 裡面再放 `Button` — 一層套一層。'
            },
            points: [
              '一個元件 = 一個**回傳畫面**的函式',
              '元件可以**互相組合**、可以**重複放好幾次**',
              '元件名稱要**大寫開頭**（這是 React 規定）'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '一個簡單的卡片元件',
            intro: '這是你晚一點會寫出來的東西 — 一張使用者卡片。**點程式碼**看註解。',
            fileName: 'UserCard.jsx',
            code: [
              'function UserCard() {',
              '  return (',
              '    <div className="card">',
              '      <img src="/avatar.png" alt="頭像" />',
              '      <h3>Sara</h3>',
              '      <p>前端工程師</p>',
              '      <button>追蹤</button>',
              '    </div>',
              '  );',
              '}',
              '',
              '// 怎麼用？放好幾次就好',
              'function App() {',
              '  return (',
              '    <div>',
              '      <UserCard />',
              '      <UserCard />',
              '      <UserCard />',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 1, text: '元件就是個**函式**，名稱**大寫開頭** — `UserCard` 不是 `userCard`' },
              { line: 2, text: '函式 `return` 出畫面 — 這段長得像 HTML 的東西叫 `JSX`' },
              { line: 3, text: '`className` 取代 HTML 的 `class`（因為 `class` 是 JS 關鍵字）' },
              { line: 4, text: 'HTML 標籤直接寫，自閉合標籤要加 `/>`' },
              { line: 13, text: '另一個元件 `App`，**用** `UserCard` 就像用 HTML 標籤' },
              { line: 16, text: '`<UserCard />` 就會把上面那段 JSX 塞進來' },
              { line: 17, text: '可以用很多次 — 這就是「重複利用」' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把這個元件補完',
            intro: '元件名稱**第一個字母**要怎麼寫？',
            template: 'function ____Button() { return <button>OK</button> }',
            answer: 'M',
            hint: '元件名稱必須**大寫開頭** — 隨便挑一個大寫字母都可以，這裡寫 `M` 就好。'
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: '元件的本質',
            question: '在 React 裡，一個「元件」實際上是什麼？',
            options: [
              { text: '一個 CSS class，描述畫面長相',
                correct: false,
                feedback: '不是。CSS class 只管樣式，React 元件包含 HTML + JS + 行為。' },
              { text: '一個會 return 畫面（JSX）的 JavaScript 函式',
                correct: true,
                feedback: '✓ 對。元件就是個 JS 函式，回傳一段 JSX 描述畫面。' },
              { text: '一個 HTML template 檔案，副檔名是 .react',
                correct: false,
                feedback: '不是。React 元件寫在 .js 或 .jsx 檔，本質是 JavaScript。' }
            ]
          }
        ]
      },

      {
        id: '1.2',
        title: '最簡單的環境',
        subtitle: '不用 webpack，CDN 跑起來',
        timeMin: 8,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: '不用裝什麼，先讓 React 動起來',
            subheading: '用 CDN 引入，一個 HTML 檔就能跑',
            paragraphs: [
              '正式專案會用 `Vite` 或 `Next.js`，但那需要先裝 Node、跑 npm — 對初學者太多噪音。',
              '我們這章用**最快的方式** — 一個 `.html` 檔、三個 `<script>`，直接打開就會動。等你抓到感覺再學工具鏈。'
            ],
            callout: {
              emoji: '⚡',
              title: '為什麼這樣最快',
              body: '不用裝任何東西、不用 build、瀏覽器直接讀 — 改完存檔重新整理就看得到。**最適合學習**。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '最小可用的 React HTML',
            intro: '把這段貼進一個 `.html` 檔，雙擊打開就有 React 了。**點任一行**看註解。',
            fileName: 'index.html',
            code: [
              '<!doctype html>',
              '<html>',
              '<head><meta charset="utf-8"><title>React</title></head>',
              '<body>',
              '  <div id="root"></div>',
              '',
              '  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>',
              '  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>',
              '  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>',
              '',
              '  <script type="text/babel">',
              '    function App() {',
              '      return <h1>Hello, React!</h1>;',
              '    }',
              '    const root = ReactDOM.createRoot(document.getElementById("root"));',
              '    root.render(<App />);',
              '  </script>',
              '</body>',
              '</html>'
            ].join('\n'),
            annotations: [
              { line: 5, text: '一個**空的 div**，等下 React 會把畫面塞進這裡 — 慣例叫 `root`' },
              { line: 7, text: '`React` 本體 — 用來描述畫面與管狀態' },
              { line: 8, text: '`ReactDOM` — 真正把 React 描述好的東西「畫」到 DOM' },
              { line: 9, text: '`Babel` — 把 JSX（`<h1>...</h1>`）翻譯成瀏覽器看得懂的 JS' },
              { line: 11, text: '`type="text/babel"` 告訴 Babel：這段裡面有 JSX，請翻譯' },
              { line: 12, text: '定義一個元件 — 就是函式' },
              { line: 13, text: '回傳 JSX — 看起來是 HTML，其實是 JS' },
              { line: 15, text: '建一個 React「根」，指定要把畫面塞到 `#root` 這個 div' },
              { line: 16, text: '`render` 把 `<App />` 畫進去 — 網頁打開就會看到 Hello' }
            ]
          },
          {
            type: 'read',
            label: '拆解',
            heading: '剛剛那三個 script 各做什麼',
            subheading: '看懂角色分工',
            points: [
              '`react.js` — **核心**：定義元件、狀態、JSX 怎麼描述',
              '`react-dom.js` — **渲染器**：把元件畫到網頁 DOM 上（如果是手機 app 會換成 react-native）',
              '`babel.js` — **翻譯機**：JSX 不是合法 JS，要靠它變成 `React.createElement(...)`',
              '正式專案不會在瀏覽器跑 Babel（太慢），而是在 build 階段先翻譯好'
            ],
            callout: {
              emoji: '🛠️',
              title: '所以正式專案怎麼做？',
              body: '`Vite` 或 `Next.js` 在你 build 的時候就把 JSX 翻譯好、把元件打包好。執行速度快很多，但設定複雜，先別管它。'
            }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '告訴 Babel 要翻譯哪段',
            intro: '這個 `<script>` 標籤要加上什麼，瀏覽器才會交給 Babel 翻譯 JSX？',
            template: '<script type="____">  function App() { return <h1>Hi</h1>; }  </script>',
            answer: 'text/babel',
            hint: '答案就在上一個程式碼範例裡 — 第 11 行。'
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: '為什麼需要 Babel？',
            question: '`<h1>Hello</h1>` 直接寫在 `.js` 檔裡，瀏覽器會發生什麼？',
            options: [
              { text: '正常顯示，JS 本來就支援 JSX',
                correct: false,
                feedback: '不對。JSX 不是合法的 JS 語法，瀏覽器看不懂。' },
              { text: '報語法錯誤（SyntaxError）',
                correct: true,
                feedback: '✓ 對。JSX 不是 JS，所以要 Babel 先翻譯。' },
              { text: '會被當成字串印出來',
                correct: false,
                feedback: '不會。瀏覽器解析時就會壞掉，根本不會執行到。' }
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: 'createRoot 跟 render — 兩個關鍵函式',
            intro: '這是把元件「畫到網頁」的關鍵兩行，看清楚每個東西在做什麼。',
            fileName: 'mount.js',
            code: [
              '// 1. 找到 HTML 裡那個空 div',
              'const container = document.getElementById("root");',
              '',
              '// 2. 建一個 React root，告訴 React：你要管理這個 div',
              'const root = ReactDOM.createRoot(container);',
              '',
              '// 3. 把元件畫進去',
              'root.render(<App />);',
              '',
              '// 之後如果想換畫面，再呼叫一次 render',
              '// root.render(<DifferentPage />);'
            ].join('\n'),
            annotations: [
              { line: 2, text: '用一般的 `document.getElementById` 找到容器 — 這是 JS，不是 React' },
              { line: 5, text: '`createRoot` 把這個 div 交給 React 全權管理 — **整個 app 只做一次**' },
              { line: 8, text: '`render` 是「把這個元件畫上去」 — 之後 React 自己幫你更新，不用再呼叫' },
              { line: 11, text: '理論上可以再呼叫，但很少這樣做（router 會自動處理）' }
            ]
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: '整段流程順序',
            question: '從瀏覽器打開 HTML 到看到畫面，**正確順序**是哪一個？',
            options: [
              { text: '載入 React → 載入 Babel → Babel 翻譯 JSX → 執行 createRoot → render → 看到畫面',
                correct: true,
                feedback: '✓ 對。React 先準備好、Babel 翻譯、然後才執行 render。' },
              { text: 'render → createRoot → 載入 React → Babel 翻譯 → 看到畫面',
                correct: false,
                feedback: '順序反了。要先載入 React，才能呼叫 createRoot 或 render。' },
              { text: '不需要 Babel，瀏覽器直接看懂 JSX',
                correct: false,
                feedback: '前面才說過 — 沒有 Babel 翻譯 JSX，瀏覽器會報錯。' }
            ]
          }
        ]
      },

      {
        id: '1.3',
        title: 'JSX 是什麼',
        subtitle: '長得像 HTML 的 JS 語法糖',
        timeMin: 10,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'JSX — 在 JS 裡寫 HTML',
            subheading: 'React 最有特色的一個語法',
            paragraphs: [
              '`JSX`（**J**ava**S**cript **X**ML）是 React 發明的語法：**讓你在 JS 檔裡直接寫 HTML 標籤**。',
              '它看起來是 HTML，但骨子裡是 JS — 經過 Babel 翻譯後，每個標籤都變成 `React.createElement(...)` 的函式呼叫。'
            ],
            callout: {
              emoji: '🪄',
              title: 'JSX 不是必須的',
              body: '你可以不用 JSX、全部寫 `React.createElement` — 但會痛苦到不想活。**沒人這樣寫**，JSX 就是 React 的標配。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '同一段，JSX vs 翻譯後',
            intro: '看一下 Babel 把 JSX 翻譯成什麼樣子，理解「JSX 只是語法糖」。',
            fileName: 'jsx-vs-compiled.js',
            code: [
              '// === 你寫的（JSX）===',
              'function Hello() {',
              '  return <h1 className="title">Hello, world</h1>;',
              '}',
              '',
              '// === Babel 翻譯後（純 JS）===',
              'function Hello() {',
              '  return React.createElement(',
              '    "h1",',
              '    { className: "title" },',
              '    "Hello, world"',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '你寫的 JSX — 看起來是 HTML' },
              { line: 8, text: '`createElement` 第一個參數：**標籤名稱**（字串）' },
              { line: 10, text: '第二個參數：**屬性物件**（JS 物件，不是 HTML 字串）' },
              { line: 11, text: '第三個參數開始：**children**（內容）' }
            ],
            callout: {
              emoji: '💡',
              title: '所以 JSX 是？',
              body: '`JSX` 就是 `React.createElement(...)` 的**漂亮寫法**。骨子裡就是 JS 函式呼叫。'
            }
          },
          {
            type: 'read',
            label: '規則',
            heading: 'JSX 的幾條規矩',
            subheading: '跟 HTML 有點不一樣',
            points: [
              'HTML 的 `class` → JSX 寫 `className`（因為 `class` 是 JS 關鍵字）',
              'HTML 的 `for` → JSX 寫 `htmlFor`（同理）',
              '屬性命名用**駝峰**：`onclick` → `onClick`、`tabindex` → `tabIndex`',
              '**自閉合**標籤一定要 `/`：`<br />`、`<img />`、`<input />`',
              '一個元件**只能回傳一個根元素**（如果要多個，包 `<></>` 或 `<div>`）',
              '`{` 跟 `}` 中間可以**塞 JS 表達式**：`<p>{name}</p>`、`<p>{1 + 1}</p>`'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '把 JS 塞進 JSX',
            intro: '`{ }` 是 JSX 的「跳出去寫 JS」 — 變數、運算、函式呼叫都可以塞。',
            fileName: 'jsx-expressions.jsx',
            code: [
              'function Profile() {',
              '  const name = "Sara";',
              '  const age = 28;',
              '  const skills = ["React", "JS", "CSS"];',
              '',
              '  return (',
              '    <div>',
              '      <h1>Hi, {name}!</h1>',
              '      <p>明年我 {age + 1} 歲</p>',
              '      <p>名字長度：{name.length}</p>',
              '      <p>大寫：{name.toUpperCase()}</p>',
              '      <p>技能數：{skills.length}</p>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 8, text: '`{name}` 把變數塞進畫面 — 結果：`Hi, Sara!`' },
              { line: 9, text: '`{}` 內可以**算數** — 結果：`明年我 29 歲`' },
              { line: 10, text: '可以**叫物件屬性** — 結果：`名字長度：4`' },
              { line: 11, text: '可以**呼叫函式** — 結果：`大寫：SARA`' },
              { line: 12, text: '可以**叫陣列方法** — 結果：`技能數：3`' }
            ],
            callout: {
              emoji: '🎯',
              title: '記住一句話',
              body: '`{ }` 裡面可以放**任何會回傳值的 JS 表達式**。`if`、`for` 這種**陳述式不行**（後面會學替代寫法）。'
            }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把名字塞進畫面',
            intro: '要把變數 `userName` 顯示在 `<h1>` 裡，要怎麼寫？',
            template: '<h1>歡迎，____</h1>',
            answer: '{userName}',
            hint: '用 `{` 跟 `}` 把變數包起來。'
          },
          {
            type: 'read',
            label: '一個根',
            heading: '元件只能回一個根元素',
            subheading: '常見錯誤跟解法',
            paragraphs: [
              '這是初學者最常踩的坑 — 想回兩個 `<div>` 就會壞掉：',
              '```\nreturn (\n  <div>第一塊</div>\n  <div>第二塊</div>\n);\n```',
              '錯誤訊息：`Adjacent JSX elements must be wrapped in an enclosing tag`。'
            ],
            callout: {
              emoji: '🩹',
              title: '兩種解法',
              body: '**1.** 用 `<div>` 包起來 — 但會多一層 DOM。\n**2.** 用 **Fragment** `<></>` 包起來 — 不會多一層，**推薦**。'
            },
            points: [
              '`<></>` 是 `<React.Fragment></React.Fragment>` 的簡寫',
              'Fragment **不會**產生額外的 DOM 元素 — 純粹是 React 的概念',
              '想要列出很多東西？通常用 Fragment 包就對了'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: 'Fragment 怎麼用',
            intro: '用 `<></>` 包多個元素 — 不會多出一層 div。',
            fileName: 'fragment.jsx',
            code: [
              '// ❌ 這樣會錯',
              'function Wrong() {',
              '  return (',
              '    <p>第一段</p>',
              '    <p>第二段</p>',
              '  );',
              '}',
              '',
              '// ✅ 用 div 包（會多一層 DOM）',
              'function WithDiv() {',
              '  return (',
              '    <div>',
              '      <p>第一段</p>',
              '      <p>第二段</p>',
              '    </div>',
              '  );',
              '}',
              '',
              '// ✅ 用 Fragment 包（不會多一層，推薦）',
              'function WithFragment() {',
              '  return (',
              '    <>',
              '      <p>第一段</p>',
              '      <p>第二段</p>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '兩個並排的 `<p>` — JSX 不允許' },
              { line: 12, text: 'div 解法 — 但會生成額外的 `<div>` 在 DOM 裡' },
              { line: 22, text: '`<>` 就是 Fragment 簡寫 — 看不到、純概念' },
              { line: 25, text: '結束標籤是 `</>` — 沒有名字' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '用 Fragment 包兩個段落',
            intro: '把 `<p>A</p><p>B</p>` 用 Fragment 包起來：',
            template: '____<p>A</p><p>B</p></>',
            answer: '<>',
            hint: 'Fragment 的開頭就是 `<>`，結尾是 `</>`。'
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: 'JSX 的本質',
            question: '下面對 JSX 的描述，**哪一個錯**？',
            options: [
              { text: 'JSX 經 Babel 翻譯後會變成 React.createElement(...) 函式呼叫',
                correct: false,
                feedback: '這是對的，不是錯誤的描述。' },
              { text: 'JSX 是 HTML 的一種變體，本身就是一種 markup 語言',
                correct: true,
                feedback: '✓ 這個是錯的。JSX 是 **JS 的語法擴充**，不是 HTML。看起來像 HTML 而已。' },
              { text: 'JSX 裡用 { } 可以塞任何會回傳值的 JS 表達式',
                correct: false,
                feedback: '這是對的，不是錯誤的描述。' }
            ]
          }
        ]
      },

      { id: '1.4', title: 'Hello React 動手做', subtitle: '把第一個元件畫到畫面', timeMin: 6, steps: [] },
      { id: '1.5', title: 'React 開發者工具', subtitle: 'React DevTools 安裝與用法', timeMin: 5, steps: [] }
    ]
  },

  /* =========================================================
     CH 02 — 元件與 Props
     ========================================================= */
  {
    id: 2, number: '02', tag: '元件',
    title: '元件與 Props', subtitle: '把畫面切成塊、傳資料進去',
    lessons: [
      {
        id: '2.1',
        title: '函式元件',
        subtitle: 'React 元件的基本寫法',
        timeMin: 8,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: '元件就是一個函式',
            subheading: '回傳 JSX 的函式 = 元件',
            paragraphs: [
              '在 React 17 之前還有 **class 元件**，但現在大家都用**函式元件**（function component） — 寫起來短、好讀、Hook 都靠它。',
              '函式元件的規則只有三條：**大寫開頭**、**回傳 JSX**、**用起來像 HTML 標籤**。'
            ],
            callout: {
              emoji: '🎒',
              title: '只要記住',
              body: '**首字大寫**才是元件 — `<button>` 是 HTML 的按鈕，`<Button>` 才是你的元件。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '三種寫法都是元件',
            intro: '只要回傳 JSX 而且大寫開頭，怎麼寫都行。',
            fileName: 'function-components.jsx',
            code: [
              '// 1. function 宣告',
              'function Greet1() {',
              '  return <p>Hi 1</p>;',
              '}',
              '',
              '// 2. 函式運算式',
              'const Greet2 = function() {',
              '  return <p>Hi 2</p>;',
              '};',
              '',
              '// 3. 箭頭函式（最常見）',
              'const Greet3 = () => {',
              '  return <p>Hi 3</p>;',
              '};',
              '',
              '// 4. 箭頭函式 + 簡化 return',
              'const Greet4 = () => <p>Hi 4</p>;'
            ].join('\n'),
            annotations: [
              { line: 2, text: '最傳統的寫法 — 清楚明白' },
              { line: 7, text: '把函式塞進變數裡 — 比較少見' },
              { line: 12, text: '**現在最常見的寫法**：箭頭函式' },
              { line: 17, text: '單純回傳一段 JSX 時可以省略 `{ return ... }`' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '補完這個元件',
            intro: '寫一個叫 `Title` 的元件，回傳 `<h1>標題</h1>`：',
            template: 'function ____() { return <h1>標題</h1>; }',
            answer: 'Title',
            hint: '元件名稱要大寫開頭，名稱就叫 `Title`。'
          },
          {
            type: 'read',
            label: '命名',
            heading: '大寫開頭，差很多',
            subheading: 'React 怎麼分辨是元件還是 HTML 標籤',
            paragraphs: [
              'React 看到一個標籤時，會用**第一個字母**判斷：小寫 = HTML 標籤、大寫 = 你的元件。',
              '所以 `<button>` 是 HTML 按鈕、`<Button>` 是你寫的元件。**順序顛倒** Babel 就會把它當成字串去查 HTML 標籤，找不到當然會壞。'
            ],
            points: [
              '`<MyComp />` — React 知道這是元件',
              '`<myComp />` — React 會以為是 HTML 標籤，畫面上空空的',
              '元件名稱規範：**大駝峰**（PascalCase）— `UserCard`、`NavBar`、`PrimaryButton`'
            ]
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: '元件命名',
            question: '下列哪一個**不是**合法的元件名稱？',
            options: [
              { text: 'UserProfile',
                correct: false,
                feedback: '這個 OK — 大駝峰、有意義。' },
              { text: 'navBar',
                correct: true,
                feedback: '✓ 對。小駝峰會被當成 HTML 標籤，React 不會把它當元件。' },
              { text: 'A',
                correct: false,
                feedback: '雖然意義不明，但語法上 OK — 大寫開頭就會被當成元件。' }
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '元件組合 — 一個元件裡用另一個',
            intro: '把元件當積木堆 — 這就是 React 思維。',
            fileName: 'compose.jsx',
            code: [
              'function Avatar() {',
              '  return <img className="avatar" src="/me.png" />;',
              '}',
              '',
              'function UserName() {',
              '  return <span className="name">Sara</span>;',
              '}',
              '',
              'function UserCard() {',
              '  return (',
              '    <div className="card">',
              '      <Avatar />',
              '      <UserName />',
              '    </div>',
              '  );',
              '}',
              '',
              'function App() {',
              '  return (',
              '    <main>',
              '      <UserCard />',
              '      <UserCard />',
              '      <UserCard />',
              '    </main>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 1, text: '最小的元件 — 只負責一張頭像' },
              { line: 5, text: '另一個小元件 — 只負責使用者名字' },
              { line: 9, text: '組合元件 — 把 Avatar 跟 UserName 包成 UserCard' },
              { line: 12, text: '直接當標籤用 — 不需要任何 import / 註冊（同檔內）' },
              { line: 21, text: 'App 又用了三次 UserCard — 元件**重複使用**' }
            ]
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: '元件可不可以這樣用',
            question: '可以在元件 A 裡面**直接呼叫**元件 B 嗎？例如 `<B />`',
            options: [
              { text: '可以 — 而且這就是 React 最常做的事',
                correct: true,
                feedback: '✓ 對。元件互相組合是 React 的核心。' },
              { text: '不行 — 一個元件只能獨立存在',
                correct: false,
                feedback: '完全相反 — 元件就是用來互相組合的。' },
              { text: '可以，但要先 import 才行',
                correct: false,
                feedback: '只有跨檔案才需要 import。同一個檔案直接用。' }
            ]
          },
          {
            type: 'read',
            label: '小提醒',
            heading: '元件不是 HTML，有些事不一樣',
            points: [
              '元件要回傳**一個**根元素（前面學過了，用 Fragment 包）',
              '元件名稱要**大寫**（上一段提的）',
              '元件**沒有狀態**就是個純函式 — 每次叫都會跑一次',
              '元件之間預設**不能傳資料** — 下一節學 props 解決'
            ]
          }
        ]
      },

      {
        id: '2.2',
        title: 'Props — 傳資料給元件',
        subtitle: '元件之間怎麼溝通',
        timeMin: 10,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'Props 是什麼？',
            subheading: '父元件傳資料給子元件的橋樑',
            paragraphs: [
              '前面寫的 `UserCard` 名字寫死是 `Sara` — 但實際上每張卡片名字會不一樣，總不能寫 100 個 `UserCard1`、`UserCard2`。',
              '**props（properties）** 就是讓你「**從外面傳資料進去**」的機制。寫法跟 HTML 屬性一樣：`<UserCard name="Sara" />`。'
            ],
            callout: {
              emoji: '📮',
              title: '想像郵差',
              body: '父元件把資料當成郵件送進去，子元件打開信封就能讀內容。**資料只能往下流**（從父到子）。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '從寫死到 props 傳入',
            intro: '同樣的 UserCard — 看怎麼從寫死變成可重用。',
            fileName: 'props-intro.jsx',
            code: [
              '// === 寫死版（不能重複用）===',
              'function UserCardOld() {',
              '  return <h3>Sara</h3>;',
              '}',
              '',
              '// === props 版 ===',
              'function UserCard(props) {',
              '  return <h3>{props.name}</h3>;',
              '}',
              '',
              '// 用的時候像傳屬性',
              'function App() {',
              '  return (',
              '    <div>',
              '      <UserCard name="Sara" />',
              '      <UserCard name="Tom" />',
              '      <UserCard name="May" />',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: '函式參數叫什麼都行，慣例叫 `props`（properties 的縮寫）' },
              { line: 8, text: '`props.name` 就拿到外面傳進來的 `name`' },
              { line: 15, text: '`name="Sara"` 像 HTML 屬性 — 就會變成 `props.name = "Sara"`' },
              { line: 16, text: '同一個元件、不同 props — 每個顯示不一樣的名字' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把名字塞進 JSX',
            intro: '元件收到了 `props.name`，要塞進 `<h1>` 顯示，要怎麼寫？',
            template: 'function Hi(props) { return <h1>嗨 ____</h1>; }',
            answer: '{props.name}',
            hint: 'JSX 用 `{` 跟 `}` 包 JS 表達式。'
          },
          {
            type: 'read',
            label: '多個 props',
            heading: '可以同時傳很多個',
            paragraphs: [
              'props 不只能傳字串，**任何 JS 值都能傳**：數字、布林、陣列、物件、甚至函式。',
              '字串可以直接寫在引號裡，其他類型要用 `{ }` 包起來。'
            ],
            points: [
              '字串：`<C name="Sara" />`',
              '數字：`<C age={18} />`（注意 `{ }`）',
              '布林：`<C isAdmin={true} />`',
              '陣列：`<C tags={["a", "b"]} />`',
              '物件：`<C user={{name: "Sara"}} />`（雙花括號 — 一層 JSX、一層物件）',
              '函式：`<C onClick={handleClick} />`'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '傳多種型別',
            intro: '看 props 的各種傳法，注意**引號 vs 花括號**。',
            fileName: 'props-types.jsx',
            code: [
              'function ProductCard(props) {',
              '  return (',
              '    <div>',
              '      <h3>{props.title}</h3>',
              '      <p>價格：${props.price}</p>',
              '      <p>有貨：{props.inStock ? "✓" : "✗"}</p>',
              '      <p>標籤：{props.tags.join(", ")}</p>',
              '      <p>賣家：{props.seller.name}</p>',
              '    </div>',
              '  );',
              '}',
              '',
              'function App() {',
              '  return (',
              '    <ProductCard',
              '      title="保溫瓶"',
              '      price={580}',
              '      inStock={true}',
              '      tags={["保溫", "環保"]}',
              '      seller={{ name: "綠生活" }}',
              '    />',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '字串 — 直接用' },
              { line: 5, text: '數字 — 也直接用，`$` 是純文字' },
              { line: 6, text: '布林 — 用三元運算子轉成 ✓ 或 ✗' },
              { line: 7, text: '陣列 — 用 `.join(", ")` 變字串再顯示' },
              { line: 8, text: '物件 — 用 `.name` 取屬性' },
              { line: 16, text: '字串用**雙引號**' },
              { line: 17, text: '數字用 `{ }` 包起來' },
              { line: 20, text: '物件 — 外層 `{ }` 是 JSX、內層 `{ }` 才是物件' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把數字傳進去',
            intro: '想把 `age={18}` 傳給 `<Profile />`，下面留白的地方要填什麼？',
            template: '<Profile age=____ />',
            answer: '{18}',
            hint: '數字要用 `{ }` 包，不是引號。'
          },
          {
            type: 'read',
            label: '解構',
            heading: '解構讓你少打 props.',
            paragraphs: [
              '寫久了你會覺得 `props.name`、`props.age` 很煩 — 用**解構**可以直接拿出來。',
              '在參數那邊就解構：`function UserCard({ name, age })`。後面就能直接寫 `name`、`age`。'
            ],
            callout: {
              emoji: '✨',
              title: '差別在這',
              body: '`function C(props) { return <p>{props.name}</p> }`\n→ `function C({ name }) { return <p>{name}</p> }`'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '解構版本',
            intro: '同樣的卡片，解構寫法看起來俐落很多。',
            fileName: 'destructure.jsx',
            code: [
              '// 沒解構',
              'function UserCard(props) {',
              '  return (',
              '    <div>',
              '      <h3>{props.name}</h3>',
              '      <p>{props.age} 歲</p>',
              '      <p>{props.bio}</p>',
              '    </div>',
              '  );',
              '}',
              '',
              '// 解構版（推薦）',
              'function UserCard({ name, age, bio }) {',
              '  return (',
              '    <div>',
              '      <h3>{name}</h3>',
              '      <p>{age} 歲</p>',
              '      <p>{bio}</p>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '參數收 `props`，後面都要 `props.` 開頭' },
              { line: 13, text: '直接在 `{ }` 裡列出要的屬性 — 解構' },
              { line: 16, text: '裡面就直接用 `name`、不用前綴' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '寫出解構版本',
            intro: '把這個函式改成解構 `name`、`email`：',
            template: 'function Card(____) { return <p>{name} - {email}</p> }',
            answer: '{ name, email }',
            hint: '在參數的位置直接用 `{ }` 解構出要的屬性。'
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: 'Props 的方向',
            question: '在 React 的世界裡，**資料流向**是？',
            options: [
              { text: '從父元件往下流到子元件 — 子元件不能直接改父的資料',
                correct: true,
                feedback: '✓ 對。這叫「單向資料流」，是 React 的核心原則。' },
              { text: '雙向流動 — 父子可以互相改對方的資料',
                correct: false,
                feedback: '不是。Vue 有「雙向綁定」，但 React 故意只做單向。' },
              { text: '從子元件流到父元件',
                correct: false,
                feedback: '剛好相反。資料是從上往下流。' }
            ]
          }
        ]
      },

      {
        id: '2.3',
        title: 'children — 包進去的內容',
        subtitle: '元件可以接「內容」',
        timeMin: 7,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'children 是個特別的 prop',
            subheading: '元件「包起來」的東西自動會變成 props.children',
            paragraphs: [
              '寫 HTML 時習慣這樣：`<div>裡面的內容</div>` — 標籤裡包東西。',
              'React 也支援同樣的寫法 — 你包進去的東西，會變成 `props.children`，你可以在元件裡面拿來用。'
            ],
            callout: {
              emoji: '📦',
              title: '想像便當盒',
              body: '元件像便當盒、`children` 就是裡面裝的菜。你不用先講有什麼菜，盒子拿到後直接打開來看。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '寫一個 Card 元件',
            intro: '經典範例 — Card 殼可以包任何東西。',
            fileName: 'children.jsx',
            code: [
              'function Card({ children }) {',
              '  return (',
              '    <div className="card">',
              '      {children}',
              '    </div>',
              '  );',
              '}',
              '',
              'function App() {',
              '  return (',
              '    <div>',
              '      <Card>',
              '        <h3>用戶卡片</h3>',
              '        <p>這是 Sara</p>',
              '      </Card>',
              '',
              '      <Card>',
              '        <img src="/cat.png" />',
              '      </Card>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 1, text: '從 props 解構出 `children`' },
              { line: 4, text: '在 JSX 裡用 `{children}` 把包進來的內容放出來' },
              { line: 12, text: '用 Card 時，**包起來**的內容就會傳進去當 children' },
              { line: 17, text: '同一個 Card，裡面可以放完全不同的東西 — 這就是彈性' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把 children 放進畫面',
            intro: '寫一個 `Box` 元件，要把包進去的東西放在 `<section>` 裡：',
            template: 'function Box({ children }) { return <section>____</section> }',
            answer: '{children}',
            hint: '用 `{` 跟 `}` 包 `children`。'
          },
          {
            type: 'read',
            label: '彈性',
            heading: '為什麼 children 這麼好用',
            paragraphs: [
              '想像沒有 `children`，你要為每種卡片寫一個元件：`UserCard`、`ImageCard`、`ProductCard`...',
              '有 children 之後，你只要寫一個 `Card`，裡面塞什麼就是什麼。**容器和內容分開**，超彈性。'
            ],
            points: [
              '`Modal`（彈窗）：殼通用、內容由 children 決定',
              '`Card`：殼有 padding 跟陰影，內容隨你放',
              '`Layout`：頁面外框（header / footer），中間用 children 顯示頁面內容',
              '`Button`：按鈕邊框跟顏色固定，文字當 children'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: 'children + 其他 props 一起用',
            intro: '通常 children 不會單獨用，會跟其他 props 搭配。',
            fileName: 'card-with-title.jsx',
            code: [
              'function Card({ title, children }) {',
              '  return (',
              '    <div className="card">',
              '      <h3 className="card-title">{title}</h3>',
              '      <div className="card-body">',
              '        {children}',
              '      </div>',
              '    </div>',
              '  );',
              '}',
              '',
              'function App() {',
              '  return (',
              '    <Card title="今日待辦">',
              '      <ul>',
              '        <li>買菜</li>',
              '        <li>遛狗</li>',
              '        <li>寫 React</li>',
              '      </ul>',
              '    </Card>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 1, text: '同時解構 `title` 跟 `children`' },
              { line: 4, text: 'title 拿來當卡片標題' },
              { line: 6, text: 'children 放在 body — 由外面決定要放什麼' },
              { line: 14, text: '`title="..."` 是 prop、包進去的 `<ul>` 是 children' }
            ]
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: 'children 的本質',
            question: '`props.children` 在 React 元件裡，其實是？',
            options: [
              { text: '一個特別的 prop — 由外面包進去的內容自動產生',
                correct: true,
                feedback: '✓ 對。children 跟其他 props 一樣，只是名字特別、由「包進去的東西」自動傳入。' },
              { text: '一個全域變數，所有元件都能用',
                correct: false,
                feedback: '不是。children 只能在收到它的元件裡用。' },
              { text: '元件內部的子元素 — 自己定義的',
                correct: false,
                feedback: '不對。children 來自**外面**，是父元件包進去的。' }
            ]
          }
        ]
      },

      { id: '2.4', title: '預設 props 與 propTypes', subtitle: '安全網跟文件', timeMin: 6, steps: [] },
      { id: '2.5', title: '元件拆分原則', subtitle: '什麼時候該拆元件', timeMin: 7, steps: [] }
    ]
  },

  /* =========================================================
     CH 03 — State 與互動
     ========================================================= */
  {
    id: 3, number: '03', tag: '互動',
    title: 'State 與 useState', subtitle: '讓畫面會動的關鍵',
    lessons: [
      {
        id: '3.1',
        title: '為什麼需要 state',
        subtitle: '畫面要會變、靠 state',
        timeMin: 8,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'state — 元件自己「記住」東西',
            subheading: '靜態畫面 → 會互動的畫面',
            paragraphs: [
              '到目前為止你寫的元件都是**靜態**的 — 給什麼 props 就顯示什麼，不會自己變。',
              '但實際網頁要會動 — 點了按鈕數字加 1、輸入框打字會更新、開關切換顏色...這些都需要元件**記住現在的狀態**。'
            ],
            callout: {
              emoji: '🧠',
              title: 'state 是什麼',
              body: '`state` 就是元件「**現在的記憶**」。它跟一般變數最大的差別是：**state 變了，畫面會跟著重畫**。'
            }
          },
          {
            type: 'readCode',
            label: '反例',
            heading: '為什麼用一般變數不行',
            intro: '先看一個錯誤示範 — 用普通變數記計數會怎樣。',
            fileName: 'broken-counter.jsx',
            code: [
              'function BrokenCounter() {',
              '  let count = 0;  // ← 普通變數',
              '',
              '  const handleClick = () => {',
              '    count = count + 1;',
              '    console.log("現在 count 是", count);',
              '  };',
              '',
              '  return (',
              '    <div>',
              '      <p>數字：{count}</p>',
              '      <button onClick={handleClick}>+1</button>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '一般的 `let` 變數' },
              { line: 5, text: 'console 會印「現在 count 是 1、2、3」 — 變數真的有變' },
              { line: 11, text: '**但畫面永遠是 0** — React 不知道要重新畫' }
            ],
            callout: {
              emoji: '⚠️',
              title: '關鍵問題',
              body: '改普通變數 React 不會發現，畫面不會更新。要用 **state**，React 才會自動重畫。'
            }
          },
          {
            type: 'read',
            label: '解法',
            heading: 'useState — React 的「記憶 hook」',
            subheading: '一行解決動態畫面',
            paragraphs: [
              '`useState` 是 React 提供的**第一個 Hook**，專門用來「在元件裡記東西」。',
              '使用方式：`const [現在的值, 改它的函式] = useState(初始值);`'
            ],
            callout: {
              emoji: '🔑',
              title: 'useState 的兩個朋友',
              body: '第一個（左）：**讀** state 用的；第二個（右）：**改** state 用的。**不能直接改第一個**，一定要透過第二個函式。'
            },
            points: [
              '`useState` 要從 `React` 拿出來：`const { useState } = React;`',
              '回傳的是**陣列** — 慣例用解構接：`const [x, setX] = useState(0)`',
              '改 state **一定**要用 `setX(新值)`，不能直接 `x = ...`',
              '改了之後，React 會**重新呼叫一次元件函式**，畫面就會更新'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '正確的 Counter',
            intro: '同樣的計數器、改用 useState — 畫面就會動了。',
            fileName: 'counter.jsx',
            code: [
              'function Counter() {',
              '  const [count, setCount] = React.useState(0);',
              '',
              '  const handleClick = () => {',
              '    setCount(count + 1);',
              '  };',
              '',
              '  return (',
              '    <div>',
              '      <p>數字：{count}</p>',
              '      <button onClick={handleClick}>+1</button>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '`useState(0)` 宣告一個叫 `count` 的 state，初始值 0' },
              { line: 2, text: '解構：`count` 是現在的值、`setCount` 是改它用的' },
              { line: 5, text: '**不直接改 count**，呼叫 `setCount` 告訴 React' },
              { line: 5, text: 'React 收到通知後，**重新跑一次** Counter 函式 — 畫面更新' },
              { line: 10, text: '`{count}` 自動拿到新值 — 每次按按鈕，數字會跳' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '宣告一個 isOpen state',
            intro: '宣告一個布林 state，初始值是 `false`：',
            template: 'const [____, setIsOpen] = React.useState(false);',
            answer: 'isOpen',
            hint: '左邊放「現在的值」 — 通常名稱跟 set 函式有對應。'
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: '改 state 的正確姿勢',
            question: '在 `Counter` 元件裡，要把 count 加 1，**正確**寫法是？',
            options: [
              { text: 'count = count + 1',
                correct: false,
                feedback: '不對。直接改 count 不會觸發 React 重畫。' },
              { text: 'count++',
                correct: false,
                feedback: '同樣不行。React 看不到。' },
              { text: 'setCount(count + 1)',
                correct: true,
                feedback: '✓ 對。一定要用 setter 函式，React 才會更新畫面。' }
            ]
          },
          {
            type: 'read',
            label: '進階',
            heading: '改 state 是非同步的',
            subheading: '一個常見的坑',
            paragraphs: [
              '呼叫 `setCount(5)` 不是「立刻把 count 變成 5」 — React 會把它**排程**，跑完整段函式才一次更新。',
              '所以這段會踩雷：'
            ],
            callout: {
              emoji: '🚨',
              title: '常見錯誤',
              body: '`setCount(count + 1);`\n`setCount(count + 1);`\n你以為會 +2，其實只 **+1** — 因為兩次都用同一個 count。'
            },
            points: [
              '如果新 state **依賴舊 state**，用函式版：`setCount(prev => prev + 1)`',
              '函式版會拿到「真正最新的值」，連續呼叫才會累加',
              '記住口訣：**「想用舊值算新值，就用函式版」**'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '函式版 setter',
            intro: '比較兩種寫法。',
            fileName: 'setter-fn.jsx',
            code: [
              '// ❌ 用值版，連按兩次只會 +1',
              'const handleDoubleAddWrong = () => {',
              '  setCount(count + 1);',
              '  setCount(count + 1);  // ← 還是用原本的 count',
              '};',
              '',
              '// ✅ 用函式版，連按兩次正確 +2',
              'const handleDoubleAddRight = () => {',
              '  setCount(prev => prev + 1);',
              '  setCount(prev => prev + 1);  // ← 拿到上一個函式更新的值',
              '};'
            ].join('\n'),
            annotations: [
              { line: 3, text: '第一行用的 count 是 0' },
              { line: 4, text: '第二行用的 count 還是 0（同一次函式呼叫裡，count 不變）' },
              { line: 9, text: '`prev` 永遠拿到最新值' },
              { line: 10, text: '所以第二次的 prev 是第一次更新後的 1，結果變 2' }
            ]
          }
        ]
      },

      {
        id: '3.2',
        title: '事件處理',
        subtitle: 'onClick、onChange...',
        timeMin: 9,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'React 的事件 — 跟 HTML 很像、但有幾個差別',
            paragraphs: [
              'HTML 的 `onclick="doSomething()"` 是字串、命名小寫。',
              'React 的 `onClick={doSomething}` 是 JS、命名駝峰 — 而且傳的是**函式本身**，不是字串。'
            ],
            points: [
              'HTML：`onclick="doSomething()"` — 小寫、字串',
              'React：`onClick={doSomething}` — 駝峰、`{ }` 包函式',
              '`onClick={doSomething}` — 傳函式本身，**不要加括號**',
              '`onClick={doSomething()}` — **錯**：這會立刻執行、把回傳值（通常 undefined）當 onClick'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '三種寫法都行',
            intro: 'event handler 寫法很彈性，挑你舒服的。',
            fileName: 'event-handlers.jsx',
            code: [
              'function App() {',
              '  // 1. 先宣告函式，再傳進去（最常見）',
              '  const handleClick1 = () => {',
              '    alert("clicked 1");',
              '  };',
              '',
              '  // 2. 直接在 JSX 裡寫匿名箭頭函式',
              '  return (',
              '    <div>',
              '      <button onClick={handleClick1}>方法 1</button>',
              '',
              '      <button onClick={() => alert("clicked 2")}>方法 2</button>',
              '',
              '      <button onClick={() => {',
              '        console.log("複雜邏輯");',
              '        alert("clicked 3");',
              '      }}>方法 3</button>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '推薦寫法 — 函式抽出來，JSX 乾淨' },
              { line: 10, text: '傳函式名稱、**不加 ()**' },
              { line: 12, text: '簡單事件可以直接寫匿名箭頭函式' },
              { line: 14, text: '複雜邏輯也行，但 JSX 會變難讀，建議抽出來' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '正確綁定 onClick',
            intro: '有一個函式叫 `handleSubmit`，要綁到按鈕的 onClick — 留白要填什麼？',
            template: '<button onClick=____>送出</button>',
            answer: '{handleSubmit}',
            hint: '`{ }` 包函式名稱、**不要加 ()** — 加了會立刻執行。'
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: '抓陷阱',
            question: '下面四個寫法，**哪一個會在畫面載入時就立刻執行**？',
            options: [
              { text: '<button onClick={handleClick}>',
                correct: false,
                feedback: '正確寫法 — 傳函式本身，使用者按了才會跑。' },
              { text: '<button onClick={() => handleClick()}>',
                correct: false,
                feedback: '正確 — 用箭頭函式包起來，按了才跑。' },
              { text: '<button onClick={handleClick()}>',
                correct: true,
                feedback: '✓ 對。`()` 表示立刻執行，畫面一載入就跑。' },
              { text: '<button onClick={() => { handleClick() }}>',
                correct: false,
                feedback: '正確 — 跟第二個一樣，只是多了 `{ }`。' }
            ]
          },
          {
            type: 'read',
            label: 'event 物件',
            heading: '從 event 拿資料',
            subheading: '輸入框、表單一定會用到',
            paragraphs: [
              '所有事件處理函式都會收到一個 `event` 物件，裡面是事件詳情：滑鼠位置、按鍵碼、輸入框內容...',
              '最常用的是 `event.target.value` — 拿輸入框現在的字。'
            ],
            points: [
              '`event.target` — 觸發事件的 DOM 元素',
              '`event.target.value` — 輸入框的值',
              '`event.preventDefault()` — 阻止預設行為（表單送出後跳轉、a 連結...）',
              '`event.key` — 鍵盤事件按了哪個鍵'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '抓輸入框文字',
            intro: '經典 — 輸入框打字、即時顯示在下面。',
            fileName: 'input.jsx',
            code: [
              'function NameInput() {',
              '  const [name, setName] = React.useState("");',
              '',
              '  const handleChange = (event) => {',
              '    setName(event.target.value);',
              '  };',
              '',
              '  return (',
              '    <div>',
              '      <input ',
              '        type="text" ',
              '        value={name} ',
              '        onChange={handleChange} ',
              '        placeholder="輸入名字" ',
              '      />',
              '      <p>你好，{name || "??"}！</p>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: 'state 存目前輸入框內容，初始空字串' },
              { line: 4, text: 'onChange 會在每次字變動時觸發' },
              { line: 5, text: '`event.target.value` 拿到最新的輸入內容、塞進 state' },
              { line: 12, text: '`value={name}` 讓輸入框「綁定」到 state — 這叫**受控元件**' },
              { line: 13, text: '`onChange` 監聽變動' },
              { line: 16, text: '畫面顯示 state — state 一變、畫面就跟著變' }
            ],
            callout: {
              emoji: '🔄',
              title: '受控元件',
              body: '`value` 跟 `onChange` 綁在一起：state 控制 input、input 變動更新 state。**雙向同步**。'
            }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '從 event 拿輸入值',
            intro: '輸入框 onChange 觸發時，要拿到使用者輸入的字，要寫什麼？',
            template: 'const handleChange = (e) => setText(____);',
            answer: 'e.target.value',
            hint: '`event` 是事件物件，`target` 是觸發事件的元素，`value` 是輸入內容。'
          },
          {
            type: 'quiz',
            label: '觀念',
            heading: '受控元件的意義',
            question: '所謂「受控元件（controlled component）」是指？',
            options: [
              { text: 'input 的 value 由 React state 控制、改變透過 onChange 更新 state',
                correct: true,
                feedback: '✓ 對。React 才是真正知道 input 現在是什麼的人。' },
              { text: 'input 完全由瀏覽器處理，React 不管它',
                correct: false,
                feedback: '剛好相反 — 那叫「非受控元件」。' },
              { text: 'input 一定要綁定到使用者帳號才能用',
                correct: false,
                feedback: '跟使用者帳號無關，這是 UI 層的概念。' }
            ]
          }
        ]
      },

      {
        id: '3.3',
        title: '多個 state',
        subtitle: '怎麼管理多個變數',
        timeMin: 7,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: '一個元件可以有很多個 state',
            paragraphs: [
              '剛剛的 Counter 只有一個 state。實際上**一個元件想存幾個 state 就存幾個** — 各自獨立、互不影響。',
              '比如登入表單會有：email、password、isLoading、errorMessage... 每個都是獨立 state。'
            ]
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '登入表單 — 4 個 state',
            intro: '看 4 個 state 怎麼一起管理。',
            fileName: 'login.jsx',
            code: [
              'function LoginForm() {',
              '  const [email, setEmail] = React.useState("");',
              '  const [password, setPassword] = React.useState("");',
              '  const [isLoading, setIsLoading] = React.useState(false);',
              '  const [error, setError] = React.useState("");',
              '',
              '  const handleSubmit = (e) => {',
              '    e.preventDefault();',
              '    setIsLoading(true);',
              '    setError("");',
              '    // ...假裝 API 呼叫',
              '    setTimeout(() => {',
              '      if (email === "test@a.com" && password === "1234") {',
              '        alert("登入成功");',
              '      } else {',
              '        setError("帳密錯誤");',
              '      }',
              '      setIsLoading(false);',
              '    }, 800);',
              '  };',
              '',
              '  return (',
              '    <form onSubmit={handleSubmit}>',
              '      <input value={email} onChange={e => setEmail(e.target.value)} />',
              '      <input type="password" value={password} ',
              '        onChange={e => setPassword(e.target.value)} />',
              '      <button disabled={isLoading}>',
              '        {isLoading ? "登入中..." : "登入"}',
              '      </button>',
              '      {error && <p className="err">{error}</p>}',
              '    </form>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '四個 state — 各自獨立宣告' },
              { line: 8, text: '阻止表單預設「送出後跳轉」' },
              { line: 9, text: '切到 loading' },
              { line: 16, text: '錯誤訊息存進 state — 畫面會顯示' },
              { line: 27, text: 'isLoading 控制按鈕是否能按' },
              { line: 28, text: '按鈕文字也跟著變' },
              { line: 30, text: '`{error && ...}` — 有錯才顯示，沒有就空' }
            ]
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '同時宣告兩個 state',
            intro: '宣告一個 `name` state（初始 `""`）跟一個 `age` state（初始 `0`） — 補完第二行：',
            template: 'const [name, setName] = React.useState("");\nconst [age, ____] = React.useState(0);',
            answer: 'setAge',
            hint: '慣例 — 每個 state 都有對應的 setter，名字是 `set` + 大寫的 state 名。'
          },
          {
            type: 'read',
            label: '進階',
            heading: '什麼時候用一個物件 state',
            paragraphs: [
              '如果很多個 state 都會**一起變**，可以合併成一個物件 state — 但要記得**展開舊值**。',
              '一般情況下：**分開比較好讀**。除非真的有理由合併（例如表單裡有 10 個欄位），不然各分各的。'
            ],
            callout: {
              emoji: '🧷',
              title: '合併物件的關鍵',
              body: '`setUser({ ...user, name: "Tom" })` — `...user` 展開舊的，後面覆蓋 name。**不展開** = 其他屬性會不見。'
            }
          },
          {
            type: 'readCode',
            label: '看範例',
            heading: '物件 state 跟它的小陷阱',
            intro: '注意更新時的 spread。',
            fileName: 'object-state.jsx',
            code: [
              'function UserForm() {',
              '  const [user, setUser] = React.useState({',
              '    name: "",',
              '    email: "",',
              '    age: 0',
              '  });',
              '',
              '  // ❌ 錯誤：只更新 name，其他屬性會不見',
              '  const wrongUpdateName = (newName) => {',
              '    setUser({ name: newName });',
              '  };',
              '',
              '  // ✅ 正確：展開舊值再覆蓋',
              '  const updateName = (newName) => {',
              '    setUser({ ...user, name: newName });',
              '  };',
              '',
              '  // ✅ 更安全：用函式版',
              '  const updateNameSafe = (newName) => {',
              '    setUser(prev => ({ ...prev, name: newName }));',
              '  };',
              '',
              '  return <input onChange={e => updateName(e.target.value)} />;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 10, text: '只塞了 name — email 跟 age 直接被覆蓋成 undefined' },
              { line: 15, text: '`...user` 先展開所有屬性，再用後面的覆蓋 name' },
              { line: 20, text: '函式版 — 不依賴外部 user 變數，更安全' }
            ]
          },
          {
            type: 'quiz',
            label: '檢查',
            heading: '物件 state 的關鍵',
            question: '`user` 是 `{ name: "Sara", age: 28 }`，要把 age 改成 29、name 不變，**正確**寫法是？',
            options: [
              { text: 'setUser({ age: 29 })',
                correct: false,
                feedback: '錯。name 會不見。' },
              { text: 'setUser({ ...user, age: 29 })',
                correct: true,
                feedback: '✓ 對。先展開舊的，再覆蓋 age。' },
              { text: 'user.age = 29',
                correct: false,
                feedback: '錯。直接改 state 不會觸發重畫。' }
            ]
          }
        ]
      },

      { id: '3.4', title: '小作品：待辦清單', subtitle: '組合 state + 事件', timeMin: 12, steps: [] },
      { id: '3.5', title: '小作品：番茄鐘', subtitle: 'setInterval + state', timeMin: 12, steps: [] }
    ]
  },

  /* =========================================================
     CH 04 — 條件渲染與列表
     ========================================================= */
  {
    id: 4, number: '04', tag: '畫面',
    title: '條件渲染與列表', subtitle: 'if 與 map 在 JSX 裡',
    lessons: [
      { id: '4.1', title: '三元運算子渲染', subtitle: 'a ? b : c 在 JSX', timeMin: 6, steps: [] },
      { id: '4.2', title: '短路運算 && 顯示', subtitle: '有資料才顯示', timeMin: 5, steps: [] },
      { id: '4.3', title: 'map 渲染列表', subtitle: '陣列變一堆 <li>', timeMin: 7, steps: [] },
      { id: '4.4', title: 'key 屬性的重要性', subtitle: '為什麼一定要 key', timeMin: 6, steps: [] },
      { id: '4.5', title: '搜尋過濾列表', subtitle: 'filter + map 組合', timeMin: 8, steps: [] }
    ]
  },

  /* =========================================================
     CH 05 — useEffect
     ========================================================= */
  {
    id: 5, number: '05', tag: 'Hooks',
    title: 'useEffect — 副作用', subtitle: '畫完之後要做的事',
    lessons: [
      { id: '5.1', title: '什麼是副作用', subtitle: '為什麼要 useEffect', timeMin: 6, steps: [] },
      { id: '5.2', title: 'useEffect 基本用法', subtitle: '函式 + 依賴陣列', timeMin: 7, steps: [] },
      { id: '5.3', title: '依賴陣列的規矩', subtitle: '空陣列、有值、不寫', timeMin: 7, steps: [] },
      { id: '5.4', title: '清理函式 cleanup', subtitle: 'setInterval、訂閱要清', timeMin: 7, steps: [] },
      { id: '5.5', title: '常見 useEffect bug', subtitle: '無限迴圈跟 stale closure', timeMin: 8, steps: [] }
    ]
  },

  /* =========================================================
     CH 06 — 串 API
     ========================================================= */
  {
    id: 6, number: '06', tag: '資料',
    title: '串 API', subtitle: 'fetch + useEffect',
    lessons: [
      { id: '6.1', title: 'fetch 基本用法', subtitle: '從網路抓資料', timeMin: 6, steps: [] },
      { id: '6.2', title: 'async/await 在 useEffect', subtitle: '常見寫法', timeMin: 6, steps: [] },
      { id: '6.3', title: '載入、錯誤、資料三種狀態', subtitle: '使用者體驗', timeMin: 7, steps: [] },
      { id: '6.4', title: '依輸入變化重抓', subtitle: 'debounce 入門', timeMin: 8, steps: [] },
      { id: '6.5', title: '小作品：天氣查詢', subtitle: '輸入城市看天氣', timeMin: 10, steps: [] }
    ]
  },

  /* =========================================================
     CH 07 — Form 表單
     ========================================================= */
  {
    id: 7, number: '07', tag: '表單',
    title: '表單處理', subtitle: '受控元件、驗證、送出',
    lessons: [
      { id: '7.1', title: '受控 vs 非受控', subtitle: '兩種寫法的差別', timeMin: 6, steps: [] },
      { id: '7.2', title: '多欄位表單', subtitle: '一個 state 還是多個', timeMin: 7, steps: [] },
      { id: '7.3', title: 'select / checkbox / radio', subtitle: '其他 input 元素', timeMin: 7, steps: [] },
      { id: '7.4', title: '即時驗證', subtitle: '錯誤訊息怎麼顯示', timeMin: 8, steps: [] },
      { id: '7.5', title: '送出與重置', subtitle: 'onSubmit 跟清空', timeMin: 6, steps: [] }
    ]
  },

  /* =========================================================
     CH 08 — Context 共享狀態
     ========================================================= */
  {
    id: 8, number: '08', tag: '進階',
    title: 'Context — 跨元件共享', subtitle: 'props drilling 的解法',
    lessons: [
      { id: '8.1', title: 'Props drilling 的痛', subtitle: '為什麼需要 Context', timeMin: 5, steps: [] },
      { id: '8.2', title: 'createContext / Provider', subtitle: '提供共享資料', timeMin: 6, steps: [] },
      { id: '8.3', title: 'useContext 取出來用', subtitle: '在任何子元件讀', timeMin: 5, steps: [] },
      { id: '8.4', title: '主題切換實作', subtitle: 'dark/light mode', timeMin: 8, steps: [] }
    ]
  },

  /* =========================================================
     CH 09 — 自訂 Hook
     ========================================================= */
  {
    id: 9, number: '09', tag: '進階',
    title: '自訂 Hook', subtitle: '把邏輯抽出來重用',
    lessons: [
      { id: '9.1', title: '為什麼需要自訂 Hook', subtitle: '重複邏輯太多', timeMin: 5, steps: [] },
      { id: '9.2', title: '寫一個 useToggle', subtitle: '最簡單的範例', timeMin: 6, steps: [] },
      { id: '9.3', title: 'useLocalStorage', subtitle: 'state + 自動存', timeMin: 8, steps: [] },
      { id: '9.4', title: 'useFetch', subtitle: '把 API 邏輯包起來', timeMin: 9, steps: [] },
      { id: '9.5', title: '命名規則：use 開頭', subtitle: '為什麼一定要 use', timeMin: 3, steps: [] }
    ]
  },

  /* =========================================================
     CH 10 — useRef 與 DOM
     ========================================================= */
  {
    id: 10, number: '10', tag: 'Hooks',
    title: 'useRef — 跳出 React 的世界', subtitle: '操作 DOM、存非 state 的值',
    lessons: [
      { id: '10.1', title: '什麼是 ref', subtitle: '為什麼不用 state', timeMin: 5, steps: [] },
      { id: '10.2', title: 'useRef 操作 DOM', subtitle: '抓 input、捲動位置', timeMin: 6, steps: [] },
      { id: '10.3', title: 'useRef 存任意值', subtitle: '不會觸發重畫', timeMin: 6, steps: [] },
      { id: '10.4', title: '小作品：focus 輸入框', subtitle: '自動 focus', timeMin: 5, steps: [] }
    ]
  },

  /* =========================================================
     CH 11 — 效能優化
     ========================================================= */
  {
    id: 11, number: '11', tag: '效能',
    title: '效能優化入門', subtitle: 'memo、useMemo、useCallback',
    lessons: [
      { id: '11.1', title: '什麼時候要優化', subtitle: '不要過早優化', timeMin: 5, steps: [] },
      { id: '11.2', title: 'React.memo 防止子元件重畫', subtitle: 'shallow compare', timeMin: 7, steps: [] },
      { id: '11.3', title: 'useMemo 快取計算結果', subtitle: '重算很貴的東西', timeMin: 7, steps: [] },
      { id: '11.4', title: 'useCallback 快取函式', subtitle: '搭配 memo 用', timeMin: 7, steps: [] }
    ]
  },

  /* =========================================================
     CH 12 — Router
     ========================================================= */
  {
    id: 12, number: '12', tag: '路由',
    title: 'React Router — 多頁面切換', subtitle: 'SPA 的路由',
    lessons: [
      { id: '12.1', title: 'SPA 是什麼', subtitle: '單頁面應用', timeMin: 5, steps: [] },
      { id: '12.2', title: 'BrowserRouter 安裝', subtitle: 'npm install react-router-dom', timeMin: 5, steps: [] },
      { id: '12.3', title: 'Routes / Route', subtitle: '定義頁面對應', timeMin: 6, steps: [] },
      { id: '12.4', title: 'Link 連結', subtitle: '不刷新換頁', timeMin: 5, steps: [] },
      { id: '12.5', title: '動態路由 :id', subtitle: '帶參數的頁面', timeMin: 7, steps: [] },
      { id: '12.6', title: 'useNavigate 程式碼跳轉', subtitle: '送出後導頁', timeMin: 5, steps: [] }
    ]
  },

  /* =========================================================
     CH 13 — 樣式
     ========================================================= */
  {
    id: 13, number: '13', tag: '樣式',
    title: 'React 的樣式方案', subtitle: 'CSS Module、styled、Tailwind',
    lessons: [
      { id: '13.1', title: '直接 import CSS', subtitle: '最簡單', timeMin: 4, steps: [] },
      { id: '13.2', title: 'CSS Module', subtitle: '局部 scope', timeMin: 6, steps: [] },
      { id: '13.3', title: 'inline style', subtitle: 'style 屬性', timeMin: 4, steps: [] },
      { id: '13.4', title: 'Tailwind CSS', subtitle: '原子 class 寫法', timeMin: 7, steps: [] },
      { id: '13.5', title: 'styled-components', subtitle: 'CSS-in-JS', timeMin: 6, steps: [] }
    ]
  },

  /* =========================================================
     CH 14 — 完整小作品
     ========================================================= */
  {
    id: 14, number: '14', tag: '作品',
    title: '完整作品：個人筆記 App', subtitle: '組合所有學過的東西',
    lessons: [
      { id: '14.1', title: '規劃元件結構', subtitle: '畫元件樹', timeMin: 6, steps: [] },
      { id: '14.2', title: '主畫面 + Sidebar', subtitle: '版面切版', timeMin: 8, steps: [] },
      { id: '14.3', title: '筆記列表（map + key）', subtitle: '左側列出全部', timeMin: 8, steps: [] },
      { id: '14.4', title: '新增筆記', subtitle: 'state + 表單', timeMin: 8, steps: [] },
      { id: '14.5', title: '編輯與刪除', subtitle: 'CRUD 完整流程', timeMin: 10, steps: [] },
      { id: '14.6', title: '存進 localStorage', subtitle: '重整不會消失', timeMin: 8, steps: [] },
      { id: '14.7', title: '搜尋與標籤過濾', subtitle: 'filter 應用', timeMin: 9, steps: [] },
      { id: '14.8', title: '收尾：部署到 GitHub Pages', subtitle: '上線你的作品', timeMin: 10, steps: [] }
    ]
  }
];

// 計算每章節的小節數跟總時數
CHAPTERS.forEach(ch => {
  ch.lessonCount = ch.lessons.length;
  ch.totalMin = ch.lessons.reduce((sum, l) => sum + (l.timeMin || 0), 0);
});

// 計算全站總課數
const TOTAL_LESSONS = CHAPTERS.reduce((sum, ch) => sum + ch.lessonCount, 0);
