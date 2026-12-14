// 第 1 級：動詞與時態（多益 600～800）
export const CH_V = [
  {
    id: 'v1',
    lv: 1,
    title: '現在簡單式 vs 現在進行式',
    learn: '分清楚「平常都這樣」和「現在正在做」',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `多益 Part 5 很愛給你一個句子，四個選項是同一個動詞的不同形式（work / works / is working / worked），要你從句子裡的「線索字」判斷時態。

現在式最常考的兩種：
- **現在簡單式**（動詞原形，主詞是第三人稱單數就加 -s）：講**習慣、規律、事實**
- **現在進行式**（am / is / are ＋ V-ing）：講**現在這一刻正在做**、或**這陣子暫時在做**

🧠 記法：簡單式像「公司規定」，進行式像「現場直播」。`,
        ex: [
          ['Our office opens at 8:30 a.m.', '我們辦公室早上 8:30 開門。（固定事實）'],
          ['Ms. Chen is meeting a client right now.', '陳小姐現在正在跟客戶開會。（正在發生）'],
        ],
      },
      {
        h: '看線索字選時態',
        md: `| 時態 | 常見線索字 | 意思 |
|---|---|---|
| 現在簡單式 | every day, every Monday, usually, always, often, once a month, generally | 習慣、規律 |
| 現在進行式 | now, right now, at the moment, currently, this week, these days, Look! Listen! | 正在、暫時 |

⚠️ currently 有點特別：後面可以接進行式（is currently working），也常接簡單式表示「目前的狀態」（currently employs 300 people）。考題通常會把其中一個做成錯的形式，看選項來判斷。

- 主詞是 he / she / it / 單數名詞，簡單式動詞要加 **-s / -es**：The manager **checks**…
- 進行式的 be 動詞要跟主詞一致：The director **is** taking…；The workers **are** taking…`,
        ex: [
          ['The technicians check the servers once a month.', '技術人員每個月檢查一次伺服器。'],
          ['We are currently reviewing all applications.', '我們目前正在審核所有申請。'],
          ['Mr. Lopez is working from home this week.', '羅培茲先生這週在家工作。（暫時的）'],
        ],
      },
      {
        h: '狀態動詞不用進行式',
        md: `有些動詞講的是「狀態」而不是「動作」，它們本身就是持續的，所以**不用進行式**。白話說：你不會「正在擁有」一台車，你就是「擁有」。

| 類型 | 動詞 |
|---|---|
| 心理、想法 | know, understand, believe, think（＝認為）, remember, mean |
| 喜好 | like, love, prefer, want, need |
| 擁有、所屬 | have（＝擁有）, own, belong to, contain, include |
| 感官、外觀 | seem, look like, sound, cost, weigh |

⚠️ 常錯：I am understanding… / This bag is belonging to… 都是錯的，要寫 I understand… / This bag belongs to…`,
        ex: [
          ['This laptop belongs to the IT department.', '這台筆電是資訊部的。'],
          ['Most customers prefer online payment.', '大部分顧客偏好線上付款。'],
          ['I understand your concern.', '我了解你的顧慮。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `遇到四個選項都是同一個動詞的題目，照這個順序想，大部分十秒內就能解決：

① **先找主詞**：主詞是單數還是複數？是第三人稱單數（he、she、it、公司、產品、經理）的話，簡單式動詞要加 -s，進行式要用 is。

② **再找時間線索**：句子裡有沒有 every、usually、always 這種「習慣」字？還是 now、at the moment、this week 這種「此刻、這陣子」的字？有時候線索不是副詞，而是前後文，例如「請小聲一點」就暗示有人正在講電話。

③ **最後看動詞本身**：如果是 know、prefer、belong、contain 這類狀態動詞，就算句子有 now，也還是用簡單式。

另外要小心「不是完整動詞」的選項：V-ing 單獨出現（working）、to＋原形（to work），都不能當句子的主要動詞。一個句子一定要有一個「有時態」的動詞，這兩種選項通常可以第一時間刪掉。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ 忘了加 -s：The printer work quickly. ✗ → The printer **works** quickly. ✓
- ⚠️ 進行式漏掉 be：He taking a call. ✗ → He **is taking** a call. ✓
- ⚠️ 習慣用進行式：She is reviewing the report every Monday. ✗（習慣要用簡單式）
- ⚠️ 前後句時態要搭：The store **opens** at 9 and **closes** at 9. 兩個動詞要平行。`,
      },
    ],
    tips: [
      'every / usually → 簡單式，單數主詞加 -s',
      'now / at the moment / Look! → be＋V-ing',
      'know、prefer、belong 等狀態動詞不用進行式',
    ],
    practice: [
      { q: 'Ms. Chen usually ___ the sales figures on Monday mornings, so please send them by Friday.', o: ['review', 'reviews', 'is reviewing', 'has reviewed'], a: 1,
        e: 'usually 表示習慣，用現在簡單式；主詞 Ms. Chen 是第三人稱單數，要加 -s → reviews。\nreview 少了 -s；is reviewing 是「正在」，不搭 usually；has reviewed 是完成式，不表習慣。\n中譯：陳小姐通常在星期一早上看銷售數字，所以請在星期五前寄給她。' },
      { q: 'Please keep your voice down; the director ___ a call with a client at the moment.', o: ['takes', 'took', 'is taking', 'has taken'], a: 2,
        e: 'at the moment（此刻）＋「請小聲一點」→ 正在發生，用現在進行式 is taking。\ntakes 是習慣；took 是過去；has taken 是完成，都不是「正在」。\n中譯：請小聲一點，主任此刻正在跟客戶通電話。' },
      { q: 'The company currently ___ more than 300 people at its three factories.', o: ['employ', 'is employ', 'employing', 'employs'], a: 3,
        e: '主詞 The company 是單數，表示目前的狀態用現在簡單式 → employs。\nemploy 少了 -s；is employ 是 be＋原形，錯誤組合；employing 單獨不能當動詞。\n中譯：這家公司目前在三座工廠僱用超過 300 人。' },
      { q: 'This software license ___ to the marketing department.', o: ['is belonging', 'belonging', 'belong', 'belongs'], a: 3,
        e: 'belong to（屬於）是狀態動詞，不用進行式；主詞單數加 -s → belongs。\nis belonging 狀態動詞不用進行式；belonging 不是完整動詞；belong 少了 -s。\n中譯：這套軟體授權屬於行銷部。' },
      { q: 'Our technicians ___ the network servers once a month.', o: ['check', 'are checking', 'checking', 'to check'], a: 0,
        e: 'once a month（每月一次）表示規律，用現在簡單式；主詞 technicians 是複數，不加 -s → check。\nare checking 是正在；checking、to check 不是完整動詞，句子會沒有主要動詞。\n中譯：我們的技術人員每個月檢查一次網路伺服器。' },
      { q: 'Mr. Lopez ___ the new branch in Osaka this week, so he cannot attend the meeting.', o: ['is visiting', 'visit', 'to visit', 'visiting'], a: 0,
        e: 'this week 表示「這陣子暫時在做」，用現在進行式 is visiting。\nvisit 主詞單數要加 -s；to visit、visiting 不能單獨當句子的動詞。\n中譯：羅培茲先生這週在參訪大阪的新分公司，所以不能參加會議。' },
      { q: 'Most customers ___ online payment to cash, according to the survey.', o: ['preferring', 'prefers', 'are preferring', 'prefer'], a: 3,
        e: 'prefer（偏好）是狀態動詞，用現在簡單式；主詞 Most customers 是複數 → prefer。\npreferring 不是完整動詞；prefers 是單數形；are preferring 狀態動詞不用進行式。\n中譯：根據調查，大部分顧客偏好線上付款勝過現金。' },
      { q: 'Look! The delivery truck ___ in front of the warehouse right now.', o: ['parks', 'park', 'is parking', 'to park'], a: 2,
        e: 'Look! 和 right now 都是「正在發生」的線索 → is parking。\nparks 是習慣；park 主詞單數要加 -s 且不表正在；to park 不是完整動詞。\n中譯：你看！貨車現在正在倉庫前面停車。' },
      { q: 'The store ___ at 9 a.m. and closes at 9 p.m. on weekdays.', o: ['open', 'opens', 'is opening', 'opening'], a: 1,
        e: '營業時間是固定事實，用現在簡單式；而且要跟後面的 closes 平行 → opens。\nopen 少了 -s；is opening 是正在；opening 不是完整動詞。\n中譯：這家店平日早上 9 點開門，晚上 9 點關門。' },
      { q: 'I ___ what you mean, but we need the manager\'s approval first.', o: ['understand', 'am understanding', 'understanding', 'understands'], a: 0,
        e: 'understand（了解）是狀態動詞，用現在簡單式；主詞 I 不加 -s → understand。\nam understanding 狀態動詞不用進行式；understanding 不是完整動詞；understands 是第三人稱單數用的。\n中譯：我懂你的意思，但我們得先取得經理的核准。' },
    ],
  },
  {
    id: 'v2',
    lv: 1,
    title: '過去簡單式 vs 過去進行式',
    learn: '會用 yesterday、ago、while 選過去時態',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `多益的 Email、報告、新聞稿常常在講「上週發生了什麼」。考題會放 yesterday、last month、two days ago 這種線索字，要你選過去式；或是放 when / while，考你哪一邊用過去進行式。

- **過去簡單式**（V-ed 或不規則變化）：過去某個時間點**發生並結束**的事
- **過去進行式**（was / were ＋ V-ing）：過去某一刻**正在進行**的事

🧠 記法：過去進行式是「背景畫面」，過去簡單式是「突然發生的事件」。`,
        ex: [
          ['The board approved the budget yesterday.', '董事會昨天核准了預算。'],
          ['At 3 p.m., we were still waiting for the client.', '下午三點時我們還在等客戶。'],
        ],
      },
      {
        h: '線索字一覽',
        md: `| 時態 | 線索字 |
|---|---|
| 過去簡單式 | yesterday, last week / month / year, ... ago, in 2020, at yesterday's meeting |
| 過去進行式 | at 3 p.m. yesterday, at that time, while... |

⚠️ ago 一定配過去簡單式，**不可以**配現在完成式：I have sent it two days ago. ✗

常見不規則動詞（多益常出現）：

| 原形 | 過去式 |
|---|---|
| leave | left |
| quit | quit |
| send | sent |
| hold | held |
| meet | met |
| buy | bought |`,
        ex: [
          ['The shipment left the warehouse three days ago.', '貨物三天前離開倉庫。'],
          ['Ms. Wong quit her job at the bank last year.', '黃小姐去年辭掉銀行的工作。'],
        ],
      },
      {
        h: 'when 和 while 的分工',
        md: `兩件事在過去同時出現時：一件是**長時間的背景**（進行式），一件是**短暫插進來的事件**（簡單式）。

| 連接詞 | 最常搭配（不是絕對，看意思） | 例子 |
|---|---|---|
| while（在…的時候，期間） | 過去進行式（背景） | **while** I **was writing** the report |
| when（當…時） | 過去簡單式（事件） | **when** the alarm **went off** |

- I **was writing** a report **when** the alarm **went off**.
- **While** she **was giving** the presentation, the projector **stopped** working.

⚠️ during 是介系詞，後面接名詞（during the meeting），不能接句子：during I was checking ✗`,
        ex: [
          ['I was writing a report when the fire alarm went off.', '火災警報響起時，我正在寫報告。'],
          ['The phone rang while I was checking my e-mail.', '我在看電子郵件的時候電話響了。'],
          ['When the CEO walked in, the employees were talking about the new policy.', '執行長走進來時，員工們正在討論新政策。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **找時間線索**：yesterday、last、ago、in 2020 這類明確的過去時間，幾乎直接鎖定過去簡單式。注意 ago 和 last 是最常出現的，看到就不要選 has / have＋p.p.。

② **看有沒有 when / while**：句子裡有兩件過去的事時，想一想哪一件是「一直在進行的背景」、哪一件是「突然插進來的事件」。背景用 was / were＋V-ing，事件用過去簡單式。如果空格在 while 後面，大多選過去進行式。

③ **檢查主詞單複數**：過去進行式要用 was 還是 were？I、he、she、it、單數名詞用 was；you、we、they、複數名詞用 were。

另外，多益很喜歡考不規則動詞的過去式，例如 leave → left、quit → quit、hold → held。平常背單字的時候，順便把三態（原形、過去式、過去分詞）一起記起來，之後學完成式和被動語態也會用到。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ ago 配完成式：has left three days ago ✗ → left three days ago ✓
- ⚠️ 過去進行式的 be 要一致：the staff **were** updating（staff 指員工們，當複數）、I **was** writing
- ⚠️ was ＋原形：was visit ✗ → visited 或 was visiting ✓
- ⚠️ discuss 後面直接接受詞，不加 about：discuss the policy ✓、talk about the policy ✓`,
      },
    ],
    tips: [
      'yesterday / last / ago / in＋過去年份 → 過去簡單式',
      'while＋過去進行式（背景），when＋過去簡單式（插入事件）',
      'during 後面接名詞，不接句子',
    ],
    practice: [
      { q: 'Our team ___ the client\'s office in Taipei last Tuesday.', o: ['visits', 'visited', 'has visited', 'was visit'], a: 1,
        e: 'last Tuesday 是明確的過去時間 → 過去簡單式 visited。\nvisits 是現在式；has visited 不能配明確過去時間；was visit 是錯誤組合。\n中譯：我們團隊上週二去拜訪了客戶在台北的辦公室。' },
      { q: 'While Ms. Park ___ the presentation, the projector suddenly stopped working.', o: ['gives', 'is giving', 'was giving', 'has given'], a: 2,
        e: 'while 後面是過去的背景動作，主要子句 stopped 是過去式 → 過去進行式 was giving。\ngives、is giving 是現在時態，跟 stopped 不搭；has given 是現在完成式，也不搭。\n中譯：朴小姐在做簡報時，投影機突然壞了。' },
      { q: 'The shipment ___ the warehouse three days ago, so it should arrive soon.', o: ['leaves', 'left', 'has left', 'is leaving'], a: 1,
        e: 'three days ago 是明確過去時間點 → 過去簡單式 left（leave 的不規則過去式）。\nleaves 是現在式；has left 不能配 ago；is leaving 是現在進行式，跟 three days ago 矛盾。\n中譯：貨物三天前就離開倉庫了，應該很快會到。' },
      { q: 'I ___ a report when the fire alarm went off.', o: ['was writing', 'write', 'am writing', 'have written'], a: 0,
        e: 'when 後面是突然發生的過去事件（went off），前面是當時正在做的背景 → was writing。\nwrite、am writing 是現在時態；have written 是現在完成式，都跟過去的 went off 不搭。\n中譯：火災警報響起時，我正在寫報告。' },
      { q: 'When the CEO walked in, the employees ___ about the new policy.', o: ['talk', 'are talking', 'have talked', 'were talking'], a: 3,
        e: 'when＋過去事件（walked in），另一邊是當時正在進行的事 → were talking；主詞 employees 是複數用 were。\ntalk、are talking 是現在時態；have talked 是現在完成式，都不能配過去的 walked in。\n中譯：執行長走進來時，員工們正在談論新政策。' },
      { q: 'The board ___ the budget proposal at yesterday\'s meeting.', o: ['approves', 'approved', 'is approving', 'will approve'], a: 1,
        e: 'at yesterday\'s meeting（在昨天的會議上）是過去時間 → approved。\napproves 是現在式；is approving 是現在進行；will approve 是未來，都跟 yesterday 衝突。\n中譯：董事會在昨天的會議上核准了預算提案。' },
      { q: 'The system was unavailable from 2 to 4 p.m. yesterday because the IT staff ___ the software at that time.', o: ['were updating', 'update', 'are updating', 'have updated'], a: 0,
        e: 'yesterday 加 at that time（當時）→ 過去某段時間正在進行，用過去進行式 were updating。\nupdate、are updating 是現在時態；have updated 是現在完成式，不能配 yesterday。\n中譯：昨天下午 2 點到 4 點系統無法使用，因為資訊人員當時正在更新軟體。' },
      { q: 'Ms. Wong ___ her job at the bank two years ago.', o: ['quits', 'has quit', 'was quitting', 'quit'], a: 3,
        e: 'two years ago → 過去簡單式。quit 的過去式還是 quit（三態同形）。\nquits 是現在式；has quit 不能配 ago；was quitting 是「正在辭職」，不合理。\n中譯：黃小姐兩年前辭掉了銀行的工作。' },
      { q: 'The phone rang ___ I was checking my e-mail.', o: ['while', 'during', 'ago', 'last'], a: 0,
        e: '空格後面是完整句子（I was checking…），而且是過去進行式的背景 → 連接詞 while。\nduring 是介系詞，後面只能接名詞；ago、last 不是連接詞，不能連接兩個句子。\n中譯：我在看電子郵件時電話響了。' },
      { q: 'We ___ the contract last month, and the project started right away.', o: ['sign', 'have signed', 'signed', 'were sign'], a: 2,
        e: 'last month → 過去簡單式 signed，也跟後面的 started 一致。\nsign 是現在式；have signed 不能配 last month；were sign 是錯誤組合。\n中譯：我們上個月簽了合約，專案馬上就開始了。' },
    ],
  },
  {
    id: 'v3',
    lv: 1,
    title: '未來式的三種說法',
    learn: '會用三種未來說法，懂時間子句規則',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `多益的公告、行程、Email 大量講「之後要做什麼」。最常考的有兩種：
① 有 tomorrow、next month、soon 這類線索 → 選 will 或 be going to
② **陷阱題**：句子有 when / if / once / until / as soon as 開頭的子句，子句裡面要用**現在式**，不能用 will。這題幾乎每次都考。`,
        ex: [
          ['The new branch will open next spring.', '新分店明年春天開幕。'],
          ['When the shipment arrives, we will notify you.', '貨到的時候我們會通知您。'],
        ],
      },
      {
        h: '三種未來說法比較',
        md: `| 說法 | 什麼時候用 | 例子 |
|---|---|---|
| will＋原形 | 一般預測、當下臨時決定、承諾 | I **will** get some paper.（臨時決定） |
| be going to＋原形 | 已經計畫好、看到跡象的預測 | It **is going to** rain.（看到烏雲） |
| be＋V-ing（現在進行式） | 已經排好的個人行程（有時間、有安排） | I **am meeting** the board next Monday. |

- will 後面一定接**原形**：will open ✓、will to open ✗、will opening ✗
- be going to 三個字都不能少：are going to launch ✓、going to launch ✗（少 be）`,
        ex: [
          ['Don\'t worry, I will get some paper from the supply room.', '別擔心，我去補給室拿些紙來。'],
          ['Look at those clouds. It is going to rain soon.', '你看那些雲，快要下雨了。'],
          ['Mr. Tanaka is flying to Singapore on Friday.', '田中先生星期五要飛新加坡。'],
        ],
      },
      {
        h: '時間、條件子句：用現在式代替未來式',
        md: `這是多益**最愛考**的規則。當句子是「等 A 發生，就會 B」：

- **A（時間/條件子句）用現在式**
- **B（主要子句）才用 will**

| 開頭字 | 意思 |
|---|---|
| when | 當…的時候 |
| if | 如果 |
| once | 一旦 |
| as soon as | 一…就 |
| until / before / after | 直到 / 之前 / 之後 |

- **When** the shipment **arrives** tomorrow, we **will** notify you. ✓
- When the shipment will arrive tomorrow, … ✗

⚠️ 就算有 tomorrow，子句裡還是用現在式！主詞單數記得加 -s。如果子句的意思是被動（被完成），就用現在式被動：Once the renovation **is completed**, …`,
        ex: [
          ['If the weather is bad tomorrow, the event will be postponed.', '如果明天天氣不好，活動會延期。'],
          ['Please wait here until the client signs the documents.', '請在這裡等到客戶簽完文件。'],
          ['Once the renovation is completed, the lobby will look different.', '整修一完成，大廳看起來會完全不同。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **先看有沒有 when、if、once、until、as soon as、before、after**：如果空格在這種子句裡面，就算句子講的是明天，也要用現在式（主詞單數加 -s）。選項裡的 will＋原形幾乎一定是陷阱。

② **空格在主要子句**：看到 tomorrow、next week、next spring、soon 等未來線索，選 will＋原形或 be going to＋原形。這兩種在多益大部分情況意思差不多，考題通常會把其中一種寫成錯的形式（例如少了 be、多了 to），所以重點是檢查形式對不對。

③ **有「已經安排好」的語感**：例如已經排進行事曆、已經訂好機票，可以用現在進行式表示未來。

🧠 小提醒：如果時間子句裡的動作是「被完成、被送達」，要記得用被動的現在式，例如 Once the renovation is completed、When the order is delivered。被動語態第 6 章會再詳細講。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ 子句用 will：if it will rain ✗ → if it rains ✓
- ⚠️ will 後面加 to 或 -ing：will to open ✗、will flying ✗
- ⚠️ be going to 漏 be：We going to launch ✗ → We **are** going to launch ✓
- ⚠️ 「go to」不能代替 going to：It goes to rain ✗`,
      },
    ],
    tips: [
      'when / if / once 子句 → 現在式，不用 will',
      'will 後面一定是原形動詞',
      '已排好的行程 → be＋V-ing',
    ],
    practice: [
      { q: 'When the shipment ___ tomorrow, we will notify you immediately.', o: ['arrives', 'will arrive', 'arrived', 'arriving'], a: 0,
        e: 'when 開頭的時間子句要用現在式代替未來式，就算有 tomorrow 也一樣 → arrives。\nwill arrive 是陷阱，時間子句不用 will；arrived 是過去；arriving 不是完整動詞。\n中譯：貨物明天到的時候，我們會立刻通知您。' },
      { q: 'Look at those dark clouds. It ___ rain soon.', o: ['will be', 'goes to', 'is going to', 'is'], a: 2,
        e: '看到烏雲這個跡象所做的預測 → is going to＋原形 rain。\nwill be rain 多了 be；goes to 不能表未來；is rain 是錯誤組合。\n中譯：你看那些烏雲，快要下雨了。' },
      { q: 'I ___ the board of directors next Monday; the meeting is already on my calendar.', o: ['meets', 'am meeting', 'met', 'meeting'], a: 1,
        e: '已經排進行事曆的個人行程 → 現在進行式表未來 am meeting。\nmeets 是第三人稱單數形，主詞 I 不能用；met 是過去，跟 next Monday 衝突；meeting 少了 be。\n中譯：我下週一要跟董事會開會，這場會議已經排進我的行事曆了。' },
      { q: 'The new branch ___ next spring, according to the press release.', o: ['opened', 'has opened', 'opening', 'will open'], a: 3,
        e: 'next spring 是未來時間 → will open。\nopened 是過去；has opened 是完成式，都跟 next spring 衝突；opening 不是完整動詞。\n中譯：根據新聞稿，新分店將在明年春天開幕。' },
      { q: 'Please do not leave the office until the client ___ the documents.', o: ['will sign', 'signing', 'signed', 'signs'], a: 3,
        e: 'until 開頭的時間子句，用現在式代替未來；主詞 the client 單數 → signs。\nwill sign 是陷阱，時間子句不用 will；signing 不是完整動詞；signed 是過去，跟祈使句 Please do not leave 不搭。\n中譯：在客戶簽好文件之前，請不要離開辦公室。' },
      { q: '"The printer is out of paper." "Don\'t worry, I ___ get some from the supply room."', o: ['will', 'am going', 'going to', 'am'], a: 0,
        e: '聽到問題當下才決定要做 → will＋原形 get。\nam going 少了 to；going to 少了 be；am get 是錯誤組合。\n中譯：「印表機沒紙了。」「別擔心，我去補給室拿一些。」' },
      { q: 'If the weather ___ bad tomorrow, the outdoor event will be postponed.', o: ['will be', 'was', 'is', 'being'], a: 2,
        e: 'if 條件子句用現在式代替未來式；主詞 the weather 單數 → is。\nwill be 是陷阱，條件子句不用 will；was 是過去；being 不是完整動詞。\n中譯：如果明天天氣不好，戶外活動將會延期。' },
      { q: 'Mr. Tanaka ___ to Singapore on Friday; his flight leaves at 8 a.m.', o: ['is flying', 'fly', 'will flying', 'flew'], a: 0,
        e: '已經訂好機票的行程 → 現在進行式表未來 is flying。\nfly 主詞單數要加 -s；will flying 的 will 後面要接原形；flew 是過去，跟 on Friday 的未來安排不搭。\n中譯：田中先生星期五要飛新加坡，他的班機早上 8 點起飛。' },
      { q: 'Once the renovation ___, the lobby will look completely different.', o: ['will complete', 'is completed', 'completes', 'completing'], a: 1,
        e: 'once（一旦）開頭的時間子句用現在式；整修是「被完成」，要用被動 → is completed。\nwill complete 時間子句不用 will；completes 是主動，整修不會自己完成別的東西；completing 不是完整動詞。\n中譯：整修一完成，大廳看起來會完全不同。' },
      { q: 'We ___ launch the product in March, but the date may change.', o: ['going to', 'will to', 'are go to', 'are going to'], a: 3,
        e: '已經有計畫 → be going to＋原形；主詞 We 用 are → are going to。\ngoing to 少了 be；will to 多了 to；are go to 少了 -ing。\n中譯：我們打算三月推出產品，但日期可能會變動。' },
    ],
  },
  {
    id: 'v4',
    lv: 1,
    title: '現在完成式',
    learn: '會用 since、for、yet 判斷完成式',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `現在完成式（have / has ＋ 過去分詞 p.p.）是多益 Part 5 的常客。白話說，它是「**從過去一路連到現在**」的時態：

- 從過去開始，到現在**還在持續**：She **has worked** here since 2019.（現在還在這裡工作）
- 過去做完，但**影響還在現在**：He **has** already **fixed** the copier.（所以現在可以用）
- 到目前為止的**經驗或累計**：So far, 500 people **have registered**.

主詞是 he / she / it / 單數名詞用 **has**，其他用 **have**。`,
        ex: [
          ['Ms. Garcia has worked in accounting since 2019.', '賈西亞小姐從 2019 年起就在會計部工作。'],
          ['The technician has already fixed the copier.', '技術人員已經修好影印機了。'],
        ],
      },
      {
        h: '線索字一覽',
        md: `| 線索字 | 用法 | 例子 |
|---|---|---|
| since＋時間點 | 自從… | since 2019, since last October |
| for＋一段時間 | 持續了… | for six months, for ten years |
| already | 已經（肯定句） | has already fixed |
| yet | 還沒（否定句）、了嗎（疑問句），放句尾 | I haven't received it yet. |
| recently / lately | 最近 | has recently expanded |
| so far / up to now | 到目前為止 | So far, we have sold… |
| over / in the past＋時間 | 過去這段期間 | over the past three years |
| This is the first time… | 這是第一次 | This is the first time we have won… |

⚠️ since 後面接「時間點」，for 後面接「一段時間」，最常被拿來互相陷害。`,
        ex: [
          ['Our team has worked on this project since last October.', '我們團隊從去年十月起就在做這個專案。'],
          ['Sales have grown steadily over the past three years.', '過去三年銷售穩定成長。'],
          ['I haven\'t received the invoice yet.', '我還沒收到發票。'],
        ],
      },
      {
        h: '完成式 vs 過去式：怎麼分',
        md: `判斷關鍵：**句子裡有沒有明確的過去時間點？**

| 有這些 → 過去式 | 有這些 → 現在完成式 |
|---|---|
| yesterday, last year, ago, in 2020, when 子句 | since, for（持續到現在）, so far, already, yet, over the past |

- The manager **approved** the report **yesterday**. ✓
- The manager **has approved** the report yesterday. ✗（完成式不能配明確過去時間）

🧠 記法：過去式是「一張舊照片」，完成式是「一條延伸到現在的線」。`,
        ex: [
          ['Mr. Ito attended the conference in Seoul last year.', '伊藤先生去年參加了首爾的研討會。'],
          ['This is the first time the company has won this award.', '這是公司第一次贏得這個獎。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **先找時間線索**：有 since、for、so far、already、yet、recently、over the past 這類字，優先考慮 have / has＋p.p.；有 yesterday、last、ago、in 2020 這種明確的過去時間，就選過去式。這一步通常就能刪掉一半選項。

② **since 和 for 二選一的題目**：看後面是「時間點」還是「一段時間」。since 接 2019、last October、the merger、Monday；for 接 six months、ten years、a long time。

③ **already 和 yet 二選一的題目**：看句子是肯定句還是否定句。肯定句用 already，通常放在 have 和 p.p. 之間；否定句或疑問句用 yet，通常放在句尾。

④ **檢查 have 還是 has**：主詞單數用 has，複數用 have。小心 sales（銷售額）、staff（員工）這種字，在多益常當複數用。

只要記住「完成式不跟明確的過去時間一起出現」，這章大部分的題目就能拿分。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ 完成式配 ago / yesterday / last：has visited last year ✗
- ⚠️ since / for 搞混：for last October ✗ → since last October ✓
- ⚠️ yet 用在肯定句：He has fixed it yet. ✗ → He has already fixed it. ✓
- ⚠️ has / have 跟主詞不一致：Sales has grown ✗ → Sales **have** grown ✓（sales 是複數）`,
      },
    ],
    tips: [
      'since / for / so far → have / has＋p.p.',
      'ago / yesterday / last＋時間 → 過去式，不用完成式',
      '否定句尾的「還沒」→ yet；肯定句的「已經」→ already',
    ],
    practice: [
      { q: 'Ms. Garcia ___ in the accounting department since 2019.', o: ['works', 'worked', 'has worked', 'is working'], a: 2,
        e: 'since 2019（自從 2019 年）表示從過去持續到現在 → 現在完成式 has worked。\nworks、is working 是現在時態，不能配 since；worked 是過去式，表示已經結束，也不能配 since。\n中譯：賈西亞小姐從 2019 年起就在會計部工作。' },
      { q: 'We ___ the new software for six months now, and the staff are happy with it.', o: ['used', 'have used', 'use', 'are using'], a: 1,
        e: 'for six months now（到現在已經六個月）→ 從過去持續到現在，用現在完成式 have used。\nused 是過去，表示已經沒在用，跟 now 矛盾；use、are using 不能配 for six months 表示持續了多久。\n中譯：我們使用這套新軟體到現在已經六個月了，員工都很滿意。' },
      { q: 'I haven\'t received the invoice from the supplier ___.', o: ['already', 'since', 'ago', 'yet'], a: 3,
        e: '否定句 haven\'t received 的句尾「還沒」→ yet。\nalready 用在肯定句；since 後面要接時間點；ago 要配過去式而且前面要有一段時間。\n中譯：我還沒收到供應商的發票。' },
      { q: 'The company\'s sales ___ steadily over the past three years.', o: ['have grown', 'grew up', 'grow', 'were growing'], a: 0,
        e: 'over the past three years（過去這三年來）→ 現在完成式；sales 是複數用 have → have grown。\ngrew up 是「長大成人」，意思不對；grow 是現在式；were growing 不能配 over the past 這種延續到現在的時間。\n中譯：公司的銷售額在過去三年穩定成長。' },
      { q: 'Mr. Ito ___ the conference in Seoul last year.', o: ['attended', 'has attended', 'attends', 'has been attending'], a: 0,
        e: 'last year 是明確過去時間 → 過去簡單式 attended。\nhas attended、has been attending 是完成式，不能配 last year；attends 是現在式。\n中譯：伊藤先生去年參加了首爾的研討會。' },
      { q: 'The technician has ___ fixed the copier, so you can use it now.', o: ['yet', 'ago', 'already', 'since'], a: 2,
        e: '肯定句、放在 has 和 p.p. 中間的「已經」→ already。\nyet 用在否定句或疑問句，且通常放句尾；ago 要配過去式；since 後面要接時間點。\n中譯：技術人員已經修好影印機了，你現在可以用了。' },
      { q: 'So far, more than 500 people ___ for the workshop.', o: ['register', 'had registered', 'have registered', 'are registering'], a: 2,
        e: 'So far（到目前為止）是現在完成式的線索；people 複數用 have → have registered。\nregister 是現在簡單式，不能表示累計；had registered 是過去完成式，要有過去的基準點；are registering 不能表示到目前為止的累計數字。\n中譯：到目前為止，已經有超過 500 人報名研習會。' },
      { q: 'Our team has worked on this project ___ last October.', o: ['for', 'since', 'during', 'ago'], a: 1,
        e: 'last October 是「時間點」，完成式表示「自從」→ since。\nfor 後面接一段時間（for six months）；during 是「在…期間」，不表示從某時起持續；ago 放在時間後面，而且要配過去式。\n中譯：我們團隊從去年十月就開始做這個專案。' },
      { q: 'This is the first time the company ___ an award for customer service.', o: ['has won', 'wins', 'won', 'is winning'], a: 0,
        e: '固定句型 This is the first time＋現在完成式 → has won。\nwins、is winning 是現在時態；won 是過去式，這個句型要用完成式。\n中譯：這是公司第一次獲得客戶服務獎。' },
      { q: 'The manager ___ the budget report yesterday afternoon.', o: ['has approved', 'approves', 'has been approved', 'approved'], a: 3,
        e: 'yesterday afternoon 是明確過去時間 → 過去簡單式 approved。\nhas approved 完成式不能配 yesterday；approves 是現在式；has been approved 是被動，而且後面有受詞 the budget report，不能用被動。\n中譯：經理昨天下午核准了預算報告。' },
    ],
  },
  {
    id: 'v5',
    lv: 1,
    title: '過去完成式與未來完成式',
    learn: '會用 by the time 等線索選完成式',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `這兩個時態在多益出現頻率不低，而且**線索字非常固定**，看到就能秒選，是很划算的分數。

- **過去完成式**（had＋p.p.）：「過去的過去」。兩件過去的事，**比較早發生的那件**用 had＋p.p.
- **未來完成式**（will have＋p.p.）：「到未來某個時間點時，**已經完成**了」

🧠 記法：had＋p.p. 是「那時候早就…了」；will have＋p.p. 是「到時候就會已經…了」。`,
        ex: [
          ['By the time the guests arrived, we had prepared the room.', '客人到的時候，我們已經把房間準備好了。'],
          ['By the end of next month, we will have trained all new staff.', '到下個月底，我們就會訓練完所有新進員工。'],
        ],
      },
      {
        h: '過去完成式 had＋p.p.',
        md: `| 線索 | 句型 |
|---|---|
| By the time＋過去式 | By the time A **arrived**, B **had** already **done**… |
| before＋過去式 | B **had** done … before A **happened** |
| after＋had＋p.p. | After B **had** done…, A **happened** |
| when＋過去式＋already | When I **got** there, it **had** already **started** |

- 也可以用過去完成進行式（had been＋V-ing）強調「之前持續了一段時間」：The two companies **had been negotiating** for months before the merger was announced.

⚠️ had 後面一定是**過去分詞**：had leave ✗ → had left ✓`,
        ex: [
          ['The train had already left before we reached the station.', '我們到車站前火車就已經開走了。'],
          ['When I got to the meeting, the presentation had already started.', '我到會議時，簡報已經開始了。'],
          ['The client canceled the order after we had shipped it.', '我們出貨之後客戶才取消訂單。'],
        ],
      },
      {
        h: '未來完成式 will have＋p.p.',
        md: `| 線索 | 例子 |
|---|---|
| by＋未來時間 | by next month, by next March, by 2030 |
| by the end of＋未來時間 | by the end of this year |
| By the time＋現在式（指未來） | By the time you **read** this, I **will have left**. |

⚠️ 注意 by the time 後面的時態決定答案：
- By the time 子句是**過去式** → 主要子句用 **had＋p.p.**
- By the time 子句是**現在式**（講未來） → 主要子句用 **will have＋p.p.**

這是延續上一章的規則：時間子句用現在式代替未來。`,
        ex: [
          ['By next March, Ms. Ahn will have worked here for ten years.', '到明年三月，安小姐就在這裡工作滿十年了。'],
          ['By the time you read this e-mail, I will have left for New York.', '你讀到這封信的時候，我已經出發去紐約了。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **先看基準點是過去還是未來**：By the time 後面接的是過去式（arrived、got），還是現在式（read、begins）？by 後面接的是 last year，還是 next month？

② **基準點是過去 → had＋p.p.**：表示在那個過去時間點之前，就已經完成了。例如：客人抵達之前，房間已經準備好了；我們到車站之前，火車已經開走了。

③ **基準點是未來 → will have＋p.p.**：表示到那個未來時間點的時候，就會已經完成了。例如：到下個月底，訓練就會全部完成；到明年三月，就工作滿十年了。

④ **刪掉現在完成式**：have / has＋p.p. 的基準點是「現在」，所以不能配 by the time＋過去式，也不能配 by next month。在這一章的題目裡，它常常是用來混淆你的選項。

整理起來就是：先找出「到什麼時候」，再決定是過去完成還是未來完成，最後確認 had 和 will have 後面都接過去分詞。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ by＋未來時間卻選 had＋p.p.：By next month we had trained… ✗
- ⚠️ by the end of last year（過去）卻選 will have：要用 had＋p.p.
- ⚠️ 用現在完成式代替：By the time he arrived, we have finished. ✗（has / have 不能配過去的基準點）`,
      },
    ],
    tips: [
      'By the time＋過去式 → had＋p.p.',
      'by＋未來時間 → will have＋p.p.',
      '兩件過去的事，先發生的用 had＋p.p.',
    ],
    practice: [
      { q: 'By the time the guests arrived, the staff ___ the conference room.', o: ['prepared', 'had prepared', 'have prepared', 'will have prepared'], a: 1,
        e: 'By the time＋過去式 arrived → 主要子句用過去完成式 had prepared（客人到之前就準備好了）。\nprepared 表達不出「早已完成」，by the time 句型要用完成式；have prepared 是現在完成式，不能配過去基準點；will have prepared 是未來。\n中譯：客人抵達時，員工已經把會議室準備好了。' },
      { q: 'By the end of next month, we ___ all the new employees.', o: ['will have trained', 'had trained', 'have trained', 'trained'], a: 0,
        e: 'By the end of next month 是「到未來某時間點已完成」→ 未來完成式 will have trained。\nhad trained 是過去完成；have trained 是現在完成；trained 是過去，都不能配 next month。\n中譯：到下個月底，我們將已訓練完所有新進員工。' },
      { q: 'The train ___ before we reached the station.', o: ['has already left', 'had already left', 'will already leave', 'already leaves'], a: 1,
        e: '兩件過去的事：火車先開走，我們後到（reached 是過去式）→ 先發生的用 had already left。\nhas already left 是現在完成式，不能配過去的 reached；will already leave 是未來；already leaves 是現在式。\n中譯：我們到車站之前火車就已經開走了。' },
      { q: 'By next March, Ms. Ahn ___ at the firm for ten years.', o: ['works', 'had worked', 'will have worked', 'has worked'], a: 2,
        e: 'By next March（到明年三月）＋for ten years → 到未來時間點已累積十年，用 will have worked。\nworks 是現在式；had worked 是過去完成；has worked 是現在完成，都不能配 next March。\n中譯：到明年三月，安小姐就在這家公司工作滿十年了。' },
      { q: 'The client called to cancel the order after we ___ it.', o: ['had shipped', 'will have shipped', 'have shipped', 'ship'], a: 0,
        e: '先出貨、後來客戶才打電話（called 是過去式）→ 先發生的出貨用 had shipped。\nwill have shipped 是未來；have shipped 是現在完成，不能配過去的 called；ship 是現在式。\n中譯：我們把訂單出貨之後，客戶才打電話來取消。' },
      { q: 'By the time you read this e-mail, I ___ for New York.', o: ['had left', 'leave', 'have left', 'will have left'], a: 3,
        e: 'By the time＋現在式 read（指未來你讀信時）→ 主要子句用未來完成式 will have left。\nhad left 是過去完成，基準點要是過去；leave 是現在式；have left 不能配指向未來的 by the time 子句。\n中譯：你讀到這封信的時候，我已經出發去紐約了。' },
      { q: 'The factory ___ 10,000 units by the end of last year.', o: ['will have produced', 'has produced', 'had produced', 'produces'], a: 2,
        e: 'by the end of last year 是「到過去某時間點已完成」→ 過去完成式 had produced。\nwill have produced 是未來，跟 last year 衝突；has produced 不能配過去時間；produces 是現在式。\n中譯：到去年底，工廠已經生產了一萬件。' },
      { q: 'Before the merger was announced, the two companies ___ for months.', o: ['negotiate', 'had been negotiating', 'will have negotiated', 'have negotiated'], a: 1,
        e: '合併宣布（過去）之前，已經持續談判好幾個月 → 過去完成進行式 had been negotiating。\nnegotiate 是現在式；will have negotiated 是未來；have negotiated 是現在完成，不能配過去的 was announced。\n中譯：合併案宣布之前，兩家公司已經談判了好幾個月。' },
      { q: 'The contractor ___ the construction by the time the new fiscal year begins.', o: ['had completed', 'completes', 'has completed', 'will have completed'], a: 3,
        e: 'by the time＋現在式 begins（指未來）→ 未來完成式 will have completed。\nhad completed 是過去完成；completes 是現在式；has completed 是現在完成，都不能表示「到未來時已完成」。\n中譯：在新會計年度開始之前，承包商將已完成工程。' },
      { q: 'When I got to the meeting, the presentation ___.', o: ['is already starting', 'has already started', 'had already started', 'will have already started'], a: 2,
        e: '我到（got，過去式）之前簡報就開始了 → 先發生的用 had already started。\nis already starting 是現在進行；has already started 是現在完成，不能配過去的 got；will have already started 是未來。\n中譯：我到會議時，簡報已經開始了。' },
    ],
  },
  {
    id: 'v6',
    lv: 1,
    title: '被動語態',
    learn: '會判斷主動或被動，並選對各時態的被動形式',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `商業英文很愛用被動：「報告**被寄出**」「申請**必須被提交**」「合約**將被簽署**」，因為重點是事情，不是誰做的。

多益 Part 5 幾乎每回都有被動題，四個選項常常長這樣：sent / was sent / has sent / sends。

**被動語態 = be 動詞 ＋ 過去分詞（p.p.）**，意思是「主詞**被**…」。`,
        ex: [
          ['The annual report was sent to all shareholders.', '年報已寄給所有股東。'],
          ['Applications must be submitted before May 31.', '申請必須在 5 月 31 日前提交。'],
        ],
      },
      {
        h: '秒判斷：空格後面有沒有受詞',
        md: `最快的判斷法：看空格**後面**。

| 空格後面 | 選 | 例子 |
|---|---|---|
| 直接接名詞（受詞） | 主動 | Mr. Han **presented** the proposal. |
| 沒有受詞（接介系詞、時間、句點） | 被動 | The report **was sent** to all shareholders. |

再加一個常識檢查：主詞能不能自己做這個動作？報告不會自己寄出去 → 被動。

⚠️ by 片語表示「由誰做」：The speech was delivered **by** a well-known economist. 不用 from 或 with。`,
        ex: [
          ['Mr. Han presented the proposal to the board.', '韓先生向董事會提出了提案。（主動，後面有受詞）'],
          ['The keynote speech was delivered by a well-known economist.', '主題演講由一位知名經濟學家發表。'],
        ],
      },
      {
        h: '各時態的被動形式',
        md: `公式不變：**把 be 動詞換成該時態，後面永遠是 p.p.**

| 時態 | 被動形式 | 例子 |
|---|---|---|
| 現在簡單 | am / is / are＋p.p. | Visitors **are required** to wear helmets. |
| 過去簡單 | was / were＋p.p. | The report **was sent** last week. |
| 現在進行 | is / are **being**＋p.p. | The product **is being promoted**. |
| 現在完成 | has / have **been**＋p.p. | The room **has been used** since 8 a.m. |
| 未來 | will **be**＋p.p. | The results **will be discussed**. |
| 助動詞 | must / can / should **be**＋p.p. | The contract will **be signed**. |

🧠 記法：進行被動多一個 being，完成被動多一個 been，助動詞被動多一個 be。`,
        ex: [
          ['The new product line is being promoted by the marketing team.', '新產品線正由行銷團隊推廣中。'],
          ['The broken elevator hasn\'t been repaired yet.', '壞掉的電梯還沒被修好。'],
          ['The survey results will be discussed at next week\'s meeting.', '調查結果將在下週會議上討論。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **看空格後面**：直接接名詞（受詞）→ 主動；接介系詞（to、by、at、in）、時間、或句子結束 → 被動。這一步最快，多數題目到這裡就有答案了。

② **用常識確認**：主詞能不能自己做這個動作？報告不會自己寄、合約不會自己簽、電梯不會自己修，所以都要用被動。反過來，人可以提出提案、可以核准預算，後面有受詞就用主動。

③ **決定時態**：找時間線索（last week、since、at the moment、next week、yet），再套上對應的被動形式：進行式加 being、完成式加 been、will 和其他助動詞後面加 be。

④ **檢查 be 動詞單複數**：The report was、The results will be、Visitors are，be 動詞要跟主詞一致。

⚠️ 特別注意 be required to、be expected to、be asked to 這些固定說法，多益很常出現，意思是「被要求／被預期／被請求去做某事」，一律用被動。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ 被動漏 be：The report sent last week. ✗（變成報告自己寄東西）
- ⚠️ 完成被動漏 been：The room has used ✗ → has **been** used ✓
- ⚠️ 助動詞後面直接接 p.p.：must submitted ✗ → must **be** submitted ✓
- ⚠️ 主動句硬改被動：was presented the proposal ✗（後面有受詞就用主動）`,
      },
    ],
    tips: [
      '沒受詞、主詞不會自己做 → 被動',
      '進行 being、完成 been、助動詞 be＋p.p.',
      '「由某人」→ by＋人',
    ],
    practice: [
      { q: 'The annual report ___ to all shareholders last week.', o: ['sent', 'was sent', 'has sent', 'sends'], a: 1,
        e: '報告不會自己寄，後面沒有受詞（直接接 to…）→ 被動；last week 是過去 → was sent。\nsent 單獨用會變成「報告寄了…」的主動；has sent 是主動完成式；sends 是主動現在式。\n中譯：年報上週已寄給所有股東。' },
      { q: 'All visitors ___ to wear safety helmets in the factory.', o: ['require', 'requiring', 'are required', 'have required'], a: 2,
        e: '訪客是「被要求」戴安全帽，固定說法 be required to＋原形 → are required。\nrequire、have required 是主動，意思變成訪客要求別人；requiring 不是完整動詞。\n中譯：所有訪客在工廠內都必須戴安全帽。' },
      { q: 'The new product line ___ by the marketing team at the moment.', o: ['is promoting', 'is being promoted', 'promotes', 'has promoted'], a: 1,
        e: '產品線是被推廣（by the marketing team），at the moment 表示正在 → 現在進行被動 is being promoted。\nis promoting、promotes、has promoted 都是主動，而且後面沒有受詞。\n中譯：新產品線目前正由行銷團隊推廣中。' },
      { q: 'The meeting room ___ since 8 a.m.', o: ['has been used', 'has used', 'was using', 'uses'], a: 0,
        e: '會議室是被使用；since 8 a.m. 是現在完成式線索 → 完成被動 has been used。\nhas used、was using、uses 都是主動，變成會議室在使用別的東西，而且後面沒有受詞。\n中譯：會議室從早上 8 點起就一直有人在用。' },
      { q: 'The contract will ___ by both parties next Friday.', o: ['sign', 'signing', 'signed', 'be signed'], a: 3,
        e: '合約是被簽署（by both parties），助動詞 will 後面接被動要用 be＋p.p. → be signed。\nsign 是主動；signing 不能接在 will 後面；signed 少了 be。\n中譯：合約將在下週五由雙方簽署。' },
      { q: 'Mr. Han ___ the proposal to the board yesterday.', o: ['presented', 'was presented', 'has been presented', 'being presented'], a: 0,
        e: '空格後面有受詞 the proposal，主詞 Mr. Han 自己提出 → 主動；yesterday → 過去式 presented。\nwas presented、has been presented 是被動，後面不該再接這個受詞；being presented 不是完整動詞。\n中譯：韓先生昨天向董事會提出了提案。' },
      { q: 'Applications must ___ before May 31.', o: ['submit', 'be submitted', 'submitting', 'have submit'], a: 1,
        e: '申請書是被提交，後面沒有受詞 → must＋be＋p.p. → be submitted。\nsubmit 是主動，意思變成申請書去提交東西；submitting 不能接在 must 後面；have submit 是錯誤組合。\n中譯：申請必須在 5 月 31 日前提交。' },
      { q: 'The broken elevator ___ yet.', o: ['hasn\'t been repaired', 'hasn\'t repaired', 'isn\'t repairing', 'didn\'t repair'], a: 0,
        e: '電梯是被修理；yet 是現在完成式線索 → 完成被動否定 hasn\'t been repaired。\nhasn\'t repaired、isn\'t repairing、didn\'t repair 都是主動，變成電梯去修東西。\n中譯：壞掉的電梯還沒修好。' },
      { q: 'The survey results ___ at next week\'s meeting.', o: ['will discuss', 'discussed', 'are discussing', 'will be discussed'], a: 3,
        e: '調查結果是被討論，後面沒有受詞；next week → 未來被動 will be discussed。\nwill discuss、are discussing 是主動；discussed 是過去式，跟 next week 衝突。\n中譯：調查結果將在下週的會議上討論。' },
      { q: 'The keynote speech was delivered ___ a well-known economist.', o: ['from', 'with', 'by', 'of'], a: 2,
        e: '被動句中表示「由誰做」用 by＋人 → by。\nfrom 是「從」；with 是「用（工具）」；of 是「…的」，都不能表示動作的執行者。\n中譯：主題演講由一位知名經濟學家發表。' },
    ],
  },
  {
    id: 'v7',
    lv: 1,
    title: '助動詞＋原形動詞',
    learn: '會用 can、must、should 等助動詞',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `助動詞（modal）是放在動詞前面、幫動詞加上「能力、義務、建議、可能」語氣的字。多益常考兩件事：
① **形式**：助動詞後面一定接**原形動詞**（不加 -s、不加 to、不加 -ing、不用過去式）
② **意思**：must not（禁止）和 don't have to（不必）的差別、could 是 can 的過去式等`,
        ex: [
          ['Employees must wear their ID badges at all times.', '員工必須隨時配戴識別證。'],
          ['You should read the manual before using the machine.', '使用機器前你應該先讀說明書。'],
        ],
      },
      {
        h: '常用助動詞一覽',
        md: `| 助動詞 | 意思 | 例子 |
|---|---|---|
| can / could | 能夠；could 也是 can 的過去式、或客氣請求 | **Could** you send me the file? |
| must | 必須（規定、強烈義務） | You **must** sign in at the front desk. |
| must not | 禁止 | You **must not** smoke inside. |
| should | 應該（建議） | You **should** back up your files. |
| may / might | 可能（might 把握更低） | The flight **might** be delayed. |
| will / would | 將會；would 用在假設、客氣 | If I were you, I **would** ask. |
| have to | 必須（外在規定），會隨主詞變化 | She **has to** leave early. |

⚠️ have to 不是真正的助動詞，所以會變化：I **have to**、she **has to**、過去 **had to**、未來 **will have to**。兩個助動詞不能連用（will must ✗），所以未來的「必須」要寫 **will have to**。`,
        ex: [
          ['Mr. Lee couldn\'t attend yesterday\'s meeting because he was sick.', '李先生昨天生病，沒辦法參加會議。'],
          ['We will have to hire more staff if orders keep increasing.', '訂單如果繼續增加，我們就得多請人。'],
          ['If I were you, I would ask for a discount.', '如果我是你，我會要求打折。'],
        ],
      },
      {
        h: 'must not vs don\'t have to',
        md: `這兩個中文看起來很像，意思完全不同：

| 說法 | 意思 | 例子 |
|---|---|---|
| must not | **禁止**，不可以做 | You **must not** smoke in the building. |
| don't have to | **不必**，可做可不做 | You **don't have to** wear a suit on Fridays. |

🧠 記法：must not 是「紅燈」，don't have to 是「自由選擇」。看到 prohibited（禁止）、not allowed 就選 must not。`,
        ex: [
          ['You must not smoke anywhere inside the building.', '大樓內任何地方都禁止吸菸。'],
          ['You don\'t have to print the tickets; a phone screen is fine.', '你不用印票，手機畫面就可以了。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **空格在助動詞後面**：直接選原形動詞。把加 -s、加 -ed、加 -ing、加 to 的選項全部刪掉，通常只剩一個。這是這章最快拿分的題型。

② **空格就是助動詞本身**：要看意思和時態。過去的事情（yesterday、was sick）用 could、couldn't；禁止的事情（prohibited、not allowed）用 must not；可能但不確定的事情用 may 或 might；給建議用 should。

③ **後面有 to**：表示要選 have to、has to、had to 或 will have to 這類組合，而不是 must 或 can，因為 must 和 can 後面不加 to。

④ **假設語氣**：看到 If I were you，主要子句用 would＋原形，不用 will。這個句型在多益 Email 和建議信中很常見，用來委婉地給建議。

🧠 小提醒：could you、would you 開頭的問句是客氣的請求，不是在講過去，後面一樣接原形動詞。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ 助動詞後加 -s：She can speaks ✗ → can **speak** ✓
- ⚠️ 助動詞後加 to：must to wear ✗（ought to 是例外）
- ⚠️ 助動詞後用 -ing 或過去式：should reading ✗、can returned ✗
- ⚠️ 兩個助動詞連用：will must ✗ → will have to ✓
- ⚠️ have to 忘了配主詞：He have to ✗ → He **has to** ✓`,
      },
    ],
    tips: [
      'can / must / should 後面 → 原形動詞',
      '禁止 → must not；不必 → don\'t have to',
      '未來的「必須」→ will have to',
    ],
    practice: [
      { q: 'Employees must ___ their ID badges at all times.', o: ['wear', 'wears', 'wearing', 'to wear'], a: 0,
        e: '助動詞 must 後面接原形動詞 → wear。\nwears 加了 -s；wearing 是 -ing；to wear 多了 to，都不能接在 must 後面。\n中譯：員工必須隨時配戴識別證。' },
      { q: 'You ___ submit the expense report by Friday; it\'s a company rule.', o: ['has to', 'having to', 'have to', 'must to'], a: 2,
        e: '公司規定 → 必須；主詞 You 用 have to → have to。\nhas to 是第三人稱單數用的；having to 不是完整動詞；must to 多了 to，must 後面直接接原形。\n中譯：你必須在星期五前交出費用報告，這是公司規定。' },
      { q: 'Could you ___ me the updated schedule?', o: ['sending', 'send', 'sent', 'to send'], a: 1,
        e: 'Could you＋原形動詞是客氣的請求 → send。\nsending 是 -ing；sent 是過去式；to send 多了 to，都不能接在 could 後面。\n中譯：可以請你寄更新後的行程表給我嗎？' },
      { q: 'The flight ___ be delayed because of the storm, so please check the status before leaving.', o: ['must to', 'ought', 'should be', 'might'], a: 3,
        e: '因為暴風雨「可能」延誤 → might＋原形 be。\nmust to 多了 to；ought 要寫成 ought to 才能接原形；should be 後面再接 be 會變成 should be be，重複。\n中譯：班機可能因暴風雨延誤，出發前請先查詢航班狀態。' },
      { q: 'Mr. Lee ___ attend yesterday\'s meeting because he was sick.', o: ['can\'t', 'couldn\'t', 'mustn\'t', 'won\'t'], a: 1,
        e: 'yesterday、was sick 都是過去 → can 的過去式否定 couldn\'t（沒辦法）。\ncan\'t 是現在；mustn\'t 是「禁止」，意思不對；won\'t 是未來，跟 yesterday 衝突。\n中譯：李先生昨天生病，所以沒辦法參加會議。' },
      { q: 'Customers can ___ items within 30 days for a full refund.', o: ['returned', 'returning', 'return', 'to return'], a: 2,
        e: '助動詞 can 後面接原形動詞 → return。\nreturned 是過去式；returning 是 -ing；to return 多了 to，都不能接在 can 後面。\n中譯：顧客可以在 30 天內退貨並獲得全額退款。' },
      { q: 'You ___ smoke anywhere inside the building; it is strictly prohibited.', o: ['must not', 'don\'t have to', 'need not', 'might'], a: 0,
        e: '後面說 strictly prohibited（嚴格禁止）→ 禁止用 must not。\ndon\'t have to、need not 是「不必」，跟禁止矛盾；might 是「可能會」，意思不合。\n中譯：大樓內任何地方都不可以吸菸，這是嚴格禁止的。' },
      { q: 'We ___ to hire more staff if orders keep increasing.', o: ['will must', 'must have', 'will have', 'can'], a: 2,
        e: '空格後面是 to hire，未來的「必須」要用 will have to → will have。\nwill must 兩個助動詞不能連用；must have to 也是兩個義務詞疊在一起，不正確；can 後面不能接 to。\n中譯：如果訂單持續增加，我們將必須聘請更多員工。' },
      { q: 'If I were you, I ___ ask for a discount.', o: ['will', 'would', 'am', 'did'], a: 1,
        e: 'If I were you 是假設語氣（跟現在事實相反），主要子句用 would＋原形 → would。\nwill 不能搭配 If I were you；am、did 後面不能直接接原形 ask 表達這個意思。\n中譯：如果我是你，我會要求打折。' },
      { q: 'You should ___ the manual before using the machine.', o: ['reads', 'to read', 'reading', 'read'], a: 3,
        e: '助動詞 should 後面接原形動詞 → read。\nreads 加了 -s；to read 多了 to；reading 是 -ing，都不能接在 should 後面。\n中譯：使用機器前你應該先閱讀說明書。' },
    ],
  },
  {
    id: 'v8',
    lv: 1,
    title: '主詞動詞一致',
    learn: '找出真正的主詞，選對單數或複數動詞',
    sections: [
      {
        h: '為什麼要學？多益怎麼考',
        md: `主詞動詞一致（subject-verb agreement）就是：**主詞單數，動詞用單數形；主詞複數，動詞用複數形**。

規則本身很簡單，但多益會故意把主詞藏起來：在主詞和動詞中間塞一長串介系詞片語，或用 each、the number of 這種容易搞錯的字。

| 主詞 | be 動詞 | 一般動詞（現在式） | 完成式 |
|---|---|---|---|
| 單數 | is / was | 加 -s（contains） | has |
| 複數 | are / were | 原形（contain） | have |`,
        ex: [
          ['The boxes on the top shelf contain old files.', '最上層架子的箱子裡放著舊檔案。'],
          ['The quality of the new products has improved.', '新產品的品質提升了。'],
        ],
      },
      {
        h: '陷阱一：中間夾片語，要找真正主詞',
        md: `主詞後面的 **of…、on…、in…、with…、together with…、along with…、as well as…** 都是「附加說明」，不影響動詞。把它們用手遮住，就看得到真正主詞。

- The boxes [on the top shelf] **contain**… → 主詞 boxes（複數）
- The quality [of the new products] **has**… → 主詞 quality（單數）
- The manager, [together with her assistants], **goes**… → 主詞 manager（單數）

⚠️ 常錯：看到離動詞最近的 shelf、products、assistants 就以為是主詞。`,
        ex: [
          ['The manager, together with her assistants, goes to the trade fair every year.', '經理每年都和助理一起去參加商展。'],
        ],
      },
      {
        h: '陷阱二：特殊主詞',
        md: `| 主詞 | 動詞 | 例子 |
|---|---|---|
| each / every＋單數名詞、each of the＋複數 | 單數 | Each of the applicants **has**… |
| A and B 前面有 every / each | 單數 | Every employee and manager **is**… |
| **the** number of＋複數（…的數量） | 單數 | The number of complaints **has** dropped. |
| **a** number of＋複數（許多…） | 複數 | A number of employees **are**… |
| either A or B / neither A nor B | 跟 **B**（靠近動詞的）一致 | Neither the manager nor the assistants **were**… |
| 集合名詞 team, company, committee（美式） | 通常單數 | The team **launches** its campaign… |

🧠 記法：the number 是「一個數字」→ 單數；a number of 是「很多個」→ 複數。`,
        ex: [
          ['Each of the applicants has an interview next week.', '每位應徵者下週都有面試。'],
          ['A number of employees are working from home this month.', '這個月有不少員工在家工作。'],
          ['Either the sales reports or the budget plan needs to be revised.', '銷售報告或預算計畫其中之一需要修改。'],
        ],
      },
      {
        h: '多益解題三步驟',
        md: `① **找真正的主詞**：把主詞後面的介系詞片語（of…、on…、in…）、插入語（together with…、as well as…、along with…）用手遮住，剩下的第一個名詞才是主詞。多益最常用這招騙你選錯，因為離空格最近的名詞往往跟真正主詞的單複數相反。

② **看有沒有特殊字**：each、every、the number of 一律當單數；a number of 當複數；either…or、neither…nor 看靠近動詞的那一個。

③ **集合名詞**：team、company、committee 在美式英文通常當單數（staff 比較特別，常常當複數用，多益不太會拿它考單複數），如果句子後面出現 its，更可以確定要用單數動詞。

④ **最後套時態**：決定單複數之後，再看時間線索選時態，例如 every year 用現在簡單式、since 用現在完成式。

整理起來：單數主詞配 is、was、has、動詞加 -s；複數主詞配 are、were、have、原形動詞。先定單複數，再定時態，兩個條件都要符合才是答案。`,
      },
      {
        h: '常見錯誤整理',
        md: `- ⚠️ each of the＋複數名詞，就選複數動詞：Each of the applicants have ✗ → **has** ✓
- ⚠️ the number of 配複數：The number of complaints have ✗ → **has** ✓
- ⚠️ neither…nor 跟前面的 A 一致：要看靠近動詞的 B
- ⚠️ 後面有 its 代表把主詞當單數，動詞也要用單數`,
      },
    ],
    tips: [
      '遮住 of / with 片語，再找主詞',
      'each / every / the number of → 單數',
      'either / neither → 動詞跟靠近的 B 一致',
      'a number of＋複數名詞 → 複數動詞',
    ],
    practice: [
      { q: 'Each of the applicants ___ an interview scheduled for next week.', o: ['have', 'has', 'are having', 'were'], a: 1,
        e: 'Each of the＋複數名詞，真正主詞是 Each（每一個）→ 單數動詞 has。\nhave、are having 是複數形；were 是複數過去式，且跟 next week 不搭。\n中譯：每位應徵者下週都排了面試。' },
      { q: 'The number of customer complaints ___ dropped since we hired more staff.', o: ['have', 'are', 'has', 'were'], a: 2,
        e: 'The number of（…的數量）是單數；since 是完成式線索 → has dropped。\nhave 是複數形；are、were 加 dropped 會變成被動，「數量被丟下」不合理，而且也不能配 since。\n中譯：自從我們多請了人手，客訴的數量已經下降了。' },
      { q: 'A number of employees ___ working from home this month.', o: ['is', 'are', 'has', 'was'], a: 1,
        e: 'A number of＋複數名詞＝「許多…」，當複數 → are working。\nis、was 是單數形；has working 是錯誤組合。\n中譯：這個月有不少員工在家工作。' },
      { q: 'The boxes on the top shelf ___ old financial files.', o: ['contain', 'contains', 'containing', 'is containing'], a: 0,
        e: '遮住 on the top shelf，真正主詞是 The boxes（複數）→ contain。\ncontains 是單數形（被 shelf 騙了）；containing 不是完整動詞；is containing 單數而且 contain 是狀態動詞不用進行式。\n中譯：最上層架子上的箱子裡放著舊的財務檔案。' },
      { q: 'Neither the manager nor the assistants ___ aware of the schedule change.', o: ['was', 'is', 'were', 'has'], a: 2,
        e: 'neither A nor B，動詞跟靠近的 B（the assistants，複數）一致 → were。\nwas、is 是單數形；has aware 是錯誤組合，aware 是形容詞要接 be 動詞。\n中譯：經理和助理們都不知道行程變更了。' },
      { q: 'Every employee and manager ___ required to attend the safety training.', o: ['are', 'were', 'have', 'is'], a: 3,
        e: '前面有 Every，就算用 and 連接兩個名詞，也當單數 → is。\nare、were 是複數形；have required 是主動，變成「員工要求參加」，意思不對。\n中譯：每位員工和主管都必須參加安全訓練。' },
      { q: 'The quality of the new products ___ improved significantly.', o: ['has', 'have', 'are', 'were'], a: 0,
        e: '遮住 of the new products，真正主詞是 The quality（單數）→ has improved。\nhave 是複數形（被 products 騙了）；are、were 也是複數形。\n中譯：新產品的品質大幅提升了。' },
      { q: 'Either the sales reports or the budget plan ___ to be revised.', o: ['need', 'needs', 'needing', 'are needing'], a: 1,
        e: 'either A or B，動詞跟靠近的 B（the budget plan，單數）一致 → needs。\nneed 是複數形；needing 不是完整動詞；are needing 是複數，且 need 通常不用進行式。\n中譯：銷售報告或預算計畫其中之一需要修改。' },
      { q: 'The marketing team ___ its new campaign at the start of every quarter.', o: ['launch', 'launching', 'have launched', 'launches'], a: 3,
        e: '集合名詞 team 在美式英文當單數，後面的 its 也證明是單數；every quarter 是習慣 → launches。\nlaunch、have launched 是複數形；launching 不是完整動詞。\n中譯：行銷團隊每季初都會推出新的宣傳活動。' },
      { q: 'The manager, together with her assistants, ___ to the trade fair every year.', o: ['goes', 'go', 'going', 'are going'], a: 0,
        e: 'together with her assistants 是附加說明，遮住後主詞是 The manager（單數）；every year 是習慣 → goes。\ngo、are going 是複數形（被 assistants 騙了）；going 不是完整動詞。\n中譯：經理每年都會和她的助理們一起去參加商展。' },
    ],
  },
];
