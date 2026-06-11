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

      {
        id: '1.4', title: 'Hello React 動手做', subtitle: '把第一個元件畫到畫面', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '從零跑出一個 React App', subheading: 'Vite 一行指令搞定',
            paragraphs: [
              '不用自己設定 webpack、babel 那些痛苦的事 — 用 `Vite` 一行指令就能跑起來。',
              '指令:`npm create vite@latest my-app -- --template react` → `cd my-app` → `npm install` → `npm run dev`。'
            ],
            callout: { emoji: '⚡', title: '為什麼選 Vite', body: '比舊的 Create React App 快 10 倍以上、設定簡單、是現在新專案的標準。' },
            points: [
              '`npm create vite@latest` 開新專案',
              '選 React + JavaScript(或 TypeScript)',
              '`npm install` 裝相依套件',
              '`npm run dev` 啟動,瀏覽器打開 `http://localhost:5173`'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '預設專案的核心檔案', intro: '了解這幾個檔案就懂了。',
            fileName: 'project-structure.txt',
            code: ['my-app/',
              '├── index.html      ← 入口 HTML,有一個 <div id="root">',
              '├── src/',
              '│   ├── main.jsx    ← 把 App 掛到 #root',
              '│   ├── App.jsx     ← 主元件,你開始寫的地方',
              '│   └── App.css',
              '└── package.json'
            ].join('\n'),
            annotations: [
              { line: 2, text: 'HTML 只有一個空的 div,React 會掛上去。' },
              { line: 4, text: '`main.jsx` 是 JS 進入點,呼叫 ReactDOM 把 App 渲染到 #root。' },
              { line: 5, text: '`App.jsx` 是你會花 99% 時間改的檔案。' }
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'App.jsx 的最小內容',
            intro: '改成你自己的 Hello React。', fileName: 'App.jsx',
            code: ['function App() {',
              '  return (',
              '    <div>',
              '      <h1>Hello React 👋</h1>',
              '      <p>我的第一個 React 元件</p>',
              '    </div>',
              '  );',
              '}',
              '',
              'export default App;'
            ].join('\n'),
            annotations: [
              { line: 1, text: '元件就是一個**回傳 JSX 的函式**,名字一定要大寫開頭。' },
              { line: 3, text: '只能 return **一個**根元素 — 多個要包起來。' },
              { line: 10, text: '`export default` 讓其他檔案 import 它。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '元件名稱規則',
            intro: 'React 規定元件名稱**第一個字母必須**?',
            template: 'function ____pp() { ... }', answer: 'A', hint: '大寫開頭才會被當成元件,小寫會被當成 HTML 標籤。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Vite 啟動的指令是?',
            options: [
              { text: '`npm start`', correct: false, feedback: '那是 CRA 的指令。' },
              { text: '`npm run dev`', correct: true, feedback: '答對!Vite 預設啟動指令。' },
              { text: '`npm run vite`', correct: false, feedback: '不是。' },
              { text: '`vite open`', correct: false, feedback: '沒這個指令。' }
            ]
          }
        ]
      },
      {
        id: '1.5', title: 'React 開發者工具', subtitle: 'React DevTools 安裝與用法', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'React DevTools — 寫 React 必備', subheading: '看元件樹、看 props、看 state',
            paragraphs: [
              '瀏覽器內建 DevTools 看得到 HTML/CSS,但**看不到 React 元件層**。**React DevTools** 是 Chrome/Firefox 擴充套件,專門解決這個。',
              '安裝後 DevTools 會多兩個分頁:**Components**(看元件樹、props、state)、**Profiler**(效能分析)。'
            ],
            callout: { emoji: '🔍', title: '安裝', body: 'Chrome:商店搜 "React Developer Tools" 安裝即可。Firefox 也有。安裝完打開 React 網站才會啟用。' },
            points: [
              'Components 分頁看元件樹',
              '點任一元件可以看當下 props 跟 state',
              '可以直接改 state 值測試',
              'Profiler 看哪個元件 re-render 太多'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'Components 分頁能做什麼',
            intro: '常用功能列表。', fileName: 'devtools-features.txt',
            code: ['1. 看元件樹結構 — 像 HTML 樹一樣',
              '2. 點選元件 → 右側看到該元件當下:',
              '   - props 物件',
              '   - state（含 hooks 的值）',
              '   - hooks 列表（useState, useEffect 順序）',
              '3. 直接編輯 state 測試畫面',
              '4. 找出 props 從哪傳來（向上追蹤）',
              '5. 找出元件被誰 render（可看 source 位置）'
            ].join('\n'),
            annotations: [
              { line: 4, text: 'props 像 HTML 的屬性,但物件型態。' },
              { line: 5, text: 'state 是這個元件「記住」的資料。' },
              { line: 7, text: '不重新整理就能改 state 試效果 — 超方便。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'DevTools 分頁',
            intro: 'React DevTools 主要看元件用的分頁名稱是?',
            template: 'C____', answer: 'omponents', hint: '英文 components 的小寫拼法。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'React DevTools **不能**做下面哪件事?',
            options: [
              { text: '看元件樹結構', correct: false, feedback: '核心功能。' },
              { text: '看當下的 props/state', correct: false, feedback: '核心功能。' },
              { text: '直接改 React 原始碼', correct: true, feedback: '答對!DevTools 不能改原始碼,要改要回編輯器。' },
              { text: '即時編輯 state 測試', correct: false, feedback: '可以,超實用。' }
            ]
          }
        ]
      }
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

      {
        id: '2.4', title: '預設 props 與 propTypes', subtitle: '安全網跟文件', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '預設 props — 沒傳就用預設', subheading: '解構 + 預設值',
            paragraphs: [
              '元件可能會被忘了傳某個 prop。**現代寫法**:直接在解構參數時給預設值 — `function Btn({ label = "送出" })`,沒傳就用 `"送出"`。',
              '舊寫法用 `Btn.defaultProps = { ... }`,React 18 後對 function 元件**已不建議**,新專案直接用解構預設值。'
            ],
            callout: { emoji: '🛡️', title: '為什麼要預設', body: '避免某個 prop 是 `undefined` 害你的元件 render 出 `"undefined"` 字串、或讀屬性時 TypeError。' },
            points: [
              '解構參數時加 `= 預設值`',
              '`function X({ a = 1, b = "預設" })`',
              '簡單、不用額外設定'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '預設 prop 寫法對照',
            intro: '解構預設值 vs 舊的 defaultProps。', fileName: 'default-props.jsx',
            code: ['// ✅ 推薦:解構預設值',
              'function Greeting({ name = "訪客", emoji = "👋" }) {',
              '  return <p>{emoji} 嗨, {name}</p>;',
              '}',
              '',
              '// 使用',
              '<Greeting />               // 嗨, 訪客',
              '<Greeting name="Ella" />   // 嗨, Ella',
              '',
              '// ⚠️ 舊寫法(不建議用)',
              'function GreetingOld(props) {',
              '  return <p>嗨, {props.name}</p>;',
              '}',
              'GreetingOld.defaultProps = { name: "訪客" };'
            ].join('\n'),
            annotations: [
              { line: 2, text: '在解構時直接給預設,簡潔。' },
              { line: 11, text: '老寫法,React 警告未來會移除。' }
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: 'propTypes — 老派型別檢查', subheading: '現代用 TypeScript 取代',
            paragraphs: [
              'PropTypes 是 React 早年的型別檢查方案 — 開發時若 prop 型別不對會印警告。',
              '**現代主流用 TypeScript** 寫 `.tsx` 取代,有編譯時檢查、編輯器自動完成,更強大。**舊專案才會看到 PropTypes**。'
            ],
            callout: { emoji: '📋', title: '用 PropTypes 還是 TypeScript?', body: '- 新專案 → **TypeScript**\n- 老專案維護 → 看原本用什麼\n- 只想簡單檢查不想學 TS → PropTypes(但要 `npm i prop-types`)' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '預設值語法',
            intro: '`function Card({ title ____ "未命名" })` 空格填什麼?',
            template: '{ title ____ "未命名" }', answer: '=', hint: 'JS 解構預設值語法。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '現代 React 元件給 prop 預設值最推薦的方式?',
            options: [
              { text: '`Comp.defaultProps = {...}`', correct: false, feedback: '老寫法,函式元件不建議。' },
              { text: '解構時加 `= 預設值`', correct: true, feedback: '答對!最簡潔。' },
              { text: '在元件內用 if 判斷', correct: false, feedback: '能做但繞。' },
              { text: '寫在 JSX 裡 `||`', correct: false, feedback: '能用但不夠乾淨。' }
            ]
          }
        ]
      },
      {
        id: '2.5', title: '元件拆分原則', subtitle: '什麼時候該拆元件', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '什麼時候要把元件拆成更小的', subheading: '三個訊號',
            paragraphs: [
              '一個元件超過 100 行、或同一段 JSX 在好幾個地方重複出現,就該考慮拆。**拆的目標**:每個元件**做一件事、名字一目了然**。',
              '**三個拆元件的訊號**:'
            ],
            callout: { emoji: '✂️', title: '訊號清單', body: '1. **重複** — 同樣的 JSX 寫了 2 次以上 → 抽元件\n2. **太長** — 一個元件 200 行以上 → 拆成數個\n3. **責任太多** — 既管登入又管購物車 → 各自拆' },
            points: [
              '元件要小而專',
              '每個元件名字 = 它做什麼',
              '拆得太碎也不好(每個只有一行 div)',
              '看到「重複」最容易判斷'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '拆元件的前後',
            intro: '把 App 拆成 Header + UserList + Footer。', fileName: 'split.jsx',
            code: ['// ❌ 全部塞 App',
              'function App() {',
              '  return (',
              '    <div>',
              '      <header><h1>會員列表</h1></header>',
              '      <ul>',
              '        {users.map(u => (',
              '          <li key={u.id}>{u.name} ({u.age})</li>',
              '        ))}',
              '      </ul>',
              '      <footer>© 2026</footer>',
              '    </div>',
              '  );',
              '}',
              '',
              '// ✅ 拆開',
              'function App() {',
              '  return (',
              '    <div>',
              '      <Header title="會員列表" />',
              '      <UserList users={users} />',
              '      <Footer />',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '全部混在一起,難維護。' },
              { line: 17, text: '拆成三個各司其職的元件,讀起來像目錄。' }
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: '別過度拆', subheading: '太碎反而難讀',
            paragraphs: [
              '把 `<h1>` 也拆成 `<Heading>` 元件、`<p>` 拆成 `<Paragraph>` 元件 — 過頭了。**規則:有重複、有狀態、有明確職責再拆**。',
              '一個 30 行做一件事的元件 > 五個各 6 行卻要在四個檔案間跳的元件。'
            ],
            callout: { emoji: '🎯', title: '判斷準則', body: '**問自己:這個元件以後會被別人 import 嗎?** — 不會就不用拆。' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個情境**最該**拆元件?',
            options: [
              { text: '一個元件只有 10 行', correct: false, feedback: '夠小不用拆。' },
              { text: '同一段購物車卡片 JSX 在三個頁面重複', correct: true, feedback: '答對!重複就該抽成 `<CartCard>`。' },
              { text: '不喜歡這個元件名字', correct: false, feedback: '改名就好。' },
              { text: '為了顯得專業', correct: false, feedback: '拆元件是為了維護,不是炫技。' }
            ]
          }
        ]
      }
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

      {
        id: '3.4', title: '小作品：待辦清單', subtitle: '組合 state + 事件', timeMin: 12,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Todo 小作品 — 把學過的全部串起來', subheading: 'state + 事件 + map 渲染',
            paragraphs: [
              '這節要做一個完整的待辦清單。功能:**新增** todo、**勾選/取消** 完成、**刪除**。',
              '資料設計:`todos` 是陣列,每個元素是物件 `{ id, text, done }`。`text` 是輸入框現在的字。'
            ],
            callout: { emoji: '🎯', title: '不可變更新原則', body: 'React state 永遠**回傳新陣列**,不要 push/splice 原陣列。用展開運算子 `[...todos, newOne]` 跟 `filter` / `map`。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'TodoList 完整程式碼',
            intro: '70 行做出能用的 Todo。', fileName: 'TodoList.jsx',
            code: ['import { useState } from "react";',
              '',
              'function TodoList() {',
              '  const [todos, setTodos] = useState([]);',
              '  const [text, setText] = useState("");',
              '',
              '  const add = () => {',
              '    if (!text.trim()) return;',
              '    setTodos([...todos, { id: Date.now(), text, done: false }]);',
              '    setText("");',
              '  };',
              '',
              '  const toggle = (id) => {',
              '    setTodos(todos.map(t =>',
              '      t.id === id ? { ...t, done: !t.done } : t',
              '    ));',
              '  };',
              '',
              '  const remove = (id) => {',
              '    setTodos(todos.filter(t => t.id !== id));',
              '  };',
              '',
              '  return (',
              '    <div>',
              '      <input',
              '        value={text}',
              '        onChange={e => setText(e.target.value)}',
              '        onKeyDown={e => e.key === "Enter" && add()}',
              '      />',
              '      <button onClick={add}>新增</button>',
              '      <ul>',
              '        {todos.map(t => (',
              '          <li key={t.id}>',
              '            <input',
              '              type="checkbox"',
              '              checked={t.done}',
              '              onChange={() => toggle(t.id)}',
              '            />',
              '            <span style={{ textDecoration: t.done ? "line-through" : "" }}>',
              '              {t.text}',
              '            </span>',
              '            <button onClick={() => remove(t.id)}>刪</button>',
              '          </li>',
              '        ))}',
              '      </ul>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: 'todos 是清單、text 是輸入框目前字串。' },
              { line: 9, text: '加新 todo:展開舊陣列 + 新物件。用 Date.now() 當 id 簡單夠用。' },
              { line: 14, text: 'toggle:.map 走過每個,符合 id 的回新版本(展開原 + 改 done)。' },
              { line: 20, text: 'remove:.filter 留下不符合 id 的。' },
              { line: 27, text: 'controlled input — value + onChange 一定要成對。' },
              { line: 33, text: '清單渲染要 `key={t.id}`,React 才知道哪個是哪個。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '刪除邏輯',
            intro: '刪除 id = 5 的 todo,要用哪個陣列方法?',
            template: 'todos.____(t => t.id !== 5)', answer: 'filter', hint: '留下不符合條件的。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 toggle 要用 `.map` 不直接改 `todos[i].done = !todos[i].done`?',
            options: [
              { text: '寫起來比較好看', correct: false, feedback: '不是美感問題。' },
              { text: 'React state 必須 immutable,直接改不會觸發重畫', correct: true, feedback: '答對!永遠回新陣列、新物件。' },
              { text: '`.map` 比較快', correct: false, feedback: '不是效能。' },
              { text: '`todos` 是 const', correct: false, feedback: '`const` 不阻止改物件屬性,但 React 還是會誤判沒變。' }
            ]
          }
        ]
      },
      {
        id: '3.5', title: '小作品：番茄鐘', subtitle: 'setInterval + state', timeMin: 12,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '番茄鐘 — 練習計時器', subheading: 'setInterval 跟 state 配合',
            paragraphs: [
              '功能:25 分鐘倒數。按開始計時、按暫停停下、按重置回 25:00。',
              '核心:用 `useState` 存剩餘秒數,用 `setInterval` 每秒減 1。**這節會用一點 `useEffect`**(下一章詳講),先看個樣子。'
            ],
            callout: { emoji: '⏱️', title: '為什麼要 useEffect', body: '`setInterval` 是「副作用」(影響元件外的計時器)。React 用 `useEffect` 來管副作用 — 元件 mount 時開、unmount 時關。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'Pomodoro 完整程式碼',
            intro: '雖然短,涵蓋 useState + useEffect + 條件渲染。', fileName: 'Pomodoro.jsx',
            code: ['import { useState, useEffect } from "react";',
              '',
              'function Pomodoro() {',
              '  const [seconds, setSeconds] = useState(25 * 60);',
              '  const [running, setRunning] = useState(false);',
              '',
              '  useEffect(() => {',
              '    if (!running) return;',
              '    const id = setInterval(() => {',
              '      setSeconds(s => s > 0 ? s - 1 : 0);',
              '    }, 1000);',
              '    return () => clearInterval(id);  // 清理',
              '  }, [running]);',
              '',
              '  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");',
              '  const ss = String(seconds % 60).padStart(2, "0");',
              '',
              '  return (',
              '    <div>',
              '      <h1>{mm}:{ss}</h1>',
              '      <button onClick={() => setRunning(!running)}>',
              '        {running ? "暫停" : "開始"}',
              '      </button>',
              '      <button onClick={() => { setRunning(false); setSeconds(25 * 60); }}>',
              '        重置',
              '      </button>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '初始 25 分 × 60 秒。' },
              { line: 7, text: 'useEffect 在 running 變化時跑 — 開始就建 interval、暫停就清掉。' },
              { line: 10, text: '`setSeconds(s => ...)` 用回呼,避免抓到舊的 seconds(stale closure)。' },
              { line: 12, text: '清理函式 — 元件卸載或 running 變化時關掉舊 interval,**忘了寫就會記憶體洩漏**。' },
              { line: 15, text: '`padStart(2, "0")` 補零變 "05" 樣式。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '清理 setInterval',
            intro: 'useEffect 裡建 setInterval,清理時要呼叫?',
            template: '____(id)', answer: 'clearInterval', hint: '對應的清理函式。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 `setSeconds(s => s - 1)` 而不是 `setSeconds(seconds - 1)`?',
            options: [
              { text: '寫起來短', correct: false, feedback: '不是。' },
              { text: '避免 stale closure — 抓到舊的 seconds 值', correct: true, feedback: '答對!setInterval 的 callback 會「記住」當下的 seconds,用 updater 函式才能拿到最新值。' },
              { text: '可以省略 useEffect 依賴', correct: false, feedback: '另一個面向。' },
              { text: '比較快', correct: false, feedback: '不是效能。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 04 — 條件渲染與列表
     ========================================================= */
  {
    id: 4, number: '04', tag: '畫面',
    title: '條件渲染與列表', subtitle: 'if 與 map 在 JSX 裡',
    lessons: [
      {
        id: '4.1', title: '三元運算子渲染', subtitle: 'a ? b : c 在 JSX', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'JSX 不能用 if,要用三元', subheading: '`{ 條件 ? A : B }`',
            paragraphs: [
              'JSX 大括號裡只接受**運算式**(會回傳值的東西),`if` 是語句不能放。要做條件渲染就用**三元運算子**:`{ ok ? <成功 /> : <失敗 /> }`。',
              '只想顯示或不顯示用 `&&`(下節);兩選一就用三元。'
            ],
            callout: { emoji: '🎯', title: '什麼時候用三元', body: '✅ 兩個之間擇一(登入/未登入、Loading/內容)\n\n❌ 邏輯複雜(多個 if/else) — 改用變數或 early return' },
            points: [
              '`{ 條件 ? A : B }`',
              '兩個分支可以是 JSX 或字串、數字',
              '巢狀三元很難讀,別超過一層'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '三元渲染範例',
            intro: '兩種情境。', fileName: 'ternary.jsx',
            code: ['function Greeting({ user }) {',
              '  return (',
              '    <div>',
              '      {user',
              '        ? <h1>嗨, {user.name}</h1>',
              '        : <h1>請先登入</h1>',
              '      }',
              '    </div>',
              '  );',
              '}',
              '',
              '// 也可以是文字',
              'function Badge({ vip }) {',
              '  return <span>{vip ? "💎 VIP" : "一般"}</span>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '大括號包整段三元。' },
              { line: 5, text: 'truthy 顯示 A、否則顯示 B。' },
              { line: 14, text: '三元裡放字串也行,不一定要 JSX。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '條件渲染',
            intro: '`isLogged` 是 true 顯示 `<Home/>`、false 顯示 `<Login/>`,補完。',
            template: '{isLogged ____ <Home/> : <Login/>}', answer: '?', hint: '三元的問號。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 JSX 大括號不能直接寫 `if`?',
            options: [
              { text: 'JSX 規定不行', correct: false, feedback: '更準確的原因在下面。' },
              { text: '大括號只接運算式,`if` 是語句不會回傳值', correct: true, feedback: '答對!JSX 編譯後變成函式呼叫,要值。' },
              { text: '`if` 太慢', correct: false, feedback: '不是效能。' },
              { text: '可以,只是不建議', correct: false, feedback: '真的不行,會 SyntaxError。' }
            ]
          }
        ]
      },
      {
        id: '4.2', title: '短路運算 && 顯示', subtitle: '有資料才顯示', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '&& — 只在某條件下顯示', subheading: 'condition && <Element/>',
            paragraphs: [
              '`{ ok && <已完成 /> }` — `ok` 是 truthy 才顯示後面那段、否則什麼都不顯示。比三元少寫一邊。',
              '常見場景:**錯誤訊息**、**通知氣泡**、**載入完成才顯示資料**。'
            ],
            callout: { emoji: '⚠️', title: '小坑', body: '`{ count && <div/> }` — `count = 0` 時 React 會印出 `0`!因為 `0 && X` 回 `0`(被 render)。\n\n**解法**:用 `count > 0 && ...` 或 `Boolean(count) && ...`,確保左邊是 boolean。' },
            points: [
              '`{ 條件 && A }`',
              '條件為假就完全不顯示',
              '左邊不是 boolean 會踩坑',
              '想兩選一就用三元'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '正確 vs 錯誤',
            intro: '看 0 的陷阱。', fileName: 'short-circuit.jsx',
            code: ['// ✅ 安全',
              'function Cart({ items }) {',
              '  return (',
              '    <>',
              '      {items.length > 0 && (',
              '        <div>有 {items.length} 個品項</div>',
              '      )}',
              '    </>',
              '  );',
              '}',
              '',
              '// ❌ 陷阱',
              'function Bad({ items }) {',
              '  return (',
              '    <>',
              '      {items.length && <div>...</div>}',
              '      {/* items.length === 0 時畫面會印 "0" */}',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '用 `> 0` 確保是 boolean。' },
              { line: 16, text: '`items.length` 是 0 時被當 falsy,但 0 本身會被 React render 出來。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '安全寫法',
            intro: 'error 字串可能空字串。安全顯示錯誤訊息:',
            template: '{error.length ____ 0 && <p>{error}</p>}', answer: '>', hint: '大於 0 才顯示。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`{ items.length && <div/> }` 在 items 空時會?',
            options: [
              { text: '什麼都不顯示', correct: false, feedback: '會印出 0。' },
              { text: '畫面印出 `0`', correct: true, feedback: '答對!經典陷阱,改用 `> 0`。' },
              { text: '報錯', correct: false, feedback: '不會錯,但行為怪。' },
              { text: '顯示 div', correct: false, feedback: '短路了不會顯示 div。' }
            ]
          }
        ]
      },
      {
        id: '4.3', title: 'map 渲染列表', subtitle: '陣列變一堆 <li>', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '清單渲染 — `.map` 是標準作法', subheading: '陣列每個元素 → 一個 JSX',
            paragraphs: [
              '在 React 渲染清單:**用 `.map` 把陣列每個元素轉成 JSX**,結果就是一個 JSX 陣列,React 會幫你全部畫出來。',
              '寫法:`{ items.map(item => <li>{item.name}</li>) }`。**每個必須有 `key` 屬性**(下節詳講)。'
            ],
            callout: { emoji: '🗺️', title: '為什麼用 map 不用 forEach', body: 'forEach 不回值,map 回新陣列 — React 要的是陣列。' },
            points: [
              '`.map(item => <JSX/>)` 是標準',
              '每個元素加 `key`',
              '想過濾配 `.filter` 再 map',
              '可以鏈式:`.filter(...).map(...)`'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '清單渲染基本',
            intro: '看寫法。', fileName: 'list.jsx',
            code: ['function UserList() {',
              '  const users = [',
              '    { id: 1, name: "Ella" },',
              '    { id: 2, name: "Bob" },',
              '    { id: 3, name: "Cathy" }',
              '  ];',
              '',
              '  return (',
              '    <ul>',
              '      {users.map(u => (',
              '        <li key={u.id}>{u.name}</li>',
              '      ))}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 10, text: '`.map` 回 JSX 陣列。' },
              { line: 11, text: '`key` 要在 map 最外層元素上。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '陣列方法',
            intro: '把陣列轉成 JSX 清單用哪個方法?',
            template: 'items.____(it => <li>{it}</li>)', answer: 'map', hint: '回新陣列的那個。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`forEach` 能用在 React 清單渲染嗎?',
            options: [
              { text: '可以,跟 map 一樣', correct: false, feedback: 'forEach 不回值,沒辦法 render。' },
              { text: '不行,因為它不回傳值', correct: true, feedback: '答對!React 要陣列才能畫,用 map。' },
              { text: '可以但比較慢', correct: false, feedback: '不是效能。' },
              { text: '看 React 版本', correct: false, feedback: '一直都不能。' }
            ]
          }
        ]
      },
      {
        id: '4.4', title: 'key 屬性的重要性', subtitle: '為什麼一定要 key', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'key — 給 React 一個身分證', subheading: '幫它認得清單變化',
            paragraphs: [
              '當清單變化(增刪、排序),React 要決定**哪個元素是新加的、哪個動了**。沒 `key` 它只能用 index 比對,常常猜錯,**動畫消失、輸入框 focus 跑掉、效能下降**。',
              '有了穩定 `key`,React 知道「id=3 的 todo 移到第一位」,而不是「第一個 todo 改變了內容」。'
            ],
            callout: { emoji: '🔑', title: 'key 規則', body: '- **必須唯一**(在同一個 map 裡)\n- **必須穩定**(同一個元素 key 永遠一樣)\n- **避免用 index**(順序變就壞)\n- 用資料的 `id` 是首選' },
            points: [
              '清單渲染一定要 key',
              'key 必須穩定且唯一',
              '`Date.now()`、`Math.random()` **不行** — 每次 render 都不同',
              'index 只在「清單從不變化」時可用'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '好 key vs 壞 key',
            intro: '看差異。', fileName: 'key.jsx',
            code: ['// ✅ 好:用穩定 id',
              '{todos.map(t => (',
              '  <Todo key={t.id} todo={t} />',
              '))}',
              '',
              '// ⚠️ 將就:index(清單不會增刪/排序才行)',
              '{items.map((it, i) => (',
              '  <li key={i}>{it}</li>',
              '))}',
              '',
              '// ❌ 災難:每次 render 不同',
              '{todos.map(t => (',
              '  <Todo key={Math.random()} todo={t} />',
              '))}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '理想 — 每個 todo 永遠是同一個 key。' },
              { line: 7, text: 'index 在「靜態清單」勉強可以,但增刪會亂。' },
              { line: 12, text: '每次 render 都新 key → React 把所有都當新元素,效能爆炸、state 全沒。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '清單 key',
            intro: 'todos 每個有 id,清單渲染的 key 該設為?',
            template: '<li key={____.id}>', answer: 't', hint: '看上面 map 的參數名。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`key={Math.random()}` 為什麼不行?',
            options: [
              { text: '會超出記憶體', correct: false, feedback: '不是記憶體。' },
              { text: '每次 render key 都不同,React 以為全是新元素 → 重畫 + 狀態消失', correct: true, feedback: '答對!key 要穩定。' },
              { text: 'Math.random() 慢', correct: false, feedback: '不是效能。' },
              { text: '只能用整數', correct: false, feedback: '字串也行。' }
            ]
          }
        ]
      },
      {
        id: '4.5', title: '搜尋過濾列表', subtitle: 'filter + map 組合', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '搜尋框 — 用 filter + map', subheading: 'React 寫起來超直覺',
            paragraphs: [
              '想做「邊打邊過濾清單」,就是把:`useState` 存搜尋字串 + 顯示時 `.filter().map()` 過濾後渲染。',
              '不用手動操控 DOM,**state 變就重畫,React 自動處理**。'
            ],
            callout: { emoji: '🔍', title: '小撇步', body: '搜尋字串通常要 `.toLowerCase()` 兩邊都統一,做大小寫不敏感的比對。' }
          },
          {
            type: 'readCode', label: '看範例', heading: '搜尋過濾完整程式碼',
            intro: '40 行做出可用的搜尋。', fileName: 'Search.jsx',
            code: ['import { useState } from "react";',
              '',
              'function Search() {',
              '  const [query, setQuery] = useState("");',
              '  const fruits = ["apple", "banana", "cherry", "date", "elderberry"];',
              '',
              '  const filtered = fruits.filter(f =>',
              '    f.toLowerCase().includes(query.toLowerCase())',
              '  );',
              '',
              '  return (',
              '    <div>',
              '      <input',
              '        placeholder="搜尋水果..."',
              '        value={query}',
              '        onChange={e => setQuery(e.target.value)}',
              '      />',
              '      {filtered.length === 0 ? (',
              '        <p>沒有結果</p>',
              '      ) : (',
              '        <ul>',
              '          {filtered.map(f => (',
              '            <li key={f}>{f}</li>',
              '          ))}',
              '        </ul>',
              '      )}',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: '在 render 裡直接 filter — query 一變整個重畫,filter 重跑。' },
              { line: 8, text: '兩邊都 toLowerCase,大小寫不敏感。' },
              { line: 18, text: '空結果也要處理,使用者體驗才完整。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '大小寫不敏感比對',
            intro: '`text.includes(q)` 想做大小寫不敏感,兩邊都要先?',
            template: 'text.____()', answer: 'toLowerCase', hint: '統一變小寫。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '在 React 做即時過濾,主要邏輯放在哪?',
            options: [
              { text: 'onChange 裡手動操作 DOM', correct: false, feedback: '那是 vanilla 寫法。' },
              { text: '元件 render 函式裡用 filter 過濾陣列', correct: true, feedback: '答對!state 變,render 重跑,filter 重做。' },
              { text: 'useEffect 裡', correct: false, feedback: '不必,純計算不用 effect。' },
              { text: '寫進 CSS', correct: false, feedback: '不是。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 05 — useEffect
     ========================================================= */
  {
    id: 5, number: '05', tag: 'Hooks',
    title: 'useEffect — 副作用', subtitle: '畫完之後要做的事',
    lessons: [
      {
        id: '5.1', title: '什麼是副作用', subtitle: '為什麼要 useEffect', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '副作用 — 元件外的影響', subheading: '純 render 之外的事',
            paragraphs: [
              '函式元件理想狀態是「**純函式**」 — 給 props/state,回 JSX,不影響外面。但實際上常常需要做這些事:**發 API**、**改 document.title**、**設 setTimeout**、**訂閱事件**。',
              '這些「對外界產生影響」的操作就是**副作用(side effect)**。**直接寫在元件函式裡不行**,每次 render 都會跑、會混亂。**用 `useEffect` 包起來**。'
            ],
            callout: { emoji: '🌊', title: '為什麼不能直接寫', body: '元件函式可能一秒被呼叫好幾次(state 變、props 變都會重 render)。直接寫 `fetch` 在裡面 → 一秒打 10 次 API,而且還不知道什麼時候停。' },
            points: [
              '副作用 = 影響元件外的事',
              '常見:fetch、setTimeout、subscribe、改 title',
              '直接寫元件裡會反覆執行',
              '用 useEffect 控制何時跑'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '副作用例子',
            intro: '哪些算副作用。', fileName: 'side-effects.jsx',
            code: ['// ❌ 直接寫在元件 — 每次 render 都跑',
              'function Bad() {',
              '  fetch("/api/data");          // 副作用',
              '  document.title = "新標題";   // 副作用',
              '  return <div>...</div>;',
              '}',
              '',
              '// ✅ 用 useEffect 控制',
              'function Good() {',
              '  useEffect(() => {',
              '    fetch("/api/data");',
              '    document.title = "新標題";',
              '  }, []);  // 空陣列 = 只在 mount 跑一次',
              '  return <div>...</div>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '元件 render 觸發 fetch、fetch 完更新 state、state 變又重 render → 無限迴圈。' },
              { line: 10, text: 'useEffect 把副作用包起來,React 控制何時跑。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '副作用 Hook',
            intro: '在 React 函式元件處理副作用用哪個 Hook?',
            template: 'use____', answer: 'Effect', hint: '名字就叫這個。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個**不是**副作用?',
            options: [
              { text: '計算 `a + b`', correct: true, feedback: '答對!純計算沒影響外界。' },
              { text: '`fetch("/api")`', correct: false, feedback: '是副作用。' },
              { text: '`document.title = "x"`', correct: false, feedback: '是副作用。' },
              { text: '`localStorage.setItem(...)`', correct: false, feedback: '是副作用。' }
            ]
          }
        ]
      },
      {
        id: '5.2', title: 'useEffect 基本用法', subtitle: '函式 + 依賴陣列', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useEffect 的兩個參數', subheading: '函式 + 依賴陣列',
            paragraphs: [
              '寫法:`useEffect(() => { 副作用 }, [依賴])`。',
              '**第一個參數**:要跑的函式(副作用)。',
              '**第二個參數**:依賴陣列 — 列出「**哪些東西變了要重跑**」。'
            ],
            callout: { emoji: '⏰', title: '何時觸發', body: '`useEffect` 在 React **render 之後**才跑(不會擋畫面)。每次 render 後 React 比對依賴陣列,有變才重跑函式。' },
            points: [
              '兩個參數:函式 + 依賴陣列',
              'render 後才跑',
              '依賴變才重跑',
              '依賴陣列**規則嚴格**,下節詳講'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'useEffect 三種寫法',
            intro: '看依賴陣列差別。', fileName: 'useEffect.jsx',
            code: ['import { useState, useEffect } from "react";',
              '',
              'function Demo({ id }) {',
              '  const [data, setData] = useState(null);',
              '',
              '  // 只在 mount 跑一次',
              '  useEffect(() => {',
              '    console.log("mounted");',
              '  }, []);',
              '',
              '  // id 變才重跑',
              '  useEffect(() => {',
              '    fetch(`/api/users/${id}`)',
              '      .then(r => r.json())',
              '      .then(setData);',
              '  }, [id]);',
              '',
              '  // 每次 render 後都跑(很少用)',
              '  useEffect(() => {',
              '    console.log("rendered");',
              '  });',
              '',
              '  return <div>{data?.name}</div>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 9, text: '空陣列 — 只在元件第一次出現時跑一次。' },
              { line: 16, text: '`[id]` — id 變才重跑,常用於「依參數抓資料」。' },
              { line: 21, text: '完全省略 — 每次 render 都跑(通常不是你要的)。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'mount 一次',
            intro: '只想在元件第一次出現時跑一次,依賴陣列要寫?',
            template: 'useEffect(() => {...}, ____)', answer: '[]', hint: '空陣列。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'useEffect **不寫**第二個參數會?',
            options: [
              { text: '報錯', correct: false, feedback: '合法。' },
              { text: '只跑一次', correct: false, feedback: '那是空陣列。' },
              { text: '每次 render 都跑', correct: true, feedback: '答對!通常不是你要的。' },
              { text: '從不跑', correct: false, feedback: '會跑。' }
            ]
          }
        ]
      },
      {
        id: '5.3', title: '依賴陣列的規矩', subtitle: '空陣列、有值、不寫', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '依賴陣列三種寫法的差別', subheading: '寫錯會出 bug',
            paragraphs: [
              '依賴陣列三種:',
              '- `[]`(空)— **只 mount 跑一次**,後面不再跑',
              '- `[a, b]`(有東西)— a 或 b 變才重跑',
              '- 不寫 — **每次 render 都跑**'
            ],
            callout: { emoji: '⚠️', title: '黃金規則', body: '**effect 裡用到的所有 state/props,都要列進依賴陣列**。漏寫 = stale closure(抓到舊值)、過多 = 重跑太頻繁。\n\nReact ESLint 規則 `exhaustive-deps` 會幫你檢查。' },
            points: [
              'effect 內用到的外部變數都要進依賴',
              '漏依賴 → stale closure',
              '多依賴 → 多餘 effect',
              '裝 ESLint plugin 幫忙檢查'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '依賴漏寫的問題',
            intro: '經典 bug。', fileName: 'deps-bug.jsx',
            code: ['function Bug({ userId }) {',
              '  const [user, setUser] = useState(null);',
              '',
              '  // ❌ 漏寫 userId',
              '  useEffect(() => {',
              '    fetch(`/api/users/${userId}`)',
              '      .then(r => r.json())',
              '      .then(setUser);',
              '  }, []);',
              '  // 結果:換 userId 不會重抓,永遠是第一個 user',
              '',
              '  // ✅ 正確',
              '  useEffect(() => {',
              '    fetch(`/api/users/${userId}`)',
              '      .then(r => r.json())',
              '      .then(setUser);',
              '  }, [userId]);',
              '',
              '  return <div>{user?.name}</div>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '空陣列 + 用了 userId → 換 userId effect 不重跑。' },
              { line: 17, text: '正確把 userId 列進依賴。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '依賴陣列',
            intro: 'effect 內用到 `count`,依賴陣列該怎麼寫?',
            template: 'useEffect(() => {... count ...}, ____)', answer: '[count]', hint: '把用到的變數放陣列。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '依賴陣列漏寫某個 state,最常見問題?',
            options: [
              { text: 'effect 完全不跑', correct: false, feedback: '會跑,但抓到舊值。' },
              { text: 'stale closure — 抓到舊值,改了不更新', correct: true, feedback: '答對!經典 bug。' },
              { text: '報錯', correct: false, feedback: '只是 lint 警告。' },
              { text: 'effect 跑太頻繁', correct: false, feedback: '是反過來。' }
            ]
          }
        ]
      },
      {
        id: '5.4', title: '清理函式 cleanup', subtitle: 'setInterval、訂閱要清', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'cleanup — 收尾的小幫手', subheading: 'effect 回傳一個函式',
            paragraphs: [
              '當 effect 裡開了 `setInterval`、訂閱事件、建立 WebSocket,**結束時要關掉** — 不然會洩漏、會重複觸發。',
              '寫法:`useEffect` 函式裡 **return 一個函式**,這個函式會在 **下次 effect 跑之前、元件 unmount 時**被呼叫,做清理用。'
            ],
            callout: { emoji: '🧹', title: 'cleanup 什麼時候跑', body: '1. 依賴變了 → 先跑舊 cleanup,再跑新 effect\n2. 元件 unmount → 跑 cleanup' },
            points: [
              'return 函式 = cleanup',
              'setInterval / setTimeout 要清',
              'addEventListener 要 remove',
              'subscribe / fetch abort 要取消'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '常見 cleanup',
            intro: '兩個常見例子。', fileName: 'cleanup.jsx',
            code: ['// 1. 計時器',
              'useEffect(() => {',
              '  const id = setInterval(() => {',
              '    setCount(c => c + 1);',
              '  }, 1000);',
              '  return () => clearInterval(id);  // ← cleanup',
              '}, []);',
              '',
              '// 2. 事件',
              'useEffect(() => {',
              '  const handler = (e) => console.log(e.key);',
              '  window.addEventListener("keydown", handler);',
              '  return () => window.removeEventListener("keydown", handler);',
              '}, []);',
              '',
              '// 3. fetch 取消',
              'useEffect(() => {',
              '  const ctrl = new AbortController();',
              '  fetch(url, { signal: ctrl.signal })',
              '    .then(r => r.json())',
              '    .then(setData)',
              '    .catch(err => { if (err.name !== "AbortError") throw err; });',
              '  return () => ctrl.abort();',
              '}, [url]);'
            ].join('\n'),
            annotations: [
              { line: 6, text: '不清 → 元件卸載後 interval 還在跑,記憶體洩漏。' },
              { line: 13, text: '事件 listener 一定要 remove。' },
              { line: 23, text: 'url 變時取消舊 fetch,避免「舊回應晚到蓋掉新資料」。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '清掉 interval',
            intro: 'effect 裡建了 setInterval,cleanup 函式要呼叫?',
            template: 'return () => ____(id)', answer: 'clearInterval', hint: '對應的清理函式。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`useEffect` 的 cleanup 函式什麼時候會被叫?',
            options: [
              { text: '只在元件 unmount 時', correct: false, feedback: '還有一個時機。' },
              { text: '依賴變化 → 跑舊 cleanup,以及 unmount', correct: true, feedback: '答對!兩個時機。' },
              { text: '每次 render 後', correct: false, feedback: '不對。' },
              { text: '元件 mount 時', correct: false, feedback: '反了。' }
            ]
          }
        ]
      },
      {
        id: '5.5', title: '常見 useEffect bug', subtitle: '無限迴圈跟 stale closure', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useEffect 兩大經典坑', subheading: '新手必踩',
            paragraphs: [
              '**坑 1:無限迴圈** — effect 裡 setState、且該 state 在依賴裡。改了 state → 重 render → effect 再跑 → 再 setState → 重 render → ... 永遠停不下來。',
              '**坑 2:stale closure** — effect/callback 抓到「**當時**的 state」,後來改了不知道。常發生在 setInterval 裡。'
            ],
            callout: { emoji: '🪤', title: '解法總覽', body: '- **無限迴圈**:把那個 state 移出依賴(用 ref)、或用 updater 函式 `setX(prev => ...)` 並把 X 移出依賴\n- **stale closure**:用 updater 函式,或把需要的值列進依賴' },
            points: [
              '無限迴圈:setState + 自己當依賴',
              'stale closure:依賴漏寫',
              '`setX(prev => prev + 1)` 救兩種',
              'ESLint 警告認真看'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '無限迴圈範例',
            intro: '看 bug 跟解法。', fileName: 'infinite.jsx',
            code: ['// ❌ 無限迴圈',
              'function Bad() {',
              '  const [count, setCount] = useState(0);',
              '  useEffect(() => {',
              '    setCount(count + 1);  // setState 觸發 re-render → effect 再跑',
              '  }, [count]);',
              '  return <div>{count}</div>;',
              '}',
              '',
              '// ✅ 用 updater 函式 + 移出依賴',
              'function Good() {',
              '  const [count, setCount] = useState(0);',
              '  useEffect(() => {',
              '    const id = setInterval(() => {',
              '      setCount(prev => prev + 1);  // 不用讀外面 count',
              '    }, 1000);',
              '    return () => clearInterval(id);',
              '  }, []);  // 依賴空,effect 只跑一次',
              '  return <div>{count}</div>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '改 count → 觸發 re-render → effect 因依賴變化又跑 → 又改 count → ...' },
              { line: 15, text: '`prev => prev + 1` 不用讀外面 count。' },
              { line: 18, text: '依賴空也安全 — 因為內部不依賴外部變化的 count。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '避免 stale closure',
            intro: '`setCount(count + 1)` 改成不會抓舊值的寫法:',
            template: 'setCount(____ => prev + 1)', answer: 'prev', hint: 'updater 函式參數名隨意,習慣叫 prev。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 `setCount(prev => prev + 1)` 比 `setCount(count + 1)` 安全?',
            options: [
              { text: '寫起來短', correct: false, feedback: '其實差不多。' },
              { text: '不依賴外面 count,可省依賴、避免 stale closure', correct: true, feedback: '答對!尤其在 setInterval 裡很重要。' },
              { text: '比較快', correct: false, feedback: '不是效能。' },
              { text: '是規定', correct: false, feedback: '兩種都能用,只是有風險差別。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 06 — 串 API
     ========================================================= */
  {
    id: 6, number: '06', tag: '資料',
    title: '串 API', subtitle: 'fetch + useEffect',
    lessons: [
      {
        id: '6.1', title: 'fetch 基本用法', subtitle: '從網路抓資料', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'React 怎麼抓資料', subheading: 'fetch + useEffect + useState',
            paragraphs: [
              'React **不內建**資料層,要自己用 `fetch`(或 axios、SWR、TanStack Query)抓。最基本的模式:`useEffect` 裡 fetch、抓到的存進 `useState`。',
              '`fetch` 是瀏覽器內建的、回 Promise。配 React 一定要包在 `useEffect`,不能直接寫在元件函式裡(會無限觸發)。'
            ],
            callout: { emoji: '🌐', title: '抓資料三步驟', body: '1. 用 useState 預備好 `data`(初始 null 或 [])\n2. 用 useEffect 裡 fetch\n3. 拿到資料 setState' },
            points: [
              'fetch 寫在 useEffect 裡',
              '空依賴陣列 = 載入一次',
              '記得 .json() 解析',
              '記得處理錯誤'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '最基本的資料抓取',
            intro: '看完整流程。', fileName: 'BasicFetch.jsx',
            code: ['import { useState, useEffect } from "react";',
              '',
              'function UserList() {',
              '  const [users, setUsers] = useState([]);',
              '',
              '  useEffect(() => {',
              '    fetch("https://jsonplaceholder.typicode.com/users")',
              '      .then(res => res.json())',
              '      .then(data => setUsers(data));',
              '  }, []);',
              '',
              '  return (',
              '    <ul>',
              '      {users.map(u => (',
              '        <li key={u.id}>{u.name}</li>',
              '      ))}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '空陣列初始 — 還沒抓到就是空。' },
              { line: 6, text: 'useEffect 一定要,直接寫元件裡會無限 fetch。' },
              { line: 10, text: '空依賴 → mount 跑一次。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '空依賴',
            intro: '只想在 mount 時抓一次,useEffect 第二參數寫?',
            template: 'useEffect(() => {...}, ____)', answer: '[]', hint: '空陣列。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'fetch 直接寫在元件函式(不包 useEffect)會?',
            options: [
              { text: '正常運作', correct: false, feedback: '會出大問題。' },
              { text: '無限 fetch,因為 setState 觸發 re-render → 再 fetch', correct: true, feedback: '答對!所以一定要 useEffect。' },
              { text: '什麼都不會發生', correct: false, feedback: '會打 API。' },
              { text: '報錯', correct: false, feedback: '不會錯,但會無限。' }
            ]
          }
        ]
      },
      {
        id: '6.2', title: 'async/await 在 useEffect', subtitle: '常見寫法', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useEffect 不能直接 async', subheading: '要包一層內部函式',
            paragraphs: [
              '**`useEffect(async () => {...})` 不行!** useEffect 的函式要回傳 cleanup(undefined) 或 cleanup 函式,但 async 函式永遠回 Promise — 跟 cleanup 規約衝突。',
              '解法:**在 effect 內部宣告 async 函式再呼叫**。'
            ],
            callout: { emoji: '🔁', title: '寫法樣板', body: '```\nuseEffect(() => {\n  const load = async () => {\n    const res = await fetch(...);\n    setData(await res.json());\n  };\n  load();\n}, []);\n```' },
            points: [
              'useEffect 函式不可 async',
              '內部定義 async function 再呼叫',
              '錯誤用 try/catch',
              'async 寫起來比 .then 漂亮'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'async 版資料抓取',
            intro: '比 .then 易讀。', fileName: 'AsyncFetch.jsx',
            code: ['import { useState, useEffect } from "react";',
              '',
              'function Posts({ userId }) {',
              '  const [posts, setPosts] = useState([]);',
              '',
              '  useEffect(() => {',
              '    const load = async () => {',
              '      try {',
              '        const res = await fetch(`/api/users/${userId}/posts`);',
              '        if (!res.ok) throw new Error("HTTP " + res.status);',
              '        const data = await res.json();',
              '        setPosts(data);',
              '      } catch (err) {',
              '        console.error(err);',
              '      }',
              '    };',
              '    load();',
              '  }, [userId]);',
              '',
              '  return (',
              '    <ul>',
              '      {posts.map(p => <li key={p.id}>{p.title}</li>)}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: '內部 async function。' },
              { line: 10, text: 'fetch 4xx/5xx 不會 reject,要自己判斷。' },
              { line: 17, text: '呼叫它。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'try/catch',
            intro: 'async 的錯誤處理用什麼?',
            template: '____ {...} catch (err) {...}', answer: 'try', hint: '錯誤處理區塊。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 `useEffect(async () => {})` 不行?',
            options: [
              { text: 'async 函式回 Promise,跟 cleanup 規約衝突', correct: true, feedback: '答對!React 警告會告訴你。' },
              { text: 'await 不能用', correct: false, feedback: '能用,要包一層。' },
              { text: '比較慢', correct: false, feedback: '不是效能。' },
              { text: 'React 規定', correct: false, feedback: '原因在 cleanup 規約。' }
            ]
          }
        ]
      },
      {
        id: '6.3', title: '載入、錯誤、資料三種狀態', subtitle: '使用者體驗', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '三狀態:loading / error / data', subheading: '完整體驗',
            paragraphs: [
              '抓資料 API 不只「資料來了」一種狀態。**完整體驗要處理三種**:**載入中**(顯示 Spinner / Skeleton)、**錯誤**(顯示錯誤訊息 + 重試)、**有資料**(顯示內容)。',
              '常見錯誤:只有 `data` state,沒顯示載入或錯誤,使用者看到空白還以為壞掉。'
            ],
            callout: { emoji: '🎭', title: '三 state 樣板', body: '```\nconst [data, setData] = useState(null);\nconst [loading, setLoading] = useState(false);\nconst [error, setError] = useState(null);\n```\n或用 reducer 把三個合一。' },
            points: [
              'loading:Spinner / Skeleton',
              'error:錯誤訊息 + 重試按鈕',
              'data:正常顯示',
              '別忘了空清單也要處理(`data.length === 0`)'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '完整三狀態',
            intro: '一段標準寫法。', fileName: 'WithStates.jsx',
            code: ['function Users() {',
              '  const [users, setUsers] = useState([]);',
              '  const [loading, setLoading] = useState(true);',
              '  const [error, setError] = useState(null);',
              '',
              '  useEffect(() => {',
              '    const load = async () => {',
              '      try {',
              '        setLoading(true);',
              '        setError(null);',
              '        const res = await fetch("/api/users");',
              '        if (!res.ok) throw new Error("讀取失敗");',
              '        setUsers(await res.json());',
              '      } catch (err) {',
              '        setError(err.message);',
              '      } finally {',
              '        setLoading(false);',
              '      }',
              '    };',
              '    load();',
              '  }, []);',
              '',
              '  if (loading) return <p>讀取中...</p>;',
              '  if (error) return <p>錯了:{error}</p>;',
              '  if (users.length === 0) return <p>沒有資料</p>;',
              '',
              '  return (',
              '    <ul>',
              '      {users.map(u => <li key={u.id}>{u.name}</li>)}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 16, text: 'finally 確保不管成敗都關 loading。' },
              { line: 23, text: 'early return — 每個情境一個畫面。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '關 loading',
            intro: '不管 fetch 成敗都要關 loading,放哪?',
            template: 'try {...} catch {...} ____ { setLoading(false); }', answer: 'finally', hint: 'JS 的「總是執行」區塊。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '只用一個 `data` state、不處理 loading/error,結果是?',
            options: [
              { text: '使用者體驗差 — 載入時看空白、出錯不知道', correct: true, feedback: '答對!三狀態是完整體驗的基本。' },
              { text: '會跑得比較快', correct: false, feedback: '無關。' },
              { text: '會壞掉', correct: false, feedback: '不會壞,只是體驗差。' },
              { text: '正常', correct: false, feedback: '差體驗。' }
            ]
          }
        ]
      },
      {
        id: '6.4', title: '依輸入變化重抓', subtitle: 'debounce 入門', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '輸入框打字 → 抓 API', subheading: '不要每打一個字就打 API',
            paragraphs: [
              '搜尋框用 React 寫起來很容易:`query` 變 → useEffect 重跑 → fetch。但**每打一個字就打一次 API** 太浪費。',
              '**Debounce** = **等使用者停手 N 毫秒**才打 API。常用 300~500ms。'
            ],
            callout: { emoji: '⏱️', title: 'debounce 概念', body: '使用者打了 "react",中間每打一字都重新計時 300ms。最後停手後 300ms 才真的打 API,只打一次。' },
            points: [
              'query 進依賴 → 自動重抓',
              '每打字觸發太頻繁',
              '解法 1:setTimeout + cleanup',
              '解法 2:用 useDebounce 自訂 hook 包起來'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'debounce 寫法',
            intro: '300ms 後才打。', fileName: 'Search.jsx',
            code: ['function Search() {',
              '  const [query, setQuery] = useState("");',
              '  const [results, setResults] = useState([]);',
              '',
              '  useEffect(() => {',
              '    if (!query) {',
              '      setResults([]);',
              '      return;',
              '    }',
              '',
              '    const id = setTimeout(async () => {',
              '      const res = await fetch(`/api/search?q=${query}`);',
              '      setResults(await res.json());',
              '    }, 300);',
              '',
              '    return () => clearTimeout(id);  // query 一變就清掉舊的',
              '  }, [query]);',
              '',
              '  return (',
              '    <>',
              '      <input value={query} onChange={e => setQuery(e.target.value)} />',
              '      <ul>{results.map(r => <li key={r.id}>{r.name}</li>)}</ul>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 11, text: '排定 300ms 後 fetch。' },
              { line: 16, text: 'cleanup 把舊的 timeout 清掉 — query 一變,舊的就還沒到時就被取消。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'debounce 關鍵',
            intro: 'debounce 的核心:cleanup 裡呼叫?',
            template: '____(id)', answer: 'clearTimeout', hint: '取消 setTimeout。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'debounce 解決的主要問題?',
            options: [
              { text: 'state 改變太快', correct: false, feedback: '不是。' },
              { text: '使用者連續輸入造成大量 API 呼叫', correct: true, feedback: '答對!省流量、省 server。' },
              { text: '元件 re-render', correct: false, feedback: '不是 re-render 問題。' },
              { text: 'fetch 太慢', correct: false, feedback: '不是速度。' }
            ]
          }
        ]
      },
      {
        id: '6.5', title: '小作品：天氣查詢', subtitle: '輸入城市看天氣', timeMin: 10,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '天氣查詢小作品', subheading: '把三狀態 + debounce 串起來',
            paragraphs: [
              '功能:輸入城市名 → 自動查詢 → 顯示溫度、天氣描述。**整合 6.1~6.4 學的所有東西**。',
              '用 OpenWeatherMap API(免費註冊拿 API key)或 wttr.in(完全免費、不用 key)。'
            ],
            callout: { emoji: '⛅', title: '免 API key 方案', body: 'wttr.in 是免費天氣 API:`https://wttr.in/Taipei?format=j1` 回 JSON。範例直接抄就能跑。' }
          },
          {
            type: 'readCode', label: '看範例', heading: '完整 Weather 元件',
            intro: '可以直接用。', fileName: 'Weather.jsx',
            code: ['import { useState, useEffect } from "react";',
              '',
              'function Weather() {',
              '  const [city, setCity] = useState("Taipei");',
              '  const [data, setData] = useState(null);',
              '  const [loading, setLoading] = useState(false);',
              '  const [error, setError] = useState(null);',
              '',
              '  useEffect(() => {',
              '    if (!city.trim()) return;',
              '    const ctrl = new AbortController();',
              '',
              '    const id = setTimeout(async () => {',
              '      try {',
              '        setLoading(true);',
              '        setError(null);',
              '        const res = await fetch(',
              '          `https://wttr.in/${city}?format=j1`,',
              '          { signal: ctrl.signal }',
              '        );',
              '        if (!res.ok) throw new Error("找不到城市");',
              '        setData(await res.json());',
              '      } catch (err) {',
              '        if (err.name !== "AbortError") setError(err.message);',
              '      } finally {',
              '        setLoading(false);',
              '      }',
              '    }, 500);',
              '',
              '    return () => {',
              '      clearTimeout(id);',
              '      ctrl.abort();',
              '    };',
              '  }, [city]);',
              '',
              '  return (',
              '    <div>',
              '      <input',
              '        value={city}',
              '        onChange={e => setCity(e.target.value)}',
              '        placeholder="城市..."',
              '      />',
              '      {loading && <p>查詢中...</p>}',
              '      {error && <p>❌ {error}</p>}',
              '      {data && (',
              '        <div>',
              '          <h2>{data.nearest_area[0].areaName[0].value}</h2>',
              '          <p>{data.current_condition[0].temp_C}°C</p>',
              '          <p>{data.current_condition[0].weatherDesc[0].value}</p>',
              '        </div>',
              '      )}',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 11, text: 'AbortController 取消舊請求。' },
              { line: 13, text: 'debounce 500ms。' },
              { line: 30, text: 'cleanup 雙清 — clearTimeout + abort 同時做。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '雙重清理',
            intro: 'cleanup 既要清 timeout、又要 abort fetch,呼叫順序通常?',
            template: '() => { clearTimeout(id); ____.abort(); }', answer: 'ctrl', hint: 'AbortController 的變數名。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '這個天氣元件用了多少 Hook?',
            options: [
              { text: '只有 useState', correct: false, feedback: '還有 useEffect。' },
              { text: '4 個 useState + 1 個 useEffect', correct: true, feedback: '答對!典型資料抓取元件的結構。' },
              { text: '5 個 useEffect', correct: false, feedback: '只一個。' },
              { text: '完全沒用 Hook', correct: false, feedback: '用了很多。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 07 — Form 表單
     ========================================================= */
  {
    id: 7, number: '07', tag: '表單',
    title: '表單處理', subtitle: '受控元件、驗證、送出',
    lessons: [
      {
        id: '7.1', title: '受控 vs 非受控', subtitle: '兩種寫法的差別', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種 input 寫法', subheading: 'controlled vs uncontrolled',
            paragraphs: [
              '**受控(controlled)**:`value` 跟 `onChange` 都綁 React state。**state 是唯一資料來源**。',
              '**非受控(uncontrolled)**:不綁 value、用 `useRef` 拿值。**DOM 自己管狀態**。',
              'React 官方推薦 **controlled**,因為值跟 state 同步、好驗證、好控制。'
            ],
            callout: { emoji: '🎮', title: '什麼時候用 uncontrolled', body: '- file input(`<input type="file">`)只能 uncontrolled\n- 寫第三方表單庫(react-hook-form)\n- 純展示用、不需操作' },
            points: [
              'controlled = value + onChange + state',
              'uncontrolled = ref + 不綁 value',
              '官方推薦 controlled',
              'file input 例外'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '兩種寫法對照',
            intro: '同件事兩種寫法。', fileName: 'controlled-vs-not.jsx',
            code: ['// ✅ 受控 — 推薦',
              'function Controlled() {',
              '  const [name, setName] = useState("");',
              '  return (',
              '    <input',
              '      value={name}',
              '      onChange={e => setName(e.target.value)}',
              '    />',
              '  );',
              '}',
              '',
              '// 非受控 — 偶爾用',
              'function Uncontrolled() {',
              '  const ref = useRef(null);',
              '  const submit = () => {',
              '    console.log(ref.current.value);  // 拿值',
              '  };',
              '  return (',
              '    <>',
              '      <input ref={ref} />',
              '      <button onClick={submit}>送出</button>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: 'value 跟 state 綁定 — state 才是真相。' },
              { line: 16, text: 'uncontrolled 要拿值才呼叫 ref.current.value。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'controlled 兩要件',
            intro: 'controlled input 一定要綁定哪兩個屬性?',
            template: 'value 跟 ____', answer: 'onChange', hint: '處理改變的事件。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`<input value={name} />` 但**沒寫 onChange** 會?',
            options: [
              { text: '正常運作', correct: false, feedback: '不行。' },
              { text: 'React 警告 + input 變成唯讀', correct: true, feedback: '答對!沒 onChange 無法更新 state,input 不能打字。' },
              { text: '當成 uncontrolled', correct: false, feedback: '會警告。' },
              { text: '報錯', correct: false, feedback: '只是警告。' }
            ]
          }
        ]
      },
      {
        id: '7.2', title: '多欄位表單', subtitle: '一個 state 還是多個', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '多欄位:一個物件 state 還是好幾個?', subheading: '兩種寫法都行',
            paragraphs: [
              '**多 useState**:`const [name, setName] = ...; const [email, setEmail] = ...` — 簡單,欄位少時用。',
              '**單一物件 state**:`const [form, setForm] = useState({ name: "", email: "" })` — 欄位多時更乾淨。'
            ],
            callout: { emoji: '🎯', title: '物件寫法的小撇步', body: '改其中一個欄位:`setForm({ ...form, name: e.target.value })` — 展開舊的、覆蓋一個。\n\n或用統一的 `handleChange`:用 `e.target.name` 對應 key。' },
            points: [
              '2-3 個欄位 → 多 useState 直白',
              '5+ 欄位 → 物件 state 整潔',
              '用統一 handler 配 `name` 屬性',
              '展開運算子保留其他欄位'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '物件 state + 統一 handler',
            intro: '一個 handler 管全部欄位。', fileName: 'form-object.jsx',
            code: ['function ContactForm() {',
              '  const [form, setForm] = useState({',
              '    name: "",',
              '    email: "",',
              '    message: ""',
              '  });',
              '',
              '  const handleChange = (e) => {',
              '    const { name, value } = e.target;',
              '    setForm({ ...form, [name]: value });',
              '  };',
              '',
              '  return (',
              '    <form>',
              '      <input name="name" value={form.name} onChange={handleChange} />',
              '      <input name="email" value={form.email} onChange={handleChange} />',
              '      <textarea name="message" value={form.message} onChange={handleChange} />',
              '    </form>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 9, text: '從 e.target 取 name 跟 value。' },
              { line: 10, text: '`[name]` 動態 key — 改對應欄位。' },
              { line: 15, text: '每個 input 設不同 name,handler 共用。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '動態 key',
            intro: '更新物件中由變數決定的 key:',
            template: 'setForm({ ...form, [____]: value })', answer: 'name', hint: '從 e.target 取的那個屬性。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '物件 state 更新一個欄位,**錯誤**寫法是?',
            options: [
              { text: '`form.name = "x"; setForm(form)`', correct: true, feedback: '答對!直接改原物件 React 認不出來,不會重畫。' },
              { text: '`setForm({ ...form, name: "x" })`', correct: false, feedback: '正確。' },
              { text: '`setForm(prev => ({ ...prev, name: "x" }))`', correct: false, feedback: '正確,且更安全。' },
              { text: 'setForm 給新物件', correct: false, feedback: '正確。' }
            ]
          }
        ]
      },
      {
        id: '7.3', title: 'select / checkbox / radio', subtitle: '其他 input 元素', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '不同 input 不同 API', subheading: '取值方式不同',
            paragraphs: [
              '**`<input type="text">`**:`value` + `onChange` + `e.target.value`',
              '**`<input type="checkbox">`**:`checked` + `onChange` + `e.target.checked`(boolean)',
              '**`<input type="radio">`**:多個 radio 同 `name`,用 `value` 區分,`checked` 控制哪個被選',
              '**`<select>`**:`value` + `onChange` + `e.target.value`'
            ],
            callout: { emoji: '🎚️', title: '關鍵差異', body: 'checkbox / radio 用 `checked` 不是 `value`。textarea 一樣用 `value`。' }
          },
          {
            type: 'readCode', label: '看範例', heading: '四種 input',
            intro: '一次看清楚。', fileName: 'inputs.jsx',
            code: ['function Form() {',
              '  const [color, setColor] = useState("red");',
              '  const [agree, setAgree] = useState(false);',
              '  const [gender, setGender] = useState("");',
              '  const [city, setCity] = useState("Taipei");',
              '',
              '  return (',
              '    <form>',
              '      {/* text */}',
              '      <input value={color} onChange={e => setColor(e.target.value)} />',
              '',
              '      {/* checkbox */}',
              '      <input',
              '        type="checkbox"',
              '        checked={agree}',
              '        onChange={e => setAgree(e.target.checked)}',
              '      />',
              '      同意條款',
              '',
              '      {/* radio */}',
              '      <input',
              '        type="radio"',
              '        name="gender"',
              '        value="male"',
              '        checked={gender === "male"}',
              '        onChange={e => setGender(e.target.value)}',
              '      /> 男',
              '      <input',
              '        type="radio"',
              '        name="gender"',
              '        value="female"',
              '        checked={gender === "female"}',
              '        onChange={e => setGender(e.target.value)}',
              '      /> 女',
              '',
              '      {/* select */}',
              '      <select value={city} onChange={e => setCity(e.target.value)}>',
              '        <option value="Taipei">台北</option>',
              '        <option value="Tokyo">東京</option>',
              '      </select>',
              '    </form>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 15, text: 'checkbox 用 `checked`,不是 `value`。' },
              { line: 22, text: 'radio 多個共用 name,各自 value。' },
              { line: 36, text: 'select 用 value 對應 option。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'checkbox 取值',
            intro: 'checkbox 的 onChange 從 e.target 拿什麼?',
            template: 'e.target.____', answer: 'checked', hint: 'boolean,被勾沒勾。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'controlled checkbox 該綁哪個屬性?',
            options: [
              { text: '`value`', correct: false, feedback: 'value 對 radio 才常用。' },
              { text: '`checked`', correct: true, feedback: '答對!boolean。' },
              { text: '`active`', correct: false, feedback: '不存在。' },
              { text: '`selected`', correct: false, feedback: 'selected 是 <option> 用。' }
            ]
          }
        ]
      },
      {
        id: '7.4', title: '即時驗證', subtitle: '錯誤訊息怎麼顯示', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '即時驗證 — 邊打邊提醒', subheading: '比送出才提示體驗好',
            paragraphs: [
              '**送出才驗證**:使用者填半天最後才知道錯,煩。**即時驗證**:邊打邊提示,但要小心**剛開始就紅紅**也很煩。',
              '常見折衷:**離開該欄位才驗(blur)**,或**第一次送出後才開始即時驗**。'
            ],
            callout: { emoji: '🚦', title: '驗證時機', body: '- 太早:剛打第一個字就紅\n- 太晚:送出才提示\n- 剛好:**輸入時清掉錯誤**、**失焦時顯示**、**送出時統一檢查**' },
            points: [
              '邊打邊驗體驗最即時',
              '太早提示也是反效果',
              'onBlur 驗一次體驗較佳',
              '錯誤訊息放 input 旁'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '簡易即時驗證',
            intro: 'email 格式驗證。', fileName: 'validation.jsx',
            code: ['function EmailField() {',
              '  const [email, setEmail] = useState("");',
              '  const [error, setError] = useState("");',
              '',
              '  const validate = (v) => {',
              '    if (!v) return "必填";',
              '    if (!v.includes("@")) return "格式不對";',
              '    return "";',
              '  };',
              '',
              '  return (',
              '    <div>',
              '      <input',
              '        value={email}',
              '        onChange={e => {',
              '          setEmail(e.target.value);',
              '          setError("");  // 打字時先清錯',
              '        }}',
              '        onBlur={() => setError(validate(email))}',
              '      />',
              '      {error && <p style={{color: "red"}}>{error}</p>}',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 16, text: '打字時清掉舊錯誤 — 使用者正在修。' },
              { line: 19, text: '失焦時驗一次 — 體驗折衷。' },
              { line: 21, text: '`error &&` 有錯才顯示。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '失焦事件',
            intro: '使用者離開 input 時觸發的事件是?',
            template: 'on____', answer: 'Blur', hint: '英文 blur = 失焦。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼「打字時清錯,失焦時驗」體驗較好?',
            options: [
              { text: '比較快', correct: false, feedback: '不是效能。' },
              { text: '使用者剛開始輸入時不會被打擾,寫完一個欄位才檢查', correct: true, feedback: '答對!體驗最自然。' },
              { text: '是 React 規定', correct: false, feedback: '不是規定。' },
              { text: 'CSS 比較好寫', correct: false, feedback: '無關。' }
            ]
          }
        ]
      },
      {
        id: '7.5', title: '送出與重置', subtitle: 'onSubmit 跟清空', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '送出表單的兩個關鍵', subheading: 'preventDefault + 重置',
            paragraphs: [
              '**`onSubmit` 一定要 preventDefault**,不然頁面會重整(瀏覽器預設行為)。',
              '送出後通常要:**清空表單**(讓使用者知道送成功)、**呼叫 API**、**顯示成功訊息**。'
            ],
            callout: { emoji: '📤', title: '為什麼綁 form 不是 button', body: '綁 `<form onSubmit>` 比綁 button `onClick` 好 — 使用者按 **Enter** 也算送出,form 的方式兩種都包。' },
            points: [
              '`onSubmit` 寫在 `<form>` 上',
              '一定要 `e.preventDefault()`',
              '送出後可清 state 重置',
              'Enter 鍵跟 button 都會觸發'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '完整送出流程',
            intro: '含 API 跟清空。', fileName: 'submit.jsx',
            code: ['function Form() {',
              '  const [name, setName] = useState("");',
              '  const [submitting, setSubmitting] = useState(false);',
              '',
              '  const handleSubmit = async (e) => {',
              '    e.preventDefault();  // 防止瀏覽器重整',
              '    setSubmitting(true);',
              '    try {',
              '      await fetch("/api/users", {',
              '        method: "POST",',
              '        body: JSON.stringify({ name })',
              '      });',
              '      setName("");  // 清空',
              '      alert("送出成功!");',
              '    } catch (err) {',
              '      alert("送出失敗:" + err.message);',
              '    } finally {',
              '      setSubmitting(false);',
              '    }',
              '  };',
              '',
              '  return (',
              '    <form onSubmit={handleSubmit}>',
              '      <input',
              '        value={name}',
              '        onChange={e => setName(e.target.value)}',
              '        disabled={submitting}',
              '      />',
              '      <button type="submit" disabled={submitting}>',
              '        {submitting ? "送出中..." : "送出"}',
              '      </button>',
              '    </form>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 6, text: '一定要,不然頁面整個重整,React state 全沒。' },
              { line: 13, text: '送出後清空 — 給使用者「完成」的訊號。' },
              { line: 27, text: '送出期間 disable,避免重複按。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '阻止頁面重整',
            intro: '`onSubmit` 第一行通常呼叫?',
            template: 'e.____()', answer: 'preventDefault', hint: '阻止預設行為。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`onSubmit` 不寫 `preventDefault` 會?',
            options: [
              { text: '正常運作', correct: false, feedback: '不會。' },
              { text: '頁面重整(瀏覽器預設提交行為),React 全部重來', correct: true, feedback: '答對!所以一定要寫。' },
              { text: '表單無法送出', correct: false, feedback: '會送但會重整。' },
              { text: '報錯', correct: false, feedback: '不會錯。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 08 — Context 共享狀態
     ========================================================= */
  {
    id: 8, number: '08', tag: '進階',
    title: 'Context — 跨元件共享', subtitle: 'props drilling 的解法',
    lessons: [
      {
        id: '8.1', title: 'Props drilling 的痛', subtitle: '為什麼需要 Context', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Props drilling — 一層層傳的痛', subheading: '層數一多就亂',
            paragraphs: [
              'props 一層層往下傳 OK,但傳到 4-5 層、中間層根本不用該 props 只是「路過」 — 這就是 **props drilling**。',
              '改個型別:中間每層都要改、刪欄位:每層都要找。**Context 就是解這個的工具**。'
            ],
            callout: { emoji: '🪜', title: '什麼時候用 Context', body: '✅ 全站共享:**主題**、**登入使用者**、**語言**\n\n❌ 兩個元件間傳:用 props 就好,別動 Context' },
            points: [
              'props drilling = 一路傳到底',
              '層數一多就難維護',
              'Context 解全域共享',
              '別濫用 — 不是 props 殺手'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '感受痛點',
            intro: 'theme 一路傳 4 層。', fileName: 'drilling.jsx',
            code: ['function App() {',
              '  const theme = "dark";',
              '  return <Layout theme={theme} />;',
              '}',
              '',
              'function Layout({ theme }) {',
              '  return <Sidebar theme={theme} />;  // 我只是路過',
              '}',
              '',
              'function Sidebar({ theme }) {',
              '  return <Menu theme={theme} />;     // 我也只是路過',
              '}',
              '',
              'function Menu({ theme }) {',
              '  return <Button theme={theme} />;   // 我也是',
              '}',
              '',
              'function Button({ theme }) {',
              '  return <button className={theme}>按我</button>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: 'Layout 不用 theme,只是傳下去。' },
              { line: 15, text: '4 層後才有人真的用 — 中間每層都被污染。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'props drilling 一句話',
            intro: 'props 一層層往下傳到深處的現象叫?',
            template: 'props ____', answer: 'drilling', hint: '英文像「鑽下去」。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Context 主要解決的問題?',
            options: [
              { text: '元件 re-render 太多', correct: false, feedback: '反而可能更多。' },
              { text: '深層元件共享資料,不用一層層傳 props', correct: true, feedback: '答對!核心用途。' },
              { text: '取代所有 props', correct: false, feedback: '不是,props 還是主力。' },
              { text: '效能優化', correct: false, feedback: '反而要小心 re-render。' }
            ]
          }
        ]
      },
      {
        id: '8.2', title: 'createContext / Provider', subtitle: '提供共享資料', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩步驟建 Context', subheading: 'createContext + Provider',
            paragraphs: [
              '**Step 1**:`const ThemeContext = createContext(預設值)` — 建立 Context 物件。',
              '**Step 2**:用 `<ThemeContext.Provider value={...}>` 包住要共享的元件樹。`value` 就是要分享的東西。',
              '裡面的任何子元件(不管多深)都可以用 `useContext(ThemeContext)` 拿到 value。'
            ],
            callout: { emoji: '🏛️', title: 'Provider 的 value', body: '可以是任何值 — 字串、物件、函式、甚至 `{ state, setState }` 組合(讓子元件能改全域 state)。' },
            points: [
              'createContext 建',
              'Provider 包樹',
              'useContext 取(下節)',
              'value 是物件時注意 re-render'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '建立 ThemeContext',
            intro: '看完整流程。', fileName: 'ThemeContext.jsx',
            code: ['import { createContext, useState } from "react";',
              '',
              '// 1. 建立 Context',
              'export const ThemeContext = createContext("light");',
              '',
              '// 2. 包一個 Provider 元件,提供值跟修改器',
              'export function ThemeProvider({ children }) {',
              '  const [theme, setTheme] = useState("light");',
              '  return (',
              '    <ThemeContext.Provider value={{ theme, setTheme }}>',
              '      {children}',
              '    </ThemeContext.Provider>',
              '  );',
              '}',
              '',
              '// 3. App 包起來',
              'function App() {',
              '  return (',
              '    <ThemeProvider>',
              '      <Layout />  {/* 裡面隨便深的元件都拿得到 */}',
              '    </ThemeProvider>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 4, text: '預設值在沒 Provider 包時使用。' },
              { line: 7, text: '常用模式 — 把 state 跟 setState 一起放 Provider。' },
              { line: 19, text: 'Provider 包住 app 後,裡面都可以用。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '建立 Context',
            intro: '建立 Context 用哪個 API?',
            template: 'const X = ____("預設值")', answer: 'createContext', hint: '`create` 開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`createContext("light")` 的 `"light"` 是什麼?',
            options: [
              { text: '名字', correct: false, feedback: '不是名字。' },
              { text: '預設值 — 沒 Provider 包時用這個', correct: true, feedback: '答對!也方便獨立測試。' },
              { text: '型別', correct: false, feedback: 'JS 沒型別宣告。' },
              { text: '必填', correct: false, feedback: '可不傳。' }
            ]
          }
        ]
      },
      {
        id: '8.3', title: 'useContext 取出來用', subtitle: '在任何子元件讀', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useContext — 一行拿到值', subheading: '深層元件超方便',
            paragraphs: [
              '`const value = useContext(ThemeContext)` — 一行拿到上層 Provider 給的 value。',
              '任何深度的元件都能用,**不用一層層傳**。'
            ],
            callout: { emoji: '🎁', title: '小提醒', body: '元件用了 useContext,**該 Context 的 value 變化時這個元件會 re-render**。如果 value 是物件且每次 render 都產生新物件,所有用到它的元件都會 re-render — 用 `useMemo` 包 value。' },
            points: [
              '`useContext(Context)` 取值',
              '在哪個 Provider 樹下就拿那個值',
              'Context 變化會 re-render',
              '物件 value 要 useMemo'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '深層元件用 Context',
            intro: 'Button 直接用,不用 props。', fileName: 'useContext.jsx',
            code: ['import { useContext } from "react";',
              'import { ThemeContext } from "./ThemeContext";',
              '',
              'function Button() {',
              '  const { theme, setTheme } = useContext(ThemeContext);',
              '  return (',
              '    <button',
              '      className={theme}',
              '      onClick={() => setTheme(theme === "light" ? "dark" : "light")}',
              '    >',
              '      切換主題（現在是 {theme}）',
              '    </button>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '一行就拿到 theme 跟 setTheme。' },
              { line: 9, text: '可以直接改全域 state。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取 Context 值',
            intro: '從 ThemeContext 拿值的 Hook 是?',
            template: 'use____(ThemeContext)', answer: 'Context', hint: '名字就是這樣。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '用了 useContext 的元件,Context 變化時會?',
            options: [
              { text: '不會 re-render', correct: false, feedback: '會。' },
              { text: 'Re-render', correct: true, feedback: '答對!所以 Provider value 別任意變化。' },
              { text: '報錯', correct: false, feedback: '不會。' },
              { text: '只在 mount 跑', correct: false, feedback: '錯。' }
            ]
          }
        ]
      },
      {
        id: '8.4', title: '主題切換實作', subtitle: 'dark/light mode', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Dark mode 完整實作', subheading: 'Context + CSS class + localStorage',
            paragraphs: [
              '完整的 dark mode:**Context 管 theme state**、**CSS 用 class 或 data 屬性切換**、**localStorage 記住偏好**、**讀 `prefers-color-scheme` 自動偵測系統**。'
            ],
            callout: { emoji: '🌓', title: '切換方式', body: '常見:`document.documentElement.setAttribute("data-theme", theme)` → CSS 用 `[data-theme="dark"] .x { ... }` 套樣式。' }
          },
          {
            type: 'readCode', label: '看範例', heading: '完整 Theme 系統',
            intro: 'Provider + Hook + 套到 DOM。', fileName: 'theme-system.jsx',
            code: ['// ThemeContext.jsx',
              'import { createContext, useContext, useEffect, useState } from "react";',
              '',
              'const ThemeContext = createContext();',
              '',
              'export function ThemeProvider({ children }) {',
              '  const [theme, setTheme] = useState(() => {',
              '    // 1. 先讀 localStorage',
              '    const saved = localStorage.getItem("theme");',
              '    if (saved) return saved;',
              '    // 2. 不然讀系統偏好',
              '    return window.matchMedia("(prefers-color-scheme: dark)").matches',
              '      ? "dark" : "light";',
              '  });',
              '',
              '  // 套到 DOM + 存 localStorage',
              '  useEffect(() => {',
              '    document.documentElement.setAttribute("data-theme", theme);',
              '    localStorage.setItem("theme", theme);',
              '  }, [theme]);',
              '',
              '  const toggle = () => setTheme(t => t === "light" ? "dark" : "light");',
              '',
              '  return (',
              '    <ThemeContext.Provider value={{ theme, toggle }}>',
              '      {children}',
              '    </ThemeContext.Provider>',
              '  );',
              '}',
              '',
              '// 自訂 Hook 包起來,使用更乾淨',
              'export function useTheme() {',
              '  return useContext(ThemeContext);',
              '}',
              '',
              '// 使用',
              'function Switch() {',
              '  const { theme, toggle } = useTheme();',
              '  return <button onClick={toggle}>切換到 {theme === "light" ? "深" : "淺"}</button>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: '初始函式 — 只在第一次 render 時跑,讀偏好。' },
              { line: 17, text: 'theme 一變,同步到 DOM 跟 localStorage。' },
              { line: 32, text: '自訂 Hook 把 useContext 包起來,使用者不用 import Context 物件。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '系統偏好',
            intro: '偵測使用者是否偏好深色模式的 CSS media query 是?',
            template: '(prefers-color-scheme: ____)', answer: 'dark', hint: '深色就寫 dark。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 useState 用函式形式 `useState(() => ...)` 初始?',
            options: [
              { text: '比較好看', correct: false, feedback: '不是美感。' },
              { text: '只在第一次 render 時跑,後續 render 不會重複跑昂貴邏輯', correct: true, feedback: '答對!避免每次 render 都讀 localStorage。' },
              { text: '比較快', correct: false, feedback: '本質就是避免重複。' },
              { text: '一樣的', correct: false, feedback: '不一樣。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 09 — 自訂 Hook
     ========================================================= */
  {
    id: 9, number: '09', tag: '進階',
    title: '自訂 Hook', subtitle: '把邏輯抽出來重用',
    lessons: [
      {
        id: '9.1', title: '為什麼需要自訂 Hook', subtitle: '重複邏輯太多', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '自訂 Hook — 把邏輯抽出來重用', subheading: '元件抽 UI、Hook 抽邏輯',
            paragraphs: [
              '寫了好幾個元件,發現都有「開關狀態 + 切換函式」、「讀 localStorage 跟存」、「抓 API + loading + error」 — 這種**邏輯重複**怎麼解?',
              '元件抽出來只能重用 UI,**邏輯重用要用「自訂 Hook」** — 一個 `use` 開頭的函式,裡面用其他 Hook,回傳要給元件用的東西。'
            ],
            callout: { emoji: '🪝', title: 'Hook 重用 vs 元件重用', body: '- **元件**:重用 UI 結構(`<Button>` 用十次)\n- **Hook**:重用邏輯(切換、抓資料、訂閱)\n\n兩個可以混用。' },
            points: [
              '自訂 Hook = `use` 開頭的函式',
              '裡面用其他 Hook',
              '回傳要給元件用的值/函式',
              '邏輯重複就抽 Hook'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '同樣邏輯抽 vs 不抽',
            intro: '比較感受重用威力。', fileName: 'before-after.jsx',
            code: ['// ❌ 兩個元件重複寫一樣的開關邏輯',
              'function Modal() {',
              '  const [open, setOpen] = useState(false);',
              '  const toggle = () => setOpen(o => !o);',
              '  // ...',
              '}',
              'function Dropdown() {',
              '  const [open, setOpen] = useState(false);',
              '  const toggle = () => setOpen(o => !o);',
              '  // ...',
              '}',
              '',
              '// ✅ 抽成自訂 Hook',
              'function useToggle(initial = false) {',
              '  const [value, setValue] = useState(initial);',
              '  return [value, () => setValue(v => !v)];',
              '}',
              '',
              'function Modal() {',
              '  const [open, toggle] = useToggle();',
              '}',
              'function Dropdown() {',
              '  const [open, toggle] = useToggle();',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '看到重複了沒?' },
              { line: 14, text: '抽出來 = 一個地方管邏輯。' },
              { line: 20, text: '使用元件變超短。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '抽 Hook 的訊號',
            intro: '兩個元件用了**相同的 state + 操作**邏輯,就該抽?',
            template: '自訂 ____', answer: 'Hook', hint: '這章主題。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '何時用自訂 Hook?',
            options: [
              { text: '兩個元件用了類似的 state 邏輯', correct: true, feedback: '答對!經典場景。' },
              { text: '只是想讓元件變短', correct: false, feedback: '元件太長不一定要拆 Hook,可能要拆元件。' },
              { text: '一定要寫', correct: false, feedback: '沒有重複就不用。' },
              { text: '取代 useState', correct: false, feedback: '是包 useState,不是取代。' }
            ]
          }
        ]
      },
      {
        id: '9.2', title: '寫一個 useToggle', subtitle: '最簡單的範例', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useToggle — 開關狀態的標準包裝', subheading: '從這裡開始學',
            paragraphs: [
              '很多地方需要「布林開關」 — Modal 開關、Dropdown 展開、深色模式。每次都寫 `useState(false)` + `setX(!x)` 很煩。',
              '抽成 `useToggle` Hook,回 `[value, toggle, setTrue, setFalse]` 之類的元組。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '完整 useToggle',
            intro: '20 行讓你寫所有開關。', fileName: 'useToggle.js',
            code: ['import { useState, useCallback } from "react";',
              '',
              'export function useToggle(initial = false) {',
              '  const [value, setValue] = useState(initial);',
              '',
              '  const toggle = useCallback(() => setValue(v => !v), []);',
              '  const setTrue = useCallback(() => setValue(true), []);',
              '  const setFalse = useCallback(() => setValue(false), []);',
              '',
              '  return [value, toggle, setTrue, setFalse];',
              '}',
              '',
              '// 使用',
              'function Modal() {',
              '  const [open, toggle, , close] = useToggle(false);',
              '',
              '  return (',
              '    <>',
              '      <button onClick={toggle}>開關</button>',
              '      {open && (',
              '        <div className="modal">',
              '          <button onClick={close}>關</button>',
              '        </div>',
              '      )}',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 6, text: 'useCallback 確保函式 reference 穩定,不會每次 render 都新。' },
              { line: 10, text: '陣列回傳像 useState,使用者可以解構命名。' },
              { line: 15, text: '使用時超乾淨,不用每次寫 setState。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'toggle 邏輯',
            intro: '切換布林值,setValue 該用?',
            template: 'setValue(v => ____)', answer: '!v', hint: '取反。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '自訂 Hook 一定要回陣列嗎?',
            options: [
              { text: '一定要,跟 useState 一樣', correct: false, feedback: '不一定。' },
              { text: '可以回物件、陣列、單一值,看設計', correct: true, feedback: '答對!陣列方便解構命名,物件易讀。' },
              { text: '一定回物件', correct: false, feedback: '不一定。' },
              { text: '只能回 void', correct: false, feedback: '可以回任何東西。' }
            ]
          }
        ]
      },
      {
        id: '9.3', title: 'useLocalStorage', subtitle: 'state + 自動存', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useLocalStorage — state 自動同步到瀏覽器', subheading: '重整也不會消失',
            paragraphs: [
              '功能:用起來跟 `useState` 一樣,但**自動存進 localStorage**、**重整後從 localStorage 讀回來**。',
              '常用於記住主題、語言偏好、最近搜尋。'
            ],
            callout: { emoji: '💾', title: '注意', body: 'localStorage 只能存字串,**內部要 JSON.stringify / parse**。寫 Hook 時包好,使用者就不用煩惱。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'useLocalStorage 完整實作',
            intro: '可以複製貼到專案用。', fileName: 'useLocalStorage.js',
            code: ['import { useState, useEffect } from "react";',
              '',
              'export function useLocalStorage(key, initial) {',
              '  // 初始:從 localStorage 讀,沒有就用 initial',
              '  const [value, setValue] = useState(() => {',
              '    try {',
              '      const raw = localStorage.getItem(key);',
              '      return raw ? JSON.parse(raw) : initial;',
              '    } catch {',
              '      return initial;',
              '    }',
              '  });',
              '',
              '  // value 變就存',
              '  useEffect(() => {',
              '    try {',
              '      localStorage.setItem(key, JSON.stringify(value));',
              '    } catch {',
              '      // 容量滿、隱私模式等',
              '    }',
              '  }, [key, value]);',
              '',
              '  return [value, setValue];',
              '}',
              '',
              '// 使用 — 用起來跟 useState 一樣',
              'function App() {',
              '  const [name, setName] = useLocalStorage("name", "");',
              '  return (',
              '    <input value={name} onChange={e => setName(e.target.value)} />',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '函式形式初始 — 只跑一次,讀 localStorage。' },
              { line: 9, text: 'try/catch 包 parse — 舊資料壞了也不會崩。' },
              { line: 15, text: 'value 變就同步寫回 localStorage。' },
              { line: 28, text: '使用就跟 useState 一模一樣,但會自動持久化。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '存進 localStorage',
            intro: '物件存進 localStorage 之前要先?',
            template: 'localStorage.setItem(k, ____(v))', answer: 'JSON.stringify', hint: '轉字串。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼初始 state 用「函式形式」`useState(() => ...)`?',
            options: [
              { text: '寫起來短', correct: false, feedback: '其實更長。' },
              { text: '只在第一次 render 跑,後面 render 不重複讀 localStorage', correct: true, feedback: '答對!避免重複昂貴操作。' },
              { text: '比較快', correct: false, feedback: '原因是避免重複。' },
              { text: '一樣的', correct: false, feedback: '不一樣。' }
            ]
          }
        ]
      },
      {
        id: '9.4', title: 'useFetch', subtitle: '把 API 邏輯包起來', timeMin: 9,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useFetch — 抓資料 Hook', subheading: '每次抓資料的樣板太重複',
            paragraphs: [
              '每次抓 API 都要寫 `useState data/loading/error` + `useEffect` 三狀態邏輯,煩。',
              '抽出來成 `useFetch(url)`,回 `{ data, loading, error, refetch }`。用起來就一行。'
            ],
            callout: { emoji: '💡', title: '實務上', body: '生產環境通常用更強的:**TanStack Query**(React Query)或 **SWR** — 自動快取、重試、暫停。但理解原理還是要自己手寫一遍。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'useFetch 實作',
            intro: '帶 AbortController。', fileName: 'useFetch.js',
            code: ['import { useState, useEffect } from "react";',
              '',
              'export function useFetch(url) {',
              '  const [data, setData] = useState(null);',
              '  const [loading, setLoading] = useState(true);',
              '  const [error, setError] = useState(null);',
              '',
              '  useEffect(() => {',
              '    const ctrl = new AbortController();',
              '',
              '    const load = async () => {',
              '      try {',
              '        setLoading(true);',
              '        setError(null);',
              '        const res = await fetch(url, { signal: ctrl.signal });',
              '        if (!res.ok) throw new Error("HTTP " + res.status);',
              '        const json = await res.json();',
              '        setData(json);',
              '      } catch (err) {',
              '        if (err.name !== "AbortError") setError(err.message);',
              '      } finally {',
              '        setLoading(false);',
              '      }',
              '    };',
              '    load();',
              '',
              '    return () => ctrl.abort();',
              '  }, [url]);',
              '',
              '  return { data, loading, error };',
              '}',
              '',
              '// 使用',
              'function User({ id }) {',
              '  const { data: user, loading, error } = useFetch(`/api/users/${id}`);',
              '',
              '  if (loading) return <p>讀取中</p>;',
              '  if (error) return <p>錯了:{error}</p>;',
              '  return <p>{user.name}</p>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 9, text: 'AbortController 切換 url 時取消舊請求,避免 race。' },
              { line: 28, text: 'url 進依賴,url 變就重抓。' },
              { line: 35, text: '使用一行,而且解構時可以改名。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取消請求',
            intro: 'cleanup 裡呼叫?',
            template: 'return () => ctrl.____()', answer: 'abort', hint: '取消的方法。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼要忽略 AbortError?',
            options: [
              { text: '它不算真正的錯誤,是我們主動取消的', correct: true, feedback: '答對!不該顯示給使用者。' },
              { text: '它會卡住程式', correct: false, feedback: '不會卡。' },
              { text: '只是慣例', correct: false, feedback: '有實際意義。' },
              { text: '不能忽略', correct: false, feedback: '應該忽略。' }
            ]
          }
        ]
      },
      {
        id: '9.5', title: '命名規則：use 開頭', subtitle: '為什麼一定要 use', timeMin: 3,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '`use` 開頭 — React 用來辨認 Hook 的規則', subheading: '不只是慣例',
            paragraphs: [
              '自訂 Hook **必須**以 `use` 開頭(`useToggle`、`useLocalStorage`...)。**這不只是慣例**,React ESLint 規則(rules-of-hooks)用它辨認 Hook,**否則無法檢查 Hook 規則違反**。',
              '函式內部用了其他 Hook(useState、useEffect 等)就一定要叫 `useXxx`。'
            ],
            callout: { emoji: '🔍', title: '為什麼這樣設計', body: 'React 不知道哪個函式是 Hook、哪個不是。用 `use` 開頭當作信號,讓編譯器、ESLint、開發工具都能識別。' },
            points: [
              '`use` 開頭是規定',
              '違反時 ESLint 會警告',
              '裡面有 Hook 就要 use 開頭',
              '沒用 Hook 的工具函式不要加 use'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '好名字 vs 壞名字',
            intro: '看 ESLint 怎麼挑。', fileName: 'naming.jsx',
            code: ['// ❌ 名字沒 use,但用了 Hook',
              'function getData(url) {',
              '  const [data, setData] = useState(null);  // ESLint 警告!',
              '  return data;',
              '}',
              '',
              '// ✅ use 開頭,合法',
              'function useData(url) {',
              '  const [data, setData] = useState(null);',
              '  return data;',
              '}',
              '',
              '// ✅ 工具函式不用 Hook,**不要**加 use',
              'function formatDate(d) {',
              '  return d.toISOString();',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: 'ESLint rules-of-hooks 會警告。' },
              { line: 14, text: '純函式不要加 use,否則 ESLint 會用 Hook 規則套上去。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '命名',
            intro: '一個處理計數的自訂 Hook 該叫什麼?',
            template: '____Counter', answer: 'use', hint: '所有自訂 Hook 都這樣開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '一個函式叫 `getData()`,裡面用了 useState,可以嗎?',
            options: [
              { text: '可以,反正會跑', correct: false, feedback: '不行。' },
              { text: '不行,React 不知道它是 Hook,規則檢查會失效', correct: true, feedback: '答對!改名 `useData`。' },
              { text: '只是名字醜', correct: false, feedback: '有實際影響。' },
              { text: '只在 TS 才不行', correct: false, feedback: 'JS 也不行。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 10 — useRef 與 DOM
     ========================================================= */
  {
    id: 10, number: '10', tag: 'Hooks',
    title: 'useRef — 跳出 React 的世界', subtitle: '操作 DOM、存非 state 的值',
    lessons: [
      {
        id: '10.1', title: '什麼是 ref', subtitle: '為什麼不用 state', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'ref — 不觸發重畫的「儲存空間」', subheading: '跟 state 不同職責',
            paragraphs: [
              '`useState` 改值會**觸發重畫**。`useRef` 改值**不會**。所以 ref 適合存:**不影響畫面的東西** — 上一個值、計時器 ID、輸入次數紀錄、DOM 元素。',
              '寫法:`const ref = useRef(初始值)`。讀寫透過 `ref.current`。'
            ],
            callout: { emoji: '📦', title: '什麼用 state、什麼用 ref', body: '**影響畫面就 state**(name、count、open)\n\n**不影響畫面就 ref**(timer ID、輸入次數、滾動位置、DOM)' },
            points: [
              '`useRef(初始)` 建立',
              '`.current` 讀寫',
              '改 ref 不觸發重畫',
              '常用於 DOM 跟「持久化變數」'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'state vs ref',
            intro: '看差別。', fileName: 'state-vs-ref.jsx',
            code: ['function Compare() {',
              '  const [count, setCount] = useState(0);',
              '  const renders = useRef(0);',
              '',
              '  renders.current++;  // 改 ref 不會觸發重畫',
              '',
              '  return (',
              '    <>',
              '      <p>count: {count}</p>',
              '      <p>render 次數: {renders.current}</p>',
              '      <button onClick={() => setCount(c => c + 1)}>+1</button>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '改 ref.current,沒觸發重畫。' },
              { line: 10, text: 'render 次數 — 重畫時自然會被看到新值。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '讀寫 ref',
            intro: '建好的 ref 要讀值或改值,透過哪個屬性?',
            template: 'ref.____', answer: 'current', hint: 'ref 物件的唯一屬性。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '改 `ref.current` 會觸發 re-render 嗎?',
            options: [
              { text: '會', correct: false, feedback: '不會。' },
              { text: '不會', correct: true, feedback: '答對!這就是 ref 的核心特性。' },
              { text: '看情況', correct: false, feedback: '永遠不會。' },
              { text: '只在依賴陣列才會', correct: false, feedback: 'ref 不會。' }
            ]
          }
        ]
      },
      {
        id: '10.2', title: 'useRef 操作 DOM', subtitle: '抓 input、捲動位置', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'ref 抓 DOM 元素', subheading: '需要時才用,別濫用',
            paragraphs: [
              'React 不鼓勵直接操作 DOM,但**有些事必須**:focus 輸入框、捲動到位置、播放影片、量元素大小。',
              '寫法:`const ref = useRef(null)` → JSX 上 `<input ref={ref}>` → 用 `ref.current.focus()`。'
            ],
            callout: { emoji: '⚠️', title: '什麼時候非用不可', body: '- input focus / select\n- scrollIntoView\n- video.play / pause\n- 取得元素大小(`getBoundingClientRect`)\n- 連接第三方非 React 函式庫' }
          },
          {
            type: 'readCode', label: '看範例', heading: '幾個 DOM 操作',
            intro: '看常見用法。', fileName: 'dom-ref.jsx',
            code: ['function Demo() {',
              '  const inputRef = useRef(null);',
              '  const videoRef = useRef(null);',
              '  const endRef = useRef(null);',
              '',
              '  const focusInput = () => {',
              '    inputRef.current.focus();',
              '    inputRef.current.select();  // 也可以選取',
              '  };',
              '',
              '  const playVideo = () => {',
              '    videoRef.current.play();',
              '  };',
              '',
              '  const scrollToBottom = () => {',
              '    endRef.current.scrollIntoView({ behavior: "smooth" });',
              '  };',
              '',
              '  return (',
              '    <>',
              '      <input ref={inputRef} />',
              '      <button onClick={focusInput}>Focus + 選取</button>',
              '',
              '      <video ref={videoRef} src="/a.mp4" />',
              '      <button onClick={playVideo}>播</button>',
              '',
              '      <div style={{ height: 2000 }}>長內容...</div>',
              '      <div ref={endRef}>最底</div>',
              '      <button onClick={scrollToBottom}>滾到底</button>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: '`focus()` 是 DOM 原生 API,React 不包。' },
              { line: 16, text: 'scrollIntoView 平滑滾動到該元素。' },
              { line: 22, text: '`ref={inputRef}` 把 DOM 節點塞進 ref。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '存 DOM 用',
            intro: '讓 input 元素被 ref 抓住:',
            template: '<input ____={inputRef} />', answer: 'ref', hint: 'React 屬性名。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`useRef(null)` 跟 `<input ref={inputRef}>` 配合,`inputRef.current` 是什麼?',
            options: [
              { text: 'null', correct: false, feedback: '只在還沒 mount 時。' },
              { text: '`<input>` 的 DOM 元素', correct: true, feedback: '答對!mount 後 React 自動塞進去。' },
              { text: 'React 元素物件', correct: false, feedback: '是真的 DOM。' },
              { text: '字串', correct: false, feedback: '是物件。' }
            ]
          }
        ]
      },
      {
        id: '10.3', title: 'useRef 存任意值', subtitle: '不會觸發重畫', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'ref 存「persistent value」', subheading: '一直活著的變數',
            paragraphs: [
              'ref 不只是 DOM,任何值都能放。**它在元件生命週期裡一直存活,但改它不重畫**。',
              '經典用途:**setInterval ID**(要清才能 clearInterval)、**之前的 state**(`usePrevious`)、**輸入次數紀錄**、**WebSocket instance**。'
            ],
            callout: { emoji: '🧰', title: '跟一般變數差別', body: '一般 `let x = 0` 每次 render 都重新建立,值不會保留。`ref` 跨 render 持續存在,像「元件內的局部全域」。' }
          },
          {
            type: 'readCode', label: '看範例', heading: '存 interval ID',
            intro: '經典場景。', fileName: 'ref-value.jsx',
            code: ['function Timer() {',
              '  const [count, setCount] = useState(0);',
              '  const intervalRef = useRef(null);',
              '',
              '  const start = () => {',
              '    if (intervalRef.current) return;  // 已開始就不再開',
              '    intervalRef.current = setInterval(() => {',
              '      setCount(c => c + 1);',
              '    }, 1000);',
              '  };',
              '',
              '  const stop = () => {',
              '    clearInterval(intervalRef.current);',
              '    intervalRef.current = null;',
              '  };',
              '',
              '  return (',
              '    <>',
              '      <p>{count}</p>',
              '      <button onClick={start}>開始</button>',
              '      <button onClick={stop}>停</button>',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: 'ref 存 interval ID。' },
              { line: 7, text: '為什麼不用 state?改它不需要重畫,純粹要記住。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '為什麼用 ref',
            intro: '不影響畫面的值(例如 timer ID)該存進?',
            template: 'use____', answer: 'Ref', hint: '改它不會重畫的 Hook。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'setInterval 的 ID 該存哪裡?',
            options: [
              { text: 'useState', correct: false, feedback: '可以但會無謂重畫。' },
              { text: 'useRef', correct: true, feedback: '答對!不影響畫面就用 ref。' },
              { text: '全域變數', correct: false, feedback: '會在多個元件實例共用。' },
              { text: '組件內 let', correct: false, feedback: '每次 render 都重新建立會壞。' }
            ]
          }
        ]
      },
      {
        id: '10.4', title: '小作品：focus 輸入框', subtitle: '自動 focus', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'AutoFocus 練習', subheading: 'useEffect + useRef',
            paragraphs: [
              '做一個常見的小功能:**Modal 一開啟,輸入框自動 focus**。',
              '關鍵:`useRef` 抓 input、`useEffect` 在 mount 時呼叫 focus。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'AutoFocusInput',
            intro: '不到 20 行。', fileName: 'AutoFocus.jsx',
            code: ['import { useRef, useEffect } from "react";',
              '',
              'function AutoFocusInput() {',
              '  const inputRef = useRef(null);',
              '',
              '  useEffect(() => {',
              '    inputRef.current?.focus();',
              '  }, []);',
              '',
              '  return <input ref={inputRef} placeholder="自動聚焦" />;',
              '}',
              '',
              '// 包成自訂 Hook 更通用',
              'function useAutoFocus() {',
              '  const ref = useRef(null);',
              '  useEffect(() => {',
              '    ref.current?.focus();',
              '  }, []);',
              '  return ref;',
              '}',
              '',
              'function SearchBar() {',
              '  const ref = useAutoFocus();',
              '  return <input ref={ref} />;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 6, text: '空依賴 → mount 時跑一次。' },
              { line: 7, text: 'Optional chaining 防 null。' },
              { line: 14, text: '抽成 Hook 後重用超方便。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'mount 時 focus',
            intro: 'useEffect 的依賴陣列填什麼讓它只跑一次?',
            template: 'useEffect(() => {...}, ____)', answer: '[]', hint: '空陣列。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼不直接在元件函式裡 `inputRef.current.focus()`?',
            options: [
              { text: '會跑很多次', correct: false, feedback: '原因更根本。' },
              { text: '函式跑時 DOM 還沒掛上,`current` 還是 null', correct: true, feedback: '答對!要等 mount 後才有 DOM,所以放 useEffect。' },
              { text: '會慢', correct: false, feedback: '不是效能。' },
              { text: '一樣的', correct: false, feedback: '不一樣。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 11 — 效能優化
     ========================================================= */
  {
    id: 11, number: '11', tag: '效能',
    title: '效能優化入門', subtitle: 'memo、useMemo、useCallback',
    lessons: [
      {
        id: '11.1', title: '什麼時候要優化', subtitle: '不要過早優化', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'React 預設就很快', subheading: '別亂優化',
            paragraphs: [
              'React 的 virtual DOM、reconciliation 設計已經很快。**99% 的情況不用手動優化**。',
              '只有當你**真的感受到卡頓**(動畫掉幀、輸入延遲)、且**用 Profiler 確認瓶頸**後,才用 `React.memo`、`useMemo`、`useCallback`。'
            ],
            callout: { emoji: '⚠️', title: '過早優化的代價', body: '隨便包 useMemo 反而**增加記憶體**、**讓程式碼難讀**、**增加錯誤面**。「先寫對,真的慢再優化」。' },
            points: [
              '預設不用優化',
              '感覺卡才量',
              '用 Profiler 找瓶頸',
              '優化是最後一招'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'Profiler 怎麼用',
            intro: 'DevTools 內建的工具。', fileName: 'profiler-steps.txt',
            code: ['1. 打開 React DevTools(瀏覽器擴充)',
              '2. 切到 "Profiler" 分頁',
              '3. 按錄製按鈕',
              '4. 操作頁面,讓你覺得卡的動作',
              '5. 停止錄製',
              '6. 看每次 render 的火焰圖:',
              '   - 哪個元件 render 了',
              '   - 花了多少時間',
              '   - 為什麼 render(props 變?state 變?)',
              '7. 找到最慢的、最常 render 的元件 → 那才是該優化的點'
            ].join('\n'),
            annotations: [
              { line: 7, text: '通常會看到某個元件每秒 render 數十次或單次 render 超過 16ms — 那就是瓶頸。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '優化心法',
            intro: '做效能優化前一定要先用 Profiler 確認?',
            template: '____ 瓶頸', answer: '量', hint: '不量直接改就是盲目猜。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '何時用 React.memo?',
            options: [
              { text: '所有元件都包,以防萬一', correct: false, feedback: '反而拖累。' },
              { text: 'Profiler 量出真的卡才包', correct: true, feedback: '答對!先量後優化。' },
              { text: '看心情', correct: false, feedback: '不是。' },
              { text: 'props 多就包', correct: false, feedback: '不是判準。' }
            ]
          }
        ]
      },
      {
        id: '11.2', title: 'React.memo 防止子元件重畫', subtitle: 'shallow compare', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'React.memo — 子元件不必要的重畫', subheading: 'shallow compare props',
            paragraphs: [
              '預設父元件重畫,**所有子元件也跟著重畫**(不管 props 有沒有變)。',
              '`React.memo(Component)` 包起來,React 會**淺比較 props** — 一樣就跳過。'
            ],
            callout: { emoji: '🛡️', title: '什麼時候有用', body: '- 子元件很重(大量 DOM、複雜計算)\n- 父元件常 render 但 props 不變\n\n注意:**props 包物件/陣列/函式**會永遠不等(每次新建),要配 `useMemo` / `useCallback`。' },
            points: [
              '`React.memo(Comp)` 包',
              'props 一樣跳過 render',
              '淺比較 — 物件/陣列要小心',
              '配 useMemo / useCallback 才完整'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'memo 範例',
            intro: '父變動,memo 子不變。', fileName: 'memo.jsx',
            code: ['const HeavyChild = React.memo(function HeavyChild({ data }) {',
              '  console.log("HeavyChild 重畫");',
              '  return <div>{data}</div>;',
              '});',
              '',
              'function Parent() {',
              '  const [count, setCount] = useState(0);',
              '  return (',
              '    <>',
              '      <button onClick={() => setCount(c => c + 1)}>{count}</button>',
              '      <HeavyChild data="hello" />  {/* data 沒變,不重畫 */}',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 1, text: '`React.memo` 包起來。' },
              { line: 11, text: 'data 一直是 "hello",每次按按鈕父重畫但子不重畫。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '父元件每次 render 都傳新陣列 `<Child list={[1,2]} />`,memo 還有效嗎?',
            options: [
              { text: '有效', correct: false, feedback: '每次都是新陣列,淺比較不等。' },
              { text: '無效 — 每次都是新陣列 reference', correct: true, feedback: '答對!要用 useMemo 包住陣列。' },
              { text: '看 React 版本', correct: false, feedback: '一直都這樣。' },
              { text: '一定有效', correct: false, feedback: '錯。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「React.memo 防止子元件重畫」的核心是?',
            options: [
              { text: 'shallow compare', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '11.3', title: 'useMemo 快取計算結果', subtitle: '重算很貴的東西', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useMemo — 跨 render 快取計算結果', subheading: '只在依賴變時重算',
            paragraphs: [
              '元件每次 render 都重新計算所有變數。**昂貴的計算**(過濾大陣列、排序、複雜公式)每次跑會慢。',
              '`useMemo(() => 計算, [依賴])` 把結果存起來,依賴沒變就回上次的結果。'
            ],
            callout: { emoji: '🧠', title: '常見用途', body: '- 過濾/排序大清單\n- 複雜公式計算\n- **穩定的物件/陣列 reference**(配 memo 用)' },
            points: [
              '快取計算結果',
              '依賴不變就回舊值',
              '別包**便宜**的計算(反而慢)',
              '記住:它是「優化」,不是「邏輯」'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '過濾大清單',
            intro: '一萬筆資料情境。', fileName: 'useMemo.jsx',
            code: ['function ProductList({ products, query }) {',
              '  // ❌ 每次 render 都重做',
              '  const filtered1 = products.filter(p => p.name.includes(query));',
              '',
              '  // ✅ query 跟 products 不變就不重做',
              '  const filtered2 = useMemo(',
              '    () => products.filter(p => p.name.includes(query)),',
              '    [products, query]',
              '  );',
              '',
              '  return (',
              '    <ul>',
              '      {filtered2.map(p => <li key={p.id}>{p.name}</li>)}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '無 useMemo:每次 render 都過濾,大陣列會慢。' },
              { line: 6, text: 'useMemo 快取結果,依賴沒變就回上次的。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '依賴陣列',
            intro: 'useMemo 的依賴會列出?',
            template: 'useMemo(() => 計算, ____)', answer: '[a, b]', hint: '依賴陣列,跟 useEffect 一樣概念。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '何時用 useMemo?',
            options: [
              { text: '所有計算都包', correct: false, feedback: '過頭。' },
              { text: '計算昂貴或需要穩定 reference 時', correct: true, feedback: '答對!別亂用。' },
              { text: '每個 useState 都配一個', correct: false, feedback: '不必。' },
              { text: '取代 useState', correct: false, feedback: '不取代。' }
            ]
          }
        ]
      },
      {
        id: '11.4', title: 'useCallback 快取函式', subtitle: '搭配 memo 用', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useCallback — 快取「函式」', subheading: '只在依賴變時新建',
            paragraphs: [
              '元件每次 render 都建立新函式,即使內容一樣。傳給 memo 子元件當 prop 時 — **每次都是新函式 → memo 失效**。',
              '`useCallback(fn, deps)` 快取函式 — 依賴沒變就回上次的同一個函式。'
            ],
            callout: { emoji: '🪢', title: '本質', body: '`useCallback(fn, [a])` 等同於 `useMemo(() => fn, [a])` — 就是快取函式的版本。' },
            points: [
              '快取函式',
              '依賴沒變回同一個函式',
              '搭 React.memo 才有意義',
              '單獨用通常沒用'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'memo + useCallback 完整',
            intro: '只有兩個搭配才見效。', fileName: 'useCallback.jsx',
            code: ['const Child = React.memo(function Child({ onClick }) {',
              '  console.log("Child re-render");',
              '  return <button onClick={onClick}>按我</button>;',
              '});',
              '',
              '// ❌ 不用 useCallback,memo 失效',
              'function Bad() {',
              '  const [count, setCount] = useState(0);',
              '  const handleClick = () => console.log("click");  // 每次新函式',
              '  return (',
              '    <>',
              '      <span>{count}</span>',
              '      <button onClick={() => setCount(c => c + 1)}>+</button>',
              '      <Child onClick={handleClick} />',
              '    </>',
              '  );',
              '}',
              '',
              '// ✅ 包 useCallback',
              'function Good() {',
              '  const [count, setCount] = useState(0);',
              '  const handleClick = useCallback(() => console.log("click"), []);',
              '  return (',
              '    <>',
              '      <span>{count}</span>',
              '      <button onClick={() => setCount(c => c + 1)}>+</button>',
              '      <Child onClick={handleClick} />',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 9, text: '每次 render 新函式 → Child 看 props 不同 → 重畫。' },
              { line: 22, text: '快取後同一個函式 → Child 看 props 一樣 → 不重畫。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '單獨用 useCallback 不配 React.memo 子元件,有效嗎?',
            options: [
              { text: '完全沒意義', correct: true, feedback: '答對!沒人比較函式相等,沒用。' },
              { text: '一樣有效', correct: false, feedback: '無人在意函式 reference 就沒意義。' },
              { text: '看依賴', correct: false, feedback: '不看。' },
              { text: '會變快', correct: false, feedback: '反而額外開銷。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「useCallback 快取函式」的核心是?',
            options: [
              { text: '搭配 memo 用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      }
    ]
  },

  /* =========================================================
     CH 12 — Router
     ========================================================= */
  {
    id: 12, number: '12', tag: '路由',
    title: 'React Router — 多頁面切換', subtitle: 'SPA 的路由',
    lessons: [
      {
        id: '12.1', title: 'SPA 是什麼', subtitle: '單頁面應用', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'SPA — 一個 HTML、JS 換內容', subheading: 'Single Page Application',
            paragraphs: [
              '傳統網站:每換頁瀏覽器就重新載入新的 HTML。**SPA**:整站就一個 HTML,**JS 動態換內容**,瀏覽器網址雖然變,但不真的重整。',
              '好處:**換頁超快**(不用重新載入)、**狀態保留**、**過渡動畫流暢**。代價:**首次載入較慢**、**SEO 要額外處理**。'
            ],
            callout: { emoji: '🎬', title: 'React 路由', body: 'React 本身不管路由,要用 **react-router-dom** 套件(最流行)。它幫你「瀏覽器網址變 → 顯示對應的元件」。' },
            points: [
              '一個 HTML,JS 換內容',
              '換頁不重整',
              '需要路由套件',
              'react-router-dom 是主流'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'SPA 比傳統網站的優勢?',
            options: [
              { text: '更省記憶體', correct: false, feedback: '反而較吃資源。' },
              { text: '換頁不重整,體驗流暢', correct: true, feedback: '答對!核心優勢。' },
              { text: 'SEO 自動好', correct: false, feedback: '反而要額外處理。' },
              { text: 'JS 跑得快', correct: false, feedback: '無關。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「SPA 是什麼」的核心是?',
            options: [
              { text: '單頁面應用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「SPA 是什麼」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      },
      {
        id: '12.2', title: 'BrowserRouter 安裝', subtitle: 'npm install react-router-dom', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '安裝跟設定 BrowserRouter', subheading: '一行包住整個 App',
            paragraphs: [
              '`npm install react-router-dom`,然後在 `main.jsx` 用 `<BrowserRouter>` 包住 `<App />`。',
              '`BrowserRouter` 監聽瀏覽器網址變化,通知下層的 `<Routes>` 換內容。'
            ],
            callout: { emoji: '🎯', title: 'BrowserRouter vs HashRouter', body: '- **BrowserRouter**:乾淨網址 `/about`,**要 server 配合**\n- **HashRouter**:`#/about`,不用 server 配合(部署簡單但醜)' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'main.jsx 設定',
            intro: '一次設定。', fileName: 'main.jsx',
            code: ['import { createRoot } from "react-dom/client";',
              'import { BrowserRouter } from "react-router-dom";',
              'import App from "./App";',
              '',
              'createRoot(document.getElementById("root")).render(',
              '  <BrowserRouter>',
              '    <App />',
              '  </BrowserRouter>',
              ');'
            ].join('\n'),
            annotations: [
              { line: 6, text: 'BrowserRouter 包住整個 App。' },
              { line: 7, text: '裡面才能用 Routes、Link、useNavigate 等。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '安裝套件',
            intro: '安裝路由套件的指令:',
            template: 'npm install ____', answer: 'react-router-dom', hint: '套件名。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'BrowserRouter 放在哪?',
            options: [
              { text: '元件樹頂端,包住 App', correct: true, feedback: '答對!通常放在 main 入口檔。' },
              { text: '每個頁面元件裡', correct: false, feedback: '只能一個。' },
              { text: '路由設定檔', correct: false, feedback: '不對。' },
              { text: '頁面元件最內層', correct: false, feedback: '要在最外面。' }
            ]
          }
        ]
      },
      {
        id: '12.3', title: 'Routes / Route', subtitle: '定義頁面對應', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '定義路徑跟元件對應', subheading: '<Routes> 裡放多個 <Route>',
            paragraphs: [
              '在 `App.jsx` 裡用 `<Routes>` 包住一組 `<Route path="/xxx" element={<Page/>} />`。',
              '網址符合 path,就 render 對應的 element。'
            ],
            callout: { emoji: '🗺️', title: '常見路徑', body: '- `/` 首頁\n- `/about` 關於\n- `/users/:id` 動態 — :id 是參數\n- `*` 萬用 — 404 頁' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'App.jsx 路由',
            intro: '基本結構。', fileName: 'App.jsx',
            code: ['import { Routes, Route } from "react-router-dom";',
              'import Home from "./pages/Home";',
              'import About from "./pages/About";',
              'import NotFound from "./pages/NotFound";',
              '',
              'function App() {',
              '  return (',
              '    <div>',
              '      <Nav />',
              '      <Routes>',
              '        <Route path="/" element={<Home />} />',
              '        <Route path="/about" element={<About />} />',
              '        <Route path="*" element={<NotFound />} />',
              '      </Routes>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 10, text: 'Routes 包多個 Route。' },
              { line: 11, text: '網址 `/` 顯示 Home。' },
              { line: 13, text: '`*` 萬用 — 沒符合任何路徑就走這個。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'Route 屬性',
            intro: '指定要顯示的元件用哪個屬性?',
            template: '<Route path="/x" ____={<X/>} />', answer: 'element', hint: 'React Router v6 的屬性。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`<Route path="*">` 的意思?',
            options: [
              { text: '萬用,沒匹配到任何路由的情況', correct: true, feedback: '答對!通常放 404 頁。' },
              { text: '預設首頁', correct: false, feedback: '那是 `/`。' },
              { text: '隱藏路由', correct: false, feedback: '無關。' },
              { text: '錯誤的寫法', correct: false, feedback: '合法。' }
            ]
          }
        ]
      },
      {
        id: '12.4', title: 'Link 連結', subtitle: '不刷新換頁', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '<Link> 取代 <a>', subheading: '不要用 <a>!',
            paragraphs: [
              'SPA 換頁用 `<Link to="/about">關於</Link>`,**不要用 `<a href>`** — `<a>` 會讓瀏覽器重新載入整個頁面,失去 SPA 優勢。',
              '`<Link>` 攔住點擊,改用 JS 換 URL + 換元件,SPA 體驗才順暢。'
            ],
            callout: { emoji: '🔗', title: '常見錯誤', body: '`<a href="/about">` 在 React Router 內會**整頁重整**、state 全失。\n\n**規則:站內連結用 Link、站外連結用 a。**' },
            points: [
              '站內用 `<Link to="/x">`',
              '不重整 + 保留 state',
              '`<a>` 給站外用',
              'NavLink 有 active 樣式'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'Link vs a',
            intro: '看效果差別。', fileName: 'Nav.jsx',
            code: ['import { Link, NavLink } from "react-router-dom";',
              '',
              'function Nav() {',
              '  return (',
              '    <nav>',
              '      {/* ✅ 站內 — Link */}',
              '      <Link to="/">首頁</Link>',
              '      <Link to="/about">關於</Link>',
              '',
              '      {/* ✅ NavLink — 自動加 active class */}',
              '      <NavLink to="/users" className={({isActive}) => isActive ? "on" : ""}>',
              '        會員',
              '      </NavLink>',
              '',
              '      {/* ✅ 站外 — a */}',
              '      <a href="https://google.com" target="_blank">Google</a>',
              '    </nav>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: 'Link 換頁不重整。' },
              { line: 11, text: 'NavLink 自動知道現在是不是這頁,可加 active 樣式。' },
              { line: 16, text: '外部連結還是用 a。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'Link 目的地',
            intro: 'Link 指定路徑用哪個屬性?',
            template: '<Link ____="/x">', answer: 'to', hint: '不是 href。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'SPA 站內連結用 `<a href="/x">` 會?',
            options: [
              { text: '正常運作', correct: false, feedback: '會整頁重整。' },
              { text: '整頁重整,失去 SPA 體驗', correct: true, feedback: '答對!所以要用 Link。' },
              { text: '報錯', correct: false, feedback: '不會。' },
              { text: '一樣的', correct: false, feedback: '差很多。' }
            ]
          }
        ]
      },
      {
        id: '12.5', title: '動態路由 :id', subtitle: '帶參數的頁面', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '動態路由 — URL 帶參數', subheading: '`/users/:id`',
            paragraphs: [
              '產品頁面 `/products/1`、`/products/2` — 同一個元件、不同 id。**動態路由**用 `:參數名` 表示。',
              '在元件裡用 `useParams()` 取出參數值,然後抓對應資料。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '動態路由完整流程',
            intro: '從定義到取值。', fileName: 'dynamic.jsx',
            code: ['// App.jsx',
              '<Routes>',
              '  <Route path="/users/:id" element={<UserDetail />} />',
              '</Routes>',
              '',
              '// UserDetail.jsx',
              'import { useParams } from "react-router-dom";',
              'import { useEffect, useState } from "react";',
              '',
              'function UserDetail() {',
              '  const { id } = useParams();  // 從 URL 取',
              '  const [user, setUser] = useState(null);',
              '',
              '  useEffect(() => {',
              '    fetch(`/api/users/${id}`)',
              '      .then(r => r.json())',
              '      .then(setUser);',
              '  }, [id]);',
              '',
              '  if (!user) return <p>讀取中</p>;',
              '  return <h1>{user.name}</h1>;',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '`:id` 是參數佔位。' },
              { line: 11, text: '`useParams()` 回物件,key 是 path 裡的參數名。' },
              { line: 18, text: 'id 進依賴 — 換 id 自動重抓。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '動態路徑語法',
            intro: 'URL `/post/:slug` 中 `:slug` 是?',
            template: '____ 參數', answer: '動態', hint: '會被 useParams() 拿到。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '在元件裡取出 `:id` 用?',
            options: [
              { text: 'useState', correct: false, feedback: '不對。' },
              { text: 'useParams()', correct: true, feedback: '答對!專門取路由參數。' },
              { text: 'props', correct: false, feedback: 'Router v6 不傳 props。' },
              { text: 'useContext', correct: false, feedback: '不對。' }
            ]
          }
        ]
      },
      {
        id: '12.6', title: 'useNavigate 程式碼跳轉', subtitle: '送出後導頁', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'useNavigate — 用程式碼換頁', subheading: '不用 Link 也能跳轉',
            paragraphs: [
              '使用者送出表單後跳到成功頁、登入後跳首頁 — 這些**不能等使用者點 Link**。用 `useNavigate()` 取得跳轉函式,呼叫就跳。',
              '`const navigate = useNavigate(); navigate("/x")` 跳到 `/x`。`navigate(-1)` 回上一頁(像瀏覽器返回)。'
            ],
            callout: { emoji: '🎯', title: '常見用法', body: '- 登入成功 → `navigate("/")`\n- 送出表單後 → `navigate("/success")`\n- 取消 → `navigate(-1)`(回上頁)\n- 替換歷史 → `navigate("/x", { replace: true })`' }
          },
          {
            type: 'readCode', label: '看範例', heading: '送出表單後跳轉',
            intro: '常見情境。', fileName: 'navigate.jsx',
            code: ['import { useNavigate } from "react-router-dom";',
              '',
              'function LoginForm() {',
              '  const navigate = useNavigate();',
              '',
              '  const handleSubmit = async (e) => {',
              '    e.preventDefault();',
              '    const ok = await login(...);',
              '    if (ok) {',
              '      navigate("/");          // 成功跳首頁',
              '    } else {',
              '      alert("登入失敗");',
              '    }',
              '  };',
              '',
              '  return <form onSubmit={handleSubmit}>...</form>;',
              '}',
              '',
              '// 回上一頁',
              '<button onClick={() => navigate(-1)}>取消</button>'
            ].join('\n'),
            annotations: [
              { line: 4, text: 'Hook 取出跳轉函式。' },
              { line: 10, text: '直接呼叫,網址就變。' },
              { line: 19, text: '`-1` 像瀏覽器返回鈕。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取得跳轉函式',
            intro: '在元件裡取得 navigate 函式:',
            template: 'const navigate = ____()', answer: 'useNavigate', hint: 'Hook 名稱。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`navigate(-1)` 的功能?',
            options: [
              { text: '回上一頁', correct: true, feedback: '答對!像瀏覽器返回鈕。' },
              { text: '回首頁', correct: false, feedback: '那是 navigate("/")。' },
              { text: '報錯', correct: false, feedback: '合法。' },
              { text: '關閉頁面', correct: false, feedback: '不會。' }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================
     CH 13 — 樣式
     ========================================================= */
  {
    id: 13, number: '13', tag: '樣式',
    title: 'React 的樣式方案', subtitle: 'CSS Module、styled、Tailwind',
    lessons: [
      {
        id: '13.1', title: '直接 import CSS', subtitle: '最簡單', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '最基本 — import CSS 檔', subheading: '全域樣式',
            paragraphs: [
              '在 React 元件最上面 `import "./Button.css"`,Vite/webpack 會把它打包進來。',
              '**缺點:全域 scope** — 不同檔的 `.btn` class 會打架。'
            ],
            callout: { emoji: '🌍', title: '什麼時候用', body: '- 全站共用樣式(reset、字型、變數)\n- 小專案、沒打架問題' },
            points: [
              '`import "./X.css"`',
              '是全域 class',
              '會有命名衝突',
              '小專案 OK,大專案要其他方案'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '用 import CSS',
            intro: '最直白寫法。', fileName: 'Button.jsx',
            code: ['import "./Button.css";',
              '',
              'function Button({ children }) {',
              '  return <button className="btn">{children}</button>;',
              '}',
              '',
              '// Button.css',
              '/*',
              '.btn {',
              '  background: orange;',
              '  border-radius: 8px;',
              '}',
              '*/'
            ].join('\n'),
            annotations: [
              { line: 1, text: '一行 import,CSS 就生效。' },
              { line: 4, text: '`className` 不是 `class`(JSX 規定)。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'JSX 屬性',
            intro: 'JSX 寫 class 要用?',
            template: '<div ____="x">', answer: 'className', hint: 'JSX 規定。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '直接 import CSS 主要缺點?',
            options: [
              { text: '太慢', correct: false, feedback: '速度沒事。' },
              { text: '全域 scope,容易命名衝突', correct: true, feedback: '答對!所以大專案用 CSS Module / Tailwind。' },
              { text: '不能用', correct: false, feedback: '能用。' },
              { text: '一定錯', correct: false, feedback: '不會。' }
            ]
          }
        ]
      },
      {
        id: '13.2', title: 'CSS Module', subtitle: '局部 scope', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'CSS Module — 自動命名空間', subheading: '`.module.css` 結尾',
            paragraphs: [
              '檔名改成 `Button.module.css` → 變成 CSS Module。`import styles from "./Button.module.css"` 取得物件 `{ btn: "Button_btn__a3kf" }`。',
              '**每個 class 自動加雜湊**,不同檔不會打架。'
            ],
            callout: { emoji: '🔐', title: 'Vite 內建支援', body: '不用設定,檔名以 `.module.css` 結尾就自動轉成 module。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'CSS Module 用法',
            intro: 'class 自動命名空間。', fileName: 'Button.jsx',
            code: ['import styles from "./Button.module.css";',
              '',
              'function Button({ primary, children }) {',
              '  return (',
              '    <button',
              '      className={primary ? styles.primary : styles.btn}',
              '    >',
              '      {children}',
              '    </button>',
              '  );',
              '}',
              '',
              '// Button.module.css',
              '/*',
              '.btn { background: gray; }',
              '.primary { background: orange; }',
              '*/'
            ].join('\n'),
            annotations: [
              { line: 1, text: 'import 物件,不是 side-effect import。' },
              { line: 6, text: '用 `styles.xxx` 取 class 名(實際是 hashed 字串)。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '檔名規則',
            intro: 'CSS Module 的檔名必須是?',
            template: 'X.____.css', answer: 'module', hint: '中間那段。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'CSS Module 解決什麼問題?',
            options: [
              { text: '加速渲染', correct: false, feedback: '無關。' },
              { text: 'class 命名衝突', correct: true, feedback: '答對!自動 namespace。' },
              { text: '取代 JS', correct: false, feedback: '無關。' },
              { text: '減少檔案大小', correct: false, feedback: '無關。' }
            ]
          }
        ]
      },
      {
        id: '13.3', title: 'inline style', subtitle: 'style 屬性', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'inline style — 直接寫物件', subheading: 'JSX 的 style 是物件',
            paragraphs: [
              'JSX 的 `style` 屬性接**物件**(不是字串):`style={{ color: "red", fontSize: 16 }}`。',
              '駝峰式 key(`background-color` → `backgroundColor`)、值通常是字串或數字(會自動加 px)。'
            ],
            callout: { emoji: '⚠️', title: '什麼時候用', body: '✅ 動態值(從 state 算):`style={{ width: progress + "%" }}`\n\n❌ 重複樣式 — class 比較好' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'inline style 用法',
            intro: '看細節。', fileName: 'inline.jsx',
            code: ['function ProgressBar({ percent }) {',
              '  return (',
              '    <div style={{ background: "#eee", height: 8 }}>',
              '      <div style={{',
              '        width: `${percent}%`,',
              '        background: percent > 80 ? "green" : "orange",',
              '        height: "100%"',
              '      }} />',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '**雙大括號** — 外層是 JSX 大括號、內層是物件。' },
              { line: 5, text: '動態值用模板字串組成。' },
              { line: 6, text: '可以根據條件選顏色。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'CSS 屬性命名',
            intro: 'inline style 裡 `background-color` 要寫成?',
            template: 'background____', answer: 'Color', hint: '駝峰式。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'JSX `style` 屬性接受?',
            options: [
              { text: '字串 — `style="color: red"`', correct: false, feedback: '那是 HTML。' },
              { text: '物件 — `style={{color: "red"}}`', correct: true, feedback: '答對!駝峰式 key。' },
              { text: '陣列', correct: false, feedback: '不是陣列。' },
              { text: '都可以', correct: false, feedback: '只接物件。' }
            ]
          }
        ]
      },
      {
        id: '13.4', title: 'Tailwind CSS', subtitle: '原子 class 寫法', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Tailwind — 用 class 直接寫樣式', subheading: '原子化 CSS',
            paragraphs: [
              '不寫 CSS 檔,**直接在 className 寫一堆小 class**:`flex items-center gap-2 px-4 py-2 bg-orange-500 rounded`。',
              '每個 class 對應一個 CSS 屬性 — `px-4` = `padding-left: 1rem; padding-right: 1rem`。記住幾十個就能組合出任何樣式。'
            ],
            callout: { emoji: '🌬️', title: '優缺點', body: '✅ 寫起來快、不用想 class 名、不會打架、檔案小\n\n❌ JSX 很長很雜、新手要學 class 名、設計複雜時不好抽象' },
            points: [
              '直接寫在 className',
              '`px-4 py-2 bg-blue-500` 之類',
              '不寫 CSS 檔',
              '主流框架選擇'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '同一個按鈕兩種寫法',
            intro: 'Tailwind vs 傳統。', fileName: 'tailwind.jsx',
            code: ['// 傳統 CSS',
              'function Button1() {',
              '  return <button className="btn primary">按我</button>;',
              '}',
              '/* CSS:',
              '.btn { padding: 8px 16px; border-radius: 8px; }',
              '.primary { background: orange; color: white; }',
              '*/',
              '',
              '// Tailwind',
              'function Button2() {',
              '  return (',
              '    <button className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600">',
              '      按我',
              '    </button>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 13, text: '`hover:` 前綴 — hover 時才生效。' },
              { line: 13, text: '不用切換檔案就看到所有樣式。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Tailwind 的核心理念?',
            options: [
              { text: '寫 CSS 框架', correct: false, feedback: '不是元件框架。' },
              { text: '用很多原子 class 直接組合樣式', correct: true, feedback: '答對!Utility-first。' },
              { text: '取代 React', correct: false, feedback: '無關。' },
              { text: '產生圖片', correct: false, feedback: '無關。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「Tailwind CSS」的核心是?',
            options: [
              { text: '原子 class 寫法', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.5', title: 'styled-components', subtitle: 'CSS-in-JS', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'styled-components — 把 CSS 寫進 JS', subheading: '元件就是樣式',
            paragraphs: [
              '`styled-components` 把元件跟樣式合在一起 — `const Btn = styled.button` ` ... `,Btn 就是一個有預設樣式的 button 元件。',
              '可以根據 props 動態切換樣式,**完全程式化**,但**bundle 較大**且**執行期 inject CSS**有效能成本。'
            ],
            callout: { emoji: '💅', title: '現代趨勢', body: 'Tailwind 比 CSS-in-JS 流行多了。CSS-in-JS 在 SSR 跟 React 18 有些問題,新專案要思考清楚。但讀舊專案會看到很多。' }
          },
          {
            type: 'readCode', label: '看範例', heading: 'styled-components 用法',
            intro: '元件就是 CSS。', fileName: 'styled.jsx',
            code: ['import styled from "styled-components";',
              '',
              'const Button = styled.button`',
              '  padding: 8px 16px;',
              '  border-radius: 8px;',
              '  background: ${props => props.primary ? "orange" : "gray"};',
              '  color: white;',
              '  cursor: pointer;',
              '',
              '  &:hover {',
              '    opacity: 0.8;',
              '  }',
              '`;',
              '',
              '// 使用',
              '<Button>普通</Button>',
              '<Button primary>主要</Button>'
            ].join('\n'),
            annotations: [
              { line: 3, text: 'tagged template literal — 反引號包 CSS。' },
              { line: 6, text: '可以根據 props 動態算樣式。' },
              { line: 10, text: '`&:hover` 是 SCSS 風格 — `&` = 自己。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'styled-components 主要特色?',
            options: [
              { text: '把 CSS 寫進 JS,元件就是樣式單位', correct: true, feedback: '答對!也叫 CSS-in-JS。' },
              { text: '取代 React 內建', correct: false, feedback: '無關。' },
              { text: '只能寫 hover', correct: false, feedback: '什麼都能寫。' },
              { text: '一定比較快', correct: false, feedback: '反而有 runtime 開銷。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「styled-components」的核心是?',
            options: [
              { text: 'CSS-in-JS', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      }
    ]
  },

  /* =========================================================
     CH 14 — 完整小作品
     ========================================================= */
  {
    id: 14, number: '14', tag: '作品',
    title: '完整作品：個人筆記 App', subtitle: '組合所有學過的東西',
    lessons: [
      {
        id: '14.1', title: '規劃元件結構', subtitle: '畫元件樹', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '結業專案 — 筆記 App', subheading: '把學的全用上',
            paragraphs: [
              '這章做一個完整的筆記 App。功能:左邊列表(可搜尋、標籤過濾)、右邊內容(新增/編輯/刪除)、自動存 localStorage。',
              '**寫之前先畫元件樹**:把 UI 拆成可重用的小元件。'
            ],
            callout: { emoji: '🌳', title: '建議元件樹', body: '```\n<App>\n ├ <Sidebar>\n │   ├ <SearchBar>\n │   ├ <TagFilter>\n │   └ <NoteList>\n │       └ <NoteItem />\n └ <NoteEditor>\n     ├ <TitleInput>\n     ├ <TagInput>\n     └ <BodyTextarea>\n```' },
            points: [
              '先 UI 草稿(紙、Figma)',
              '把可重用的圈起來變元件',
              '元件名 = 它做什麼',
              '別過度拆'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '寫 React 專案前最重要的一步?',
            options: [
              { text: '裝一堆套件', correct: false, feedback: '太早。' },
              { text: '畫元件樹 + 想資料結構', correct: true, feedback: '答對!理清楚再寫快很多。' },
              { text: '先寫 CSS', correct: false, feedback: '結構先。' },
              { text: '直接開寫', correct: false, feedback: '容易迷路。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「規劃元件結構」的核心是?',
            options: [
              { text: '畫元件樹', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「規劃元件結構」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      },
      {
        id: '14.2', title: '主畫面 + Sidebar', subtitle: '版面切版', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '雙欄佈局 — flex 或 grid', subheading: '左 sidebar、右 editor',
            paragraphs: [
              '最常見的桌面 App 佈局:**左邊 sidebar(300px)、右邊 main(剩下)**。用 `display: flex` 最簡單。',
              '響應式:窄螢幕時 sidebar 可以變底部 tabs 或 overlay。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '雙欄基本切版',
            intro: 'flex 一行搞定。', fileName: 'App.jsx',
            code: ['function App() {',
              '  return (',
              '    <div style={{ display: "flex", height: "100vh" }}>',
              '      <aside style={{ width: 300, borderRight: "1px solid #eee" }}>',
              '        <Sidebar />',
              '      </aside>',
              '      <main style={{ flex: 1, padding: 24 }}>',
              '        <NoteEditor />',
              '      </main>',
              '    </div>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 3, text: '`100vh` 滿版高。' },
              { line: 4, text: 'sidebar 固定寬。' },
              { line: 7, text: '`flex: 1` 吃掉剩下空間。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '剩下空間',
            intro: 'flex 讓元素吃掉剩下所有空間用?',
            template: 'flex: ____', answer: '1', hint: '常見比例。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '雙欄佈局最簡單用?',
            options: [
              { text: '`float: left`', correct: false, feedback: '舊式寫法,不建議。' },
              { text: '`display: flex`', correct: true, feedback: '答對!現代標準。' },
              { text: '`position: absolute`', correct: false, feedback: '不適合主要佈局。' },
              { text: 'table', correct: false, feedback: '舊式。' }
            ]
          }
        ]
      },
      {
        id: '14.3', title: '筆記列表（map + key）', subtitle: '左側列出全部', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'NoteList — 從陣列產生清單', subheading: 'map + key',
            paragraphs: [
              '`notes` 是陣列,每個元素 `{ id, title, body, tags, updatedAt }`。',
              '用 `.map` 渲染、`key={note.id}`、點選時高亮(用 className 條件)。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'NoteList 元件',
            intro: '基本互動 + 高亮。', fileName: 'NoteList.jsx',
            code: ['function NoteList({ notes, selectedId, onSelect }) {',
              '  if (notes.length === 0) {',
              '    return <p style={{padding: 16, color: "#999"}}>還沒有筆記</p>;',
              '  }',
              '',
              '  return (',
              '    <ul style={{listStyle: "none", padding: 0}}>',
              '      {notes.map(n => (',
              '        <li',
              '          key={n.id}',
              '          onClick={() => onSelect(n.id)}',
              '          style={{',
              '            padding: 12,',
              '            cursor: "pointer",',
              '            background: n.id === selectedId ? "#fff3e0" : "transparent"',
              '          }}',
              '        >',
              '          <h4 style={{margin: 0}}>{n.title || "未命名"}</h4>',
              '          <p style={{margin: 0, color: "#999", fontSize: 12}}>',
              '            {n.body.slice(0, 30)}',
              '          </p>',
              '        </li>',
              '      ))}',
              '    </ul>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 2, text: '空狀態提示 — 別忘了。' },
              { line: 11, text: '點擊呼叫父傳下來的回調。' },
              { line: 15, text: '條件 style 做高亮。' },
              { line: 19, text: '截斷預覽文字。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '點選哪個筆記要由誰決定?',
            options: [
              { text: 'NoteList 自己存', correct: false, feedback: '會跟其他元件不同步。' },
              { text: '父元件存 selectedId,傳下來 + 提供 onSelect', correct: true, feedback: '答對!狀態提升,讓兄弟元件共用。' },
              { text: '全域變數', correct: false, feedback: '不建議。' },
              { text: 'localStorage', correct: false, feedback: '太重。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「筆記列表（map + key）」的核心是?',
            options: [
              { text: '左側列出全部', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '14.4', title: '新增筆記', subtitle: 'state + 表單', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '新增 — 不可變更新陣列', subheading: '`setNotes([...notes, new])`',
            paragraphs: [
              '按「新增」按鈕,在 `notes` 陣列前面/後面加一個新筆記,**回傳新陣列**(不要 push)。',
              '新增後通常立刻選中它、focus 標題欄位 — 體驗好。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'createNote 邏輯',
            intro: '加新筆記 + 選中。', fileName: 'addNote.jsx',
            code: ['function App() {',
              '  const [notes, setNotes] = useState([]);',
              '  const [selectedId, setSelectedId] = useState(null);',
              '',
              '  const create = () => {',
              '    const newNote = {',
              '      id: Date.now(),',
              '      title: "",',
              '      body: "",',
              '      tags: [],',
              '      updatedAt: Date.now()',
              '    };',
              '    setNotes([newNote, ...notes]);  // 新的放最前面',
              '    setSelectedId(newNote.id);      // 立刻選中',
              '  };',
              '',
              '  return (',
              '    <>',
              '      <button onClick={create}>+ 新筆記</button>',
              '      ...',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 7, text: 'Date.now() 當 id 簡單夠用(小專案)。' },
              { line: 13, text: '新筆記放最前面,使用者看得到。' },
              { line: 14, text: '自動選中提升體驗。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '陣列前面加',
            intro: '把 `newNote` 加到 notes **最前面**:',
            template: 'setNotes([____, ...notes])', answer: 'newNote', hint: '新東西在前。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼不用 `notes.push(newNote); setNotes(notes)`?',
            options: [
              { text: '寫起來醜', correct: false, feedback: '原因更實質。' },
              { text: 'push 改原陣列,React 認不出 state 變,不會 re-render', correct: true, feedback: '答對!immutable 是 React 鐵則。' },
              { text: 'push 比較慢', correct: false, feedback: '不是效能。' },
              { text: '一樣的', correct: false, feedback: '差很多。' }
            ]
          }
        ]
      },
      {
        id: '14.5', title: '編輯與刪除', subtitle: 'CRUD 完整流程', timeMin: 10,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '編輯跟刪除 — map / filter', subheading: '完整 CRUD',
            paragraphs: [
              '**編輯**:`.map` 走過陣列,符合 id 的改成新版本(展開 + 覆寫)。',
              '**刪除**:`.filter` 留下不符合 id 的。',
              '兩個都不改原陣列,**回新陣列**。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'update / remove 邏輯',
            intro: '兩個經典 helper。', fileName: 'crud.jsx',
            code: ['const update = (id, changes) => {',
              '  setNotes(notes.map(n =>',
              '    n.id === id ? { ...n, ...changes, updatedAt: Date.now() } : n',
              '  ));',
              '};',
              '',
              'const remove = (id) => {',
              '  setNotes(notes.filter(n => n.id !== id));',
              '  if (selectedId === id) setSelectedId(null);',
              '};',
              '',
              '// 編輯',
              '<input',
              '  value={selectedNote.title}',
              '  onChange={e => update(selectedNote.id, { title: e.target.value })}',
              '/>',
              '',
              '// 刪除',
              '<button onClick={() => remove(selectedNote.id)}>刪除</button>'
            ].join('\n'),
            annotations: [
              { line: 2, text: 'map 找對的、展開舊的、覆寫 changes、更新時間。' },
              { line: 8, text: 'filter 留下不是它的。' },
              { line: 9, text: '刪掉就把選擇清空,不然會空指標。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '更新單一筆',
            intro: 'map 裡符合 id 的物件:展開原物件 + 覆蓋 changes:',
            template: '{ ...n, ...____, updatedAt: Date.now() }', answer: 'changes', hint: '函式參數名。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '刪除後為什麼要清 selectedId?',
            options: [
              { text: '為了好看', correct: false, feedback: '不是。' },
              { text: '不然 selectedNote 變 undefined,UI 會崩', correct: true, feedback: '答對!邊界處理。' },
              { text: '清掉 localStorage', correct: false, feedback: '無關。' },
              { text: '不重要', correct: false, feedback: '很重要。' }
            ]
          }
        ]
      },
      {
        id: '14.6', title: '存進 localStorage', subtitle: '重整不會消失', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '持久化 — 用第 9 章學的 useLocalStorage', subheading: '一行替換 useState',
            paragraphs: [
              '把 `useState` 改成 `useLocalStorage`,行為完全一樣但會自動存。',
              '初始載入時自動從 localStorage 讀回來、改變時自動寫回去。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '一行差異',
            intro: '用前面寫的 Hook。', fileName: 'persist.jsx',
            code: ['// 之前',
              'const [notes, setNotes] = useState([]);',
              '',
              '// 改成',
              'const [notes, setNotes] = useLocalStorage("notes", []);',
              '',
              '// useLocalStorage 實作(來自 9.3)',
              'export function useLocalStorage(key, initial) {',
              '  const [value, setValue] = useState(() => {',
              '    try {',
              '      const raw = localStorage.getItem(key);',
              '      return raw ? JSON.parse(raw) : initial;',
              '    } catch {',
              '      return initial;',
              '    }',
              '  });',
              '  useEffect(() => {',
              '    localStorage.setItem(key, JSON.stringify(value));',
              '  }, [key, value]);',
              '  return [value, setValue];',
              '}'
            ].join('\n'),
            annotations: [
              { line: 5, text: '改用自訂 Hook,行為一樣但持久化。' },
              { line: 8, text: '把可重用邏輯包成 Hook 的好處 — 別處也能用。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '存物件',
            intro: 'localStorage 存物件前要先?',
            template: 'localStorage.setItem(k, ____(v))', answer: 'JSON.stringify', hint: '轉字串。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'useLocalStorage 的初始 state 為什麼用函式形式?',
            options: [
              { text: '比較好看', correct: false, feedback: '不是。' },
              { text: '只跑一次,後續 render 不重複讀 localStorage', correct: true, feedback: '答對!避免重複昂貴操作。' },
              { text: '比較快', correct: false, feedback: '原因是避免重複。' },
              { text: '隨意', correct: false, feedback: '有差。' }
            ]
          }
        ]
      },
      {
        id: '14.7', title: '搜尋與標籤過濾', subtitle: 'filter 應用', timeMin: 9,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'filter 鏈式組合', subheading: '搜尋 + 標籤兩段過濾',
            paragraphs: [
              '把 `notes` 經過**多階段過濾**才丟給 NoteList:',
              '1. 搜尋字串(空字串時跳過)',
              '2. 選中標籤(沒選跳過)',
              '用 `useMemo` 快取結果,避免每次重畫都重算。'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: '過濾邏輯',
            intro: '清晰的鏈式 filter。', fileName: 'filter.jsx',
            code: ['function App() {',
              '  const [notes] = useLocalStorage("notes", []);',
              '  const [query, setQuery] = useState("");',
              '  const [activeTag, setActiveTag] = useState(null);',
              '',
              '  const visibleNotes = useMemo(() => {',
              '    return notes',
              '      .filter(n => {',
              '        if (!query) return true;',
              '        const q = query.toLowerCase();',
              '        return n.title.toLowerCase().includes(q) ||',
              '               n.body.toLowerCase().includes(q);',
              '      })',
              '      .filter(n => {',
              '        if (!activeTag) return true;',
              '        return n.tags.includes(activeTag);',
              '      });',
              '  }, [notes, query, activeTag]);',
              '',
              '  return (',
              '    <>',
              '      <input',
              '        value={query}',
              '        onChange={e => setQuery(e.target.value)}',
              '        placeholder="搜尋..."',
              '      />',
              '      <NoteList notes={visibleNotes} />',
              '    </>',
              '  );',
              '}'
            ].join('\n'),
            annotations: [
              { line: 6, text: 'useMemo 快取 — notes/query/activeTag 沒變就不重做。' },
              { line: 9, text: '空字串時跳過搜尋過濾(回 true 留下)。' },
              { line: 15, text: '沒選標籤就全部留下。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼用 useMemo?',
            options: [
              { text: '一定要', correct: false, feedback: '不一定。' },
              { text: '大量資料時避免每次 render 重算過濾', correct: true, feedback: '答對!效能優化。' },
              { text: '改變語法', correct: false, feedback: '不是。' },
              { text: 'React 強制', correct: false, feedback: '不強制。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「搜尋與標籤過濾」的核心是?',
            options: [
              { text: 'filter 應用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '14.8', title: '收尾：部署到 GitHub Pages', subtitle: '上線你的作品', timeMin: 10,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '部署 — 讓世界看到', subheading: 'GH Pages / Vercel / Netlify',
            paragraphs: [
              'Vite 專案 build 出來是純靜態檔(`dist/`),可丟任何主機。',
              '**最簡單三選一**:GitHub Pages(完全免費)、**Vercel**(對 React 最友善)、**Netlify**(拖資料夾就上線)。'
            ],
            callout: { emoji: '🚀', title: 'Vite + GH Pages 設定', body: '部署到 `username.github.io/repo-name/` 子路徑時:`vite.config.js` 設 `base: "/repo-name/"`,不然資源路徑會壞。' },
            points: [
              '`npm run build` 生 dist/',
              '靜態檔丟任何主機',
              'GH Pages 完全免費',
              'Vercel/Netlify 對 SPA 友善'
            ]
          },
          {
            type: 'readCode', label: '看範例', heading: 'Vite 設定 + 部署指令',
            intro: '一鍵部署。', fileName: 'deploy.txt',
            code: ['// vite.config.js',
              'import { defineConfig } from "vite";',
              'export default defineConfig({',
              '  base: "/my-notes/"  // GH Pages 子路徑',
              '});',
              '',
              '// 安裝 gh-pages 套件',
              'npm install -D gh-pages',
              '',
              '// package.json scripts',
              '"deploy": "vite build && gh-pages -d dist"',
              '',
              '// 部署',
              'npm run deploy',
              '',
              '// 到 GitHub repo → Settings → Pages 啟用'
            ].join('\n'),
            annotations: [
              { line: 4, text: 'base 是部署子路徑,別漏。' },
              { line: 11, text: 'build + 推 dist 到 gh-pages branch。' }
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: '畢業 — 接下來呢?', subheading: '你已經是個 React 工程師了',
            paragraphs: [
              '走到這裡,你已經會:**JSX、Hooks、Context、自訂 Hook、Router、Fetch、效能優化、樣式、部署**。**這已經足以做出能上線的 React 應用**。',
              '**接下來的學習方向**:'
            ],
            callout: { emoji: '🎓', title: '推薦方向', body: '- **TypeScript** — 加上型別,寫起來更安心\n- **TanStack Query** — 取代手寫 useFetch\n- **Zustand / Jotai** — 全域狀態管理(比 Redux 簡單)\n- **Next.js** — SSR、SEO、全端\n- **Vitest / RTL** — 寫測試\n- **Tailwind / shadcn** — 設計系統' }
          },
          {
            type: 'quiz', label: '畢業考', heading: '最後一題',
            question: 'React 工程師最重要的能力是?',
            options: [
              { text: '背所有 Hook API', correct: false, feedback: '查得到的不用記。' },
              { text: '拆問題 + 想元件結構 + 查文件解決', correct: true, feedback: '答對!這些比任何 API 都重要。畢業快樂!🎉' },
              { text: '寫得很漂亮', correct: false, feedback: '能跑 > 漂亮。' },
              { text: '永遠用最新版', correct: false, feedback: '穩比新好。' }
            ]
          }
        ]
      }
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
