// 第 3 級：衝 900 分（多益 850～990 的難題）
export const CH_X = [
  {
    id: 'x1',
    lv: 3,
    title: '詞性判斷題技巧',
    learn: '看字尾＋看空格位置，3 秒判斷要填哪個詞性',
    sections: [
      {
        h: '為什麼詞性題是送分題也是陷阱題',
        md: `多益 Part 5 每次大概有 6～8 題是「四個選項長得幾乎一樣，只差字尾」，例如 analyze / analysis / analytical / analytically。這種題目**不用看懂整句**，只要看空格前後兩三個字就能解，是最該拿滿分的題型。

但 900 分的題目會加陷阱：
- 字尾 -ly 不一定是副詞（timely、costly 其實是形容詞）
- 同一個字根有「人」和「事物」兩種名詞（applicant 申請人／application 申請書）
- 空格前後被插入很長的修飾語，讓你看不出位置

所以要練兩件事：① 認字尾 ② 看位置。`,
      },
      {
        h: '常見字尾表',
        md: `| 詞性 | 常見字尾 | 例子 |
|---|---|---|
| 名詞（事物） | -tion / -sion / -ment / -ness / -ity / -ance / -ence / -al | completion, payment, awareness, capacity, approval |
| 名詞（人） | -er / -or / -ant / -ent / -ee / -ist | supervisor, applicant, resident, trainee, analyst |
| 形容詞 | -ive / -ous / -able / -ible / -al / -ful / -ic / -ary | effective, various, reliable, financial, economic |
| 動詞 | -ize / -ify / -en / -ate | finalize, clarify, broaden, evaluate |
| 副詞 | 形容詞＋-ly | efficiently, promptly, relatively |

⚠️ 例外要背：**-al** 同時是形容詞字尾（financial）也是名詞字尾（approval, proposal, arrival, renewal）。
⚠️ **-ly 結尾的形容詞**：timely 及時的、costly 昂貴的、friendly 友善的、orderly 有秩序的、likely 可能的、lively 活潑的、weekly / monthly 每週的／每月的。它們後面接名詞或放在 be 動詞後面，例如 a timely reply、The repair was costly.`,
        ex: [
          ['We appreciate your timely response to our inquiry.', '感謝您及時回覆我們的詢問。'],
          ['Relocating the warehouse would be extremely costly.', '搬遷倉庫會非常昂貴。'],
          ['The approval of the budget is expected next week.', '預算的核准預計在下週。'],
        ],
      },
      {
        h: '看空格位置決定詞性',
        md: `把空格前後的字圈起來，套下面的表：

| 空格位置 | 要填 | 例子 |
|---|---|---|
| 冠詞／所有格＋___＋名詞 | 形容詞 | a ___ increase → significant |
| 冠詞／所有格＋___＋of / 動詞 | 名詞 | the ___ of the plan → implementation |
| be 動詞＋___（後面沒東西） | 形容詞（或 p.p.） | The plan is ___ → feasible |
| be／have＋___＋p.p. | 副詞 | was ___ approved → unanimously |
| 助動詞／to＋___ | 原形動詞 | will ___ the terms → clarify |
| ___＋形容詞 | 副詞 | ___ expensive → relatively |
| 完整句子＋___（句尾） | 副詞 | respond ___ → promptly |

🧠 記法：**名詞前放形容詞，形容詞／動詞前放副詞，冠詞後面沒形容詞就是名詞。**`,
        ex: [
          ['The proposal was unanimously approved by the board.', '提案獲得董事會一致通過。'],
          ['The legal team will clarify the terms before signing.', '法務團隊會在簽約前釐清條款。'],
          ['The hotel is relatively inexpensive for its location.', '以地段來說，這間飯店相對便宜。'],
        ],
      },
      {
        h: '人 vs 事物名詞',
        md: `位置判斷出「要名詞」之後，還要看**意思**：後面的動詞是人做的事，還是事物的狀態？

| 人 | 事物 |
|---|---|
| applicant 申請人 | application 申請（書） |
| participant 參加者 | participation 參與 |
| supervisor 主管 | supervision 監督 |
| attendee 出席者 | attendance 出席（人數） |
| employee 員工 | employment 雇用 |

判斷方法：看動詞。**submit, attend, receive an email, be required to...** 這類需要「人」去做的動作，主詞就要選人。

⚠️ 常錯：All applications must submit... ← 申請書不會自己交件，要用 applicants。
⚠️ 常錯：看到 -ly 就選副詞。先確認位置是不是在名詞前，是的話要選形容詞（timely、costly）。`,
        ex: [
          ['All applicants must submit a portfolio by Friday.', '所有申請人都必須在週五前繳交作品集。'],
          ['Participation in the survey is voluntary.', '參與問卷調查是自願的。'],
        ],
      },
    ],
    tips: [
      '名詞前→形容詞；be＋___＋p.p.→副詞；助動詞後→原形動詞',
      '冠詞＋___＋of／動詞 → 名詞',
      'timely、costly、friendly 是形容詞，不是副詞',
      '主詞要能做動作（submit、attend）→ 選「人」名詞',
    ],
    practice: [
      { q: "The marketing team conducted a thorough ___ of customer feedback before redesigning the product line.", o: ["analyze", "analysis", "analytical", "analytically"], a: 1,
        e: "a thorough（冠詞＋形容詞）後面、介系詞 of 前面，要放名詞 → analysis。\nanalyze 是動詞；analytical 是形容詞；analytically 是副詞，都不能當冠詞後的中心名詞。\n中譯：行銷團隊在重新設計產品線前，對顧客回饋做了徹底的分析。" },
      { q: "Ms. Tanaka's ___ response to the client's complaint helped the firm retain the account.", o: ["timeliness", "timelessly", "times", "timely"], a: 3,
        e: "所有格 Ms. Tanaka's＋___＋名詞 response，要形容詞 → timely（及時的），這是 -ly 結尾的形容詞。\ntimeliness 是名詞；timelessly 是副詞（而且意思是永恆地）；times 是名詞複數，都不能修飾 response。\n中譯：田中女士對客戶抱怨的及時回應，幫公司保住了這個客戶。" },
      { q: "All ___ for the regional sales manager position must submit two letters of reference by Friday.", o: ["applicants", "applications", "apply", "applicable"], a: 0,
        e: "All＋___ 是主詞，後面動詞 must submit（繳交）是「人」做的動作 → applicants（申請人）。\napplications 是申請書，不會自己繳交推薦信；apply 是動詞；applicable 是形容詞。\n中譯：所有應徵區域業務經理職位的人，都必須在週五前繳交兩封推薦信。" },
      { q: "The new inventory software has made the ordering process considerably more ___.", o: ["efficiency", "efficiently", "efficient", "efficiencies"], a: 2,
        e: "make＋受詞＋形容詞（讓某物變得…），more 後面接形容詞比較級 → more efficient。\nefficiency、efficiencies 是名詞；efficiently 是副詞，不能當受詞補語描述 process。\n中譯：新的庫存軟體讓訂購流程變得有效率得多。" },
      { q: "Employees are encouraged to ___ their workstations to suit their individual needs.", o: ["customary", "customize", "custom", "customization"], a: 1,
        e: "to＋___＋受詞 their workstations，要原形動詞 → customize（客製化，-ize 動詞字尾）。\ncustomary 是形容詞（慣例的）；custom 是名詞／形容詞，沒有動詞用法；customization 是名詞。\n中譯：公司鼓勵員工依個人需求調整自己的工作區。" },
      { q: "Because of its projected costs, the expansion proposal was ___ rejected by the board of directors.", o: ["unanimous", "unanimity", "unanimousness", "unanimously"], a: 3,
        e: "be 動詞 was＋___＋過去分詞 rejected，中間要副詞 → unanimously（一致地）。\nunanimous 是形容詞；unanimity、unanimousness 是名詞，都不能修飾動詞 rejected。\n中譯：由於預估成本太高，擴張提案被董事會一致否決。" },
      { q: "Despite the ___ costly renovation, the hotel expects to recover its investment within three years.", o: ["relatively", "relative", "relativity", "relation"], a: 0,
        e: "the＋___＋costly（形容詞）＋renovation，修飾形容詞 costly 要用副詞 → relatively（相對地）。注意 costly 本身是形容詞。\nrelative 是形容詞，兩個形容詞連在一起意思不通；relativity、relation 是名詞。\n中譯：儘管翻修費用相對昂貴，飯店預計三年內就能回收投資。" },
      { q: "Replacing the entire network would be ___, so the IT department recommended upgrading only the servers.", o: ["costliness", "costs", "costly", "cost-effectively"], a: 2,
        e: "be 動詞 would be 後面沒有名詞，要形容詞當補語 → costly（昂貴的，-ly 結尾的形容詞）。\ncostliness 是名詞、costs 是名詞複數，主詞「更換網路」不等於「成本」；cost-effectively 是副詞，不能放在 be 後當補語。\n中譯：更換整個網路會很昂貴，所以 IT 部門建議只升級伺服器。" },
      { q: "Before the agreement is signed, the legal department will ___ several of its terms.", o: ["clarity", "clarification", "clarifiable", "clarify"], a: 3,
        e: "助動詞 will＋___＋受詞 several of its terms，要原形動詞 → clarify（-ify 動詞字尾）。\nclarity、clarification 是名詞；clarifiable 是形容詞，都不能接在 will 後面。\n中譯：在協議簽署前，法務部會釐清其中幾項條款。" },
      { q: "Each ___ will receive a confirmation email once the registration fee has been processed.", o: ["participation", "participant", "participate", "participatory"], a: 1,
        e: "Each 後面要單數可數名詞當主詞，而且「收到確認信」的是人 → participant（參加者）。\nparticipation 是事物名詞（參與），不會收 email，而且不可數；participate 是動詞；participatory 是形容詞。\n中譯：報名費處理完成後，每位參加者都會收到確認信。" },
    ],
  },
  {
    id: 'x2',
    lv: 3,
    title: '分詞構句與減化子句',
    learn: '分詞構句選對形式，抓出主詞不一致的陷阱',
    sections: [
      {
        h: '什麼是分詞構句、多益怎麼考',
        md: `分詞構句就是把「副詞子句」縮短。原本：

When she submitted the report, she attached the receipts.

兩邊主詞都是 she，就可以把前面的連接詞和主詞省掉、動詞改成分詞：

**Submitting the report, she attached the receipts.**

多益很愛在句首放一個空格，給你 V-ing、p.p.、Having p.p.、Having been p.p. 四個選項，要你判斷**主動還被動、先發生還同時**。另一種題目是空格在後半句，要你選「主詞跟前面分詞一致」的那個子句。`,
        ex: [
          ['Having completed the audit, the team submitted its findings.', '完成稽核後，團隊提交了調查結果。'],
          ['When submitting the form, please include your employee ID.', '繳交表格時，請附上員工編號。'],
        ],
      },
      {
        h: '四種形式怎麼選',
        md: `先找出**主要子句的主詞**，再問：這個主詞是「做」這個動作，還是「被」做？

| 形式 | 意思 | 例子 |
|---|---|---|
| V-ing | 主動，同時發生 | Reviewing the data, the analyst found an error. |
| p.p. | 被動 | Founded in 1998, the company... |
| Having p.p. | 主動，而且先做完 | Having signed the contract, Mr. Lee left. |
| Having been p.p. | 被動，而且先完成 | Having been delayed twice, the flight was canceled. |

連接詞也可以留著，讓意思更清楚：**When / While / After / Before / Since＋V-ing**，或 **If / Unless / Once / As＋p.p.**。

| 常見固定說法 | 意思 |
|---|---|
| unless otherwise stated / noted | 除非另有說明 |
| as discussed / as requested | 如討論的／如要求的 |
| if needed / when necessary | 如有需要 |
| once approved | 一旦核准 |`,
        ex: [
          ['Founded in 1998, the company now has offices in twelve countries.', '這家公司成立於 1998 年，現在在 12 國設有辦公室。'],
          ['Unless otherwise stated, all prices include tax.', '除非另有說明，所有價格均含稅。'],
          ['If maintained properly, the machine will last for decades.', '如果保養得當，這台機器可以用幾十年。'],
        ],
      },
      {
        h: '主詞一致才能省略（懸垂分詞陷阱）',
        md: `分詞構句省略的主詞，**一定要等於主要子句的主詞**，否則就是錯的（叫做「懸垂分詞」，白話就是分詞找不到主人）。

❌ Having reviewed the applications, **a shortlist** was prepared.
→ 名單不會自己審查申請書。

✅ Having reviewed the applications, **the committee** prepared a shortlist.

🧠 記法：把分詞前面補上主要子句的主詞，唸唸看通不通。「a shortlist having reviewed...」不通，就刪掉。`,
        ex: [
          ['Having reviewed the applications, the committee prepared a shortlist.', '審查完申請書後，委員會擬出了一份入圍名單。'],
        ],
      },
      {
        h: '關係子句減化',
        md: `名詞後面的 who / which / that 子句也可以縮短：

| 原本 | 減化後 | 規則 |
|---|---|---|
| employees who wish to attend | employees **wishing** to attend | 主動 → V-ing |
| the documents that were distributed | the documents **distributed** | 被動 → p.p. |
| a service, which allows guests to... | a service, **allowing** guests to... | 補充說明結果 → , V-ing |

⚠️ 常錯：名詞後面已經有主要動詞了，空格又填一個有時態的動詞（例如 were distributed），句子就有兩個動詞。
⚠️ 常錯：看到 Not 開頭就慌。Not＋V-ing 只是否定的分詞構句：Not knowing the password, he called IT.`,
        ex: [
          ['Any employee wishing to attend should register by Monday.', '想參加的員工請在週一前報名。'],
          ['The documents distributed at the meeting contained errors.', '會議上發的文件有錯誤。'],
          ['Not knowing the password, he called the IT help desk.', '他不知道密碼，所以打電話給 IT 服務台。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `看到分詞構句題，照這三步走：

① **找主要子句的主詞**：逗號後面那個名詞是誰？如果空格本身在後半句，就先看前面的分詞是什麼動作，再找「能做這個動作」的主詞。
② **主動還被動**：主詞自己去做 → V-ing；主詞被人處理 → p.p.。最快的判斷法是看空格後面**有沒有受詞**：有受詞通常是主動（V-ing / Having p.p.），沒有受詞而且主詞是東西，通常是被動（p.p.）。
③ **時間先後**：兩件事同時發生用 V-ing；前一件明顯先做完（After...、完成後才寄出）用 Having p.p.。

⚠️ 陷阱一：選項裡放一個「有時態的動詞」（were distributed、wishes），看起來很順，但句子已經有主要動詞了，再放一個就變兩個動詞。
⚠️ 陷阱二：英文母語者口語也常寫懸垂分詞，但多益是正式書面英文，一律以「主詞一致」為準。`,
      },
    ],
    tips: [
      '主詞自己做→V-ing；主詞被做→p.p.',
      '先完成再做下一件事 → Having p.p.',
      '後半句要選「能做前面那個動作」的人當主詞',
      'unless otherwise stated、once approved 用 p.p.',
    ],
    practice: [
      { q: "___ the quarterly report, Mr. Lee forwarded it to the department heads for review.", o: ["Completed", "Having been completed", "Having completed", "Being completed"], a: 2,
        e: "主詞 Mr. Lee 是「完成報告」的人（主動），而且先完成才寄出 → Having completed（主動＋先發生），後面還有受詞 the quarterly report。\nCompleted、Having been completed、Being completed 都是被動，表示 Mr. Lee 被完成，而且被動後面不能直接接受詞。\n中譯：完成季報後，李先生把它轉寄給各部門主管審閱。" },
      { q: "When ___ the expense report, please attach all original receipts.", o: ["submitted", "submitting", "submit", "to submit"], a: 1,
        e: "When＋分詞構句，省略的主詞是 you（祈使句 please attach 的主詞），you 主動繳交報告，後面有受詞 → submitting。\nsubmitted 是被動，後面不能接受詞 the expense report；submit、to submit 不能直接接在 When 後面形成子句。\n中譯：繳交費用報告時，請附上所有收據正本。" },
      { q: "___ in 1998, Westfield Logistics has grown into one of the largest freight providers in Asia.", o: ["Founding", "Founded", "Having founded", "To found"], a: 1,
        e: "主詞 Westfield Logistics 是「被創立」的 → 被動 p.p. Founded。\nFounding、Having founded 是主動，表示公司去創立別的東西，而且後面沒有受詞；To found 表目的，意思不通。\n中譯：西田物流成立於 1998 年，已經成長為亞洲最大的貨運公司之一。" },
      { q: "If ___ properly, the industrial printer should remain in service for at least ten years.", o: ["maintaining", "maintain", "to maintain", "maintained"], a: 3,
        e: "If 後省略了 it is，主詞印表機是「被保養」的 → maintained。\nmaintaining 是主動，表示印表機去保養別人，而且後面沒有受詞；maintain、to maintain 不能直接接在 If 後面。\n中譯：如果保養得當，這台工業印表機至少可以使用十年。" },
      { q: "The documents ___ at yesterday's board meeting contained several calculation errors.", o: ["distributing", "were distributed", "distributed", "to distribute"], a: 2,
        e: "句子主要動詞是 contained，空格是減化的關係子句（which were distributed），文件是「被發」的 → distributed。\ndistributing 是主動，文件不會自己發東西；were distributed 會讓句子出現兩個主要動詞；to distribute 表示「要去發」，跟 yesterday 的時間不合。\n中譯：昨天董事會上發的文件有好幾個計算錯誤。" },
      { q: "Having reviewed all forty applications, ___.", o: ["a shortlist of five candidates was prepared", "the hiring committee prepared a shortlist of five candidates", "the applications were narrowed down to five", "five candidates were selected for interviews"], a: 1,
        e: "分詞構句省略的主詞必須等於後半句主詞，而「審查申請書」的必須是人 → the hiring committee。\n其他三個主詞分別是 a shortlist、the applications、five candidates，都不可能去審查申請書，是懸垂分詞的錯誤。\n中譯：審查完全部 40 份申請後，招募委員會擬出了五位候選人的名單。" },
      { q: "Unless otherwise ___, all prices listed in the catalog include standard shipping.", o: ["stated", "stating", "state", "to state"], a: 0,
        e: "固定說法 unless otherwise stated（除非另有說明），省略 it is，事情是「被說明」→ p.p. stated。\nstating 是主動，後面沒有受詞；state、to state 不能接在 unless otherwise 後面。\n中譯：除非另有說明，目錄上列出的所有價格都含標準運費。" },
      { q: "The hotel offers a free airport shuttle, ___ guests to reach the terminal in under twenty minutes.", o: ["allowed", "which allow", "being allowed", "allowing"], a: 3,
        e: "逗號後補充前面整件事帶來的結果，用主動分詞 → allowing guests to...（讓客人可以…）。\nallowed、being allowed 是被動，後面不能接受詞 guests；which allow 的先行詞 a shuttle 是單數，動詞要 allows，主動詞不一致。\n中譯：飯店提供免費機場接駁車，讓客人不到二十分鐘就能抵達航廈。" },
      { q: "Not ___ the new refund procedures, several cashiers made errors during their first week.", o: ["understood", "understanding", "understand", "having been understood"], a: 1,
        e: "Not＋V-ing 是否定的分詞構句，省略的主詞是 several cashiers，收銀員主動「理解」程序，後面有受詞 → understanding。\nunderstood、having been understood 是被動，表示收銀員被理解，而且後面不能接受詞；understand 不能直接放在句首當修飾語。\n中譯：由於不了解新的退款流程，好幾位收銀員在第一週出了錯。" },
      { q: "Any employee ___ to attend the leadership seminar should notify Human Resources by Monday.", o: ["wishing", "wished", "wishes", "is wishing"], a: 0,
        e: "主要動詞是 should notify，空格是減化的關係子句（who wishes），員工主動「想要」→ wishing。\nwished 是被動或過去式，意思不通；wishes、is wishing 會讓句子有兩個主要動詞。\n中譯：任何想參加領導力研討會的員工，都應在週一前通知人資部。" },
    ],
  },
  {
    id: 'x3',
    lv: 3,
    title: '假設語氣',
    learn: '看時間選對假設語氣，秒解省略 if 的倒裝',
    sections: [
      {
        h: '假設語氣在多益怎麼考',
        md: `假設語氣就是「講不是事實的事」：如果我是你、要是當初有做……。英文用「**時態往過去退一格**」表示「這不是真的」。

多益常考三種：
① 給你 if 子句，選主要子句的動詞（或反過來）
② **省略 if 的倒裝**：Should you..., Had we..., Were it not for...
③ 特殊句型：It is time..., I wish..., Without...

只要把下面的公式表背熟，這類題 5 秒就能解。`,
      },
      {
        h: '三種公式表',
        md: `| 種類 | if 子句 | 主要子句 | 例子 |
|---|---|---|---|
| 與現在事實相反 | If＋S＋過去式（be 一律 were） | would / could＋原形 | If I were you, I would accept. |
| 與過去事實相反 | If＋S＋had＋p.p. | would / could have＋p.p. | If it had arrived, we would have met the deadline. |
| 混合（過去沒做，影響現在） | If＋S＋had＋p.p. | would＋原形（常配 now / by now） | If we had hired him, he would be our manager now. |
| 未來萬一 | If＋S＋should＋原形 | 祈使句 / will | If you should need help, call me. |

🧠 記法：**時間往前退一格**。現在→過去式，過去→過去完成式。`,
        ex: [
          ['If I were in your position, I would accept the transfer.', '如果我是你，我會接受調職。'],
          ['If the shipment had arrived on time, we would have met the deadline.', '如果貨準時到，我們就能趕上截止日。'],
          ['If the board had approved the budget, the factory would be operating by now.', '如果董事會當初通過預算，工廠現在早就在運作了。'],
        ],
      },
      {
        h: '省略 if 的倒裝（多益最愛）',
        md: `把 if 拿掉，助動詞搬到主詞前面。意思完全一樣，但比較正式，所以 Email、公告裡超常見。

| 原句 | 倒裝 |
|---|---|
| If you should have any questions | **Should you** have any questions, please contact us. |
| If we had known | **Had we** known, we would have... |
| If it were not for your support | **Were it not for** your support, ... |
| If it had not been for | **Had it not been for** ..., ... |
| If the company were to raise prices | **Were the company to** raise prices, ... |

⚠️ 常錯：倒裝之後**不能再寫 if**（If had we known ✗）。
⚠️ 常錯：Were it not for 的 Were 不會因為主詞是 it 而改成 Was。`,
        ex: [
          ['Should you have any questions, please contact our support team.', '如有任何問題，請聯絡我們的客服團隊。'],
          ['Had we known about the strike, we would have rescheduled the delivery.', '要是我們早知道罷工，就會改期送貨了。'],
          ['Were it not for our sponsors, this event would not be possible.', '要不是有贊助商，這個活動不可能舉辦。'],
        ],
      },
      {
        h: '其他特殊句型',
        md: `| 句型 | 公式 | 例子 |
|---|---|---|
| 早該做了 | It is (high) time＋S＋過去式 | It is time we updated the system. |
| 但願（現在） | I wish＋S＋過去式 | I wish I had more time. |
| 但願（過去） | I wish＋S＋had p.p. | I wish I had attended the meeting. |
| 要不是 | Without / But for＋N, ... would (have)... | Without your help, we would have failed. |
| 好像 | as if＋S＋were / 過去式 | He acts as if he were the boss. |

⚠️ 常錯：Without 句沒有 if 子句，要看「時間線索」決定用 would＋原形還是 would have＋p.p.。`,
        ex: [
          ['It is high time the company replaced its filing system.', '公司早就該更換檔案系統了。'],
          ['I wish I had attended the conference last week.', '真希望我上週有去參加研討會。'],
          ['Without the quick response, the damage would have been worse.', '要不是反應快，損害會更嚴重。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `假設語氣題的解題順序：

① **先找另一半子句的動詞**：題目一定會給你 if 子句或主要子句其中一邊。看到 would have p.p. 就知道是過去，看到 would＋原形就是現在（或混合）。
② **找時間副詞**：last year、yesterday 是過去；now、by now、currently 是現在。if 子句講過去、主要子句講現在，就是混合假設，這是 900 分常考的變化。
③ **句首空格先想倒裝**：題目句首是空格、後面直接接主詞（___ you have...、___ we known...），幾乎一定是省略 if 的倒裝，從 Should / Had / Were 三個裡面選。

| 句首空格後面 | 選 |
|---|---|
| 主詞＋原形動詞（you have） | Should |
| 主詞＋p.p.（we known） | Had |
| it not for / 主詞＋to V | Were |

⚠️ 陷阱：選項裡常放 If，但 If we known 少了 had，文法不完整。看到後面是 p.p. 卻沒有 had，就一定要選 Had。`,
      },
    ],
    tips: [
      'had p.p. 配 would have p.p.；過去式配 would＋原形',
      'Should you / Had we / Were it 開頭 = 省略 if 的假設',
      '主要句有 now / by now → 混合假設 would＋原形',
      'It is time＋S＋過去式；I wish 看時間退一格',
    ],
    practice: [
      { q: "If the replacement parts ___ on time, we would have met the client's production deadline.", o: ["arrived", "have arrived", "would arrive", "had arrived"], a: 3,
        e: "主要子句是 would have met（與過去事實相反），if 子句要用過去完成式 → had arrived。\narrived 是與現在相反的形式，時間對不上；have arrived 不能用在假設語氣；would arrive 不能放在 if 子句裡。\n中譯：如果替換零件準時到貨，我們就能趕上客戶的生產截止日了。" },
      { q: "___ you have any questions about your order, please contact our customer service team at extension 214.", o: ["Had", "Should", "Were", "Would"], a: 1,
        e: "後面是 you have（原形 have）＋祈使句 please contact，是「萬一有問題」的未來假設，省略 if 倒裝 → Should you have...。\nHad you have 文法錯（Had 後要 p.p.）；Were you have 錯（Were 後要 to V 或名詞／形容詞）；Would 不能這樣倒裝成條件句。\n中譯：如對訂單有任何問題，請撥分機 214 聯絡客服團隊。" },
      { q: "___ we known about the road closure, we would have scheduled the delivery for a different day.", o: ["Had", "Have", "If", "Should"], a: 0,
        e: "主要子句 would have scheduled 是與過去相反，if 子句應為 If we had known，省略 if 倒裝 → Had we known。\nHave we known 是疑問句形式；If we known 缺少 had；Should we known 文法錯（should 後要原形）。\n中譯：要是我們早知道道路封閉，就會把送貨排在別天了。" },
      { q: "___ it not for the generous support of our sponsors, this annual conference would not be possible.", o: ["Without", "If", "Were", "Unless"], a: 2,
        e: "固定倒裝 Were it not for...（要不是有…），等於 If it were not for，主要子句 would not be 是與現在相反。\nWithout it not for、If it not for（少了 were）、Unless it not for 都不成句。\n中譯：要不是有贊助商的大力支持，這場年度研討會不可能舉辦。" },
      { q: "If I ___ in your position, I would accept the offer from the Singapore office without hesitation.", o: ["am", "will be", "were", "have been"], a: 2,
        e: "主要子句 would accept，加上「如果我是你」不可能是事實 → 與現在事實相反，be 動詞一律用 were。\nam 是一般條件句，配 will 不配 would；will be 不能放 if 子句；have been 不是假設語氣形式。\n中譯：如果我是你，我會毫不猶豫接受新加坡分公司的職缺。" },
      { q: "If the board had approved the budget last spring, the new factory ___ at full capacity by now.", o: ["will operate", "would be operating", "is operating", "had operated"], a: 1,
        e: "if 子句是過去（last spring, had approved），主要子句有 by now 表示現在 → 混合假設：would＋原形（這裡是進行式 would be operating）。\nwill operate、is operating 是事實語氣，跟 had approved 不搭；had operated 不能當假設語氣的主要子句。\n中譯：如果董事會去年春天就通過預算，新工廠現在早已滿載運作了。" },
      { q: "Given the frequent errors, it is high time the company ___ its outdated filing system.", o: ["replaced", "replace", "will replace", "has replaced"], a: 0,
        e: "It is (high) time＋S＋過去式（表示「早該做了，但還沒做」）→ replaced。\nreplace、will replace、has replaced 都不是這個句型要求的過去式。\n中譯：考慮到錯誤頻繁，公司早就該更換過時的檔案系統了。" },
      { q: "I wish I ___ the trade show in Tokyo last week; several competitors unveiled impressive new products there.", o: ["attended", "would attend", "have attended", "had attended"], a: 3,
        e: "I wish 講過去（last week）沒做到的事，時間要往前退一格 → 過去完成式 had attended。\nattended 用於 I wish 表示與「現在」相反，跟 last week 不合；would attend 指未來的願望；have attended 不能用在 I wish 後面。\n中譯：真希望我上週有去參加東京商展，好幾家競爭對手在那裡發表了很厲害的新產品。" },
      { q: "Were the company ___ its prices again this year, it would likely lose many long-term customers.", o: ["raise", "raising", "to raise", "raised"], a: 2,
        e: "Were＋S＋to＋原形 = If S were to V（萬一…的話），表示可能性很低的假設 → to raise。\nraise、raising、raised 都不能接在 Were the company 後面構成這個句型。\n中譯：如果公司今年再漲價，可能會流失許多長期客戶。" },
      { q: "Without the IT team's quick response last night, the data breach ___ far more damage to our systems.", o: ["will cause", "had caused", "would have caused", "causes"], a: 2,
        e: "Without＋名詞 代替 if 子句，時間線索 last night 是過去，表示與過去事實相反 → would have caused。\nwill cause、causes 是事實語氣；had caused 是 if 子句的形式，不能當主要子句。\n中譯：要不是 IT 團隊昨晚迅速應變，這次資料外洩會對我們的系統造成嚴重得多的損害。" },
    ],
  },
  {
    id: 'x4',
    lv: 3,
    title: '倒裝與強調',
    learn: '否定詞、Only、So 開頭要倒裝，會用強調句',
    sections: [
      {
        h: '為什麼要倒裝、多益怎麼考',
        md: `倒裝就是把「助動詞／be 動詞」搬到主詞前面，像問句的順序，但其實不是問句。英文在**強調**某個字的時候，會把它搬到句首，後面就要倒裝。

多益的考法：
- 句首是 Not only / Only after / Rarely / Never / Under no circumstances，空格要選倒裝的那個選項
- 或空格是助動詞本身，要選 do / does / did / have / had / is 的哪一個（看時態和主詞）

這類題目很容易在選項中放一個「正常語序」的干擾選項，看起來很順，其實是錯的。`,
      },
      {
        h: '否定詞放句首 → 倒裝',
        md: `| 句首 | 意思 | 倒裝例子 |
|---|---|---|
| Not only | 不只 | Not only **did** sales rise, but costs also fell. |
| Rarely / Seldom | 很少 | Rarely **have** we seen such demand. |
| Never (before) | 從未 | Never before **had** the firm earned so much. |
| Hardly / No sooner | 一…就 | No sooner **had** we arrived than it rained. |
| Under no circumstances | 絕不 | Under no circumstances **should** you share passwords. |
| Only after / Only when / Only if | 只有在…之後 | Only after the review **did** we notice the error. |

倒裝怎麼做：
① 句子有 be 動詞 → be 搬前面（Not only **is** it cheap...）
② 有助動詞（have, will, should）→ 助動詞搬前面
③ 只有一般動詞 → 加 do / does / did，動詞變原形（Seldom **does** he attend...）

⚠️ Only after＋子句：倒裝的是**後面的主要子句**，不是 after 裡面那句。`,
        ex: [
          ['Not only is the new model more efficient, but it is also cheaper to produce.', '新機型不只更有效率，生產成本也更低。'],
          ['Only after the contract was signed did the team realize the full scope of the project.', '直到合約簽了，團隊才了解專案的全部範圍。'],
          ['Under no circumstances should client data be shared with third parties.', '在任何情況下都不得與第三方分享客戶資料。'],
        ],
      },
      {
        h: 'So...that 倒裝、補語倒裝',
        md: `**So＋形容詞＋be 動詞＋主詞＋that...**（太…以致於）
- The demand was so high that... → **So high was the demand that...**

**補語放句首，主詞和動詞整個對調**（公告、Email 很常見）：
- A manual and a warranty card are included in the package.
→ **Included in the package are a manual and a warranty card.**
- Attached is the revised schedule.（附件是修改後的時程表）

⚠️ 動詞要跟**後面真正的主詞**一致：Included ... **are** a manual and a card（兩樣東西 → 複數）。`,
        ex: [
          ['So popular was the workshop that a second session was added.', '工作坊太受歡迎，所以加開了第二場。'],
          ['Attached is the revised schedule for next week.', '附件是下週的修訂時程表。'],
        ],
      },
      {
        h: 'It is...that 強調句',
        md: `想強調句子裡某一部分，就把它夾在 **It is / It was ... that** 中間：

| 原句 | 強調 |
|---|---|
| Ms. Rivera proposed the plan. | It was **Ms. Rivera** who / that proposed the plan. |
| We met him in May. | It was **in May** that we met him. |
| Only customer feedback can tell us. | It is **customer feedback** that tells us... |

規則：強調的是人 → who 或 that；強調的是事物、時間、地點 → that（不用 which 或 where）。

⚠️ 常錯：It was in Tokyo where... ✗ 強調句一律用 that。
⚠️ 常錯：強調人卻選 which ✗。`,
        ex: [
          ['It was Ms. Rivera who proposed the cost-cutting measures.', '提出節省成本措施的正是 Rivera 女士。'],
          ['It was only last week that the shipment finally arrived.', '貨直到上週才終於到。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `倒裝題的解題順序：

① **看句首是不是「否定／限定」的字**：Not only、Never、Rarely、Seldom、Hardly、No sooner、Under no circumstances、Only＋時間／條件。如果是，後面的主要子句就要倒裝。
② **找出主要子句原本的動詞**：有 be 動詞就搬 be；有 have / will / should 就搬助動詞；只有一般動詞就補 do / does / did，動詞變回原形。
③ **檢查主詞單複數和時態**：倒裝之後主詞跑到助動詞後面，很多人會忘了對主詞。So popular ___ the workshop → workshop 單數 → was。

⚠️ 陷阱一：選項一定會有「正常語序」的句子（the team realized），單看很順，但句首有 Only after 就不能用。
⚠️ 陷阱二：Only 如果只是修飾主詞（Only managers can access the file），**不倒裝**。只有 Only＋副詞片語／子句（Only after...、Only in Japan...）放句首才倒裝。`,
      },
    ],
    tips: [
      '否定詞／Only 開頭 → 後面接助動詞＋主詞',
      '一般動詞倒裝要加 do/does/did，動詞回原形',
      'Included / Attached 開頭 → 動詞看後面的主詞單複數',
      'It is＋人＋who／that；其他一律 that',
    ],
    practice: [
      { q: "Not only ___ the new model more energy-efficient, but it is also less expensive to manufacture.", o: ["it is", "does", "is", "has"], a: 2,
        e: "Not only 放句首要倒裝，句中有 be 動詞（後面接形容詞 more energy-efficient），所以 be 動詞搬到主詞前 → is the new model。\nit is 是正常語序而且多了 it；does 要接原形動詞；has 後面要接 p.p.。\n中譯：新機型不只更節能，製造成本也更低。" },
      { q: "Only after the contract was signed ___ the full scope of the renovation project.", o: ["did the team realize", "the team realized", "the team did realize", "realized the team"], a: 0,
        e: "Only after＋子句 放句首，後面的主要子句要倒裝；一般動詞過去式 → did＋主詞＋原形 → did the team realize。\nthe team realized、the team did realize 是正常語序；realized the team 把動詞直接搬前面，不是正確的倒裝。\n中譯：直到合約簽訂之後，團隊才了解整修工程的全部範圍。" },
      { q: "Rarely ___ such an enthusiastic response to a product launch in our company's forty-year history.", o: ["we have seen", "seen we have", "we saw", "have we seen"], a: 3,
        e: "Rarely 放句首要倒裝，助動詞 have 搬到主詞前 → have we seen。in our forty-year history 表示到現在為止，用現在完成式。\nwe have seen、we saw 是正常語序；seen we have 語序錯亂。\n中譯：在公司四十年的歷史裡，我們很少看到新產品發表得到如此熱烈的回應。" },
      { q: "So popular ___ the data analytics workshop that the organizers had to add a second session.", o: ["were", "was", "did", "it was"], a: 1,
        e: "So＋形容詞 放句首，be 動詞要倒裝到主詞前；主詞 the workshop 是單數、時態看 had to 是過去 → was。\nwere 是複數；did 不能接形容詞 popular；it was 是正常語序且多了 it。\n中譯：數據分析工作坊太受歡迎，主辦單位只好加開第二場。" },
      { q: "It was Ms. Rivera ___ proposed the cost-cutting measures that the company adopted last year.", o: ["which", "what", "who", "whom"], a: 2,
        e: "It was...that 強調句，強調的是人（Ms. Rivera），而且空格後缺主詞（___ proposed）→ who（也可用 that）。\nwhich 不能指人；what 本身含先行詞，不能接在名詞後；whom 是受格，不能當 proposed 的主詞。\n中譯：提出公司去年採用的節省成本措施的，正是 Rivera 女士。" },
      { q: "Under no circumstances ___ confidential client information be shared with outside parties.", o: ["should", "it should", "should not", "it can"], a: 0,
        e: "Under no circumstances（絕不）是否定詞，放句首要倒裝 → should＋主詞 confidential client information＋be shared。\nit should、it can 是正常語序且多了 it；should not 和 Under no circumstances 重複否定，意思會變反。\n中譯：在任何情況下，都不得與外部人士分享客戶機密資料。" },
      { q: "Seldom ___ the CEO attend department meetings, so his appearance on Tuesday surprised everyone.", o: ["is", "has", "does", "do"], a: 2,
        e: "Seldom 放句首要倒裝，後面是一般動詞原形 attend，要加助動詞；主詞 the CEO 是單數、講的是平常習慣 → does。\nis、has 後面不能接原形動詞 attend；do 不能配單數主詞。\n中譯：執行長很少參加部門會議，所以他週二出現讓大家都很驚訝。" },
      { q: "Never before ___ the company recorded such high quarterly profits as it did in the period ending last March.", o: ["did", "had", "was", "were"], a: 1,
        e: "Never before 放句首要倒裝，後面是 recorded（p.p.），而且是「到去年三月那時為止從未」→ 過去完成式 had。\ndid 後面要接原形 record；was、were 加 recorded 變被動，後面不能再接受詞 profits，而且 were 主詞不一致。\n中譯：在截至去年三月的那一期之前，公司從未創下這麼高的季利潤。" },
      { q: "Included in the welcome package ___ a user manual, a two-year warranty card, and a coupon for free installation.", o: ["is", "are", "has", "being"], a: 1,
        e: "補語 Included in the welcome package 放句首，主詞和動詞對調；真正的主詞是 a user manual, a warranty card, and a coupon 三樣東西 → 複數 are。\nis 是單數，被最靠近的 a user manual 騙到；has 不能接 included 構成被動；being 不是主要動詞。\n中譯：迎新包裡附有使用手冊、兩年保固卡和一張免費安裝券。" },
      { q: "No sooner ___ the quarterly review meeting begun than the fire alarm went off.", o: ["has", "did", "was", "had"], a: 3,
        e: "No sooner had＋S＋p.p.＋than＋過去式（一…就…），begun 是 p.p.，而且比 went off 先發生 → had。\nhas 時態不合（後面是過去式 went off）；did 要接原形 begin；was begun 是被動，意思不通。\n中譯：季檢討會議才剛開始，火災警報就響了。" },
    ],
  },
  {
    id: 'x5',
    lv: 3,
    title: '數量詞與限定詞',
    learn: '分清數量詞接單複數、可數不可數',
    sections: [
      {
        h: '為什麼數量詞是高分陷阱',
        md: `數量詞（each, most, few, another...）中文翻起來都差不多，但英文要看**後面接單數還複數、可數還不可數、有沒有 of the**。多益很喜歡把四個長得像的數量詞放在一起，只有一個在文法上能接後面的名詞。

解題順序：
① 看空格後面的名詞：單數？複數？不可數？
② 看有沒有 of the / of our（指特定一群）
③ 看動詞是單數還是複數`,
      },
      {
        h: 'each / every / all / most / almost',
        md: `| 字 | 後面接 | 可以 ___ of the＋複數？ | 例子 |
|---|---|---|---|
| each | 單數可數名詞＋單數動詞 | 可以（Each of the managers **is**...） | Each employee has a locker. |
| every | 單數可數名詞＋單數動詞 | **不行** | Every employee is required to... |
| all | 複數／不可數 | 可以 | All employees must... |
| most | 複數／不可數 | 可以（Most of the staff） | Most participants agreed. |
| almost | **副詞**，不能直接接名詞 | 不行，要寫 almost all | Almost all of the invoices... |

🧠 記法：**almost 是副詞**，後面要先有 all / every / no / always 這種字。Almost employees ✗ → Almost all employees ✓ / Most employees ✓。`,
        ex: [
          ['Every employee is required to complete the safety training.', '每位員工都必須完成安全訓練。'],
          ['Almost all of the invoices have been processed.', '幾乎所有發票都處理好了。'],
          ['Each of the managers is responsible for one region.', '每位經理負責一個區域。'],
        ],
      },
      {
        h: 'few / a few / little / a little；much / many',
        md: `| | 可數（接複數） | 不可數 |
|---|---|---|
| 有一些（正面） | a few | a little |
| 幾乎沒有（負面） | few | little |
| 很多 | many | much |
| 數量的「量」 | the number of / a number of | the amount of / an amount of |

- **a number of＋複數名詞＋複數動詞**（很多…）：A number of customers **have** complained.
- **the number of＋複數名詞＋單數動詞**（…的數量）：The number of customers **has** increased.
- **amount** 接不可數：the amount of paperwork / money / time

⚠️ 看語氣：Unfortunately, **little** progress（可惜幾乎沒進展）；Fortunately, we still have **a little** time.
⚠️ progress, information, equipment, advice, paperwork 是**不可數**，不能配 few / many / number。`,
        ex: [
          ['Unfortunately, little progress has been made on the negotiations.', '可惜談判幾乎沒有進展。'],
          ['Only a few seats are left for the evening performance.', '晚場只剩幾個座位。'],
          ['A number of customers have complained about the delay.', '有不少顧客抱怨延誤。'],
        ],
      },
      {
        h: 'another / other / others / the other(s)',
        md: `| 字 | 意思 | 後面 |
|---|---|---|
| another | 另一個（不特定、還有很多個） | 單數名詞，或單獨用 |
| other | 其他的 | 複數／不可數名詞（other options） |
| others | 其他人／其他東西 | **單獨用**，後面不接名詞 |
| the other | 兩個中的另一個 | 單數名詞，或單獨用 |
| the others | 剩下全部的 | 單獨用 |

🧠 記法：**有 the = 剩下全部確定的；有 s = 本身就是代名詞，後面不能再接名詞。**
例：One of the two printers is broken, but **the other** works.（只有兩台）
例：Some applicants applied online, while **others** came in person.（其他一些人）

⚠️ 常錯：others＋名詞 ✗（others options）；another＋複數 ✗（another two days 是例外：another＋數字＋複數可以）。`,
        ex: [
          ['One of the two printers is broken, but the other works fine.', '兩台印表機有一台壞了，但另一台正常。'],
          ['We will need to find another venue for the training.', '我們需要為訓練另找一個場地。'],
          ['Some staff work remotely, while others prefer the office.', '有些員工遠距工作，其他人比較喜歡進辦公室。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `數量詞題的三步驟：

① **看空格後面接什麼**：單數可數（employee）、複數（employees）、不可數（progress, paperwork），還是 of the＋名詞，或者後面什麼都沒有（代名詞用法）。
② **刪掉文法不合的**：almost 後面不能直接接名詞；every 不能接 of；others 後面不能接名詞；a few 不能接不可數。通常這一步就刪到剩一個。
③ **看語氣**：如果還剩 few 和 a few（或 little 和 a little），看句子是正面還是負面。Unfortunately、only（指太少）、despite 常帶負面；fortunately、still have 常帶正面。

⚠️ 陷阱：each 和 every 意思幾乎一樣，但只有 each 可以接 of the（Each of the managers is...）。another 雖然是單數，但後面接「數字＋複數名詞」可以：another three weeks（再三週）。`,
      },
    ],
    tips: [
      'almost 不能直接接名詞 → almost all / most',
      'every 後面接單數，不能接 of the',
      'a number of＋複數動詞；the number of＋單數動詞',
      '兩個中的另一個 → the other；後面沒名詞的「其他人」→ others',
    ],
    practice: [
      { q: "___ employee is required to complete the online data security training by the end of the month.", o: ["All", "Every", "Most", "Almost"], a: 1,
        e: "空格後是單數可數名詞 employee、動詞是單數 is → Every。\nAll、Most 後面要接複數名詞（All employees are）；Almost 是副詞，不能直接修飾名詞。\n中譯：每位員工都必須在月底前完成線上資料安全訓練。" },
      { q: "According to the survey, ___ of the participants found the negotiation workshop useful and well organized.", o: ["almost", "every", "much", "most"], a: 3,
        e: "___ of the＋複數名詞 participants，可以用 most（大部分）。\nalmost 是副詞，要寫 almost all of；every 不能接 of the；much 接不可數名詞，participants 是可數複數。\n中譯：根據問卷，大部分參加者都覺得談判工作坊很有用、安排得很好。" },
      { q: "Since there were only ___ seats left on the morning flight, Ms. Ortiz booked her ticket immediately.", o: ["a few", "a little", "few of", "much"], a: 0,
        e: "seats 是可數複數，only a few＝只剩幾個（還有一點）→ a few。\na little、much 只能接不可數名詞；few of 後面要接 the / these 等限定詞，不能直接接名詞。\n中譯：因為早班機只剩幾個座位，Ortiz 女士馬上訂了機票。" },
      { q: "Unfortunately, ___ progress has been made on the labor negotiations since the last meeting.", o: ["few", "a few", "little", "many"], a: 2,
        e: "progress 是不可數名詞，加上 Unfortunately 表示負面「幾乎沒有」→ little。\nfew、a few、many 都只能接可數複數名詞。\n中譯：可惜自從上次開會以來，勞資協商幾乎沒有任何進展。" },
      { q: "One of the two photocopiers on the third floor is out of order, but ___ is working without any problems.", o: ["another", "the other", "other", "others"], a: 1,
        e: "只有兩台（the two photocopiers），一台壞了，剩下確定的那一台 → the other。\nanother 用在還有很多個的情況；other 是形容詞，後面要接名詞；others 是複數，動詞 is 不合。\n中譯：三樓的兩台影印機有一台故障，但另一台運作完全正常。" },
      { q: "The main conference room has already been booked, so we will need to find ___ venue for Thursday's training session.", o: ["the others", "others", "other", "another"], a: 3,
        e: "空格後是單數可數名詞 venue，表示「另一個（不特定的）」場地 → another。\nthe others、others 是代名詞，後面不能接名詞；other 後面要接複數或不可數名詞（other venues）。\n中譯：大會議室已經被預訂了，所以我們得替週四的訓練另找一個場地。" },
      { q: "A number of customers ___ complained about the delay in shipping since the warehouse relocation.", o: ["has", "have", "is", "was"], a: 1,
        e: "a number of＋複數名詞（很多…），主詞是複數 customers；since 表示持續到現在，用現在完成式 → have complained。\nhas 是單數，被 a number 騙到；is、was 加 complained 變成被動，意思不通。\n中譯：自從倉庫搬遷後，有不少顧客抱怨出貨延誤。" },
      { q: "The new document management system will significantly reduce the ___ of paperwork that staff must handle each day.", o: ["number", "many", "amount", "few"], a: 2,
        e: "paperwork 是不可數名詞，表示「量」要用 the amount of。\nnumber 只能接可數複數名詞；many、few 是限定詞，不能放在 the＋___＋of 當名詞。\n中譯：新的文件管理系統將大幅減少員工每天要處理的文書量。" },
      { q: "___ all of the expense claims submitted in June have been processed, but three are still awaiting approval.", o: ["Almost", "Most", "Every", "Each"], a: 0,
        e: "空格後直接是 all，要用副詞修飾 all → Almost all（幾乎全部）。\nMost all、Every all、Each all 都不是正確用法；Most 要直接接 of（Most of the claims）。\n中譯：六月提交的費用申請幾乎都處理完了，只剩三筆還在等核准。" },
      { q: "Some applicants submitted their forms through the online portal, while ___ mailed paper copies to the office.", o: ["other", "another", "the other", "others"], a: 3,
        e: "空格後直接接動詞 mailed，要一個能單獨當主詞的複數代名詞（其他一些人）→ others。\nother 是形容詞，後面要接名詞；another 是單數「另一個」，跟 Some applicants 對比不合；the other 指兩者中的另一個，而且是單數。\n中譯：有些申請人透過線上系統提交表格，其他人則把紙本寄到辦公室。" },
    ],
  },
  {
    id: 'x6',
    lv: 3,
    title: '使役動詞與要求動詞',
    learn: '會用使役動詞，以及要求句後接原形動詞',
    sections: [
      {
        h: '多益怎麼考',
        md: `這一章兩個題型，都是「空格後面的動詞要用什麼形式」：
① **使役動詞**（叫別人做事）：have / make / let / get，後面受詞後的動詞形式各不相同
② **要求／建議動詞＋that 子句**：suggest, recommend, require, request, insist... 後面的子句動詞要用**原形**，不管主詞是誰

這兩種題目的干擾選項通常是 -s、-ed、-ing、to V，背好公式就能直接秒殺。`,
      },
      {
        h: '使役動詞公式',
        md: `| 動詞 | 主動（人去做） | 被動（東西被處理） |
|---|---|---|
| have | have＋人＋**原形** | have＋物＋**p.p.** |
| make | make＋人＋**原形**（強迫） | — |
| let | let＋人＋**原形**（允許） | — |
| get | get＋人＋**to V** | get＋物＋**p.p.** |
| help | help＋人＋原形 / to V 都可 | — |

感官動詞（see, watch, hear, notice, feel）：
- ＋O＋原形：看到整個過程
- ＋O＋V-ing：看到正在進行

🧠 記法：**get 最愛 to**，其他使役動詞直接接原形；**東西被處理一律 p.p.**。
⚠️ 常錯：make him to sign ✗；get him sign ✗。`,
        ex: [
          ['The manager had her assistant reserve the meeting room.', '經理請助理預訂會議室。'],
          ['We need to get the air conditioner repaired before summer.', '我們要在夏天前把冷氣修好。'],
          ['Ms. Kim finally got the vendor to waive the shipping fee.', '金小姐終於讓廠商免收運費。'],
          ['The auditor noticed an employee accessing confidential files.', '稽核員注意到有員工正在存取機密檔案。'],
        ],
      },
      {
        h: '要求／建議動詞＋that＋S＋原形',
        md: `表示「要求、建議、堅持、必要」的字，後面 that 子句的動詞用**原形**（其實是省略了 should）。主詞是 he / she / it 也**不加 s**，be 動詞一律用 **be**。

| 類型 | 常見字 |
|---|---|
| 動詞 | suggest, recommend, propose, require, request, ask, insist, demand, advise, urge |
| 形容詞（It is ___ that） | essential, necessary, important, imperative, vital, critical |
| 名詞（the ___ that） | request, requirement, recommendation, suggestion, proposal |

| 句子 | 注意 |
|---|---|
| The consultant recommended that the company **extend** its hours. | 不寫 extends / extended |
| It is essential that every visitor **wear** a badge. | 不寫 wears |
| The client insisted that the contract **be signed** by Friday. | 被動也用 be＋p.p. |

⚠️ 常錯：主句是過去式（recommended）就跟著選過去式 extended ✗。這個句型**不受時態影響**。`,
        ex: [
          ['The consultant recommended that the company extend its customer service hours.', '顧問建議公司延長客服時間。'],
          ['It is essential that every visitor wear a security badge.', '每位訪客都必須配戴識別證。'],
          ['The client insisted that the revised contract be signed by Friday.', '客戶堅持修改後的合約要在週五前簽好。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `這章的題目通常很好認：空格前面有 have / make / let / get / help＋受詞，或是 suggest / recommend / require / It is important that 這些字。

解題順序：
① **找出「控制動詞」**：空格前最近的 have、get、make、let，或是 that 前面的 suggest、insist、essential。
② **看受詞是人還是物**：人 → 主動（原形或 to V）；物 → 被動（p.p.）。
③ **要求句一律原形**：主句不管是過去式還是現在式，that 子句的動詞都用原形，被動就是 be＋p.p.。

| 常見誤選 | 為什麼錯 |
|---|---|
| made him to sign | make 主動不接 to |
| got him sign | get 要接 to V |
| suggested that he submits | 要求句不加 s |
| insisted that it is signed | 要用 be signed |

⚠️ 注意 insist 有兩種意思：「堅持要求（某事去做）」才用原形；「堅稱（某事是事實）」要照一般時態，例如 He insisted that he had locked the door. 多益考的幾乎都是第一種。`,
      },
    ],
    tips: [
      'have / make / let＋人＋原形；get＋人＋to V',
      'have / get＋物＋p.p.（請人處理）',
      'suggest／It is essential that＋S＋原形',
      '要求句不看時態、不加 s，被動用 be p.p.',
    ],
    practice: [
      { q: "Before the client presentation, the sales director had her assistant ___ the large conference room for the entire afternoon.", o: ["reserved", "to reserve", "reserve", "reserving"], a: 2,
        e: "have＋人＋原形動詞（叫某人去做）→ have her assistant reserve。\nreserved 用在 have＋物＋p.p.；to reserve 是 get 的用法；reserving 不是 have 的標準用法。\n中譯：客戶簡報前，業務總監請助理把大會議室整個下午都訂下來。" },
      { q: "We need to get the air-conditioning system in the server room ___ before the summer heat arrives.", o: ["repair", "repaired", "repairing", "to repair"], a: 1,
        e: "get＋物＋p.p.（把東西處理好），冷氣系統是「被修理」→ repaired。\nrepair、repairing、to repair 都是主動，表示冷氣自己去修東西。\n中譯：我們要在夏天的炎熱來臨前，把伺服器機房的空調系統修好。" },
      { q: "The CEO's detailed explanation of the merger made everyone on the team ___ more confident about their future.", o: ["to feel", "felt", "feeling", "feel"], a: 3,
        e: "make＋人＋原形動詞（使某人…）→ feel。\nto feel 是常見錯誤，make 主動語態不接 to；felt、feeling 都不是 make 後面的正確形式。\n中譯：執行長對合併案的詳細說明，讓團隊每個人對未來更有信心。" },
      { q: "For safety reasons, the plant supervisor would not let the new hires ___ the cutting machinery without supervision.", o: ["operate", "to operate", "operating", "operated"], a: 0,
        e: "let＋人＋原形動詞（允許某人…）→ operate。\nto operate、operating、operated 都不能接在 let＋受詞後面。\n中譯：基於安全考量，廠區主管不准新進員工在沒人監督的情況下操作切割機。" },
      { q: "After several phone calls, Ms. Kim finally got the vendor ___ the expedited shipping fee.", o: ["waive", "waived", "to waive", "waiving"], a: 2,
        e: "get＋人＋to V（說服某人去做）→ got the vendor to waive。\nwaive 是 have / let 的用法；waived 用在 get＋物＋p.p.，這裡受詞是人（vendor）而且後面還有受詞；waiving 不是 get 的標準用法。\n中譯：打了好幾通電話後，金小姐終於讓廠商免收加急運費。" },
      { q: "After reviewing the call data, the consultant recommended that the company ___ its customer service hours into the evening.", o: ["extends", "extended", "will extend", "extend"], a: 3,
        e: "recommend that＋S＋原形動詞（省略 should），不受主句過去式影響，也不加 s → extend。\nextends 加了 s；extended 被主句的 recommended 騙到；will extend 不能用在這個句型。\n中譯：顧問看過來電數據後，建議公司把客服時間延長到晚上。" },
      { q: "It is essential that every visitor to the research facility ___ a security badge at all times.", o: ["wear", "wears", "wore", "is wearing"], a: 0,
        e: "It is essential that＋S＋原形動詞，主詞 every visitor 雖然是單數也不加 s → wear。\nwears、wore、is wearing 都不符合這個句型要求的原形。\n中譯：每位進入研究設施的訪客都必須隨時配戴識別證。" },
      { q: "The client insisted that the revised service contract ___ by both parties no later than Friday.", o: ["sign", "is signed", "will be signed", "be signed"], a: 3,
        e: "insist that＋S＋原形；合約是「被簽」，被動原形 → be signed。\nsign 是主動，合約不會自己簽；is signed、will be signed 不是這個句型要求的原形。\n中譯：客戶堅持修訂後的服務合約必須在週五前由雙方簽署。" },
      { q: "During the routine inspection, the auditor noticed an employee ___ confidential payroll files without proper authorization.", o: ["accessed", "to access", "accessing", "accesses"], a: 2,
        e: "感官動詞 notice＋受詞＋V-ing（看到正在做）或原形 → accessing。\naccessed、accesses 會讓句子出現第二個有時態的動詞；to access 不能接在 notice＋受詞後面。\n中譯：例行稽核時，稽核員注意到一名員工在沒有適當授權的情況下存取薪資機密檔案。" },
      { q: "In response to the auditor's request that every original receipt ___ kept for seven years, the company purchased additional storage cabinets.", o: ["is", "be", "was", "being"], a: 1,
        e: "名詞 request that＋S＋原形（省略 should），收據是「被保存」→ be kept。\nis、was 不是這個句型要求的原形；being 不能當子句的動詞。\n中譯：為了回應稽核員「每張收據正本須保存七年」的要求，公司添購了更多儲物櫃。" },
    ],
  },
  {
    id: 'x7',
    lv: 3,
    title: '商務介系詞與搭配詞',
    learn: '分清商務片語介系詞，背熟固定搭配',
    sections: [
      {
        h: '為什麼要背片語介系詞',
        md: `多益 Part 5 的介系詞題，**四個選項通常都是文法上可以放的介系詞**，差別只在意思。所以不能靠文法，要靠「懂意思＋背搭配」。

900 分的題目常見兩種：
① 長片語介系詞：prior to, in accordance with, on behalf of, in response to...
② 形容詞＋介系詞的固定搭配：be eligible for, be subject to, comply with...

下面兩張表是多益 Email、公告、合約裡出現頻率最高的。`,
      },
      {
        h: '片語介系詞表',
        md: `| 片語 | 意思 | 常見句子 |
|---|---|---|
| prior to | 在…之前（＝before，較正式） | prior to the meeting / prior to departure |
| regarding / concerning | 關於 | questions regarding your account |
| in accordance with | 依照（規定、合約） | in accordance with local regulations |
| on behalf of | 代表（某人） | on behalf of the entire team |
| in response to | 回應 | in response to your inquiry |
| according to | 根據（某人／資料說） | according to the report |
| throughout | 整段期間、遍布 | throughout the year / throughout the country |
| within | 在…之內（期限、範圍） | within 30 days of purchase |
| beyond | 超出 | beyond our control |
| upon | 一…就（＝on，正式） | upon arrival / upon receipt |

⚠️ according to 是「誰說的」，in accordance with 是「照著規定做」。工程要照法規施工 → in accordance with。
⚠️ within 30 days **of** purchase（不是 from 的固定搭配）；upon＋名詞／V-ing。`,
        ex: [
          ['All work must be carried out in accordance with local building codes.', '所有工程必須依照當地建築法規施作。'],
          ['In response to your inquiry, we have enclosed our latest catalog.', '為回覆您的詢問，隨函附上最新目錄。'],
          ['Upon arrival, please proceed directly to the registration desk.', '抵達後請直接前往報到處。'],
        ],
      },
      {
        h: '形容詞／動詞＋介系詞搭配',
        md: `| 搭配 | 意思 | 例子 |
|---|---|---|
| be responsible for | 負責 | She is responsible for training. |
| be eligible for | 有資格（得到） | eligible for a bonus |
| be subject to | 可能受…影響、須經… | subject to change / subject to approval |
| comply with | 遵守 | comply with safety standards |
| be familiar with | 熟悉 | familiar with the software |
| be aware of | 意識到 | aware of the risks |
| be accustomed to | 習慣 | accustomed to working late |

🧠 記法：**subject to change**（可能變動）、**eligible for**（有資格）幾乎每次考試都出現。
⚠️ 常錯：comply the rules ✗ → comply **with** the rules；follow with ✗ → follow the rules。`,
        ex: [
          ['All prices are subject to change without notice.', '所有價格如有變動，恕不另行通知。'],
          ['Full-time staff are eligible for the annual bonus.', '全職員工有資格領年終獎金。'],
          ['The factory must comply with environmental regulations.', '工廠必須遵守環保法規。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `介系詞題的解題方法：

① **先把句子翻成中文**，想想空格要表達的關係：時間（之前／之內／整段）、原因（回應）、依據（依照）、身分（代表）。
② **看後面的名詞是什麼**：regulations、guidelines、policy 這類「規定」→ in accordance with；inquiry、request、complaint 這類「來信」→ in response to；人或團體 → on behalf of；arrival、receipt、completion 這類動作名詞 → upon。
③ **看前面的形容詞或動詞**：eligible 接 for、subject 接 to、comply 接 with、responsible 接 for，這些是死背的，沒有道理可講。

| 時間介系詞 | 意思 | 例子 |
|---|---|---|
| within | 在期限之內 | within 30 days |
| throughout | 整段期間都 | throughout the year |
| prior to | 在…之前 | prior to the meeting |
| upon | 一…就 | upon arrival |

⚠️ 陷阱：in charge of（負責管理）和 on behalf of（代表）常被放在一起。「代表全隊領獎」不是「管理全隊」。`,
      },
    ],
    tips: [
      '照規定 in accordance with；誰說的 according to',
      '代表 on behalf of；回覆 in response to',
      '背 subject to、eligible for、comply with',
      '期限內 within；整段期間 throughout；一抵達 upon',
    ],
    practice: [
      { q: "All visitors must sign in at the front security desk ___ entering the research laboratory.", o: ["according to", "prior to", "on behalf of", "in response to"], a: 1,
        e: "簽到要在「進入實驗室之前」→ prior to（＝before）＋V-ing。\naccording to 是根據；on behalf of 是代表某人；in response to 是回應，意思都不通。\n中譯：所有訪客進入研究實驗室前，都必須在前台警衛處簽到。" },
      { q: "___ your inquiry of March 3, we are pleased to enclose our latest product catalog and price list.", o: ["In accordance with", "On behalf of", "In response to", "Prior to"], a: 2,
        e: "收到對方詢問後寄出目錄，是「回應」對方的來信 → In response to。\nIn accordance with 是依照規定；On behalf of 是代表某人；Prior to your inquiry 表示在詢問之前，邏輯不通。\n中譯：為回覆您 3 月 3 日的詢問，我們很高興隨函附上最新產品目錄及價目表。" },
      { q: "Because the director was traveling, Ms. Patel accepted the industry award ___ the entire research team.", o: ["on behalf of", "in charge of", "regardless of", "instead"], a: 0,
        e: "代表整個研究團隊領獎 → on behalf of（代表）。\nin charge of 是負責管理，領獎不是「管理」團隊；regardless of 是不管；instead 是副詞，後面不能直接接名詞（要 instead of）。\n中譯：由於總監出差，Patel 女士代表整個研究團隊領取產業獎項。" },
      { q: "All renovation work on the historic building must be carried out ___ the city's preservation guidelines.", o: ["in response to", "on behalf of", "according", "in accordance with"], a: 3,
        e: "施工要「依照」準則進行 → in accordance with。\nin response to 是回應；on behalf of 是代表；according 少了 to，而且 according to 是「根據某人說法」，不是「照規定做」。\n中譯：這棟歷史建築的所有整修工程，都必須依照市政府的保存準則施作。" },
      { q: "Full-time employees who have completed six months of service are ___ for the annual performance bonus.", o: ["responsible", "subject", "eligible", "compliant"], a: 2,
        e: "be eligible for＝有資格得到，員工滿六個月可以領獎金 → eligible。\nbe responsible for 是負責，意思不通；be subject 要接 to；compliant 要接 with，而且意思是遵守。\n中譯：服務滿六個月的全職員工，有資格領取年度績效獎金。" },
      { q: "Please note that all prices listed on our website are ___ to change without prior notice.", o: ["eligible", "available", "responsible", "subject"], a: 3,
        e: "固定說法 be subject to change（可能會變動）→ subject。\neligible 要接 for；available to change、responsible to change 都不是正確搭配，意思也不通。\n中譯：請注意，網站上列出的所有價格如有變動，恕不另行通知。" },
      { q: "To renew its operating license, the chemical plant must ___ all environmental standards set by the national government.", o: ["comply", "comply with", "follow with", "obey to"], a: 1,
        e: "comply 是不及物動詞，「遵守某規定」要接 with → comply with。\ncomply 後面不能直接接受詞；follow、obey 是及物動詞，不加介系詞，follow with、obey to 都錯。\n中譯：為了換發營業執照，化工廠必須遵守國家政府訂定的所有環境標準。" },
      { q: "Our technical support team is available by phone ___ the year, including weekends and national holidays.", o: ["beyond", "upon", "within", "throughout"], a: 3,
        e: "「一整年」都有人服務，包括假日 → throughout（遍及整段期間）。\nbeyond the year 是超過這一年；upon 是一…就；within the year 是今年之內（某時間點前），都不符合全年無休的意思。\n中譯：我們的技術支援團隊全年都提供電話服務，包含週末和國定假日。" },
      { q: "The shipment was delayed by severe weather conditions, which were entirely ___ our control.", o: ["beyond", "within", "throughout", "regarding"], a: 0,
        e: "固定說法 beyond our control（超出我們能控制的範圍），天氣當然控制不了 → beyond。\nwithin our control 意思剛好相反；throughout、regarding 不能和 our control 搭配表達這個意思。\n中譯：這批貨因惡劣天氣延誤，這完全超出我們能控制的範圍。" },
      { q: "___ arrival at Narita Airport, conference attendees should proceed directly to the shuttle bus stop at Gate 5.", o: ["Within", "Upon", "Regarding", "Beyond"], a: 1,
        e: "upon＋名詞＝一…就（正式），upon arrival＝一抵達 → Upon。\nWithin arrival、Beyond arrival 不成搭配；Regarding arrival 是「關於抵達」，跟後面的指示不合。\n中譯：一抵達成田機場，與會者請直接前往 5 號門的接駁巴士站。" },
    ],
  },
  {
    id: 'x8',
    lv: 3,
    title: 'Part 5 詞彙：易混字',
    learn: '分清易混字，背熟動詞＋名詞搭配',
    sections: [
      {
        h: '詞彙題為什麼最難',
        md: `Part 5 最難的是「四個選項詞性都一樣」的詞彙題，例如四個形容詞 considerable / considerate / considering / considered。文法不能幫你，只能靠**記意思**和**記搭配**。

兩大類：
① **長得像的字**：字根一樣，字尾不同，意思差很多
② **動詞＋名詞搭配**：中文都說「做」，英文卻要用 make / place / meet / conduct 不同的動詞

下面把多益最常出現的整理成表，建議每天念一遍。`,
      },
      {
        h: '長得像的字',
        md: `| 易混字 | 意思與用法 | 例子 |
|---|---|---|
| affect（動詞） | 影響 | affect small businesses |
| effect（名詞） | 效果、影響；take effect 生效 | The policy takes effect in May. |
| ensure | 確保（某事發生）＋that | ensure that the doors are locked |
| assure | 向「人」保證＋人＋that | assure the investors that... |
| insure | 投保 | insure the shipment against damage |
| economic | 經濟（學）的（字典偶爾也收「划算」，但多益要「省錢」就選 economical） | economic growth |
| economical | 省錢的、划算的 | an economical car |
| considerable | 相當大的 | considerable savings |
| considerate | 體貼的 | a considerate manager |
| reliable | 可靠的 | a reliable supplier |
| reliant | 依賴（on）的 | reliant on imports |
| respective | 各自的 | returned to their respective offices |
| respectful | 有禮貌的、尊重的 | respectful of others |

🧠 記法：**assure 後面先接人**；**economical 多一個 al，多省一點錢**。`,
        ex: [
          ['The new regulations will affect small businesses the most.', '新法規對小企業影響最大。'],
          ['Mr. Davis assured the investors that the project was on schedule.', 'Davis 先生向投資人保證專案進度正常。'],
          ['The two directors returned to their respective offices.', '兩位總監各自回到自己的辦公室。'],
        ],
      },
      {
        h: '動詞＋名詞搭配',
        md: `| 搭配 | 意思 |
|---|---|
| make a decision / make a reservation / make an effort | 做決定／訂位／努力 |
| place an order | 下訂單 |
| meet a deadline / meet the requirements / meet demand | 趕上期限／符合條件／滿足需求 |
| conduct a survey / conduct research / conduct an inspection | 進行調查／研究／檢查 |
| submit a proposal / submit an application | 提交提案／申請 |
| raise prices / raise funds | 漲價／募款 |
| take effect | 生效 |

⚠️ 中文都叫「做」，但英文不能亂換：conduct a deadline ✗、place a survey ✗。
⚠️ 常錯：看到 effect 就以為是動詞。多益 99% 的情況 effect 都是名詞，動詞要選 affect。`,
        ex: [
          ['To receive the discount, please place your order by Friday.', '要享有折扣，請在週五前下單。'],
          ['The team worked overtime to meet the deadline.', '團隊加班趕上期限。'],
          ['We will conduct a survey of 1,000 consumers.', '我們將對 1,000 名消費者進行調查。'],
        ],
      },
      {
        h: '解題步驟與陷阱整理',
        md: `詞彙題的解題技巧：

① **先刪詞性不對的**：就算是詞彙題，有時還是有一兩個選項詞性不對（effective 是形容詞、reliance 是名詞），先刪掉。
② **找搭配的字**：空格後面的名詞、介系詞往往就是答案的線索。that＋子句前面要 ensure；人＋that 前面要 assure；survey 前面要 conduct；order 前面要 place；deadline 前面要 meet。
③ **代入翻譯**：剩兩個時，把中文意思代進去，看哪個合理。「相當大的節省」vs「體貼的節省」，一翻就知道。

🧠 記法小撇步：
- **considerate** 和 care 都有「關心」的感覺 → 體貼的；considerable 跟 able 結尾的大小有關 → 相當多的
- **reliant on** 跟 depend on 一樣後面接 on → 依賴的
- **respective** 常跟 their 一起出現（their respective offices）→ 各自的

⚠️ 陷阱：effect 當動詞其實存在（effect change＝促成改變），但多益幾乎不會考這個用法，看到「影響」就選 affect。`,
      },
    ],
    tips: [
      '動詞影響 affect；名詞 effect（take effect）',
      'assure＋人＋that；ensure that＋事',
      'place an order／meet a deadline',
      'economical 省錢；considerable 很多；respective 各自的',
    ],
    practice: [
      { q: "Analysts expect the new import regulations to ___ small retailers far more than large corporations.", o: ["effect", "affect", "effective", "infect"], a: 1,
        e: "to＋原形動詞，意思是「影響」小型零售商 → affect。\neffect 在多益中幾乎都是名詞，當動詞時意思是「促成、實現」，不通；effective 是形容詞；infect 是感染。\n中譯：分析師預期新的進口法規對小型零售商的影響會遠大於大企業。" },
      { q: "According to the memo, the revised travel reimbursement policy will take ___ on the first day of next month.", o: ["affect", "effective", "effect", "efficiency"], a: 2,
        e: "固定說法 take effect（生效），effect 是名詞 → effect。\naffect 是動詞；effective 是形容詞（雖然可說 become effective，但 take 後面要接名詞）；efficiency 是效率，意思不通。\n中譯：根據備忘錄，修訂後的差旅報銷政策將於下個月一日生效。" },
      { q: "Before leaving the office each evening, please ___ that all windows are closed and the alarm is set.", o: ["assure", "reassure", "secure", "ensure"], a: 3,
        e: "ensure that＋子句＝確保某事做到，後面直接接 that → ensure。\nassure、reassure 後面要先接「人」（assure someone that...）；secure 不能接 that 子句。\n中譯：每天晚上離開辦公室前，請確認所有窗戶都已關閉並設好警報。" },
      { q: "At the shareholders' meeting, Mr. Davis ___ the investors that the factory expansion would be completed on schedule.", o: ["ensured", "insured", "secured", "assured"], a: 3,
        e: "assure＋人＋that（向某人保證），後面先接人 the investors → assured。\nensured 不能接「人＋that」；insured 是投保；secured 是取得、固定，都不能這樣用。\n中譯：在股東會上，Davis 先生向投資人保證工廠擴建會如期完成。" },
      { q: "Switching to LED fixtures is a far more ___ way to light the warehouse than replacing the old fluorescent tubes.", o: ["economical", "economize", "economy", "economically"], a: 0,
        e: "a far more ___ way：空格在 more 和名詞 way 中間，要形容詞，意思是「省錢、划算」→ economical。\neconomize 是動詞；economy 是名詞；economically 是副詞，不能修飾名詞 way。（economic 字典上偶爾也有「划算」的意思，但多益選「省錢」一律選 economical。）\n中譯：改用 LED 燈具照明倉庫，比更換舊日光燈管省錢得多。" },
      { q: "The merger of the two logistics firms has resulted in ___ savings in fuel and warehouse costs.", o: ["considerate", "considerable", "considering", "considered"], a: 1,
        e: "修飾 savings，意思是「相當大的」節省 → considerable。\nconsiderate 是體貼的，用來形容人；considering 是介系詞／分詞（考慮到）；considered 是「經過深思的」，跟節省金額搭不起來。\n中譯：兩家物流公司合併後，燃料和倉儲成本都省下了相當多。" },
      { q: "After the joint press conference, the two regional directors returned to their ___ offices in Osaka and Seoul.", o: ["respectful", "respecting", "respective", "respectably"], a: 2,
        e: "兩位總監各回各的辦公室（一個在大阪、一個在首爾）→ respective（各自的）。\nrespectful 是有禮貌的；respecting 是介系詞（關於）或動詞分詞；respectably 是副詞，不能修飾名詞 offices。\n中譯：聯合記者會後，兩位區域總監各自回到位於大阪和首爾的辦公室。" },
      { q: "The production manager is looking for a ___ supplier that can consistently deliver parts on short notice.", o: ["reliant", "reliable", "relying", "reliance"], a: 1,
        e: "修飾 supplier，意思是「可靠的」供應商 → reliable。\nreliant 是「依賴（on）…的」，意思相反；relying 後面要接 on；reliance 是名詞。\n中譯：生產經理正在找一家能穩定在短時間內交貨的可靠供應商。" },
      { q: "Before launching the new beverage line, the marketing department will ___ a survey of 1,000 consumers in three cities.", o: ["place", "meet", "attend", "conduct"], a: 3,
        e: "固定搭配 conduct a survey（進行調查）→ conduct。\nplace 搭配 an order；meet 搭配 a deadline / requirements；attend 是參加（會議、活動），都不能搭 survey。\n中譯：推出新飲料系列前，行銷部會在三個城市對 1,000 名消費者進行調查。" },
      { q: "To qualify for the holiday discount, customers must ___ their orders online no later than December 20.", o: ["place", "meet", "conduct", "raise"], a: 0,
        e: "固定搭配 place an order（下訂單）→ place。\nmeet 搭配 a deadline；conduct 搭配 a survey / research；raise 搭配 prices / funds，都不能搭 orders。\n中譯：顧客要享有假期折扣，必須在 12 月 20 日前上網下單。" },
    ],
  },
  {
    id: 'x9',
    lv: 3,
    title: 'Part 6 短文填空技巧',
    learn: '看全文決定時態、連接副詞、代名詞，以及句子插入題',
    sections: [
      {
        h: 'Part 6 跟 Part 5 差在哪',
        md: `Part 6 是 4 篇短文（Email、公告、廣告），每篇 4 題。最大的不同是：**答案常常要看空格「以外」的句子**才能決定。

| 題型 | 線索在哪 |
|---|---|
| 時態 | 前後句的時間（last week、next month、已經發生了沒） |
| 連接副詞 | 前一句和後一句的關係（相反？因果？補充？） |
| 代名詞 | 往前找它指的是誰（單複數、人或物） |
| 句子插入 | 前後句的內容，插進去要「接得上」 |

🧠 記法：Part 6 **不要只看空格那一句**，至少看前一句和後一句。`,
      },
      {
        h: '時態看全文',
        md: `單看一句，好幾個時態都可以；看全文才知道事情發生了沒。

| 線索 | 時態 |
|---|---|
| Thank you for staying with us last weekend | 已經發生 → 過去式（We hope you enjoyed...） |
| began in January ... by the end of next month | 還沒完成 → 未來式（will be completed） |
| We are pleased to announce... will join next month | 還沒發生 → 未來式 |

⚠️ 常錯：看到 hope 就選現在式。hope 後面的時態要看「被希望的事」是什麼時候。`,
        ex: [
          ['Thank you for staying with us last weekend. We hope you enjoyed your visit.', '感謝您上週末入住，希望您住得愉快。'],
          ['Construction began in January and will be completed next month.', '工程一月開工，將於下個月完工。'],
        ],
      },
      {
        h: '連接副詞與代名詞',
        md: `連接副詞放在句首、後面加逗號，表示**前後兩句的邏輯關係**：

| 關係 | 連接副詞 | 例子 |
|---|---|---|
| 相反 | However, Nevertheless | 原定五月開幕。However, 延到八月。 |
| 因果 | Therefore, As a result, Consequently | 銷量大增。As a result, 要多請人。 |
| 補充 | Moreover, In addition, Furthermore | 價格便宜。Moreover, 品質好。 |
| 不然 | Otherwise | 請週五前交。Otherwise, 薪水會晚發。 |
| 取而代之 | Instead | 不在 201 室。Instead, 改在大禮堂。 |
| 同時 | Meanwhile, In the meantime | 系統維修中。Meanwhile, 請用紙本。 |

代名詞：往前找它代替的名詞。
- 公司、旅館、部門 → **it / its**（單數）
- 員工們、representatives → **they / their**
- ⚠️ it's＝it is，不是所有格。`,
        ex: [
          ['Please submit your timesheet by Friday. Otherwise, your payment may be delayed.', '請在週五前交工時表，否則薪資可能延後發放。'],
          ['The center has renovated its main hall.', '該中心翻修了它的主廳。'],
        ],
      },
      {
        h: '句子插入題怎麼判斷',
        md: `每篇 Part 6 有一題要你選「一整句話」放進空格。判斷方法：

① **看後一句的代名詞／指示詞**：後一句有 She、This、These，插入句就要提供它指的東西
② **看前一句的話題**：插入句要延續同一件事，不能突然換話題
③ **刪掉矛盾的**：跟前文事實衝突的（例如前面說缺貨、選項說已出貨）直接刪
④ **刪掉太泛的**：講大環境、跟收信人無關的句子通常是陷阱

⚠️ 常錯：選了「單獨看很合理」的句子，卻沒檢查跟前後句接不接得上。`,
        ex: [
          ['The model you ordered is out of stock. We expect a new shipment within two weeks.', '您訂的型號缺貨，我們預計兩週內進貨。'],
        ],
      },
    ],
    tips: [
      'Part 6 一定看前後句，時間線索決定時態',
      '相反 However；因果 As a result；否則 Otherwise',
      '公司／旅館 → its；一群人 → they',
      '插入句：接得上後一句的代名詞、不跟前文矛盾',
    ],
    practice: [
      { q: "Dear Ms. Wong,\nThank you for choosing the Harbor View Hotel for your stay last weekend. We hope you ___ your visit.\nWe would greatly appreciate it if you could take a moment to complete the attached survey.", o: ["will enjoy", "enjoyed", "are enjoying", "enjoy"], a: 1,
        e: "前一句 your stay last weekend 表示住宿已經結束，希望對方「住得愉快」是過去的事 → enjoyed。\nwill enjoy、enjoy 是用在還沒入住或還沒發生的事；are enjoying 表示現在正在住，但對方已經退房了。\n中譯：王女士您好：感謝您上週末選擇入住港景飯店，希望您住得愉快。若您能花一點時間填寫附件問卷，我們將非常感激。" },
      { q: "Downloads of our mobile banking app increased by 40 percent last quarter, and customer demand continues to grow.\n___, the company has decided to hire five additional software developers.", o: ["Otherwise", "Instead", "As a result", "Nevertheless"], a: 2,
        e: "前句（下載量大增、需求持續成長）是原因，後句（多請五位工程師）是結果 → As a result。\nOtherwise 是「不然的話」；Instead 是「改成」，前面沒有被取代的事；Nevertheless 是「儘管如此」，表示相反，邏輯不合。\n中譯：上一季我們的行動銀行 App 下載量成長了 40%，顧客需求仍持續增加。因此，公司決定再聘請五位軟體工程師。" },
      { q: "All employees are reminded that timesheets must be submitted through the online portal by 5 P.M. on Friday.\n___, your payment may be delayed until the following pay period.", o: ["Moreover", "Therefore", "Meanwhile", "Otherwise"], a: 3,
        e: "前句是規定（週五前要交），後句是沒做到的後果（薪水延後）→ Otherwise（否則）。\nMoreover 是補充；Therefore 會變成「因為要準時交，所以薪水會延後」，邏輯相反；Meanwhile 是同時，不表示條件。\n中譯：提醒所有員工，工時表必須在週五下午 5 點前透過線上系統提交。否則，您的薪資可能延到下一個發薪期。" },
      { q: "The new Riverside branch was originally scheduled to open on May 1.\n___, unexpected construction delays have pushed the grand opening back to early August.", o: ["However", "Moreover", "Therefore", "Likewise"], a: 0,
        e: "前句是原本計畫五月開幕，後句是延到八月，前後相反 → However。\nMoreover 是補充同方向的資訊；Therefore 表示因果，「原定五月開」不是延期的原因；Likewise 是同樣地，邏輯不通。\n中譯：新的河濱分店原定 5 月 1 日開幕。然而，意外的工程延誤讓盛大開幕延到八月初。" },
      { q: "Please note that next Tuesday's training session will not be held in Room 201 as originally announced.\n___, it will take place in the main auditorium on the third floor.", o: ["Instead", "Otherwise", "Moreover", "As a result"], a: 0,
        e: "前句說「不在 201 室」，後句說「改在大禮堂」，是取而代之 → Instead。\nOtherwise 是「否則」；Moreover 是補充；As a result 是因果，前句沒有說原因。\n中譯：請注意，下週二的訓練課程不會如原先公告在 201 室舉行，而是改在三樓的大禮堂。" },
      { q: "Over the past two months, all of our customer service representatives have completed an intensive training program on the new billing system.\n___ have each received a certificate and will now handle all billing inquiries directly.", o: ["It", "She", "They", "Its"], a: 2,
        e: "往前找指的是誰：all of our customer service representatives（一群人，複數），而且動詞 have 是複數 → They。\nIt、She 是單數，動詞要用 has，而且拿證書的是客服人員，不是系統或某一個人；Its 是所有格，不能當主詞。\n中譯：過去兩個月，我們所有的客服人員都完成了新帳務系統的密集訓練。他們每個人都拿到了結業證書，今後將直接處理所有帳務詢問。" },
      { q: "The Lakeside Conference Center is pleased to announce the completion of a six-month renovation project.\nThe center has expanded ___ main hall, which can now seat up to 500 guests.", o: ["their", "its", "it's", "his"], a: 1,
        e: "代替前面的 The center（單數事物），後面接名詞 main hall 要所有格 → its。\ntheir 是複數，主詞 The center 是單數；it's＝it is，不是所有格；his 指男性。\n中譯：湖畔會議中心很高興宣布為期六個月的翻修工程完工。中心擴建了主廳，現在最多可容納 500 位賓客。" },
      { q: "We are pleased to announce that Dr. Sara Malik will join our research and development department next month. ___ At our company, she will lead the new battery development team.", o: ["The research department was closed last year due to budget cuts.", "Please return the signed contract by Friday.", "Dr. Malik has spent the past ten years designing energy storage systems.", "Our employee cafeteria will be closed for renovation next month."], a: 2,
        e: "後一句說她要帶領電池開發團隊，插入句要介紹她的背景，順利接上 → 她過去十年都在設計儲能系統。\n研發部去年被關，跟「她要加入研發部」矛盾；請在週五前寄回合約，是寫給個人的指示，不符合公告內容；員工餐廳整修跟 Malik 博士無關，打斷前後文。\n中譯：我們很高興宣布，Sara Malik 博士將於下個月加入研發部。Malik 博士過去十年都在設計儲能系統。在本公司，她將領導新的電池開發團隊。" },
      { q: "Thank you for your order of 50 ergonomic office chairs. Unfortunately, the model you selected is currently out of stock. ___ We apologize for any inconvenience this may cause.", o: ["We expect to receive a new shipment from the manufacturer within two weeks.", "Your chairs were delivered to your office yesterday afternoon.", "We are pleased to confirm that your order has already been shipped.", "This model is also available in a matching standing desk."], a: 0,
        e: "前一句說缺貨，後一句道歉造成不便，插入句要說明缺貨的後續 → 預計兩週內進貨。\n昨天已送達、已經出貨，都跟「缺貨」矛盾；有搭配的站立桌是推銷別的產品，跟缺貨和道歉接不上。\n中譯：感謝您訂購 50 張人體工學辦公椅。很遺憾，您選的型號目前缺貨。我們預計兩週內會收到廠商的新一批貨。造成您的不便，敬請見諒。" },
      { q: "Construction of our new distribution warehouse in Kaohsiung began in January and is now about 90 percent finished.\nAccording to the contractor, the project ___ by the end of next month.", o: ["was completed", "has completed", "completes", "will be completed"], a: 3,
        e: "前句說目前完成約 90%（還沒完工），by the end of next month 是未來，而且倉庫是「被完成」→ 未來被動 will be completed。\nwas completed 是已經完工，跟「90%」矛盾；has completed 是主動而且表示已完成；completes 是主動現在式，工程不會自己完成別的東西。\n中譯：我們在高雄的新物流倉庫一月開工，目前已完成約九成。據承包商表示，工程將在下個月底前完工。" },
    ],
  },
];
