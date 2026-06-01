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
      { id: '1.4', title: '印出第一行字', subtitle: 'console.log 你好', timeMin: 4, steps: [] },
      { id: '1.5', title: '計算機模式', subtitle: '算式直接打進去', timeMin: 4, steps: [] },
      { id: '1.6', title: '把 HTML 跟 JS 接起來', subtitle: '<script> 標籤怎麼用', timeMin: 5, steps: [] }
    ]
  },
  {
    id: 2, number: '02', tag: '基礎',
    title: '你的第一段 JS', subtitle: '變數、console、寫個小腳本',
    lessons: [
      { id: '2.1', title: '變數是什麼', subtitle: '給一個名字記住東西', timeMin: 5, steps: [] },
      { id: '2.2', title: 'let、const、var', subtitle: '三兄弟的差別', timeMin: 6, steps: [] },
      { id: '2.3', title: '命名規則', subtitle: '駝峰跟禁忌字', timeMin: 4, steps: [] },
      { id: '2.4', title: '字串跟數字', subtitle: '引號內外的世界', timeMin: 5, steps: [] },
      { id: '2.5', title: 'console 不只 log', subtitle: 'warn、error、table', timeMin: 4, steps: [] },
      { id: '2.6', title: '寫個小腳本', subtitle: '用 prompt 跟使用者要資料', timeMin: 6, steps: [] },
      { id: '2.7', title: '註解', subtitle: '// 跟 /* */', timeMin: 3, steps: [] },
      { id: '2.8', title: '邊寫邊查', subtitle: 'MDN 的正確用法', timeMin: 4, steps: [] },
      { id: '2.9', title: '常見錯誤訊息', subtitle: '看懂紅字', timeMin: 5, steps: [] },
      { id: '2.10', title: '小練習：算 BMI', subtitle: '把學過的串起來', timeMin: 8, steps: [] }
    ]
  },
  {
    id: 3, number: '03', tag: '基礎',
    title: '資料型別與運算', subtitle: '字串、數字、布林、型別轉換',
    lessons: [
      { id: '3.1', title: '七種型別大盤點', subtitle: 'JS 的基本資料型別', timeMin: 5, steps: [] },
      { id: '3.2', title: '字串拼接與模板字串', subtitle: '+ 跟 ${} 的差別', timeMin: 5, steps: [] },
      { id: '3.3', title: '數字的小數陷阱', subtitle: '0.1 + 0.2 為什麼不等於 0.3', timeMin: 4, steps: [] },
      { id: '3.4', title: '布林與真假值', subtitle: 'truthy 跟 falsy', timeMin: 5, steps: [] },
      { id: '3.5', title: 'null vs undefined', subtitle: '兩個「沒有」的差別', timeMin: 4, steps: [] },
      { id: '3.6', title: 'typeof 跟 instanceof', subtitle: '查型別的工具', timeMin: 4, steps: [] },
      { id: '3.7', title: '自動型別轉換', subtitle: 'JS 偷偷在做的事', timeMin: 5, steps: [] },
      { id: '3.8', title: '顯式型別轉換', subtitle: 'Number() String() Boolean()', timeMin: 4, steps: [] },
      { id: '3.9', title: '比較運算子 == vs ===', subtitle: '永遠用三個等號', timeMin: 5, steps: [] },
      { id: '3.10', title: '邏輯運算子', subtitle: '&& || ?? 的差別', timeMin: 5, steps: [] },
      { id: '3.11', title: '三元運算子', subtitle: 'condition ? a : b', timeMin: 3, steps: [] },
      { id: '3.12', title: '練習：寫個型別判斷', subtitle: '把所有運算組合起來', timeMin: 6, steps: [] }
    ]
  },
  {
    id: 4, number: '04', tag: '基礎',
    title: '流程控制', subtitle: 'if、switch、for、while',
    lessons: [
      { id: '4.1', title: 'if / else', subtitle: '做決定的第一步', timeMin: 5, steps: [] },
      { id: '4.2', title: '巢狀 if 跟 early return', subtitle: '不要寫成樓梯', timeMin: 5, steps: [] },
      { id: '4.3', title: 'switch', subtitle: '多選一的優雅寫法', timeMin: 5, steps: [] },
      { id: '4.4', title: 'for 迴圈', subtitle: '重複做事的基本', timeMin: 5, steps: [] },
      { id: '4.5', title: 'while / do-while', subtitle: '不知道要做幾次時', timeMin: 4, steps: [] },
      { id: '4.6', title: 'for...of / for...in', subtitle: '走訪陣列跟物件', timeMin: 5, steps: [] },
      { id: '4.7', title: 'break / continue', subtitle: '跳出迴圈的兩種方式', timeMin: 4, steps: [] },
      { id: '4.8', title: '無限迴圈陷阱', subtitle: '如何不讓瀏覽器當掉', timeMin: 3, steps: [] },
      { id: '4.9', title: '練習：FizzBuzz', subtitle: '面試經典題', timeMin: 6, steps: [] },
      { id: '4.10', title: '練習：印九九乘法表', subtitle: '巢狀迴圈練習', timeMin: 5, steps: [] }
    ]
  },
  {
    id: 5, number: '05', tag: '基礎',
    title: '函式', subtitle: '宣告、參數、回傳、作用域',
    lessons: [
      { id: '5.1', title: '函式宣告', subtitle: 'function 關鍵字', timeMin: 5, steps: [] },
      { id: '5.2', title: '參數跟引數', subtitle: '傳東西進去', timeMin: 4, steps: [] },
      { id: '5.3', title: 'return 回傳值', subtitle: '把結果送回來', timeMin: 5, steps: [] },
      { id: '5.4', title: '預設參數', subtitle: '沒給的時候用什麼', timeMin: 3, steps: [] },
      { id: '5.5', title: '函式運算式', subtitle: '把函式當值存進變數', timeMin: 4, steps: [] },
      { id: '5.6', title: '箭頭函式', subtitle: '=> 的寫法', timeMin: 5, steps: [] },
      { id: '5.7', title: '作用域 scope', subtitle: '變數的活動範圍', timeMin: 6, steps: [] },
      { id: '5.8', title: '提升 hoisting', subtitle: 'JS 偷偷把宣告往前搬', timeMin: 5, steps: [] },
      { id: '5.9', title: '純函式概念', subtitle: '為什麼少用副作用', timeMin: 4, steps: [] },
      { id: '5.10', title: '遞迴入門', subtitle: '函式自己叫自己', timeMin: 6, steps: [] },
      { id: '5.11', title: '高階函式', subtitle: '函式吃函式、回傳函式', timeMin: 6, steps: [] },
      { id: '5.12', title: '練習：寫個小計算機', subtitle: '把函式組合起來', timeMin: 7, steps: [] }
    ]
  },
  {
    id: 6, number: '06', tag: '基礎',
    title: '陣列與物件', subtitle: '結構、常用方法、解構',
    lessons: [
      { id: '6.1', title: '陣列基礎', subtitle: '一串東西', timeMin: 5, steps: [] },
      { id: '6.2', title: 'push / pop / shift / unshift', subtitle: '兩頭進出', timeMin: 5, steps: [] },
      { id: '6.3', title: 'slice vs splice', subtitle: '名字像但很不一樣', timeMin: 5, steps: [] },
      { id: '6.4', title: 'forEach / map / filter / reduce', subtitle: '陣列四天王', timeMin: 8, steps: [] },
      { id: '6.5', title: 'find / some / every', subtitle: '搜尋系列', timeMin: 5, steps: [] },
      { id: '6.6', title: 'sort 的坑', subtitle: '預設是字串排序', timeMin: 4, steps: [] },
      { id: '6.7', title: '物件基礎', subtitle: 'key 跟 value', timeMin: 5, steps: [] },
      { id: '6.8', title: '存取屬性', subtitle: 'dot vs 中括號', timeMin: 4, steps: [] },
      { id: '6.9', title: 'Object.keys / values / entries', subtitle: '走訪物件', timeMin: 5, steps: [] },
      { id: '6.10', title: '解構', subtitle: '一次拆出多個值', timeMin: 6, steps: [] },
      { id: '6.11', title: '展開運算子 ...', subtitle: '攤開來用', timeMin: 5, steps: [] },
      { id: '6.12', title: '深拷貝 vs 淺拷貝', subtitle: '改一個影響另一個的坑', timeMin: 6, steps: [] },
      { id: '6.13', title: 'JSON 基本操作', subtitle: 'stringify / parse', timeMin: 5, steps: [] },
      { id: '6.14', title: '練習：學生成績統計', subtitle: '陣列物件混合應用', timeMin: 8, steps: [] }
    ]
  },
  {
    id: 7, number: '07', tag: '主菜',
    title: 'ES6+ 現代語法', subtitle: '把 JS 寫得短又乾淨',
    lessons: [
      { id: '7.1', title: '為什麼有 ES6', subtitle: '一段語言演進史', timeMin: 4, steps: [] },
      { id: '7.2', title: 'let / const 全面取代 var', subtitle: '為什麼別再用 var', timeMin: 4, steps: [] },
      { id: '7.3', title: '模板字串', subtitle: '反引號跟 ${}', timeMin: 4, steps: [] },
      { id: '7.4', title: '箭頭函式回顧', subtitle: '它的 this 不一樣', timeMin: 5, steps: [] },
      { id: '7.5', title: '預設參數 + 剩餘參數', subtitle: '...args 怎麼用', timeMin: 5, steps: [] },
      { id: '7.6', title: '解構進階', subtitle: '改名、預設值、巢狀', timeMin: 6, steps: [] },
      { id: '7.7', title: 'Optional Chaining ?.', subtitle: '安全存取屬性', timeMin: 4, steps: [] },
      { id: '7.8', title: 'Nullish Coalescing ??', subtitle: '比 || 更精準', timeMin: 4, steps: [] },
      { id: '7.9', title: 'Set / Map', subtitle: '兩個被低估的資料結構', timeMin: 6, steps: [] },
      { id: '7.10', title: 'Symbol 跟 BigInt', subtitle: '兩個少見但重要的型別', timeMin: 5, steps: [] },
      { id: '7.11', title: '練習：用 ES6 重寫舊程式碼', subtitle: '感受差異', timeMin: 8, steps: [] }
    ]
  },
  {
    id: 8, number: '08', tag: '主菜',
    title: 'DOM 與事件', subtitle: '抓元素、改畫面、聽使用者',
    lessons: [
      { id: '8.1', title: 'DOM 是什麼', subtitle: 'HTML 變成 JS 物件', timeMin: 5, steps: [] },
      { id: '8.2', title: 'querySelector', subtitle: '抓元素的萬用工具', timeMin: 4, steps: [] },
      { id: '8.3', title: '改文字、改 HTML', subtitle: 'textContent vs innerHTML', timeMin: 5, steps: [] },
      { id: '8.4', title: '改樣式', subtitle: 'style 跟 classList', timeMin: 5, steps: [] },
      { id: '8.5', title: '建立 / 刪除元素', subtitle: 'createElement / remove', timeMin: 5, steps: [] },
      { id: '8.6', title: 'addEventListener', subtitle: '聽事件', timeMin: 6, steps: [] },
      { id: '8.7', title: '事件物件 event', subtitle: 'event.target 是什麼', timeMin: 5, steps: [] },
      { id: '8.8', title: '事件冒泡跟委派', subtitle: '一個聽眾管全部', timeMin: 6, steps: [] },
      { id: '8.9', title: '表單事件', subtitle: 'input / change / submit', timeMin: 6, steps: [] },
      { id: '8.10', title: '鍵盤跟滑鼠事件', subtitle: 'keydown / click / mousemove', timeMin: 5, steps: [] },
      { id: '8.11', title: '阻止預設行為', subtitle: 'preventDefault', timeMin: 4, steps: [] },
      { id: '8.12', title: 'localStorage 入門', subtitle: '把資料存在瀏覽器', timeMin: 5, steps: [] },
      { id: '8.13', title: '練習：互動式 Todo', subtitle: 'DOM 大練兵', timeMin: 10, steps: [] },
      { id: '8.14', title: '練習：拖曳排序', subtitle: '進階事件處理', timeMin: 8, steps: [] },
      { id: '8.15', title: '練習：顏色選擇器', subtitle: 'input 跟 CSS 變數', timeMin: 6, steps: [] },
      { id: '8.16', title: '練習：簡易繪圖板', subtitle: 'canvas + 滑鼠事件', timeMin: 10, steps: [] }
    ]
  },
  {
    id: 9, number: '09', tag: '主菜',
    title: '非同步 JS', subtitle: 'callback → Promise → async/await',
    lessons: [
      { id: '9.1', title: '同步 vs 非同步', subtitle: '為什麼 JS 要這樣設計', timeMin: 6, steps: [] },
      { id: '9.2', title: 'setTimeout / setInterval', subtitle: '最早的非同步', timeMin: 5, steps: [] },
      { id: '9.3', title: 'callback 模式', subtitle: '把函式當參數傳', timeMin: 5, steps: [] },
      { id: '9.4', title: 'callback 地獄', subtitle: '為什麼要 Promise', timeMin: 5, steps: [] },
      { id: '9.5', title: 'Promise 基礎', subtitle: 'pending / fulfilled / rejected', timeMin: 6, steps: [] },
      { id: '9.6', title: '.then / .catch / .finally', subtitle: 'Promise 鏈', timeMin: 6, steps: [] },
      { id: '9.7', title: 'Promise.all / race / allSettled', subtitle: '同時跑多個', timeMin: 6, steps: [] },
      { id: '9.8', title: 'async / await', subtitle: '把非同步寫得像同步', timeMin: 7, steps: [] },
      { id: '9.9', title: 'try / catch 跟錯誤處理', subtitle: 'await 的錯誤怎麼接', timeMin: 5, steps: [] },
      { id: '9.10', title: '事件迴圈', subtitle: 'macrotask vs microtask', timeMin: 6, steps: [] },
      { id: '9.11', title: '練習：模擬 API 載入', subtitle: '把所有觀念串起來', timeMin: 8, steps: [] },
      { id: '9.12', title: '練習：寫個 sleep', subtitle: '看似簡單的小函式', timeMin: 4, steps: [] }
    ]
  },
  {
    id: 10, number: '10', tag: '主菜',
    title: '跟伺服器對話', subtitle: 'fetch、JSON、API 串接',
    lessons: [
      { id: '10.1', title: 'HTTP 是什麼', subtitle: '請求 / 回應的概念', timeMin: 5, steps: [] },
      { id: '10.2', title: 'fetch 基本用法', subtitle: 'GET 一個 API', timeMin: 6, steps: [] },
      { id: '10.3', title: '處理回傳 JSON', subtitle: 'response.json()', timeMin: 5, steps: [] },
      { id: '10.4', title: 'POST 跟其他方法', subtitle: '送資料給後端', timeMin: 6, steps: [] },
      { id: '10.5', title: 'headers 跟認證', subtitle: 'Authorization 怎麼帶', timeMin: 5, steps: [] },
      { id: '10.6', title: '錯誤處理 fetch', subtitle: 'fetch 不會自動 reject', timeMin: 5, steps: [] },
      { id: '10.7', title: 'CORS 入門', subtitle: '為什麼會被擋', timeMin: 5, steps: [] },
      { id: '10.8', title: 'AbortController', subtitle: '取消請求', timeMin: 4, steps: [] },
      { id: '10.9', title: '練習：抓天氣 API', subtitle: '真實 API 體驗', timeMin: 8, steps: [] },
      { id: '10.10', title: '練習：做個搜尋框', subtitle: 'debounce + fetch', timeMin: 8, steps: [] }
    ]
  },
  {
    id: 11, number: '11', tag: '主菜',
    title: '錯誤與除錯', subtitle: 'try/catch、DevTools、debug 思路',
    lessons: [
      { id: '11.1', title: '錯誤的種類', subtitle: 'SyntaxError / TypeError / ReferenceError', timeMin: 5, steps: [] },
      { id: '11.2', title: 'try / catch / finally', subtitle: '攔下會爆炸的程式碼', timeMin: 5, steps: [] },
      { id: '11.3', title: '丟錯 throw', subtitle: '自己定義錯誤', timeMin: 4, steps: [] },
      { id: '11.4', title: '看懂 stack trace', subtitle: '錯誤從哪裡來', timeMin: 5, steps: [] },
      { id: '11.5', title: 'DevTools breakpoint', subtitle: '停下來看變數', timeMin: 6, steps: [] },
      { id: '11.6', title: '網路面板 Network', subtitle: '看 API 真的有沒有發', timeMin: 5, steps: [] },
      { id: '11.7', title: '除錯思路', subtitle: '二分法、最小重現', timeMin: 5, steps: [] },
      { id: '11.8', title: '練習：修一個壞掉的程式', subtitle: '真實除錯體驗', timeMin: 7, steps: [] }
    ]
  },
  {
    id: 12, number: '12', tag: '進階',
    title: '模組與工具鏈', subtitle: 'import/export、npm、Vite',
    lessons: [
      { id: '12.1', title: '為什麼要模組化', subtitle: '檔案太大會發生什麼事', timeMin: 4, steps: [] },
      { id: '12.2', title: 'import / export 基礎', subtitle: 'named vs default', timeMin: 5, steps: [] },
      { id: '12.3', title: '動態 import', subtitle: '需要才載入', timeMin: 4, steps: [] },
      { id: '12.4', title: 'CommonJS vs ESM', subtitle: '兩種模組系統', timeMin: 5, steps: [] },
      { id: '12.5', title: 'npm 是什麼', subtitle: '裝別人寫的程式碼', timeMin: 5, steps: [] },
      { id: '12.6', title: 'package.json', subtitle: '專案的身分證', timeMin: 5, steps: [] },
      { id: '12.7', title: 'Vite 入門', subtitle: '現代的打包工具', timeMin: 6, steps: [] },
      { id: '12.8', title: '環境變數', subtitle: '.env 怎麼用', timeMin: 4, steps: [] },
      { id: '12.9', title: '部署到 GitHub Pages', subtitle: '上線你的網站', timeMin: 6, steps: [] },
      { id: '12.10', title: '練習：拆檔案重構', subtitle: '把單一檔案拆成模組', timeMin: 8, steps: [] }
    ]
  },
  {
    id: 13, number: '13', tag: '進階',
    title: '進階觀念', subtitle: 'this、原型、閉包、事件迴圈',
    lessons: [
      { id: '13.1', title: 'this 到底是什麼', subtitle: '看 call site，不要背規則', timeMin: 7, steps: [] },
      { id: '13.2', title: 'call / apply / bind', subtitle: '手動指定 this', timeMin: 5, steps: [] },
      { id: '13.3', title: '原型鏈', subtitle: '物件的繼承怎麼運作', timeMin: 7, steps: [] },
      { id: '13.4', title: 'class 語法', subtitle: '其實是原型的糖衣', timeMin: 5, steps: [] },
      { id: '13.5', title: '閉包', subtitle: '函式記住外面的變數', timeMin: 7, steps: [] },
      { id: '13.6', title: '立即執行函式 IIFE', subtitle: '舊時代的模組化', timeMin: 4, steps: [] },
      { id: '13.7', title: '柯里化 currying', subtitle: '函式拆成一個一個吃', timeMin: 5, steps: [] },
      { id: '13.8', title: '事件迴圈深入', subtitle: 'task queue 跟 microtask queue', timeMin: 6, steps: [] }
    ]
  },
  {
    id: 14, number: '14', tag: '結業專案',
    title: '做一個 Todo App', subtitle: '從零到部署上線',
    lessons: [
      { id: '14.1', title: '需求拆解', subtitle: '想清楚要做什麼', timeMin: 4, steps: [] },
      { id: '14.2', title: '版面切版', subtitle: 'HTML + CSS 起手', timeMin: 8, steps: [] },
      { id: '14.3', title: '新增 / 刪除待辦', subtitle: 'DOM 操作', timeMin: 8, steps: [] },
      { id: '14.4', title: '完成 / 復原狀態', subtitle: '點擊切換', timeMin: 6, steps: [] },
      { id: '14.5', title: 'localStorage 儲存', subtitle: '重新整理不會不見', timeMin: 6, steps: [] },
      { id: '14.6', title: '篩選 全部 / 進行中 / 已完成', subtitle: 'filter 應用', timeMin: 6, steps: [] },
      { id: '14.7', title: '編輯待辦', subtitle: '雙擊修改', timeMin: 6, steps: [] },
      { id: '14.8', title: '加上動畫', subtitle: 'CSS transition', timeMin: 5, steps: [] },
      { id: '14.9', title: '部署上線', subtitle: '推到 GitHub Pages', timeMin: 5, steps: [] },
      { id: '14.10', title: '回顧 + 之後可以學什麼', subtitle: '畢業！', timeMin: 6, steps: [] }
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
