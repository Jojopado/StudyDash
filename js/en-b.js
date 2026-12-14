// 第 0 級（打底）：給文法幾乎忘光的人，從詞性、句子骨架到 in/on/at
export const CH_B = [
  // ───────────────────────── b1 詞性 ─────────────────────────
  {
    id: 'b1',
    lv: 0,
    title: '詞性：英文字的八種角色',
    learn: '看懂一個字在句子裡扮演名詞、動詞還是形容詞',
    sections: [
      {
        h: '為什麼要先學詞性？',
        md: `**詞性**就是「這個字在句子裡負責什麼工作」。就像一間公司裡有經理、業務、會計，每個人有自己的位置，英文字也一樣。

多益第五大題（句子填空）每次都有好幾題長這樣：四個選項是同一個字的不同長相，例如 **decide / decision / decisive / decisively**。你不需要知道整句在說什麼，只要看出「空格這個位置要放哪種詞性」就能秒選。

🧠 記法：多益常考的不是「字義」，而是「這個位置該放誰」。

所以這一章是整套文法的地基：後面學的每一章，都會一直用到「名詞」「動詞」「形容詞」「副詞」這幾個詞。`,
      },
      {
        h: '八種詞性一覽表',
        md: `| 詞性 | 白話解釋 | 例子 |
|---|---|---|
| 名詞 | 人、事、物、地方的名字 | manager, office, meeting |
| 代名詞 | 代替名詞，避免一直重複 | he, she, it, they |
| 動詞 | 動作或狀態，句子的心臟 | work, send, is |
| 形容詞 | 描述名詞（什麼樣的） | new, busy, careful |
| 副詞 | 描述動詞、形容詞（怎麼做、多程度） | quickly, very, carefully |
| 介系詞 | 放在名詞前面，說明位置、時間、關係 | in, on, at, for |
| 連接詞 | 把兩個字或兩個句子接起來 | and, but, or, because |
| 冠詞 | 放在名詞前面的小字 | a, an, the |

⚠️ 同一個字可以有不同詞性，例如 **work** 可以是動詞（我工作）也可以是名詞（我的工作），要看它在句子裡的位置。`,
        ex: [
          ['The manager works in a busy office.', '經理在一間忙碌的辦公室工作。'],
          ['She answered the phone quickly.', '她很快地接起電話。'],
          ['I called him, but he was in a meeting.', '我打給他，但他在開會。'],
        ],
      },
      {
        h: '看字尾猜詞性',
        md: `很多字可以從「字尾」看出詞性，這是多益最好用的小技巧：

| 字尾 | 通常是 | 例子 |
|---|---|---|
| -tion, -sion, -ment, -ness, -ity | 名詞 | decision, payment, kindness, ability |
| -er, -or, -ist, -ant | 名詞（人） | manager, director, assistant |
| -ful, -ous, -ive, -able, -al | 形容詞 | careful, famous, active, available, final |
| -ly | 副詞（大部分） | quickly, carefully, finally |
| -ize, -ify, -en | 動詞 | organize, notify, widen |

⚠️ 常錯：-ly 結尾不一定是副詞。**friendly、lovely、costly** 其實是形容詞（下一級會再提醒）。`,
        ex: [
          ['We made a quick decision.', '我們做了一個快速的決定。'],
          ['The assistant is very helpful.', '這位助理非常有幫助。'],
          ['Please read the contract carefully.', '請仔細閱讀合約。'],
        ],
      },
      {
        h: '怎麼判斷空格要放什麼詞性',
        md: `看空格「前後」的字就好，背這幾個位置：

- **a / an / the / my / our ＋ ___** → 名詞（或「形容詞＋名詞」）
- **the ___ ＋名詞** → 形容詞（夾在冠詞和名詞中間）
- **主詞後面、受詞前面** → 動詞
- **be 動詞（is/are）＋ ___** → 常常是形容詞
- **動詞＋受詞 ＋ ___ 句尾**，或 **___ ＋形容詞** → 副詞
- **will / can / to ＋ ___** → 原形動詞

🧠 記法：名詞前面放形容詞，動詞旁邊放副詞。`,
        ex: [
          ['The new system saves time.', '新系統節省時間。（new 夾在 the 和名詞中間 → 形容詞）'],
          ['The company will expand next year.', '公司明年會擴張。（will 後面 → 原形動詞）'],
          ['The report is complete.', '報告完成了。（is 後面 → 形容詞）'],
        ],
      },
      {
        h: '多益實戰：四個選項長得很像怎麼辦',
        md: `多益常出現這種題目：The ___ of the new branch was announced yesterday.（選項：open / opening / opened / openly）

解題三步驟：
- ① 看空格前面：有 The → 後面需要名詞
- ② 看空格後面：of the new branch 是介系詞片語，不是名詞，所以空格自己就要是名詞
- ③ 從選項挑名詞：opening（開幕）→ 答案

🧠 這種題目**不用翻譯整句**，只要看空格左右兩三個字就能解，平均 10 秒一題，省下的時間留給閱讀測驗。

⚠️ 常錯：看到動詞 open 很眼熟就選它。熟悉不代表正確，一定要先判斷位置需要的詞性。`,
        ex: [
          ['The opening of the new branch was announced yesterday.', '新分店開幕的消息昨天公布了。'],
          ['We need a quick answer.', '我們需要一個快速的答覆。（a＋形容詞＋名詞）'],
        ],
      },
    ],
    tips: [
      'the/a/my 後面空格＋後面沒名詞 → 選名詞',
      'the ___ 名詞 → 選形容詞',
      '句尾或形容詞前的空格 → 選 -ly 副詞',
      'will/can/to 後面 → 選原形動詞',
    ],
    practice: [
      { q: 'The ___ starts at 9 a.m.', o: ['discuss', 'discussion', 'discussed', 'discussive'], a: 1,
        e: '空格前是 The，後面是動詞 starts，所以空格是句子的主詞，要放名詞 → discussion。\ndiscuss、discussed 是動詞；discussive 不是常用字，也不是名詞。\n中譯：討論會在早上九點開始。' },
      { q: 'Ms. Lee is a very ___ manager.', o: ['care', 'carefully', 'careful', 'cares'], a: 2,
        e: '空格夾在 a very 和名詞 manager 中間，要放形容詞描述經理 → careful。\ncare、cares 是名詞或動詞；carefully 是副詞，不能直接修飾名詞。\n中譯：李小姐是一位非常細心的經理。' },
      { q: 'Please read the instructions ___.', o: ['carefully', 'careful', 'carefulness', 'care'], a: 0,
        e: '句子已經完整（read＋the instructions），句尾的空格是在說「怎麼讀」，要用副詞 → carefully。\ncareful 是形容詞；carefulness、care 是名詞，放句尾不通。\n中譯：請仔細閱讀說明。' },
      { q: 'The company will ___ its new product next month.', o: ['introduction', 'introductory', 'introduced', 'introduce'], a: 3,
        e: 'will 後面一定接原形動詞 → introduce。\nintroduction 是名詞；introductory 是形容詞；introduced 是過去式，will 後面不能接。\n中譯：公司下個月將推出新產品。' },
      { q: 'She put the files ___ the desk.', o: ['and', 'on', 'quickly', 'the'], a: 1,
        e: '空格後面是名詞 the desk，要說明檔案放在「哪裡」，用介系詞 → on（在……上面）。\nand 是連接詞，前後要接同類的東西；quickly 是副詞，不能接名詞；the the desk 重複冠詞。\n中譯：她把檔案放在桌上。' },
      { q: 'I called the hotel, ___ nobody answered.', o: ['but', 'on', 'very', 'it'], a: 0,
        e: '空格前後都是完整的句子（I called the hotel／nobody answered），要用連接詞接起來，而且意思相反 → but（但是）。\non 是介系詞；very 是副詞；it 是代名詞，都不能連接兩個句子。\n中譯：我打電話給飯店，但沒有人接。' },
      { q: 'Mr. Chen bought ___ umbrella at the station.', o: ['a', 'very', 'an', 'it'], a: 2,
        e: '名詞 umbrella 前面要放冠詞，umbrella 是母音 u 的音開頭，用 an → an umbrella。\na 用在子音開頭；very 是副詞；it 是代名詞，不能放在名詞前面。\n中譯：陳先生在車站買了一把雨傘。' },
      { q: 'The price of the hotel is very ___.', o: ['highly', 'height', 'high', 'heighten'], a: 2,
        e: 'is very 後面要放形容詞描述價格 → high（高的）。\nhighly 是副詞（非常地），不能單獨當 is 的補語；height 是名詞（高度）；heighten 是動詞。\n中譯：這間飯店的價格非常高。' },
    ],
  },

  // ───────────────────────── b2 句子骨架 ─────────────────────────
  {
    id: 'b2',
    lv: 0,
    title: '句子骨架：主詞＋動詞',
    learn: '知道一個完整句子最少要有主詞和一個動詞',
    sections: [
      {
        h: '為什麼骨架這麼重要？',
        md: `中文常常可以省略主詞，例如「吃飽了嗎？」「好累。」但英文**每個完整的句子一定要有主詞和動詞**，少一個就是錯的句子。（唯一的例外是命令句，例如 Please sit down.，主詞 you 省略了。）

多益常考的陷阱是：句子裡已經有一個動詞了，選項卻給你另一個動詞；或句子缺動詞，選項放一堆 -ing、to＋動詞 來騙你。只要你會「找骨架」，這類題目都能很快解決。

- **主詞**：這句話在講「誰」或「什麼東西」
- **動詞**：主詞「做了什麼」或「是什麼狀態」

🧠 記法：先找動詞，再問「是誰在做？」就找到主詞。`,
        ex: [
          ['The printer works.', '印表機可以用。（主詞 The printer＋動詞 works）'],
          ['Our manager is busy.', '我們經理很忙。'],
          ['It is raining.', '正在下雨。（天氣句也要有主詞 It）'],
        ],
      },
      {
        h: '五種基本句型',
        md: `英文句子大部分都是下面五種骨架之一：

| 句型 | 結構 | 例子 |
|---|---|---|
| ① | 主詞＋動詞 | The meeting started. |
| ② | 主詞＋動詞＋補語 | The room is clean. |
| ③ | 主詞＋動詞＋受詞 | She sent the email. |
| ④ | 主詞＋動詞＋受詞＋受詞 | He gave me a file. |
| ⑤ | 主詞＋動詞＋受詞＋補語 | They made him manager. |

- **受詞**：動作的「對象」，被做的那個東西（sent **the email**）
- **補語**：補充說明主詞「是什麼、怎麼樣」，常跟在 is、look、become 後面（is **clean**）

⚠️ 補語是在形容主詞，所以要用形容詞或名詞，**不能用副詞**：The room looks clean.（✓）The room looks cleanly.（✗）`,
        ex: [
          ['The client signed the contract.', '客戶簽了合約。（③ 受詞：the contract）'],
          ['The new menu looks great.', '新菜單看起來很棒。（② 補語：great）'],
          ['She gave the customer a refund.', '她退款給顧客。（④ 兩個受詞）'],
        ],
      },
      {
        h: '一個子句只能有一個主要動詞',
        md: `**子句**就是「一組主詞＋動詞」。一個子句裡，只能有**一個**真正的動詞（叫主要動詞，會隨時態、主詞變化的那個）。像 will、can 這種助動詞是來幫主要動詞的，不算第二個動詞。

如果你看到兩個動作，就一定要用連接詞（and, but, because…）接起來，或把其中一個變成 -ing、to＋動詞 這種「不是主要動詞」的形式。

| 錯誤 | 正確 |
|---|---|
| He check the report sent it. | He checked the report and sent it. |
| The customers being happy. | The customers are happy. |
| I want buy a ticket. | I want to buy a ticket. |

⚠️ 常錯：**-ing 和 to＋動詞 不能自己當主要動詞**。The staff working hard.（✗）缺了真正的動詞，要寫 The staff are working hard. 或 The staff work hard.`,
        ex: [
          ['The manager checked the report and sent it to the team.', '經理檢查了報告，然後寄給團隊。'],
          ['I want to book a room.', '我想訂一間房。（want 是主要動詞，to book 不是）'],
        ],
      },
      {
        h: '多益怎麼考骨架',
        md: `解題步驟：

- ① 先把句子裡的修飾語拿掉（形容詞、介系詞片語 in the office 這類）
- ② 看剩下的有沒有主詞、有沒有動詞
- ③ 缺動詞 → 選「真正的動詞」（有時態、有跟主詞配合的那個）
- ④ 已經有動詞 → 空格不能再放主要動詞

例：Everyone in the sales department ___ the new system.
拿掉 in the sales department，剩 Everyone ___ the new system，缺動詞，而 Everyone 算單數 → likes。

🧠 練習方法：每天讀一兩句多益的長句子，用筆把主詞圈起來、把動詞畫底線，其他的修飾語先不管。練個一兩週，你會發現再長的句子，真正的骨架都只有短短幾個字，閱讀速度也會跟著變快。`,
        ex: [
          ['Everyone in the sales department likes the new system.', '業務部的每個人都喜歡新系統。'],
          ['The boxes on the shelf are heavy.', '架子上的箱子很重。（主詞是 The boxes，不是 the shelf）'],
        ],
      },
      {
        h: '⚠️ 台灣學生常見的骨架錯誤',
        md: `中文的習慣常常讓英文句子「少一塊」：

| 中文直翻（錯） | 正確 | 問題出在哪 |
|---|---|---|
| Very busy today. | I am very busy today. | 少了主詞和動詞 |
| My boss very angry. | My boss is very angry. | 少了動詞 is |
| Is raining. | It is raining. | 少了主詞 It |
| He go to Japan last week. | He went to Japan last week. | 動詞時態錯 |

🧠 寫完一句英文，問自己兩個問題：「誰？」「做什麼／是什麼？」兩個都找得到，句子骨架就完整了。多益的長句子看起來很嚇人，但骨架其實都很短，抓到骨架就看懂一半。`,
      },
    ],
    tips: [
      '句子沒有動詞 → 選有時態的動詞，不選 -ing/to V',
      '句子已有動詞 → 空格不能再選主要動詞',
      'is/look/become 後面 → 選形容詞，不選副詞',
      '先劃掉介系詞片語再找主詞',
    ],
    practice: [
      { q: 'Our office ___ near the train station.', o: ['being', 'to be', 'is', 'been'], a: 2,
        e: '句子有主詞 Our office，但沒有動詞，要選真正的動詞 → is。\nbeing、to be、been 都不能單獨當主要動詞。\n中譯：我們的辦公室在火車站附近。' },
      { q: 'The new manager ___ the staff very well.', o: ['knows', 'knowing', 'to know', 'known'], a: 0,
        e: '句子缺主要動詞，主詞 The new manager 是單數，現在式要加 s → knows。\nknowing、to know、known 都不能自己當主要動詞。\n中譯：新經理很了解員工。' },
      { q: '___ is important to arrive on time.', o: ['Very', 'Always', 'It', 'Too'], a: 2,
        e: '英文句子一定要有主詞，這裡用 It 當形式主詞，真正的主詞是後面的 to arrive on time → It。\nVery、Always、Too 都是副詞，不能當主詞。\n中譯：準時抵達很重要。' },
      { q: 'The customers ___ happy with the service.', o: ['being', 'to be', 'be', 'are'], a: 3,
        e: '句子缺動詞，主詞 The customers 是複數，用 are → are happy。\nbeing、to be 不能當主要動詞；be 是原形，主詞後面不能直接接原形 be。\n中譯：顧客對服務很滿意。' },
      { q: 'She wrote ___ to the client.', o: ['a letter', 'beautiful', 'very', 'written'], a: 0,
        e: 'wrote（寫）後面需要一個受詞說明寫了「什麼」，要放名詞 → a letter。\nbeautiful 是形容詞，不能當受詞；very 是副詞；written 是過去分詞。\n中譯：她寫了一封信給客戶。' },
      { q: 'The meeting room looks ___ now.', o: ['cleanly', 'clean', 'cleans', 'cleanness'], a: 1,
        e: 'look（看起來）後面接補語，描述主詞的狀態，要用形容詞 → clean。\ncleanly 是副詞，不能當補語；cleans 是動詞；cleanness 是名詞，意思不通。\n中譯：會議室現在看起來很乾淨。' },
      { q: 'The manager ___ the report and sent it to the team.', o: ['checking', 'to check', 'check', 'checked'], a: 3,
        e: '主詞 The manager 缺主要動詞，而 and 後面是過去式 sent，前面也要用過去式 → checked。\nchecking、to check 不能當主要動詞；check 是原形，主詞是單數又要配過去式，不對。\n中譯：經理檢查了報告，然後寄給團隊。' },
      { q: 'Everyone in the sales department ___ the new system.', o: ['like', 'likes', 'liking', 'to like'], a: 1,
        e: '拿掉 in the sales department，主詞是 Everyone（算單數），現在式要加 s → likes。\nlike 少了 s；liking、to like 不能當主要動詞。\n中譯：業務部的每個人都喜歡新系統。' },
    ],
  },

  // ───────────────────────── b3 be 動詞 ─────────────────────────
  {
    id: 'b3',
    lv: 0,
    title: 'be 動詞 is/are',
    learn: '會選對 be 動詞的形態和後面接的字',
    sections: [
      {
        h: 'be 動詞是什麼？',
        md: `**be 動詞**就是中文的「是、在、處於某種狀態」，它不是一個動作，而是把主詞和後面的說明「連起來」。

多益常考兩件事：① 主詞單數還是複數，選 is 還是 are；② 時間是現在還是過去，選 is 還是 was。這兩個都是送分題，但很多人因為主詞很長而看錯。

| 主詞 | 現在式 | 過去式 |
|---|---|---|
| I | am | was |
| he / she / it / 單數名詞 | is | was |
| you / we / they / 複數名詞 | are | were |

🧠 記法：過去式只有兩個——單數 was，複數（還有 you）were。

白話一點說：中文裡「他很忙」「檔案在桌上」「她是設計師」，中間那個看不見或看得見的「是、在」，英文都要用 be 動詞補上。中文可以說「他很忙」不加「是」，英文卻不能寫 He very busy，一定要寫 He is very busy。所以只要句子是在「描述狀態、身分、位置」，而不是在做一個動作，就要想到 be 動詞。`,
        ex: [
          ['I am a new employee.', '我是新員工。'],
          ['The files are on your desk.', '檔案在你桌上。'],
          ['We were in Tokyo last week.', '我們上週在東京。'],
        ],
      },
      {
        h: 'be 後面可以接什麼',
        md: `be 動詞後面接的是「說明主詞的東西」，常見三種：

| be ＋ | 意思 | 例子 |
|---|---|---|
| 形容詞 | 主詞怎麼樣 | The shop is busy. |
| 名詞 | 主詞是什麼 | She is a designer. |
| 地點（介系詞片語） | 主詞在哪裡 | Mr. Kim is in his office. |

另外還有兩種之後會學：be＋V-ing（進行式，正在做）、be＋過去分詞（被動，被做）。

⚠️ 最大的錯誤：**be 動詞後面不能直接接原形動詞**。
- I am work here.（✗）→ I work here.（✓）
- We are renew the contract.（✗）→ We renew the contract.（✓）

中文說「我是在這裡工作」，很多人就寫成 I am work，這是台灣學生最常見的錯。`,
        ex: [
          ['The new printer is very fast.', '新印表機很快。（be＋形容詞）'],
          ['Ms. Lopez is our sales manager.', 'Lopez 小姐是我們的業務經理。（be＋名詞）'],
          ['The tickets are at the front desk.', '票在櫃台。（be＋地點）'],
        ],
      },
      {
        h: 'There is / There are',
        md: `要說「某地方**有**某東西」，英文用 **There is / There are**，be 動詞要看**後面**的名詞決定：

- There **is** a message for you.（一則訊息 → is）
- There **are** two messages for you.（兩則訊息 → are）
- There **was** a problem yesterday.（過去 → was）

⚠️ 不要寫 There have two messages.（✗），這是中文「有」直翻的錯誤。

🧠 小提醒：There is/are 句子裡的 There 只是「開頭的佔位子」，不是真正的主詞，真正的主詞藏在 be 動詞後面。所以要決定用 is 還是 are，一定要往後看那個名詞是一個還是很多個。`,
        ex: [
          ['There is a meeting at 3 p.m.', '下午三點有一場會議。'],
          ['There are ten people in the lobby.', '大廳裡有十個人。'],
        ],
      },
      {
        h: '用時間字判斷現在或過去',
        md: `題目裡常常有時間字，看到就能決定用現在還是過去：

| 現在 → am/is/are | 過去 → was/were |
|---|---|
| now, today, these days | yesterday, last week, ago, in 2020 |

疑問句把 be 動詞搬到最前面就好：
- Mr. Wang is in his office. → **Is** Mr. Wang in his office?
- They were late. → **Were** they late?

否定句在 be 後面加 not：is not（isn't）、are not（aren't）、was not（wasn't）。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| He very busy today. | He is very busy today. | 中文「他很忙」沒有「是」，英文一定要補 be |
| I am agree with you. | I agree with you. | agree 已經是動詞，不需要 be |
| The price are high. | The price is high. | 主詞 price 是單數，用 is |
| They was in the office. | They were in the office. | 複數主詞的過去式是 were |

🧠 寫完句子檢查一下：有沒有「同時」出現 be 和一般動詞？有的話通常要刪掉 be。`,
        ex: [
          ['My coworkers were at a conference yesterday.', '我的同事們昨天在參加研討會。'],
          ['Is the restaurant open now?', '餐廳現在有開嗎？'],
          ['The tickets are not expensive.', '票不貴。'],
        ],
      },
      {
        h: '⚠️ 主詞很長時的陷阱',
        md: `多益很少考 I am 這種短句，而是把主詞拉得很長，讓你看錯單複數：

- The **list** of new employees **is** on the board.（主詞是 list，單數）
- The **boxes** in the storage room **are** heavy.（主詞是 boxes，複數）

🧠 解法：把 of ___、in ___ 這種介系詞片語先劃掉，剩下的第一個名詞才是真正的主詞。

另外要注意：**everyone、each、the team、the company** 雖然感覺是很多人，但文法上算單數，用 is/was。`,
        ex: [
          ['The list of new employees is on the board.', '新員工名單在公告欄上。'],
          ['Each room is clean and quiet.', '每間房間都乾淨又安靜。'],
        ],
      },
    ],
    tips: [
      '主詞複數或 you → are/were；單數 → is/was',
      'There is/are 看後面名詞的單複數',
      'yesterday、last、ago → was/were',
      'be＋原形動詞一定錯，刪掉 be',
    ],
    practice: [
      { q: 'The files ___ on your desk.', o: ['is', 'are', 'am', 'be'], a: 1,
        e: '主詞 The files 是複數（有 s），be 動詞用 are。\nis 用於單數；am 只配 I；be 是原形，不能直接跟在主詞後面。\n中譯：檔案在你桌上。' },
      { q: 'I ___ in Tokyo on business last week.', o: ['am', 'were', 'is', 'was'], a: 3,
        e: '有 last week（上週），要用過去式；主詞是 I → was。\nam 是現在式；were 不配 I；is 是現在式而且不配 I。\n中譯：我上週去東京出差。' },
      { q: 'The new printer ___ very fast.', o: ['is', 'are', 'be', 'does'], a: 0,
        e: '主詞 The new printer 是單數，後面接形容詞 fast，用 be 動詞 is。\nare 用於複數；be 是原形；does 後面不能直接接形容詞。\n中譯：新印表機非常快。' },
      { q: 'My coworkers ___ at a conference yesterday.', o: ['was', 'are', 'were', 'is'], a: 2,
        e: '有 yesterday 要用過去式；主詞 My coworkers 是複數 → were。\nwas 用於單數；are、is 是現在式。\n中譯：我的同事們昨天在參加研討會。' },
      { q: 'We ___ the contract every year.', o: ['are renew', 'is renew', 'renew', 'be renew'], a: 2,
        e: 'renew（續約）本身就是動詞，be 動詞後面不能直接接原形動詞，所以直接用 renew。\nare renew、is renew、be renew 都是 be＋原形動詞的錯誤寫法。\n中譯：我們每年都續約。' },
      { q: '___ Mr. Wang in his office now?', o: ['Is', 'Are', 'Does', 'Was'], a: 0,
        e: 'be 動詞的疑問句把 be 放句首；主詞 Mr. Wang 單數，而且有 now → Is。\nAre 用於複數；Does 後面要接原形動詞，不能接 in his office；Was 是過去式，和 now 矛盾。\n中譯：王先生現在在辦公室嗎？' },
      { q: 'The concert tickets ___ not expensive.', o: ['was', 'am', 'is', 'are'], a: 3,
        e: '主詞 The concert tickets 是複數，用 are。\nwas、is 用於單數；am 只配 I。\n中譯：演唱會的票不貴。' },
      { q: 'There ___ two messages for you at the front desk.', o: ['is', 'are', 'be', 'has'], a: 1,
        e: 'There is/are 要看後面的名詞，two messages 是複數 → are。\nis 用於單數；be 是原形；There has 不是正確的「有」的說法。\n中譯：櫃台有兩則給你的留言。' },
    ],
  },

  // ───────────────────────── b4 一般動詞 ─────────────────────────
  {
    id: 'b4',
    lv: 0,
    title: '一般動詞：加 s 和過去式',
    learn: '會在第三人稱單數加 s/es，會寫過去式',
    sections: [
      {
        h: '一般動詞 vs. be 動詞',
        md: `除了 am/is/are 以外，表示「動作」的動詞都叫**一般動詞**，例如 work、send、buy、call。

多益最愛考的就是「主詞和動詞有沒有配好」（叫**主詞動詞一致**）。只要記住一條規則就能拿分：

🧠 **現在式，主詞是「他、她、它、一個人、一個東西」時，動詞要加 s。**

這種主詞叫**第三人稱單數**：he、she、it、Mr. Chen、the company、the printer、everyone 都算。

| 主詞 | 現在式 |
|---|---|
| I / you / we / they / 複數名詞 | work |
| he / she / it / 單數名詞 | works |

為什麼英文要這麼麻煩，替「他、她、它」加 s？其實這是英文的老規矩，不用懂原因，只要養成習慣：看到主詞是一個人或一個東西，動詞尾巴就要長出一個 s。很多人說英文時常常忘記，寫的時候一定要回頭檢查。多益會故意把主詞和動詞隔很遠，就是在測你會不會忘記這個 s。`,
        ex: [
          ['She goes to work by bus every day.', '她每天搭公車上班。'],
          ['The store opens at 10 a.m.', '這家店早上十點開門。'],
          ['My colleagues work in Taipei.', '我的同事們在台北工作。'],
        ],
      },
      {
        h: '加 s 還是加 es？',
        md: `| 規則 | 例子 |
|---|---|
| 一般直接加 s | work → works, call → calls |
| 字尾 s, sh, ch, x, o → 加 es | fix → fixes, watch → watches, go → goes |
| 子音＋y → 去 y 加 ies | study → studies, carry → carries |
| 母音＋y → 直接加 s | play → plays, pay → pays |
| 特殊 | have → has |

⚠️ 常錯：主詞後面有 can、will、does、did 的時候，動詞**回到原形**，不加 s。She can speak English.（✓）She can speaks English.（✗）`,
        ex: [
          ['Our IT team fixes the servers every Monday.', '我們的 IT 團隊每週一修伺服器。'],
          ['He has a meeting at noon.', '他中午有一個會議。'],
          ['The assistant carries the documents to the office.', '助理把文件搬到辦公室。'],
        ],
      },
      {
        h: '過去式：規則變化 -ed',
        md: `過去發生的事用**過去式**，好消息是：過去式**不管主詞是誰都一樣**，不用加 s。

| 規則 | 例子 |
|---|---|
| 一般加 ed | work → worked, call → called |
| 字尾 e → 加 d | hire → hired, close → closed |
| 子音＋y → 去 y 加 ied | study → studied, carry → carried |
| 短母音＋單一子音 → 重複字尾再加 ed | stop → stopped, plan → planned |

看到 **yesterday、last ___、___ ago、in 2019** 就是過去式的訊號。

🧠 好消息：過去式不用管主詞是誰。不管是我、你、他、他們，過去式都長一樣，例如 I worked、She worked、They worked。所以遇到過去的時間字，只要專心把動詞變對就好，不用再煩惱加不加 s。`,
        ex: [
          ['Last month, we hired a new engineer.', '上個月我們僱用了一位新工程師。'],
          ['Mr. Lopez booked the meeting room yesterday.', 'Lopez 先生昨天預約了會議室。'],
          ['The company planned a big event.', '公司規劃了一場大型活動。'],
        ],
      },
      {
        h: '常見不規則動詞表',
        md: `有些動詞的過去式不是加 ed，只能背。下面是多益最常出現的：

| 原形 | 過去式 | 意思 |
|---|---|---|
| go | went | 去 |
| send | sent | 寄送 |
| buy | bought | 買 |
| bring | brought | 帶來 |
| make | made | 做 |
| take | took | 拿、搭 |
| give | gave | 給 |
| get | got | 得到 |
| meet | met | 見面 |
| leave | left | 離開 |
| pay | paid | 付款 |
| tell | told | 告訴 |
| speak | spoke | 說 |
| write | wrote | 寫 |
| see | saw | 看到 |
| have | had | 有 |
| put / cost / cut | put / cost / cut | 不變 |

⚠️ 常錯：sended、buyed、bringed 都不存在，這些是多益常見的假選項。`,
        ex: [
          ['I sent the report to my boss yesterday.', '我昨天把報告寄給老闆了。'],
          ['The courier brought the package this morning.', '快遞今天早上把包裹送來了。'],
          ['We met the client at the airport.', '我們在機場和客戶見面。'],
        ],
      },
      {
        h: '多益怎麼設陷阱',
        md: `多益很少直接問「go 的過去式是什麼」，而是把線索藏在句子裡：

- **主詞離動詞很遠**：The manager of the two stores ___ every morning. → 主詞是 manager（單數）→ checks
- **時間字藏在句首或句尾**：Last Friday, Ms. Gomez ___ the client. → 過去式 met
- **假選項**：sended、buyed、payed 這些看起來像過去式，其實不存在（pay 的過去式是 paid）

⚠️ 常錯：看到 every day 就以為一定要加 s。要先看主詞：**They** work every day.（複數，不加 s）

🧠 解題順序：先看時間（現在或過去）→ 再看主詞（單數或複數）→ 最後確認拼法。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| She work in a bank. | She works in a bank. | 主詞是她（單數），現在式要加 s |
| He can speaks English. | He can speak English. | can 後面一律用原形 |
| I buyed a new phone. | I bought a new phone. | buy 是不規則動詞 |
| Yesterday I go to the office. | Yesterday I went to the office. | 有 yesterday 要用過去式 |

🧠 中文的動詞不管誰做、什麼時候做都長一樣，所以台灣人最容易忘記「加 s」和「改過去式」這兩件事。`,
        ex: [
          ['The manager of the two stores checks the sales every morning.', '兩家店的經理每天早上檢查營業額。'],
          ['Last Friday, Ms. Gomez met the client.', '上週五 Gomez 小姐和客戶見了面。'],
        ],
      },
    ],
    tips: [
      '單數主詞＋現在式 → 選加 s 的動詞',
      'yesterday、last、ago → 選過去式',
      'sended、buyed、bringed 這種一定是錯的',
      'can/will/does/did 後面 → 原形不加 s',
    ],
    practice: [
      { q: 'She ___ to work by bus every day.', o: ['go', 'going', 'goes', 'gone'], a: 2,
        e: 'every day 表示習慣，用現在式；主詞 She 是第三人稱單數，go 字尾是 o 要加 es → goes。\ngo 少了 es；going、gone 不能單獨當主要動詞。\n中譯：她每天搭公車上班。' },
      { q: 'Mr. Lopez ___ the meeting room yesterday.', o: ['booked', 'book', 'books', 'booking'], a: 0,
        e: '有 yesterday，要用過去式 → booked。\nbook、books 是現在式；booking 不能單獨當主要動詞。\n中譯：Lopez 先生昨天預約了會議室。' },
      { q: 'Our store usually ___ at 10 a.m.', o: ['open', 'opens', 'opening', 'to open'], a: 1,
        e: 'usually 表示習慣，用現在式；主詞 Our store 是單數 → opens。\nopen 少了 s；opening、to open 不能當主要動詞。\n中譯：我們的店通常早上十點開門。' },
      { q: 'Last month, we ___ a new sales assistant.', o: ['hire', 'hires', 'hiring', 'hired'], a: 3,
        e: '有 Last month，要用過去式；hire 字尾是 e，加 d → hired。\nhire、hires 是現在式；hiring 不能當主要動詞。\n中譯：上個月我們僱用了一位新的業務助理。' },
      { q: 'I ___ the report to my boss yesterday.', o: ['send', 'sended', 'sent', 'sends'], a: 2,
        e: 'yesterday 要用過去式，send 是不規則動詞，過去式是 sent。\nsend、sends 是現在式；sended 這個字不存在。\n中譯：我昨天把報告寄給老闆了。' },
      { q: 'The courier ___ the package this morning.', o: ['bringed', 'brought', 'bring', 'bringing'], a: 1,
        e: 'this morning 在這裡指今天早上已經發生的事，用過去式；bring 是不規則動詞，過去式是 brought。\nbringed 不存在；bring 是原形，主詞單數也不對；bringing 不能當主要動詞。\n中譯：快遞今天早上把包裹送來了。' },
      { q: 'My manager ___ English and Japanese.', o: ['speaks', 'speak', 'speaking', 'to speak'], a: 0,
        e: '主詞 My manager 是第三人稱單數，現在式要加 s → speaks。\nspeak 少了 s；speaking、to speak 不能當主要動詞。\n中譯：我的經理會說英文和日文。' },
      { q: 'Our IT team ___ the servers every Monday.', o: ['fix', 'fixs', 'fixes', 'fixing'], a: 2,
        e: 'every Monday 是習慣，用現在式；主詞 Our IT team 當一個單位看是單數，fix 字尾是 x，要加 es → fixes。\nfix 少了 es；fixs 拼錯；fixing 不能當主要動詞。\n中譯：我們的 IT 團隊每週一維修伺服器。' },
    ],
  },

  // ───────────────────────── b5 名詞 ─────────────────────────
  {
    id: 'b5',
    lv: 0,
    title: '名詞：單複數與可數不可數',
    learn: '會變複數，分得出 information 這類不可數名詞',
    sections: [
      {
        h: '名詞為什麼要分單複數？',
        md: `中文說「一本書、三本書」，「書」本身不會變。但英文的名詞會因為數量改變長相：one **book**、three **books**。

多益常考兩種題型：
- ① 前面有 a、one → 用單數；有 two、many、several、these → 用複數
- ② **不可數名詞**（數不出來的東西）不能加 s、不能加 a，這是多益最愛的陷阱

| 單數 → 複數規則 | 例子 |
|---|---|
| 一般加 s | report → reports |
| 字尾 s, x, sh, ch → 加 es | branch → branches, box → boxes |
| 子音＋y → 去 y 加 ies | company → companies |
| 字尾 f / fe → ves | shelf → shelves, life → lives |

白話一點說：英文很在意「到底有幾個」。中文說「我買了書」，你不知道是一本還是很多本；英文一定要講清楚，是 a book 還是 books。所以每次寫到名詞，都要停一下問自己：這是一個，還是很多個？還是根本數不出來？這個習慣養成之後，名詞題就很少會錯。`,
        ex: [
          ['We need three chairs for the meeting.', '我們開會需要三張椅子。'],
          ['The company has five branches in Asia.', '公司在亞洲有五間分公司。'],
          ['Several companies sent proposals.', '有好幾家公司寄來了提案。'],
        ],
      },
      {
        h: '不規則複數',
        md: `有些名詞的複數要另外背：

| 單數 | 複數 |
|---|---|
| man / woman | men / women |
| person | people |
| child | children |
| foot / tooth | feet / teeth |
| mouse | mice |

⚠️ 常錯：people 本身就是複數，不要寫 peoples（除非指「多個民族」）；womens、childrens 都是錯的。`,
        ex: [
          ['Two women are waiting in the lobby.', '兩位女士正在大廳等候。'],
          ['Many people attended the seminar.', '很多人參加了研討會。'],
        ],
      },
      {
        h: '可數 vs. 不可數',
        md: `**可數名詞**：可以一個一個數，例如 a desk、two desks。
**不可數名詞**：當成一整團、一種概念，不能一個一個數。

多益常見的不可數名詞（一定要背！）：

| 不可數名詞 | 中文 | 容易誤會的原因 |
|---|---|---|
| information | 資訊 | 中文會說「很多資訊」 |
| equipment | 設備 | 一台一台好像能數 |
| advice | 建議 | 中文說「一個建議」 |
| furniture | 家具 | 一張一張好像能數 |
| luggage / baggage | 行李 | 一件一件好像能數 |
| money | 錢 | 錢幣能數，但 money 不行 |
| news | 新聞、消息 | 有 s 但是單數不可數 |
| feedback | 回饋意見 | |
| work | 工作（工作量） | job 才是可數 |

不可數名詞規則：
- 不能加 s：informations（✗）
- 不能加 a/an：an advice（✗）
- 動詞用單數：The information **is** useful.
- 要數的時候用單位：**a piece of** advice、**two pieces of** furniture

🧠 小技巧：不可數名詞大多是「一整類東西的總稱」或「看不見摸不著的概念」。例如家具是桌子、椅子、櫃子的總稱，設備是各種機器的總稱，建議和資訊則是摸不到的想法。遇到不確定的字，先想想它是不是總稱或概念。`,
        ex: [
          ['Could you give me some information about the hotel?', '可以給我一些關於飯店的資訊嗎？'],
          ['My manager gave me some good advice.', '我的經理給了我一些好建議。'],
          ['The office bought new furniture.', '辦公室買了新家具。'],
        ],
      },
      {
        h: '數量詞配對',
        md: `| 只配可數（複數） | 只配不可數 | 兩種都可以 |
|---|---|---|
| many, few, a few, several, a number of | much, little, a little, an amount of | some, any, a lot of, plenty of |

- How **many** bags do you have?（bags 可數）
- How **much** luggage do you have?（luggage 不可數）

⚠️ 常錯：many equipment（✗）→ much equipment / a lot of equipment（✓）`,
        ex: [
          ['How much luggage do you have?', '你有多少行李？'],
          ['We received a few complaints.', '我們收到了幾則抱怨。'],
          ['There is a little money left in the budget.', '預算裡還剩一點錢。'],
        ],
      },
      {
        h: '⚠️ 多益常見的名詞陷阱',
        md: `- **不可數名詞配單數動詞**：The equipment **is** new.（不是 are）
- **news 看起來是複數，其實是不可數**：The news **is** good.
- **every / each 後面接單數名詞**：every employee（✓）every employees（✗）
- **one of the ＋複數名詞**：one of the **managers**（從很多經理中挑一個，所以 managers 要複數）

🧠 遇到名詞題，先看前面的字（a、many、much、one of the、every），它會直接告訴你答案要單數、複數還是不可數。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| I have many homeworks. | I have a lot of homework. | homework 是不可數名詞 |
| She gave me an advice. | She gave me some advice. | advice 不可數，不能加 an |
| We have three new staffs. | We have three new staff members. | staff 是「全體員工」，要講幾個人就說 staff members |
| The informations are useful. | The information is useful. | 不加 s，動詞也用單數 |

🧠 中文的「很多資訊、一個建議」聽起來很自然，但這些字在英文裡是數不出來的，背起來就不會被騙。`,
        ex: [
          ['The equipment in this lab is new.', '這間實驗室的設備是新的。'],
          ['One of the managers is on vacation.', '其中一位經理在休假。'],
          ['Every employee needs an ID card.', '每位員工都需要一張識別證。'],
        ],
      },
    ],
    tips: [
      'information/advice/equipment → 不加 s、不加 a',
      'many/few/several 後面 → 選複數名詞',
      'much/little 後面 → 選不可數名詞',
      'a/one/each 後面 → 選單數名詞',
    ],
    practice: [
      { q: 'Could you give me some ___ about the hotel?', o: ['informations', 'information', 'an information', 'informationes'], a: 1,
        e: 'information（資訊）是不可數名詞，不能加 s 也不能加 an → information。\ninformations、informationes 都錯在加了複數字尾；an information 錯在加了 an。\n中譯：可以給我一些關於飯店的資訊嗎？' },
      { q: 'We need three ___ for the meeting.', o: ['chair', 'a chairs', 'chaires', 'chairs'], a: 3,
        e: 'three（三）後面要接複數名詞，chair 直接加 s → chairs。\nchair 是單數；a chairs 單複數混用；chaires 拼錯。\n中譯：我們開會需要三張椅子。' },
      { q: 'The office has new ___.', o: ['furnitures', 'a furniture', 'furniture', 'many furnitures'], a: 2,
        e: 'furniture（家具）是不可數名詞，不加 s、不加 a → furniture。\n其他三個選項都把 furniture 當成可數名詞，全部錯。\n中譯：辦公室有新家具。' },
      { q: 'My manager gave me some good ___.', o: ['advice', 'advices', 'an advice', 'advicees'], a: 0,
        e: 'advice（建議）是不可數名詞，前面有 some，直接用 advice。\nadvices、advicees 加了複數字尾；an advice 加了 an，都錯。\n中譯：我的經理給了我一些好建議。' },
      { q: 'Two ___ are waiting in the lobby.', o: ['womans', 'woman', 'women', 'womens'], a: 2,
        e: 'Two 後面要複數，woman 的複數是不規則的 women。\nwomans、womens 是錯誤拼法；woman 是單數。\n中譯：兩位女士正在大廳等候。' },
      { q: 'How ___ luggage do you have?', o: ['many', 'much', 'a', 'few'], a: 1,
        e: 'luggage（行李）是不可數名詞，問「多少」要用 How much。\nmany、few 只配可數名詞；How a 不是正確用法。\n中譯：你有多少行李？' },
      { q: 'The company has three ___ in Asia.', o: ['branch', 'branchs', 'branches', 'branch\'s'], a: 2,
        e: 'three 後面要複數；branch 字尾是 ch，要加 es → branches。\nbranch 是單數；branchs 拼錯；branch\'s 是所有格（……的），不是複數。\n中譯：公司在亞洲有三間分公司。' },
      { q: 'Please bring ___ equipment to the training room.', o: ['an', 'many', 'a few', 'your'], a: 3,
        e: 'equipment（設備）是不可數名詞，前面可以放所有格 your → your equipment。\nan 不能接不可數名詞；many、a few 只能接可數的複數名詞。\n中譯：請把你的設備帶到訓練室。' },
    ],
  },

  // ───────────────────────── b6 冠詞 ─────────────────────────
  {
    id: 'b6',
    lv: 0,
    title: '冠詞 a/an/the',
    learn: '會選 a 或 an，知道什麼時候用 the、什麼時候不加',
    sections: [
      {
        h: '冠詞是什麼？',
        md: `**冠詞**是戴在名詞頭上的小帽子，只有三個：**a、an、the**。中文沒有冠詞，所以台灣人最常忘記加，或亂加。

多益會考：
- a 還是 an（看發音）
- 第一次提到用 a，再提到用 the
- 最高級（最好的）前面要用 the
- 不可數名詞不能用 a/an

| 冠詞 | 意思 | 用在 |
|---|---|---|
| a / an | 「一個」，隨便一個、不特定 | 單數可數名詞 |
| the | 「那個」，大家都知道是哪一個 | 單數、複數、不可數都可以 |

白話一點說：a 就像中文的「一個」，the 就像中文的「那個」。中文常常兩個都不說，例如「我買了筆電，筆電很輕」，但英文一定要說成「我買了一台筆電，那台筆電很輕」。所以英文裡只要出現一個「單數、可以數」的名詞，前面幾乎都要戴一頂帽子，不能讓它光著頭出門。`,
        ex: [
          ['I bought a laptop. The laptop is very light.', '我買了一台筆電。那台筆電很輕。'],
          ['She is an engineer.', '她是一位工程師。'],
        ],
      },
      {
        h: 'a 還是 an？看「發音」不看字母',
        md: `- 後面的字是**子音的音**開頭 → **a**
- 後面的字是**母音的音**（a e i o u 的音）開頭 → **an**

| 用 a | 用 an |
|---|---|
| a book, a manager | an apple, an email |
| a university（音 you，是子音） | an hour（h 不發音，音 our） |
| a uniform, a European company | an honest person, an MBA（音 em） |

⚠️ 常錯：a hour（✗）、an university（✗）。一定要用「唸出來的第一個音」判斷。`,
        ex: [
          ['He works at a university in Boston.', '他在波士頓的一所大學工作。'],
          ['The meeting lasted an hour.', '會議持續了一個小時。'],
          ['Mr. Tanaka is an honest person.', '田中先生是個誠實的人。'],
        ],
      },
      {
        h: '什麼時候用 the',
        md: `| 情況 | 例子 |
|---|---|
| 前面已經提過的東西 | I got an email. The email was from HR. |
| 說話雙方都知道是哪一個 | Please close the door. |
| 世界上只有一個 | the sun, the internet |
| 最高級、序數（第一、第二） | the best hotel, the first floor |
| 後面有說明限定是哪個 | the report on your desk |

🧠 記法：the ＝「你知道我說的是哪一個」。`,
        ex: [
          ['The sun rises in the east.', '太陽從東方升起。'],
          ['This is the best hotel in the city.', '這是城裡最好的飯店。'],
          ['The report on your desk is mine.', '你桌上的那份報告是我的。'],
        ],
      },
      {
        h: '不加冠詞的情況',
        md: `- 三餐：have **lunch**、eat **breakfast**（不說 have a lunch）
- 交通方式：by **car**、by **train**、by **email**
- 泛指一整類的複數或不可數名詞：**Computers** are useful. / **Money** is important.
- 人名、城市、國家：**Tokyo**、**Mr. Smith**（少數例外如 the United States）
- 前面已經有 my、your、this、some 等字：my the car（✗）

⚠️ 常錯：單數可數名詞**不能光禿禿出現**。I am engineer.（✗）→ I am an engineer.（✓）

🧠 小提醒：泛指「這一整類東西」的時候，英文常用不加冠詞的複數，例如「顧客喜歡快速的服務」說 Customers like fast service。如果加了 the，變成 The customers，意思就變成「那些（特定的）顧客」，意思不一樣了。`,
        ex: [
          ['We usually have lunch at noon.', '我們通常中午吃午餐。'],
          ['I sent the file by email.', '我用 email 寄了檔案。'],
          ['Customers like fast service.', '顧客喜歡快速的服務。'],
        ],
      },
      {
        h: '冠詞速判流程',
        md: `看到名詞前面有空格，照這個順序判斷：

- ① 是**不可數名詞**或**複數**？→ 不能用 a/an，只能用 the 或不加
- ② 是**單數可數名詞**？→ 一定要有 a/an/the 或 my、this 這類字
- ③ 是第一次提到、隨便一個？→ a/an（再看發音決定 a 或 an）
- ④ 是說話雙方都知道的那一個、最高級、只有一個？→ the

⚠️ 常錯：中文說「我是學生」，很多人寫 I am student.（✗）英文單數可數名詞不能光禿禿出現，要寫 I am **a** student.

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| He is good manager. | He is a good manager. | 單數可數名詞前要有冠詞 |
| I waited for a hour. | I waited for an hour. | hour 的 h 不發音，用 an |
| She is best student in class. | She is the best student in class. | 最高級前要用 the |
| We had a dinner at seven. | We had dinner at seven. | 三餐一般不加冠詞 |

🧠 判斷 a 或 an 時，把那個字唸出來聽第一個音，不要只看字母。`,
        ex: [
          ['I am a student at a university in Taichung.', '我是台中一所大學的學生。'],
          ['The information you sent was useful.', '你寄來的資訊很有用。（不可數，用 the 限定）'],
        ],
      },
    ],
    tips: [
      '看第一個「音」：母音音 → an，子音音 → a',
      'best/most/first 前面 → 選 the',
      '單數可數名詞前一定要有冠詞或 my 之類',
      '三餐、by＋交通工具 → 不加冠詞',
    ],
    practice: [
      { q: 'She is ___ engineer at a car company.', o: ['a', 'an', 'some', 'much'], a: 1,
        e: 'engineer 第一個音是母音 e，單數可數名詞前用 an。\na 用在子音開頭；some、much 不能放在單數可數名詞前面。\n中譯：她是一家汽車公司的工程師。' },
      { q: 'He works at ___ university in Boston.', o: ['a', 'an', 'much', 'many'], a: 0,
        e: 'university 雖然字母是 u，但唸起來是 you（子音的音），所以用 a。\nan 用在母音的音前面；much、many 不能接單數名詞。\n中譯：他在波士頓的一所大學工作。' },
      { q: '___ sun rises in the east.', o: ['A', 'An', 'Some', 'The'], a: 3,
        e: '太陽世界上只有一個，大家都知道是哪個，用 The。\nA、An 是「隨便一個」；Some 不能接獨一無二的東西。\n中譯：太陽從東方升起。' },
      { q: 'I bought a laptop last week. ___ laptop is very light.', o: ['A', 'The', 'An', 'Some'], a: 1,
        e: '前一句已經提過 a laptop，再提到同一台就用 The。\nA、An 表示另一台不特定的筆電；Some 不能接單數可數名詞。\n中譯：我上週買了一台筆電。那台筆電很輕。' },
      { q: 'We usually have ___ at noon.', o: ['lunch', 'a lunch', 'an lunch', 'lunches'], a: 0,
        e: '三餐（breakfast、lunch、dinner）一般不加冠詞，說 have lunch。\na lunch 不自然；an lunch 冠詞也錯；lunches 複數不符合「吃午餐」的意思。\n中譯：我們通常中午吃午餐。' },
      { q: 'Mr. Tanaka is ___ honest person.', o: ['a', 'some', 'an', 'many'], a: 2,
        e: 'honest 的 h 不發音，第一個音是母音 o，所以用 an。\na 用在子音的音前面；some、many 不能接單數名詞 person。\n中譯：田中先生是個誠實的人。' },
      { q: 'This is ___ best hotel in the city.', o: ['a', 'an', 'the', 'much'], a: 2,
        e: 'best（最好的）是最高級，前面要用 the。\na、an 不能放在最高級前面；much 不能修飾名詞片語 best hotel。\n中譯：這是城裡最好的飯店。' },
      { q: 'Please send me ___ copy of the contract.', o: ['a', 'an', 'much', 'few'], a: 0,
        e: 'copy 是子音 c 開頭的單數可數名詞，用 a。\nan 用在母音的音前面；much 接不可數名詞；few 接複數名詞。\n中譯：請寄給我一份合約副本。' },
    ],
  },

  // ───────────────────────── b7 代名詞 ─────────────────────────
  {
    id: 'b7',
    lv: 0,
    title: '代名詞的五種形態',
    learn: '會依位置選主格、受格、所有格和反身代名詞',
    sections: [
      {
        h: '代名詞為什麼要變來變去？',
        md: `**代名詞**是用來代替名詞的字，例如不要一直說「陳經理、陳經理」，改說「他」。

中文的「他」不管在哪裡都是「他」，但英文的「他」會因為位置不同變成 he、him、his、himself。多益第五大題幾乎**每次考試都有 1～2 題**是四個選項都是同一個代名詞的不同形態，只要看位置就能答對。

### 五種形態總表

| 主格 | 受格 | 所有格 | 所有格代名詞 | 反身代名詞 |
|---|---|---|---|---|
| I | me | my | mine | myself |
| you | you | your | yours | yourself |
| he | him | his | his | himself |
| she | her | her | hers | herself |
| it | it | its | （少用） | itself |
| we | us | our | ours | ourselves |
| they | them | their | theirs | themselves |

白話一點說：同一個人，站在句子不同的位置，就要換不同的衣服。站在前面當主角時穿 he，被別人做動作時穿 him，要說「他的東西」時穿 his，要說「他自己」時穿 himself。只要先看清楚空格站在哪個位置，再挑對應的那件衣服就好。`,
      },
      {
        h: '主格和受格',
        md: `- **主格**：放在動詞**前面**，當主詞（誰做的）
- **受格**：放在動詞或介系詞**後面**，當受詞（被做的對象）

| 位置 | 用 | 例子 |
|---|---|---|
| 句首、動詞前 | 主格 | **They** are in the meeting room. |
| 動詞後 | 受格 | Ms. Park called **me**. |
| 介系詞（to, for, with）後 | 受格 | This email is for **him**. |

⚠️ 常錯：between you and I（✗）→ between you and me（✓），介系詞後面要受格。

🧠 小技巧：不確定要用主格還是受格時，把句子唸出來，看它是「做事的人」還是「被做事的人」。做事的人放前面用主格，被做事的人放後面用受格。介系詞後面的人，一律當成被做事的人，用受格就對了。`,
        ex: [
          ['They are in the meeting room.', '他們在會議室。'],
          ['Ms. Park called me yesterday.', 'Park 小姐昨天打電話給我。'],
          ['Please send the file to us.', '請把檔案寄給我們。'],
        ],
      },
      {
        h: '所有格 vs. 所有格代名詞',
        md: `兩個都是「……的」，差別在**後面有沒有名詞**：

- **所有格（my, your, her, its…）**：後面**一定要接名詞**。my pen、its biggest client
- **所有格代名詞（mine, yours, hers…）**：後面**不接名詞**，自己就代表「……的東西」。The pen is **mine**.

| 所有格＋名詞 | 所有格代名詞 |
|---|---|
| This is her pen. | This pen is hers. |
| That is our office. | That office is ours. |

⚠️ 超級常錯：**its**（它的）和 **it's**（＝ it is）不一樣！The company lost its client.（✓）The company lost it's client.（✗）`,
        ex: [
          ['Please send your report to Mr. Lin.', '請把你的報告寄給林先生。'],
          ['This is not my pen. It is hers.', '這不是我的筆，是她的。'],
          ['The company lost its biggest client.', '公司失去了它最大的客戶。'],
        ],
      },
      {
        h: '反身代名詞 -self / -selves',
        md: `反身代名詞有兩種用法：

- ① **主詞和受詞是同一個人**：We introduced **ourselves**.（我們自我介紹，不能說 We introduced us.）
- ② **強調「親自、自己」**：He fixed the printer **himself**.（他自己修好的）
- 常見片語：**by oneself**（獨自）、**help yourself**（請自便）

🧠 記法：句子已經完整，後面又多一個空格想說「自己」→ 選 -self。`,
        ex: [
          ['He fixed the printer himself.', '他自己修好了印表機。'],
          ['We introduced ourselves to the new manager.', '我們向新經理自我介紹。'],
          ['She finished the project by herself.', '她獨自完成了專案。'],
        ],
      },
      {
        h: '多益解題示範',
        md: `代名詞題的選項通常是同一組，例如 she / her / hers / herself。用這個流程判斷：

| 問自己 | 答案 |
|---|---|
| 空格在動詞前面，當主詞？ | 主格 she |
| 空格後面緊接一個名詞？ | 所有格 her |
| 空格在動詞或介系詞後面，當受詞？ | 受格 her |
| 空格後面沒有名詞，代表「她的東西」？ | hers |
| 句子已經完整，或主詞和受詞是同一人？ | herself |

⚠️ 常錯：Mr. Lee and I（主詞）vs. Mr. Lee and me（受詞）。把 Mr. Lee and 遮起來看：I called… / …called me，就知道該用哪個。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| Me and him went to the meeting. | He and I went to the meeting. | 當主詞要用主格 |
| This is mine pen. | This is my pen. | 後面有名詞要用所有格 |
| The dog hurt it's leg. | The dog hurt its leg. | it's 是 it is，「它的」是 its |`,
        ex: [
          ['Mr. Lee and I visited the factory.', '李先生和我參觀了工廠。'],
          ['The client called Mr. Lee and me.', '客戶打電話給李先生和我。'],
        ],
      },
    ],
    tips: [
      '空格後面有名詞 → 選所有格 my/your/its',
      '空格後面沒名詞、表示誰的 → 選 mine/hers/theirs',
      '動詞或介系詞後面 → 選受格 me/him/them',
      '句子已完整＋強調自己 → 選 -self',
    ],
    practice: [
      { q: 'Ms. Park called ___ yesterday.', o: ['I', 'my', 'mine', 'me'], a: 3,
        e: '空格在動詞 called 後面，是受詞，要用受格 → me。\nI 是主格；my 後面要接名詞；mine 是「我的東西」，意思不通。\n中譯：Park 小姐昨天打電話給我。' },
      { q: '___ are in the meeting room now.', o: ['They', 'Them', 'Their', 'Theirs'], a: 0,
        e: '空格在句首、動詞 are 前面，是主詞，用主格 → They。\nThem 是受格；Their 後面要接名詞；Theirs 是「他們的東西」，意思不通。\n中譯：他們現在在會議室。' },
      { q: 'This is not my umbrella. It is ___.', o: ['her', 'hers', 'she', 'herself'], a: 1,
        e: '空格後面沒有名詞，要表示「她的（東西）」，用所有格代名詞 → hers。\nher 當所有格時後面要接名詞；she 是主格；herself 是反身代名詞，意思不通。\n中譯：這不是我的傘，是她的。' },
      { q: 'The company lost ___ biggest client last year.', o: ['it\'s', 'it', 'its', 'itself'], a: 2,
        e: '空格後面有名詞 biggest client，要用所有格「它的」→ its。\nit\'s 是 it is 的縮寫；it 是主格／受格；itself 是反身代名詞。\n中譯：公司去年失去了最大的客戶。' },
      { q: 'Mr. Diaz fixed the printer ___.', o: ['him', 'his', 'he', 'himself'], a: 3,
        e: '句子已經完整（Mr. Diaz fixed the printer），句尾再強調「他自己」，用反身代名詞 → himself。\nhim 是受格，前面已經有受詞 the printer；his 後面要接名詞；he 是主格。\n中譯：Diaz 先生自己修好了印表機。' },
      { q: 'Please send ___ report to Mr. Lin by Friday.', o: ['you', 'your', 'yours', 'yourself'], a: 1,
        e: '空格後面有名詞 report，要用所有格 → your。\nyou 不能修飾名詞；yours 後面不接名詞；yourself 是反身代名詞。\n中譯：請在週五前把你的報告寄給林先生。' },
      { q: 'Our office is larger than ___.', o: ['their', 'theirs', 'them', 'themselves'], a: 1,
        e: '空格要表示「他們的（辦公室）」，後面沒有名詞，用所有格代名詞 → theirs。\ntheir 後面要接名詞；them 指「他們這些人」，拿辦公室跟人比不合理；themselves 是反身代名詞。\n中譯：我們的辦公室比他們的大。' },
      { q: 'We introduced ___ to the new manager.', o: ['us', 'ourselves', 'our', 'ours'], a: 1,
        e: '主詞 We 和受詞是同一群人（我們介紹我們自己），要用反身代名詞 → ourselves。\nus 不能用在主詞和受詞相同時；our 後面要接名詞；ours 是「我們的東西」。\n中譯：我們向新經理自我介紹。' },
    ],
  },

  // ───────────────────────── b8 否定句與疑問句 ─────────────────────────
  {
    id: 'b8',
    lv: 0,
    title: '否定句與疑問句',
    learn: '會用 do/does/did 造否定句和問句，問句語序不出錯',
    sections: [
      {
        h: '為什麼需要 do/does/did？',
        md: `be 動詞的句子要否定或發問很簡單：直接在 is 後面加 not，或把 is 搬到前面。

但一般動詞（work、like、send）不能這樣做。He likes not coffee.（✗）Likes he coffee?（✗）英文要找一個「幫手」來幫忙，這個幫手叫**助動詞**：**do / does / did**。

多益聽力和閱讀到處都是問句，文法題則常考「助動詞後面的動詞要用原形」。

| 主詞與時態 | 幫手 |
|---|---|
| I / you / we / they ＋現在 | do |
| he / she / it / 單數名詞＋現在 | does |
| 任何主詞＋過去 | did |

🧠 最重要的一條：**do/does/did 後面的動詞一律用原形**，s 和 ed 已經被幫手「吃掉」了。

白話一點說：一般動詞自己不會變成否定或問句，需要一個小幫手站在前面。這個小幫手會把時態和單複數的工作全部接過來，所以後面的動詞就輕鬆了，只要用最原本的樣子就好。例如 She likes 變成否定時，s 被 does 拿走了，所以是 She doesn't like，不是 She doesn't likes。`,
      },
      {
        h: '否定句',
        md: `| 肯定句 | 否定句 |
|---|---|
| I like coffee. | I **do not (don't)** like coffee. |
| She likes coffee. | She **does not (doesn't)** like coffee. |
| We received the email. | We **did not (didn't)** receive the email. |

⚠️ 常錯：
- She doesn't likes coffee.（✗）→ doesn't 後面用原形 like
- We didn't received.（✗）→ didn't 後面用原形 receive
- They didn't at the office.（✗）→ 沒有動作時要用 be：They **weren't** at the office.`,
        ex: [
          ['She doesn\'t like coffee.', '她不喜歡咖啡。'],
          ['We didn\'t receive the email.', '我們沒收到那封 email。'],
          ['The shop doesn\'t open on Sundays.', '那家店週日不營業。'],
        ],
      },
      {
        h: 'Yes/No 問句',
        md: `把 Do/Does/Did 放到句首，後面「主詞＋原形動詞」：

| 句子 | 問句 |
|---|---|
| You finished the report. | **Did** you **finish** the report? |
| The shop opens on Sundays. | **Does** the shop **open** on Sundays? |
| They work here. | **Do** they **work** here? |

回答：Yes, I did. / No, it doesn't.`,
        ex: [
          ['Did you finish the report yesterday?', '你昨天完成報告了嗎？'],
          ['Does the hotel have free Wi-Fi?', '飯店有免費 Wi-Fi 嗎？'],
        ],
      },
      {
        h: 'Wh- 問句的語序',
        md: `用 what、where、when、why、how 開頭的問句，語序是固定的：

**疑問詞＋助動詞（do/does/did 或 be）＋主詞＋（原形動詞）…？**

| 疑問詞 | 問什麼 | 例子 |
|---|---|---|
| What | 什麼 | What **do** you **need**? |
| Where | 哪裡 | Where **does** Mr. Brown **work**? |
| When / What time | 何時 | What time **does** the train **leave**? |
| Why | 為什麼 | Why **were** you late yesterday? |
| How | 怎麼 | How **did** you **get** here? |

⚠️ 常錯：Where Mr. Brown works?（✗）少了助動詞。中文「布朗先生在哪工作？」不用助動詞，英文一定要。

🧠 有 be 動詞（late、busy、in the office 這種狀態）用 be；有一般動詞（work、leave）用 do/does/did。

🧠 練習方法：先寫出一個普通的肯定句，例如 Mr. Brown works in Taipei，再把要問的部分換成疑問詞放到最前面，接著補上助動詞，把 works 變回原形 work，就變成 Where does Mr. Brown work?照這個步驟做幾次，語序就不會再亂。`,
        ex: [
          ['Where does Mr. Brown work?', '布朗先生在哪裡工作？'],
          ['What time does the train leave?', '火車幾點出發？'],
          ['Why were you late yesterday?', '你昨天為什麼遲到？'],
        ],
      },
      {
        h: '⚠️ be 和 do 不能一起用',
        md: `很多人會把 be 動詞和 do 混在一起，例如 Do you are busy?（✗）或 Are you like coffee?（✗）

判斷方法很簡單——看主要的那個字是什麼：

| 主要的字是 | 否定／疑問用 | 例子 |
|---|---|---|
| 形容詞、名詞、地點 | be 動詞 | Are you busy? / He isn't here. |
| 一般動詞（動作） | do / does / did | Do you like coffee? / He doesn't work here. |

🧠 一句話裡只會有一個「幫手」：用了 be 就不用 do，用了 do 就不用 be。多益聽力 Part 2 也全是這種問句，語序熟了，聽力反應會快很多。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| He don't like meetings. | He doesn't like meetings. | 主詞是他，要用 doesn't |
| Did you went to the office? | Did you go to the office? | did 後面用原形 |
| Where you live? | Where do you live? | 中文不用幫手，英文一定要 |
| You are busy? | Are you busy? | 正式問句要把 be 搬到前面 |

🧠 中文的問句只要在句尾加「嗎」，英文卻要把助動詞或 be 搬到最前面，這是台灣人最需要多練習的地方。`,
        ex: [
          ['Are you busy this afternoon?', '你今天下午忙嗎？'],
          ['Do you like the new office?', '你喜歡新辦公室嗎？'],
        ],
      },
    ],
    tips: [
      'do/does/did 後面 → 一定選原形動詞',
      '單數主詞現在式 → does；過去 → did',
      '後面是形容詞或地點 → 用 be 不用 do',
      'Wh-問句：疑問詞＋助動詞＋主詞＋原形',
    ],
    practice: [
      { q: 'She ___ like coffee.', o: ['don\'t', 'isn\'t', 'doesn\'t', 'not'], a: 2,
        e: '主詞 She 是第三人稱單數，一般動詞 like 的否定要用 doesn\'t。\ndon\'t 配 I/you/we/they；isn\'t 是 be 動詞，不能接原形動詞；not 不能單獨放在動詞前面。\n中譯：她不喜歡咖啡。' },
      { q: '___ you finish the report yesterday?', o: ['Do', 'Does', 'Were', 'Did'], a: 3,
        e: '有 yesterday 是過去式，一般動詞 finish 的問句用 Did。\nDo、Does 是現在式；Were 是 be 動詞，後面不能接原形動詞 finish。\n中譯：你昨天完成報告了嗎？' },
      { q: 'We didn\'t ___ the email from the client.', o: ['received', 'receive', 'receives', 'receiving'], a: 1,
        e: 'didn\'t 後面一定接原形動詞 → receive。\nreceived 是過去式（did 已經表示過去了）；receives、receiving 都不是原形。\n中譯：我們沒有收到客戶的 email。' },
      { q: 'Where ___ Mr. Brown work?', o: ['does', 'do', 'is', 'are'], a: 0,
        e: '後面有一般動詞原形 work，要用助動詞；主詞 Mr. Brown 單數 → does。\ndo 配複數主詞；is、are 是 be 動詞，不能接原形動詞 work。\n中譯：布朗先生在哪裡工作？' },
      { q: 'Does the shop ___ on Sundays?', o: ['opens', 'opened', 'open', 'opening'], a: 2,
        e: 'Does 後面的動詞一律用原形 → open。\nopens 多了 s；opened 是過去式；opening 不是原形。\n中譯：那家店週日有開嗎？' },
      { q: 'What time ___ the train leave?', o: ['is', 'does', 'do', 'are'], a: 1,
        e: '後面有一般動詞原形 leave，要用助動詞；主詞 the train 單數 → does。\nis、are 是 be 動詞，不能接原形動詞；do 配複數主詞。\n中譯：火車幾點出發？' },
      { q: 'They ___ at the office yesterday.', o: ['didn\'t', 'weren\'t', 'don\'t', 'aren\'t'], a: 1,
        e: '句子沒有其他動詞，at the office 是地點，要用 be 動詞；yesterday 是過去、They 是複數 → weren\'t。\ndidn\'t、don\'t 後面要接原形動詞；aren\'t 是現在式，和 yesterday 矛盾。\n中譯：他們昨天不在辦公室。' },
      { q: 'Why ___ you late for the meeting yesterday?', o: ['did', 'do', 'were', 'are'], a: 2,
        e: 'late（遲到的）是形容詞，要用 be 動詞；yesterday 是過去、主詞 you → were。\ndid、do 後面要接原形動詞，不能直接接形容詞；are 是現在式，和 yesterday 矛盾。\n中譯：你昨天開會為什麼遲到？' },
    ],
  },

  // ───────────────────────── b9 形容詞與副詞 ─────────────────────────
  {
    id: 'b9',
    lv: 0,
    title: '形容詞與副詞',
    learn: '分得出形容詞和副詞的位置，避開 hard/hardly 陷阱',
    sections: [
      {
        h: '形容詞和副詞差在哪？',
        md: `- **形容詞**：描述**名詞**，回答「什麼樣的？」→ a **careful** manager（細心的經理）
- **副詞**：描述**動詞、形容詞、其他副詞或整句**，回答「怎麼做？多程度？」→ work **carefully**（細心地工作）、**very** busy（非常忙）

多益第五大題最常見的題型就是「形容詞 vs. 副詞」二選一，例如 careful 和 carefully。只要判斷空格在描述誰，就能答對。

| 位置 | 選 | 例子 |
|---|---|---|
| a/the ＋ ___ ＋名詞 | 形容詞 | a **quick** response |
| be / look / seem / become ＋ ___ | 形容詞 | The staff were **friendly**. |
| 動詞（＋受詞）＋ ___ | 副詞 | Fill out the form **carefully**. |
| ___ ＋形容詞 | 副詞 | **surprisingly** easy |
| be ＋ ___ ＋ V-ed/V-ing | 副詞 | was **quickly** approved |

白話一點說：形容詞是在「貼標籤」給人或東西，例如細心的經理、快速的回覆；副詞是在說明「做事情的樣子」或「程度有多強」，例如細心地檢查、非常忙。中文常用「的」和「地」來分，「細心的」是形容詞，「細心地」是副詞，這個小技巧很好用。`,
        ex: [
          ['She gave a quick response.', '她很快地回覆了。（quick 修飾名詞 response）'],
          ['She responded quickly.', '她很快地回應。（quickly 修飾動詞 responded）'],
          ['The new software is surprisingly easy to use.', '新軟體出乎意料地好用。'],
        ],
      },
      {
        h: '形容詞變副詞：加 -ly',
        md: `| 規則 | 例子 |
|---|---|
| 一般加 ly | quick → quickly, careful → carefully |
| 子音＋y → 去 y 加 ily | easy → easily, happy → happily |
| 字尾 le → 去 e 加 y | possible → possibly, simple → simply |
| 字尾 ic → 加 ally | basic → basically |
| 不規則 | good → well |

⚠️ 常錯：
- **good** 是形容詞，**well** 是副詞：She speaks English well.（✓）speaks English good（✗）
- 這些 -ly 結尾的字是**形容詞**：friendly, lovely, costly, likely, timely, orderly。要說「友善地」得寫 in a friendly way。`,
        ex: [
          ['Please fill out the form carefully.', '請仔細填寫表格。'],
          ['He speaks Japanese well.', '他日文說得很好。'],
          ['The hotel staff were very friendly.', '飯店員工非常友善。'],
        ],
      },
      {
        h: '長得一樣的形容詞和副詞',
        md: `有些字當形容詞和副詞**長得一樣**，不能加 ly：

| 字 | 形容詞 | 副詞 |
|---|---|---|
| hard | a hard job（困難的工作） | work hard（努力工作） |
| fast | a fast driver（快的駕駛） | drive fast（開得快） |
| late | a late train（誤點的火車） | arrive late（晚到） |
| early | an early meeting | arrive early |

⚠️ fastly 不存在！

🧠 小提醒：這幾個字最容易被騙，因為大部分的字加 ly 就會變成副詞，大家就以為 hard、fast、late 也要加 ly。記住它們是「不用變身的特例」，本身就能直接放在動詞後面當副詞。`,
        ex: [
          ['He works very hard.', '他工作非常努力。'],
          ['The train arrived late.', '火車晚到了。'],
          ['She is a fast driver.', '她是個開車很快的人。'],
        ],
      },
      {
        h: '大陷阱：加了 ly 意思完全不同',
        md: `這幾個字加 ly 之後，**意思完全改變**，多益很愛考：

| 字 | 意思 | 加 ly | 意思 |
|---|---|---|---|
| hard | 努力地、困難的 | hardly | **幾乎不** |
| late | 晚的、晚地 | lately | **最近** |
| near | 近的、在附近 | nearly | **幾乎、差不多** |
| high | 高的、高地 | highly | **非常（地）** |

- He works hard.（他很努力）vs. He hardly works.（他幾乎不工作）
- I have **hardly** any time today.（我今天幾乎沒時間）
- Have you seen him **lately**?（你最近有看到他嗎？）

🧠 記法：hardly 本身就是否定，不要再加 not。I can't hardly…（✗）`,
        ex: [
          ['I have hardly any time today.', '我今天幾乎沒有時間。'],
          ['Have you talked to Mr. Diaz lately?', '你最近有和 Diaz 先生聊過嗎？'],
          ['The product is highly recommended.', '這項產品備受推薦。'],
        ],
      },
      {
        h: '多益解題示範',
        md: `例題：The proposal was ___ approved by the board.（選項：quick / quickly / quickness / quicker）

- ① 拿掉空格，句子是 The proposal was approved by the board.，已經完整
- ② 空格夾在 was 和 approved 中間，是在說「怎麼被批准」→ 修飾動詞 → 副詞
- ③ 答案 quickly

🧠 口訣：**句子完整，多出來的空格幾乎都是副詞。**

⚠️ 常錯：看到 be 動詞後面就直接選形容詞。要看空格後面還有沒有東西——be＋___＋V-ed，空格要選副詞。

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| She speaks English very good. | She speaks English very well. | 修飾動詞要用副詞 well |
| He drives very fastly. | He drives very fast. | fast 本身就是副詞 |
| I work hardly every day. | I work hard every day. | hardly 是「幾乎不」 |
| The food smells well. | The food smells good. | smell 後面接形容詞 |

🧠 寫完之後問自己：這個字在形容「人或東西」，還是在形容「動作」？前者用形容詞，後者用副詞。`,
        ex: [
          ['The proposal was quickly approved by the board.', '提案很快就被董事會核准了。'],
          ['The results were very good.', '結果非常好。（were＋形容詞）'],
        ],
      },
    ],
    tips: [
      '名詞前、be/look 後 → 選形容詞',
      '動詞後、形容詞前 → 選 -ly 副詞',
      'hardly＝幾乎不、lately＝最近，不是 hard/late',
      'fastly 不存在；good 的副詞是 well',
    ],
    practice: [
      { q: 'Please fill out the application form ___.', o: ['careful', 'carefully', 'care', 'carefulness'], a: 1,
        e: '句子 fill out the application form 已完整，句尾說明「怎麼填」，修飾動詞要用副詞 → carefully。\ncareful 是形容詞；care、carefulness 是名詞。\n中譯：請仔細填寫申請表。' },
      { q: 'Our new assistant works very ___.', o: ['hard', 'hardly', 'hardness', 'hards'], a: 0,
        e: '修飾動詞 works，表示「努力地」，hard 本身就可以當副詞 → hard。\nhardly 是「幾乎不」，very hardly 意思不通；hardness 是名詞；hards 不存在。\n中譯：我們的新助理工作非常努力。' },
      { q: 'I have ___ any time to check emails today.', o: ['hard', 'harder', 'hardest', 'hardly'], a: 3,
        e: 'hardly any 是「幾乎沒有」的固定用法 → hardly。\nhard、harder、hardest 放在 any 前面都不通。\n中譯：我今天幾乎沒時間查看 email。' },
      { q: 'The train from Boston arrived ___.', o: ['late', 'lately', 'lateness', 'latest'], a: 0,
        e: '修飾動詞 arrived，表示「晚地」，late 本身就是副詞 → late。\nlately 是「最近」，意思不通；lateness 是名詞；latest 是最高級，不能這樣放句尾。\n中譯：從波士頓來的火車晚到了。' },
      { q: 'Have you talked to Mr. Diaz ___?', o: ['late', 'lately', 'lateness', 'later than'], a: 1,
        e: '現在完成式問句問「最近有沒有」，用 lately（最近）。\nlate 是「晚地」，意思不通；lateness 是名詞；later than 後面還要接比較對象，句子不完整。\n中譯：你最近有和 Diaz 先生聊過嗎？' },
      { q: 'Ms. Ito is a very ___ driver.', o: ['fastly', 'fastness', 'fast', 'fasts'], a: 2,
        e: '空格夾在 a very 和名詞 driver 中間，要形容詞；fast 本身就是形容詞 → fast。\nfastly 不存在；fastness 是名詞；fasts 是動詞（禁食）。\n中譯：伊藤小姐開車開得很快。' },
      { q: 'The new software is ___ easy to use.', o: ['surprise', 'surprised', 'surprising', 'surprisingly'], a: 3,
        e: '空格在形容詞 easy 前面，修飾形容詞要用副詞 → surprisingly。\nsurprise 是名詞或動詞；surprised、surprising 是形容詞，不能修飾另一個形容詞。\n中譯：新軟體出乎意料地好用。' },
      { q: 'The hotel staff were very ___.', o: ['friend', 'friendly', 'friendship', 'friendlily'], a: 1,
        e: 'were very 後面要形容詞描述員工；friendly 雖然是 -ly 結尾，但它是形容詞 → friendly。\nfriend、friendship 是名詞；friendlily 不是標準用法。\n中譯：飯店員工非常友善。' },
    ],
  },

  // ───────────────────────── b10 介系詞 in/on/at ─────────────────────────
  {
    id: 'b10',
    lv: 0,
    title: '介系詞 in/on/at',
    learn: '會選時間地點的 in/on/at，分清 by/for',
    sections: [
      {
        h: '為什麼介系詞這麼重要？',
        md: `**介系詞**是放在名詞前面的小字，用來說明「時間、地點、關係」，例如中文的「在、於、到」。中文一個「在」就搞定，英文卻要分 in、on、at。

多益第五大題每次都有好幾題考介系詞，而且 in/on/at、by/until、for/during 是最基本、最常考的三組。

🧠 大原則：**範圍越大用 in，越小越精準用 at，中間（某一天、某個表面）用 on。**

白話一點說：介系詞就像是名詞前面的小路標，告訴你「什麼時候、在哪裡、跟誰有關」。中文只用一個「在」字，例如在星期一、在三點、在台北、在三樓、在桌上，可是英文會依照「範圍的大小」和「是點、面、還是空間」換不同的字。一開始覺得很亂，但只要記住下面幾張表，九成的題目都能答對。

學介系詞最好的方法，不是一條一條背規則，而是把常見的組合整組背起來，例如 at noon、on Monday、in May、on the third floor。多益出題的組合其實很固定，背熟之後看到就能直接反應。`,
      },
      {
        h: '時間的 in / on / at',
        md: `| 介系詞 | 用在 | 例子 |
|---|---|---|
| in | 月、年、季節、世紀、一段較長時間 | in May, in 2025, in summer |
| in | 一天中的時段 | in the morning, in the afternoon |
| on | 星期幾、日期、特定某一天 | on Monday, on May 5, on my birthday |
| at | 幾點幾分、時刻 | at 3 p.m., at noon, at night |

⚠️ 常錯：
- on Monday morning（✓）有指定哪一天就用 on，不用 in
- 前面有 this / next / last / every 就**不加**介系詞：next Monday（✓）on next Monday（✗）`,
        ex: [
          ['Our company was founded in 1998.', '我們公司成立於 1998 年。'],
          ['The meeting is on Monday.', '會議在星期一。'],
          ['I\'ll see you at 3 p.m.', '下午三點見。'],
        ],
      },
      {
        h: '地點的 in / on / at',
        md: `| 介系詞 | 用在 | 例子 |
|---|---|---|
| in | 在某個空間「裡面」、城市、國家 | in the office, in Tokyo, in the box |
| on | 在「表面上」、樓層、街道名 | on the desk, on the third floor, on Main Street |
| at | 在某個「點」、地址、活動場所 | at the station, at 25 Main Street, at the front desk |

🧠 記法：樓層一定用 **on**（on the 5th floor）；完整地址（有門牌號碼）用 **at**；只有街名用 **on**。

🧠 小技巧：把 in 想成「被包在裡面」，on 想成「貼在表面上」，at 想成「地圖上的一個點」。在辦公室裡面用 in，在桌子上面用 on，在車站這個集合點用 at。同一個地方換個角度看，介系詞也可能不同。`,
        ex: [
          ['Our office is on the third floor.', '我們辦公室在三樓。'],
          ['Please wait at the front desk.', '請在櫃台等候。'],
          ['She lives in Kaohsiung.', '她住在高雄。'],
        ],
      },
      {
        h: 'by vs. until：期限還是持續？',
        md: `兩個都翻成「到……為止」，但意思不一樣：

| 介系詞 | 意思 | 搭配的動詞 | 例子 |
|---|---|---|---|
| by | 「最晚在……之前」完成，是一個期限 | 一次就做完的動作：submit, finish, send | Submit the report **by** Friday. |
| until | 「一直持續到……」 | 持續的動作或狀態：stay, wait, be open, work | The store stays open **until** 9 p.m. |

🧠 記法：繳交、完成 → by；等待、營業 → until。`,
        ex: [
          ['Please submit the report by Friday.', '請在星期五前繳交報告。'],
          ['I will wait here until 5 p.m.', '我會在這裡等到五點。'],
        ],
      },
      {
        h: 'for vs. during：多久還是什麼時候？',
        md: `| 介系詞 | 後面接 | 回答 | 例子 |
|---|---|---|---|
| for | 一段時間的「長度」（數字＋時間） | 多久？ | for three years, for two hours |
| during | 一個「事件或期間」的名稱 | 在什麼期間？ | during the meeting, during the holiday |

- I worked there **for** three years.（三年，是長度）
- He fell asleep **during** the presentation.（簡報，是事件）

⚠️ 常錯：during three years（✗）→ for three years（✓）

### ⚠️ 台灣人常犯的錯

| 錯句 | 對句 | 為什麼 |
|---|---|---|
| See you in Monday. | See you on Monday. | 星期幾用 on |
| The meeting is on next Friday. | The meeting is next Friday. | 有 next 就不加介系詞 |
| Please finish it until Friday. | Please finish it by Friday. | 完成期限用 by |
| I studied English during five years. | I studied English for five years. | 時間長度用 for |

🧠 中文的「到星期五」和「在五年內」都很模糊，英文一定要分清楚是期限還是持續、是長度還是事件。`,
        ex: [
          ['I worked at that bank for three years.', '我在那家銀行工作了三年。'],
          ['Please turn off your phone during the meeting.', '開會期間請關機。'],
        ],
      },
    ],
    tips: [
      '幾點用 at、星期幾和日期用 on、月年用 in',
      '樓層用 on，城市國家用 in',
      '交件期限用 by，持續到某時用 until',
      '數字＋時間長度用 for，事件名稱用 during',
    ],
    practice: [
      { q: 'The sales meeting is ___ Monday.', o: ['in', 'on', 'at', 'by'], a: 1,
        e: '星期幾前面用 on → on Monday。\nin 用在月、年；at 用在幾點；by 是期限「之前」，和 is 搭配意思不通。\n中譯：業務會議在星期一。' },
      { q: 'I\'ll meet you in the lobby ___ 3 p.m.', o: ['in', 'on', 'during', 'at'], a: 3,
        e: '精確的時刻（幾點）前面用 at → at 3 p.m.。\nin 用在月、年、時段；on 用在日期、星期；during 後面接事件，不接時刻。\n中譯：我下午三點在大廳和你碰面。' },
      { q: 'Our company was founded ___ 1998.', o: ['in', 'on', 'at', 'for'], a: 0,
        e: '年份前面用 in → in 1998。\non 用在日期、星期；at 用在時刻；for 是時間長度。\n中譯：我們公司成立於 1998 年。' },
      { q: 'Please submit your expense report ___ Friday.', o: ['until', 'during', 'by', 'in'], a: 2,
        e: 'submit（繳交）是一次完成的動作，表示「最晚星期五前」，用 by。\nuntil 要接持續的動作；during 接事件期間；in 不用在星期幾前面。\n中譯：請在星期五前繳交你的費用報告。' },
      { q: 'The store stays open ___ 9 p.m. on weekends.', o: ['by', 'until', 'during', 'for'], a: 1,
        e: 'stay open（保持營業）是持續的狀態，「一直開到九點」用 until。\nby 是期限，不搭持續的狀態；during 接事件；for 接時間長度，不接時刻。\n中譯：這家店週末營業到晚上九點。' },
      { q: 'Mr. Kim worked at that bank ___ three years.', o: ['during', 'for', 'at', 'on'], a: 1,
        e: 'three years 是一段時間的長度（多久），用 for。\nduring 後面接事件名稱，不接數字＋時間；at、on 不能表示時間長度。\n中譯：金先生在那家銀行工作了三年。' },
      { q: 'One of the guests fell asleep ___ the presentation.', o: ['for', 'on', 'during', 'by'], a: 2,
        e: 'the presentation（簡報）是一個事件，「在簡報期間」用 during。\nfor 要接時間長度；on、by 和事件搭配時意思不通。\n中譯：有一位來賓在簡報時睡著了。' },
      { q: 'The marketing department is ___ the fifth floor.', o: ['in', 'at', 'by', 'on'], a: 3,
        e: '樓層固定用 on → on the fifth floor。\nin、at 不用在樓層前面；by 是「在旁邊」，意思不通。\n中譯：行銷部在五樓。' },
    ],
  },
];
