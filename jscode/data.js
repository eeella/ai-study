// 從零開始學 JS — 章節資料
// 結構：章節 → 小節 → 步驟
// 步驟類型：read | practice | fillBlank | quiz

const CHAPTERS = [
  {
    id: 1,
    number: '01',
    tag: '基礎',
    title: '認識瀏覽器與 JS',
    subtitle: 'JS 從哪裡來、做什麼、跑在哪',
    lessons: [
      {
        id: '1.1',
        title: 'JS 是什麼？',
        subtitle: '網頁背後的小助手',
        timeMin: 7,
        steps: [
          {
            type: 'read',
            label: '開場',
            heading: 'JS 是什麼？',
            subheading: '讓網頁會動的小幫手',
            paragraphs: [
              '你看到的網頁，背後有**三層**：`HTML` 是內容、`CSS` 是長相、`JS` 是動作。',
              '今天要學的 `JS`，就是讓網頁可以「按按鈕、跳訊息、改畫面」的那個。'
            ],
            callout: {
              emoji: '🍽️',
              title: '想像一下',
              body: '如果網頁是一家餐廳：`HTML` 是菜單、`CSS` 是裝潢、`JS` 是會走來走去幫你點餐的服務生。'
            },
            points: [
              '`JS` 是 `JavaScript` 的縮寫（**跟 Java 沒關係**）',
              '網頁所有「動作」幾乎都是 `JS` 在做',
              '你的瀏覽器本來就能跑 `JS`，不用裝任何東西'
            ]
          },
          {
            type: 'practice',
            label: '動手做',
            heading: '印出你的第一行字',
            intro: '所有程式語言的傳統開場 — 印出 `Hello, world!`。',
            command: 'console.log("Hello, world!")',
            hint: '別緊張，下面有完整的步驟。看不懂沒關係，先**照著做一遍**就好。',
            guideSteps: [
              '看到左邊那個**黑色框框**了嗎？那就是 `console`',
              '不想自己打？直接**點下面那行橘色 code**，會自動幫你填',
              '按鍵盤的 **Enter** 鍵',
              '會看到 `Hello, world!` 跑出來 🎉'
            ],
            validate: { type: 'regex', pattern: "^\\s*console\\.log\\(\\s*[\"'](Hello,? ?[wW]orld!?)[\"']\\s*\\)\\s*;?\\s*$" }
          },
          {
            type: 'read',
            label: '回顧',
            heading: '你剛剛做了什麼？',
            subheading: '把這行拆開來看',
            paragraphs: [
              '你打的這行 `console.log("Hello, world!")` 是 JS 中**最常用**的指令。它的工作只有一件事：把括號裡的東西印到 console。'
            ],
            callout: {
              emoji: '🔍',
              title: '拆解這行',
              body: '`console` 是「印東西的工具」、`log` 是動作「印出來」、`"Hello, world!"` 是要印的內容（用雙引號包起來的叫**字串**）。'
            },
            points: [
              '`console.log(...)` 的括號裡放你想印的東西',
              '字串一定要用 `"..."` 或 `\'...\'` 包起來，不能裸寫',
              '`console.log` 是學 JS 最常用的工具，後面會一直見到'
            ]
          },
          {
            type: 'practice',
            label: '動手做',
            heading: 'JS 也能當計算機',
            intro: 'JS 不只會印字，也會算數。直接打算式就行，**不用 = 號**。',
            command: '1 + 1',
            hint: '這次更簡單 — 不用任何函式，直接打算式。',
            guideSteps: [
              '在左邊橘色框框輸入 `1 + 1`（或點下面那行）',
              '按 **Enter**',
              '會看到答案 `2` 印出來',
              '👉 試完還可以打別的：`100 * 7`、`365 / 5` 都行'
            ],
            validate: { type: 'regex', pattern: '^\\s*1\\s*\\+\\s*1\\s*;?$' }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把這行補完',
            intro: '前面學過的 — 把印出 `你好` 的程式碼補上方法名稱。',
            template: 'console.____("你好")',
            answer: 'log',
            hint: '想想看 — 你剛剛印 Hello world 用的是哪個方法？'
          },
          {
            type: 'quiz',
            label: '確認觀念',
            heading: '檢查一下你學會了',
            question: '下列哪一個敘述是「正確的」？',
            options: [
              { text: 'JS 跟 Java 是同一種語言', correct: false, feedback: '不是喔！名字很像，但完全沒關係。' },
              { text: 'JS 可以讓網頁有互動效果', correct: true, feedback: '答對了！這就是 JS 的核心任務。' },
              { text: 'JS 只能跑在瀏覽器裡', correct: false, feedback: 'JS 也可以跑在 Node.js、手機、伺服器上。' },
              { text: '`console.log` 是用來印 HTML 的', correct: false, feedback: '`console.log` 是印到 console 的，不是 HTML。' }
            ]
          }
        ]
      },
      {
        id: '1.2',
        title: '程式碼跑在哪裡',
        subtitle: '瀏覽器 vs Node.js',
        timeMin: 6,
        steps: [
          {
            type: 'read',
            label: '讀一讀',
            heading: '程式碼跑在哪裡？',
            subheading: '同一段 JS、不同的家',
            paragraphs: [
              'JS 一開始只能跑在「瀏覽器」裡 — 像是 Chrome、Safari、Firefox 都內建了一個 JS 引擎。',
              '後來有人把 JS 引擎挖出來，讓它可以脫離瀏覽器在電腦上跑 — 這就是 `Node.js`。'
            ],
            callout: {
              emoji: '🏠',
              title: '兩種家',
              body: '瀏覽器裡的 JS 可以操作網頁（按鈕、表單）；`Node.js` 裡的 JS 可以讀檔案、跑伺服器、做 CLI 工具。**語法一樣，能用的工具不一樣**。'
            },
            points: [
              '**瀏覽器 JS** 看得到 `document`、`window`、`alert`',
              '**Node.js** 看得到 `process`、`require`、可以讀寫檔案',
              '我們先學的是「兩邊都能用」的核心 JS 語法'
            ]
          },
          {
            type: 'readCode',
            label: '程式碼閱讀',
            heading: '看一段瀏覽器才有的程式碼',
            intro: '點下面任一行，看它在幹什麼。',
            fileName: 'browser-only.js',
            code: 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  alert("你按了！");\n});',
            annotations: [
              { line: 1, text: '從網頁裡找出第一個 `<button>` 元素。`document` 只有瀏覽器有，Node.js 不認識。' },
              { line: 2, text: '叫這顆按鈕「聽」`click` 事件 — 有人按它的時候就執行後面的函式。' },
              { line: 3, text: '彈出一個視窗顯示「你按了！」。`alert` 也只有瀏覽器有。' }
            ],
            callout: {
              emoji: '💡',
              title: '為什麼學這個',
              body: '這就是「DOM 操作」 — 我們會在第 8 章學整套。現在先有印象就好。'
            }
          },
          {
            type: 'quiz',
            label: '小測驗',
            heading: '哪一個只在瀏覽器裡會動？',
            question: '下列哪一段程式碼**只能**在瀏覽器跑，在 Node.js 會壞掉？',
            options: [
              { text: 'console.log("hi")', correct: false, feedback: '`console.log` 兩邊都有喔！' },
              { text: 'alert("hi")', correct: true, feedback: '答對！`alert` 是瀏覽器才有的視窗 API。' },
              { text: '1 + 1', correct: false, feedback: '純算式哪裡都能跑～' },
              { text: 'const x = 10', correct: false, feedback: '變數宣告是核心語法，兩邊都能用。' }
            ]
          },
          {
            type: 'practice',
            label: '程式碼練習',
            heading: '用你現在的瀏覽器查一下',
            intro: '`navigator.userAgent` 會告訴你「我是哪一個瀏覽器」。試試看：',
            command: 'navigator.userAgent',
            hint: '直接打 `navigator.userAgent` 就會印出一長串字。',
            guideSteps: [
              '在左邊橘色框框輸入 `navigator.userAgent`（或點下面那行）',
              '按 **Enter**',
              '會看到一串字串，裡面藏著你的瀏覽器名字、作業系統',
              '👉 如果這在 Node.js 跑會壞掉，因為 Node 沒有 `navigator`'
            ],
            validate: { type: 'regex', pattern: '^\\s*navigator\\.userAgent\\s*;?\\s*$' }
          }
        ]
      },
      {
        id: '1.3',
        title: '打開你的第一個 console',
        subtitle: 'DevTools 入門',
        timeMin: 6,
        steps: [
          {
            type: 'read',
            label: '讀一讀',
            heading: 'DevTools 是什麼？',
            subheading: '瀏覽器送你的免費工具箱',
            paragraphs: [
              '每一個現代瀏覽器都內建一個「開發者工具」（DevTools）。它有很多分頁，最常用的是 `Console`（主控台） — 一個可以打 JS、看結果的地方。',
              '我們前面的「練習」是在網頁裡的迷你 console。**真正的 DevTools 在你瀏覽器右上角的選單裡**，能力強大得多。'
            ],
            callout: {
              emoji: '⌨️',
              title: '快捷鍵',
              body: '- **Mac**：`Cmd` + `Option` + `J`\n- **Windows / Linux**：`Ctrl` + `Shift` + `J`\n\n或者：在任何網頁按右鍵 → 檢查 → 點 Console 分頁。'
            },
            points: [
              '`Console` 可以打 JS 跑跑看',
              '`Elements` 可以看網頁的 HTML 結構',
              '`Network` 可以看網頁跟伺服器的對話',
              '`Sources` 可以暫停程式碼、看每一行怎麼跑（debug 神器）'
            ]
          },
          {
            type: 'practice',
            label: '程式碼練習',
            heading: '在真正的 DevTools 試試看',
            intro: '先在我們的迷你 console 練手感。把下面這行打進去：',
            command: '"我學會了 " + "JS"',
            hint: '兩個字串用 `+` 接起來會變成一個新字串。',
            guideSteps: [
              '在橘色框框輸入 `"我學會了 " + "JS"`（注意有空白）',
              '按 **Enter**',
              '會看到結果 `"我學會了 JS"`',
              '👉 換你打開真正的 DevTools（按上面提到的快捷鍵）也試試'
            ],
            validate: { type: 'regex', pattern: '^\\s*"[^"]*"\\s*\\+\\s*"[^"]*"\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank',
            label: '填空',
            heading: '把結果存起來',
            intro: '用 `const` 宣告一個變數 `msg`，存放字串 `"hello"`。',
            template: 'const ____ = "hello"',
            answer: 'msg',
            hint: '前面說要叫它 `msg`'
          },
          {
            type: 'challenge',
            label: '自由挑戰',
            heading: '寫一個會打招呼的函式',
            intro: '寫一個叫 `greet` 的函式，接收一個名字字串，回傳 `"嗨，名字！"`。例如 `greet("Ella")` 要回傳 `"嗨，Ella！"`。',
            starter: 'function greet(name) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'greet("Ella")', expected: '嗨，Ella！' },
              { call: 'greet("小明")', expected: '嗨，小明！' },
              { call: 'greet("Bob")', expected: '嗨，Bob！' }
            ],
            hints: [
              '用 `return` 把字串送回去',
              '可以用 `+` 把字串接起來：`return "嗨，" + name + "！"`',
              '更帥的寫法：模板字串 `` return `嗨，${name}！` ``'
            ]
          }
        ]
      },
      {
        id: '1.4',
        title: '印出第一行字',
        subtitle: 'console.log 你好',
        timeMin: 4,
        steps: [
          {
            type: 'read',
            label: '讀一讀',
            heading: '印出中文也可以',
            subheading: '不只英文，什麼字都能印',
            paragraphs: [
              '前面我們印過 `Hello, world!`，但 `console.log` 不只能印英文 — 中文、數字、emoji 都可以。',
              '只要把想印的東西用 `"..."` 或 `\'...\'` 包起來，丟進 `console.log()` 的括號裡就行。'
            ],
            callout: {
              emoji: '📝',
              title: '一個小規則',
              body: '字串（文字）一定要用**引號**包起來。不包的話 JS 會以為那是變數名稱，會壞掉。'
            },
            points: [
              '單引號 `\'...\'` 跟雙引號 `"..."` 都可以，**挑一種用就好**',
              '中文、英文、數字、emoji 都能放在字串裡',
              '括號裡沒東西也行 — `console.log()` 會印出一個空行'
            ]
          },
          {
            type: 'practice',
            label: '動手做',
            heading: '印出「你好」',
            intro: '換印中文試試看。',
            command: 'console.log("你好")',
            hint: '記得字串要用引號包起來。',
            guideSteps: [
              '在橘色框框輸入 `console.log("你好")`（或點下面那行）',
              '按 **Enter**',
              '會看到 `"你好"` 印出來',
              '👉 試試看換成你的名字：`console.log("我是 Ella")`'
            ],
            validate: { type: 'regex', pattern: '^\\s*console\\.log\\(\\s*[\"\'][^\"\']+[\"\']\\s*\\)\\s*;?\\s*$' }
          },
          {
            type: 'read',
            label: '讀一讀',
            heading: '一次印很多個東西',
            subheading: '用逗號隔開就好',
            paragraphs: [
              '`console.log` 的括號裡可以放**很多個東西**，用逗號 `,` 隔開，它會幫你一起印出來，中間自動加空格。',
              '例如 `console.log("我", "今年", 18, "歲")` 會印出 `我 今年 18 歲`。'
            ],
            callout: {
              emoji: '💡',
              title: '數字不用引號',
              body: '字串要用引號包，**數字不用** — 直接寫 `18` 就好。寫成 `"18"` 也行，但那會變成「字串型態的 18」，不是真正的數字。'
            },
            points: [
              '逗號 `,` 可以一次傳很多個東西進去',
              '字串包引號、數字不包',
              '中間 JS 會自動加空格'
            ]
          },
          {
            type: 'practice',
            label: '動手做',
            heading: '一次印兩個東西',
            intro: '用逗號把兩段文字串起來印。',
            command: 'console.log("我學了", "JS")',
            hint: '兩個字串中間用 `,` 隔開。',
            guideSteps: [
              '在橘色框框輸入 `console.log("我學了", "JS")`（或點下面那行）',
              '按 **Enter**',
              '會看到兩個字中間自動加了空格',
              '👉 試試看加第三個：`console.log("我學了", "JS", "🎉")`'
            ],
            validate: { type: 'regex', pattern: '^\\s*console\\.log\\(\\s*[\"\'][^\"\']*[\"\']\\s*,\\s*[\"\'][^\"\']*[\"\'].*\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把這行補完',
            intro: '用 `console.log` 印出 `Hi`，把空格補起來。',
            template: 'console.log("____")',
            answer: 'Hi',
            hint: '引號裡是要印出來的內容。'
          },
          {
            type: 'quiz',
            label: '確認觀念',
            heading: '檢查一下',
            question: '下列哪一行會出錯？',
            options: [
              { text: 'console.log("你好")', correct: false, feedback: '正常 — 印出 `你好`。' },
              { text: 'console.log(123)', correct: false, feedback: '正常 — 印出數字 `123`，數字不用引號。' },
              { text: 'console.log(你好)', correct: true, feedback: '答對！沒包引號，JS 會以為 `你好` 是變數名稱，會壞掉。' },
              { text: 'console.log("你", "好")', correct: false, feedback: '正常 — 兩個字串用逗號隔開。' }
            ]
          }
        ]
      },
      {
        id: '1.5',
        title: '計算機模式',
        subtitle: '算式直接打進去',
        timeMin: 4,
        steps: [
          {
            type: 'read',
            label: '讀一讀',
            heading: 'JS 也是一台計算機',
            subheading: '直接打算式，不用 = 號',
            paragraphs: [
              '前面我們已經試過 `1 + 1`，會得到 `2`。JS 內建了**四個基本運算子**：`+`（加）、`-`（減）、`*`（乘）、`/`（除）。',
              '還有兩個少見但實用的：`%`（取餘數，例如 `7 % 3` 是 `1`）跟 `**`（次方，例如 `2 ** 10` 是 `1024`）。'
            ],
            callout: {
              emoji: '🧮',
              title: '運算優先順序',
              body: '跟數學課一樣 — 先乘除後加減。想改順序就用**括號**：`(1 + 2) * 3` 是 `9`，`1 + 2 * 3` 是 `7`。'
            },
            points: [
              '`+` `-` `*` `/` 是四則運算',
              '`%` 是取餘數，`**` 是次方',
              '用括號 `()` 改變計算順序'
            ]
          },
          {
            type: 'practice',
            label: '動手做',
            heading: '算個複雜一點的',
            intro: '試試先乘後加。',
            command: '3 + 4 * 5',
            hint: '答案不是 35 喔，是 23（因為先算 4 * 5）。',
            guideSteps: [
              '在橘色框框輸入 `3 + 4 * 5`（或點下面那行）',
              '按 **Enter**',
              '會看到答案 `23`',
              '👉 換成 `(3 + 4) * 5` 試試，這次會是 `35`'
            ],
            validate: { type: 'regex', pattern: '^\\s*3\\s*\\+\\s*4\\s*\\*\\s*5\\s*;?\\s*$' }
          },
          {
            type: 'practice',
            label: '動手做',
            heading: '取餘數玩玩看',
            intro: '`%` 在判斷「能不能整除」時超有用。',
            command: '10 % 3',
            hint: '`10 / 3` 是 3 餘 1，所以 `10 % 3` 是 `1`。',
            guideSteps: [
              '在橘色框框輸入 `10 % 3`',
              '按 **Enter**',
              '會看到 `1`（10 除以 3 餘 1）',
              '👉 想知道某數是不是偶數？看 `% 2` 是不是 `0` 就行'
            ],
            validate: { type: 'regex', pattern: '^\\s*10\\s*%\\s*3\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '寫個次方',
            intro: '`2` 的 `10` 次方該怎麼寫？',
            template: '2 ____ 10',
            answer: '**',
            hint: '次方用兩個星號。'
          },
          {
            type: 'quiz',
            label: '確認觀念',
            heading: '哪個答案對？',
            question: '`(2 + 3) * 4 - 1` 的結果是？',
            options: [
              { text: '19', correct: true, feedback: '答對！先算括號 (2+3)=5，再 5*4=20，最後 -1 = 19。' },
              { text: '16', correct: false, feedback: '差一點 — 別忘了最後要減 1。' },
              { text: '13', correct: false, feedback: '忘了括號優先 — 要先算 (2+3) 喔。' },
              { text: '21', correct: false, feedback: '太大了，最後要 -1。' }
            ]
          }
        ]
      },
      {
        id: '1.6',
        title: '把 HTML 跟 JS 接起來',
        subtitle: '<script> 標籤怎麼用',
        timeMin: 5,
        steps: [
          {
            type: 'read',
            label: '讀一讀',
            heading: 'JS 怎麼住進網頁裡？',
            subheading: '透過 `<script>` 標籤',
            paragraphs: [
              '你前面在 console 打的程式碼，關掉瀏覽器就沒了。要讓 JS **跟著網頁一起跑**，就要把它放進 HTML 裡。',
              '有兩種寫法：**寫在 HTML 裡**（內嵌）或**放在另一個 .js 檔**（外部引入）。實務上幾乎都用外部引入，比較好維護。'
            ],
            callout: {
              emoji: '📄',
              title: '兩種寫法',
              body: '內嵌：`<script>console.log("hi")</script>`\n\n外部：`<script src="app.js"></script>`'
            },
            points: [
              '`<script>` 標籤是 HTML 跟 JS 的橋樑',
              '`src="..."` 用來指定外部 JS 檔的路徑',
              '通常放在 `</body>` 前面，讓網頁先載入畫面再跑 JS'
            ]
          },
          {
            type: 'readCode',
            label: '程式碼閱讀',
            heading: '一個完整的小網頁',
            intro: '點下面任一行，看它在做什麼。',
            fileName: 'index.html',
            code: '<!doctype html>\n<html>\n<body>\n  <h1 id="title">嗨</h1>\n  <script src="app.js"></script>\n</body>\n</html>',
            annotations: [
              { line: 1, text: '`<!doctype html>` 告訴瀏覽器這是 HTML5 文件。每個 HTML 檔開頭都要寫。' },
              { line: 4, text: '一個 `<h1>` 標題，`id="title"` 是給 JS 用來抓它的識別碼。' },
              { line: 5, text: '`<script src="app.js">` 載入同資料夾下的 `app.js`。放在 `</body>` 前是好習慣 — 確保畫面先顯示再跑 JS。' }
            ],
            callout: {
              emoji: '🔗',
              title: '路徑要對',
              body: '`src="app.js"` 表示「跟 HTML 同一個資料夾下的 app.js」。放錯資料夾就會 `404 Not Found`。'
            }
          },
          {
            type: 'readCode',
            label: '程式碼閱讀',
            heading: '對應的 app.js 長這樣',
            intro: '這就是會跑的那一段 JS。',
            fileName: 'app.js',
            code: 'const title = document.getElementById("title");\ntitle.textContent = "我是 JS 改的！";\nconsole.log("頁面載入完成");',
            annotations: [
              { line: 1, text: '從網頁裡抓出 `id="title"` 的那顆元素，存在變數 `title` 裡。' },
              { line: 2, text: '把那顆元素的文字改成 `"我是 JS 改的！"`。重新整理就會看到 `<h1>` 從「嗨」變成「我是 JS 改的！」。' },
              { line: 3, text: '在 DevTools console 印一句話 — 確認 JS 真的有跑。' }
            ],
            callout: {
              emoji: '✨',
              title: '這就是「網頁互動」',
              body: 'HTML 寫好內容，JS 動態改它 — 後面所有的按鈕、表單、動畫，本質都是這件事。'
            }
          },
          {
            type: 'fillBlank',
            label: '補一補',
            heading: '把標籤補完',
            intro: '要載入名為 `main.js` 的外部 JS 檔，標籤該怎麼寫？',
            template: '<script src="____"></script>',
            answer: 'main.js',
            hint: '把檔名填進去。'
          },
          {
            type: 'quiz',
            label: '確認觀念',
            heading: '`<script>` 放哪裡比較好？',
            question: '一般來說，`<script src="app.js"></script>` 建議放在哪？',
            options: [
              { text: '`<head>` 裡面最上面', correct: false, feedback: '放在 head 會在畫面顯示前就跑，使用者會看到空白頁等比較久。' },
              { text: '`</body>` 結束標籤之前', correct: true, feedback: '答對！這樣畫面會先載入，JS 再跑，使用者體驗比較好。' },
              { text: '`<body>` 裡面最上面', correct: false, feedback: '會在內容載入前就執行，可能抓不到還沒生出來的元素。' },
              { text: 'HTML 檔最外面', correct: false, feedback: '`<script>` 一定要放在 `<html>` 標籤裡面才會被處理。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2, number: '02', tag: '基礎',
    title: '你的第一段 JS', subtitle: '變數、console、寫個小腳本',
    lessons: [
      {
        id: '2.1', title: '變數是什麼', subtitle: '給一個名字記住東西', timeMin: 5,
        steps: [
          {
            type: 'read', label: '開場', heading: '變數 = 一個有名字的盒子', subheading: '把東西存起來，之後再用',
            paragraphs: [
              '寫程式很常要「記住一個值」 — 例如使用者的名字、購物車金額、按鈕被按過幾次。這時候就要用**變數**。',
              '變數就像一個**有貼標籤的盒子** — 標籤就是變數名稱，盒子裡放著值。要用的時候叫它的名字就行。'
            ],
            callout: { emoji: '📦', title: '想像一下', body: '你說「打開放鑰匙的抽屜」 — 沒人會把整個抽屜搬給你。`name` 就像「放鑰匙的抽屜」，JS 自動知道你要的是裡面的東西。' },
            points: [
              '宣告語法：`const name = "Ella"`',
              '`const` 是關鍵字（下節說），`name` 是變數名，`"Ella"` 是值',
              '宣告之後叫變數名就會拿到值'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '宣告你的第一個變數',
            intro: '把你的名字存進變數，然後印出來。',
            command: 'const name = "Ella"; console.log(name)', hint: '`const`、變數名、`=`、值，最後 `console.log` 印出來。',
            guideSteps: [
              '在橘色框框輸入 `const name = "Ella"; console.log(name)`（換成你的名字）',
              '按 **Enter**',
              '會看到名字印出來',
              '👉 試試 `console.log("嗨，" + name)`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=\\s*[\"\'][^\"\']*[\"\']\\s*;\\s*console\\.log\\(\\s*\\w+\\s*\\)\\s*;?\\s*$' }
          },
          {
            type: 'read', label: '讀一讀', heading: '變數可以裝任何東西', subheading: '字串、數字、true/false 都行',
            paragraphs: [
              '盒子不挑東西放。`const age = 18`、`const isVIP = true`、`const tags = ["js", "css"]` 都可以。',
              '同一個變數**一個時刻只能裝一個值**。要記住很多東西就宣告很多個變數。'
            ],
            points: [
              '數字：`const count = 0`',
              '字串：`const greeting = "嗨"`',
              '布林：`const ok = true`',
              '陣列：`const list = [1, 2, 3]`（後面章節詳細講）'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '把宣告補完',
            intro: '宣告一個變數 `pi`，值是 `3.14`。',
            template: 'const ____ = 3.14', answer: 'pi', hint: '變數名稱就是「叫它什麼」。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個關於變數的敘述是**正確的**？',
            options: [
              { text: '變數一定要先用過才能宣告', correct: false, feedback: '相反 — 一定要先宣告才能用。' },
              { text: '變數就像一個有名字的容器，可以存值', correct: true, feedback: '答對！這就是變數的核心概念。' },
              { text: '一個變數可以同時存兩個值', correct: false, feedback: '一個變數一個時間只能裝一個值。' },
              { text: '變數名稱必須是英文', correct: false, feedback: 'JS 支援 Unicode，理論上中文也行（但慣例上不這樣寫）。' }
            ]
          }
        ]
      },
      {
        id: '2.2', title: 'let、const、var', subtitle: '三兄弟的差別', timeMin: 6,
        steps: [
          {
            type: 'read', label: '開場', heading: '三種宣告，三種個性', subheading: 'const、let、var',
            paragraphs: [
              'JS 有三個關鍵字可以宣告變數：`const`、`let`、`var`。功能類似，但**規則不一樣**。',
              '結論先講：**預設用 `const`、要改值才用 `let`、`var` 不要用**。理由下面講。'
            ],
            callout: { emoji: '🎯', title: '一句話分辨', body: '`const` = 不能再改的盒子\n\n`let` = 可以再改的盒子\n\n`var` = 上古時代的盒子（有很多坑）' },
            points: [
              '`const`：宣告之後不能再用 `=` 改值',
              '`let`：可以重新指派 `=`',
              '`var`：可以重新指派，但**作用域不照常理**',
              '寫慣 `const`，迫不得已才用 `let`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'const 跟 let 的差別',
            intro: '一段程式看清楚。', fileName: 'const-let.js',
            code: 'const a = 1;\nlet b = 2;\n\nb = 10;\nconsole.log(b);\n\na = 99;',
            annotations: [
              { line: 1, text: '`const` 宣告 `a` = 1。' },
              { line: 2, text: '`let` 宣告 `b` = 2。' },
              { line: 4, text: '`b` 是 `let`，重新指派沒問題。' },
              { line: 5, text: '印出 `10`。' },
              { line: 7, text: '`a` 是 `const`，這行**會直接報錯 TypeError: Assignment to constant variable**。' }
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: 'var 為什麼不要用？', subheading: '它有三個雷',
            paragraphs: [
              '`var` 是 ES6 之前唯一的宣告方式。它有三個常踩的坑：'
            ],
            callout: { emoji: '⚠️', title: 'var 的三個雷', body: '1. **沒有區塊作用域** — 在 `if`/`for` 裡宣告，外面也看得到\n2. **會 hoisting** — 還沒寫到那行就已經存在（值是 undefined）\n3. **可以重複宣告** — 同一個變數 `var x` 寫兩次不會報錯，容易蓋掉舊值' },
            points: [
              '`let` / `const` 修掉了這三個坑',
              '現代 JS 程式碼基本不會看到 `var`',
              '看別人舊程式有 `var` 就知道是「上古時代」的寫法'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '改變一個 let 的值',
            intro: '宣告一個 `let count = 0`，然後改成 `5`。',
            command: 'let count = 0; count = 5; console.log(count)', hint: '`let` 才能 `=` 改值，`const` 不行。',
            guideSteps: [
              '輸入 `let count = 0; count = 5; console.log(count)`',
              '按 **Enter**',
              '會印出 `5`',
              '👉 試試把 `let` 改成 `const` — 會報錯'
            ],
            validate: { type: 'regex', pattern: '^\\s*let\\s+\\w+\\s*=.+;\\s*\\w+\\s*=.+;\\s*console\\.log\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對關鍵字',
            intro: '一個之後**不會改值**的圓周率變數，要用哪個關鍵字？',
            template: '____ pi = 3.14', answer: 'const', hint: '不會改值就用最嚴格的那個。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下面哪一行**會報錯**？',
            options: [
              { text: 'const a = 1; a = 2;', correct: true, feedback: '答對！`const` 不能重新指派，這行會 TypeError。' },
              { text: 'let b = 1; b = 2;', correct: false, feedback: '`let` 可以改，正常。' },
              { text: 'const obj = { x: 1 }; obj.x = 2;', correct: false, feedback: '`const` 鎖變數本身，不鎖物件內容。改屬性 OK。' },
              { text: 'let c; c = 5;', correct: false, feedback: '`let` 可以先宣告後指派，正常。' }
            ]
          }
        ]
      },
      {
        id: '2.3', title: '命名規則', subtitle: '駝峰跟禁忌字', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '變數叫什麼有規定', subheading: '法律規定 + 業界慣例',
            paragraphs: [
              'JS 對變數名有**硬規則**（違反就報錯）跟**軟慣例**（違反不會錯但很怪）。',
              '硬規則：只能用**英文字母、數字、底線 `_`、錢字 `$`**；**不能以數字開頭**；**不能跟保留字撞名**（例如 `const`、`if`、`return`）。',
              '軟慣例：JS 圈用 **camelCase**（駝峰式）— 第一個字小寫，後面每個單字首字母大寫，例如 `userName`、`isLoggedIn`。'
            ],
            callout: { emoji: '🐪', title: '為什麼叫駝峰', body: '`thisIsCamelCase` — 大寫字母長得像駱駝的駝峰。Java、JS、Swift 都用這套。Python 跟 Ruby 是用 `snake_case`（蛇形）。' },
            points: [
              '能用：字母、數字、`_`、`$`',
              '不能：開頭數字、空白、`-`、保留字',
              '慣例：**camelCase**，不要用 `snake_case`',
              '布林變數常用 `is` / `has` 開頭：`isReady`、`hasError`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '好名字 vs 爛名字',
            intro: '看一下哪個名字比較好。', fileName: 'naming.js',
            code: '// 不好\nconst x = "Ella";\nconst d = 86400;\nconst flag = true;\n\n// 好\nconst userName = "Ella";\nconst secondsPerDay = 86400;\nconst isLoggedIn = true;',
            annotations: [
              { line: 2, text: '`x` 沒人知道在幹嘛。' },
              { line: 3, text: '`d` — 是 distance？date？days？看不出來。' },
              { line: 4, text: '`flag` 太籠統 — 什麼旗子？' },
              { line: 7, text: '`userName` 一看就知道是使用者名字。' },
              { line: 8, text: '`secondsPerDay` 連單位都講清楚。' },
              { line: 9, text: '`isLoggedIn` 是布林一目了然。' }
            ],
            callout: { emoji: '💡', title: '老話一句', body: '寫程式時你以為自己看得懂，**三個月後的你不會**。給變數**有意義的名字**是省自己時間。' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '改寫成 camelCase',
            intro: '把 `user_age` 改寫成 JS 慣例的駝峰式。',
            template: 'const ____ = 18', answer: 'userAge', hint: '駝峰：第一個字小寫、後面單字首字母大寫，**不用底線**。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪個名字會報錯？',
            question: '下面哪個變數名**會讓 JS 直接報語法錯誤**？',
            options: [
              { text: 'const $price = 100', correct: false, feedback: '`$` 是合法字元，沒問題。' },
              { text: 'const _hidden = "x"', correct: false, feedback: '`_` 是合法字元，沒問題。' },
              { text: 'const 2nd = "Bob"', correct: true, feedback: '答對！變數名**不能以數字開頭**，會 SyntaxError。' },
              { text: 'const isReady = false', correct: false, feedback: '完全合法又是好名字。' }
            ]
          }
        ]
      },
      {
        id: '2.4', title: '字串跟數字', subtitle: '引號內外的世界', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '字串：用引號包起來的字', subheading: '單引號、雙引號、反引號',
            paragraphs: [
              '字串（string）就是文字。寫的時候要用**引號**包起來，告訴 JS「這是文字、不是程式碼」。',
              'JS 提供三種引號：`\'單引號\'`、`"雙引號"`、`` `反引號` ``。**單雙引號功能一樣**，挑一個用就好；反引號是模板字串（之後會學）。'
            ],
            callout: { emoji: '✍️', title: '小細節', body: '字串裡如果要放引號，要用**另一種**：`"她說 \'嗨\'"`、`\'他叫 "Bob"\'`。或用反斜線跳脫：`"她說 \\"嗨\\""`。' },
            points: [
              '`"hi"` 跟 `\'hi\'` 完全一樣',
              '字串可以是空的：`""`',
              '可以接：`"a" + "b"` 是 `"ab"`',
              '長度：`"hello".length` 是 `5`'
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: '數字：不用引號', subheading: '整數、小數、運算',
            paragraphs: [
              '數字（number）不用引號，直接寫：`18`、`3.14`、`-7`。JS 沒有區分整數跟浮點數 — 全部都叫 `number`。',
              '可以做四則運算：`+ - * / %`（取餘）、`**`（次方）。**運算優先順序**跟數學課一樣 — 先乘除後加減，括號優先。'
            ],
            callout: { emoji: '⚠️', title: '一個小陷阱', body: '`"5" + 3` 結果是 `"53"`（字串接起來），不是 `8`！JS 看到 `+` 一邊是字串就**全部當字串處理**。減乘除沒這個問題。' },
            points: [
              '整數、小數都是 `number`',
              '`+ - * / %` 四則 + 取餘',
              '`**` 是次方：`2 ** 10` 是 `1024`',
              '注意 `"5" + 3` 跟 `5 + 3` 結果不一樣'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '混合用看看',
            intro: '宣告一個數字 + 一個字串，把它們組起來印出來。',
            command: 'const age = 18; console.log("我今年 " + age + " 歲")', hint: '數字跟字串用 `+` 接起來，數字會自動變字串。',
            guideSteps: [
              '輸入 `const age = 18; console.log("我今年 " + age + " 歲")`',
              '按 **Enter**',
              '會看到 `我今年 18 歲`',
              '👉 試試 `age + 1` — 注意只有 `+`、`age` 一起在前面才是「數字加 1」'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*console\\.log\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '把這個數字變字串',
            intro: '把數字 `100` 寫成字串，要怎麼包？',
            template: 'const price = ____', answer: '"100"', hint: '用引號包起來。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '搞清楚 + 號',
            question: '`"3" + 2 + 1` 的結果是？',
            options: [
              { text: '`6`', correct: false, feedback: '不是 — 從左到右算，看到字串就接起來。' },
              { text: '`"321"`', correct: true, feedback: '答對！`"3" + 2` 變 `"32"`、`"32" + 1` 變 `"321"`。' },
              { text: '`"33"`', correct: false, feedback: '計算順序不對。' },
              { text: '會報錯', correct: false, feedback: 'JS 很包容，這完全合法。' }
            ]
          }
        ]
      },
      {
        id: '2.5', title: 'console 不只 log', subtitle: 'warn、error、table', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'console 是個工具箱', subheading: '不只會 log，還有警告、錯誤、表格',
            paragraphs: [
              '`console.log` 是最常用的印出工具，但 `console` 物件還有其他方法 — 可以印**警告**、**錯誤**、**表格**等等，幫你 debug 時看得更清楚。'
            ],
            callout: { emoji: '🎨', title: '在 DevTools 裡', body: '`warn` 會用黃色背景顯示、`error` 用紅色、`table` 把陣列或物件畫成漂亮的表格。練習用的迷你 console 顯示比較簡單，但行為一樣。' },
            points: [
              '`console.log(...)` — 一般訊息',
              '`console.warn(...)` — 黃色警告',
              '`console.error(...)` — 紅色錯誤（**程式不會停**，只是顯示）',
              '`console.table([{a:1, b:2}])` — 印成表格',
              '`console.group("標題")` / `console.groupEnd()` — 把多個 log 收成一組'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '看一段用了多個 console 方法的程式',
            intro: '感受一下差異。', fileName: 'console-tools.js',
            code: 'console.log("一般訊息");\nconsole.warn("這是警告：API key 快過期");\nconsole.error("錯誤：找不到使用者");\n\nconst users = [\n  { name: "Ella", age: 25 },\n  { name: "Bob", age: 30 }\n];\nconsole.table(users);',
            annotations: [
              { line: 1, text: '最普通的 log。' },
              { line: 2, text: 'DevTools 會用黃色背景 + ⚠️ icon。' },
              { line: 3, text: '紅色背景 + ❌ icon — 但程式還是繼續跑。要真的停下要用 `throw`（後面講）。' },
              { line: 9, text: '把陣列畫成有欄位的表格，超適合看資料結構。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '試試 warn',
            intro: '印一個警告訊息。',
            command: 'console.warn("小心")', hint: '跟 `log` 用法一樣，只是換成 `warn`。',
            guideSteps: [
              '輸入 `console.warn("小心")`',
              '按 **Enter**',
              '會印出警告',
              '👉 試試 `console.error("壞掉了")`'
            ],
            validate: { type: 'regex', pattern: '^\\s*console\\.warn\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`console.error("oops")` 之後，下一行程式碼會怎樣？',
            options: [
              { text: '不會執行，程式停在 error', correct: false, feedback: '`console.error` 只是**顯示**錯誤訊息，不會停程式。要停程式要用 `throw`。' },
              { text: '會繼續執行，只是 console 顯示紅色', correct: true, feedback: '答對！這也是它跟 `throw` 最大的差別。' },
              { text: '會跳出視窗', correct: false, feedback: '那是 `alert` 的工作。' },
              { text: '直接關閉瀏覽器', correct: false, feedback: '太誇張了 😅' }
            ]
          }
        ]
      },
      {
        id: '2.6', title: '寫個小腳本', subtitle: '用 prompt 跟使用者要資料', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'prompt — 跟使用者要一行字', subheading: '瀏覽器內建的對話框',
            paragraphs: [
              '`prompt("題目")` 會跳出一個對話框，使用者輸入文字、按確定，這行就**回傳那個字串**。按取消的話回傳 `null`。',
              '這是一個**瀏覽器才有**的 API（Node.js 沒有）。實務上很少用（醜、會擋住整個頁面），但學的時候很方便，可以快速做互動。'
            ],
            callout: { emoji: '💬', title: '注意', body: '`prompt` **永遠回傳字串**。即使使用者輸入 `42`，你拿到的是字串 `"42"`，不是數字 `42`。要計算的話要用 `Number(...)` 轉。' },
            points: [
              '`const name = prompt("叫什麼名字？")`',
              '回傳值：字串（按確定）或 `null`（按取消）',
              '要算數字：`Number(prompt("年齡？"))`',
              '搭配 `alert("..")` 可以做簡單的 Q&A 對話'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '一個招呼腳本',
            intro: '完整 prompt → 處理 → alert 的流程。', fileName: 'greeting.js',
            code: 'const name = prompt("你叫什麼名字？");\nconst age = Number(prompt("你幾歲？"));\n\nif (age >= 18) {\n  alert("嗨 " + name + "，你是成年人了！");\n} else {\n  alert("嗨 " + name + "，還有 " + (18 - age) + " 年才成年");\n}',
            annotations: [
              { line: 1, text: '彈出第一個對話框問名字。' },
              { line: 2, text: '`prompt` 回字串，套上 `Number()` 轉成數字才能做加減。' },
              { line: 4, text: '用 `if` 判斷年齡（流程控制下章學）。' },
              { line: 5, text: '`alert` 彈視窗顯示訊息。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '把 prompt 的字串轉成數字',
            intro: '使用者輸入身高，但 `prompt` 回的是字串。要算 BMI 前要轉成數字。',
            template: 'const height = ____(prompt("身高(m)?"))', answer: 'Number', hint: 'JS 內建一個函式名稱就是它。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪個會出問題？',
            question: '`const n = prompt("數字?"); const sum = n + 1;` 使用者輸入 `5`，`sum` 會是？',
            options: [
              { text: '`6`', correct: false, feedback: '陷阱題！`prompt` 回字串。' },
              { text: '`"51"`', correct: true, feedback: '答對！`"5" + 1` 是字串相接，變 `"51"`。要算數要 `Number(n) + 1`。' },
              { text: '`undefined`', correct: false, feedback: '不會 undefined — `+` 對任何值都有定義。' },
              { text: '會報錯', correct: false, feedback: 'JS 很包容，這合法。' }
            ]
          }
        ]
      },
      {
        id: '2.7', title: '註解', subtitle: '// 跟 /* */', timeMin: 3,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '註解 — 寫給人看的字', subheading: 'JS 會跳過它',
            paragraphs: [
              '註解是程式碼裡**寫給人看**的說明，JS 完全忽略。寫註解是為了：解釋為什麼這樣寫、提醒自己（或同事）、暫時把一段程式碼關掉。',
              'JS 有兩種註解：**單行** `//` 跟 **多行** `/* */`。'
            ],
            callout: { emoji: '🗒️', title: '寫註解的小哲學', body: '**好的程式碼會自己說話** — 變數名取好、函式邏輯清楚就不太需要註解。註解最該寫的是**為什麼**這樣做（而不是「在做什麼」）。' },
            points: [
              '`// 單行註解` — 到行尾為止都忽略',
              '`/* 多行 */` — 兩個之間都忽略，可跨多行',
              '不要寫太多廢話註解（例如 `// 加一` 寫在 `i++` 旁）',
              '暫時關掉一段程式碼可以用註解包起來'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '看兩種註解',
            intro: '感受用法。', fileName: 'comments.js',
            code: '// 單行註解\nconst tax = 0.05; // 稅率（後面這段也是註解）\n\n/*\n  多行註解\n  可以寫很多行\n  常用來寫檔案說明\n*/\n\n// 暫時把這行關掉，不想跑\n// console.log("debug");',
            annotations: [
              { line: 1, text: '`//` 到行尾為止。' },
              { line: 2, text: '`//` 也可以寫在程式碼後面。' },
              { line: 4, text: '`/* */` 多行包起來。' },
              { line: 11, text: '常見技巧 — 用 `//` 暫時關掉某行，要用再拿掉。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '註解這行',
            intro: '把下面這行變成註解 — 不要讓 JS 跑它。',
            template: '____ console.log("debug")', answer: '//', hint: '單行註解的符號。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼要寫註解？',
            options: [
              { text: '讓程式跑得更快', correct: false, feedback: '註解被 JS 忽略，**不影響速度**。' },
              { text: '解釋為什麼這樣寫、提醒自己跟同事', correct: true, feedback: '答對！註解的核心目的就是「人與人之間的溝通」。' },
              { text: '增加程式碼的功能', correct: false, feedback: 'JS 完全忽略註解，不影響功能。' },
              { text: '為了應付期末考', correct: false, feedback: '😅 真正的答案是「為了三個月後的自己看得懂」。' }
            ]
          }
        ]
      },
      {
        id: '2.8', title: '邊寫邊查', subtitle: 'MDN 的正確用法', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'MDN — 工程師的維基百科', subheading: '寫 JS 不查資料是不可能的',
            paragraphs: [
              '**沒有人能背完 JS 所有 API**。專業工程師也是一直在查資料。最權威、最可信的查詢來源是 **MDN Web Docs**（Mozilla 維護）。',
              '網址：`developer.mozilla.org`，有正體中文版（部分翻譯）。Google 搜任何 JS API 通常排第一名就是它。'
            ],
            callout: { emoji: '🔍', title: '搜尋技巧', body: '查 `Array.prototype.map`、查 `console.log MDN`、查 `JavaScript fetch MDN`。**關鍵字後面加「MDN」**幾乎都會搜到對的頁面。' },
            points: [
              'MDN 是最權威的 Web/JS 文件',
              '每個方法都有：語法、參數、回傳值、範例、瀏覽器支援度',
              '英文版資料最完整、最新',
              '中文版部分翻譯，看不懂可以對照英文'
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: '一頁 MDN 文件的結構', subheading: '怎麼看才不會迷路',
            paragraphs: [
              '舉例：`String.prototype.slice` 的 MDN 頁長這樣：'
            ],
            callout: { emoji: '📖', title: 'MDN 頁面常見區塊', body: '1. **Syntax**（語法）— 怎麼呼叫\n2. **Parameters**（參數）— 每個參數的意義\n3. **Return value**（回傳值）— 給你什麼東西\n4. **Examples**（範例）— **這是最有用的部分**\n5. **Browser compatibility**（瀏覽器相容性）— 哪些瀏覽器支援' },
            points: [
              '看不懂語法描述？**直接跳到 Examples**',
              '範例都可以複製貼到 console 跑',
              '`Browser compatibility` 是你的救星 — 不確定能不能用就翻這裡'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '搜尋技巧',
            intro: '想查 `Array.prototype.filter` 怎麼用，Google 怎麼打最快找到 MDN？',
            template: 'Array filter ____', answer: 'MDN', hint: '在搜尋關鍵字後面加 4 個字母。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '工程師查 MDN 時最常看的是哪一段？',
            options: [
              { text: 'Syntax', correct: false, feedback: '會看，但通常不會卡在這。' },
              { text: 'Examples', correct: true, feedback: '答對！直接看範例最快搞懂。' },
              { text: 'See also', correct: false, feedback: '相關連結，不是主菜。' },
              { text: 'License', correct: false, feedback: '😅 沒人看授權條款。' }
            ]
          }
        ]
      },
      {
        id: '2.9', title: '常見錯誤訊息', subtitle: '看懂紅字', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '看懂紅字是基本功', subheading: '錯誤訊息其實很有用',
            paragraphs: [
              '剛開始學的人看到 console 紅字會緊張。其實**錯誤訊息是 JS 在幫你**，它告訴你「哪裡壞掉、為什麼壞掉」。',
              'JS 的錯誤分幾種，最常見的三種：`SyntaxError`、`ReferenceError`、`TypeError`。'
            ],
            callout: { emoji: '📛', title: '三大錯誤類型', body: '**SyntaxError**（語法錯）：程式碼寫錯字、漏括號\n\n**ReferenceError**（找不到變數）：用了沒宣告的東西\n\n**TypeError**（型別錯）：對的東西做了它不會的事' },
            points: [
              '看錯誤訊息**先看類型** — 三種錯通常意義不同',
              '看**檔名:行號** — 知道錯在哪',
              '看訊息內容 — 通常會告訴你問題是什麼',
              '看 stack trace — 從哪一路呼叫過來的'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三種錯誤長什麼樣',
            intro: '看一下實際的錯誤訊息。', fileName: 'three-errors.js',
            code: '// SyntaxError\nconst x = ;\n// → Uncaught SyntaxError: Unexpected token \';\'\n\n// ReferenceError\nconsole.log(notDefined);\n// → Uncaught ReferenceError: notDefined is not defined\n\n// TypeError\nconst n = null;\nn.foo;\n// → Uncaught TypeError: Cannot read properties of null (reading \'foo\')',
            annotations: [
              { line: 2, text: '`=` 後面什麼都沒有 → 語法不完整。' },
              { line: 6, text: '`notDefined` 從來沒宣告過 → 找不到。' },
              { line: 11, text: '`null` 不是物件，沒辦法讀 `.foo`。最常見的 TypeError。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '故意製造一個錯誤',
            intro: '看看真正的錯誤長怎樣。',
            command: 'undefinedVariable', hint: '直接打一個沒宣告的名字。',
            guideSteps: [
              '輸入 `undefinedVariable`（一個從未宣告的名字）',
              '按 **Enter**',
              '會看到 `ReferenceError`',
              '👉 試試 `null.foo` 看 `TypeError`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '配對錯誤類型',
            question: '`const arr = []; arr.foo();` 會丟出哪一種錯？',
            options: [
              { text: 'SyntaxError', correct: false, feedback: '語法完全合法。' },
              { text: 'ReferenceError', correct: false, feedback: '`arr` 有宣告，找得到。' },
              { text: 'TypeError', correct: true, feedback: '答對！`arr.foo` 是 `undefined`，呼叫 undefined 就 TypeError。' },
              { text: 'RangeError', correct: false, feedback: 'Range 是「範圍超出」（例如陣列長度太大），跟這題無關。' }
            ]
          }
        ]
      },
      {
        id: '2.10', title: '小練習：算 BMI', subtitle: '把學過的串起來', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '把這章學的東西串起來', subheading: '寫一個 BMI 計算函式',
            paragraphs: [
              'BMI（身體質量指數）= 體重(kg) ÷ 身高(m)²。例如體重 70kg、身高 1.75m，BMI 是 `70 / (1.75 * 1.75) ≈ 22.86`。',
              '你的任務：寫一個函式 `bmi(weight, height)` 算出 BMI，**四捨五入到小數第一位**回傳。'
            ],
            callout: { emoji: '🧮', title: '提示', body: 'JS 有內建 `Math.round(x)` 四捨五入到整數。要保留 1 位小數，技巧是 `Math.round(x * 10) / 10`。' },
            points: [
              '函式語法（下章會詳細學）：`function bmi(w, h) { return ... }`',
              '次方可以用 `h * h` 或 `h ** 2`',
              '小數位數：`Math.round(x * 10) / 10`'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '寫個 bmi 函式',
            intro: '完成 `bmi(weight, height)` 函式，回傳四捨五入到小數第 1 位的 BMI 值。',
            starter: 'function bmi(weight, height) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'bmi(70, 1.75)', expected: 22.9 },
              { call: 'bmi(60, 1.6)', expected: 23.4 },
              { call: 'bmi(80, 1.8)', expected: 24.7 }
            ],
            hints: [
              '先算 `weight / (height * height)`',
              '存到一個變數，再 `Math.round(x * 10) / 10`',
              '一行寫法：`return Math.round(weight / (height * height) * 10) / 10`'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '小數位數技巧',
            intro: '把任意數 `x` 四捨五入到小數第一位的技巧:',
            template: 'Math.round(x * ____) / 10', answer: '10', hint: '先乘 10 變整數、四捨五入、再除回。'
          },
          {
            type: 'quiz', label: '回顧', heading: '這章的關鍵字',
            question: '這章學的概念，下列哪個**不是**這章重點？',
            options: [
              { text: '變數宣告（const / let）', correct: false, feedback: '這章核心之一。' },
              { text: '命名慣例（camelCase）', correct: false, feedback: '2.3 學的。' },
              { text: 'console 各種方法', correct: false, feedback: '2.5 學的。' },
              { text: '事件冒泡', correct: true, feedback: '答對！事件冒泡是第 8 章的內容，這章還沒學。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3, number: '03', tag: '基礎',
    title: '資料型別與運算', subtitle: '字串、數字、布林、型別轉換',
    lessons: [
      {
        id: '3.1', title: '七種型別大盤點', subtitle: 'JS 的基本資料型別', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'JS 有七種「型別」', subheading: '每個值都屬於其中一種',
            paragraphs: [
              '每一個你寫出來的值,JS 都會幫它**貼上一個型別標籤**。寫 `123` 是 number、寫 `"嗨"` 是 string、寫 `true` 是 boolean。',
              '原始型別(primitive)有 6 種:`string`、`number`、`boolean`、`undefined`、`null`、`symbol`(再加 ES2020 的 `bigint`)。剩下的全部叫 `object`(物件、陣列、函式都是)。'
            ],
            callout: { emoji: '🏷️', title: '為什麼要知道型別', body: '型別決定**這個值能做什麼**。字串能 `.length`、數字能 `+ - * /`、布林能放進 `if`。搞錯型別是新手最常見的 bug 來源。' },
            points: [
              '原始型別:`string` / `number` / `boolean` / `undefined` / `null` / `symbol` / `bigint`',
              '其他全部是 `object`(包含陣列、函式)',
              '用 `typeof 變數` 可以查型別',
              '原始型別**值會複製**,物件**會共享參考**(下章詳講)'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '用 typeof 查型別',
            intro: '`typeof` 是一個關鍵字,後面接值就會回傳型別字串。',
            command: 'typeof "hello"', hint: '回傳字串 `"string"`。',
            guideSteps: [
              '輸入 `typeof "hello"`',
              '按 **Enter**',
              '會看到 `"string"`',
              '👉 試試 `typeof 123`、`typeof true`、`typeof undefined`'
            ],
            validate: { type: 'regex', pattern: '^\\s*typeof\\s+.+;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '判斷型別',
            intro: '`typeof []` 會回傳哪個字串?',
            template: 'typeof [] === "____"', answer: 'object', hint: '陣列其實是「物件」的一種。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個**不是** JS 的原始型別?',
            options: [
              { text: 'string', correct: false, feedback: '是原始型別。' },
              { text: 'array', correct: true, feedback: '答對!陣列是 object,不是原始型別。' },
              { text: 'boolean', correct: false, feedback: '是原始型別。' },
              { text: 'undefined', correct: false, feedback: '是原始型別。' }
            ]
          }
        ]
      },
      {
        id: '3.2', title: '字串拼接與模板字串', subtitle: '+ 跟 ${} 的差別', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種拼字串的方式', subheading: '老派 `+` vs 新派 `` `${}` ``',
            paragraphs: [
              '把字串組起來有兩種寫法:**用 `+` 接**,或**用反引號 + `${}`**(模板字串)。',
              '`+` 寫法:`"嗨," + name + ",今年 " + age + " 歲"` — 引號加號滿天飛、容易少空格。',
              '模板字串:`` `嗨,${name},今年 ${age} 歲` `` — 直接把變數寫進字串、可以跨行。'
            ],
            callout: { emoji: '✨', title: '反引號在哪', body: '反引號 `` ` `` 在鍵盤左上角(數字 1 左邊、Tab 上面)。**不是單引號!** 模板字串裡的變數要包在 `${ ... }`。' },
            points: [
              '`+` 寫法老派、易出錯',
              '`` `...${變數}...` `` 才是現代寫法',
              '模板字串**可以多行**,不用 `\\n`',
              '`${...}` 裡可以放任何運算式:`${a + b}`、`${user.name}`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種寫法對照',
            intro: '同一件事兩種寫法。', fileName: 'concat.js',
            code: 'const name = "Ella";\nconst age = 25;\n\n// 老派\nconst msg1 = "我是 " + name + ",今年 " + age + " 歲";\n\n// 模板字串\nconst msg2 = `我是 ${name},今年 ${age} 歲`;\n\n// 模板字串還能跨行\nconst poem = `第一行\n第二行\n第三行`;',
            annotations: [
              { line: 5, text: '`+` 接字串,要小心引號跟空格。' },
              { line: 8, text: '反引號,變數寫 `${...}`,清楚很多。' },
              { line: 11, text: '反引號可以直接換行,字串裡會有真實的換行符號。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫一個模板字串',
            intro: '用模板字串組一句話。',
            command: 'const n = "Ella"; `嗨, ${n}!`', hint: '記得用反引號 `` ` ``,不是單引號。',
            guideSteps: [
              '輸入 `` const n = "Ella"; `嗨, ${n}!` ``',
              '按 **Enter**',
              '會看到 `"嗨, Ella!"`',
              '👉 試試 `` `${1 + 2}` `` — `${}` 裡可以放算式'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*`.*\\$\\{.+\\}.*`\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '把變數插進去',
            intro: '用模板字串組合,把 `name` 插進句子裡。',
            template: '`嗨,____${name}____`', answer: '', hint: '把空格替換,讓字串變成 `` `嗨, ${name}` ``。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪個寫法比較好?',
            question: '下面四個寫法都產生相同字串。哪個是**最現代、最不易出錯**的?',
            options: [
              { text: '"嗨, " + name + ", 你 " + age + " 歲"', correct: false, feedback: '老派寫法,容易少空格或少引號。' },
              { text: '`嗨, ${name}, 你 ${age} 歲`', correct: true, feedback: '答對!模板字串,變數一目了然。' },
              { text: '["嗨, ", name, ", 你 ", age, " 歲"].join("")', correct: false, feedback: '能用但很繞,不必要的複雜。' },
              { text: 'String.concat("嗨", name, age)', correct: false, feedback: 'JS 沒有這個方法,會壞掉。' }
            ]
          }
        ]
      },
      {
        id: '3.3', title: '數字的小數陷阱', subtitle: '0.1 + 0.2 為什麼不等於 0.3', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '電腦不懂十進位小數', subheading: '一個經典的浮點數陷阱',
            paragraphs: [
              '在 console 打 `0.1 + 0.2`,你以為會看到 `0.3`,結果是 `0.30000000000000004`。**這不是 bug**,所有用 IEEE 754 浮點數的語言都這樣(Java、Python、Swift 全部一樣)。',
              '原因:電腦用**二進位**儲存數字。十進位的 `0.1` 在二進位是無限循環小數,只能存近似值。多個近似值相加,誤差就跑出來了。'
            ],
            callout: { emoji: '🧮', title: '怎麼解決', body: '處理金錢、計算:**四捨五入後再比較**,例如 `Math.round((0.1 + 0.2) * 100) / 100` 得到 `0.3`。或用整數運算(以分為單位)。' },
            points: [
              '`0.1 + 0.2` 不等於 `0.3` 是浮點數本質',
              '**不要直接 `==`** 比較小數',
              '需要精準就用整數(例如 100 元存 `10000` 分)',
              '顯示用 `.toFixed(2)` 取 2 位小數'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '驗證一下',
            intro: '親眼看到這個經典「bug」。',
            command: '0.1 + 0.2', hint: '直接打算式。',
            guideSteps: [
              '輸入 `0.1 + 0.2`',
              '按 **Enter**',
              '會看到 `0.30000000000000004`',
              '👉 試試 `(0.1 + 0.2).toFixed(2)` 取兩位小數'
            ],
            validate: { type: 'regex', pattern: '^\\s*0\\.1\\s*\\+\\s*0\\.2\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '安全比較小數',
            intro: '想判斷 `a` 跟 `b` 相不相等(允許微小誤差),把空格補完。',
            template: 'Math.abs(a - b) < ____', answer: '0.0001', hint: '一個很小的數字,例如 0.0001。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 `0.1 + 0.2` 不等於 `0.3`?',
            options: [
              { text: 'JS 有 bug,改用 Python 就沒事', correct: false, feedback: 'Python 一樣會有,這跟語言無關。' },
              { text: '浮點數用二進位儲存,小數有誤差', correct: true, feedback: '答對!這是 IEEE 754 的本質,所有同類型語言都會。' },
              { text: '`0.1` 不是合法數字', correct: false, feedback: '完全合法,只是儲存時有誤差。' },
              { text: '只有 console 顯示問題,實際相等', correct: false, feedback: '誤差是真實的,不只是顯示問題。' }
            ]
          }
        ]
      },
      {
        id: '3.4', title: '布林與真假值', subtitle: 'truthy 跟 falsy', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'true / false 跟「假值」', subheading: '`if` 看到的世界',
            paragraphs: [
              '布林型別只有兩個值:`true` 跟 `false`。但 JS 在 `if` 裡會**自動把任何值轉成布林** — 這就引出 truthy / falsy 概念。',
              '**Falsy 值只有 7 個**(可以背):`false`、`0`、`-0`、`""`(空字串)、`null`、`undefined`、`NaN`(加 ES2020 的 `0n`)。其他**全部都是 truthy**,包括空陣列 `[]`、空物件 `{}`、字串 `"false"`。'
            ],
            callout: { emoji: '🎯', title: '一句話記住', body: '7 個 falsy 值要背:`false`、`0`、`""`、`null`、`undefined`、`NaN`、`0n`。其他都是 truthy。' },
            points: [
              '`if (x)` — `x` 是 truthy 才會進去',
              '空陣列 `[]` 跟空物件 `{}` 都是 **truthy**(很多人猜錯)',
              '字串 `"0"`、`"false"` 也是 **truthy**(只要不是空字串)',
              '搞清楚這個才不會 debug 半天'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '常見 falsy / truthy',
            intro: '看哪些會進 if。', fileName: 'truthy.js',
            code: '// Falsy(if 不會進去)\nif (0) {}\nif ("") {}\nif (null) {}\nif (undefined) {}\nif (NaN) {}\n\n// Truthy(if 會進去)\nif ("0") { /* 字串 "0" 是 truthy */ }\nif ([]) { /* 空陣列 truthy */ }\nif ({}) { /* 空物件 truthy */ }\nif (-1) { /* 任何非 0 數字 truthy */ }',
            annotations: [
              { line: 2, text: '`0` 是 falsy。' },
              { line: 4, text: '`null` 是 falsy。' },
              { line: 9, text: '字串只要**不是空字串**就是 truthy — 包括 `"0"`、`"false"`。' },
              { line: 10, text: '空陣列也是 truthy!這是常見陷阱。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '把值轉成布林',
            intro: '`Boolean(x)` 可以強制轉換看真假。',
            command: 'Boolean("")', hint: '空字串是 falsy。',
            guideSteps: [
              '輸入 `Boolean("")`',
              '按 **Enter**',
              '會看到 `false`',
              '👉 試試 `Boolean([])` — 答案是 `true`(空陣列是 truthy!)'
            ],
            validate: { type: 'regex', pattern: '^\\s*Boolean\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑出 truthy',
            question: '下列哪個值是 **truthy**(會讓 `if` 進去)?',
            options: [
              { text: '`0`', correct: false, feedback: '`0` 是 falsy。' },
              { text: '`""`', correct: false, feedback: '空字串是 falsy。' },
              { text: '`[]`', correct: true, feedback: '答對!空陣列**是 truthy**,新手最常猜錯。' },
              { text: '`null`', correct: false, feedback: '`null` 是 falsy。' }
            ]
          }
        ]
      },
      {
        id: '3.5', title: 'null vs undefined', subtitle: '兩個「沒有」的差別', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個都表示「沒有值」', subheading: '但意圖不同',
            paragraphs: [
              '`undefined` = 「**還沒給值**」 — 變數宣告了但沒指派、函式沒回傳、物件屬性不存在,JS 自動給的。',
              '`null` = 「**故意空著**」 — 是你**自己寫**的,告訴別人「這裡確定沒東西」。'
            ],
            callout: { emoji: '🎭', title: '一句話分辨', body: '`undefined` 是 JS 給的、`null` 是你給的。函式沒寫 `return` 回傳 `undefined`;`return null` 是你刻意說「我給你一個空」。' },
            points: [
              '`let x` → `x` 是 `undefined`',
              '`let x = null` → `x` 是 `null`(你的選擇)',
              '`typeof undefined` 是 `"undefined"`',
              '`typeof null` 是 `"object"`(**JS 歷史 bug**,改不掉了)',
              '`null == undefined` 是 `true`,但 `null === undefined` 是 `false`'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '觀察兩者',
            intro: '看一下 `typeof` 怎麼說。',
            command: 'typeof null', hint: '答案可能會嚇你一跳。',
            guideSteps: [
              '輸入 `typeof null`',
              '按 **Enter**',
              '會看到 `"object"` — 是的,這是 JS 的歷史 bug,大家都知道但改不掉',
              '👉 試試 `typeof undefined` — 那個就乖乖回 `"undefined"`'
            ],
            validate: { type: 'regex', pattern: '^\\s*typeof\\s+null\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '故意清空',
            intro: '想把 `user` 清空、表示「目前沒登入」,該指派什麼?',
            template: 'user = ____', answer: 'null', hint: '故意清空用哪一個?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`let x;` 之後,`x` 的值是?',
            options: [
              { text: '`null`', correct: false, feedback: '`null` 是你自己指派的,JS 不會給。' },
              { text: '`undefined`', correct: true, feedback: '答對!宣告但沒給值就是 `undefined`。' },
              { text: '`0`', correct: false, feedback: 'JS 不會幫你給預設值 0。' },
              { text: '會報錯', correct: false, feedback: '宣告本身合法,不會錯。' }
            ]
          }
        ]
      },
      {
        id: '3.6', title: 'typeof 跟 instanceof', subtitle: '查型別的工具', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個查型別的工具', subheading: '原始型別 vs 物件',
            paragraphs: [
              '`typeof 值` 回傳一個字串,告訴你型別。常見回傳:`"string"`、`"number"`、`"boolean"`、`"undefined"`、`"object"`、`"function"`。',
              '但 `typeof` 對物件不夠細 — 陣列、`null`、日期物件都回 `"object"`。要分辨物件種類就用 `instanceof`:`arr instanceof Array` 回傳 `true`/`false`。'
            ],
            callout: { emoji: '🔬', title: '怎麼選', body: '- 查原始型別、查函式 → `typeof`\n- 查物件是什麼類別 → `instanceof`\n- 專門查陣列 → `Array.isArray(x)`(最可靠)' },
            points: [
              '`typeof` 回字串、`instanceof` 回布林',
              '`typeof null` 是 `"object"`(歷史 bug)',
              '`typeof []` 是 `"object"`,用 `Array.isArray` 才準',
              '`typeof 函式` 是 `"function"`(特例)'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '查陣列',
            intro: '用最可靠的方法查「是不是陣列」。',
            command: 'Array.isArray([1, 2, 3])', hint: '`Array.isArray(...)`。',
            guideSteps: [
              '輸入 `Array.isArray([1, 2, 3])`',
              '按 **Enter**',
              '會看到 `true`',
              '👉 試試 `Array.isArray("abc")` — `false`'
            ],
            validate: { type: 'regex', pattern: '^\\s*Array\\.isArray\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '判斷函式',
            intro: '想知道 `fn` 是不是函式,補空格。',
            template: 'typeof fn === "____"', answer: 'function', hint: '函式的 `typeof` 結果。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪一個會錯?',
            question: '想判斷 `x` 是不是陣列,哪個寫法**最不可靠**?',
            options: [
              { text: '`Array.isArray(x)`', correct: false, feedback: '最可靠的方法。' },
              { text: '`x instanceof Array`', correct: false, feedback: '可以用,但跨 frame 會出包。' },
              { text: '`typeof x === "array"`', correct: true, feedback: '答對!`typeof` **永遠不會回傳 `"array"`**,陣列的 `typeof` 是 `"object"`。' },
              { text: '`Object.prototype.toString.call(x) === "[object Array]"`', correct: false, feedback: '冷僻但可靠。' }
            ]
          }
        ]
      },
      {
        id: '3.7', title: '自動型別轉換', subtitle: 'JS 偷偷在做的事', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '型別會自己「跳」', subheading: 'JS 太貼心反而坑',
            paragraphs: [
              'JS 看到不同型別放在一起,會**偷偷幫你轉成同一個型別**再算。這叫 type coercion(隱式轉換)。',
              '常見坑:`+` 看到字串就把另一邊也轉字串(`"5" + 3` = `"53"`);`- * /` 看到字串就把它轉數字(`"5" - 3` = `2`);`==` 會做型別轉換(`"" == false` 是 `true`!)。'
            ],
            callout: { emoji: '⚠️', title: '為什麼新手會痛', body: '這些「智慧」結果常常不是你要的。**對策:用 `===` 不用 `==`、用 `Number(x)` 顯式轉、看到 `+` 字串混數字要小心。**' },
            points: [
              '`+` 一邊是字串 → 變成字串相接',
              '`- * /` 看到字串 → 把字串轉成數字',
              '`==` 會型別轉換、`===` 不會',
              '`Boolean(x)` 把任何值轉成布林'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '常見奇怪結果',
            intro: '看看 JS 偷偷做了什麼。', fileName: 'coercion.js',
            code: '"5" + 3       // "53"   (數字變字串)\n"5" - 3       // 2      (字串變數字)\n"5" * "2"     // 10     (兩邊都變數字)\n1 + true      // 2      (true 轉成 1)\n1 + null      // 1      (null 轉成 0)\n1 + undefined // NaN    (undefined 轉不成數字)\n[] + []       // ""     (兩個空陣列變空字串)\n[] + {}       // "[object Object]"',
            annotations: [
              { line: 1, text: '`+` 一邊字串 → 字串相接。' },
              { line: 2, text: '`-` 不會接字串,把字串轉數字。' },
              { line: 4, text: '`true` 在數字情境下 = 1、`false` = 0。' },
              { line: 5, text: '`null` 在數字情境下 = 0。' },
              { line: 6, text: '`undefined` 轉成 `NaN`。' },
              { line: 7, text: '神奇結果,實務上不會這樣寫。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '驗證 + 號的陷阱',
            intro: '直接測。',
            command: '"5" + 3', hint: '答案是字串 `"53"`,不是 `8`。',
            guideSteps: [
              '輸入 `"5" + 3`',
              '按 **Enter**',
              '會看到 `"53"` — 字串相接',
              '👉 試試 `"5" - 3` — 這次會是 `2`'
            ],
            validate: { type: 'regex', pattern: '^\\s*[\"\']5[\"\']\\s*\\+\\s*3\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '猜結果',
            question: '`true + 1` 的結果是?',
            options: [
              { text: '`"true1"`', correct: false, feedback: '`+` 對布林不會變字串,會把布林轉數字。' },
              { text: '`2`', correct: true, feedback: '答對!`true` 在數字情境 = 1,所以 1 + 1 = 2。' },
              { text: '`NaN`', correct: false, feedback: '不會 NaN,`true` 能轉成 1。' },
              { text: '會報錯', correct: false, feedback: 'JS 很包容,這完全合法。' }
            ]
          }
        ]
      },
      {
        id: '3.8', title: '顯式型別轉換', subtitle: 'Number() String() Boolean()', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '自己手動轉,比較安全', subheading: 'Number / String / Boolean',
            paragraphs: [
              '與其讓 JS 偷偷轉,**不如自己明寫**。三個常用工具:`Number(x)`、`String(x)`、`Boolean(x)`,把任何值轉成對應型別。',
              '額外實用工具:`parseInt("12px")` → `12`(只取整數部分)、`parseFloat("3.14abc")` → `3.14`、`(num).toFixed(2)` → 保留 2 位小數的字串。'
            ],
            callout: { emoji: '🔨', title: '工具一覽', body: '- `Number("42")` → `42`\n- `Number("abc")` → `NaN`(轉不出來)\n- `String(42)` → `"42"`\n- `Boolean(0)` → `false`\n- `parseInt("12px")` → `12`\n- `(3.14159).toFixed(2)` → `"3.14"`' },
            points: [
              '`Number()` 嚴格 — 全部要是數字才行',
              '`parseInt` / `parseFloat` 寬鬆 — 看到非數字就停',
              '`String()` 跟 `${x}` 模板字串效果一樣',
              '`Boolean()` 把任何值轉真假'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '把字串轉數字',
            intro: '把使用者輸入(永遠是字串)轉成數字才能算。',
            command: 'Number("42")', hint: '`Number(...)` 包起來。',
            guideSteps: [
              '輸入 `Number("42")`',
              '按 **Enter**',
              '會看到 `42`(數字,不是字串)',
              '👉 試試 `Number("12px")` — 會是 `NaN`(嚴格不接受)、`parseInt("12px")` 卻能拿到 `12`'
            ],
            validate: { type: 'regex', pattern: '^\\s*Number\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '小數位數',
            intro: '想把 `3.14159` 顯示成 2 位小數,補方法名。',
            template: '(3.14159).____(2)', answer: 'toFixed', hint: '`Fix` 開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑陷阱',
            question: '`Number("12px")` 跟 `parseInt("12px")` 結果分別是?',
            options: [
              { text: '都是 12', correct: false, feedback: '`Number` 很嚴格,看到非數字字元就 NaN。' },
              { text: '都是 NaN', correct: false, feedback: '`parseInt` 比較寬鬆。' },
              { text: '`NaN` 跟 `12`', correct: true, feedback: '答對!`Number` 嚴格、`parseInt` 看到非數字就停。' },
              { text: '`12` 跟 `NaN`', correct: false, feedback: '剛好相反 — `Number` 嚴格、`parseInt` 寬鬆。' }
            ]
          }
        ]
      },
      {
        id: '3.9', title: '比較運算子 == vs ===', subtitle: '永遠用三個等號', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個等號 vs 三個等號', subheading: '一個會偷偷轉型別,一個不會',
            paragraphs: [
              '`==`(寬鬆相等)會**先把兩邊轉成同型別再比**;`===`(嚴格相等)**型別不同直接 false**。',
              '`==` 有一堆奇怪行為:`0 == ""` 是 `true`、`null == undefined` 是 `true`、`"" == false` 是 `true`。這些都很容易出包。',
              '**鐵則:永遠用 `===`。**有名的 JS 風格指南(Airbnb、Google)都這樣規定。'
            ],
            callout: { emoji: '🔒', title: '一句話原則', body: '寫 `===` 跟 `!==`,不要寫 `==` 跟 `!=`。**唯一例外**:`x == null` 可以同時檢查 `null` 跟 `undefined`(老手才會用)。' },
            points: [
              '`==` 會型別轉換,結果常超出預期',
              '`===` 嚴格 — 型別不同直接 false',
              '`!==` 也是嚴格不等',
              '養成永遠用 `===` 的習慣'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '== 的奇怪結果',
            intro: '看一下為什麼別用 ==。', fileName: 'equality.js',
            code: '0 == ""           // true  (都被轉成 0)\n0 == false        // true\n"" == false       // true\nnull == undefined // true\n"5" == 5          // true\n\n// 用 === 全部變 false\n0 === ""          // false\n0 === false       // false\n"5" === 5         // false',
            annotations: [
              { line: 1, text: '`==` 偷偷把空字串轉成 0,然後 0 == 0 → true。' },
              { line: 4, text: '`null` 跟 `undefined` 互相 `==`(只有彼此)。' },
              { line: 5, text: '`"5"` 轉成數字 5 → 5 == 5。' },
              { line: 8, text: '用 `===`,型別不同直接 false。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '驗證 0 == ""',
            intro: '經典陷阱。',
            command: '0 == ""', hint: '直接打進去看結果。',
            guideSteps: [
              '輸入 `0 == ""`',
              '按 **Enter**',
              '會看到 `true`(嚇人吧)',
              '👉 試試 `0 === ""` — 這次會是 `false`(才合理)'
            ],
            validate: { type: 'regex', pattern: '^\\s*0\\s*==\\s*[\"\'][\"\']\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑出 true',
            question: '下列哪一個是 `true`?',
            options: [
              { text: '`"1" === 1`', correct: false, feedback: '型別不同,`===` 直接 false。' },
              { text: '`null === undefined`', correct: false, feedback: '`null` 跟 `undefined` 用 `===` 不相等。' },
              { text: '`1 === 1.0`', correct: true, feedback: '答對!JS 沒分整數浮點數,都是 number。' },
              { text: '`NaN === NaN`', correct: false, feedback: '`NaN` 跟自己也不相等(唯一一個),用 `Number.isNaN()` 才能檢查。' }
            ]
          }
        ]
      },
      {
        id: '3.10', title: '邏輯運算子', subtitle: '&& || ?? 的差別', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '三個邏輯運算子', subheading: '不只是 true/false',
            paragraphs: [
              '`&&`(AND)、`||`(OR)、`??`(空值合併)。它們**不只用在 `if`** — 直接回傳值,可以做預設值技巧。',
              '`a && b`:`a` 是 falsy 就回 `a`,否則回 `b`(常用來短路執行)',
              '`a || b`:`a` 是 truthy 就回 `a`,否則回 `b`(常用作預設值,但對 `0`/`""` 會誤判)',
              '`a ?? b`:**只有** `a` 是 `null`/`undefined` 才回 `b`(預設值最安全寫法)'
            ],
            callout: { emoji: '🎯', title: '預設值寫法', body: '老寫法:`const name = input || "訪客"` — 但若 `input = 0` 也會用預設值。\n\n新寫法:`const name = input ?? "訪客"` — 只在 `null`/`undefined` 才換預設。' },
            points: [
              '`&&` 短路:第一個 falsy 就停,回那個值',
              '`||` 短路:第一個 truthy 就停,回那個值',
              '`??` 是 ES2020 新的:只看 null/undefined',
              '`!x` 把 truthy/falsy 翻轉 → `true`/`false`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '預設值三種寫法',
            intro: '看差異。', fileName: 'logic.js',
            code: '// 老派(對 0 跟 "" 會誤判)\nconst a = input || "預設";\n\n// 新派(只在 null/undefined 才換)\nconst b = input ?? "預設";\n\n// 區別案例\nconst count1 = 0 || 5;   // 5(把 0 當 falsy 換掉,可能不是你要的)\nconst count2 = 0 ?? 5;   // 0(0 不是 null/undefined,保留)\nconst name1 = "" || "X"; // "X"\nconst name2 = "" ?? "X"; // ""',
            annotations: [
              { line: 2, text: '`||` 看 falsy 換,問題:`0` 跟 `""` 也是 falsy。' },
              { line: 5, text: '`??` 只看 `null`/`undefined`,更精準。' },
              { line: 8, text: '`0` 被 `||` 換掉,但 `??` 保留。' },
              { line: 11, text: '同理,空字串被 `||` 換掉、`??` 保留。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '試試短路',
            intro: '看 `||` 怎麼回值。',
            command: '0 || "預設"', hint: '`0` 是 falsy → 回後面那個。',
            guideSteps: [
              '輸入 `0 || "預設"`',
              '按 **Enter**',
              '會看到 `"預設"`',
              '👉 試試 `0 ?? "預設"` — 結果會是 `0`'
            ],
            validate: { type: 'regex', pattern: '^\\s*0\\s*\\|\\|\\s*[\"\'].+[\"\']\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '安全預設值',
            intro: '想要「使用者沒填名字才用訪客,但若填 `0` 或空字串也保留原值」,用哪個運算子?',
            template: 'const name = input ____ "訪客"', answer: '??', hint: 'ES2020 的新運算子。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`0 || "x"` 跟 `0 ?? "x"` 結果分別是?',
            options: [
              { text: '都是 `0`', correct: false, feedback: '`||` 會把 `0` 當 falsy 換掉。' },
              { text: '都是 `"x"`', correct: false, feedback: '`??` 只看 null/undefined,`0` 會保留。' },
              { text: '`"x"` 跟 `0`', correct: true, feedback: '答對!這就是 `||` 跟 `??` 的核心差異。' },
              { text: '`0` 跟 `"x"`', correct: false, feedback: '剛好反了。' }
            ]
          }
        ]
      },
      {
        id: '3.11', title: '三元運算子', subtitle: 'condition ? a : b', timeMin: 3,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '一行版的 if/else', subheading: '寫法:condition ? 是真 : 是假',
            paragraphs: [
              '三元運算子是 JS 唯一吃三個運算元的運算子。寫法:`條件 ? 真的時候的值 : 假的時候的值`。整段會回傳一個值。',
              '它**不是用來取代** `if/else`,而是用在「**要取一個值**」的情境,例如指派變數、寫進 JSX、模板字串裡。'
            ],
            callout: { emoji: '🎯', title: '什麼時候用', body: '✅ 取一個值:`const tag = age >= 18 ? "成人" : "未成年"`\n\n❌ 多行動作:用 if/else 就好,別硬塞三元' },
            points: [
              '`?` 跟 `:` 中間是「真」的值',
              '`:` 後面是「假」的值',
              '可以巢狀但不要太多(會變難讀)',
              '常見用法:模板字串裡 `` `${ok ? "✅" : "❌"}` ``'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個三元',
            intro: '判斷年齡分類。',
            command: 'const age = 20; age >= 18 ? "成人" : "未成年"', hint: '`條件 ? a : b`。',
            guideSteps: [
              '輸入 `const age = 20; age >= 18 ? "成人" : "未成年"`',
              '按 **Enter**',
              '會看到 `"成人"`',
              '👉 改成 `15` 試試,結果會變 `"未成年"`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*.+\\?\\s*.+\\s*:\\s*.+;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '補完三元',
            intro: '判斷 `n` 是不是偶數,回 `"偶"` 或 `"奇"`。',
            template: 'n % 2 === 0 ? "偶" ____ "奇"', answer: ':', hint: '三元中間用什麼分隔?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '什麼時候用三元?',
            question: '下列哪個情境**最適合**用三元運算子?',
            options: [
              { text: '寫一段複雜邏輯有 5 個分支', correct: false, feedback: '用 if/else 或 switch,三元會難讀。' },
              { text: '在 JSX 裡根據條件顯示不同文字', correct: true, feedback: '答對!三元在 JSX 跟模板字串裡超好用。' },
              { text: '取代所有 if 語句', correct: false, feedback: '它只取代「要取一個值」的情境。' },
              { text: '在迴圈裡跳出', correct: false, feedback: '那是 `break` 的工作。' }
            ]
          }
        ]
      },
      {
        id: '3.12', title: '練習:寫個型別判斷', subtitle: '把所有運算組合起來', timeMin: 6,
        steps: [
          {
            type: 'read', label: '開場', heading: '本章複習挑戰', subheading: '把學過的型別觀念串起來',
            paragraphs: [
              '寫一個函式 `describe(x)`,根據傳入的值回傳描述字串:',
              '- 數字 → `"數字 X"`(X 是值)',
              '- 字串 → `"字串長 N"`(N 是長度)',
              '- 布林 → `"布林 X"`',
              '- `null` 或 `undefined` → `"空值"`',
              '- 其他 → `"其他"`'
            ],
            points: [
              '用 `typeof` 判斷型別',
              '`null` 跟 `undefined` 要分開判斷(或用 `x == null`)',
              '回傳字串用模板字串最方便'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 describe(x)',
            intro: '依照上面規則回傳描述字串。',
            starter: 'function describe(x) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'describe(42)', expected: '數字 42' },
              { call: 'describe("hello")', expected: '字串長 5' },
              { call: 'describe(true)', expected: '布林 true' },
              { call: 'describe(null)', expected: '空值' },
              { call: 'describe(undefined)', expected: '空值' },
              { call: 'describe([1,2,3])', expected: '其他' }
            ],
            hints: [
              '先處理 null/undefined:`if (x == null) return "空值"`',
              '`typeof x === "number"` → 回傳 `` `數字 ${x}` ``',
              '字串用 `.length`',
              '剩下的回 `"其他"`'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '一行判斷兩個值',
            intro: '`x == null` 可以同時檢查 `null` 跟?',
            template: 'null 跟 ____', answer: 'undefined', hint: '兩個「沒有值」的型別。'
          },
          {
            type: 'quiz', label: '回顧', heading: '本章複習',
            question: '下列哪個敘述**錯誤**?',
            options: [
              { text: '`typeof null` 回傳 `"object"`', correct: false, feedback: '是真的,JS 歷史 bug。' },
              { text: '空陣列 `[]` 是 truthy', correct: false, feedback: '是真的。' },
              { text: '`0.1 + 0.2 === 0.3` 是 `true`', correct: true, feedback: '答對!浮點數誤差,實際是 `0.30000000000000004`。' },
              { text: '`"5" - 3` 結果是 `2`', correct: false, feedback: '是真的,`-` 會把字串轉數字。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4, number: '04', tag: '基礎',
    title: '流程控制', subtitle: 'if、switch、for、while',
    lessons: [
      {
        id: '4.1', title: 'if / else', subtitle: '做決定的第一步', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'if — 程式會做選擇', subheading: '條件成立才做某件事',
            paragraphs: [
              '到目前為止你寫的程式都是「一行一行往下跑」。但真實世界要做**判斷**：登入成功就跳首頁、餘額不足就擋下、年齡 < 18 就顯示警告。',
              '寫法：`if (條件) { 條件成立做的事 } else { 否則做的事 }`。`else` 可以省略，也可以串 `else if` 多個分支。'
            ],
            callout: { emoji: '🍴', title: '條件裡放什麼', body: '`if (...)` 括號裡放會「回真假」的東西：比較式 `age > 18`、布林變數 `isReady`、甚至任何 truthy/falsy 值。' },
            points: [
              '`if (condition) { ... }` — 條件成立執行',
              '`else { ... }` — 否則執行',
              '`else if (...)` — 多個分支',
              '大括號 `{}` 可以省（只有一行時），但**不建議省**'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '判斷年齡分類',
            intro: '一個完整 if/else if/else。', fileName: 'age.js',
            code: 'const age = 20;\n\nif (age < 13) {\n  console.log("兒童");\n} else if (age < 18) {\n  console.log("青少年");\n} else if (age < 65) {\n  console.log("成人");\n} else {\n  console.log("長者");\n}',
            annotations: [
              { line: 3, text: '第一個條件先判斷。' },
              { line: 5, text: '前面不成立才會檢查這個 — 所以這裡其實是「13 <= age < 18」。' },
              { line: 9, text: '都不成立就走 `else`。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個簡單判斷',
            intro: '判斷數字是正是負。',
            command: 'const n = 5; if (n > 0) console.log("正"); else console.log("負或零")', hint: '`if (條件) ...; else ...`。',
            guideSteps: [
              '輸入這行（完整貼上）',
              '按 **Enter**',
              '會看到 `"正"`',
              '👉 改成 `n = -3` 試試'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*if\\s*\\(.+\\).+;?\\s*else.+;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑陷阱',
            question: '`if (1) console.log("a")` 會印出什麼？',
            options: [
              { text: '什麼都不印，因為 `1` 不是 `true`', correct: false, feedback: '`1` 是 truthy，if 會進去。' },
              { text: '`"a"`', correct: true, feedback: '答對！`if` 會把括號裡的值轉布林，`1` 是 truthy。' },
              { text: '報錯 — 條件不能是數字', correct: false, feedback: 'JS 不限制條件型別。' },
              { text: '`1`', correct: false, feedback: '印的是括號裡的東西，不是條件。' }
            ]
          }
        ]
      },
      {
        id: '4.2', title: '巢狀 if 跟 early return', subtitle: '不要寫成樓梯', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '巢狀 if = 程式樓梯', subheading: '一層套一層的痛',
            paragraphs: [
              '當你的 `if` 裡又有 `if`，再裡面又有 `if`，程式碼會變成「樓梯」 — **每往內一層，理解難度加倍**。',
              '解法：**early return** — 如果不符合條件就**直接 return**，後面的程式碼自然就在「條件符合的世界」裡。'
            ],
            callout: { emoji: '🪜', title: '為什麼避免樓梯', body: '樓梯式程式碼會逼讀者**記住所有外層的條件**才能理解最內層。early return 把條件「一道一道擋下」，每段邏輯獨立、好讀好維護。' },
            points: [
              'early return = 不符合就早早退出',
              '減少巢狀層數，降低理解負擔',
              '常用在驗證輸入、權限檢查',
              '搭配 `throw` 一樣有效'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '樓梯 vs early return',
            intro: '同一個邏輯兩種寫法。', fileName: 'early-return.js',
            code: '// 樓梯式（難讀）\nfunction pay1(user) {\n  if (user) {\n    if (user.isVIP) {\n      if (user.balance > 0) {\n        return "結帳成功";\n      }\n    }\n  }\n  return "結帳失敗";\n}\n\n// early return（好讀）\nfunction pay2(user) {\n  if (!user) return "結帳失敗";\n  if (!user.isVIP) return "結帳失敗";\n  if (user.balance <= 0) return "結帳失敗";\n  return "結帳成功";\n}',
            annotations: [
              { line: 2, text: '樓梯版本 — 3 層巢狀，要追到底才知道做什麼。' },
              { line: 14, text: 'early return 版本 — 每個條件一行，讀起來像清單。' },
              { line: 18, text: '走到這裡表示前面三關都過了，自然就是成功。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '寫個 early return',
            intro: '驗證 `age` 是不是合法。如果 `age < 0` 直接回 `"無效"`。補關鍵字。',
            template: 'if (age < 0) ____ "無效"', answer: 'return', hint: '函式裡用哪個關鍵字離開？'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'early return 主要好處是？',
            options: [
              { text: '讓程式跑更快', correct: false, feedback: '對效能影響極小。' },
              { text: '減少巢狀層數、降低理解難度', correct: true, feedback: '答對！這是 early return 的核心好處。' },
              { text: '可以省略 if', correct: false, feedback: '其實 early return 還是要 if，只是換寫法。' },
              { text: '讓函式變長', correct: false, feedback: '通常會變短。' }
            ]
          }
        ]
      },
      {
        id: '4.3', title: 'switch', subtitle: '多選一的優雅寫法', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'switch — 多選一的專用語法', subheading: '對單一變數做多個值比對',
            paragraphs: [
              '當你發現自己在寫 `if (x === "a") ... else if (x === "b") ... else if (x === "c") ...`，就是 `switch` 出場的時機。',
              '`switch` 對**單一變數做嚴格相等（===）比對**，每個 case 處理一個值，別忘了 `break`（否則會「掉下去」執行下一個 case）。'
            ],
            callout: { emoji: '⚠️', title: '別忘 break', body: '`switch` 一個經典陷阱：case 寫完沒 `break`，會繼續執行下一個 case 的程式碼（叫 fallthrough）。除非你**故意**這樣，否則一定要記得 `break`。' },
            points: [
              'switch 對單一值做嚴格比對',
              '每個 case 都要 `break`（或 `return`）',
              '`default` 是「都不符合」的後備',
              'switch 用 `===` 比對，不是 `==`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '判斷星期幾',
            intro: '經典 switch 用法。', fileName: 'switch.js',
            code: 'function weekdayName(day) {\n  switch (day) {\n    case 1: return "週一";\n    case 2: return "週二";\n    case 3: return "週三";\n    case 4: return "週四";\n    case 5: return "週五";\n    case 6:\n    case 7:\n      return "週末";\n    default:\n      return "無效";\n  }\n}',
            annotations: [
              { line: 3, text: '`case 1:` 之後直接 `return`，不用 `break`（return 也會跳出 switch）。' },
              { line: 8, text: '`case 6:` 沒程式碼也沒 break，**故意掉下去**到 case 7。這是合法用法 — 6 跟 7 共用同一段。' },
              { line: 11, text: '`default` 是後備 — 沒匹配到任何 case 才執行。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '補關鍵字',
            intro: 'switch 每個 case 結尾（沒 return 時）要加什麼避免 fallthrough？',
            template: 'case "a": doA(); ____;', answer: 'break', hint: '跳出迴圈也用這個關鍵字。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '什麼時候用 switch',
            question: '下列哪個情境**最適合**用 `switch` 而不是 `if/else`？',
            options: [
              { text: '判斷一個變數等於 10 種可能值之一', correct: true, feedback: '答對！對單一值做多個固定比對，正是 switch 的舞台。' },
              { text: '判斷 `age >= 18 && hasLicense`', correct: false, feedback: '條件不是「單一值的比對」，用 if 就好。' },
              { text: '迴圈裡跳出', correct: false, feedback: '那是 `break` 在 `for/while` 的工作。' },
              { text: '判斷物件存在', correct: false, feedback: '用 `if (obj)` 就好。' }
            ]
          }
        ]
      },
      {
        id: '4.4', title: 'for 迴圈', subtitle: '重複做事的基本', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'for — 知道要跑幾次時用它', subheading: '三段式語法',
            paragraphs: [
              '`for (初始化; 條件; 每輪結束)` — 三段式語法，適合「明確知道要跑 N 次」的情境。',
              '最常見：`for (let i = 0; i < 10; i++) { ... }` — `i` 從 0 跑到 9，共 10 次。'
            ],
            callout: { emoji: '🔁', title: '三段拆解', body: '`for (let i = 0; i < 10; i++)`\n\n- **let i = 0** → 一開始（只跑一次）\n- **i < 10** → 每輪開始前檢查，真才繼續\n- **i++** → 每輪結束後執行' },
            points: [
              '計數器通常叫 `i`、`j`、`k`（慣例）',
              '從 0 開始（因為陣列也從 0）',
              '`i++` 每輪加 1，也可以 `i += 2` 跳兩格',
              '想倒數：`for (let i = 9; i >= 0; i--)`'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '印 1 到 3',
            intro: '寫個簡單 for。',
            command: 'for (let i = 1; i <= 3; i++) console.log(i)', hint: '`for (初始化; 條件; 後續)`。',
            guideSteps: [
              '輸入 `for (let i = 1; i <= 3; i++) console.log(i)`',
              '按 **Enter**',
              '會印出 1、2、3',
              '👉 改成 `i <= 5` 印到 5'
            ],
            validate: { type: 'regex', pattern: '^\\s*for\\s*\\(.+;.+;.+\\).+;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '從 0 跑 5 次',
            intro: '把 for 條件補完，讓 `i` 從 0 印到 4。',
            template: 'for (let i = 0; i < ____; i++) console.log(i)', answer: '5', hint: '5 次 → 從 0 到 4，條件是 < 幾？'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`for (let i = 0; i < 10; i++)` 會跑幾次？',
            options: [
              { text: '9 次', correct: false, feedback: '少一次 — 從 0 到 9 是 10 個值。' },
              { text: '10 次', correct: true, feedback: '答對！i = 0, 1, 2, ..., 9 共 10 次。' },
              { text: '11 次', correct: false, feedback: '多一次 — i = 10 時條件已不成立。' },
              { text: '無限次', correct: false, feedback: '`i++` 會讓 `i` 不斷增加，最後條件不成立會停。' }
            ]
          }
        ]
      },
      {
        id: '4.5', title: 'while / do-while', subtitle: '不知道要做幾次時', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'while — 條件成立就一直跑', subheading: '不知道要幾次時用它',
            paragraphs: [
              '`while (條件) { ... }` — 條件成立就重複做、不成立就停。適合「跑到符合條件為止」的情境（例如：等到使用者輸入正確、隨機到偶數）。',
              '`do { ... } while (條件)` 是 while 的兄弟，**至少跑一次**（先做再判斷），用得比較少。'
            ],
            callout: { emoji: '⚠️', title: '小心無限迴圈', body: '`while` 條件**永遠成立**會卡死瀏覽器。一定要有「會讓條件變 false」的東西，例如改變變數值。' },
            points: [
              'while = 先判斷再做（0 次或更多）',
              'do-while = 先做再判斷（至少 1 次）',
              '想停就要讓條件變 false',
              '`for` 跟 `while` 可以互換，看哪個易讀'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'while 範例',
            intro: '看怎麼用。', fileName: 'while.js',
            code: 'let n = 10;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\n// 印出 10, 9, 8, ..., 1\n\n// do-while:至少跑一次\nlet x = 100;\ndo {\n  console.log(x);\n  x--;\n} while (x > 200);\n// 雖然條件一開始就是 false，但 do-while 至少印一次 100',
            annotations: [
              { line: 4, text: '不寫 `n--` 就會無限迴圈。' },
              { line: 12, text: 'do-while 即使條件一開始就 false，也會跑一次。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '倒數',
            intro: '從 3 印到 1。',
            command: 'let n = 3; while (n > 0) { console.log(n); n--; }', hint: '記得 `n--`，不然會無限迴圈。',
            guideSteps: [
              '貼上 `let n = 3; while (n > 0) { console.log(n); n--; }`',
              '按 **Enter**',
              '會印出 3, 2, 1',
              '👉 不寫 `n--` 會卡死，千萬別試 😅'
            ],
            validate: { type: 'regex', pattern: '^\\s*let\\s+\\w+\\s*=.+;\\s*while\\s*\\(.+\\).+\\}\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`while` 跟 `do-while` 最大的差別是？',
            options: [
              { text: 'do-while 跑得比較快', correct: false, feedback: '效能差不多。' },
              { text: 'do-while 至少會跑一次，while 可能完全不跑', correct: true, feedback: '答對！這是兩者唯一差別。' },
              { text: 'do-while 不需要條件', correct: false, feedback: '兩個都要條件。' },
              { text: 'while 可以無限跑，do-while 不行', correct: false, feedback: '兩個都可能無限。' }
            ]
          }
        ]
      },
      {
        id: '4.6', title: 'for...of / for...in', subtitle: '走訪陣列跟物件', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種「走訪」迴圈', subheading: 'of 走值、in 走鍵',
            paragraphs: [
              '走訪陣列、字串、Map、Set 等**可迭代物件** → 用 `for...of`，拿到的是**值**。',
              '走訪物件的屬性 → 用 `for...in`，拿到的是**鍵名**（字串）。'
            ],
            callout: { emoji: '🧭', title: '一句話分辨', body: '`for...of arr` → 拿到每個**元素值**\n\n`for...in obj` → 拿到每個**屬性名稱**\n\n**不要用 `for...in` 走陣列** — 會拿到 index 字串，常踩坑。' },
            points: [
              '`for...of` → 走值（陣列、字串、Map、Set）',
              '`for...in` → 走鍵（物件屬性）',
              '走陣列用 `for...of` 或 `.forEach`',
              '走物件用 `for...in` 或 `Object.keys()`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'of vs in',
            intro: '感受兩者差別。', fileName: 'of-in.js',
            code: 'const arr = ["a", "b", "c"];\n\nfor (const item of arr) {\n  console.log(item);  // "a", "b", "c"\n}\n\nconst user = { name: "Ella", age: 25 };\n\nfor (const key in user) {\n  console.log(key, "=", user[key]);\n  // "name = Ella", "age = 25"\n}',
            annotations: [
              { line: 3, text: '`for...of` 拿到陣列每個值。' },
              { line: 9, text: '`for...in` 拿到物件的每個 key（字串）。' },
              { line: 10, text: '要拿值要用 `obj[key]` 存取。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '走訪陣列',
            intro: '印出陣列每個元素。',
            command: 'for (const x of [10, 20, 30]) console.log(x)', hint: '`for...of`。',
            guideSteps: [
              '輸入 `for (const x of [10, 20, 30]) console.log(x)`',
              '按 **Enter**',
              '會印 10, 20, 30',
              '👉 試試 `for (const ch of "abc") console.log(ch)` — 走字串字元'
            ],
            validate: { type: 'regex', pattern: '^\\s*for\\s*\\(\\s*const\\s+\\w+\\s+of\\s+.+\\).+;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑對工具',
            question: '走訪物件 `{ a: 1, b: 2 }` 的**所有鍵**，要用哪個？',
            options: [
              { text: '`for...of`', correct: false, feedback: '`for...of` 走可迭代的值，普通物件不可迭代會錯。' },
              { text: '`for...in`', correct: true, feedback: '答對！`for...in` 專門走物件屬性。' },
              { text: '`for`', correct: false, feedback: '可以但要先 `Object.keys()` 取陣列再走。' },
              { text: '`while`', correct: false, feedback: '不直接適用。' }
            ]
          }
        ]
      },
      {
        id: '4.7', title: 'break / continue', subtitle: '跳出迴圈的兩種方式', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個迴圈控制關鍵字', subheading: 'break 整個走人、continue 跳下一輪',
            paragraphs: [
              '`break` — **完全跳出迴圈**，後面都不跑。常用於「找到了就不用再找」的情境。',
              '`continue` — **跳過這一輪剩下的程式碼，進入下一輪**。常用於「不符合條件就跳過、繼續處理下一個」。'
            ],
            callout: { emoji: '🎯', title: '一句話分辨', body: '`break` = 不玩了，離開\n\n`continue` = 這個跳過，看下一個' },
            points: [
              '`break` 退出整個迴圈',
              '`continue` 進入下一輪',
              '在巢狀迴圈裡只影響最內層',
              '濫用會讓邏輯難讀'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩個關鍵字實戰',
            intro: '比較一下。', fileName: 'break-continue.js',
            code: '// 找第一個負數 → break\nconst nums = [3, 5, -2, 8, -1];\nfor (const n of nums) {\n  if (n < 0) {\n    console.log("找到：", n);\n    break;\n  }\n}\n// 只印 "找到： -2"\n\n// 跳過負數 → continue\nlet sum = 0;\nfor (const n of nums) {\n  if (n < 0) continue;\n  sum += n;\n}\n// sum = 16 (3 + 5 + 8)',
            annotations: [
              { line: 6, text: '找到後 `break` 整個跳出，後面不跑。' },
              { line: 14, text: '`continue` 跳過這個負數，直接看下一個。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對關鍵字',
            intro: '想在迴圈裡「跳過奇數，只處理偶數」，用哪個？',
            template: 'if (n % 2 !== 0) ____', answer: 'continue', hint: '跳過繼續下一輪。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`break` 跟 `continue` 主要差別是？',
            options: [
              { text: 'break 是新關鍵字、continue 是舊的', correct: false, feedback: '兩個都是基本關鍵字。' },
              { text: 'break 跳出整個迴圈，continue 進入下一輪', correct: true, feedback: '答對！核心差別。' },
              { text: 'break 用在 if、continue 用在 while', correct: false, feedback: '兩個都用在迴圈裡。' },
              { text: '功能一樣，可以互換', correct: false, feedback: '完全不同。' }
            ]
          }
        ]
      },
      {
        id: '4.8', title: '無限迴圈陷阱', subtitle: '如何不讓瀏覽器當掉', timeMin: 3,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '一個會卡死的程式', subheading: '怎麼避免、怎麼搶救',
            paragraphs: [
              '無限迴圈是新手最容易出包的地方：`while(true)` 沒有出口、`for` 條件永遠成立、忘了在 while 裡更新變數。',
              '**症狀**：瀏覽器整個卡住、風扇狂轉、彩球轉到天荒地老。'
            ],
            callout: { emoji: '🚑', title: '怎麼搶救', body: '- **關掉分頁** — Chrome 工作管理員（`Shift+Esc`）殺掉那個 tab\n- **DevTools Stop** — 在 Sources 分頁可以按暫停\n- **預防**：跑迴圈前先想「什麼時候會停」，沒答案就別跑' },
            points: [
              '`while(true)` 沒 break 會卡死',
              '`for` 的條件要會變 false',
              '更新變數別忘',
              '跑前先想退出條件'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '常見無限迴圈寫法',
            intro: '看一下不要這樣寫。', fileName: 'infinite.js',
            code: '// 1. while 條件永遠真，沒 break\nwhile (true) {\n  console.log("跑不完");\n}\n\n// 2. 忘記更新變數\nlet i = 0;\nwhile (i < 10) {\n  console.log(i);\n  // 沒 i++ → i 永遠是 0\n}\n\n// 3. for 條件永遠成立\nfor (let i = 0; i >= 0; i++) {\n  console.log(i);\n}',
            annotations: [
              { line: 2, text: 'while(true) 沒 break，卡死。' },
              { line: 10, text: '少了 `i++`，`i` 永遠是 0。' },
              { line: 14, text: '`i++` 讓 i 越來越大，`i >= 0` 永遠成立。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪個會無限迴圈？',
            question: '下列哪個寫法**會無限迴圈**？',
            options: [
              { text: '`for (let i = 0; i < 10; i++)`', correct: false, feedback: '正常 — 跑 10 次。' },
              { text: '`let i = 0; while (i < 5) { console.log(i); i++; }`', correct: false, feedback: '正常 — 跑 5 次。' },
              { text: '`let i = 0; while (i < 5) { console.log(i); }`', correct: true, feedback: '答對！少了 `i++`，`i` 永遠是 0。' },
              { text: '`while (false) { ... }`', correct: false, feedback: '一次都不會跑。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '安全跳出',
            intro: '想保險:`while(true)` 裡加什麼確保某條件成立時跳出?',
            template: 'if (condition) ____', answer: 'break', hint: '跳出迴圈的關鍵字。'
          }
        ]
      },
      {
        id: '4.9', title: '練習：FizzBuzz', subtitle: '面試經典題', timeMin: 6,
        steps: [
          {
            type: 'read', label: '開場', heading: 'FizzBuzz — 程式面試經典', subheading: '看你會不會分支跟迴圈',
            paragraphs: [
              '規則：從 1 印到 n，但是：',
              '- 是 3 的倍數 → 印 `"Fizz"`',
              '- 是 5 的倍數 → 印 `"Buzz"`',
              '- 同時是 3 跟 5 的倍數 → 印 `"FizzBuzz"`',
              '- 其他 → 印那個數字'
            ],
            callout: { emoji: '🎯', title: '提示', body: '寫一個 `fizzbuzz(n)` 函式，**回傳一個陣列**包含 1 到 n 每個位置該印的東西（字串或數字）。\n\n關鍵：`if 同時是 3 跟 5` 要寫在最前面，否則會被前兩個 if 接走。' },
            points: [
              '用 `%` 判斷整除',
              '同時是 3 跟 5 → `n % 15 === 0`',
              'if/else if 順序很重要'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 fizzbuzz(n)',
            intro: '回傳長度為 n 的陣列，第 i 位是 1..n 該印的東西。',
            starter: 'function fizzbuzz(n) {\n  const result = [];\n  // 在這裡寫\n  \n  return result;\n}\n',
            tests: [
              { call: 'fizzbuzz(5).join(",")', expected: '1,2,Fizz,4,Buzz' },
              { call: 'fizzbuzz(15).join(",")', expected: '1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz' },
              { call: 'fizzbuzz(3).join(",")', expected: '1,2,Fizz' }
            ],
            hints: [
              '從 `for (let i = 1; i <= n; i++)` 開始',
              '先判斷 `i % 15 === 0` → push `"FizzBuzz"`',
              '`else if (i % 3 === 0)` → push `"Fizz"`',
              '`else if (i % 5 === 0)` → push `"Buzz"`',
              '`else` → push `i`'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '整除技巧',
            intro: '判斷 n 是不是 15 的倍數:',
            template: 'n ____ 15 === 0', answer: '%', hint: '取餘數。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'FizzBuzz 為什麼要先判斷 `% 15`?',
            options: [
              { text: '15 比較大', correct: false, feedback: '不是大小。' },
              { text: '不然會被 `% 3` 或 `% 5` 先接走,印錯', correct: true, feedback: '答對!if/else if 順序很重要。' },
              { text: 'JS 規定', correct: false, feedback: '是邏輯需求。' },
              { text: '比較快', correct: false, feedback: '不是效能。' }
            ]
          }
        ]
      },
      {
        id: '4.10', title: '練習：印九九乘法表', subtitle: '巢狀迴圈練習', timeMin: 5,
        steps: [
          {
            type: 'read', label: '開場', heading: '九九乘法表', subheading: '兩層 for 迴圈',
            paragraphs: [
              '經典練習：寫個函式 `multiplicationTable(n)` 回傳乘法表的字串。',
              '從 `2x1=2` 一路印到 `nxn=n*n`。每行包一段，每段裡面又是一個迴圈 — 這就是**巢狀迴圈**。'
            ],
            callout: { emoji: '🔢', title: '範例 n=3', body: '`2x1=2 2x2=4 2x3=6\\n3x1=3 3x2=6 3x3=9`' },
            points: [
              '外層 for：跑列（2 到 n）',
              '內層 for：跑欄（1 到 n）',
              '每列用 `\\n` 換行'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 multiplicationTable(n)',
            intro: '從 2 開始，印到 n。每列以 `\\n` 結尾（最後一列也要）。',
            starter: 'function multiplicationTable(n) {\n  let result = "";\n  // 在這裡寫\n  \n  return result;\n}\n',
            tests: [
              { call: 'multiplicationTable(2)', expected: '2x1=2 2x2=4\n' },
              { call: 'multiplicationTable(3)', expected: '2x1=2 2x2=4 2x3=6\n3x1=3 3x2=6 3x3=9\n' }
            ],
            hints: [
              '外層 `for (let i = 2; i <= n; i++)`',
              '內層 `for (let j = 1; j <= n; j++)`',
              '每個格子：`result += i + "x" + j + "=" + (i*j)`，後面加空格',
              '每行結束：`result += "\\n"`'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '換行符號',
            intro: 'JS 字串裡的換行符號是?',
            template: '"a____b"', answer: '\\n', hint: '反斜線開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '巢狀迴圈裡 `break` 會跳出?',
            options: [
              { text: '兩層都跳', correct: false, feedback: '只跳最近的一層。' },
              { text: '只跳最內層', correct: true, feedback: '答對!想跳外層要用 label 或加 flag。' },
              { text: '跳出整個函式', correct: false, feedback: '那是 return。' },
              { text: '停整個程式', correct: false, feedback: '不會。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5, number: '05', tag: '基礎',
    title: '函式', subtitle: '宣告、參數、回傳、作用域',
    lessons: [
      {
        id: '5.1', title: '函式宣告', subtitle: 'function 關鍵字', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '函式 — 把一段程式碼裝起來重複用', subheading: '不要寫一樣的東西兩次',
            paragraphs: [
              '函式（function）就是「**可以反覆呼叫的程式碼塊**」。寫一次,然後在很多地方用 — 改也只改一個地方。',
              '宣告語法:`function 名字(參數) { ... }`。呼叫:`名字(引數)`。'
            ],
            callout: { emoji: '📦', title: '為什麼要寫函式', body: 'DRY 原則 — Don\'t Repeat Yourself。重複的程式碼是 bug 的溫床、改起來累、容易漏改。看到自己貼第二次相同程式碼,就該抽函式。' },
            points: [
              '`function name(p1, p2) { ... }`',
              '括號裡是**參數**（佔位用的名字）',
              '`return 值` 把結果送回去',
              '沒寫 return 預設回傳 `undefined`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '一個簡單函式',
            intro: '看一下結構。', fileName: 'greet.js',
            code: 'function greet(name) {\n  return `嗨, ${name}!`;\n}\n\n// 呼叫\nconst msg = greet("Ella");\nconsole.log(msg); // "嗨, Ella!"',
            annotations: [
              { line: 1, text: '`function` 關鍵字、函式名、參數 `name`。' },
              { line: 2, text: '`return` 把結果送回呼叫的地方。' },
              { line: 6, text: '呼叫 — 把 `"Ella"` 當引數傳進去。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個 say 函式',
            intro: '宣告一個函式並呼叫它。',
            command: 'function say(x) { return "你說: " + x; } say("hi")', hint: '`function name(p) { return ...; } name(...)`。',
            guideSteps: [
              '貼上 `function say(x) { return "你說: " + x; } say("hi")`',
              '按 **Enter**',
              '會看到 `"你說: hi"`',
              '👉 再呼叫一次 `say("yo")` 試試'
            ],
            validate: { type: 'regex', pattern: '^\\s*function\\s+\\w+\\s*\\(.*\\).+\\}\\s*\\w+\\(.*\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼要寫函式?',
            options: [
              { text: '讓程式碼跑更快', correct: false, feedback: '影響有限。' },
              { text: '把重複邏輯收起來,改一處即可', correct: true, feedback: '答對!核心原則 DRY。' },
              { text: 'JS 規定要寫', correct: false, feedback: '沒有規定,只是好習慣。' },
              { text: '讓檔案變大', correct: false, feedback: '通常會變小。' }
            ]
          }
        ]
      },
      {
        id: '5.2', title: '參數跟引數', subtitle: '傳東西進去', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '參數 vs 引數', subheading: '兩個名字很像但意義不同',
            paragraphs: [
              '**參數**（parameter）= 宣告時的佔位符,寫在 `function 名字(...)` 括號裡的名字。',
              '**引數**（argument）= 呼叫時實際傳進去的值,寫在 `名字(...)` 括號裡。',
              '一句話:**參數是「形」、引數是「實」**。'
            ],
            callout: { emoji: '🎭', title: '可變參數技巧', body: '參數比引數多 → 多的是 `undefined`\n\n引數比參數多 → 多的會被忽略（但可以用 `...args` 接到陣列）' },
            points: [
              '參數寫在宣告時、引數寫在呼叫時',
              '`add(a, b)` 的 `a`、`b` 是參數',
              '`add(1, 2)` 的 `1`、`2` 是引數',
              '個數不對應不會報錯,JS 很包容'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '參數引數對照',
            intro: '看數量對不上會怎樣。', fileName: 'params.js',
            code: 'function add(a, b) {\n  return a + b;\n}\n\nadd(1, 2);     // 3        正常\nadd(1);        // NaN      b 是 undefined,1 + undefined = NaN\nadd(1, 2, 3);  // 3        多的 3 被忽略\nadd();         // NaN      a 跟 b 都 undefined',
            annotations: [
              { line: 6, text: '少傳一個 → 用 undefined 補。' },
              { line: 7, text: '多傳沒事,JS 直接忽略。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '辨認',
            intro: '`function multiply(a, b) { ... }` 裡的 `a` 跟 `b` 是?',
            template: 'a 跟 b 是 ____', answer: '參數', hint: '宣告時的佔位符叫?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`add(1, 2)` 中,`1` 跟 `2` 叫?',
            options: [
              { text: '參數（parameter）', correct: false, feedback: '參數是宣告時的名字。' },
              { text: '引數（argument）', correct: true, feedback: '答對!呼叫時傳的值。' },
              { text: '變數', correct: false, feedback: '它們是傳給函式的值。' },
              { text: '常數', correct: false, feedback: '專有名詞另有所指。' }
            ]
          }
        ]
      },
      {
        id: '5.3', title: 'return 回傳值', subtitle: '把結果送回來', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'return — 函式的「答案」', subheading: '不寫等於 undefined',
            paragraphs: [
              '`return 值` 把值送出函式,呼叫者就能拿到。沒寫 `return` 或只寫 `return;` 都會回 `undefined`。',
              '`return` 一執行,函式**立刻結束** — 後面的程式碼不會跑。所以常用來「提早離開」。'
            ],
            callout: { emoji: '🪃', title: '回傳什麼', body: '可以回傳任何值:數字、字串、物件、陣列、甚至另一個函式。**不限定型別**。' },
            points: [
              '`return` 結束函式並回傳值',
              '沒 return → 回 `undefined`',
              '`return;` 也是 `undefined`',
              '可以提早 return 跳出'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'return 各種用法',
            intro: '看幾個範例。', fileName: 'return.js',
            code: '// 正常 return\nfunction double(x) {\n  return x * 2;\n}\n\n// 沒寫 return → undefined\nfunction noReturn() {\n  console.log("hi");\n}\nconst r = noReturn(); // r 是 undefined\n\n// 提早 return\nfunction safeDivide(a, b) {\n  if (b === 0) return null;\n  return a / b;\n}\nsafeDivide(10, 0); // null\nsafeDivide(10, 2); // 5',
            annotations: [
              { line: 3, text: '正常情況 — return 一個值。' },
              { line: 10, text: '沒寫 return,呼叫者拿到 undefined。' },
              { line: 14, text: '提早 return 是常見技巧,避免後面除以 0。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個 double 函式',
            intro: '回傳兩倍。',
            command: 'function double(x) { return x * 2; } double(5)', hint: '`function ... { return ...; }`。',
            guideSteps: [
              '貼上 `function double(x) { return x * 2; } double(5)`',
              '按 **Enter**',
              '會看到 `10`',
              '👉 試 `double(3.5)` — `7`'
            ],
            validate: { type: 'regex', pattern: '^\\s*function\\s+\\w+\\s*\\(.*\\).+return.+\\}\\s*\\w+\\(.*\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '函式沒寫 `return`,呼叫後拿到?',
            options: [
              { text: '`null`', correct: false, feedback: 'null 要自己寫。' },
              { text: '`undefined`', correct: true, feedback: '答對!沒 return 預設就是 undefined。' },
              { text: '`0`', correct: false, feedback: 'JS 不會給預設值 0。' },
              { text: '會報錯', correct: false, feedback: '沒 return 完全合法。' }
            ]
          }
        ]
      },
      {
        id: '5.4', title: '預設參數', subtitle: '沒給的時候用什麼', timeMin: 3,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '預設參數 — 沒傳就用這個', subheading: 'ES6 後超簡單',
            paragraphs: [
              '宣告時可以直接給參數預設值:`function greet(name = "訪客") { ... }`。呼叫沒傳 → 用預設值;有傳 → 用傳的。',
              '以前要這樣寫:`name = name || "訪客"` — 但會把空字串、`0` 也誤判成「沒傳」。預設參數**只看 undefined**,更精準。'
            ],
            callout: { emoji: '🎁', title: '預設值寫什麼都行', body: '可以是字串、數字、陣列、物件,甚至運算式或另一個函式呼叫。每次呼叫都會重新計算。' },
            points: [
              '`param = 預設值` 寫在參數列裡',
              '沒傳或傳 `undefined` 才會用預設',
              '傳 `null` **不會**用預設',
              '可以放任何運算式'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '預設參數實戰',
            intro: '感受差異。', fileName: 'default-params.js',
            code: 'function greet(name = "訪客", times = 1) {\n  for (let i = 0; i < times; i++) {\n    console.log(`嗨, ${name}!`);\n  }\n}\n\ngreet();          // "嗨, 訪客!"\ngreet("Ella");    // "嗨, Ella!"\ngreet("Ella", 3); // 印 3 次\ngreet(undefined, 2); // "嗨, 訪客!" 印 2 次 — undefined 觸發預設\ngreet(null);      // "嗨, null!" — null 不會觸發預設',
            annotations: [
              { line: 1, text: '兩個參數都有預設值。' },
              { line: 10, text: '`undefined` 會用預設值。' },
              { line: 11, text: '`null` 是有意義的值,不會用預設。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '加預設值',
            intro: '把函式改成沒傳 name 時用 `"匿名"`。',
            template: 'function hi(name ____ "匿名") { ... }', answer: '=', hint: '預設值的寫法。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`function f(x = 5) {...}; f(null)` 裡 `x` 是?',
            options: [
              { text: '`5`（用預設）', correct: false, feedback: '預設只在 undefined 才觸發。' },
              { text: '`null`', correct: true, feedback: '答對!傳 null 就是 null,不會用預設。' },
              { text: '`undefined`', correct: false, feedback: '傳的是 null。' },
              { text: '報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '5.5', title: '函式運算式', subtitle: '把函式當值存進變數', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '函式也是「值」', subheading: '可以存進變數、傳來傳去',
            paragraphs: [
              'JS 函式是「first-class citizen（一等公民）」 — 可以當值存進變數、當參數傳給別人、當回傳值送出來。',
              '兩種寫法:**函式宣告**（`function name() {}`）跟**函式運算式**（`const name = function() {}`）。後者其實就是「把無名函式當值存進變數」。'
            ],
            callout: { emoji: '🎒', title: '差別重點', body: '函式宣告會 **hoisting**（提升到頂端）— 寫在後面也能呼叫。\n\n函式運算式**不會** — 必須先宣告才能用。' },
            points: [
              '`function name() {}` 是宣告',
              '`const name = function() {}` 是運算式',
              '宣告會 hoisting、運算式不會',
              '兩種都能呼叫:`name()`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種寫法',
            intro: '差別在 hoisting。', fileName: 'fn-expr.js',
            code: '// 函式宣告 — 可以先呼叫\ndeclared();\nfunction declared() {\n  console.log("declared 可以");\n}\n\n// 函式運算式 — 不能先呼叫\nexpressed(); // TypeError: expressed is not a function\nconst expressed = function() {\n  console.log("expressed");\n};',
            annotations: [
              { line: 2, text: '宣告之前就呼叫,沒問題（hoisting）。' },
              { line: 8, text: '運算式不 hoisting,這行會報錯。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個函式運算式',
            intro: '把函式存進變數。',
            command: 'const sq = function(x) { return x * x; }; sq(4)', hint: '`const 名字 = function(...) { ... }`。',
            guideSteps: [
              '貼上 `const sq = function(x) { return x * x; }; sq(4)`',
              '按 **Enter**',
              '會看到 `16`',
              '👉 函式存進變數後可以傳給別的函式（下節:箭頭函式更短）'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=\\s*function\\s*\\(.*\\).+\\}\\s*;\\s*\\w+\\(.*\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '函式宣告 vs 函式運算式 — 主要差別?',
            options: [
              { text: '宣告比較快', correct: false, feedback: '效能一樣。' },
              { text: '宣告會 hoisting,運算式不會', correct: true, feedback: '答對!核心差別。' },
              { text: '運算式不能呼叫', correct: false, feedback: '存進變數後就能呼叫。' },
              { text: '宣告必須有名字、運算式不能有', correct: false, feedback: '運算式也可以有名字（命名函式運算式）。' }
            ]
          }
        ]
      },
      {
        id: '5.6', title: '箭頭函式', subtitle: '=> 的寫法', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '更短的函式寫法', subheading: 'ES6 帶來的箭頭',
            paragraphs: [
              '箭頭函式 = 更短的函式運算式寫法,用 `=>` 取代 `function` 關鍵字。',
              '寫法:`const fn = (參數) => { 內容 }`,只有單一回傳值還能再短:`const double = x => x * 2`。',
              '它**沒有自己的 `this`**（之後第 13 章詳講）— 用在物件方法時要小心,但在普通函式、callback、陣列方法裡超好用。'
            ],
            callout: { emoji: '🏹', title: '簡寫規則', body: '- 只有一個參數 → 括號可省:`x => ...`\n- 多個參數 → 括號要寫:`(a, b) => ...`\n- 沒參數 → 寫空括號:`() => ...`\n- 函式體只有一個運算式 → 大括號跟 return 都可省' },
            points: [
              '`(p1, p2) => { return ...; }` 完整版',
              '`(p1, p2) => ...` 隱式 return（無大括號）',
              '`x => ...` 單參數無括號',
              '陣列方法 `.map`/`.filter` 配箭頭函式超讚'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '寫法演進',
            intro: '同樣功能、四種寫法。', fileName: 'arrow.js',
            code: '// 函式宣告\nfunction double1(x) { return x * 2; }\n\n// 函式運算式\nconst double2 = function(x) { return x * 2; };\n\n// 箭頭函式 完整版\nconst double3 = (x) => { return x * 2; };\n\n// 箭頭函式 最短\nconst double4 = x => x * 2;\n\n// 配陣列方法\nconst doubled = [1, 2, 3].map(x => x * 2); // [2, 4, 6]',
            annotations: [
              { line: 11, text: '單一參數可省括號、單一運算式可省大括號跟 return。' },
              { line: 14, text: '陣列方法 + 箭頭函式 = 現代 JS 標配。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個箭頭函式',
            intro: '寫個算平方的箭頭函式。',
            command: 'const sq = x => x * x; sq(7)', hint: '`x => x * x`。',
            guideSteps: [
              '貼上 `const sq = x => x * x; sq(7)`',
              '按 **Enter**',
              '會看到 `49`',
              '👉 試 `[1,2,3].map(x => x * 2)`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=\\s*.+=>.+;\\s*\\w+\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '改寫成箭頭',
            intro: '把 `function add(a, b) { return a + b; }` 改成箭頭函式。',
            template: 'const add = (a, b) ____ a + b', answer: '=>', hint: '箭頭符號。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '哪個寫法錯?',
            question: '下面哪個箭頭函式語法**錯誤**?',
            options: [
              { text: '`x => x + 1`', correct: false, feedback: '正常。' },
              { text: '`(a, b) => a + b`', correct: false, feedback: '正常。' },
              { text: '`a, b => a + b`', correct: true, feedback: '答對!多個參數一定要括號。' },
              { text: '`() => 42`', correct: false, feedback: '無參數空括號 — 正常。' }
            ]
          }
        ]
      },
      {
        id: '5.7', title: '作用域 scope', subtitle: '變數的活動範圍', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '變數有「活動範圍」', subheading: '不是宣告了就到處能用',
            paragraphs: [
              '作用域（scope）= 一個變數**從哪裡開始能被看見、到哪裡看不見**。寫在函式裡的變數,外面看不到;寫在 `{}` 裡的變數,外面也看不到（`let`/`const`）。',
              '三種作用域:**全域**（最外層）、**函式作用域**（function 裡）、**區塊作用域**（任何 `{}` 裡,let/const 才有）。'
            ],
            callout: { emoji: '🏠', title: '簡單記', body: '`let` / `const` → **區塊作用域**（`{}` 限定）\n\n`var` → **函式作用域**（不認 `{}`,常坑人）\n\n沒寫關鍵字 → 變成**全域**（不該這樣寫）' },
            points: [
              '`{}` 裡的 `let`/`const` 外面看不到',
              '`var` 看不到 `{}`,只看 `function`',
              '函式裡能看到外面的變數',
              '外面看不到函式裡的變數'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '作用域實戰',
            intro: '看誰能看到誰。', fileName: 'scope.js',
            code: 'const outer = "外層";\n\nfunction myFn() {\n  const inner = "內層";\n  console.log(outer); // OK,能看到外層\n  console.log(inner); // OK\n\n  if (true) {\n    const blockVar = "區塊內";\n    console.log(blockVar); // OK\n  }\n  // console.log(blockVar); // 報錯,看不到\n}\n\nmyFn();\n// console.log(inner); // 報錯',
            annotations: [
              { line: 5, text: '函式內能看到全域。' },
              { line: 9, text: 'if 裡的 `const` 是區塊作用域。' },
              { line: 12, text: '出了 if 區塊就看不到 blockVar 了。' },
              { line: 16, text: '全域也看不到函式內的 inner。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '判斷',
            intro: '`function f() { let x = 1; } console.log(x)` 會發生?',
            template: 'console.log 會 ____', answer: 'ReferenceError', hint: '看不到變數會丟什麼錯?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`let` 跟 `var` 在作用域上最大差別是?',
            options: [
              { text: '`let` 是區塊作用域、`var` 是函式作用域', correct: true, feedback: '答對!這就是 ES6 引入 let 的原因之一。' },
              { text: '`let` 是全域、`var` 是區塊', correct: false, feedback: '剛好反了。' },
              { text: '兩者一樣', correct: false, feedback: '差很多。' },
              { text: '`var` 已被廢除', correct: false, feedback: '還能用,只是不建議。' }
            ]
          }
        ]
      },
      {
        id: '5.8', title: '提升 hoisting', subtitle: 'JS 偷偷把宣告往前搬', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Hoisting — 宣告會「往上移」', subheading: '一個容易踩坑的特性',
            paragraphs: [
              'JS 執行前會做一輪「掃描」,把所有宣告（var / function）**搬到所屬作用域的最頂端**。所以 `var` 可以「未宣告先用」(值是 `undefined`),`function` 宣告甚至可以先呼叫後寫。',
              '`let` 跟 `const` **也會 hoisting**,但在「死區（TDZ）」裡 — 宣告之前用會直接報 `ReferenceError`。這比 var 安全多了。'
            ],
            callout: { emoji: '⬆️', title: '差異總結', body: '- `function name()` → 整個搬上去,能先呼叫\n- `var x` → 名字搬上去、值不搬(`undefined`)\n- `let` / `const` → 搬上去但鎖住(TDZ,用會錯)' },
            points: [
              '函式宣告可以先呼叫後寫',
              '`var` 先用回 `undefined`,不會報錯',
              '`let`/`const` 先用會 ReferenceError',
              '寫程式時**永遠先宣告再用**,別依賴 hoisting'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三種 hoisting 表現',
            intro: '看差別。', fileName: 'hoisting.js',
            code: '// function 宣告\nfoo(); // 正常,印 "hi"\nfunction foo() { console.log("hi"); }\n\n// var\nconsole.log(a); // undefined(不報錯)\nvar a = 5;\n\n// let / const\nconsole.log(b); // ReferenceError: Cannot access \'b\' before initialization\nlet b = 5;',
            annotations: [
              { line: 2, text: 'function 宣告整個搬到頂端,先呼叫合法。' },
              { line: 6, text: 'var 只有名字搬上去,值還是 undefined。' },
              { line: 10, text: 'let / const 搬上去但鎖住,在 TDZ 裡。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '判斷',
            intro: '`console.log(x); var x = 10;` 會印什麼?',
            template: '會印 ____', answer: 'undefined', hint: '`var` 名字搬了,值還沒指派。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個寫法**不會**報錯?',
            options: [
              { text: '`console.log(x); let x = 1;`', correct: false, feedback: 'TDZ 錯誤。' },
              { text: '`console.log(x); const x = 1;`', correct: false, feedback: 'TDZ 錯誤。' },
              { text: '`foo(); function foo() {}`', correct: true, feedback: '答對!function 宣告會 hoisting,可以先呼叫。' },
              { text: '`foo(); const foo = () => {};`', correct: false, feedback: 'const 不會 hoisting,會錯。' }
            ]
          }
        ]
      },
      {
        id: '5.9', title: '純函式概念', subtitle: '為什麼少用副作用', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '純函式 — 像數學公式的函式', subheading: '同樣輸入永遠同樣輸出',
            paragraphs: [
              '**純函式（pure function）有兩個條件:**',
              '1. **同樣輸入,永遠同樣輸出**(不依賴外部狀態、不用隨機、不用時間)',
              '2. **不產生副作用**(不改外面的變數、不發 API、不寫檔案、不 console.log)'
            ],
            callout: { emoji: '🧼', title: '為什麼推崇純函式', body: '- **好測** — 給輸入算輸出就行,不用設定環境\n- **好懂** — 看名字跟參數就知道在幹嘛\n- **好併行** — 沒副作用,可以平行跑' },
            points: [
              '純函式 = 沒副作用 + 同輸入同輸出',
              '副作用例子:改全域變數、發網路請求、印東西',
              '不可能 100% 純(總要有副作用),但越多越好',
              'React/Redux 大量採用純函式概念'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '純 vs 不純',
            intro: '比較兩個版本。', fileName: 'pure.js',
            code: '// 純函式 ✅\nfunction add(a, b) {\n  return a + b;\n}\n// 同樣輸入永遠同樣輸出、沒副作用\n\n// 不純函式 ❌(改外面變數)\nlet total = 0;\nfunction addToTotal(x) {\n  total += x;\n  return total;\n}\naddToTotal(5); // 5\naddToTotal(5); // 10 — 同樣輸入結果不同!\n\n// 不純函式 ❌(用隨機)\nfunction randomBetween(a, b) {\n  return a + Math.random() * (b - a);\n}',
            annotations: [
              { line: 2, text: '經典純函式 — 給 1, 2 永遠回 3。' },
              { line: 9, text: '改了外面的 total → 有副作用。' },
              { line: 13, text: '同樣輸入結果不同 → 不純。' },
              { line: 17, text: '用了 Math.random → 不純。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑出純函式',
            question: '下列哪個是**純函式**?',
            options: [
              { text: '`x => x * 2`', correct: true, feedback: '答對!同輸入同輸出、沒副作用。' },
              { text: '`x => { console.log(x); return x; }`', correct: false, feedback: 'console.log 是副作用。' },
              { text: '`() => Date.now()`', correct: false, feedback: '依賴時間,同樣呼叫結果不同。' },
              { text: '`x => { window.x = x; }`', correct: false, feedback: '改全域有副作用。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「純函式概念」的核心是?',
            options: [
              { text: '為什麼少用副作用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '5.10', title: '遞迴入門', subtitle: '函式自己叫自己', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '遞迴 — 函式呼叫自己', subheading: '解決「自我相似」的問題',
            paragraphs: [
              '遞迴(recursion)= 函式內部呼叫自己。處理「**問題可以拆成同類型的小問題**」很方便,例如階乘、走樹狀結構、費氏數列。',
              '**兩個關鍵**:**終止條件**(否則無限遞迴爆炸)、**遞迴呼叫**(問題變小)。'
            ],
            callout: { emoji: '🪞', title: '經典範例:階乘', body: 'n! = n × (n-1)!,且 0! = 1。\n\n```\nfact(5) = 5 × fact(4)\nfact(4) = 4 × fact(3)\n...\nfact(0) = 1\n```\n\n從下往上算回去。' },
            points: [
              '一定要有終止條件',
              '每次呼叫問題要變小',
              '太深會 stack overflow',
              '可讀性 > 效率(很多遞迴能改成迴圈但變難懂)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '階乘',
            intro: '經典遞迴。', fileName: 'factorial.js',
            code: 'function factorial(n) {\n  if (n <= 1) return 1;       // 終止條件\n  return n * factorial(n - 1); // 遞迴呼叫,問題變小\n}\n\nfactorial(5); // 5 * 4 * 3 * 2 * 1 = 120',
            annotations: [
              { line: 2, text: '沒這行會無限遞迴,瀏覽器當掉。' },
              { line: 3, text: '`n - 1` 讓問題變小,最後會碰到終止條件。' }
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '寫個費氏數列',
            intro: '`fib(n)` 回傳第 n 個費氏數。`fib(0)=0`, `fib(1)=1`, `fib(n)=fib(n-1)+fib(n-2)`。',
            starter: 'function fib(n) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'fib(0)', expected: 0 },
              { call: 'fib(1)', expected: 1 },
              { call: 'fib(5)', expected: 5 },
              { call: 'fib(10)', expected: 55 }
            ],
            hints: [
              '終止條件:`n <= 1` 直接 `return n`',
              '其他情況:`return fib(n - 1) + fib(n - 2)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「遞迴入門」的核心是?',
            options: [
              { text: '函式自己叫自己', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '5.11', title: '高階函式', subtitle: '函式吃函式、回傳函式', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '高階函式(higher-order function)', subheading: '把函式當資料',
            paragraphs: [
              '高階函式 = **吃函式當參數**,或**回傳函式**。聽起來很玄,其實你已經用過很多了。',
              'JS 內建大量高階函式:`.map(fn)`、`.filter(fn)`、`.sort(fn)`、`addEventListener(event, fn)`、`setTimeout(fn, ms)`。'
            ],
            callout: { emoji: '🎁', title: '為什麼有用', body: '把「動作」當資料傳來傳去,可以寫出極度通用的程式碼。例如 `.map` 不用知道你要做什麼變換,只要你給它一個函式,它就會「對每個元素套用」。' },
            points: [
              '吃函式:`.map(x => x * 2)`',
              '回傳函式:可以做「工廠」、「裝飾器」、「柯里化」',
              '陣列方法幾乎都是高階函式',
              '事件 listener、setTimeout 也是'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種高階函式',
            intro: '看清楚。', fileName: 'hof.js',
            code: '// 1. 吃函式\nfunction repeat(n, action) {\n  for (let i = 0; i < n; i++) action(i);\n}\nrepeat(3, i => console.log(i)); // 0, 1, 2\n\n// 2. 回傳函式\nfunction multiplyBy(n) {\n  return function(x) {\n    return x * n;\n  };\n}\nconst double = multiplyBy(2);\nconst triple = multiplyBy(3);\ndouble(5); // 10\ntriple(5); // 15',
            annotations: [
              { line: 2, text: '`action` 是傳進來的函式。' },
              { line: 8, text: '`multiplyBy` 回傳一個函式 — 這是「函式工廠」。' },
              { line: 13, text: '`double` 跟 `triple` 是用 `multiplyBy` 製造出來的新函式。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '用 map',
            intro: '把陣列每個元素變兩倍。',
            command: '[1, 2, 3].map(x => x * 2)', hint: '`.map(函式)`。',
            guideSteps: [
              '輸入 `[1, 2, 3].map(x => x * 2)`',
              '按 **Enter**',
              '會看到 `[2, 4, 6]`',
              '👉 試 `[1,2,3,4].filter(x => x % 2 === 0)`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\[.+\\]\\.map\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '哪個**不是**高階函式?',
            options: [
              { text: '`[1,2,3].map(x => x*2)`', correct: false, feedback: 'map 吃函式。' },
              { text: '`setTimeout(() => {}, 1000)`', correct: false, feedback: '吃函式。' },
              { text: '`Math.max(1, 2, 3)`', correct: true, feedback: '答對!`Math.max` 只吃數字,不吃函式。' },
              { text: '`[].forEach(fn)`', correct: false, feedback: '吃函式。' }
            ]
          }
        ]
      },
      {
        id: '5.12', title: '練習：寫個小計算機', subtitle: '把函式組合起來', timeMin: 7,
        steps: [
          {
            type: 'read', label: '開場', heading: '本章複習挑戰', subheading: '組合多個函式',
            paragraphs: [
              '寫四個基本運算函式(`add`、`sub`、`mul`、`div`),然後寫一個 `calc(op, a, b)` 根據 `op` 字串(`"+"`, `"-"`, `"*"`, `"/"`) 呼叫對應函式回傳結果。',
              '除以 0 要回傳 `null`、未知運算子也回 `null`。'
            ],
            points: [
              '四個小函式各做一件事',
              'calc 用 if/switch 派發',
              '錯誤情況 early return'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 calc(op, a, b)',
            intro: '依照規則回傳計算結果或 null。',
            starter: 'function add(a, b) { return a + b; }\nfunction sub(a, b) { return a - b; }\nfunction mul(a, b) { return a * b; }\nfunction div(a, b) {\n  // 補完\n}\n\nfunction calc(op, a, b) {\n  // 用 switch 或 if/else 分派\n  \n}\n',
            tests: [
              { call: 'calc("+", 2, 3)', expected: 5 },
              { call: 'calc("-", 10, 4)', expected: 6 },
              { call: 'calc("*", 3, 4)', expected: 12 },
              { call: 'calc("/", 10, 2)', expected: 5 },
              { call: 'calc("/", 5, 0)', expected: null },
              { call: 'calc("%", 5, 2)', expected: null }
            ],
            hints: [
              'div 裡先檢查 `b === 0` → return null',
              'calc 裡用 switch,case `"+"` → return add(a, b)',
              'default → return null'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：寫個小計算機」的核心是?',
            options: [
              { text: '把函式組合起來', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：寫個小計算機」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 6, number: '06', tag: '基礎',
    title: '陣列與物件', subtitle: '結構、常用方法、解構',
    lessons: [
      {
        id: '6.1', title: '陣列基礎', subtitle: '一串東西', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '陣列 — 一個盒子裡放很多東西', subheading: '有順序、用 index 取',
            paragraphs: [
              '陣列(array)= **有順序的清單**。寫法 `[1, 2, 3]`,中括號包起來、用逗號分開。',
              '存取:`arr[0]` 拿第一個(**index 從 0 開始**)、`arr.length` 看長度。最後一個的 index 是 `length - 1`。'
            ],
            callout: { emoji: '🎯', title: '陣列特性', body: '- 有順序(不像物件)\n- 元素**型別可以混搭**(JS 不強制統一)\n- index 從 0 開始(經典陷阱)\n- 用 `.length` 看長度' },
            points: [
              '`[]` 建立空陣列',
              '`arr[i]` 取第 i 個元素',
              '`arr.length` 是長度',
              'index 從 0 開始'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '建立、存取',
            intro: '建立一個陣列、取第二個元素。',
            command: 'const fruits = ["蘋果", "香蕉", "橘子"]; fruits[1]', hint: '`arr[index]`,index 從 0 開始。',
            guideSteps: [
              '貼上 `const fruits = ["蘋果", "香蕉", "橘子"]; fruits[1]`',
              '按 **Enter**',
              '會看到 `"香蕉"`（第 2 個）',
              '👉 試 `fruits.length` → `3`、`fruits[fruits.length - 1]` 取最後一個'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*\\w+\\[\\d+\\]\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取最後一個',
            intro: '不寫死 index、想動態取最後一個元素,補完。',
            template: 'arr[arr.length ____ 1]', answer: '-', hint: '長度 - 1 是最後一個的 index。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '陣列 `[10, 20, 30]` 的 `arr[2]` 是?',
            options: [
              { text: '`10`', correct: false, feedback: '那是 `arr[0]`。' },
              { text: '`20`', correct: false, feedback: '那是 `arr[1]`。' },
              { text: '`30`', correct: true, feedback: '答對！index 從 0 開始,第 3 個 index 是 2。' },
              { text: '`undefined`', correct: false, feedback: 'index 2 有東西。' }
            ]
          }
        ]
      },
      {
        id: '6.2', title: 'push / pop / shift / unshift', subtitle: '兩頭進出', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '陣列兩頭加減', subheading: '尾巴 push/pop、頭 shift/unshift',
            paragraphs: [
              '陣列尾巴:`push(x)` 加進去、`pop()` 拿走最後一個並回傳。',
              '陣列開頭:`unshift(x)` 加進去、`shift()` 拿走第一個並回傳。',
              '**這四個都會改原陣列**(mutating method)。如果要不改原陣列,改用 `concat`、`slice` 或展開運算子。'
            ],
            callout: { emoji: '🚪', title: '記憶法', body: 'push / pop = 後門進出(常用)\n\nshift / unshift = 前門進出(較少用,效能差,因為要搬移所有元素)' },
            points: [
              '`push` / `pop` → 後',
              '`shift` / `unshift` → 前',
              '四個都改原陣列',
              'shift / unshift 要搬所有元素,效能 O(n)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '四個方法演示',
            intro: '看一下。', fileName: 'push-pop.js',
            code: 'const arr = [2, 3];\n\narr.push(4);     // [2, 3, 4]\narr.unshift(1);  // [1, 2, 3, 4]\nconst last = arr.pop();  // [1, 2, 3],last = 4\nconst first = arr.shift(); // [2, 3],first = 1',
            annotations: [
              { line: 3, text: '`push(x)` 加到尾巴。' },
              { line: 4, text: '`unshift(x)` 加到頭。' },
              { line: 5, text: '`pop()` 拿走尾巴並回傳。' },
              { line: 6, text: '`shift()` 拿走頭並回傳。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: 'push 試試',
            intro: '加一個元素到尾巴。',
            command: 'const a = [1, 2]; a.push(3); a', hint: '`arr.push(x)`,然後印出陣列看結果。',
            guideSteps: [
              '貼上 `const a = [1, 2]; a.push(3); a`',
              '按 **Enter**',
              '會看到 `[1, 2, 3]`',
              '👉 試 `a.pop()` — 會回 `3` 且 a 變回 `[1, 2]`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*\\w+\\.push\\(.+\\);\\s*\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`arr.pop()` 會?',
            options: [
              { text: '加一個到尾巴', correct: false, feedback: '那是 push。' },
              { text: '拿走最後一個並回傳', correct: true, feedback: '答對!且陣列會變短。' },
              { text: '拿走第一個', correct: false, feedback: '那是 shift。' },
              { text: '回傳長度', correct: false, feedback: '長度看 `.length`。' }
            ]
          }
        ]
      },
      {
        id: '6.3', title: 'slice vs splice', subtitle: '名字像但很不一樣', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個名字超像的方法', subheading: '功能差很多',
            paragraphs: [
              '`slice(start, end)` — **不改原陣列**,回傳一個新的、從 start 到 end-1 的片段。',
              '`splice(start, deleteCount, ...items)` — **會改原陣列**,從 start 開始刪 deleteCount 個,然後插入 items。回傳被刪掉的陣列。'
            ],
            callout: { emoji: '✂️', title: '一句話記', body: '`slice` = **拷貝**(原陣列不變,回新陣列)\n\n`splice` = **動刀**(原陣列被改,回被剪走的)' },
            points: [
              '`slice` 純查、不改',
              '`splice` 會改、可刪可插',
              '兩者**容易拼錯**,寫程式時看清楚',
              '想複製整個陣列 → `arr.slice()`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩個對比',
            intro: '看效果。', fileName: 'slice-splice.js',
            code: '// slice — 不改原\nconst a = [1, 2, 3, 4, 5];\nconst part = a.slice(1, 4); // [2, 3, 4]\nconsole.log(a); // [1, 2, 3, 4, 5] 沒變\n\n// splice — 改原,刪掉再插\nconst b = [1, 2, 3, 4, 5];\nconst removed = b.splice(1, 2, "X"); // 從 index 1 刪 2 個、插 "X"\nconsole.log(b);       // [1, "X", 4, 5]\nconsole.log(removed); // [2, 3] 被刪掉的',
            annotations: [
              { line: 3, text: '`slice(1, 4)` 拷貝 index 1 到 3。' },
              { line: 4, text: '原陣列完全沒被動。' },
              { line: 8, text: '`splice` 改原、回傳被刪的。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對方法',
            intro: '想**不改原陣列**、複製一份完整的,用哪個?',
            template: 'const copy = original.____()', answer: 'slice', hint: '不改原 = 拷貝。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`splice` 跟 `slice` 最大差別是?',
            options: [
              { text: 'splice 比較快', correct: false, feedback: '不是效能差別。' },
              { text: 'splice 會改原陣列、slice 不會', correct: true, feedback: '答對!這是核心差別。' },
              { text: 'slice 只能拿走、splice 可以插入', correct: false, feedback: '對一半 — slice 拷貝、splice 才會插。' },
              { text: '兩者一樣', correct: false, feedback: '差很多。' }
            ]
          }
        ]
      },
      {
        id: '6.4', title: 'forEach / map / filter / reduce', subtitle: '陣列四天王', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '陣列四天王 — 不用 for 也能搞定', subheading: '每個都吃函式',
            paragraphs: [
              '這四個方法是 **JS 陣列操作的核心**,熟練後幾乎不用寫 for 迴圈。',
              '- `forEach(fn)` — 每個跑一次(沒回傳值)',
              '- `map(fn)` — 每個變換,**回傳新陣列**',
              '- `filter(fn)` — 留下符合的,**回傳新陣列**',
              '- `reduce(fn, init)` — 把陣列「縮成一個值」'
            ],
            callout: { emoji: '👑', title: '差別速記', body: '`forEach` → 跑就好,不回\n\n`map` → 變新陣列(長度一樣)\n\n`filter` → 留下符合的(長度變短)\n\n`reduce` → 全部合成一個值' },
            points: [
              '都吃函式當參數',
              'map / filter 回新陣列,不改原',
              'reduce 最強但最難懂',
              '可以鏈式呼叫:`arr.filter(...).map(...).reduce(...)`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '四天王實戰',
            intro: '同一個陣列、四種操作。', fileName: 'four-kings.js',
            code: 'const nums = [1, 2, 3, 4, 5];\n\n// forEach — 每個印出來\nnums.forEach(n => console.log(n));\n\n// map — 每個變兩倍\nconst doubled = nums.map(n => n * 2); // [2, 4, 6, 8, 10]\n\n// filter — 留偶數\nconst evens = nums.filter(n => n % 2 === 0); // [2, 4]\n\n// reduce — 全部加起來\nconst sum = nums.reduce((acc, n) => acc + n, 0); // 15\n\n// 鏈式組合\nconst result = nums\n  .filter(n => n % 2 === 1) // [1, 3, 5]\n  .map(n => n * 10)         // [10, 30, 50]\n  .reduce((acc, n) => acc + n, 0); // 90',
            annotations: [
              { line: 4, text: 'forEach 不回傳,純跑。' },
              { line: 7, text: 'map 回傳新陣列,**長度一樣**。' },
              { line: 10, text: 'filter 留下回 true 的,長度可能變短。' },
              { line: 13, text: 'reduce 的 `acc` 是累積值、`0` 是初始值。' },
              { line: 16, text: '鏈式 — 現代 JS 最美的地方。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: 'map 一下',
            intro: '把陣列每個加 10。',
            command: '[1, 2, 3].map(n => n + 10)', hint: '`.map(函式)`。',
            guideSteps: [
              '輸入 `[1, 2, 3].map(n => n + 10)`',
              '按 **Enter**',
              '會看到 `[11, 12, 13]`',
              '👉 試 `[1,2,3,4].filter(n => n > 2)` → `[3, 4]`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\[.+\\]\\.map\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '寫個 sum 函式',
            intro: '用 reduce 把陣列所有數字加起來,空陣列回 0。',
            starter: 'function sum(arr) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'sum([1, 2, 3, 4])', expected: 10 },
              { call: 'sum([])', expected: 0 },
              { call: 'sum([-1, 1])', expected: 0 }
            ],
            hints: [
              'reduce 寫法:`arr.reduce((acc, n) => acc + n, 0)`',
              '第二個參數 `0` 是初始值,空陣列也能正常運作'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑對工具',
            question: '想「從一串數字中,挑出大於 10 的,然後乘以 2」,用什麼組合?',
            options: [
              { text: 'forEach + push', correct: false, feedback: '能用但不夠優雅,沒用對工具。' },
              { text: 'filter + map', correct: true, feedback: '答對!filter 篩、map 變換。' },
              { text: '兩個 reduce', correct: false, feedback: '殺雞用牛刀。' },
              { text: 'sort', correct: false, feedback: 'sort 是排序,不是篩選。' }
            ]
          }
        ]
      },
      {
        id: '6.5', title: 'find / some / every', subtitle: '搜尋系列', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '三個搜尋方法', subheading: '回值、回真假',
            paragraphs: [
              '- `find(fn)` — 找到**第一個**符合的元素,回傳那個元素;沒找到回 `undefined`',
              '- `some(fn)` — **至少一個**符合就回 `true`,否則 `false`',
              '- `every(fn)` — **每個都**符合才回 `true`',
              '另外還有 `findIndex(fn)` — 找到第一個符合的 **index**,沒找到回 `-1`。'
            ],
            callout: { emoji: '🔍', title: '快速分辨', body: '`find` → 回元素\n\n`findIndex` → 回位置\n\n`some` / `every` → 回真假' },
            points: [
              'find / findIndex 找到就停',
              'some 至少一個 → true',
              'every 全部都要 → true',
              '空陣列:some 回 false、every 回 **true**(數學上的「空真理」)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '四個搜尋示範',
            intro: '看用法。', fileName: 'search.js',
            code: 'const users = [\n  { name: "Ella", age: 25 },\n  { name: "Bob", age: 17 },\n  { name: "Cathy", age: 30 }\n];\n\nusers.find(u => u.age >= 18);       // { name: "Ella", age: 25 }\nusers.findIndex(u => u.age >= 18);  // 0\nusers.some(u => u.age < 18);        // true(有未成年)\nusers.every(u => u.age < 18);       // false(不是全部)\nusers.every(u => u.age >= 0);       // true',
            annotations: [
              { line: 7, text: '`find` 回找到的第一個物件。' },
              { line: 9, text: '`some` 像「有沒有人 ___ 」。' },
              { line: 10, text: '`every` 像「是不是大家都 ___ 」。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: 'find 試試',
            intro: '找第一個大於 5 的數。',
            command: '[3, 7, 2, 9].find(n => n > 5)', hint: '`.find(條件函式)`。',
            guideSteps: [
              '輸入 `[3, 7, 2, 9].find(n => n > 5)`',
              '按 **Enter**',
              '會看到 `7`',
              '👉 試 `[1,2,3].some(n => n > 10)` → `false`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\[.+\\]\\.find\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`[].every(x => x > 0)` 回?',
            options: [
              { text: '`true`', correct: true, feedback: '答對!空陣列 every 永遠回 true(沒人不符合)。' },
              { text: '`false`', correct: false, feedback: '空陣列沒辦法說「至少一個」不符合。' },
              { text: '`undefined`', correct: false, feedback: 'every 永遠回布林。' },
              { text: '會報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '6.6', title: 'sort 的坑', subtitle: '預設是字串排序', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'sort 預設按字串排,數字會出包', subheading: '一定要傳比較函式',
            paragraphs: [
              '`arr.sort()` 預設**會把元素都轉成字串再排**。所以 `[1, 10, 2, 20].sort()` 是 `[1, 10, 2, 20]`(字串比較裡 `"10" < "2"`)。',
              '正確做法:傳一個比較函式 `(a, b) => a - b`,結果為負 → a 在前;為正 → b 在前;為 0 → 不變。'
            ],
            callout: { emoji: '🪤', title: '常見錯誤', body: '`[5, 1, 12, 3].sort()` → `[1, 12, 3, 5]`(錯)\n\n`[5, 1, 12, 3].sort((a, b) => a - b)` → `[1, 3, 5, 12]`(對)' },
            points: [
              '`.sort()` 預設用字串比較',
              '數字一定要傳 `(a, b) => a - b`',
              '`.sort()` 會**改原陣列**',
              '想倒序:`(a, b) => b - a`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '幾種 sort',
            intro: '看一下用法。', fileName: 'sort.js',
            code: '// 數字升冪\n[5, 1, 12, 3].sort((a, b) => a - b); // [1, 3, 5, 12]\n\n// 數字降冪\n[5, 1, 12, 3].sort((a, b) => b - a); // [12, 5, 3, 1]\n\n// 字串排序(預設就行)\n["banana", "apple", "cherry"].sort(); // ["apple", "banana", "cherry"]\n\n// 物件按屬性\nconst users = [{ age: 30 }, { age: 18 }, { age: 25 }];\nusers.sort((a, b) => a.age - b.age); // 按 age 升冪',
            annotations: [
              { line: 2, text: '經典 — 數字升冪要傳函式。' },
              { line: 5, text: '降冪交換 a, b。' },
              { line: 11, text: '按物件屬性排序,取對應屬性相減。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '數字升冪',
            intro: '把陣列升冪排序,補完。',
            template: 'arr.sort((a, b) => a ____ b)', answer: '-', hint: '相減 = 升冪。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑錯',
            question: '`[10, 2, 1].sort()` 的結果是?',
            options: [
              { text: '`[1, 2, 10]`', correct: false, feedback: '預設用字串比較,不會這樣排。' },
              { text: '`[1, 10, 2]`', correct: true, feedback: '答對!字串比較 `"10" < "2"`(逐字比 1 < 2)。' },
              { text: '`[10, 2, 1]`', correct: false, feedback: '原順序,但 sort 確實會排。' },
              { text: '會報錯', correct: false, feedback: '完全合法,只是結果不直覺。' }
            ]
          }
        ]
      },
      {
        id: '6.7', title: '物件基礎', subtitle: 'key 跟 value', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '物件 — 鍵值對的集合', subheading: '陣列用 index、物件用 key',
            paragraphs: [
              '物件(object)= **key-value 對**的集合,用大括號 `{}` 包,每個 key 後接 `:` 再接值,多個用 `,` 分。',
              '`const user = { name: "Ella", age: 25 }`。存取:`user.name` 或 `user["name"]`。'
            ],
            callout: { emoji: '🗂️', title: '物件 vs 陣列', body: '陣列:有順序、用 `index` 存取\n\n物件:**沒固定順序**、用 `key` 存取\n\n搞清楚要存什麼 → 順序資料用陣列、命名屬性用物件' },
            points: [
              'key 是字串(雙引號可省)',
              'value 可以是任何型別:數字、字串、陣列、物件、函式',
              '物件裡的函式叫**方法**',
              '可以後加屬性:`obj.newKey = "x"`'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '建立物件',
            intro: '宣告一個簡單物件、取屬性。',
            command: 'const u = { name: "Ella", age: 25 }; u.name', hint: '`obj.屬性` 取值。',
            guideSteps: [
              '貼上 `const u = { name: "Ella", age: 25 }; u.name`',
              '按 **Enter**',
              '會看到 `"Ella"`',
              '👉 試 `u.age`、`u["name"]`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=\\s*\\{.+\\};\\s*\\w+\\.\\w+\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '加屬性',
            intro: '已有 `const u = { name: "A" }`,後加 `age = 30`。',
            template: 'u.____ = 30', answer: 'age', hint: '直接點上去就行。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '物件跟陣列最大差別?',
            options: [
              { text: '物件比較快', correct: false, feedback: '效能差異不大。' },
              { text: '物件用 key 存取、陣列用 index', correct: true, feedback: '答對!陣列有順序,物件靠命名。' },
              { text: '物件不能放函式', correct: false, feedback: '物件方法很常見。' },
              { text: '陣列裡只能放數字', correct: false, feedback: '陣列可以放任何型別。' }
            ]
          }
        ]
      },
      {
        id: '6.8', title: '存取屬性', subtitle: 'dot vs 中括號', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種存取語法', subheading: '什麼時候用哪個',
            paragraphs: [
              '點記法(dot):`obj.name` — 簡潔,但 key 必須是**合法變數名**(沒空格、沒特殊字元)。',
              '中括號:`obj["any-key"]` — 適合**動態 key**(從變數取)或**特殊字元**的 key。'
            ],
            callout: { emoji: '🔑', title: '什麼時候用中括號', body: '1. key 有空格或特殊字元:`obj["my key"]`\n\n2. key 在變數裡:`const k = "name"; obj[k]`\n\n3. 數字 key:`obj[0]`(其實 obj 沒有真的數字 key,會轉字串)' },
            points: [
              'dot 寫法簡潔但有限制',
              '中括號裡是字串(用引號)或變數',
              '動態 key 一定要用中括號',
              '`obj.123` 違法,要 `obj["123"]`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種寫法',
            intro: '看一下。', fileName: 'access.js',
            code: 'const u = { name: "Ella", "user-id": 42 };\n\nu.name;        // "Ella"\nu["name"];     // "Ella"\nu["user-id"];  // 42(只能用中括號,key 有破折號)\n// u.user-id;  // 語法錯誤\n\nconst key = "name";\nu[key];        // "Ella"(動態 key 必須中括號)',
            annotations: [
              { line: 5, text: 'key 含 `-` 不能用 dot。' },
              { line: 9, text: '從變數取 key 必須中括號。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '動態取屬性',
            intro: '`key` 變數裡是 `"name"`,從物件取值,補完。',
            template: 'obj____', answer: '[key]', hint: '中括號裡放變數。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`obj["x-1"]` 換成 dot 寫法?',
            options: [
              { text: '`obj.x-1`', correct: false, feedback: '語法錯,`-` 會被當減號。' },
              { text: '`obj.x_1`', correct: false, feedback: 'key 名字不一樣了。' },
              { text: '**沒辦法**,key 有 `-` 必須用中括號', correct: true, feedback: '答對!dot 不接受特殊字元。' },
              { text: '`obj.(x-1)`', correct: false, feedback: '不存在這種語法。' }
            ]
          }
        ]
      },
      {
        id: '6.9', title: 'Object.keys / values / entries', subtitle: '走訪物件', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '三個轉換成陣列的工具', subheading: '物件 → 陣列才能用陣列方法',
            paragraphs: [
              '物件本身**不能用 `.map`、`.filter`**(那些是陣列方法)。要先用這三個轉成陣列:',
              '- `Object.keys(obj)` — 回傳 key 陣列',
              '- `Object.values(obj)` — 回傳 value 陣列',
              '- `Object.entries(obj)` — 回傳 `[key, value]` 配對的陣列(每個元素是長度 2 的小陣列)'
            ],
            callout: { emoji: '🔄', title: '組合套餐', body: '`Object.entries(obj).map(([k, v]) => ...)` 是現代 JS 走物件的標準寫法,用解構超漂亮。' },
            points: [
              '`Object.keys` → 字串陣列',
              '`Object.values` → 值陣列',
              '`Object.entries` → 配對陣列',
              '配合 forEach / map 走物件超順手'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三個方法用法',
            intro: '看演示。', fileName: 'object-tools.js',
            code: 'const user = { name: "Ella", age: 25, city: "Taipei" };\n\nObject.keys(user);    // ["name", "age", "city"]\nObject.values(user);  // ["Ella", 25, "Taipei"]\nObject.entries(user); // [["name", "Ella"], ["age", 25], ["city", "Taipei"]]\n\n// 走訪\nObject.entries(user).forEach(([key, value]) => {\n  console.log(`${key}: ${value}`);\n});',
            annotations: [
              { line: 3, text: '只要 key。' },
              { line: 5, text: 'entries 是配對 — `[key, value]`。' },
              { line: 8, text: '解構成 `key`、`value` 直接用。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '看 entries',
            intro: '試試。',
            command: 'Object.entries({ a: 1, b: 2 })', hint: '`Object.entries(物件)`。',
            guideSteps: [
              '輸入 `Object.entries({ a: 1, b: 2 })`',
              '按 **Enter**',
              '會看到 `[["a", 1], ["b", 2]]`',
              '👉 試 `Object.keys({ a: 1, b: 2 })` → `["a", "b"]`'
            ],
            validate: { type: 'regex', pattern: '^\\s*Object\\.(keys|values|entries)\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '想用 `.filter` 篩物件屬性,先要把物件轉成陣列。最常用哪個?',
            options: [
              { text: '`Object.keys`', correct: false, feedback: '只能拿 key,看不到 value。' },
              { text: '`Object.values`', correct: false, feedback: '只能拿 value,看不到 key。' },
              { text: '`Object.entries`', correct: true, feedback: '答對!配對好用,搭配解構超順。' },
              { text: '`JSON.stringify`', correct: false, feedback: '那是轉字串,不是陣列。' }
            ]
          }
        ]
      },
      {
        id: '6.10', title: '解構', subtitle: '一次拆出多個值', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '解構 — 一次拆好幾個變數', subheading: 'ES6 後改變寫法',
            paragraphs: [
              '解構讓你從陣列、物件**一次拆出多個值**,變成獨立變數。',
              '陣列解構:`const [a, b] = [1, 2]` — 按順序。',
              '物件解構:`const { name, age } = user` — 按 key 名稱。'
            ],
            callout: { emoji: '🎁', title: '解構好處', body: '- 少寫 `const a = arr[0]; const b = arr[1]`\n- 函式參數可以直接解構:`function fn({ name, age }) { ... }`\n- 可以給預設值跟改名' },
            points: [
              '陣列解構按位置',
              '物件解構按 key 名',
              '可以給預設值:`{ name = "訪客" }`',
              '可以改名:`{ name: n }` → 變數叫 `n`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '解構各種寫法',
            intro: '看清楚語法。', fileName: 'destructure.js',
            code: '// 陣列解構\nconst [a, b, c] = [1, 2, 3];\n// a=1, b=2, c=3\n\n// 跳過某個\nconst [first, , third] = [10, 20, 30]; // first=10, third=30\n\n// 物件解構\nconst { name, age } = { name: "Ella", age: 25 };\n\n// 改名 + 預設值\nconst { name: userName = "訪客", phone = "無" } = { name: "Bob" };\n// userName="Bob", phone="無"\n\n// 函式參數解構(超常用)\nfunction printUser({ name, age }) {\n  console.log(name, age);\n}\nprintUser({ name: "Cathy", age: 30 });',
            annotations: [
              { line: 6, text: '中間留空跳過 index 1。' },
              { line: 12, text: 'name 改名叫 userName、沒給就用預設。' },
              { line: 16, text: '函式參數直接解構,React/Vue 寫法的基礎。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '物件解構',
            intro: '一次拆兩個屬性。',
            command: 'const { x, y } = { x: 1, y: 2 }; x + y', hint: '`const { 屬性, 屬性 } = 物件`。',
            guideSteps: [
              '貼上 `const { x, y } = { x: 1, y: 2 }; x + y`',
              '按 **Enter**',
              '會看到 `3`',
              '👉 試 `const [a, b] = [10, 20]; a + b` → `30`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s*\\{.+\\}\\s*=.+;\\s*\\w+\\s*\\+\\s*\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑陷阱',
            question: '`const { a, b } = { b: 2 }` 之後,`a` 是?',
            options: [
              { text: '`null`', correct: false, feedback: 'JS 不會給 null。' },
              { text: '`undefined`', correct: true, feedback: '答對!key 沒對應的值就是 undefined。' },
              { text: '`0`', correct: false, feedback: '沒有預設值就是 undefined。' },
              { text: '會報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '6.11', title: '展開運算子 ...', subtitle: '攤開來用', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '...運算子 — 攤開或收集', subheading: '看上下文意思不同',
            paragraphs: [
              '`...` 在 ES6 後超常用,**兩種意思**:',
              '**展開(spread)**:把陣列/物件「攤開」成個別元素 — `[...arr1, ...arr2]` 合併兩個陣列。',
              '**剩餘(rest)**:把多個參數/元素「收集」成陣列 — `function fn(...args) { ... }`。'
            ],
            callout: { emoji: '🌟', title: '常見用法', body: '- 複製陣列:`const copy = [...arr]`\n- 合併陣列:`const combined = [...a, ...b]`\n- 合併物件:`const merged = {...a, ...b}`\n- 函式吃任意參數:`function sum(...nums)`' },
            points: [
              '展開:在 `[]` / `{}` / 呼叫時',
              '剩餘:在參數列裡',
              '物件展開 ES2018 才有',
              '展開做的是**淺拷貝**(下節詳講)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '...各種用法',
            intro: '看用法。', fileName: 'spread.js',
            code: '// 1. 複製陣列\nconst arr = [1, 2, 3];\nconst copy = [...arr]; // [1, 2, 3] 新陣列\n\n// 2. 合併陣列\nconst merged = [...arr, 4, 5]; // [1, 2, 3, 4, 5]\n\n// 3. 物件合併\nconst a = { x: 1 };\nconst b = { y: 2 };\nconst combined = { ...a, ...b }; // { x: 1, y: 2 }\n\n// 4. 函式 rest 參數\nfunction sum(...nums) {\n  return nums.reduce((acc, n) => acc + n, 0);\n}\nsum(1, 2, 3, 4); // 10\n\n// 5. 後面的覆蓋前面\nconst x = { a: 1, b: 2 };\nconst y = { ...x, b: 99 }; // { a: 1, b: 99 }',
            annotations: [
              { line: 3, text: '最快的陣列複製方法。' },
              { line: 11, text: '物件展開 — 合併屬性。' },
              { line: 14, text: 'rest 收集任意數量參數成陣列。' },
              { line: 21, text: '注意:後面屬性會覆蓋前面同名屬性。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '合併陣列',
            intro: '兩個陣列接成一個。',
            command: '[...[1, 2], ...[3, 4]]', hint: '`[...a, ...b]`。',
            guideSteps: [
              '輸入 `[...[1, 2], ...[3, 4]]`',
              '按 **Enter**',
              '會看到 `[1, 2, 3, 4]`',
              '👉 試 `{...{a: 1}, ...{b: 2}}`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\[\\s*\\.\\.\\..+\\]\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`const a = [1, 2]; const b = [...a]; b.push(3); a` 是?',
            options: [
              { text: '`[1, 2, 3]`', correct: false, feedback: '展開做了拷貝,a 不會被影響。' },
              { text: '`[1, 2]`', correct: true, feedback: '答對!`...` 拷貝出新陣列,改 b 不影響 a。' },
              { text: '`[3]`', correct: false, feedback: 'a 是原陣列。' },
              { text: '會報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '6.12', title: '深拷貝 vs 淺拷貝', subtitle: '改一個影響另一個的坑', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '物件 = 共享參考', subheading: '指派不會自動複製',
            paragraphs: [
              '原始型別(數字、字串...) 指派會**複製值**:`let a = 1; let b = a; b = 2; // a 還是 1`。',
              '物件指派只是**指向同一個物件**:`let a = {x: 1}; let b = a; b.x = 99; // a.x 也變 99!`。',
              '`...` 展開、`Object.assign` 做的是**淺拷貝**(只複製第一層),裡面的物件還是共享。'
            ],
            callout: { emoji: '🪞', title: '深拷貝怎麼做', body: '- 簡單:`JSON.parse(JSON.stringify(obj))`(但函式、Date 會壞)\n- 現代:`structuredClone(obj)`(瀏覽器內建,推薦)\n- 函式庫:lodash 的 `cloneDeep`' },
            points: [
              '物件指派 = 共用參考',
              '`...` 跟 `Object.assign` 是淺拷貝',
              '深拷貝用 `structuredClone(obj)`',
              '經典坑:陣列裡裝物件,展開後改物件會影響原陣列'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '淺 vs 深',
            intro: '看陷阱。', fileName: 'shallow-deep.js',
            code: '// 淺拷貝陷阱\nconst user = { name: "Ella", address: { city: "Taipei" } };\nconst shallow = { ...user };\nshallow.name = "Bob";              // 改 shallow.name,user 不變\nshallow.address.city = "Tokyo";    // 連 user.address.city 也變 Tokyo!\n\n// 深拷貝\nconst deep = structuredClone(user);\ndeep.address.city = "London";      // user 完全不受影響',
            annotations: [
              { line: 4, text: '第一層(name)被拷貝,改不影響原。' },
              { line: 5, text: '第二層(address)還是共用 — 淺拷貝的痛點。' },
              { line: 8, text: 'structuredClone 是現代的深拷貝方案。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '驗證共用參考',
            intro: '看看物件指派的真相。',
            command: 'const a = {x: 1}; const b = a; b.x = 99; a.x', hint: 'b 跟 a 是同一個物件。',
            guideSteps: [
              '貼上 `const a = {x: 1}; const b = a; b.x = 99; a.x`',
              '按 **Enter**',
              '會看到 `99` — 改 b 影響了 a',
              '👉 用 `const b = {...a}` 才是新物件'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*const\\s+\\w+\\s*=.+;\\s*\\w+\\..+;\\s*\\w+\\..+;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑陷阱',
            question: '`const a = [{x:1}]; const b = [...a]; b[0].x = 99; a[0].x` 是?',
            options: [
              { text: '`1`', correct: false, feedback: '`...` 是淺拷貝,裡面的物件還是共用。' },
              { text: '`99`', correct: true, feedback: '答對!淺拷貝經典陷阱 — 裡面的物件被共用。' },
              { text: '`undefined`', correct: false, feedback: 'a[0] 存在。' },
              { text: '會報錯', correct: false, feedback: '合法。' }
            ]
          }
        ]
      },
      {
        id: '6.13', title: 'JSON 基本操作', subtitle: 'stringify / parse', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'JSON — 資料的通用格式', subheading: '兩個方法搞定',
            paragraphs: [
              'JSON(JavaScript Object Notation)是**資料交換的通用格式** — 看起來像 JS 物件,但**只能是字串**(網路傳輸、儲存)。',
              '兩個方法:`JSON.stringify(obj)` 把物件轉字串、`JSON.parse(str)` 把字串轉回物件。'
            ],
            callout: { emoji: '📄', title: 'JSON 規則', body: '- key 必須是**字串**(用雙引號)\n- value 可以是:字串、數字、布林、null、物件、陣列\n- **不支援**:`undefined`、函式、Date(會被忽略或變字串)' },
            points: [
              '`JSON.stringify(obj)` → 字串',
              '`JSON.parse(str)` → 物件',
              'API 回傳通常是 JSON 字串',
              'localStorage 存物件要 stringify'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'JSON 來回轉',
            intro: '常見用法。', fileName: 'json.js',
            code: '// 物件 → 字串\nconst user = { name: "Ella", age: 25 };\nconst str = JSON.stringify(user);\n// \'{"name":"Ella","age":25}\'\n\n// 美化(縮排 2 個空格)\nJSON.stringify(user, null, 2);\n\n// 字串 → 物件\nconst back = JSON.parse(str);\n// { name: "Ella", age: 25 }\n\n// 存進 localStorage\nlocalStorage.setItem("user", JSON.stringify(user));\nconst loaded = JSON.parse(localStorage.getItem("user"));',
            annotations: [
              { line: 3, text: '預設不換行、不縮排。' },
              { line: 7, text: '`null, 2` → 美化,縮排 2 個空格。' },
              { line: 14, text: 'localStorage 只能存字串,所以一定要 stringify。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: 'stringify',
            intro: '把物件變字串。',
            command: 'JSON.stringify({ a: 1, b: [2, 3] })', hint: '`JSON.stringify(...)`。',
            guideSteps: [
              '輸入 `JSON.stringify({ a: 1, b: [2, 3] })`',
              '按 **Enter**',
              '會看到 `\'{"a":1,"b":[2,3]}\'`',
              '👉 試 `JSON.parse(\'{"x":42}\')`'
            ],
            validate: { type: 'regex', pattern: '^\\s*JSON\\.(stringify|parse)\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`JSON.stringify({ a: undefined, b: 2 })` 結果是?',
            options: [
              { text: '`\'{"a":undefined,"b":2}\'`', correct: false, feedback: 'JSON 不支援 undefined。' },
              { text: '`\'{"a":null,"b":2}\'`', correct: false, feedback: '不是 null,是直接被丟掉。' },
              { text: '`\'{"b":2}\'`', correct: true, feedback: '答對!`undefined` 的屬性會被忽略掉。' },
              { text: '會報錯', correct: false, feedback: '不會錯,只是會跳過。' }
            ]
          }
        ]
      },
      {
        id: '6.14', title: '練習：學生成績統計', subtitle: '陣列物件混合應用', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '本章複習挑戰', subheading: '陣列方法 + 物件操作',
            paragraphs: [
              '有一個學生陣列,每個學生是物件:`{ name, score }`。',
              '寫一個 `stats(students)` 函式回傳一個物件 `{ average, top, fails }`:',
              '- `average`:平均分數(四捨五入到整數)',
              '- `top`:分數最高的學生(物件)',
              '- `fails`:分數 < 60 的學生**名字陣列**'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 stats(students)',
            intro: '依照規則回傳統計物件。空陣列回 `{ average: 0, top: null, fails: [] }`。',
            starter: 'function stats(students) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'stats([{name:"A",score:80},{name:"B",score:60},{name:"C",score:40}]).average', expected: 60 },
              { call: 'stats([{name:"A",score:80},{name:"B",score:60},{name:"C",score:40}]).top.name', expected: 'A' },
              { call: 'stats([{name:"A",score:80},{name:"B",score:60},{name:"C",score:40}]).fails.join(",")', expected: 'C' },
              { call: 'stats([]).average', expected: 0 },
              { call: 'stats([]).top', expected: null }
            ],
            hints: [
              '空陣列要早早 return:`if (students.length === 0) return {...}`',
              'average:`Math.round(students.reduce((s, x) => s + x.score, 0) / students.length)`',
              'top:`students.reduce((a, b) => b.score > a.score ? b : a)`',
              'fails:`students.filter(s => s.score < 60).map(s => s.name)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：學生成績統計」的核心是?',
            options: [
              { text: '陣列物件混合應用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：學生成績統計」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 7, number: '07', tag: '主菜',
    title: 'ES6+ 現代語法', subtitle: '把 JS 寫得短又乾淨',
    lessons: [
      {
        id: '7.1', title: '為什麼有 ES6', subtitle: '一段語言演進史', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'ES6 — JS 史上最大改版', subheading: '2015 年的全面升級',
            paragraphs: [
              'JS 全名 ECMAScript,規格版本叫 ES1、ES2、... 一路到現在。**ES6**(也叫 ES2015)是 2015 年的大改版,引入了 `let`/`const`、箭頭函式、模板字串、解構、`class`、`Promise`、`import/export` 等一堆讓 JS 變現代的東西。',
              '在那之前 JS 是「玩具語言」 — 寫網頁互動還行,寫大專案會痛。ES6 之後變成可以撐起大型應用的語言。'
            ],
            callout: { emoji: '📅', title: '版本演進', body: '- ES5(2009)— 加 `JSON`、`Array.map`\n- **ES6(2015)— 大改版**\n- ES2016~ 每年一個小版,加新功能\n- 現在每年都有新東西(Optional Chaining、`??`、`structuredClone`...)' },
            points: [
              'ES6 = ES2015,大改版',
              '此後每年小版本(ES2016, 2017, ...)',
              '所有現代瀏覽器都支援',
              '老瀏覽器要用 Babel 編譯成 ES5'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'ES5 vs ES6',
            intro: '同一段邏輯兩種寫法。', fileName: 'es5-vs-es6.js',
            code: '// ES5 寫法\nvar name = "Ella";\nvar greet = function(name) {\n  return "Hi " + name;\n};\nvar users = ["A", "B", "C"];\nfor (var i = 0; i < users.length; i++) {\n  console.log(greet(users[i]));\n}\n\n// ES6 寫法\nconst name2 = "Ella";\nconst greet2 = name => `Hi ${name}`;\nconst users2 = ["A", "B", "C"];\nusers2.forEach(u => console.log(greet2(u)));',
            annotations: [
              { line: 1, text: 'ES5 用 `var`,作用域亂跑。' },
              { line: 12, text: 'ES6 用 `const`,作用域乾淨。' },
              { line: 13, text: '箭頭函式 + 模板字串,短了一半。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'ES6 是哪一年的標準?',
            options: [
              { text: '2009', correct: false, feedback: '那是 ES5。' },
              { text: '2015', correct: true, feedback: '答對!所以也叫 ES2015。' },
              { text: '2020', correct: false, feedback: '那年是 ES2020,加了 `??` 跟 Optional Chaining。' },
              { text: '2023', correct: false, feedback: '太晚了。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「為什麼有 ES6」的核心是?',
            options: [
              { text: '一段語言演進史', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '7.2', title: 'let / const 全面取代 var', subtitle: '為什麼別再用 var', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'var 的三大原罪', subheading: 'ES6 修了它們',
            paragraphs: [
              '`var` 是 ES5 時代唯一的宣告方式。它有三個坑:',
              '1. **沒有區塊作用域** — `if` / `for` 裡的 `var` 外面也看得到',
              '2. **可以重複宣告** — `var x = 1; var x = 2;` 不會錯',
              '3. **Hoisting 不報錯** — 沒宣告先用會拿到 `undefined`'
            ],
            callout: { emoji: '⚠️', title: '為什麼還會看到 var', body: '舊專案、教科書範例、Stack Overflow 老答案還是充滿 `var`。新寫的全部用 `let`/`const`,看到 `var` 就知道是上古寫法。' },
            points: [
              '`const` 預設,不會改值才用',
              '要改值才用 `let`',
              '**永遠不要用 `var`**',
              'ESLint 規則 `no-var` 可以幫你擋'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'var 三個坑',
            intro: '看實際問題。', fileName: 'var-problems.js',
            code: '// 1. 區塊作用域問題\nif (true) {\n  var x = 1;\n}\nconsole.log(x); // 1 — 外面看得到!\n\n// 2. 重複宣告不報錯\nvar y = 1;\nvar y = 2; // 完全合法,容易蓋掉舊值\n\n// 3. for 迴圈裡的經典坑\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0); // 印 3, 3, 3\n}\n// 換成 let → 印 0, 1, 2(每次迴圈一個新的 i)',
            annotations: [
              { line: 3, text: '`var` 在 if 裡宣告,外面也看得到。' },
              { line: 9, text: 'var 可以重複宣告,容易意外覆蓋。' },
              { line: 12, text: '`var i` 全 for 共用一個,迴圈跑完 i 已經是 3。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對關鍵字',
            intro: '宣告一個不會改值的 `PI`,用哪個?',
            template: '____ PI = 3.14159', answer: 'const', hint: '不會改值就用最嚴格的。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`var` 的最大問題是?',
            options: [
              { text: '太短難打', correct: false, feedback: '其實比 let/const 短。' },
              { text: '沒有區塊作用域 + 容易出意外', correct: true, feedback: '答對!這就是 ES6 引入 let/const 的原因。' },
              { text: 'JS 已禁止', correct: false, feedback: '還能用,只是不建議。' },
              { text: '不能改值', correct: false, feedback: 'var 可以改。' }
            ]
          }
        ]
      },
      {
        id: '7.3', title: '模板字串', subtitle: '反引號跟 ${}', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '反引號字串 — 多功能字串', subheading: '插值、跨行、tagged template',
            paragraphs: [
              '反引號字串(template literal)用 `` ` `` 包,有三個能力:',
              '**插值**:`` `嗨 ${name}` `` — `${}` 裡放任何運算式',
              '**跨行**:`` `第一行\\n第二行` `` 可以直接換行(字串裡會有真換行)',
              '**Tagged template**:函式名後直接接反引號字串,用來做 i18n、HTML 安全處理等(進階)'
            ],
            callout: { emoji: '✨', title: 'ES6 前的痛', body: '想插個變數要寫 `"嗨 " + name + ",今天 " + day + " 號"`,引號加號滿天飛。現在 `` `嗨 ${name},今天 ${day} 號` `` 就好。' },
            points: [
              '反引號 `` ` `` 在 Tab 上面',
              '`${運算式}` 內可放任何 JS',
              '直接換行不用 `\\n`',
              '配合解構超級乾淨'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫一個多行字串',
            intro: '用反引號寫跨行訊息。',
            command: 'const name = "Ella"; `嗨 ${name},\\n歡迎!`', hint: '反引號 `` ` `` + `${}`。',
            guideSteps: [
              '貼上 `` const name = "Ella"; `嗨 ${name},\\n歡迎!` ``',
              '按 **Enter**',
              '會看到字串包含換行',
              '👉 試 `` `1 + 2 = ${1 + 2}` ``'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*`.+`\\s*;?\\s*$' }
          },
          {
            type: 'fillBlank', label: '補一補', heading: '插值語法',
            intro: '把變數 `name` 插進反引號字串,補完。',
            template: '`嗨, ____{name}`', answer: '$', hint: '插值符號。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '下列哪個**不是**反引號字串的特性?',
            options: [
              { text: '可以插變數', correct: false, feedback: '是核心功能。' },
              { text: '可以跨行', correct: false, feedback: '是核心功能。' },
              { text: '比一般字串跑得快', correct: true, feedback: '答對!效能差異很小,不是特性。' },
              { text: '可以做 tagged template', correct: false, feedback: '是進階功能。' }
            ]
          }
        ]
      },
      {
        id: '7.4', title: '箭頭函式回顧', subtitle: '它的 this 不一樣', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '箭頭函式 — 不只是寫短', subheading: '`this` 行為不同',
            paragraphs: [
              '前面 5.6 學過箭頭函式語法,這裡補一個重要差異:**箭頭函式沒有自己的 `this`**。',
              '`this` 沿用「**外層作用域**」的 `this`。這在物件方法、callback 裡有很大差別 — 物件方法不該用箭頭(會抓到 window),但 callback 用箭頭超方便(不用 `.bind`)。'
            ],
            callout: { emoji: '🎯', title: '什麼時候用箭頭', body: '✅ 陣列方法、callback、setTimeout 內\n\n❌ 物件方法(用 method 簡寫 `name() {}`)\n\n❌ 建構式(用 `function` 或 `class`)' },
            points: [
              '箭頭沒有自己的 `this`',
              '沒有 `arguments`(用 `...args` 代替)',
              '不能當建構式 `new`',
              '不能用 `function*` 變 generator'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'this 行為差異',
            intro: '看一下這個經典差別。', fileName: 'arrow-this.js',
            code: 'const obj = {\n  name: "Ella",\n  // 一般函式 — this 是 obj\n  sayName() {\n    console.log(this.name); // "Ella"\n  },\n  // 箭頭函式 — this 不是 obj!\n  sayNameArrow: () => {\n    console.log(this.name); // undefined(this 是外層)\n  },\n  // callback 用箭頭超讚\n  delayedHi() {\n    setTimeout(() => {\n      console.log(this.name); // "Ella" — 箭頭沿用外層 this\n    }, 100);\n  }\n};',
            annotations: [
              { line: 4, text: '物件方法,`this` 是 obj。' },
              { line: 8, text: '箭頭函式,`this` 不是 obj — 抓到外層(瀏覽器是 window)。' },
              { line: 13, text: '經典用法 — callback 用箭頭,`this` 沿用外層,不用 `.bind(this)`。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對寫法',
            intro: '物件方法,**避免**用箭頭。下面哪種寫法 OK?',
            template: 'sayHi() { console.log(this.name) }  // 用____簡寫', answer: '方法', hint: '物件裡的函式叫?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '箭頭函式跟一般函式最大差別是?',
            options: [
              { text: '箭頭函式跑比較快', correct: false, feedback: '差異不大。' },
              { text: '箭頭沒有自己的 `this`,沿用外層', correct: true, feedback: '答對!這是兩者最關鍵的差別。' },
              { text: '箭頭不能 return', correct: false, feedback: '可以,還能隱式 return。' },
              { text: '箭頭只能單參數', correct: false, feedback: '可以多參數。' }
            ]
          }
        ]
      },
      {
        id: '7.5', title: '預設參數 + 剩餘參數', subtitle: '...args 怎麼用', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個 ES6 函式技巧', subheading: '寫起來短又安全',
            paragraphs: [
              '**預設參數**(5.4 學過):`function greet(name = "訪客") { ... }` — 沒傳就用預設。',
              '**剩餘參數**(rest):`function sum(...nums) { ... }` — 把多個引數收成一個陣列。'
            ],
            callout: { emoji: '⚠️', title: 'rest vs arguments', body: '以前用 `arguments`(類陣列、不能用 map),現在用 `...rest`(真陣列、能用所有陣列方法)。箭頭函式只能用 `...rest`,沒有 arguments。' },
            points: [
              '預設參數寫在參數列裡',
              'rest 用 `...名稱`',
              'rest 一定要放最後',
              'rest 收到的是真陣列'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '一起用',
            intro: '兩個技巧合體。', fileName: 'params-rest.js',
            code: '// rest 收集多個引數成陣列\nfunction sum(...nums) {\n  return nums.reduce((s, n) => s + n, 0);\n}\nsum(1, 2, 3, 4); // 10\n\n// 預設參數 + rest\nfunction join(separator = ", ", ...words) {\n  return words.join(separator);\n}\njoin();                 // ""\njoin("-", "a", "b");    // "a-b"\njoin(" | ", "x", "y", "z"); // "x | y | z"',
            annotations: [
              { line: 2, text: '`...nums` 把所有引數收進陣列。' },
              { line: 8, text: '`separator` 有預設值、後面 `...words` 收剩下的。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個 max 函式',
            intro: '吃任意數量參數、回最大值。',
            command: 'function max(...n) { return Math.max(...n); } max(3, 7, 1)', hint: '`...n` 收集、`Math.max(...n)` 展開。',
            guideSteps: [
              '貼上 `function max(...n) { return Math.max(...n); } max(3, 7, 1)`',
              '按 **Enter**',
              '會看到 `7`',
              '👉 試 `max(1, 9, 5, 2)` → `9`'
            ],
            validate: { type: 'regex', pattern: '^\\s*function\\s+\\w+\\s*\\(\\.\\.\\..+\\).+\\}\\s*\\w+\\(.*\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'rest 參數 `...args` 要放哪?',
            options: [
              { text: '一定要第一個', correct: false, feedback: '反了。' },
              { text: '一定要最後一個', correct: true, feedback: '答對!後面不能再有其他參數。' },
              { text: '隨便位置', correct: false, feedback: '不行,只能在最後。' },
              { text: '不可跟其他參數共用', correct: false, feedback: '可以,只要 rest 在最後。' }
            ]
          }
        ]
      },
      {
        id: '7.6', title: '解構進階', subtitle: '改名、預設值、巢狀', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '解構的進階玩法', subheading: '不只是基本拆解',
            paragraphs: [
              '6.10 學過基本解構,這裡是進階:',
              '- **改名**:`const { name: userName } = obj` → 變數叫 userName',
              '- **預設值**:`const { age = 18 } = obj` → 沒給時用 18',
              '- **巢狀解構**:`const { user: { name } } = data` → 一路鑽進去',
              '- **rest 解構**:`const { name, ...others } = obj` → 剩下的收進 others'
            ],
            callout: { emoji: '🎁', title: '函式參數的最佳組合', body: '`function fn({ name = "訪客", age = 18, ...extra } = {})` — 改名、預設、rest、整個物件預設值,一行搞定全部。' },
            points: [
              '改名:`{ key: 新名 }`',
              '預設:`{ key = 預設值 }`',
              '改名 + 預設:`{ key: 新名 = 預設值 }`',
              'rest:`{ a, ...rest }`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '進階解構展示',
            intro: '組合起來。', fileName: 'destructure-advanced.js',
            code: '// 改名\nconst { name: userName } = { name: "Ella" };\n// userName = "Ella"\n\n// 預設值\nconst { age = 18 } = {};\n// age = 18\n\n// 改名 + 預設\nconst { name: n = "訪客" } = {};\n// n = "訪客"\n\n// 巢狀\nconst data = { user: { name: "Bob", profile: { city: "Taipei" } } };\nconst { user: { name, profile: { city } } } = data;\n// name = "Bob", city = "Taipei"\n\n// rest\nconst { x, ...rest } = { x: 1, y: 2, z: 3 };\n// x = 1, rest = { y: 2, z: 3 }\n\n// 函式參數綜合用\nfunction createUser({ name = "訪客", age = 18, ...meta } = {}) {\n  console.log(name, age, meta);\n}',
            annotations: [
              { line: 2, text: '`name: userName` 把 name 改名成 userName。' },
              { line: 15, text: '巢狀解構,直接拆到深層。' },
              { line: 19, text: 'rest 收集剩下的屬性。' },
              { line: 23, text: '函式參數加 `= {}` 預設值,連 `fn()` 不傳參數都能跑。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '改名 + 預設',
            intro: '把 `name` 改名成 `username`、給預設 `"匿名"`。',
            command: 'const { name: username = "匿名" } = {}; username', hint: '`{ name: 新名 = 預設值 }`。',
            guideSteps: [
              '貼上 `const { name: username = "匿名" } = {}; username`',
              '按 **Enter**',
              '會看到 `"匿名"`',
              '👉 試試傳 `{ name: "Ella" }`'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s*\\{.+\\}\\s*=.+;\\s*\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`const { a: b = 5 } = { a: undefined }` 後,`b` 是?',
            options: [
              { text: '`undefined`', correct: false, feedback: 'undefined 會觸發預設。' },
              { text: '`5`', correct: true, feedback: '答對!undefined → 用預設值。' },
              { text: '`null`', correct: false, feedback: '沒有 null 出現。' },
              { text: '會報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '7.7', title: 'Optional Chaining ?.', subtitle: '安全存取屬性', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '?. — 不存在就回 undefined,不爆炸', subheading: '深層存取的救星',
            paragraphs: [
              '存取 `user.profile.name` 時,若 `user.profile` 是 `null`/`undefined` 會直接報 TypeError。以前要寫 `user && user.profile && user.profile.name`,很醜。',
              'ES2020 加了 **Optional Chaining `?.`**:`user?.profile?.name` — 中間任何一個是 null/undefined 就**整個回 undefined**,不爆炸。'
            ],
            callout: { emoji: '🛡️', title: '三種用法', body: '- 屬性:`obj?.prop`\n- 中括號:`obj?.[key]`\n- 函式呼叫:`fn?.()`(函式不存在就回 undefined,不會錯)' },
            points: [
              '中間 null/undefined → 整個 undefined',
              '可以連續用:`a?.b?.c?.d`',
              '只擋 null/undefined,**不擋其他 falsy**',
              '搭配 `??` 給預設值最棒'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '?. 三種用法',
            intro: '看用法。', fileName: 'optional-chaining.js',
            code: 'const user = { name: "Ella" };\n\n// 屬性\nuser?.profile?.city;       // undefined (沒爆炸)\nuser.profile.city;          // TypeError\n\n// 中括號\nconst key = "name";\nuser?.[key];                // "Ella"\n\n// 函式呼叫\nuser.greet?.();             // undefined (greet 不存在,不爆)\nuser.greet();               // TypeError\n\n// 經典組合:?. + ??\nconst city = user?.profile?.city ?? "未知";\n// city = "未知"',
            annotations: [
              { line: 4, text: 'profile 是 undefined,但 `?.` 攔住,整個回 undefined。' },
              { line: 12, text: 'greet 不存在,`?.()` 直接跳過,不會 TypeError。' },
              { line: 16, text: '`?.` 配 `??` 是現代 JS 預設值的標準寫法。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '試試 ?.',
            intro: '安全存取深層屬性。',
            command: 'const u = {}; u?.profile?.name', hint: '`?.` 在每個可能 null 的點。',
            guideSteps: [
              '輸入 `const u = {}; u?.profile?.name`',
              '按 **Enter**',
              '會看到 `undefined`(不爆炸)',
              '👉 試 `u.profile.name` — 會 TypeError'
            ],
            validate: { type: 'regex', pattern: '^\\s*const\\s+\\w+\\s*=.+;\\s*\\w+(\\?\\.\\w+)+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`obj?.x` 在 `obj` 是 `null` 時回?',
            options: [
              { text: '`null`', correct: false, feedback: '永遠是 undefined。' },
              { text: '`undefined`', correct: true, feedback: '答對!`?.` 攔住 null/undefined,回 undefined。' },
              { text: '報錯', correct: false, feedback: '`?.` 就是為了避免報錯。' },
              { text: '`0`', correct: false, feedback: '不會有預設值。' }
            ]
          }
        ]
      },
      {
        id: '7.8', title: 'Nullish Coalescing ??', subtitle: '比 || 更精準', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '?? — 真正的「沒有就用預設」', subheading: '不會誤判 0 跟 ""',
            paragraphs: [
              '`a || b`:`a` 是 **falsy** 就用 `b` — 包含 `0`、`""`、`null`、`undefined`、`NaN`、`false`。',
              '`a ?? b`:**只有** `a` 是 `null` 或 `undefined` 才用 `b` — 其他保留。',
              '想要「真正的沒有才用預設」就用 `??`。'
            ],
            callout: { emoji: '🎯', title: '一個常見坑', body: '`const count = input || 10` — 若 `input = 0`,會被當成「沒輸入」用 10。\n\n`const count = input ?? 10` — 只有 `input` 真的沒給才用 10。' },
            points: [
              '`||` 看 falsy',
              '`??` 只看 null/undefined',
              '`??` ES2020 才有',
              '配 `?.` 是預設值的標準寫法'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '差異對照',
            intro: '看哪裡不同。', fileName: 'nullish.js',
            code: '0 || 5    // 5  (0 是 falsy,用 5)\n0 ?? 5    // 0  (0 不是 null/undefined,保留)\n\n"" || "x" // "x"\n"" ?? "x" // ""\n\nnull ?? 5      // 5\nundefined ?? 5 // 5\nfalse ?? 5     // false (false 不是 null/undefined)\n\n// 常用 + ?.\nconst city = user?.profile?.city ?? "未設定";',
            annotations: [
              { line: 1, text: '`||` 把 0 當 falsy 換掉。' },
              { line: 2, text: '`??` 只看 null/undefined,0 保留。' },
              { line: 12, text: '經典組合 — `?.` 安全存取 + `??` 預設值。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對運算子',
            intro: '想「使用者沒填才用預設,但 `0` 跟空字串保留」,用哪個?',
            template: 'const x = input ____ "預設"', answer: '??', hint: 'ES2020 才有的新運算子。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`false ?? "x"` 結果是?',
            options: [
              { text: '`"x"`', correct: false, feedback: 'false 不是 null/undefined,?? 不換掉。' },
              { text: '`false`', correct: true, feedback: '答對!?? 只看 null/undefined。' },
              { text: '`undefined`', correct: false, feedback: '沒有 undefined 出現。' },
              { text: '報錯', correct: false, feedback: '合法。' }
            ]
          }
        ]
      },
      {
        id: '7.9', title: 'Set / Map', subtitle: '兩個被低估的資料結構', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '陣列跟物件之外的選擇', subheading: '有時候它們更適合',
            paragraphs: [
              '**Set** — 不重複的集合。常用於「去重」、「快速判斷有沒有」。',
              '**Map** — 像物件,但 key 可以是**任何型別**(物件、函式...),且**保留插入順序**、有 `.size` 直接看大小。'
            ],
            callout: { emoji: '🎒', title: '什麼時候用', body: 'Set:陣列去重 `[...new Set(arr)]`、快速 `.has(x)` 查找\n\nMap:key 不是字串時(例如用物件當 key)、需要保留順序、大量增刪查改' },
            points: [
              'Set:`.add(x)` / `.has(x)` / `.size`',
              'Map:`.set(k, v)` / `.get(k)` / `.has(k)`',
              '都是 ES6 新東西',
              '都可以用 for...of 走訪'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'Set 跟 Map',
            intro: '看用法。', fileName: 'set-map.js',
            code: '// Set\nconst s = new Set([1, 2, 2, 3, 3, 3]);\ns.size;          // 3(自動去重)\ns.has(2);        // true\ns.add(4);\n[...s];          // [1, 2, 3, 4]\n\n// 陣列去重經典寫法\nconst dedup = [...new Set([1, 1, 2, 3, 3])]; // [1, 2, 3]\n\n// Map\nconst m = new Map();\nm.set("name", "Ella");\nm.set("age", 25);\nm.get("name");   // "Ella"\nm.size;          // 2\nm.has("age");    // true\n\n// key 可以是物件\nconst keyObj = {};\nm.set(keyObj, "secret");\nm.get(keyObj);   // "secret"',
            annotations: [
              { line: 2, text: '丟陣列進去,自動去重。' },
              { line: 9, text: '陣列去重最簡單的寫法。' },
              { line: 19, text: 'Map 的 key 可以是物件 — 物件當 key 是 Map 的招牌能力。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '陣列去重',
            intro: '用 Set 去重。',
            command: '[...new Set([1, 2, 2, 3, 3, 3])]', hint: '`[...new Set(arr)]`。',
            guideSteps: [
              '輸入 `[...new Set([1, 2, 2, 3, 3, 3])]`',
              '按 **Enter**',
              '會看到 `[1, 2, 3]`',
              '👉 這是現代 JS 的標準去重寫法'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\[\\s*\\.\\.\\.\\s*new\\s+Set\\(.+\\)\\s*\\]\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑對工具',
            question: '想用「使用者物件」當 key 存資料,要用?',
            options: [
              { text: '物件 `{}`', correct: false, feedback: '物件的 key 只能是字串,物件當 key 會被轉成 `"[object Object]"`。' },
              { text: '陣列', correct: false, feedback: '不是 key-value 結構。' },
              { text: 'Map', correct: true, feedback: '答對!Map 的 key 可以是任何型別。' },
              { text: 'Set', correct: false, feedback: 'Set 沒 value,只有值。' }
            ]
          }
        ]
      },
      {
        id: '7.10', title: 'Symbol 跟 BigInt', subtitle: '兩個少見但重要的型別', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個你可能沒見過的型別', subheading: '不常用但有它的用途',
            paragraphs: [
              '**Symbol** — 每次呼叫 `Symbol("desc")` 都產生一個獨一無二的值,常拿來當「絕不會重複的 key」。',
              '**BigInt** — JS 的 `number` 最大安全整數是 `2^53 - 1`,再大會失準。需要超大整數運算就用 `BigInt`,寫法 `123n` 或 `BigInt(123)`。'
            ],
            callout: { emoji: '🎓', title: '什麼時候用', body: 'Symbol:寫函式庫、避免屬性碰撞(99% 寫應用碰不到)\n\nBigInt:加密、超大整數運算、區塊鏈(平常算錢也用不上)' },
            points: [
              'Symbol 每次產生唯一值',
              'Symbol 不能用 new',
              'BigInt 後綴 `n`',
              'BigInt 不能跟 number 直接運算,要先轉'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩個型別示範',
            intro: '看一下基本用法。', fileName: 'symbol-bigint.js',
            code: '// Symbol\nconst a = Symbol("id");\nconst b = Symbol("id");\na === b;        // false(永遠不相等)\ntypeof a;       // "symbol"\n\nconst SECRET = Symbol("secret");\nconst obj = { [SECRET]: "shhh" }; // 用 Symbol 當 key\n\n// BigInt\nconst big = 9007199254740993n; // 超出 number 上限\ntypeof big;     // "bigint"\nbig + 1n;       // 9007199254740994n\n// big + 1;     // TypeError(不能跟 number 混算)\nNumber(big);    // 轉回 number(可能失準)',
            annotations: [
              { line: 4, text: '兩個 Symbol 永遠不相等,即使描述一樣。' },
              { line: 8, text: 'Symbol 當 key 可以避免被其他人意外覆蓋。' },
              { line: 11, text: '超大整數,後綴 `n`。' },
              { line: 14, text: 'BigInt 跟 number 不能直接混算。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Symbol 的主要特性是?',
            options: [
              { text: '每次呼叫都產生唯一值', correct: true, feedback: '答對!這是 Symbol 存在的理由。' },
              { text: '比 string 跑得快', correct: false, feedback: '不是效能特性。' },
              { text: '可以裝大整數', correct: false, feedback: '那是 BigInt。' },
              { text: '是物件的一種', correct: false, feedback: 'Symbol 是原始型別,不是物件。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「Symbol 跟 BigInt」的核心是?',
            options: [
              { text: '兩個少見但重要的型別', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '7.11', title: '練習：用 ES6 重寫舊程式碼', subtitle: '感受差異', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '本章複習挑戰', subheading: '把 ES5 改成現代 JS',
            paragraphs: [
              '有一段 ES5 程式碼,你的任務是用 ES6+ 改寫得**更短、更乾淨**。',
              '功能:`format(users)` 把使用者陣列轉成字串,每行 `"name (age)"`,用 `, ` 接起來。',
              '使用者格式:`{ name, age }`。沒給 age 預設 0。'
            ],
            callout: { emoji: '✨', title: 'ES6 技巧檢查表', body: '- `const`/`let` 取代 `var`\n- 箭頭函式取代 `function`\n- 模板字串取代 `+` 接字串\n- `.map`/`.filter` 取代 for 迴圈\n- 解構 + 預設值取代手動 `if`' },
            points: [
              '想想哪些可以用箭頭函式',
              '哪些可以用模板字串',
              '哪些可以用解構'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 format(users)',
            intro: '用 ES6+ 語法重寫。',
            starter: 'function format(users) {\n  // 你的 ES6+ 寫法\n  \n}\n',
            tests: [
              { call: 'format([{name:"A",age:25},{name:"B",age:30}])', expected: 'A (25), B (30)' },
              { call: 'format([{name:"X"}])', expected: 'X (0)' },
              { call: 'format([])', expected: '' }
            ],
            hints: [
              '`users.map(({ name, age = 0 }) => ...)`',
              '回傳字串用模板:`` `${name} (${age})` ``',
              '最後 `.join(", ")`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：用 ES6 重寫舊程式碼」的核心是?',
            options: [
              { text: '感受差異', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：用 ES6 重寫舊程式碼」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 8, number: '08', tag: '主菜',
    title: 'DOM 與事件', subtitle: '抓元素、改畫面、聽使用者',
    lessons: [
      {
        id: '8.1', title: 'DOM 是什麼', subtitle: 'HTML 變成 JS 物件', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'DOM — HTML 在 JS 眼裡的樣子', subheading: 'Document Object Model',
            paragraphs: [
              '瀏覽器讀 HTML 後,會把每個標籤轉成 JS 物件,組成**樹狀結構** — 這就是 DOM(Document Object Model)。',
              '透過 DOM,JS 可以「**讀**」HTML(找元素、看屬性)、「**改**」HTML(改文字、改樣式、新增刪除),這就是「網頁互動」的基礎。'
            ],
            callout: { emoji: '🌳', title: '想像', body: 'HTML 是劇本、DOM 是演員。劇本進場後,瀏覽器把它翻譯成可以動的物件,JS 就能呼叫他們做事。' },
            points: [
              '`document` 是 DOM 的入口',
              '每個 HTML 標籤對應一個 element 物件',
              '可讀:`element.textContent`',
              '可改:`element.style.color = "red"`'
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '看一下 document',
            intro: '在瀏覽器 console 試。',
            command: 'document.title', hint: '直接打 `document.title`。',
            guideSteps: [
              '輸入 `document.title`',
              '按 **Enter**',
              '會看到當前網頁標題',
              '👉 試 `document.body`'
            ],
            validate: { type: 'regex', pattern: '^\\s*document\\.\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'DOM 是什麼?',
            options: [
              { text: 'JS 的一個函式庫', correct: false, feedback: 'DOM 是瀏覽器內建的 API。' },
              { text: 'HTML 在 JS 裡的物件表示', correct: true, feedback: '答對!Document Object Model。' },
              { text: 'CSS 的縮寫', correct: false, feedback: '完全不相關。' },
              { text: '一種網頁伺服器', correct: false, feedback: '錯。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「DOM 是什麼」的核心是?',
            options: [
              { text: 'HTML 變成 JS 物件', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '8.2', title: 'querySelector', subtitle: '抓元素的萬用工具', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'querySelector — 用 CSS 選擇器抓元素', subheading: '最常用的 DOM 方法',
            paragraphs: [
              '`document.querySelector("選擇器")` 用**任何 CSS 選擇器**抓**第一個**符合的元素。',
              '`document.querySelectorAll("選擇器")` 抓**全部**符合的(回 NodeList,類陣列)。'
            ],
            callout: { emoji: '🎯', title: '常見選擇器', body: '- `"#id"` → 用 id 抓\n- `".class"` → 用 class 抓\n- `"div"` → 用標籤抓\n- `"ul > li"` → 子元素\n- `"input[type=text]"` → 屬性條件' },
            points: [
              '`querySelector` 抓第一個、`querySelectorAll` 抓全部',
              '用任何 CSS 選擇器',
              '沒找到回 `null`',
              '更老的 `getElementById`、`getElementsByClassName` 也能用,但 querySelector 通吃'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '用 class 抓',
            intro: '抓 class="btn" 的第一個元素,補完。',
            template: 'document.querySelector("____btn")', answer: '.', hint: 'class 選擇器用什麼符號?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`document.querySelectorAll(".x")` 回什麼?',
            options: [
              { text: '一個元素', correct: false, feedback: '那是 querySelector(無 All)。' },
              { text: '一個 NodeList(可走訪)', correct: true, feedback: '答對!類似陣列,可用 forEach。' },
              { text: '物件', correct: false, feedback: '回的是 NodeList。' },
              { text: '`null`', correct: false, feedback: '空也是空 NodeList,不是 null。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「querySelector」的核心是?',
            options: [
              { text: '抓元素的萬用工具', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '8.3', title: '改文字、改 HTML', subtitle: 'textContent vs innerHTML', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '改元素內容的兩條路', subheading: '安全的跟強大但危險的',
            paragraphs: [
              '`element.textContent = "新文字"` — 改純文字。**安全**,標籤會被當文字。',
              '`element.innerHTML = "<b>粗</b>"` — 改 HTML。**強大但危險**,字串會被解析成 HTML。'
            ],
            callout: { emoji: '⚠️', title: '為什麼 innerHTML 危險', body: '若塞進去的字串來自使用者輸入,可能藏 `<script>` 變成 XSS 攻擊。**規則:純文字用 textContent、信任的 HTML 才用 innerHTML。**' },
            points: [
              'textContent → 安全、純文字',
              'innerHTML → 解析 HTML、可能 XSS',
              '只取文字用 textContent',
              '另外 `outerHTML` 連自己一起換'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種改法',
            intro: '看差別。', fileName: 'content.js',
            code: 'const el = document.querySelector("#msg");\n\n// 安全 — 標籤被當文字\nel.textContent = "<b>粗</b>";\n// 顯示:<b>粗</b>(字面)\n\n// 危險 — 真的變成 HTML\nel.innerHTML = "<b>粗</b>";\n// 顯示:粗(粗體)\n\n// 取值\nconst text = el.textContent; // 拿到字串\nconst html = el.innerHTML;   // 拿到 HTML 字串',
            annotations: [
              { line: 4, text: 'textContent 把標籤當文字。' },
              { line: 8, text: 'innerHTML 真的變 HTML — 注意 XSS。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對方法',
            intro: '想顯示**使用者輸入的訊息**,要用哪個避免 XSS?',
            template: 'el.____ = userInput', answer: 'textContent', hint: '安全的那個。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`el.innerHTML = "<script>alert(1)</script>"` 會?',
            options: [
              { text: '彈出警告框', correct: false, feedback: 'HTML5 規定 innerHTML 注入的 script 不會執行。' },
              { text: '把字串顯示出來', correct: false, feedback: '不會,innerHTML 會解析。' },
              { text: 'script 不會跑,但其他 HTML 有效', correct: true, feedback: '答對!script tag 不會,但 `<img onerror>` 之類還是會。仍有 XSS 風險。' },
              { text: '報錯', correct: false, feedback: '合法。' }
            ]
          }
        ]
      },
      {
        id: '8.4', title: '改樣式', subtitle: 'style 跟 classList', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種改外觀的方式', subheading: '直接改 style vs 加減 class',
            paragraphs: [
              '`element.style.color = "red"` — **直接寫 inline style**。每個 CSS 屬性用駝峰式(`background-color` → `backgroundColor`)。',
              '`element.classList.add("active")` — **加減 class**,讓 CSS 規則生效。**這是首選做法**,把樣式留在 CSS 檔。'
            ],
            callout: { emoji: '🎨', title: 'classList 方法', body: '- `.add("x")` — 加\n- `.remove("x")` — 刪\n- `.toggle("x")` — 有就刪、沒就加\n- `.contains("x")` — 查有沒有' },
            points: [
              '`style` 改 inline、適合動態值',
              '`classList` 加減 class、樣式留 CSS',
              '`classList.toggle` 切換最方便',
              '駝峰式屬性名'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種改法',
            intro: '看差別。', fileName: 'style.js',
            code: 'const btn = document.querySelector("button");\n\n// inline style\nbtn.style.backgroundColor = "blue";\nbtn.style.color = "white";\nbtn.style.padding = "10px 20px";\n\n// classList(推薦)\nbtn.classList.add("primary");\nbtn.classList.remove("disabled");\nbtn.classList.toggle("active"); // 有就刪、沒就加\n\nif (btn.classList.contains("active")) {\n  console.log("正在啟用");\n}',
            annotations: [
              { line: 4, text: 'CSS 屬性用駝峰式 — `backgroundColor` 不是 `background-color`。' },
              { line: 11, text: 'toggle 在「點擊切換」時最常用。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'toggle class',
            intro: '點擊按鈕時切換 `active` class,補方法。',
            template: 'btn.classList.____("active")', answer: 'toggle', hint: '有就刪、沒就加。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`element.style.background-color = "red"` 有什麼問題?',
            options: [
              { text: '完全合法', correct: false, feedback: 'JS 屬性名不能有 `-`。' },
              { text: 'CSS 屬性名應該用駝峰:`backgroundColor`', correct: true, feedback: '答對!JS 不接受帶 `-` 的屬性名。' },
              { text: '應該用 `=` 換成 `:`', correct: false, feedback: '不是 CSS,是 JS。' },
              { text: 'red 要加引號', correct: false, feedback: '上面就有引號。' }
            ]
          }
        ]
      },
      {
        id: '8.5', title: '建立 / 刪除元素', subtitle: 'createElement / remove', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '動態 HTML — 從 JS 創造元素', subheading: 'create → append → remove',
            paragraphs: [
              '完整流程:`document.createElement("tag")` 建立空元素 → 設定內容跟屬性 → `.appendChild(child)` 或 `.append(...children)` 放進父元素裡。',
              '刪除:`element.remove()` 把自己從 DOM 拿掉。'
            ],
            callout: { emoji: '🔨', title: '步驟', body: '1. `createElement("li")` 建立\n2. 設 `.textContent`、加 class、設 style\n3. `parentEl.appendChild(newEl)` 放進 DOM' },
            points: [
              '`createElement(tag)` 建立',
              '`appendChild` / `append`(支援多個) 加進去',
              '`element.remove()` 刪自己',
              '`parent.removeChild(child)` 也可以(老寫法)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '建立 + 加 + 刪',
            intro: '完整流程。', fileName: 'create-remove.js',
            code: '// 建立\nconst li = document.createElement("li");\nli.textContent = "新項目";\nli.classList.add("todo-item");\n\n// 加進清單\nconst ul = document.querySelector("#todoList");\nul.appendChild(li);\n\n// 之後刪掉\nli.remove();\n\n// 一次加多個元素\nconst a = document.createElement("span");\nconst b = document.createElement("span");\nul.append(a, b); // append 接受多個',
            annotations: [
              { line: 2, text: '從空元素開始。' },
              { line: 8, text: 'appendChild 放進父元素。' },
              { line: 11, text: 'remove 把自己從 DOM 拿掉。' },
              { line: 16, text: 'append 比 appendChild 強大,可接多個、可接字串。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '建立元素',
            intro: '建立一個 `<p>` 元素,補方法。',
            template: 'const p = document.____("p")', answer: 'createElement', hint: '`create` 開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`createElement` 之後的元素一開始在哪?',
            options: [
              { text: '在 `<body>` 開頭', correct: false, feedback: '不在 DOM 裡。' },
              { text: '不在 DOM 樹上,要 append 才會顯示', correct: true, feedback: '答對!建立後是孤立的。' },
              { text: '在 `document.head`', correct: false, feedback: '不在任何地方。' },
              { text: '會自動出現', correct: false, feedback: '不會。' }
            ]
          }
        ]
      },
      {
        id: '8.6', title: 'addEventListener', subtitle: '聽事件', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'addEventListener — 讓元素「聽」使用者', subheading: 'JS 互動的核心',
            paragraphs: [
              '寫法:`element.addEventListener("事件名", 函式)`。事件發生時(點擊、輸入、按鍵...)JS 會呼叫那個函式。',
              '常見事件名:`click`、`input`、`change`、`submit`、`keydown`、`mouseenter`、`load`。'
            ],
            callout: { emoji: '👂', title: '為什麼用 addEventListener', body: '比舊寫法 `el.onclick = ...` 好:**可以掛多個監聽器**、可以用 `removeEventListener` 取消、可以指定捕獲階段。' },
            points: [
              '`addEventListener(事件, 函式)`',
              '可以掛多個,不會覆蓋',
              '函式收到一個 event 物件',
              '`removeEventListener(事件, 同一個函式)` 取消'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '基本用法',
            intro: '寫個點擊監聽。', fileName: 'click.js',
            code: 'const btn = document.querySelector("#myBtn");\n\nbtn.addEventListener("click", () => {\n  console.log("被點了!");\n  btn.classList.add("clicked");\n});\n\n// 多個監聽器 — 兩個都會跑\nbtn.addEventListener("click", () => {\n  console.log("我也聽到了");\n});\n\n// 取消監聽\nfunction handler() { console.log("once"); }\nbtn.addEventListener("click", handler);\nbtn.removeEventListener("click", handler);',
            annotations: [
              { line: 3, text: '寫 callback 通常用箭頭函式。' },
              { line: 9, text: '可以再掛一個,不會覆蓋。' },
              { line: 16, text: '取消要傳「**同一個**」函式參考。匿名函式取消不掉。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '聽 click',
            intro: '幫按鈕加 click 監聽,補完。',
            template: 'btn.____("click", fn)', answer: 'addEventListener', hint: '`addEvent...`。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`btn.onclick = fn1; btn.onclick = fn2;` 之後點按鈕,跑哪個?',
            options: [
              { text: 'fn1', correct: false, feedback: '被後面覆蓋了。' },
              { text: 'fn2', correct: true, feedback: '答對!`onclick` 後面會蓋掉前面。所以用 addEventListener。' },
              { text: '兩個都跑', correct: false, feedback: '`onclick` 不是這樣 — 要用 addEventListener。' },
              { text: '報錯', correct: false, feedback: '合法。' }
            ]
          }
        ]
      },
      {
        id: '8.7', title: '事件物件 event', subtitle: 'event.target 是什麼', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'event — 事件的詳細資料', subheading: '每個 callback 都有它',
            paragraphs: [
              '事件處理函式會收到一個 `event` 物件,裡面有事件詳情:`event.target`(觸發的元素)、`event.type`(事件名)、滑鼠位置、按鍵代碼等。',
              '`event.target` vs `event.currentTarget`:`target` 是**實際被點的元素**(可能是子元素)、`currentTarget` 是**綁定 listener 的元素**。'
            ],
            callout: { emoji: '📋', title: 'event 常見屬性', body: '- `.target` — 觸發元素\n- `.type` — 事件名\n- `.clientX` / `.clientY` — 滑鼠位置\n- `.key` — 按下的鍵\n- `.preventDefault()` — 阻止預設\n- `.stopPropagation()` — 阻止冒泡' },
            points: [
              'callback 參數通常叫 `e` 或 `event`',
              '`e.target` 是觸發元素',
              '滑鼠座標用 `clientX` / `clientY`',
              '不用記全部,要時查 MDN'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'event 範例',
            intro: '看常見用法。', fileName: 'event-obj.js',
            code: 'document.addEventListener("click", (e) => {\n  console.log("點的是:", e.target);\n  console.log("位置:", e.clientX, e.clientY);\n});\n\nconst input = document.querySelector("input");\ninput.addEventListener("input", (e) => {\n  console.log("目前值:", e.target.value);\n});\n\ndocument.addEventListener("keydown", (e) => {\n  console.log("按下:", e.key);\n  if (e.key === "Escape") {\n    console.log("ESC 按下");\n  }\n});',
            annotations: [
              { line: 2, text: '`e.target` 是被點的那個 DOM 元素。' },
              { line: 8, text: 'input 事件:`e.target.value` 取輸入框目前內容。' },
              { line: 12, text: '`e.key` 是按下的鍵名稱字串。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取輸入值',
            intro: '在 input 事件裡取目前輸入框的值,補完。',
            template: 'input.addEventListener("input", e => e.target.____)', answer: 'value', hint: 'input 元素的值屬性。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`e.target` 跟 `e.currentTarget` 差別?',
            options: [
              { text: '沒差', correct: false, feedback: '有差。' },
              { text: 'target = 實際被點的元素、currentTarget = 綁定 listener 的元素', correct: true, feedback: '答對!冒泡時很重要。' },
              { text: 'target 是 null', correct: false, feedback: '不會是 null。' },
              { text: 'currentTarget 已淘汰', correct: false, feedback: '還在用。' }
            ]
          }
        ]
      },
      {
        id: '8.8', title: '事件冒泡跟委派', subtitle: '一個聽眾管全部', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '事件冒泡 — 子元素的事件會「冒上來」', subheading: '聽爸爸就能管小孩',
            paragraphs: [
              '點擊一個 `<button>`,事件會先在 button 觸發,然後**一路冒上去** body、html、document(冒泡 bubble)。所以**在父元素掛 listener 也聽得到**子元素的事件。',
              '**事件委派**(event delegation)= 利用冒泡,**在父元素掛一個 listener,根據 `event.target` 處理子元素事件**。子元素多、會動態增刪時超有用。'
            ],
            callout: { emoji: '🌊', title: '為什麼用委派', body: '一個 listener 管整串 li(就算 100 個也只掛 1 個)、新加的子元素**自動有效**、好維護。' },
            points: [
              '事件會從觸發點往上冒到 document',
              '父元素也聽得到子元素事件',
              '`e.stopPropagation()` 阻止冒泡',
              '委派典型:`e.target.matches(...)` 過濾'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '事件委派經典範例',
            intro: '一個 listener 管整串。', fileName: 'delegation.js',
            code: '// HTML\n// <ul id="list">\n//   <li>A</li>\n//   <li>B</li>\n// </ul>\n\nconst list = document.querySelector("#list");\n\nlist.addEventListener("click", (e) => {\n  if (e.target.matches("li")) {\n    console.log("點了:", e.target.textContent);\n    e.target.classList.toggle("done");\n  }\n});\n\n// 之後新增 li 也會被同一個 listener 接到\nconst newLi = document.createElement("li");\nnewLi.textContent = "C";\nlist.appendChild(newLi);',
            annotations: [
              { line: 9, text: '監聽掛在 ul,但 li 的點擊會冒上來。' },
              { line: 10, text: '`matches(selector)` 檢查 target 是否符合。' },
              { line: 18, text: '新加的 li 自動被同一個 listener 處理。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '阻止冒泡',
            intro: '不想讓事件繼續往上冒,在 handler 裡呼叫?',
            template: 'e.____()', answer: 'stopPropagation', hint: '`stop` 開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '事件委派的最大好處是?',
            options: [
              { text: '一個 listener 處理多個子元素,且支援動態新增', correct: true, feedback: '答對!核心好處。' },
              { text: '比較快', correct: false, feedback: '效能不是重點。' },
              { text: '可以阻止事件', correct: false, feedback: '那是 stopPropagation。' },
              { text: '取代 addEventListener', correct: false, feedback: '它本身就是用 addEventListener 寫的。' }
            ]
          }
        ]
      },
      {
        id: '8.9', title: '表單事件', subtitle: 'input / change / submit', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '表單三大事件', subheading: 'input vs change vs submit',
            paragraphs: [
              '**`input`** — 使用者每按一個字就觸發,**即時**。適合做「邊打邊搜」、字數計算。',
              '**`change`** — 失去 focus 後才觸發(input)或選項變更時(select、checkbox)。',
              '**`submit`** — 表單提交時觸發,要綁在 `<form>` 上、通常會配 `e.preventDefault()` 阻止頁面重整。'
            ],
            callout: { emoji: '📝', title: '取值', body: '- input / textarea:`el.value`\n- checkbox / radio:`el.checked`\n- select:`el.value`(選中的 option 的 value)' },
            points: [
              'input 即時、change 失焦才觸發',
              'submit 綁在 form 上',
              '提交一定要 `e.preventDefault()`',
              '取值統一用 `.value`(checkbox 例外)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三種事件',
            intro: '看用法。', fileName: 'form.js',
            code: 'const input = document.querySelector("#name");\nconst form = document.querySelector("#myForm");\nconst checkbox = document.querySelector("#agree");\n\n// 即時 — 邊打邊跑\ninput.addEventListener("input", (e) => {\n  console.log("打到:", e.target.value);\n});\n\n// 失焦才跑\ninput.addEventListener("change", (e) => {\n  console.log("最終值:", e.target.value);\n});\n\n// checkbox\ncheckbox.addEventListener("change", (e) => {\n  console.log("勾了沒:", e.target.checked);\n});\n\n// 表單提交\nform.addEventListener("submit", (e) => {\n  e.preventDefault(); // 重要!\n  console.log("提交了");\n});',
            annotations: [
              { line: 6, text: 'input 每打一字就跑。' },
              { line: 17, text: 'checkbox 用 `.checked` 不是 `.value`。' },
              { line: 22, text: '沒 preventDefault 表單會把資料送到 server,頁面重整。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '阻止頁面重整',
            intro: '表單 submit 想阻止預設提交,補完。',
            template: 'form.addEventListener("submit", e => e.____())', answer: 'preventDefault', hint: '阻止預設行為。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '挑對事件',
            question: '想做「使用者邊打邊即時搜尋」,用哪個事件?',
            options: [
              { text: 'change(失焦才搜)', correct: false, feedback: '不即時。' },
              { text: 'input(即時)', correct: true, feedback: '答對!即時觸發。' },
              { text: 'submit(送出才搜)', correct: false, feedback: '太晚。' },
              { text: 'keydown', correct: false, feedback: '能用但不如 input 簡單。' }
            ]
          }
        ]
      },
      {
        id: '8.10', title: '鍵盤跟滑鼠事件', subtitle: 'keydown / click / mousemove', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '常用的鍵盤滑鼠事件', subheading: '什麼時候用哪個',
            paragraphs: [
              '**鍵盤**:`keydown`(按下)、`keyup`(放開)。`e.key` 拿到鍵名稱(`"a"`、`"Enter"`、`"Escape"`、`"ArrowUp"`...)。',
              '**滑鼠**:`click`、`dblclick`、`mousedown` / `mouseup`、`mousemove`、`mouseenter` / `mouseleave`。'
            ],
            callout: { emoji: '⌨️', title: '修飾鍵', body: '`e.shiftKey`、`e.ctrlKey`、`e.altKey`、`e.metaKey`(Mac 的 Cmd)— 判斷有沒有按住。例如:`if (e.ctrlKey && e.key === "s") ...`' },
            points: [
              'keydown 連按會連發',
              'click = mousedown + mouseup',
              'mousemove 觸發超頻繁,小心效能',
              '滑鼠位置:`e.clientX/Y`(視窗) 或 `e.pageX/Y`(文件)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '常見事件用法',
            intro: '看例子。', fileName: 'mouse-key.js',
            code: '// 鍵盤\ndocument.addEventListener("keydown", (e) => {\n  if (e.key === "Escape") closeModal();\n  if (e.ctrlKey && e.key === "s") {\n    e.preventDefault();\n    saveDoc();\n  }\n});\n\n// 滑鼠位置\ndocument.addEventListener("mousemove", (e) => {\n  cursor.style.left = e.clientX + "px";\n  cursor.style.top  = e.clientY + "px";\n});\n\n// 進入/離開\nbox.addEventListener("mouseenter", () => box.classList.add("hover"));\nbox.addEventListener("mouseleave", () => box.classList.remove("hover"));',
            annotations: [
              { line: 4, text: '組合鍵 — Ctrl+S 通常會被瀏覽器接走,要 preventDefault。' },
              { line: 11, text: 'mousemove 一秒可以觸發幾十次。' },
              { line: 17, text: 'mouseenter/leave 不會冒泡(跟 mouseover/out 不同)。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取鍵名',
            intro: '想知道使用者按了哪個鍵,用?',
            template: 'e.____', answer: 'key', hint: '按鍵的識別碼。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`mousemove` 寫複雜邏輯要小心?',
            options: [
              { text: '它觸發很頻繁,可能拖慢效能', correct: true, feedback: '答對!常用 throttle/debounce 限制。' },
              { text: '不會觸發', correct: false, feedback: '會觸發。' },
              { text: '取得不到滑鼠位置', correct: false, feedback: '`e.clientX/Y` 有。' },
              { text: '已被淘汰', correct: false, feedback: '還在用。' }
            ]
          }
        ]
      },
      {
        id: '8.11', title: '阻止預設行為', subtitle: 'preventDefault', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'preventDefault — 攔下瀏覽器內建反應', subheading: '寫 SPA 必備',
            paragraphs: [
              '很多元素有「預設行為」:`<a>` 會跳轉、`<form>` 會提交、Ctrl+S 會存檔。`e.preventDefault()` **取消這個預設**,但事件繼續傳遞。',
              '搭配:`e.stopPropagation()` 阻止冒泡(不傳給父元素)、`e.stopImmediatePropagation()` 連同層 listener 都不跑。'
            ],
            callout: { emoji: '🛑', title: '常用場景', body: '- 表單 submit:不要重整\n- 連結 click:不要跳走\n- 拖曳 dragover:不要顯示禁止符號\n- Ctrl+S:不要叫瀏覽器存檔' },
            points: [
              '只阻止預設,不阻止冒泡',
              '冒泡用 `stopPropagation`',
              '在 click handler 裡很常用',
              '寫 SPA 路由必備'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩個用法',
            intro: '看例子。', fileName: 'prevent.js',
            code: 'document.querySelector("a").addEventListener("click", (e) => {\n  e.preventDefault();\n  console.log("不跳轉,做自己的事");\n});\n\ndocument.querySelector("form").addEventListener("submit", (e) => {\n  e.preventDefault();\n  // 自己用 fetch 送資料\n});\n\ndocument.addEventListener("keydown", (e) => {\n  if (e.ctrlKey && e.key === "s") {\n    e.preventDefault();\n    customSave();\n  }\n});',
            annotations: [
              { line: 2, text: '連結不會跳轉。' },
              { line: 7, text: '表單不會重整 — SPA 必備。' },
              { line: 13, text: '阻止瀏覽器內建的 Ctrl+S。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`preventDefault` 跟 `stopPropagation` 差別?',
            options: [
              { text: '一樣', correct: false, feedback: '不一樣。' },
              { text: 'preventDefault 取消預設行為、stopPropagation 阻止冒泡', correct: true, feedback: '答對!各管各的。' },
              { text: '兩個都會阻止冒泡', correct: false, feedback: '只有 stopPropagation 會。' },
              { text: '都已被淘汰', correct: false, feedback: '都還在用。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「阻止預設行為」的核心是?',
            options: [
              { text: 'preventDefault', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '8.12', title: 'localStorage 入門', subtitle: '把資料存在瀏覽器', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'localStorage — 重整也不會不見的儲存', subheading: '瀏覽器內建的 key-value',
            paragraphs: [
              '`localStorage` 是瀏覽器內建的儲存空間,**只能存字串**,**重整、關閉瀏覽器都不會不見**(除非使用者清掉)。每個網域有 5~10MB 額度。',
              '搭配 `sessionStorage`(關掉分頁就消失)。再大的資料才用 IndexedDB。'
            ],
            callout: { emoji: '💾', title: '四個方法', body: '- `setItem(key, value)` — 存\n- `getItem(key)` — 讀\n- `removeItem(key)` — 刪\n- `clear()` — 全清' },
            points: [
              '只能存字串',
              '存物件要 `JSON.stringify`',
              '讀回來要 `JSON.parse`',
              '`getItem` 沒找到回 `null`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'localStorage 標準用法',
            intro: '存讀刪。', fileName: 'storage.js',
            code: '// 存字串\nlocalStorage.setItem("name", "Ella");\nlocalStorage.getItem("name"); // "Ella"\nlocalStorage.removeItem("name");\n\n// 存物件 — 一定要 stringify\nconst user = { name: "Ella", age: 25 };\nlocalStorage.setItem("user", JSON.stringify(user));\n\n// 讀物件 — parse\nconst saved = localStorage.getItem("user");\nconst userObj = saved ? JSON.parse(saved) : null;\n\n// 全清\nlocalStorage.clear();',
            annotations: [
              { line: 8, text: '存物件必須 stringify。' },
              { line: 12, text: 'parse 前先檢查是不是 null,不然會 SyntaxError。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '存讀字串',
            intro: '在 console 試試。',
            command: 'localStorage.setItem("test", "hello"); localStorage.getItem("test")', hint: '`setItem` 存、`getItem` 讀。',
            guideSteps: [
              '貼上 `localStorage.setItem("test", "hello"); localStorage.getItem("test")`',
              '按 **Enter**',
              '會看到 `"hello"`',
              '👉 重新整理頁面再 `getItem("test")` 還在'
            ],
            validate: { type: 'regex', pattern: '^\\s*localStorage\\.setItem\\(.+\\);\\s*localStorage\\.getItem\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '想存使用者物件 `{ name, age }`,怎麼存?',
            options: [
              { text: '`localStorage.setItem("u", user)`', correct: false, feedback: '物件會變成 `"[object Object]"`。' },
              { text: '`localStorage.setItem("u", JSON.stringify(user))`', correct: true, feedback: '答對!stringify 變字串。' },
              { text: 'localStorage 不能存物件', correct: false, feedback: '能,只是要先 stringify。' },
              { text: '用 JSON.parse(user)', correct: false, feedback: '反了,parse 是讀。' }
            ]
          }
        ]
      },
      {
        id: '8.13', title: '練習：互動式 Todo', subtitle: 'DOM 大練兵', timeMin: 10,
        steps: [
          {
            type: 'read', label: '開場', heading: 'Todo 邏輯練習', subheading: '不寫 UI,只寫核心函式',
            paragraphs: [
              '寫一組 todo 操作函式:`add`、`toggle`、`remove`、`filter`。',
              '`addTodo(list, text)`:回傳新陣列,加入 `{ id, text, done: false }`,id 用當前最大 id + 1(空就是 1)。',
              '`toggleTodo(list, id)`:回傳新陣列,把指定 id 的 done 翻轉。',
              '`removeTodo(list, id)`:回傳新陣列,把指定 id 刪掉。',
              '`filterTodos(list, mode)`:`"all"` 全部、`"active"` 未完成、`"done"` 完成。'
            ],
            callout: { emoji: '🎯', title: '原則', body: '**不改原陣列**(immutable),全部回新陣列。用 `.map`、`.filter`、展開運算子。' }
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成四個函式',
            intro: '一個一個寫,最後串起來。',
            starter: 'function addTodo(list, text) {\n  // 找最大 id + 1\n  \n}\n\nfunction toggleTodo(list, id) {\n  return list.map(t => /* ... */);\n}\n\nfunction removeTodo(list, id) {\n  return list.filter(t => /* ... */);\n}\n\nfunction filterTodos(list, mode) {\n  // mode: "all" | "active" | "done"\n  \n}\n',
            tests: [
              { call: 'addTodo([], "買菜").length', expected: 1 },
              { call: 'addTodo([{id:1,text:"A",done:false}], "B").map(t=>t.id).join(",")', expected: '1,2' },
              { call: 'toggleTodo([{id:1,text:"A",done:false}], 1)[0].done', expected: true },
              { call: 'removeTodo([{id:1,text:"A",done:false},{id:2,text:"B",done:false}], 1).length', expected: 1 },
              { call: 'filterTodos([{id:1,done:true},{id:2,done:false}], "active").length', expected: 1 },
              { call: 'filterTodos([{id:1,done:true},{id:2,done:false}], "all").length', expected: 2 }
            ],
            hints: [
              'addTodo:`Math.max(0, ...list.map(t => t.id)) + 1`',
              'toggleTodo:`.map(t => t.id === id ? {...t, done: !t.done} : t)`',
              'removeTodo:`.filter(t => t.id !== id)`',
              'filterTodos:`if (mode === "all") return list`,其他用 filter'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：互動式 Todo」的核心是?',
            options: [
              { text: 'DOM 大練兵', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：互動式 Todo」的觀念?',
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
        id: '8.14', title: '練習：拖曳排序', subtitle: '進階事件處理', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '陣列移動練習', subheading: '不寫拖曳 UI,寫排序邏輯',
            paragraphs: [
              '寫一個 `moveItem(arr, from, to)` 函式:把陣列 `from` 位置的元素**移到** `to` 位置,**回傳新陣列**(不改原)。',
              '邊界情況:from 或 to 超出範圍 → 回傳原陣列的拷貝。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 moveItem',
            intro: '不改原陣列,回傳新的。',
            starter: 'function moveItem(arr, from, to) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'moveItem(["A","B","C","D"], 0, 2).join(",")', expected: 'B,C,A,D' },
              { call: 'moveItem(["A","B","C"], 2, 0).join(",")', expected: 'C,A,B' },
              { call: 'moveItem(["A","B","C"], 0, 0).join(",")', expected: 'A,B,C' },
              { call: 'moveItem(["A","B"], 5, 0).join(",")', expected: 'A,B' }
            ],
            hints: [
              '`if (from < 0 || from >= arr.length) return [...arr]`',
              '`const copy = [...arr]`',
              '`const [item] = copy.splice(from, 1)`',
              '`copy.splice(to, 0, item)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：拖曳排序」的核心是?',
            options: [
              { text: '進階事件處理', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：拖曳排序」的觀念?',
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
        id: '8.15', title: '練習：顏色選擇器', subtitle: 'input 跟 CSS 變數', timeMin: 6,
        steps: [
          {
            type: 'read', label: '開場', heading: 'RGB 轉 HEX 練習', subheading: '練字串、進位、Math',
            paragraphs: [
              '寫 `rgbToHex(r, g, b)`,輸入 0~255 的三個數字,回傳 `"#RRGGBB"` 字串(英文字母大寫)。',
              '例如 `rgbToHex(255, 0, 128)` → `"#FF0080"`。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 rgbToHex',
            intro: '每個值補 0 到 2 位。',
            starter: 'function rgbToHex(r, g, b) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'rgbToHex(255, 0, 128)', expected: '#FF0080' },
              { call: 'rgbToHex(0, 0, 0)', expected: '#000000' },
              { call: 'rgbToHex(255, 255, 255)', expected: '#FFFFFF' },
              { call: 'rgbToHex(16, 32, 48)', expected: '#102030' }
            ],
            hints: [
              '`n.toString(16)` 轉成 16 進位字串',
              '`padStart(2, "0")` 補 0 到 2 位',
              '`toUpperCase()` 變大寫',
              '組合:`"#" + [r,g,b].map(...).join("")`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：顏色選擇器」的核心是?',
            options: [
              { text: 'input 跟 CSS 變數', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：顏色選擇器」的觀念?',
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
        id: '8.16', title: '練習：簡易繪圖板', subtitle: 'canvas + 滑鼠事件', timeMin: 10,
        steps: [
          {
            type: 'read', label: '開場', heading: '線段距離練習', subheading: '從繪圖板抽象出來的數學',
            paragraphs: [
              '繪圖板邏輯核心:畫筆從 `(x1, y1)` 移到 `(x2, y2)`,要算移動距離決定要不要平滑、要連多少點。',
              '寫 `distance(p1, p2)` 函式,輸入兩個 `{ x, y }` 物件,回傳兩點距離(四捨五入到整數)。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 distance',
            intro: '用畢氏定理算距離,四捨五入到整數。',
            starter: 'function distance(p1, p2) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'distance({x:0,y:0}, {x:3,y:4})', expected: 5 },
              { call: 'distance({x:1,y:1}, {x:1,y:1})', expected: 0 },
              { call: 'distance({x:0,y:0}, {x:10,y:0})', expected: 10 },
              { call: 'distance({x:0,y:0}, {x:1,y:1})', expected: 1 }
            ],
            hints: [
              '`const dx = p2.x - p1.x; const dy = p2.y - p1.y`',
              '`Math.sqrt(dx*dx + dy*dy)`',
              '`Math.round(...)` 四捨五入'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：簡易繪圖板」的核心是?',
            options: [
              { text: 'canvas + 滑鼠事件', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：簡易繪圖板」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 9, number: '09', tag: '主菜',
    title: '非同步 JS', subtitle: 'callback → Promise → async/await',
    lessons: [
      {
        id: '9.1', title: '同步 vs 非同步', subtitle: '為什麼 JS 要這樣設計', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'JS 是「單執行緒」的', subheading: '只有一條跑道,所以不能等',
            paragraphs: [
              'JS 同一時刻**只跑一段程式碼**(single-threaded)。如果遇到「要等」的事情(等網路、等使用者點擊、等檔案讀完),不能停下來等 — 不然整個網頁卡住。',
              '解法:**把要等的事情交出去,等好了再回來通知 JS**。這就是非同步(asynchronous)。'
            ],
            callout: { emoji: '🚦', title: '同步 vs 非同步', body: '同步:`const x = readFileSync(...)` — 等到讀完才繼續\n\n非同步:`readFile(..., (data) => { ... })` — 註冊一個 callback,讀完再回來叫'},
            points: [
              'JS 單執行緒,不能阻塞',
              '會等的事情都做成非同步',
              '常見:fetch、setTimeout、檔案 I/O、事件',
              '`alert` 跟 `prompt` 例外 — 它們會阻塞 😅'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '同步阻塞 vs 非同步',
            intro: '看順序。', fileName: 'sync-async.js',
            code: '// 同步\nconsole.log("A");\nconsole.log("B");\nconsole.log("C");\n// 印 A, B, C\n\n// 非同步\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");\n// 印 A, C, B(B 排隊去了)',
            annotations: [
              { line: 9, text: 'setTimeout 把 callback「排隊」起來,即使是 0ms 也要等主程式跑完才執行。' },
              { line: 10, text: '所以 C 先印,B 最後印。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼 JS 要設計成非同步?',
            options: [
              { text: '單執行緒,要等的事情不能阻塞', correct: true, feedback: '答對!這是核心原因。' },
              { text: 'JS 跑得太慢', correct: false, feedback: '速度跟非同步無關。' },
              { text: '只能在瀏覽器跑', correct: false, feedback: '無關。' },
              { text: '為了好寫', correct: false, feedback: '剛好相反,非同步比同步難寫。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「同步 vs 非同步」的核心是?',
            options: [
              { text: '為什麼 JS 要這樣設計', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '9.2', title: 'setTimeout / setInterval', subtitle: '最早的非同步', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩個內建延遲工具', subheading: '一次性 vs 重複',
            paragraphs: [
              '`setTimeout(fn, ms)` — **過 ms 毫秒後**執行 `fn` **一次**。回傳一個 ID。',
              '`setInterval(fn, ms)` — **每隔 ms 毫秒**執行 `fn` **一次**(直到取消)。',
              '取消:`clearTimeout(id)` 或 `clearInterval(id)`。'
            ],
            callout: { emoji: '⏱️', title: 'ms 不準', body: '`setTimeout(fn, 100)` **不保證**剛好 100ms。瀏覽器忙就會延遲。0ms 也不會「立刻」,至少要等主執行緒空。' },
            points: [
              'setTimeout 跑一次',
              'setInterval 重複跑',
              '都回傳 ID,用 clear 取消',
              'ms 是最小延遲,不保證精準'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩個用法',
            intro: '看例子。', fileName: 'timer.js',
            code: '// 過 1 秒印一次\nconst id1 = setTimeout(() => console.log("過了 1 秒"), 1000);\n\n// 每秒印一次(直到取消)\nconst id2 = setInterval(() => console.log("每秒"), 1000);\n\n// 5 秒後停\nsetTimeout(() => clearInterval(id2), 5000);\n\n// 取消未到的 timeout\nclearTimeout(id1);',
            annotations: [
              { line: 2, text: '存 ID 給之後 clear 用。' },
              { line: 5, text: 'setInterval 會一直跑,記得 clear。' },
              { line: 8, text: '常見組合 — 用 setTimeout 停 setInterval。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '試試 setTimeout',
            intro: '1 秒後印一個訊息。',
            command: 'setTimeout(() => console.log("hi"), 1000)', hint: '`setTimeout(函式, ms)`。',
            guideSteps: [
              '輸入 `setTimeout(() => console.log("hi"), 1000)`',
              '按 **Enter**',
              '會看到一個 ID,1 秒後印出 `"hi"`',
              '👉 試 `setTimeout(() => console.log("0ms"), 0)` 看看會不會立刻印'
            ],
            validate: { type: 'regex', pattern: '^\\s*setTimeout\\(.+,\\s*\\d+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`setTimeout(fn, 0)` 會?',
            options: [
              { text: '立刻執行 fn', correct: false, feedback: '不會立刻,至少要等主程式跑完。' },
              { text: '排隊等主執行緒空才跑', correct: true, feedback: '答對!這就是 0ms 也不算「同步」的原因。' },
              { text: '永不執行', correct: false, feedback: '會跑,只是稍後。' },
              { text: '報錯', correct: false, feedback: '完全合法。' }
            ]
          }
        ]
      },
      {
        id: '9.3', title: 'callback 模式', subtitle: '把函式當參數傳', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Callback — 早期非同步的標準作法', subheading: '事情做完叫你一聲',
            paragraphs: [
              'Callback 模式:把一個函式當參數傳給「**會等的操作**」,操作做完它就呼叫你的函式,通知你「完成了」。',
              '常見參數順序:錯誤優先 — `callback(err, data)`。沒錯誤 err 是 null、有錯誤就在 err 裡。'
            ],
            callout: { emoji: '📞', title: '想像', body: '你寄信問廠商交貨日期,信末附上你的電話「請打給我」。廠商查完打給你 — 你就是 callback,廠商是非同步操作。' },
            points: [
              'callback = 後續要做的事',
              '錯誤優先慣例:`fn(err, data)`',
              '多層巢狀 callback 會變很醜(下節)',
              '現在大多用 Promise/async-await 取代'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'callback 範例',
            intro: '經典 Node.js 風格。', fileName: 'callback.js',
            code: '// 模擬一個非同步函式\nfunction fetchUser(id, callback) {\n  setTimeout(() => {\n    if (id < 0) {\n      callback(new Error("id 無效"));\n    } else {\n      callback(null, { id, name: "Ella" });\n    }\n  }, 500);\n}\n\nfetchUser(1, (err, user) => {\n  if (err) {\n    console.error("錯誤:", err.message);\n    return;\n  }\n  console.log("拿到:", user);\n});',
            annotations: [
              { line: 5, text: '出錯傳 Error 給第一參數。' },
              { line: 7, text: '沒錯 → 第一個 null,資料給第二個。' },
              { line: 13, text: '收到 callback 時,先檢查 err。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Node.js 慣例的 callback 參數順序是?',
            options: [
              { text: '`(data, err)`', correct: false, feedback: '相反,err 在前。' },
              { text: '`(err, data)`', correct: true, feedback: '答對!錯誤優先慣例。' },
              { text: '`(success, fail)`', correct: false, feedback: '那是 Promise 的 resolve/reject。' },
              { text: '只有 data', correct: false, feedback: '錯誤要傳。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「callback 模式」的核心是?',
            options: [
              { text: '把函式當參數傳', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '9.4', title: 'callback 地獄', subtitle: '為什麼要 Promise', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Callback 地獄(Pyramid of Doom)', subheading: '一層套一層的痛',
            paragraphs: [
              '當你要做一連串非同步:抓使用者 → 抓使用者的文章 → 抓文章的留言 — 用 callback 就會變成「金字塔」,深度越來越深、難讀難維護。',
              '錯誤處理更痛 — 每層都要寫一遍 `if (err) ...`,容易漏寫一處導致錯誤被吞掉。'
            ],
            callout: { emoji: '🏔️', title: '為什麼有 Promise', body: 'Promise(下節)就是為了解這個 — 把巢狀變成**鏈式** `.then().then().then()`,讀起來像一條路而不是一座山。' },
            points: [
              '巢狀深度 = 維護惡夢',
              '錯誤處理重複',
              'Promise 把它變鏈式',
              'async/await 更好,寫起來像同步'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '看一下地獄長相',
            intro: '一連 3 個非同步。', fileName: 'callback-hell.js',
            code: 'getUser(1, (err, user) => {\n  if (err) return console.error(err);\n  getPosts(user.id, (err, posts) => {\n    if (err) return console.error(err);\n    getComments(posts[0].id, (err, comments) => {\n      if (err) return console.error(err);\n      // 終於拿到了\n      console.log(comments);\n    });\n  });\n});\n\n// 用 Promise / async-await\nasync function loadAll() {\n  const user = await getUser(1);\n  const posts = await getPosts(user.id);\n  const comments = await getComments(posts[0].id);\n  console.log(comments);\n}',
            annotations: [
              { line: 1, text: '看金字塔形狀。' },
              { line: 2, text: '每層 err 都要處理。' },
              { line: 14, text: 'async/await 版本 — 平的,讀起來像同步程式碼。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Callback 地獄主要問題?',
            options: [
              { text: '跑得慢', correct: false, feedback: '效能不是問題。' },
              { text: '巢狀深、錯誤處理重複、難維護', correct: true, feedback: '答對!這是 Promise 出現的原因。' },
              { text: '不能用 async', correct: false, feedback: '可以用 Promise 包再 await。' },
              { text: 'JS 不支援', correct: false, feedback: '完全支援,只是難寫。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「callback 地獄」的核心是?',
            options: [
              { text: '為什麼要 Promise', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '9.5', title: 'Promise 基礎', subtitle: 'pending / fulfilled / rejected', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Promise — 「我之後會給你答案」', subheading: '三個狀態',
            paragraphs: [
              'Promise 是一個**代表「未來某時候會有結果」的物件**。三個狀態:`pending`(等待中)、`fulfilled`(成功)、`rejected`(失敗)。一旦變成成功或失敗就**不能再變**(已決議 settled)。',
              '建立:`new Promise((resolve, reject) => { ... })`。在裡面成功就呼叫 `resolve(值)`、失敗就 `reject(錯誤)`。'
            ],
            callout: { emoji: '🎟️', title: '想像', body: '飲料店給你的取餐單 — 你拿到的不是飲料,而是「之後可以兌換」的憑證。憑證一定會變成「拿到飲料」或「煮壞了」,**不會永遠拿著等**。' },
            points: [
              '三個狀態:pending / fulfilled / rejected',
              '一旦 settled 就不能再變',
              'resolve 給成功值、reject 給錯誤',
              '用 `.then` 接成功、`.catch` 接錯誤'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '建立 Promise',
            intro: '看完整生命週期。', fileName: 'promise-basics.js',
            code: 'const p = new Promise((resolve, reject) => {\n  setTimeout(() => {\n    const ok = Math.random() > 0.5;\n    if (ok) {\n      resolve("成功的值");\n    } else {\n      reject(new Error("失敗了"));\n    }\n  }, 1000);\n});\n\np.then(value => {\n  console.log("成功:", value);\n}).catch(err => {\n  console.error("失敗:", err.message);\n});',
            annotations: [
              { line: 1, text: '建構式吃一個函式,函式參數是 resolve 跟 reject。' },
              { line: 5, text: '成功:呼叫 resolve(值)。' },
              { line: 7, text: '失敗:呼叫 reject(Error 或值)。' },
              { line: 12, text: '`.then` 接成功;`.catch` 接失敗。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '建一個 Promise',
            intro: '立刻成功的 Promise。',
            command: 'Promise.resolve(42).then(v => console.log(v))', hint: '`Promise.resolve(...)` 立刻 fulfilled。',
            guideSteps: [
              '輸入 `Promise.resolve(42).then(v => console.log(v))`',
              '按 **Enter**',
              '會看到 `42`',
              '👉 試 `Promise.reject(new Error("x")).catch(e => console.log(e.message))`'
            ],
            validate: { type: 'regex', pattern: '^\\s*Promise\\.resolve\\(.+\\)\\.then\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Promise 一旦 fulfilled 或 rejected,還能改變嗎?',
            options: [
              { text: '可以,只要呼叫 resolve 就改', correct: false, feedback: '一旦 settled 就鎖住,後面 resolve/reject 都無效。' },
              { text: '不行,settled 就鎖住', correct: true, feedback: '答對!這是 Promise 的核心保證。' },
              { text: '看 JS 引擎', correct: false, feedback: '規格定的,所有引擎一樣。' },
              { text: '只有 fulfilled 能改', correct: false, feedback: '兩個都不能改。' }
            ]
          }
        ]
      },
      {
        id: '9.6', title: '.then / .catch / .finally', subtitle: 'Promise 鏈', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Promise 鏈 — 把巢狀變平', subheading: '每個 .then 都回新 Promise',
            paragraphs: [
              '`.then(成功函式, 失敗函式)` — 回傳**新的 Promise**,可以再串。`.then` 回什麼值,下一個 `.then` 就拿到什麼。',
              '`.catch(err => ...)` 接前面所有 `.then` 拋出的錯誤(等於 `.then(undefined, fn)`)。`.finally(fn)` 不管成功失敗都會跑(常用清理工作)。'
            ],
            callout: { emoji: '⛓️', title: '鏈式威力', body: '`.then` 裡如果 return 一個新 Promise,後面 `.then` 會**等那個 Promise 完成**才繼續。這就是把多個非同步串成「平的」流程的關鍵。' },
            points: [
              '`.then` 串非同步',
              '`.then` 裡 return Promise 會被等',
              '一個 `.catch` 接所有錯誤',
              '`.finally` 永遠跑(清理)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '鏈式範例',
            intro: '把巢狀變平。', fileName: 'promise-chain.js',
            code: 'fetch("/api/user")\n  .then(res => res.json())\n  .then(user => fetch(`/api/posts/${user.id}`))\n  .then(res => res.json())\n  .then(posts => {\n    console.log(posts);\n  })\n  .catch(err => {\n    console.error("任何一步出錯都到這:", err);\n  })\n  .finally(() => {\n    console.log("不管成功失敗都跑");\n  });',
            annotations: [
              { line: 3, text: '`.then` 裡 return 一個新 Promise(fetch),下一個 `.then` 會等它。' },
              { line: 8, text: '一個 `.catch` 攔住所有上游錯誤。' },
              { line: 11, text: '清理工作,例如關閉 loading 動畫。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '串兩個 .then',
            intro: '回傳值傳給下一個。',
            command: 'Promise.resolve(5).then(n => n * 2).then(n => console.log(n))', hint: '前一個的 return 進到下一個。',
            guideSteps: [
              '輸入 `Promise.resolve(5).then(n => n * 2).then(n => console.log(n))`',
              '按 **Enter**',
              '會看到 `10`',
              '👉 任何 then 裡丟錯,後面 catch 接得到'
            ],
            validate: { type: 'regex', pattern: '^\\s*Promise\\.resolve\\(.+\\)\\.then\\(.+\\)\\.then\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`.then(fn)` 回什麼?',
            options: [
              { text: '一個普通值', correct: false, feedback: '回的是 Promise。' },
              { text: '一個新的 Promise', correct: true, feedback: '答對!所以可以鏈式呼叫。' },
              { text: 'undefined', correct: false, feedback: '回 Promise。' },
              { text: '原來的 Promise', correct: false, feedback: '回新的。' }
            ]
          }
        ]
      },
      {
        id: '9.7', title: 'Promise.all / race / allSettled', subtitle: '同時跑多個', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '同時跑多個 Promise', subheading: '不同策略選不同方法',
            paragraphs: [
              '- **`Promise.all(陣列)`** — **全部成功才成功**,任何一個失敗整個失敗。回成功值陣列(保留順序)。',
              '- **`Promise.race(陣列)`** — **第一個 settle 的勝出**(不管成功失敗)。',
              '- **`Promise.allSettled(陣列)`** — 等全部完成(不管成敗),回每個的結果物件 `{ status, value/reason }`。',
              '- **`Promise.any(陣列)`** — **第一個成功的勝出**(全失敗才失敗)。'
            ],
            callout: { emoji: '🏁', title: '怎麼選', body: '- **要求全部成功** → `all`\n- **誰先到我用誰**(timeout 模式) → `race`\n- **看全部結果**(成功失敗都要) → `allSettled`\n- **第一個成功就好**(備援) → `any`' },
            points: [
              'all:有錯就整個錯',
              'race:第一個到的勝',
              'allSettled:看每個結果',
              'any:第一個成功的勝'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '四種對照',
            intro: '看差異。', fileName: 'promise-combinators.js',
            code: '// all — 全部成功才成功\nPromise.all([fetch("/a"), fetch("/b"), fetch("/c")])\n  .then(([a, b, c]) => console.log("全部好了"))\n  .catch(err => console.error("有一個壞了:", err));\n\n// race — 第一個 settle 勝\nPromise.race([fetch("/slow"), timeout(3000)])\n  .then(res => console.log("贏家"));\n\n// allSettled — 全部完成,看每個結果\nPromise.allSettled([fetch("/a"), fetch("/b")])\n  .then(results => {\n    results.forEach(r => {\n      if (r.status === "fulfilled") console.log("好:", r.value);\n      else console.log("壞:", r.reason);\n    });\n  });',
            annotations: [
              { line: 2, text: 'all 常用於「同時抓多個資料」。' },
              { line: 7, text: 'race 配 timeout 是常見的超時控制。' },
              { line: 11, text: 'allSettled 不會「整批失敗」,適合「不可靠的多個請求」。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '選對工具',
            intro: '想「同時抓 3 個 API,全部成功才繼續」,用?',
            template: 'Promise.____([f1, f2, f3])', answer: 'all', hint: '全部成功才成功。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`Promise.all` 一個失敗會怎樣?',
            options: [
              { text: '繼續等其他完成', correct: false, feedback: '那是 allSettled。' },
              { text: '整個立刻 rejected', correct: true, feedback: '答對!all 是「全成功才成功」。' },
              { text: '回傳部分結果', correct: false, feedback: '直接拒絕。' },
              { text: '會重試', correct: false, feedback: '不會重試。' }
            ]
          }
        ]
      },
      {
        id: '9.8', title: 'async / await', subtitle: '把非同步寫得像同步', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'async / await — 終極版', subheading: 'Promise 的甜甜糖衣',
            paragraphs: [
              '`async function` — 宣告一個**永遠回傳 Promise** 的函式。裡面 return 的值會被自動包成 `Promise.resolve(值)`。',
              '`await Promise` — **暫停**目前 async 函式,等 Promise 完成後拿到值再繼續。寫起來像同步程式碼,實際上不阻塞主執行緒。'
            ],
            callout: { emoji: '✨', title: '為什麼推它', body: 'Promise `.then` 鏈雖然不錯,還是有點繞。`await` 寫起來真的像同步,搭配 try/catch 處理錯誤跟一般程式碼一模一樣。' },
            points: [
              '`async` 函式回 Promise',
              '`await` 只能用在 async 內(或頂層模組)',
              '可以 await 任何「thenable」',
              '錯誤用 try/catch 接'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'Promise 鏈 vs async/await',
            intro: '同件事兩種寫法。', fileName: 'async-await.js',
            code: '// Promise 鏈\nfunction loadUser1() {\n  return fetch("/api/user")\n    .then(res => res.json())\n    .then(user => fetch(`/api/posts/${user.id}`))\n    .then(res => res.json());\n}\n\n// async/await\nasync function loadUser2() {\n  const res1 = await fetch("/api/user");\n  const user = await res1.json();\n  const res2 = await fetch(`/api/posts/${user.id}`);\n  return await res2.json();\n}\n\n// 並行多個用 Promise.all\nasync function loadBoth() {\n  const [users, posts] = await Promise.all([\n    fetch("/users").then(r => r.json()),\n    fetch("/posts").then(r => r.json())\n  ]);\n  return { users, posts };\n}',
            annotations: [
              { line: 10, text: '`async` 標示函式回 Promise。' },
              { line: 11, text: '`await` 暫停這個函式,等 Promise。' },
              { line: 19, text: '想並行就用 `Promise.all`,await 它整個。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '加 async',
            intro: '要在函式裡用 await,函式前面要加哪個關鍵字?',
            template: '____ function load() { await fetch(...) }', answer: 'async', hint: '`a` 開頭。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '在普通函式裡寫 `await fetch(...)` 會?',
            options: [
              { text: '正常運作', correct: false, feedback: '會 SyntaxError。' },
              { text: 'SyntaxError', correct: true, feedback: '答對!`await` 只能在 async 函式或 top-level module。' },
              { text: '回 undefined', correct: false, feedback: '會直接語法錯。' },
              { text: '會自動變 async', correct: false, feedback: '不會。' }
            ]
          }
        ]
      },
      {
        id: '9.9', title: 'try / catch 跟錯誤處理', subtitle: 'await 的錯誤怎麼接', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'async/await 的錯誤處理', subheading: 'try/catch 就行',
            paragraphs: [
              '`await` 的 Promise rejected 會**變成丟錯**,所以可以用 `try/catch` 包起來接 — 跟同步程式碼一樣。',
              '寫法:`try { const x = await ... } catch (err) { ... } finally { ... }`。'
            ],
            callout: { emoji: '🪤', title: '常見坑', body: '在 async 函式內**忘記 await** 一個會 reject 的 Promise → 變成「未處理的 rejection」,只看到 console 警告但程式繼續跑(可能造成資料壞)。**永遠 await 你的 Promise**。' },
            points: [
              'await + try/catch 處理錯誤',
              '可以用一個 try 包多個 await',
              '`finally` 清理用',
              '別忘 await,不然錯誤跑光'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'try/catch 範例',
            intro: '看標準用法。', fileName: 'async-error.js',
            code: 'async function loadUser(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    const user = await res.json();\n    return user;\n  } catch (err) {\n    console.error("讀取失敗:", err.message);\n    return null; // 給一個合理的退路\n  } finally {\n    hideSpinner();\n  }\n}',
            annotations: [
              { line: 4, text: 'fetch 不會因為 404 自動 reject,要自己判斷。' },
              { line: 7, text: '任何 await 出錯都會到這裡。' },
              { line: 10, text: 'finally 不管成功失敗都跑,適合關 loading。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`async` 函式裡的 `throw` 會?',
            options: [
              { text: '變成同步錯誤,要用 try/catch', correct: false, feedback: '會被包成 rejected Promise。' },
              { text: '讓 async 函式回 rejected Promise', correct: true, feedback: '答對!外面用 `.catch` 或 try/catch await 接。' },
              { text: '直接讓程式停止', correct: false, feedback: '不會。' },
              { text: '被忽略', correct: false, feedback: '不會被忽略。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「try / catch 跟錯誤處理」的核心是?',
            options: [
              { text: 'await 的錯誤怎麼接', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '9.10', title: '事件迴圈', subtitle: 'macrotask vs microtask', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '事件迴圈 — JS 如何排隊非同步', subheading: 'macrotask + microtask',
            paragraphs: [
              'JS 單執行緒,但用「**事件迴圈(event loop)**」處理非同步。簡單說:**先跑完主程式 → 跑光所有 microtask → 跑一個 macrotask → 再跑光 microtask → ...** 一直循環。',
              'Macrotask:setTimeout、setInterval、I/O、UI 事件。Microtask:Promise 的 .then 回呼、queueMicrotask、MutationObserver。**Microtask 優先順序高**。'
            ],
            callout: { emoji: '🔄', title: '快速記憶', body: 'Promise `.then` → microtask → 在 setTimeout 之前跑。\n\n所以 `Promise.resolve().then(...)` 比 `setTimeout(fn, 0)` 早跑,即使 setTimeout 是 0ms。' },
            points: [
              '主程式跑完才看任務佇列',
              'Microtask 優先 macrotask',
              'Promise then 是 microtask',
              'setTimeout 是 macrotask'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '順序測試',
            intro: '猜結果。', fileName: 'event-loop.js',
            code: 'console.log("1");\n\nsetTimeout(() => console.log("2"), 0);\n\nPromise.resolve().then(() => console.log("3"));\n\nconsole.log("4");\n\n// 順序:1, 4, 3, 2\n// 1, 4 是同步\n// 主程式跑完 → 跑光 microtask → 3\n// 再跑一個 macrotask → 2',
            annotations: [
              { line: 1, text: '同步,立刻印。' },
              { line: 3, text: 'setTimeout 0ms → 排到 macrotask 佇列。' },
              { line: 5, text: 'Promise.then → 排到 microtask 佇列。' },
              { line: 7, text: '同步,立刻印。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '猜順序',
            question: '`console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D")` 印什麼?',
            options: [
              { text: 'A, B, C, D', correct: false, feedback: 'setTimeout 跟 then 都非同步。' },
              { text: 'A, D, C, B', correct: true, feedback: '答對!同步先、microtask(C)、再 macrotask(B)。' },
              { text: 'A, D, B, C', correct: false, feedback: 'C 是 microtask,優先 B。' },
              { text: 'A, C, D, B', correct: false, feedback: 'C 要等同步跑完才跑。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「事件迴圈」的核心是?',
            options: [
              { text: 'macrotask vs microtask', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '9.11', title: '練習：模擬 API 載入', subtitle: '把所有觀念串起來', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '本章複習挑戰', subheading: '用 Promise + async',
            paragraphs: [
              '寫一個 `withRetry(fn, times)` 函式:',
              '- 嘗試執行 `fn`(它回 Promise)',
              '- 失敗就重試,最多 `times` 次',
              '- 全部失敗就 reject 最後一次的錯誤',
              '- 任何一次成功就 resolve 那個值'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 withRetry',
            intro: 'fn() 每次回新的 Promise。',
            starter: 'async function withRetry(fn, times) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'withRetry(() => Promise.resolve(42), 3)', expected: 42 },
              { call: 'withRetry(() => Promise.resolve("ok"), 1)', expected: 'ok' },
              { call: '(async () => { let n=0; try { await withRetry(()=>{n++; return Promise.reject(new Error("x"))}, 3) } catch(e){} return n })()', expected: 3 }
            ],
            hints: [
              '用 for 迴圈跑 times 次',
              '每次包 try/catch',
              '成功就 return fn 的結果',
              '最後一次失敗 throw 出去'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：模擬 API 載入」的核心是?',
            options: [
              { text: '把所有觀念串起來', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：模擬 API 載入」的觀念?',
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
        id: '9.12', title: '練習：寫個 sleep', subtitle: '看似簡單的小函式', timeMin: 4,
        steps: [
          {
            type: 'read', label: '開場', heading: 'sleep 函式練習', subheading: 'Promise + setTimeout 經典組合',
            paragraphs: [
              'JS 沒有內建 `sleep`,但可以用 Promise + setTimeout 寫一個。',
              '寫 `sleep(ms)` 回傳一個 Promise,`ms` 毫秒後 resolve。'
            ],
            callout: { emoji: '💤', title: '用途', body: '`await sleep(1000)` 暫停 1 秒。動畫之間延遲、模擬慢速網路、測試用。' }
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 sleep',
            intro: '一行版本最好。',
            starter: 'function sleep(ms) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: '(async () => { const t = Date.now(); await sleep(100); return Date.now() - t >= 90 })()', expected: true },
              { call: 'typeof sleep(0).then', expected: 'function' }
            ],
            hints: [
              '`return new Promise(resolve => setTimeout(resolve, ms))`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：寫個 sleep」的核心是?',
            options: [
              { text: '看似簡單的小函式', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：寫個 sleep」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 10, number: '10', tag: '主菜',
    title: '跟伺服器對話', subtitle: 'fetch、JSON、API 串接',
    lessons: [
      {
        id: '10.1', title: 'HTTP 是什麼', subtitle: '請求 / 回應的概念', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'HTTP — 瀏覽器跟伺服器的對話協議', subheading: '請求 + 回應',
            paragraphs: [
              'HTTP(HyperText Transfer Protocol)是瀏覽器跟伺服器溝通的「**約定俗成的格式**」。每次瀏覽器要東西就發**請求**(request),伺服器給**回應**(response)。',
              '請求包含:method(GET/POST/...)、URL、headers(額外資訊)、body(送的資料)。回應包含:status(200/404/...)、headers、body(回的內容)。'
            ],
            callout: { emoji: '🤝', title: '常見 method', body: '- **GET** — 拿資料(讀)\n- **POST** — 新增資料\n- **PUT** / **PATCH** — 改資料\n- **DELETE** — 刪資料' },
            points: [
              '請求 = method + URL + headers + body',
              '回應 = status + headers + body',
              '200 OK、404 找不到、500 伺服器錯',
              'API 通常用 JSON 當 body 格式'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`GET` 跟 `POST` 主要差別?',
            options: [
              { text: 'GET 比較快', correct: false, feedback: '不是效能差異。' },
              { text: 'GET 用來讀取資料、POST 用來提交資料', correct: true, feedback: '答對!也是 RESTful 設計的基本。' },
              { text: 'POST 不能用於 API', correct: false, feedback: '常用於 API。' },
              { text: 'GET 只能傳數字', correct: false, feedback: 'GET 可以帶字串參數。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「HTTP 是什麼」的核心是?',
            options: [
              { text: '請求 / 回應的概念', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「HTTP 是什麼」的觀念?',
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
        id: '10.2', title: 'fetch 基本用法', subtitle: 'GET 一個 API', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'fetch — 瀏覽器內建的 HTTP 客戶端', subheading: '取代古老的 XMLHttpRequest',
            paragraphs: [
              '`fetch(url)` 回傳一個 Promise,resolve 後拿到 `Response` 物件。**Response 不是資料本身**,要再呼叫 `.json()`、`.text()` 等方法把 body 取出來(它們也是 Promise)。',
              '完整流程:`fetch → response → response.json() → data`,兩階段 await。'
            ],
            callout: { emoji: '📡', title: '為什麼兩階段', body: '第一階段拿到 response = headers + status。第二階段才把 body 串流讀完。' },
            points: [
              '`fetch(url, options)` 回 Promise<Response>',
              '`response.json()` / `.text()` 取 body(也是 Promise)',
              '預設 GET',
              '`response.ok` 是 boolean — 200~299 為 true'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '基本 GET',
            intro: '完整流程。', fileName: 'fetch-get.js',
            code: '// 鏈式\nfetch("https://api.example.com/users/1")\n  .then(res => res.json())\n  .then(user => console.log(user))\n  .catch(err => console.error(err));\n\n// async/await\nasync function loadUser(id) {\n  const res = await fetch(`https://api.example.com/users/${id}`);\n  const user = await res.json();\n  return user;\n}',
            annotations: [
              { line: 2, text: 'GET 一個 URL,回 Promise。' },
              { line: 3, text: '從 response 拿 JSON body — 也是 Promise。' },
              { line: 9, text: 'async/await 版,讀起來像同步。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '抓公開 API',
            intro: '用免費的 JSONPlaceholder 試試。',
            command: 'fetch("https://jsonplaceholder.typicode.com/users/1").then(r => r.json()).then(d => console.log(d))', hint: '兩個 .then。',
            guideSteps: [
              '貼上 `fetch("https://jsonplaceholder.typicode.com/users/1").then(r => r.json()).then(d => console.log(d))`',
              '按 **Enter**',
              '會看到一個使用者物件',
              '👉 試 `/users/2`'
            ],
            validate: { type: 'regex', pattern: '^\\s*fetch\\(.+\\)\\.then\\(.+\\)\\.then\\(.+\\)\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`fetch(url)` 直接得到的是?',
            options: [
              { text: 'JSON 資料', correct: false, feedback: '要再 .json() 取。' },
              { text: 'Response 物件,要再呼叫 .json()/.text() 取 body', correct: true, feedback: '答對!兩階段。' },
              { text: '字串', correct: false, feedback: '要 .text() 才是字串。' },
              { text: '錯誤訊息', correct: false, feedback: '不一定錯。' }
            ]
          }
        ]
      },
      {
        id: '10.3', title: '處理回傳 JSON', subtitle: 'response.json()', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'response 的幾種讀法', subheading: '看 body 是什麼格式',
            paragraphs: [
              '`response` 物件有多個方法把 body 讀出來:',
              '- `.json()` — 解析成 JS 物件',
              '- `.text()` — 拿字串',
              '- `.blob()` — 拿成 Blob(圖片、檔案)',
              '**每個 response 只能讀一次**(body stream 用完就關)。'
            ],
            callout: { emoji: '🥡', title: '差別', body: '`response.json()` = 等待 body 串流讀完 + JSON.parse。\n\n`JSON.parse(str)` = 對已有的字串解析。' },
            points: [
              '`.json()` 最常用',
              '`.text()` 通用',
              'response 只能讀一次',
              '都回 Promise'
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '取 JSON',
            intro: '從 response 取 JSON 物件,補方法。',
            template: 'const data = await res.____()', answer: 'json', hint: '解析 JSON 的方法。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼一個 response 不能 `.json()` 兩次?',
            options: [
              { text: '會 cache 兩次浪費記憶體', correct: false, feedback: '不是效能。' },
              { text: 'body 是 stream,讀完就關了', correct: true, feedback: '答對!stream 用完就沒了。' },
              { text: '沒這個限制', correct: false, feedback: '有限制。' },
              { text: '會誤判型別', correct: false, feedback: '不會。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「處理回傳 JSON」的核心是?',
            options: [
              { text: 'response.json()', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '10.4', title: 'POST 跟其他方法', subtitle: '送資料給後端', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'fetch 的第二個參數', subheading: 'options 物件',
            paragraphs: [
              'POST/PUT/DELETE 要用 `fetch(url, options)`。options 常見欄位:`method`、`headers`、`body`。',
              '送 JSON:**body 一定要 stringify**,且 headers 要設 `Content-Type: application/json`。'
            ],
            callout: { emoji: '📮', title: '常見 method', body: '- `method: "POST"` — 建立\n- `method: "PUT"` — 整個替換\n- `method: "PATCH"` — 部分更新\n- `method: "DELETE"` — 刪除' },
            points: [
              '預設是 GET',
              'POST 要明寫 method',
              'body 必須是字串(用 JSON.stringify)',
              '記得設 Content-Type'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'POST 範例',
            intro: '完整 options。', fileName: 'fetch-post.js',
            code: 'const newUser = { name: "Ella", email: "a@b.com" };\n\nconst res = await fetch("/api/users", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json"\n  },\n  body: JSON.stringify(newUser)\n});\n\nif (!res.ok) {\n  throw new Error("建立失敗:" + res.status);\n}\n\nconst created = await res.json();',
            annotations: [
              { line: 4, text: '指定 POST。' },
              { line: 6, text: '告訴後端 body 是 JSON。' },
              { line: 8, text: '一定要 stringify,fetch 不會自動轉。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: 'body 格式',
            intro: 'POST JSON 要把物件變字串,補完。',
            template: 'body: ____(data)', answer: 'JSON.stringify', hint: '物件轉字串。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '送 JSON 給後端,哪個**錯**?',
            options: [
              { text: '把 body 設成 `JSON.stringify(data)`', correct: false, feedback: '正確。' },
              { text: '設定 `Content-Type: application/json`', correct: false, feedback: '正確。' },
              { text: '直接 `body: data`(物件)', correct: true, feedback: '答對!fetch 不會自動 stringify,後端會收到 `"[object Object]"`。' },
              { text: '指定 `method: "POST"`', correct: false, feedback: '必要。' }
            ]
          }
        ]
      },
      {
        id: '10.5', title: 'headers 跟認證', subtitle: 'Authorization 怎麼帶', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Headers — 請求的「額外資訊」', subheading: '認證、格式、語言',
            paragraphs: [
              'Headers 像信封外的標籤,告訴對方關於這次請求的元資料。常見:',
              '- `Content-Type` — body 的格式',
              '- `Authorization` — 認證資訊',
              '- `Accept` — 我希望回傳什麼格式'
            ],
            callout: { emoji: '🔑', title: '認證類型', body: '- **Bearer Token**:`Authorization: Bearer xyz123` — 最常見\n- **Basic Auth**:`Authorization: Basic base64編碼的 user:pass`' },
            points: [
              'headers 是物件,key-value',
              '`Bearer Token` 最常用',
              '別把 token 寫死在前端程式碼裡',
              '同源請求會自動帶 cookie'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '帶 token',
            intro: '看用法。', fileName: 'auth.js',
            code: 'const token = localStorage.getItem("token");\n\nconst res = await fetch("/api/me", {\n  headers: {\n    "Authorization": `Bearer ${token}`,\n    "Accept": "application/json"\n  }\n});\n\nif (res.status === 401) {\n  redirectToLogin();\n}',
            annotations: [
              { line: 5, text: '`Bearer ` 開頭、空格、token。' },
              { line: 10, text: '401 = 沒認證,通常要重新登入。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'HTTP 401 status 通常代表?',
            options: [
              { text: '伺服器壞了', correct: false, feedback: '那是 5xx。' },
              { text: '未認證或認證失敗', correct: true, feedback: '答對!通常要重新登入。' },
              { text: '找不到資源', correct: false, feedback: '那是 404。' },
              { text: '請求成功', correct: false, feedback: '成功是 2xx。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「headers 跟認證」的核心是?',
            options: [
              { text: 'Authorization 怎麼帶', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '10.6', title: '錯誤處理 fetch', subtitle: 'fetch 不會自動 reject', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'fetch 的「陷阱」', subheading: '404/500 不會 reject',
            paragraphs: [
              '**fetch 只在「網路出錯」時 reject**(無網路、CORS 擋下、DNS 錯)。**狀態碼 4xx/5xx 不會 reject**,Promise 還是 resolve。',
              '所以你要**自己檢查 `res.ok`**(或 `res.status`)決定是否視為錯誤。'
            ],
            callout: { emoji: '🪤', title: '為什麼這樣設計', body: '4xx/5xx 也是「成功收到回應」,只是內容是錯誤訊息。讓使用者自己決定怎麼處理。' },
            points: [
              'fetch 只在網路錯時 reject',
              '`res.ok` 是 2xx 為 true',
              '`res.status` 看狀態碼',
              '習慣:`if (!res.ok) throw new Error(...)`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '錯誤處理樣板',
            intro: '標準寫法。', fileName: 'fetch-error.js',
            code: 'async function safeFetch(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) {\n      throw new Error(`HTTP ${res.status} ${res.statusText}`);\n    }\n    return await res.json();\n  } catch (err) {\n    if (err.name === "TypeError") {\n      console.error("網路有問題");\n    } else {\n      console.error("API 錯:", err.message);\n    }\n    return null;\n  }\n}',
            annotations: [
              { line: 4, text: '自己判斷 status,4xx/5xx 也算錯。' },
              { line: 9, text: '`TypeError` 通常是網路真的不通。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '檢查 status',
            intro: '想判斷 fetch 結果不是 2xx,用哪個欄位?',
            template: 'if (!res.____) throw new Error(...)', answer: 'ok', hint: 'boolean,2xx 為 true。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`fetch` 拿到 404 回應,Promise 會?',
            options: [
              { text: 'reject', correct: false, feedback: '錯,還是 resolve。' },
              { text: 'resolve(但 res.ok 是 false)', correct: true, feedback: '答對!fetch 只把網路錯誤當 reject。' },
              { text: '永遠 pending', correct: false, feedback: '會 resolve。' },
              { text: '報錯', correct: false, feedback: '不會。' }
            ]
          }
        ]
      },
      {
        id: '10.7', title: 'CORS 入門', subtitle: '為什麼會被擋', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'CORS — 跨來源資源共享', subheading: '瀏覽器的安全機制',
            paragraphs: [
              '**Same-Origin Policy** — 瀏覽器預設不讓 JS 跨來源(不同協議/網域/port)發請求,避免惡意網站偷你的 Cookie。',
              '**CORS** — 後端可以「白名單」哪些來源可以呼叫它,透過 HTTP header `Access-Control-Allow-Origin: ...`。',
              '症狀:console 看到 `CORS policy: No \'Access-Control-Allow-Origin\' header`。**修法在後端**,前端調整大多沒用。'
            ],
            callout: { emoji: '🚧', title: '常見誤解', body: '看到 CORS 錯誤想說「前端能不能繞過?」 — 不能,**它是瀏覽器擋的、不是 fetch 的 bug**。' },
            points: [
              '同源 = 協議 + 網域 + port 都一樣',
              '跨源要後端開放 CORS',
              '前端通常沒辦法繞',
              '開發用 Vite/CRA 的 proxy 設定避開'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'CORS 錯誤要在哪修?',
            options: [
              { text: '前端 fetch 加 headers', correct: false, feedback: '加了也沒用。' },
              { text: '後端設定 `Access-Control-Allow-Origin`', correct: true, feedback: '答對!CORS 是後端授權。' },
              { text: '改瀏覽器設定', correct: false, feedback: '使用者沒辦法每個都改。' },
              { text: '改 DNS', correct: false, feedback: '無關。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「CORS 入門」的核心是?',
            options: [
              { text: '為什麼會被擋', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「CORS 入門」的觀念?',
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
        id: '10.8', title: 'AbortController', subtitle: '取消請求', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'AbortController — 半路取消請求', subheading: 'race condition 殺手',
            paragraphs: [
              '使用者快速切換頁面、連續打字搜尋,**舊請求還沒回來新請求又發了** — 如果舊請求晚回會蓋掉新結果。`AbortController` 可以**取消之前的 fetch**。',
              '用法:建立 `new AbortController()`,把 `.signal` 傳給 fetch。要取消時呼叫 `.abort()`。'
            ],
            callout: { emoji: '✋', title: '常見場景', body: '- 搜尋框 debounce + 取消舊請求\n- 切頁時取消還沒完成的請求\n- 超時控制' },
            points: [
              '建立 controller、傳 signal',
              '呼叫 abort() 取消',
              '被 abort 的 fetch 會 reject(AbortError)',
              '一個 controller 可控多個請求'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '經典用法',
            intro: '搜尋框取消舊請求。', fileName: 'abort.js',
            code: 'let controller;\n\nasync function search(keyword) {\n  if (controller) controller.abort();\n  controller = new AbortController();\n\n  try {\n    const res = await fetch(`/api/search?q=${keyword}`, {\n      signal: controller.signal\n    });\n    const data = await res.json();\n    showResults(data);\n  } catch (err) {\n    if (err.name === "AbortError") return;\n    throw err;\n  }\n}',
            annotations: [
              { line: 4, text: '新請求前先取消舊的。' },
              { line: 9, text: 'signal 傳進 fetch。' },
              { line: 14, text: '被 abort 會丟 AbortError,要忽略。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '被 abort 的 fetch 會?',
            options: [
              { text: '正常回傳結果', correct: false, feedback: '被取消就沒結果。' },
              { text: 'reject 丟出 AbortError', correct: true, feedback: '答對!記得 try/catch 並忽略 AbortError。' },
              { text: '永遠 pending', correct: false, feedback: '會結束。' },
              { text: '靜默結束', correct: false, feedback: '會丟錯。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「AbortController」的核心是?',
            options: [
              { text: '取消請求', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '10.9', title: '練習：抓天氣 API', subtitle: '真實 API 體驗', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: 'API 整合練習', subheading: '不真的打 API,寫處理函式',
            paragraphs: [
              '寫 `parseWeather(json)` 函式,輸入 OpenWeatherMap 風格的 JSON,回傳簡化物件 `{ city, temp, desc }`。',
              '輸入長相:`{ name: "Taipei", main: { temp: 298.15 }, weather: [{ description: "clouds" }] }`(溫度是 Kelvin)。',
              '輸出:溫度要轉成攝氏(K - 273.15)、四捨五入到整數。',
              '若任何欄位缺失,該欄位回 `null`。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 parseWeather',
            intro: '處理缺欄位的情況。',
            starter: 'function parseWeather(json) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'parseWeather({name:"Taipei",main:{temp:298.15},weather:[{description:"clouds"}]}).city', expected: 'Taipei' },
              { call: 'parseWeather({name:"Taipei",main:{temp:298.15},weather:[{description:"clouds"}]}).temp', expected: 25 },
              { call: 'parseWeather({name:"Taipei",main:{temp:298.15},weather:[{description:"clouds"}]}).desc', expected: 'clouds' },
              { call: 'parseWeather({}).city', expected: null },
              { call: 'parseWeather({}).temp', expected: null }
            ],
            hints: [
              '用 Optional Chaining `?.` 安全存取',
              '溫度:`Math.round((json.main?.temp ?? null) - 273.15)`,但要先檢查 temp 是否存在',
              '`json.weather?.[0]?.description ?? null`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：抓天氣 API」的核心是?',
            options: [
              { text: '真實 API 體驗', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：抓天氣 API」的觀念?',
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
        id: '10.10', title: '練習：做個搜尋框', subtitle: 'debounce + fetch', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: 'debounce 練習', subheading: '搜尋框必備',
            paragraphs: [
              '搜尋框每按一個字就發 API 太浪費。**debounce** = **等使用者停手 N 毫秒**才執行,中間連續觸發都重置計時。',
              '寫 `debounce(fn, ms)`,回傳一個新函式 — 連續呼叫時只有最後一次會生效(過 ms 才跑)。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 debounce',
            intro: '經典工具函式。',
            starter: 'function debounce(fn, ms) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: '(async () => { let n=0; const d = debounce(() => n++, 50); d(); d(); d(); await new Promise(r=>setTimeout(r, 100)); return n })()', expected: 1 },
              { call: '(async () => { let n=0; const d = debounce(() => n++, 30); d(); await new Promise(r=>setTimeout(r,50)); d(); await new Promise(r=>setTimeout(r,50)); return n })()', expected: 2 }
            ],
            hints: [
              '在外面記一個 `timer`',
              '每次呼叫 `clearTimeout(timer)` 重置',
              '`timer = setTimeout(() => fn(...args), ms)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：做個搜尋框」的核心是?',
            options: [
              { text: 'debounce + fetch', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：做個搜尋框」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 11, number: '11', tag: '主菜',
    title: '錯誤與除錯', subtitle: 'try/catch、DevTools、debug 思路',
    lessons: [
      {
        id: '11.1', title: '錯誤的種類', subtitle: 'SyntaxError / TypeError / ReferenceError', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '錯誤訊息其實在幫你', subheading: '不要害怕紅字',
            paragraphs: [
              'JS 紅字錯誤分三大類:**SyntaxError**(語法錯)、**ReferenceError**(找不到變數)、**TypeError**(用錯型別)。',
              '看錯誤先看**類型**、**檔名:行號**、**訊息**,大多時候就知道問題在哪。'
            ],
            callout: { emoji: '🚨', title: '三大類速記', body: '- **SyntaxError**:程式碼寫錯字、漏括號(JS 根本不能跑)\n- **ReferenceError**:用了沒宣告的東西\n- **TypeError**:對的東西做了它不會的事(例如 null.foo)' },
            points: [
              'SyntaxError:寫完就會錯,JS 不執行',
              'ReferenceError:用了沒存在的變數',
              'TypeError:呼叫不存在的方法、讀 null 的屬性',
              '另外:`RangeError`(範圍超出)、`URIError`(URL 編碼錯)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三種錯誤範例',
            intro: '看實際樣子。', fileName: 'errors.js',
            code: '// SyntaxError\nconst x = ;\n// → SyntaxError: Unexpected token \';\'\n\n// ReferenceError\nconsole.log(notDeclared);\n// → ReferenceError: notDeclared is not defined\n\n// TypeError\nconst n = null;\nn.foo;\n// → TypeError: Cannot read properties of null',
            annotations: [
              { line: 2, text: '`=` 後面少東西。' },
              { line: 6, text: '完全沒宣告過。' },
              { line: 11, text: 'null 沒有 `.foo` 屬性。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '故意製造錯誤',
            intro: '看真實錯誤訊息。',
            command: 'nothingDeclared', hint: '打個從未宣告的名字。',
            guideSteps: [
              '輸入 `nothingDeclared`',
              '按 **Enter**',
              '會看到 `ReferenceError`',
              '👉 試 `null.x` 看 `TypeError`'
            ],
            validate: { type: 'regex', pattern: '^\\s*\\w+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '配對錯誤',
            question: '`const arr = []; arr.x()` 會丟?',
            options: [
              { text: 'SyntaxError', correct: false, feedback: '語法合法。' },
              { text: 'ReferenceError', correct: false, feedback: 'arr 有宣告。' },
              { text: 'TypeError', correct: true, feedback: '答對!`arr.x` 是 undefined,呼叫 undefined 就 TypeError。' },
              { text: 'RangeError', correct: false, feedback: '不是。' }
            ]
          }
        ]
      },
      {
        id: '11.2', title: 'try / catch / finally', subtitle: '攔下會爆炸的程式碼', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '把可能爆的程式碼包起來', subheading: 'try / catch / finally',
            paragraphs: [
              '`try` 區塊裡丟出的錯,會被 `catch` 接住,程式繼續跑(不會崩潰)。`finally` 不管有沒有錯**都會跑**,適合清理資源。',
              '只在「**真的需要處理錯誤的地方**」用,不要每段程式碼都包 — 反而難讀。'
            ],
            callout: { emoji: '🛡️', title: '什麼時候用', body: '- API 呼叫(fetch)\n- JSON parse(字串可能壞)\n- 操作 localStorage(可能爆容量)\n- 第三方函式庫呼叫' },
            points: [
              'try 包可能爆的程式碼',
              'catch 接住錯誤、繼續執行',
              'finally 一定會跑(清理用)',
              '濫用反而難讀'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '標準用法',
            intro: '看結構。', fileName: 'try-catch.js',
            code: 'function parseConfig(str) {\n  try {\n    const config = JSON.parse(str);\n    return config;\n  } catch (err) {\n    console.error("config 壞了:", err.message);\n    return {}; // 給一個合理 fallback\n  } finally {\n    console.log("解析完成");\n  }\n}',
            annotations: [
              { line: 3, text: 'JSON.parse 看到壞字串會丟錯。' },
              { line: 5, text: '接住錯,印訊息、回空物件。' },
              { line: 8, text: 'finally 不管成敗都跑。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '接住 parse 錯',
            intro: 'JSON.parse 壞字串。',
            command: 'try { JSON.parse("not json") } catch (e) { console.log("錯:", e.message) }', hint: '`try { ... } catch (e) { ... }`。',
            guideSteps: [
              '貼上 `try { JSON.parse("not json") } catch (e) { console.log("錯:", e.message) }`',
              '按 **Enter**',
              '會印出錯誤訊息,但不會崩潰',
              '👉 沒 try/catch 的話,整段程式會停下'
            ],
            validate: { type: 'regex', pattern: '^\\s*try\\s*\\{.+\\}\\s*catch\\s*\\(.+\\).+\\}\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`finally` 區塊什麼時候跑?',
            options: [
              { text: '只在 try 成功時', correct: false, feedback: '錯。' },
              { text: '只在 catch 接到錯時', correct: false, feedback: '錯。' },
              { text: '不管成功失敗都跑', correct: true, feedback: '答對!適合清理工作。' },
              { text: '只在 throw 出新錯誤時', correct: false, feedback: '錯。' }
            ]
          }
        ]
      },
      {
        id: '11.3', title: '丟錯 throw', subtitle: '自己定義錯誤', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'throw — 自己丟錯', subheading: '讓呼叫者知道出問題了',
            paragraphs: [
              '`throw 任何值` 會丟出一個錯誤。**慣例上要丟 `Error` 物件**(或它的子類),因為 Error 物件帶有 stack trace,容易追蹤。',
              '寫法:`throw new Error("訊息")`。`throw` 後的程式碼不會跑,函式直接終止 — 跟 `return` 一樣。'
            ],
            callout: { emoji: '🎯', title: '為什麼丟錯', body: '函式遇到不該發生的事(輸入不合法、資料壞掉)時,丟錯比回 false 或 null 好 — 呼叫者**強制要處理**,不會默默接受壞資料。' },
            points: [
              '`throw new Error(...)` 是慣例',
              '可以自訂 Error 子類:`class MyError extends Error`',
              '`throw` 後函式立刻終止',
              '被 catch 接住或一路冒到 top'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'throw 用法',
            intro: '看用法。', fileName: 'throw.js',
            code: 'function withdraw(amount, balance) {\n  if (amount <= 0) {\n    throw new Error("金額必須大於 0");\n  }\n  if (amount > balance) {\n    throw new Error("餘額不足");\n  }\n  return balance - amount;\n}\n\ntry {\n  const newBalance = withdraw(100, 50);\n} catch (err) {\n  console.error(err.message); // "餘額不足"\n}\n\n// 自訂 Error 類型\nclass ValidationError extends Error {\n  constructor(field, msg) {\n    super(msg);\n    this.field = field;\n  }\n}\nthrow new ValidationError("email", "格式錯誤");',
            annotations: [
              { line: 3, text: '參數驗證失敗,丟錯。' },
              { line: 14, text: '`err.message` 拿到字串。' },
              { line: 18, text: '自訂類型 — 可以帶額外資料,方便處理。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '丟錯的正確寫法',
            intro: '丟一個訊息為 `"格式錯誤"` 的錯,補完。',
            template: 'throw ____ Error("格式錯誤")', answer: 'new', hint: '建構物件用什麼關鍵字?'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '為什麼建議丟 `Error` 物件而不是字串?',
            options: [
              { text: 'Error 物件比較快', correct: false, feedback: '不是效能。' },
              { text: 'Error 物件帶 stack trace,好追蹤', correct: true, feedback: '答對!這是核心好處。' },
              { text: '只能丟 Error', correct: false, feedback: 'JS 可以丟任何值,只是不建議。' },
              { text: '字串會壞掉', correct: false, feedback: '可以丟,只是不好用。' }
            ]
          }
        ]
      },
      {
        id: '11.4', title: '看懂 stack trace', subtitle: '錯誤從哪裡來', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Stack Trace — 錯誤的路線圖', subheading: '從哪一路呼叫過來',
            paragraphs: [
              '錯誤訊息下面那一串 `at xxx (file:line:col)` 就是 **stack trace** — 錯誤發生時的「呼叫鏈」。**最上面是出錯的地方,往下是誰呼叫它**。',
              '讀法:跳過第三方函式庫的行,**找你自己的程式碼第一個出現的位置** — 大多時候那就是你要看的。'
            ],
            callout: { emoji: '🗺️', title: '範例', body: '```\nError: 餘額不足\n  at withdraw (app.js:5:11)        ← 出錯這行\n  at checkout (cart.js:32:8)       ← 它的呼叫者\n  at handleClick (button.js:14:3)  ← 再上面\n```\n從 `withdraw` 往下看 = 「withdraw 被 checkout 叫、checkout 被 handleClick 叫」' },
            points: [
              'stack trace 從錯誤點往上回溯',
              '最上面 = 拋錯位置',
              '往下 = 呼叫鏈',
              '跳過 node_modules,看自己的程式碼'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '範例輸出',
            intro: '看一個實際的 stack trace。', fileName: 'stack.txt',
            code: 'Uncaught TypeError: Cannot read properties of null (reading \'name\')\n    at getUserName (user.js:15:21)\n    at renderProfile (profile.js:42:18)\n    at App.render (app.js:88:12)\n    at react-dom.production.min.js:5421:7\n    at Module._compile (loader.js:778:30)',
            annotations: [
              { line: 1, text: '`TypeError` + 訊息。' },
              { line: 2, text: '出錯位置:user.js 第 15 行第 21 字元。' },
              { line: 5, text: 'react-dom 是第三方,**跳過**。' },
              { line: 6, text: 'Node.js 內建,**跳過**。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Stack trace 的第一行(最上面)是?',
            options: [
              { text: '程式入口', correct: false, feedback: '在最下面。' },
              { text: '錯誤實際發生的位置', correct: true, feedback: '答對!從這個位置開始往上呼叫鏈下去。' },
              { text: '隨機位置', correct: false, feedback: '有結構。' },
              { text: '錯誤類型', correct: false, feedback: '類型在錯誤訊息上面。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「看懂 stack trace」的核心是?',
            options: [
              { text: '錯誤從哪裡來', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '11.5', title: 'DevTools breakpoint', subtitle: '停下來看變數', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Breakpoint — 比 console.log 強', subheading: '在任意行停下',
            paragraphs: [
              '`console.log` 很方便但有限 — 看不到「執行流程」、要重新整理才能看不同 case。**Breakpoint** 讓你在任意行**暫停執行**,然後**檢查所有變數**、**單步執行**。',
              '打開 DevTools → **Sources** 分頁 → 找到你的 JS 檔 → **點行號**設斷點。'
            ],
            callout: { emoji: '⏸️', title: '常用快捷', body: '- **F10** 跨過(下一行)\n- **F11** 進入(走進函式)\n- **F8 / ▶** 繼續跑\n- **Shift+F11** 跳出當前函式\n- **debugger** 關鍵字 = 程式碼裡的斷點(到那行會自動停)' },
            points: [
              '點 Sources 行號設斷點',
              '單步可看每行變數變化',
              '`debugger` 寫程式碼裡',
              '比 console.log 強很多'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '程式碼裡下斷點',
            intro: '`debugger` 關鍵字。', fileName: 'debugger.js',
            code: 'function buggy(arr) {\n  let sum = 0;\n  for (const n of arr) {\n    debugger; // DevTools 打開時會在這停\n    sum += n;\n  }\n  return sum;\n}\n\nbuggy([1, 2, 3]);',
            annotations: [
              { line: 4, text: 'DevTools 開著時跑到這行就會停下,可看變數。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Breakpoint 比 console.log 主要好處?',
            options: [
              { text: '可以看執行流程跟所有變數,且不用改程式碼重複跑', correct: true, feedback: '答對!debugging 神器。' },
              { text: '比較快', correct: false, feedback: '不是效能。' },
              { text: '能修改原始碼', correct: false, feedback: '可以暫時修改但不持久。' },
              { text: '取代 console', correct: false, feedback: '不取代,兩個並用。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「DevTools breakpoint」的核心是?',
            options: [
              { text: '停下來看變數', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '11.6', title: '網路面板 Network', subtitle: '看 API 真的有沒有發', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'DevTools Network — 看所有請求', subheading: '檢查 API 必備',
            paragraphs: [
              '`Network` 分頁顯示**這個頁面所有的 HTTP 請求** — 圖、CSS、JS、XHR/fetch。debug API 問題第一步:看 Network。',
              '常見檢查:**請求真的有送嗎**(沒送代表程式碼有 bug)、**狀態碼**、**Request payload** 看送的內容、**Response** 看回的內容。'
            ],
            callout: { emoji: '🔍', title: '篩選技巧', body: '- 上方有 `Fetch/XHR` 篩選,只看 API 請求\n- 點任一筆看細節:Headers、Payload、Response\n- 紅色 = 失敗、灰色 = 從 cache' },
            points: [
              '`Fetch/XHR` 篩選最常用',
              '看「沒送」就知道 JS 沒呼叫',
              'Payload 跟 Response 是 debug 關鍵',
              '可以 right-click → Copy as cURL 重現'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'API 沒回資料,先檢查?',
            options: [
              { text: '伺服器 log', correct: false, feedback: '先看前端 Network 簡單。' },
              { text: 'Network 看請求有沒有發出、狀態碼如何', correct: true, feedback: '答對!可能根本沒打到 API。' },
              { text: '改程式碼重跑', correct: false, feedback: '盲目改不好。' },
              { text: '清快取', correct: false, feedback: '不是首選。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「網路面板 Network」的核心是?',
            options: [
              { text: '看 API 真的有沒有發', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「網路面板 Network」的觀念?',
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
        id: '11.7', title: '除錯思路', subtitle: '二分法、最小重現', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Debugging 心法', subheading: '經驗豐富的人都用這幾招',
            paragraphs: [
              '**1. 最小重現**:把問題壓到最小程式碼。bug 在 1000 行裡找不到,壓到 20 行可能一眼看穿。',
              '**2. 二分法**:對半砍。註解掉一半看還壞不壞 — 鎖定哪一半,再砍那一半。',
              '**3. 假設與驗證**:寫下你的猜測,用 console.log 或斷點驗證。對了就鎖定原因,錯了就排除這個假設。',
              '**4. 比較有效跟壞掉的版本**:用 `git diff` 找出最後一次能跑跟現在的差異。'
            ],
            callout: { emoji: '🧠', title: '不要做的事', body: '❌ 盲目改 — 「亂改 → 跑跑看 → 改回來 → 再亂改」浪費時間\n\n❌ 假設沒驗證 — 「我覺得是這個問題,所以...」往往不是\n\n❌ 不讀錯誤訊息 — 錯誤訊息已經告訴你了' },
            points: [
              '最小重現 > 在大專案找',
              '二分法 > 全部讀一遍',
              '驗證假設 > 直覺改',
              '對照差異 > 從頭重來'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'bug 在 1000 行裡找不到,最有效的策略?',
            options: [
              { text: '從頭讀到尾', correct: false, feedback: '太慢。' },
              { text: '二分法 — 砍一半看哪邊還壞', correct: true, feedback: '答對!快速縮小範圍。' },
              { text: '猜一個位置改', correct: false, feedback: '盲目改。' },
              { text: '請別人看', correct: false, feedback: '不是首選。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「除錯思路」的核心是?',
            options: [
              { text: '二分法、最小重現', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「除錯思路」的觀念?',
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
        id: '11.8', title: '練習：修一個壞掉的程式', subtitle: '真實除錯體驗', timeMin: 7,
        steps: [
          {
            type: 'read', label: '開場', heading: '經典 off-by-one 練習', subheading: '想抓陣列最後一個但壞掉',
            paragraphs: [
              '下面這個函式試圖回傳「最後一個元素的兩倍」,但有 bug:',
              '```\nfunction doubleLast(arr) {\n  return arr[arr.length] * 2;\n}\n```',
              '請寫對的版本 `doubleLast(arr)`,空陣列回 `null`。',
              '提示:array index 從 0 開始。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '修好 doubleLast',
            intro: '處理邊界情況。',
            starter: 'function doubleLast(arr) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'doubleLast([1, 2, 3])', expected: 6 },
              { call: 'doubleLast([10])', expected: 20 },
              { call: 'doubleLast([])', expected: null },
              { call: 'doubleLast([5, -3])', expected: -6 }
            ],
            hints: [
              '`if (arr.length === 0) return null`',
              '最後一個是 `arr[arr.length - 1]`',
              '或用 `arr.at(-1)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：修一個壞掉的程式」的核心是?',
            options: [
              { text: '真實除錯體驗', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：修一個壞掉的程式」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 12, number: '12', tag: '進階',
    title: '模組與工具鏈', subtitle: 'import/export、npm、Vite',
    lessons: [
      {
        id: '12.1', title: '為什麼要模組化', subtitle: '檔案太大會發生什麼事', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '為什麼一個檔案不夠', subheading: '5000 行的痛',
            paragraphs: [
              '你寫的小東西一個檔就夠。一旦超過 500 行,事情變難:**找不到東西**、**改 A 壞 B**、**多人協作打架**、**載入慢**。',
              '解法:**拆檔案**(模組化)。每個檔案專心做一件事(`auth.js` 處理登入、`api.js` 處理 API)、互相 `import`/`export`。'
            ],
            callout: { emoji: '📦', title: '模組化的好處', body: '- 每個檔小、好讀\n- 命名衝突少(每個檔自己的作用域)\n- 可以重用\n- 工具可以做 tree-shaking 只打包你用到的' },
            points: [
              '一個檔做一件事',
              '檔案間用 import/export 連起來',
              '不會全域變數打架',
              '可以單獨測試'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '模組化的核心好處是?',
            options: [
              { text: '寫程式可以更短', correct: false, feedback: '不一定。' },
              { text: '把責任分開、不打架、可重用', correct: true, feedback: '答對!軟體工程基本原則。' },
              { text: 'JS 一定要這樣寫', correct: false, feedback: '不強制。' },
              { text: '比較好看', correct: false, feedback: '不是視覺問題。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「為什麼要模組化」的核心是?',
            options: [
              { text: '檔案太大會發生什麼事', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「為什麼要模組化」的觀念?',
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
        id: '12.2', title: 'import / export 基礎', subtitle: 'named vs default', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種匯出方式', subheading: 'named export vs default export',
            paragraphs: [
              '**Named export**:`export const x = ...` / `export function f() ...` — 一個檔可以匯出**多個**,匯入時要用一樣的名字(可改名)。',
              '**Default export**:`export default 任何東西` — 一個檔**只能一個** default,匯入時叫什麼名字都行。'
            ],
            callout: { emoji: '🤔', title: '什麼時候用哪個', body: '**Default**:檔案就是一個主要的東西(一個 React 元件、一個 class)\n\n**Named**:多個工具函式、多個常數(`utils.js` 通常 named)' },
            points: [
              'named:可多個,匯入名字要對',
              'default:只能一個,匯入隨便取名',
              '可以混用',
              'HTML 載入要 `<script type="module">`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '兩種匯出實戰',
            intro: '看清楚語法。', fileName: 'modules.js',
            code: '// math.js — named export\nexport const PI = 3.14;\nexport function add(a, b) {\n  return a + b;\n}\nexport function sub(a, b) {\n  return a - b;\n}\n\n// math.js — 也可以最後一起匯\n// export { PI, add, sub };\n\n// User.js — default export(常見於 class/component)\nexport default class User {\n  constructor(name) { this.name = name; }\n}\n\n// 匯入\nimport { PI, add } from "./math.js";       // named,大括號 + 對的名字\nimport { sub as subtract } from "./math.js"; // 可以改名\nimport User from "./User.js";                // default,沒大括號、隨便取名',
            annotations: [
              { line: 2, text: 'named export — 多個都可以。' },
              { line: 14, text: 'default 一個檔只能一個。' },
              { line: 19, text: 'named import 要大括號,名字要對。' },
              { line: 20, text: '`as` 改名。' },
              { line: 21, text: 'default 不用大括號,自己取名。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '匯入 default',
            intro: 'default 匯入要不要大括號?',
            template: 'import ____App from "./App.js"', answer: '', hint: '不用大括號,直接寫名字。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'named export 跟 default export 主要差別?',
            options: [
              { text: 'default 比較快', correct: false, feedback: '不是效能。' },
              { text: 'default 一檔只一個、名字可改;named 可多個、名字要對', correct: true, feedback: '答對!核心差別。' },
              { text: 'named 已淘汰', correct: false, feedback: '都還在用。' },
              { text: '只能擇一', correct: false, feedback: '可以混用。' }
            ]
          }
        ]
      },
      {
        id: '12.3', title: '動態 import', subtitle: '需要才載入', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '動態 import — 延遲載入', subheading: 'import 也能當函式',
            paragraphs: [
              '`import("./xxx.js")` 是**函式呼叫**,回傳 Promise,resolve 後得到那個模組。',
              '什麼時候用:**程式碼分割**(code splitting)— 把不常用的功能(設定頁、編輯器)延後載入,首頁載入快。'
            ],
            callout: { emoji: '⚡', title: '常見用法', body: '```\nbutton.onclick = async () => {\n  const m = await import("./editor.js");\n  m.openEditor();\n};\n```\n使用者點了才下載 editor.js,首頁不用先載。' },
            points: [
              '`import(...)` 回 Promise',
              '需要時才下載 — 加快首頁',
              '常配合 React.lazy / Vue defineAsyncComponent',
              '靜態 import 在檔案頂端,動態 import 在任何地方'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '靜態 vs 動態',
            intro: '看差別。', fileName: 'dynamic.js',
            code: '// 靜態 — 一開始就載\nimport { format } from "./utils.js";\n\n// 動態 — 用時才載\nasync function openEditor() {\n  const editor = await import("./editor.js");\n  editor.start();\n}\n\n// 條件載入\nif (window.WebGL) {\n  const { init3D } = await import("./3d.js");\n  init3D();\n}',
            annotations: [
              { line: 2, text: '靜態 — 寫在檔案頂端,模組一定會被打包。' },
              { line: 6, text: '動態 — 才會單獨切一個 chunk,點了才下載。' },
              { line: 11, text: '條件動態 import — 只有需要的環境才載。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '動態 import 的主要用途?',
            options: [
              { text: '取代靜態 import', correct: false, feedback: '兩個並用。' },
              { text: 'code splitting,延後載入不常用的模組', correct: true, feedback: '答對!加快首屏載入。' },
              { text: '寫起來比較簡潔', correct: false, feedback: '其實寫起來比較長。' },
              { text: '只能在瀏覽器用', correct: false, feedback: 'Node.js 也支援。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「動態 import」的核心是?',
            options: [
              { text: '需要才載入', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.4', title: 'CommonJS vs ESM', subtitle: '兩種模組系統', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '兩種模組規範', subheading: '舊 vs 新',
            paragraphs: [
              '**CommonJS (CJS)** — Node.js 起家的格式,寫法 `const x = require(...)` / `module.exports = ...`。**同步載入**。',
              '**ESM (ES Modules)** — ES6 引進的官方標準,寫法 `import` / `export`。**靜態分析**(編譯時就知道誰用什麼)、**可以 tree-shaking**。',
              '現代專案(瀏覽器、新 Node)用 **ESM**,舊 Node 專案或老的函式庫還在 CJS。'
            ],
            callout: { emoji: '🔄', title: '互通麻煩', body: '兩個系統互相 import 有時會出問題:CJS 中拿 ESM 的 default export 要 `.default`、ESM 中載 CJS 要小心 `__esModule` 標籤。工具(Vite/webpack)會幫忙處理大部分。' },
            points: [
              'CJS:`require` / `module.exports`,同步',
              'ESM:`import` / `export`,靜態、可 tree-shake',
              '新專案用 ESM',
              '兩個會在過渡期共存好幾年'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '語法對照',
            intro: '寫法差異。', fileName: 'cjs-vs-esm.js',
            code: '// CommonJS (CJS)\nconst fs = require("fs");\nconst { add } = require("./math");\nmodule.exports = function() { ... };\nmodule.exports.greet = function() { ... };\n\n// ES Modules (ESM)\nimport fs from "fs";\nimport { add } from "./math.js";\nexport default function() { ... }\nexport function greet() { ... }',
            annotations: [
              { line: 2, text: 'CJS 用 require,可以放在程式碼任何地方。' },
              { line: 8, text: 'ESM 用 import,只能在頂端(動態 import 例外)。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'ESM 比 CJS 主要優勢?',
            options: [
              { text: '可靜態分析、tree-shaking', correct: true, feedback: '答對!打包時可以剔除沒用到的程式碼。' },
              { text: '比較好看', correct: false, feedback: '不是視覺問題。' },
              { text: '是 Node.js 原生', correct: false, feedback: 'CJS 才是 Node 原生。' },
              { text: '寫起來短', correct: false, feedback: '差不多。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「CommonJS vs ESM」的核心是?',
            options: [
              { text: '兩種模組系統', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.5', title: 'npm 是什麼', subtitle: '裝別人寫的程式碼', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'npm — JS 世界的應用商店', subheading: 'Node Package Manager',
            paragraphs: [
              '`npm` 是內建於 Node.js 的套件管理工具。透過 `npm install 套件名` 就能下載別人寫好的程式碼,放到 `node_modules/` 資料夾。',
              '常見指令:`npm init`(建立專案)、`npm install`(裝)、`npm uninstall`(移除)、`npm run xxx`(跑 scripts)。'
            ],
            callout: { emoji: '📦', title: '其他選擇', body: 'npm 之外還有 `yarn`、`pnpm` — 後兩個更快、空間更省。三個指令差不多,挑一個用就好。新專案推薦 `pnpm`。' },
            points: [
              '`npm install lodash` 裝 lodash',
              '`-D` 是 dev dependency(只開發要)',
              '`-g` 是全域安裝(命令列工具)',
              '`node_modules` 不要進 git'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '常用指令',
            intro: '記這幾個就夠。', fileName: 'npm.sh',
            code: '# 開新專案\nnpm init -y\n\n# 裝套件\nnpm install lodash       # 一般依賴\nnpm install -D vite      # 開發依賴\nnpm install -g typescript # 全域命令列工具\n\n# 跑 scripts(看 package.json)\nnpm run dev\nnpm run build\n\n# 移除\nnpm uninstall lodash\n\n# 看裝了什麼\nnpm list',
            annotations: [
              { line: 5, text: '`install` 可簡寫成 `i`。' },
              { line: 6, text: '`-D` 不會被生產環境用。' },
              { line: 10, text: 'scripts 定義在 package.json。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`npm install -D vite` 跟 `npm install vite` 差別?',
            options: [
              { text: '完全一樣', correct: false, feedback: '不一樣。' },
              { text: '`-D` 裝成 devDependencies(只開發要)', correct: true, feedback: '答對!正式部署不會裝。' },
              { text: '`-D` 是全域', correct: false, feedback: '全域是 `-g`。' },
              { text: '`-D` 比較快', correct: false, feedback: '不是速度。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「npm 是什麼」的核心是?',
            options: [
              { text: '裝別人寫的程式碼', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.6', title: 'package.json', subtitle: '專案的身分證', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'package.json — 專案描述檔', subheading: '每個 JS 專案都有它',
            paragraphs: [
              '`package.json` 記錄專案的:**名字**、**版本**、**依賴**(用了哪些套件)、**scripts**(可以跑的指令)、入口、作者等。',
              '`package-lock.json` — 鎖定依賴的**確切版本**,確保你跟別人裝出來的東西一模一樣。**一定要進 git**。'
            ],
            callout: { emoji: '🪪', title: '版本號規則', body: '`^1.2.3` = 允許 `1.x.x`(主版本不變)\n\n`~1.2.3` = 允許 `1.2.x`(連次版本不變)\n\n`1.2.3` = 完全鎖死' },
            points: [
              '`name`、`version` 基本',
              '`dependencies` — 線上要用的',
              '`devDependencies` — 只開發要的',
              '`scripts` — 自訂指令'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '典型 package.json',
            intro: '看常見欄位。', fileName: 'package.json',
            code: '{\n  "name": "my-app",\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "test": "vitest"\n  },\n  "dependencies": {\n    "react": "^18.2.0",\n    "lodash": "^4.17.21"\n  },\n  "devDependencies": {\n    "vite": "^5.0.0",\n    "@types/node": "^20.0.0"\n  }\n}',
            annotations: [
              { line: 4, text: '`"type": "module"` → 整個專案用 ESM。' },
              { line: 5, text: 'scripts 定義 `npm run xxx` 能跑什麼。' },
              { line: 11, text: '`^18.2.0` = 不會跳大版本。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`package-lock.json` 該不該進 git?',
            options: [
              { text: '不該,只是暫存', correct: false, feedback: '錯。' },
              { text: '該,鎖定依賴版本,確保大家一致', correct: true, feedback: '答對!避免「我電腦能跑你電腦不能」。' },
              { text: '看情況', correct: false, feedback: '永遠該。' },
              { text: '只 server 端要', correct: false, feedback: '所有環境都要。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「package.json」的核心是?',
            options: [
              { text: '專案的身分證', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.7', title: 'Vite 入門', subtitle: '現代的打包工具', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'Vite — 快得令人髮指的打包工具', subheading: '取代 webpack 的新選擇',
            paragraphs: [
              'Vite(法文「快」)是 Vue 作者開發的開發工具。**開發時**直接用瀏覽器原生 ESM、不打包整個專案,所以**啟動超快**(秒開,不像 webpack 等 10 秒)。**正式版**用 Rollup 打包。',
              '建立新專案:`npm create vite@latest` → 選模板(vanilla / react / vue / svelte)。'
            ],
            callout: { emoji: '⚡', title: 'Vite 的賣點', body: '- **啟動快** — 秒級\n- **HMR 快** — 改碼立刻看到效果\n- **內建支援** TS、JSX、CSS Modules、PostCSS\n- **設定簡單** — 大多時候不用設' },
            points: [
              '開發超快',
              '`npm run dev` 啟動',
              '`npm run build` 打包',
              '正式版輸出在 `dist/`'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '建立 + 跑',
            intro: '一條龍。', fileName: 'create-vite.sh',
            code: '# 建立\nnpm create vite@latest my-app\n# 選模板:vanilla / react / vue / svelte / ...\n\ncd my-app\nnpm install\n\n# 開發模式\nnpm run dev\n# → http://localhost:5173\n\n# 打包正式版\nnpm run build\n# → 輸出在 dist/\n\n# 預覽正式版\nnpm run preview',
            annotations: [
              { line: 9, text: 'dev 模式啟動超快,改碼即時反映。' },
              { line: 13, text: 'build 出來的 dist/ 可以丟任何靜態主機。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'Vite 開發模式為何這麼快?',
            options: [
              { text: '用了魔法', correct: false, feedback: '不是魔法。' },
              { text: '利用瀏覽器原生 ESM,不需打包整個專案', correct: true, feedback: '答對!開發時直接用 ES module。' },
              { text: '使用 C++ 寫的', correct: false, feedback: '主要是 JS/TS。' },
              { text: '把所有東西放快取', correct: false, feedback: '不只是快取。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「Vite 入門」的核心是?',
            options: [
              { text: '現代的打包工具', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.8', title: '環境變數', subtitle: '.env 怎麼用', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '把設定值跟程式碼分開', subheading: '別把 API key 寫死',
            paragraphs: [
              '`API key`、`資料庫密碼`、`環境網址` 不該寫死在程式碼裡 — 不同環境(dev / staging / prod)值不同、密碼不該進 git。',
              '解法:**環境變數**,放在 `.env` 檔,**不要進 git**(加進 `.gitignore`)。'
            ],
            callout: { emoji: '🔐', title: 'Vite 規則', body: 'Vite 要讓變數能在前端用,**名字必須 `VITE_` 開頭**(其他 build 工具有類似規則)。\n\n注意:**前端的環境變數還是會被打包進 JS,使用者看得到**。真正的密碼要在後端。' },
            points: [
              '`.env` 寫設定值',
              '`.env` 進 `.gitignore`',
              'Vite 變數要 `VITE_` 開頭',
              '前端環境變數不算秘密'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '怎麼用',
            intro: 'Vite 範例。', fileName: 'env-usage.js',
            code: '// .env\nVITE_API_URL=https://api.example.com\nVITE_GA_ID=UA-12345\n\n// JS 裡用\nconst url = import.meta.env.VITE_API_URL;\nconsole.log(url); // "https://api.example.com"\n\n// .gitignore 一定要加\n// .env\n// .env.local',
            annotations: [
              { line: 1, text: '寫在 .env 檔,KEY=VALUE。' },
              { line: 6, text: 'Vite 用 `import.meta.env.前綴_名稱`。' },
              { line: 10, text: '一定要 ignore!不然密碼進 git 倉庫。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`.env` 該不該進 git?',
            options: [
              { text: '該', correct: false, feedback: '可能洩漏密碼。' },
              { text: '不該,加進 .gitignore', correct: true, feedback: '答對!通常會放一個 `.env.example` 當範本。' },
              { text: '看公司規定', correct: false, feedback: '通用規則是不該。' },
              { text: '只 dev 用的可以', correct: false, feedback: '都不該。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「環境變數」的核心是?',
            options: [
              { text: '.env 怎麼用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.9', title: '部署到 GitHub Pages', subtitle: '上線你的網站', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'GitHub Pages — 免費靜態網站主機', subheading: '推到 git 就上線',
            paragraphs: [
              'GitHub Pages 把你的 repo 變成一個公開網站,**完全免費**。適合靜態網站(HTML/CSS/JS)。',
              '簡易流程:Settings → Pages → 選擇 branch(`main` 或 `gh-pages`)→ 等 1~2 分鐘 → 拿到 `https://你的帳號.github.io/repo名/`。'
            ],
            callout: { emoji: '🚀', title: 'Vite 設定', body: '部署到 `/repo/` 子路徑時,要在 `vite.config.js` 設 `base: "/repo名/"`,不然資源路徑會壞。' },
            points: [
              '免費 + 自動 HTTPS',
              '推 git 就更新',
              'Vite 要設 base',
              '想用自訂網域也行(CNAME)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'Vite 設定範例',
            intro: '部署到 github pages。', fileName: 'vite.config.js',
            code: 'import { defineConfig } from "vite";\n\nexport default defineConfig({\n  base: "/my-app/",  // repo 名(若部署到 username.github.io 則用 "/")\n  build: {\n    outDir: "dist"\n  }\n});\n\n// package.json 加 script:\n// "deploy": "vite build && gh-pages -d dist"',
            annotations: [
              { line: 4, text: '部署到子路徑時必設。' },
              { line: 10, text: '可以用 `gh-pages` 套件自動推 dist 到 gh-pages 分支。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'GitHub Pages 適合哪種網站?',
            options: [
              { text: '需要資料庫的後端應用', correct: false, feedback: 'GH Pages 只能放靜態檔。' },
              { text: '靜態網站(HTML/CSS/JS)', correct: true, feedback: '答對!也適合 SPA。' },
              { text: 'PHP 動態網站', correct: false, feedback: '不支援後端。' },
              { text: 'WordPress', correct: false, feedback: '不支援。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「部署到 GitHub Pages」的核心是?',
            options: [
              { text: '上線你的網站', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '12.10', title: '練習：拆檔案重構', subtitle: '把單一檔案拆成模組', timeMin: 8,
        steps: [
          {
            type: 'read', label: '開場', heading: '模組組合練習', subheading: '寫一個小計算機模組',
            paragraphs: [
              '想像你有一個 `calculator.js` 模組,裡面該 export 幾個函式給別人用。',
              '寫一個 `calculator(ops, init)` 函式:輸入運算指令陣列跟初始值,依序執行後回傳結果。',
              '指令格式:`["+", 5]` 表示加 5、`["*", 2]` 乘 2、`["-", 3]` 減 3、`["/", 2]` 除以 2。',
              '`init` 是初始值。任何除以 0 → 整個結果回 `null`。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 calculator',
            intro: '回傳累積結果。',
            starter: 'function calculator(ops, init) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'calculator([["+", 5], ["*", 2]], 10)', expected: 30 },
              { call: 'calculator([["-", 3]], 10)', expected: 7 },
              { call: 'calculator([], 42)', expected: 42 },
              { call: 'calculator([["/", 0]], 10)', expected: null },
              { call: 'calculator([["+", 1], ["/", 0]], 10)', expected: null }
            ],
            hints: [
              '用 reduce 累積',
              '碰到 /0 要中斷 — 可以先 some/every 檢查,或在 reduce 裡 short-circuit',
              '用 switch 派發運算'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「練習：拆檔案重構」的核心是?',
            options: [
              { text: '把單一檔案拆成模組', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「練習：拆檔案重構」的觀念?',
            options: [
              { text: '當情境跟本節介紹的需求一致時', correct: true, feedback: '答對!對情境才會想到對工具。' },
              { text: '永遠都要用', correct: false, feedback: '濫用反而不好。' },
              { text: '永遠不要用', correct: false, feedback: '會用才能用得對。' },
              { text: '只在面試會用到', correct: false, feedback: '實務也常用。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 13, number: '13', tag: '進階',
    title: '進階觀念', subtitle: 'this、原型、閉包、事件迴圈',
    lessons: [
      {
        id: '13.1', title: 'this 到底是什麼', subtitle: '看 call site，不要背規則', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'this — 「誰呼叫我」', subheading: '看的是 call site,不是定義位置',
            paragraphs: [
              '一般函式的 `this` **取決於誰呼叫它**(call site),不是寫在哪。',
              '- `obj.fn()` → `this` 是 `obj`',
              '- `fn()` → `this` 是 `undefined`(嚴格模式)或 `window`(非嚴格)',
              '- `new Fn()` → `this` 是新建的物件',
              '- 箭頭函式 → `this` 沿用**外層**作用域,**不會自己變**'
            ],
            callout: { emoji: '🎯', title: '經典坑', body: '物件方法傳給 callback、`setTimeout(obj.fn, 0)` — `this` 不再是 obj 了。解法:`setTimeout(() => obj.fn(), 0)` 或 `obj.fn.bind(obj)`。' },
            points: [
              '一般函式看 call site',
              '箭頭函式沿用外層',
              '物件方法用一般函式',
              'callback 用箭頭函式'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'this 四種情況',
            intro: '看 call site 變化。', fileName: 'this.js',
            code: '"use strict";\n\nconst obj = {\n  name: "Ella",\n  greet() {\n    console.log(this.name);\n  }\n};\n\nobj.greet();          // "Ella"(obj 呼叫)\n\nconst fn = obj.greet;\nfn();                 // TypeError(this 是 undefined)\n\nsetTimeout(obj.greet, 0); // undefined / TypeError\n\nsetTimeout(() => obj.greet(), 0); // "Ella"(箭頭保留 obj.greet 用 obj)',
            annotations: [
              { line: 10, text: '`obj.greet()` — this 是 obj。' },
              { line: 13, text: '把方法取出來再呼叫,this 沒了。' },
              { line: 15, text: 'setTimeout 是另一個呼叫,this 跟著沒。' },
              { line: 17, text: '用箭頭包起來,呼叫時還是 obj.greet()。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`const fn = obj.method; fn()` 裡 `this` 是?',
            options: [
              { text: 'obj', correct: false, feedback: 'this 不是看定義,看 call site。' },
              { text: '嚴格模式:undefined / 非嚴格:window', correct: true, feedback: '答對!變數呼叫 = 沒物件呼叫。' },
              { text: '永遠是 window', correct: false, feedback: '嚴格模式是 undefined。' },
              { text: '報錯', correct: false, feedback: '呼叫本身合法,但內部用 this 會報錯。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「this 到底是什麼」的核心是?',
            options: [
              { text: '看 call site，不要背規則', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.2', title: 'call / apply / bind', subtitle: '手動指定 this', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '三個工具:手動操控 this', subheading: 'call / apply / bind',
            paragraphs: [
              '- `fn.call(thisArg, a, b)` — 立刻呼叫,this 用 thisArg,後面是引數',
              '- `fn.apply(thisArg, [a, b])` — 立刻呼叫,引數用陣列傳',
              '- `fn.bind(thisArg)` — **不呼叫**,回傳一個 this 永遠是 thisArg 的新函式'
            ],
            callout: { emoji: '🔧', title: '什麼時候用', body: 'call/apply 已較少用,現代 JS 大多用 `...` 展開取代 apply。bind 還在用 — 例如 React class component 的 `this.handler = this.handler.bind(this)`(現在大多改用箭頭函式)。' },
            points: [
              'call 引數一個一個',
              'apply 引數放陣列',
              'bind 回新函式',
              '現代 JS 多用箭頭函式 / 展開取代'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '三種對照',
            intro: '看用法。', fileName: 'call-apply-bind.js',
            code: 'function greet(greeting, punctuation) {\n  return `${greeting}, ${this.name}${punctuation}`;\n}\n\nconst u = { name: "Ella" };\n\ngreet.call(u, "嗨", "!");           // "嗨, Ella!"\ngreet.apply(u, ["嗨", "!"]);        // "嗨, Ella!"\n\nconst greetU = greet.bind(u);\ngreetU("嗨", "!");                   // "嗨, Ella!"\ngreetU("早安", "～");                // "早安, Ella～"',
            annotations: [
              { line: 7, text: 'call:thisArg + 個別引數。' },
              { line: 8, text: 'apply:thisArg + 陣列引數。' },
              { line: 10, text: 'bind:回新函式,this 永久綁定。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`bind` 跟 `call` 主要差別?',
            options: [
              { text: 'bind 不立刻呼叫,回新函式', correct: true, feedback: '答對!call 立刻呼叫、bind 回新函式。' },
              { text: 'bind 不能傳引數', correct: false, feedback: '可以,還支援部分應用。' },
              { text: 'call 已被淘汰', correct: false, feedback: '還在用。' },
              { text: '完全一樣', correct: false, feedback: '差很多。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「call / apply / bind」的核心是?',
            options: [
              { text: '手動指定 this', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.3', title: '原型鏈', subtitle: '物件的繼承怎麼運作', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '原型 — JS 的繼承方式', subheading: '物件 → 物件 → ... → null',
            paragraphs: [
              '每個物件都有一個**隱藏的 `__proto__`** 指向另一個物件(原型)。讀屬性時,**找不到就往 __proto__ 找**,找到 null 為止 — 這就是「原型鏈」。',
              '舉例:`[]` 的 __proto__ 是 `Array.prototype`(有 `.push`、`.map`...);`Array.prototype` 的 __proto__ 是 `Object.prototype`。所以陣列也能用 `.toString()`。'
            ],
            callout: { emoji: '🔗', title: '建立原型關係', body: '- `Object.create(parent)` — 新物件,以 parent 當原型\n- `class B extends A` — B 的原型是 A\n- `new Constructor()` — 新物件以 Constructor.prototype 為原型' },
            points: [
              '每個物件都有 __proto__',
              '讀屬性找不到就往上找',
              '陣列、函式都有原型',
              '改原型影響全部子物件(危險)'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '原型鏈視覺化',
            intro: '看屬性怎麼被找。', fileName: 'prototype.js',
            code: 'const arr = [1, 2, 3];\n\narr.push(4);          // 找到 Array.prototype.push\narr.toString();       // 找到 Object.prototype.toString\n\nObject.getPrototypeOf(arr) === Array.prototype;          // true\nObject.getPrototypeOf(Array.prototype) === Object.prototype; // true\nObject.getPrototypeOf(Object.prototype) === null;        // true(鏈的終點)\n\n// 手動建立\nconst animal = { eats: true };\nconst rabbit = Object.create(animal);\nrabbit.jumps = true;\n\nrabbit.eats;  // true(從 animal 找到)\nrabbit.jumps; // true(自己有)',
            annotations: [
              { line: 3, text: 'arr 自己沒 push,沿 __proto__ 找到 Array.prototype.push。' },
              { line: 4, text: '再往上找到 Object.prototype.toString。' },
              { line: 8, text: '鏈的終點是 null。' },
              { line: 12, text: '`Object.create` 建立物件,直接設原型。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '`obj.x` 找不到時 JS 做什麼?',
            options: [
              { text: '直接回 undefined', correct: false, feedback: '先找原型鏈。' },
              { text: '沿 __proto__ 一路找到 null 為止', correct: true, feedback: '答對!這就是原型鏈。' },
              { text: '報錯', correct: false, feedback: '不會報錯。' },
              { text: '隨機回值', correct: false, feedback: '不會。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「原型鏈」的核心是?',
            options: [
              { text: '物件的繼承怎麼運作', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.4', title: 'class 語法', subtitle: '其實是原型的糖衣', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'class — 物件導向的語法糖', subheading: '底層還是原型',
            paragraphs: [
              'ES6 引入 `class` 關鍵字,語法看起來像 Java/C#,但**底層就是原型**。',
              '基本:`class Name { constructor() {} method() {} }`、繼承:`class Sub extends Parent {}`、`super()` 呼叫父類別。'
            ],
            callout: { emoji: '🍭', title: 'class 還是 function?', body: '兩者都能用,寫物件導向程式碼用 class 比較清楚。寫工具函式、callback 用 function/箭頭就好。React/Vue 大多走「函式組件 + Hooks」,但仍有大量 class 程式碼存在。' },
            points: [
              '`constructor` — 建構時呼叫',
              '`method() {}` — 原型方法',
              '`static method()` — 類別方法(不需實例)',
              '`extends` + `super` 繼承'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'class 範例',
            intro: '常見用法。', fileName: 'class.js',
            code: 'class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    console.log(`${this.name} 發聲`);\n  }\n  static create(name) {\n    return new Animal(name);\n  }\n}\n\nclass Dog extends Animal {\n  constructor(name) {\n    super(name);          // 呼叫父類別 constructor\n    this.type = "狗";\n  }\n  speak() {                // 覆寫父類別方法\n    super.speak();         // 仍可呼叫父\n    console.log(`${this.name} 汪汪叫`);\n  }\n}\n\nconst d = new Dog("旺財");\nd.speak();\n// "旺財 發聲"\n// "旺財 汪汪叫"',
            annotations: [
              { line: 8, text: 'static — 不用 instance 就能呼叫:`Animal.create("aaa")`。' },
              { line: 15, text: '`super(...)` 呼叫父類別 constructor。' },
              { line: 19, text: '`super.method()` 呼叫父類別方法。' }
            ]
          },
          {
            type: 'fillBlank', label: '補一補', heading: '父類別呼叫',
            intro: '子類別 constructor 裡呼叫父類別,用?',
            template: '____(args)', answer: 'super', hint: '父類別關鍵字。'
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'class 跟 function 建構式底層相不相同?',
            options: [
              { text: '完全不同', correct: false, feedback: '相同。' },
              { text: '本質一樣,class 是語法糖', correct: true, feedback: '答對!class 底層還是原型。' },
              { text: 'class 比較快', correct: false, feedback: '效能差不多。' },
              { text: 'class 已被淘汰', correct: false, feedback: '是新的。' }
            ]
          }
        ]
      },
      {
        id: '13.5', title: '閉包', subtitle: '函式記住外面的變數', timeMin: 7,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '閉包 — 函式記得它出生的環境', subheading: '最被問的面試題',
            paragraphs: [
              '**閉包(closure)**:一個函式**記住它被建立時所在的作用域**,即使那個作用域已經結束,它還是能存取那些變數。',
              '聽起來玄,實際上你寫過很多閉包 — 任何 callback、setTimeout 裡用到外面的變數,都是閉包。'
            ],
            callout: { emoji: '🪄', title: '經典用法', body: '- **隱藏狀態**:用閉包做 private 變數\n- **柯里化**:`add(2)(3)`\n- **函式工廠**:`createCounter()` 回傳一個函式' },
            points: [
              '函式記住外層變數',
              '外層結束後變數還活著',
              '所有 callback 都用到閉包',
              '常用於封裝、private state'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '經典閉包範例',
            intro: 'Counter。', fileName: 'closure.js',
            code: 'function createCounter() {\n  let count = 0;\n\n  return function() {\n    count++;\n    return count;\n  };\n}\n\nconst counter = createCounter();\ncounter(); // 1\ncounter(); // 2\ncounter(); // 3\n// count 變數一直活著,且外面看不到\n\n// 私有狀態\nfunction createUser(name) {\n  let _secret = "private!";\n  return {\n    getName: () => name,\n    getSecret: () => _secret,\n  };\n}\n\nconst u = createUser("Ella");\nu.getName();   // "Ella"\nu.getSecret(); // "private!"\n// _secret 外面拿不到',
            annotations: [
              { line: 2, text: 'count 在 createCounter 結束後本應消失。' },
              { line: 4, text: '但回傳的函式抓住它了,count 一直活著。' },
              { line: 17, text: '閉包可以做「外面看不到」的私有變數。' }
            ]
          },
          {
            type: 'practice', label: '動手做', heading: '寫個 counter',
            intro: '感受閉包。',
            command: 'function c(){let n=0;return ()=>++n} const f=c(); f();f();f()', hint: 'IIFE 風格也可以。',
            guideSteps: [
              '貼上 `function c(){let n=0;return ()=>++n} const f=c(); f();f();f()`',
              '按 **Enter**',
              '會看到 `3` — n 被閉包保留',
              '👉 多呼叫一次再看 → `4`'
            ],
            validate: { type: 'regex', pattern: '^\\s*function\\s+\\w+\\(.*\\)\\{.+\\}\\s+const\\s+\\w+\\s*=.+;.+\\s*;?\\s*$' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '閉包的本質是?',
            options: [
              { text: '函式自己呼叫自己', correct: false, feedback: '那是遞迴。' },
              { text: '函式記住它被建立時的作用域變數', correct: true, feedback: '答對!核心定義。' },
              { text: '物件的方法', correct: false, feedback: '無關。' },
              { text: '只能用一次的函式', correct: false, feedback: '無關。' }
            ]
          }
        ]
      },
      {
        id: '13.6', title: '立即執行函式 IIFE', subtitle: '舊時代的模組化', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'IIFE — Immediately Invoked Function Expression', subheading: '宣告完馬上呼叫',
            paragraphs: [
              '寫法:`(function() { ... })()`。把函式包在括號裡變成「運算式」,然後馬上 `()` 呼叫。',
              '**用途**:建立一個「私有作用域」 — 裡面宣告的變數外面看不到。**ES6 有了 `let`/區塊作用域之後,這招用得少了**,但讀老程式碼會看到。'
            ],
            callout: { emoji: '🏚️', title: '為什麼以前需要', body: 'ES5 之前只有 `var`(函式作用域),想隔離變數只能包進函式。IIFE 就是「寫一個只跑一次的函式」。現在用 `{}` 區塊 + `let` 就行。' },
            points: [
              '宣告完立刻執行',
              '包起來的變數外面看不到',
              'ES6 後較少用',
              '舊程式碼還是會看到'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'IIFE 寫法',
            intro: '看用法。', fileName: 'iife.js',
            code: '// IIFE\n(function() {\n  const privateVar = "外面看不到";\n  console.log(privateVar);\n})();\n\n// 箭頭函式版\n(() => {\n  // ...\n})();\n\n// 傳參數\n((name) => {\n  console.log(`嗨 ${name}`);\n})("Ella");\n\n// 現代寫法:用區塊 + let\n{\n  const privateVar = "現代版";\n}',
            annotations: [
              { line: 2, text: '括號包住函式宣告,讓它變運算式。' },
              { line: 5, text: '最後的 `()` 立刻呼叫。' },
              { line: 18, text: '純 `{}` 區塊 + let/const 就有局部作用域,不再需要 IIFE。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: 'IIFE 主要用途是?',
            options: [
              { text: '建立私有作用域', correct: true, feedback: '答對!ES5 時代常用,ES6 後可用 `{}` 取代。' },
              { text: '取代物件', correct: false, feedback: '無關。' },
              { text: '把程式碼跑兩次', correct: false, feedback: '只跑一次。' },
              { text: '已淘汰', correct: false, feedback: '還能用,只是少了。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「立即執行函式 IIFE」的核心是?',
            options: [
              { text: '舊時代的模組化', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.7', title: '柯里化 currying', subtitle: '函式拆成一個一個吃', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '柯里化 — 多參數函式拆成單參數鏈', subheading: '函數式程式設計概念',
            paragraphs: [
              '原始:`add(a, b, c)` 一次吃三個。',
              '柯里化版:`add(a)(b)(c)` 一個一個吃,每次回傳新函式收下一個。',
              '用途:**部分應用** — 先固定一些參數,做出特化版本。例如 `multiplyBy(2)` 是個「永遠乘 2」的函式。'
            ],
            callout: { emoji: '🍛', title: '在 JS 裡實用嗎', body: '純函式式語言(Haskell)很愛這個。JS 不強推,但**部分應用**很常用(像 `bind` 也算)。讀別人的 functional 風格程式碼會看到。' },
            points: [
              '`fn(a)(b)(c)` 鏈式呼叫',
              '每次回新函式',
              '可以固定部分參數做特化',
              '本質上用閉包實作'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '手動柯里化',
            intro: '看實作。', fileName: 'curry.js',
            code: '// 普通\nconst add = (a, b, c) => a + b + c;\nadd(1, 2, 3); // 6\n\n// 柯里化\nconst curriedAdd = a => b => c => a + b + c;\ncurriedAdd(1)(2)(3); // 6\n\n// 部分應用 — 做特化版\nconst add1 = curriedAdd(1);\nconst add1and2 = add1(2);\nadd1and2(3); // 6\n\n// 實用範例:預先綁住 API URL\nconst api = baseUrl => path => fetch(baseUrl + path);\nconst myApi = api("https://api.example.com");\nmyApi("/users");',
            annotations: [
              { line: 6, text: '每個 `=>` 回一個函式,層層遞進。' },
              { line: 10, text: '部分應用 — 「加 1」是個特化函式。' },
              { line: 15, text: '實用 — 用閉包記住 baseUrl。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '柯里化的好處是?',
            options: [
              { text: '寫起來比較短', correct: false, feedback: '其實寫起來通常更長。' },
              { text: '可以做部分應用,固定部分參數', correct: true, feedback: '答對!核心好處。' },
              { text: '比較快', correct: false, feedback: '反而更慢(多層函式)。' },
              { text: 'JS 強迫要這樣寫', correct: false, feedback: '不強迫。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「柯里化 currying」的核心是?',
            options: [
              { text: '函式拆成一個一個吃', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '13.8', title: '事件迴圈深入', subtitle: 'task queue 跟 microtask queue', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '深入事件迴圈', subheading: '兩個 queue 的順序',
            paragraphs: [
              '9.10 學過事件迴圈基本概念。這裡深入:JS 引擎其實有**兩個佇列**:',
              '- **Macrotask queue(task queue)**:setTimeout、setInterval、I/O、UI 事件',
              '- **Microtask queue**:Promise.then、queueMicrotask、MutationObserver',
              '事件迴圈:**跑完一個 macrotask → 跑光所有 microtask → 跑下一個 macrotask → ...**'
            ],
            callout: { emoji: '🔄', title: '為什麼分兩個', body: 'Microtask 優先讓 Promise 行為「連續且優先」,避免 UI 渲染插在中間導致畫面跳。所以即使 `setTimeout(fn, 0)` 早於 `Promise.then(fn)` 註冊,then 還是先跑。' },
            points: [
              'Macrotask:setTimeout, I/O',
              'Microtask:Promise.then',
              'Microtask 優先 macrotask',
              '主程式碼結束才開始輪流'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '挑戰順序',
            intro: '猜結果再對答案。', fileName: 'event-loop-deep.js',
            code: 'console.log("1");\n\nsetTimeout(() => {\n  console.log("2");\n  Promise.resolve().then(() => console.log("3"));\n}, 0);\n\nPromise.resolve()\n  .then(() => {\n    console.log("4");\n    return Promise.resolve();\n  })\n  .then(() => console.log("5"));\n\nconsole.log("6");\n\n// 結果:1, 6, 4, 5, 2, 3',
            annotations: [
              { line: 1, text: '同步,印 1。' },
              { line: 15, text: '同步,印 6。' },
              { line: 8, text: '主程式跑完,跑光 microtask → 印 4 → return Promise → 5 排隊 → 5。' },
              { line: 3, text: '所有 microtask 跑完才跑 macrotask → 印 2 → 註冊 microtask → 印 3。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '猜順序',
            question: '`setTimeout(()=>console.log("A"),0); Promise.resolve().then(()=>console.log("B"))` 印出?',
            options: [
              { text: 'A, B', correct: false, feedback: 'Promise 是 microtask,優先。' },
              { text: 'B, A', correct: true, feedback: '答對!microtask 優先 macrotask。' },
              { text: '一起印', correct: false, feedback: '有順序。' },
              { text: 'A, undefined', correct: false, feedback: '兩個都會跑。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「事件迴圈深入」的核心是?',
            options: [
              { text: 'task queue 跟 microtask queue', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      }
    ]
  },
  {
    id: 14, number: '14', tag: '結業專案',
    title: '做一個 Todo App', subtitle: '從零到部署上線',
    lessons: [
      {
        id: '14.1', title: '需求拆解', subtitle: '想清楚要做什麼', timeMin: 4,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '從「我要做 Todo」到「具體功能清單」', subheading: '工程師的第一步',
            paragraphs: [
              '寫程式前最重要的事:**想清楚要做什麼**。產品經理或自己腦中的「Todo App」太模糊,要先拆成具體功能。',
              'Todo App 至少要有:**新增**、**顯示清單**、**標記完成/未完成**、**刪除**。進階:**篩選**、**編輯**、**永久儲存**、**動畫**。'
            ],
            callout: { emoji: '📋', title: 'MVP 思維', body: '先做 **MVP(最小可行產品)**:能新增、顯示、勾掉、刪除就上線。之後再加功能。**完美主義是新手最大的敵人**。' },
            points: [
              '把「做 X」拆成「能做 A、能做 B、能做 C」',
              '先 MVP 再進階',
              '畫個草稿(紙上、Figma 都好)',
              '思考資料結構:每個 todo 需要什麼欄位?'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '寫 Todo App 第一步該做?',
            options: [
              { text: '直接開 VSCode 寫 HTML', correct: false, feedback: '邊寫邊想容易迷路。' },
              { text: '列出要有的功能、想資料結構', correct: true, feedback: '答對!理清楚了再寫快很多。' },
              { text: '裝一堆套件', correct: false, feedback: '太早。' },
              { text: '研究怎麼上線', correct: false, feedback: '最後一步。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「需求拆解」的核心是?',
            options: [
              { text: '想清楚要做什麼', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「需求拆解」的觀念?',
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
        id: '14.2', title: '版面切版', subtitle: 'HTML + CSS 起手', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '先把畫面切出來', subheading: 'HTML 結構 + CSS 樣式',
            paragraphs: [
              '寫互動前先把**靜態畫面**做出來。HTML 寫結構:input + button、`<ul>` 放 todo、底下三個篩選按鈕。',
              'CSS 寫樣式:置中、間距、深色 todo、勾選樣式。建議用 flex / grid 排版,不要硬調 px。'
            ],
            callout: { emoji: '🎨', title: '小撇步', body: '先用「假資料」放在 HTML 裡測樣式,確定漂亮後再用 JS 動態生成。**畫面對了再寫互動**比較不會卡。' }
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: '基礎 HTML',
            intro: '版面骨架。', fileName: 'index.html',
            code: '<!DOCTYPE html>\n<html lang="zh-Hant">\n<head>\n  <meta charset="UTF-8">\n  <title>Todo</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="container">\n    <h1>Todo</h1>\n    <form id="addForm">\n      <input id="newTodo" placeholder="今天要做什麼?" />\n      <button>新增</button>\n    </form>\n    <ul id="todoList"></ul>\n    <div class="filters">\n      <button data-filter="all">全部</button>\n      <button data-filter="active">進行中</button>\n      <button data-filter="done">已完成</button>\n    </div>\n  </div>\n  <script src="app.js"></script>\n</body>\n</html>',
            annotations: [
              { line: 11, text: 'form + input 是新增 todo 的入口。' },
              { line: 15, text: '空的 ul 之後 JS 動態 append。' },
              { line: 16, text: '用 data-filter 屬性記模式,JS 讀它。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '寫 JS 互動前該先做什麼?',
            options: [
              { text: '畫面切完、用假資料驗證樣式', correct: true, feedback: '答對!靜態先、動態後。' },
              { text: '直接開始寫 JS', correct: false, feedback: '常常會卡。' },
              { text: '先寫 README', correct: false, feedback: '可以但不急。' },
              { text: '研究 React', correct: false, feedback: '這個專案用原生 JS。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「版面切版」的核心是?',
            options: [
              { text: 'HTML + CSS 起手', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '14.3', title: '新增 / 刪除待辦', subtitle: 'DOM 操作', timeMin: 8,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '邏輯練習:新增與刪除', subheading: '不寫 UI,寫純函式',
            paragraphs: [
              '前端框架(React/Vue)強調**狀態與 UI 分離**。先把「狀態變化邏輯」寫成純函式,再連到 DOM。',
              '寫兩個函式 `addTodo` 跟 `removeTodo`,操作 todo 陣列、不改原陣列(回新陣列)。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 addTodo / removeTodo',
            intro: '不改原陣列、回新陣列。',
            starter: 'function addTodo(list, text) {\n  // id 用當前最大 + 1,空陣列從 1 開始\n  \n}\n\nfunction removeTodo(list, id) {\n  // 用 filter\n  \n}\n',
            tests: [
              { call: 'addTodo([], "A").length', expected: 1 },
              { call: 'addTodo([], "A")[0].text', expected: 'A' },
              { call: 'addTodo([], "A")[0].done', expected: false },
              { call: 'addTodo([{id:1,text:"X",done:false}], "Y").map(t=>t.id).join(",")', expected: '1,2' },
              { call: 'removeTodo([{id:1,text:"A",done:false},{id:2,text:"B",done:false}], 1).length', expected: 1 },
              { call: 'removeTodo([{id:1,text:"A",done:false}], 99).length', expected: 1 }
            ],
            hints: [
              'addTodo:`const nextId = Math.max(0, ...list.map(t => t.id)) + 1`',
              '`return [...list, { id: nextId, text, done: false }]`',
              'removeTodo:`return list.filter(t => t.id !== id)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「新增 / 刪除待辦」的核心是?',
            options: [
              { text: 'DOM 操作', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「新增 / 刪除待辦」的觀念?',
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
        id: '14.4', title: '完成 / 復原狀態', subtitle: '點擊切換', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '狀態切換練習', subheading: '不改原陣列、翻轉 done',
            paragraphs: [
              '寫 `toggleTodo(list, id)`:把指定 id 的 todo 的 `done` 翻轉(true ↔ false)。**不改原陣列**,回傳新陣列。',
              '提示:用 `.map`,對 id 相符的物件用 `{...t, done: !t.done}` 建立新版本。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 toggleTodo',
            intro: 'immutable 操作。',
            starter: 'function toggleTodo(list, id) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'toggleTodo([{id:1,text:"A",done:false}], 1)[0].done', expected: true },
              { call: 'toggleTodo([{id:1,text:"A",done:true}], 1)[0].done', expected: false },
              { call: 'toggleTodo([{id:1,text:"A",done:false},{id:2,text:"B",done:false}], 2)[0].done', expected: false },
              { call: 'toggleTodo([{id:1,text:"A",done:false}], 99).length', expected: 1 }
            ],
            hints: [
              '`return list.map(t => t.id === id ? {...t, done: !t.done} : t)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「完成 / 復原狀態」的核心是?',
            options: [
              { text: '點擊切換', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「完成 / 復原狀態」的觀念?',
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
        id: '14.5', title: 'localStorage 儲存', subtitle: '重新整理不會不見', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '存讀邏輯封裝', subheading: '用兩個函式包起來',
            paragraphs: [
              '寫 `saveTodos(list)` 跟 `loadTodos()` 兩個函式封裝 localStorage 操作。',
              '`saveTodos(list)`:把 list 存進 localStorage 的 `"todos"` key(要 stringify)。',
              '`loadTodos()`:讀回來、parse 成陣列;若沒存過或 parse 失敗,回空陣列。'
            ],
            callout: { emoji: '💾', title: '錯誤處理', body: 'parse 失敗(localStorage 被竄改、舊版資料格式不同)要用 try/catch,給合理 fallback。' }
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 saveTodos / loadTodos',
            intro: '注意處理 parse 失敗。',
            starter: 'function saveTodos(list) {\n  // 存進 "todos" key\n  \n}\n\nfunction loadTodos() {\n  // 讀回來,沒有或壞了回 []\n  \n}\n',
            tests: [
              { call: '(()=>{ saveTodos([{id:1,text:"A",done:false}]); return loadTodos().length })()', expected: 1 },
              { call: '(()=>{ localStorage.removeItem("todos"); return Array.isArray(loadTodos()) && loadTodos().length === 0 })()', expected: true },
              { call: '(()=>{ localStorage.setItem("todos", "not json"); return loadTodos().length })()', expected: 0 }
            ],
            hints: [
              'saveTodos:`localStorage.setItem("todos", JSON.stringify(list))`',
              'loadTodos:讀 + try/catch parse',
              '失敗回 `[]`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「localStorage 儲存」的核心是?',
            options: [
              { text: '重新整理不會不見', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「localStorage 儲存」的觀念?',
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
        id: '14.6', title: '篩選 全部 / 進行中 / 已完成', subtitle: 'filter 應用', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '篩選器', subheading: '純函式 filter',
            paragraphs: [
              '寫 `filterTodos(list, mode)`,根據 mode 回傳對應子集:',
              '- `"all"` → 全部',
              '- `"active"` → 未完成(done 為 false)',
              '- `"done"` → 已完成',
              '未知 mode → 回空陣列。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 filterTodos',
            intro: '用 filter。',
            starter: 'function filterTodos(list, mode) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'filterTodos([{id:1,done:false},{id:2,done:true}], "all").length', expected: 2 },
              { call: 'filterTodos([{id:1,done:false},{id:2,done:true}], "active").length', expected: 1 },
              { call: 'filterTodos([{id:1,done:false},{id:2,done:true}], "done").length', expected: 1 },
              { call: 'filterTodos([{id:1,done:false}], "unknown").length', expected: 0 }
            ],
            hints: [
              '`if (mode === "all") return list`',
              '`if (mode === "active") return list.filter(t => !t.done)`',
              '`if (mode === "done") return list.filter(t => t.done)`',
              'default `return []`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「篩選 全部 / 進行中 / 已完成」的核心是?',
            options: [
              { text: 'filter 應用', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「篩選 全部 / 進行中 / 已完成」的觀念?',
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
        id: '14.7', title: '編輯待辦', subtitle: '雙擊修改', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '編輯邏輯', subheading: '更新指定 todo 的 text',
            paragraphs: [
              '寫 `editTodo(list, id, newText)`:更新指定 id 的 todo 的 text。',
              '**不改原陣列**。若 newText 是空字串或只有空白 → **不更新**,回原陣列拷貝(用 `.trim()` 檢查)。'
            ]
          },
          {
            type: 'challenge', label: '自由挑戰', heading: '完成 editTodo',
            intro: '驗證輸入。',
            starter: 'function editTodo(list, id, newText) {\n  // 在這裡寫\n  \n}\n',
            tests: [
              { call: 'editTodo([{id:1,text:"舊",done:false}], 1, "新")[0].text', expected: '新' },
              { call: 'editTodo([{id:1,text:"舊",done:false}], 1, "")[0].text', expected: '舊' },
              { call: 'editTodo([{id:1,text:"舊",done:false}], 1, "   ")[0].text', expected: '舊' },
              { call: 'editTodo([{id:1,text:"舊",done:true}], 1, "新")[0].done', expected: true }
            ],
            hints: [
              '`if (!newText.trim()) return [...list]`',
              '`return list.map(t => t.id === id ? {...t, text: newText.trim()} : t)`'
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「編輯待辦」的核心是?',
            options: [
              { text: '雙擊修改', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「編輯待辦」的觀念?',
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
        id: '14.8', title: '加上動畫', subtitle: 'CSS transition', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: 'CSS transition — 平滑切換', subheading: '不用 JS 也能動',
            paragraphs: [
              '`transition: all 0.2s ease` — 屬性變化時平滑過渡,不是瞬間。',
              '用法:設在元素上,然後改 class、改 style 觸發 — 動畫自動跑。'
            ],
            callout: { emoji: '✨', title: '常用屬性', body: '- `opacity` — 淡入淡出\n- `transform` — translate、scale、rotate(效能好)\n- `background-color`、`color` — 顏色過渡\n- 避免動 `width`、`height`(會 layout,卡)' },
            points: [
              'transition 寫在「靜止狀態」',
              '改 class 觸發',
              '`transform` 跟 `opacity` 效能最好',
              '常見 0.15s ~ 0.3s'
            ]
          },
          {
            type: 'readCode', label: '程式碼閱讀', heading: 'todo 完成的動畫',
            intro: '看 CSS。', fileName: 'style.css',
            code: '.todo {\n  transition: opacity 0.2s, transform 0.2s;\n}\n\n.todo.done {\n  opacity: 0.5;\n  text-decoration: line-through;\n}\n\n.todo.removing {\n  opacity: 0;\n  transform: translateX(20px);\n}\n\n.todo.entering {\n  opacity: 0;\n  transform: translateY(-10px);\n}',
            annotations: [
              { line: 2, text: '在「靜止」狀態指定要過渡哪些屬性。' },
              { line: 5, text: '加 done class → 變半透明 + 刪除線(會過渡)。' },
              { line: 10, text: '刪除前加 removing class,等動畫跑完再真刪。' }
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '什麼屬性做動畫效能最好?',
            options: [
              { text: 'width / height', correct: false, feedback: '會觸發 layout,卡。' },
              { text: 'opacity / transform', correct: true, feedback: '答對!瀏覽器可以用 GPU 加速。' },
              { text: 'background-position', correct: false, feedback: '還行但不如 transform。' },
              { text: 'border', correct: false, feedback: '會 layout。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「加上動畫」的核心是?',
            options: [
              { text: 'CSS transition', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          }
        
        ]
      },
      {
        id: '14.9', title: '部署上線', subtitle: '推到 GitHub Pages', timeMin: 5,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '部署 — 讓全世界看到', subheading: '靜態網站超簡單',
            paragraphs: [
              'Vanilla(沒用框架)的 Todo App 是純靜態檔(HTML + CSS + JS),最簡單的部署方式:',
              '1. 推到 GitHub repo',
              '2. Settings → Pages → 選 main branch',
              '3. 等 1~2 分鐘,拿到 `https://你的帳號.github.io/repo名/`'
            ],
            callout: { emoji: '🚀', title: '其他選擇', body: '- **Netlify** — 拖資料夾就上線,免費 HTTPS\n- **Vercel** — Vue/React/Next.js 友善\n- **Cloudflare Pages** — 免費 CDN 超快' },
            points: [
              '靜態網站部署很簡單',
              'GitHub Pages 完全免費',
              '推 main branch 就更新',
              '可以綁自訂網域'
            ]
          },
          {
            type: 'quiz', label: '確認觀念', heading: '檢查一下',
            question: '部署 vanilla JS Todo App 最簡單的方式?',
            options: [
              { text: '需要租 VPS', correct: false, feedback: '太貴太麻煩。' },
              { text: 'GitHub Pages / Netlify / Vercel 都免費', correct: true, feedback: '答對!靜態網站很簡單。' },
              { text: '不能部署', correct: false, feedback: '當然能。' },
              { text: '要設 Docker', correct: false, feedback: '不用,純前端不用。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「部署上線」的核心是?',
            options: [
              { text: '推到 GitHub Pages', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
            ]
          },
          {
            type: 'quiz', label: '實作判斷', heading: '應用題',
            question: '什麼時候會想到用「部署上線」的觀念?',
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
        id: '14.10', title: '回顧 + 之後可以學什麼', subtitle: '畢業！', timeMin: 6,
        steps: [
          {
            type: 'read', label: '讀一讀', heading: '你已經會的事', subheading: '比一個月前的你強多了',
            paragraphs: [
              '走到這裡,你已經:寫過 JS 基礎、用 DOM 改畫面、發 fetch 打 API、處理非同步、做完一個能用的 App。',
              '**你已經有了「能查文件繼續學新東西」的能力**,而這就是工程師最重要的能力。'
            ],
            callout: { emoji: '🎓', title: '下一步推薦', body: '**前端方向**:React → 看官方教學,做一個 React 版 Todo\n\n**後端方向**:Node.js + Express,做一個 todo API\n\n**全端**:Next.js,前後端一起來\n\n**深化 JS**:讀 You Don\'t Know JS 系列' },
            points: [
              'React / Vue → 框架',
              'TypeScript → 型別系統',
              'Node.js / Express → 後端',
              'Tailwind CSS → 樣式生產力',
              'Git / GitHub → 協作必備'
            ]
          },
          {
            type: 'read', label: '讀一讀', heading: '學習的真相', subheading: '寫程式不是「學完了」,而是「一直在學」',
            paragraphs: [
              '工程師的工作 80% 在**學新東西、查文件、debug**。**沒有人記得住所有 API**,連十年經驗的人都在查。',
              '**重要的是**:看到問題能拆解、看到錯誤能定位、看到 API 文件知道怎麼用。這些你已經有了。'
            ],
            callout: { emoji: '💪', title: '最後一句', body: '不要怕寫醜的程式碼 — 醜的能跑的 > 漂亮但不存在的。**先做出來,再求好**。' }
          },
          {
            type: 'quiz', label: '確認觀念', heading: '畢業考',
            question: '寫程式最重要的能力是?',
            options: [
              { text: '背所有 API', correct: false, feedback: '背不完,也沒必要。' },
              { text: '拆解問題、查文件、debug 的能力', correct: true, feedback: '答對!這些比任何 API 都重要。畢業快樂!' },
              { text: '寫得很漂亮', correct: false, feedback: '能跑 > 漂亮。' },
              { text: '熟悉一個框架', correct: false, feedback: '框架會變,基本功不變。' }
            ]
          },
          {
            type: 'quiz', label: '回顧', heading: '本節重點',
            question: '本節「回顧 + 之後可以學什麼」的核心是?',
            options: [
              { text: '畢業！', correct: true, feedback: '答對!這就是本節重點。' },
              { text: '完全不相關的主題', correct: false, feedback: '不對。' },
              { text: '其他章才會學到的內容', correct: false, feedback: '不對。' },
              { text: '已被淘汰的舊寫法', correct: false, feedback: '不對。' }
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
