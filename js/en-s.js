// 第 2 級：句子結構（多益 700～850）
export const CH_S = [
  {
    id: 's1',
    lv: 2,
    title: '及物、不及物與五大句型',
    learn: '分清動詞要不要接受詞，搞定 rise/raise 易混字',
    sections: [
      {
        h: '為什麼要懂「及物／不及物」',
        md: `多益 Part 5 很愛考「長得很像的動詞」：rise 還是 raise？lie 還是 lay？reach 要不要加 at？這些題目不考單字意思，而是考**動詞後面能不能直接接東西**。

- **及物動詞**：後面一定要接一個「受詞」（被動作影響的人或東西）。例：raise **prices**、reach **Tokyo**。
- **不及物動詞**：動作自己就完整，後面不能直接接名詞，要接名詞得先加介系詞（here、there、home 這種副詞可以直接接：arrive home）。例：prices **rise**、arrive **at** the office。

🧠 記法：看空格後面有沒有名詞。有名詞 → 選及物；沒有名詞（後面是副詞、介系詞或句點）→ 選不及物。`,
        ex: [
          ['The company will raise its prices next month.', '公司下個月會調漲價格。（raise 後面接 its prices）'],
          ['Prices rose by 3 percent last year.', '價格去年上漲了 3%。（rose 後面沒有受詞）'],
          ['We arrived at the airport two hours early.', '我們提早兩小時抵達機場。（arrive 要先加 at）'],
        ],
      },
      {
        h: '五大句型：一句話的骨架',
        md: `英文句子不管多長，拆到最後都是下面五種骨架之一。認得骨架，就知道空格缺的是什麼。

| 句型 | 結構 | 例子 |
|---|---|---|
| ① S＋V | 主詞＋不及物動詞 | Sales **increased**. |
| ② S＋V＋C | 主詞＋連綴動詞＋補語 | The plan **seems** reasonable. |
| ③ S＋V＋O | 主詞＋及物動詞＋受詞 | She **signed** the contract. |
| ④ S＋V＋O＋O | 給「人」＋「東西」 | He **sent** the client a quote. |
| ⑤ S＋V＋O＋C | 受詞＋補充說明受詞 | They **made** the process simple. |

- **補語 C**：補充說明主詞或受詞「是什麼、怎麼樣」，通常是形容詞或名詞。
- 第 ② 型常見動詞：be、seem、become、remain、look、sound。後面接**形容詞**，不接副詞。
- 第 ⑤ 型常見動詞：make、keep、find、consider、appoint、elect。例如 appoint Ms. Chen **the new manager**。

⚠️ 常錯：第 ⑤ 型補語要用形容詞，make the process **simple**，不是 simply。`,
        ex: [
          ['The new policy seems fair to most employees.', '新政策對大部分員工來說似乎很公平。'],
          ['Mr. Park sent the clients a detailed estimate.', '朴先生寄給客戶一份詳細的估價單。'],
          ['The board appointed Ms. Chen the new project manager.', '董事會任命陳小姐為新的專案經理。'],
          ['Please keep the door closed during the meeting.', '開會時請保持門關著。'],
        ],
      },
      {
        h: '最常考的易混動詞',
        md: `| 不及物（後面不接受詞） | 三態 | 及物（後面要接受詞） | 三態 |
|---|---|---|---|
| rise 上升 | rise – rose – risen | raise 提高、舉起 | raise – raised – raised |
| lie 躺、位於 | lie – lay – lain | lay 放置 | lay – laid – laid |
| arrive 抵達 | arrive at/in | reach 抵達 | reach＋地點 |

⚠️ 最大陷阱：lie 的過去式剛好是 **lay**，跟「放置」的原形一樣。看到 lay 要先判斷它是「躺的過去式」還是「放的原形」。

🧠 記法：rai**se** 和 l**ay** 都「有東西被你動」→ 及物；rise 和 lie 是「自己動」→ 不及物。`,
        ex: [
          ['Please lay the documents on my desk.', '請把文件放在我桌上。'],
          ['The old files have lain in the storage room for years.', '那些舊檔案已經在倉庫放了好幾年。'],
          ['Our train reached Taichung at noon.', '我們的火車中午抵達台中。'],
        ],
      },
      {
        h: '不要多加介系詞的動詞',
        md: `中文說「討論**關於**預算」，所以很多人寫 discuss about，這是多益最經典的錯。下面這些動詞本身就是及物，**後面直接接受詞**：

| 動詞 | 正確 | 錯誤 |
|---|---|---|
| discuss 討論 | discuss the budget | discuss about |
| reach 抵達 | reach the office | reach to |
| approach 接近 | approach the client | approach to |
| contact 聯絡 | contact the supplier | contact with |
| attend 出席 | attend the meeting | attend to the meeting（意思變成「處理」） |

反過來，這些**不及物**動詞要先加介系詞：arrive **at/in**、respond **to**、reply **to**、report **to**、listen **to**、comply **with**。

⚠️ 常錯：名詞 discussion 可以加 about（a discussion about the budget），動詞 discuss 不行。`,
        ex: [
          ['We will discuss the new budget on Monday.', '我們週一會討論新預算。'],
          ['Please reply to the customer by noon.', '請在中午前回覆那位客戶。'],
          ['All visitors must report to the front desk.', '所有訪客必須到櫃台報到。'],
        ],
      },
      {
        h: "解題示範：三秒判斷法",
        md: `### 題目：Sales have ___ sharply. (raised / risen)
① 先看空格後面：sharply 是副詞，不是名詞，所以**沒有受詞**。
② 沒有受詞 → 選不及物的 rise 家族。
③ 前面有 have → 用過去分詞 risen。

### 題目：The firm will ___ its fees. (rise / raise)
① 空格後面有 its fees，是名詞 → **有受詞**。
② 有受詞 → 選及物的 raise。

🧠 整個流程就是：**先找受詞，再看時態**。這種題目不用翻譯整句，只要看空格右邊一兩個字就能解，是多益最值得拿的分數。

⚠️ 被動語態也要注意：只有及物動詞才能變被動。所以 was risen、was arrived 永遠是錯的；was raised、was reached 才有可能對。`,
        ex: [
          ["The interest rate was raised last month.", "利率上個月被調高了。"],
          ["Our profits have risen for three straight years.", "我們的利潤連續三年上升。"],
        ],
      },
    ],
    tips: [
      '空格後有名詞 → raise / lay / reach；沒有 → rise / lie / arrive at',
      'discuss、reach、contact、approach 後面直接接名詞，不加介系詞',
      '看到 lay 先想：是 lie 的過去式，還是「放」的原形？',
      'make / keep / find＋受詞＋形容詞（不是副詞）',
    ],
    practice: [
      { q: 'Sales have ___ sharply since the new campaign was launched.', o: ['raised', 'rose', 'risen', 'rising'], a: 2,
        e: '空格後面是副詞 sharply，沒有受詞，所以要用不及物的 rise；前面有 have，要用過去分詞 risen。\nraised 是及物，後面要接受詞；rose 是過去式，不能放在 have 後面；rising 前面要有 be 動詞。\n中譯：自從新的行銷活動推出以來，銷售額大幅上升。' },
      { q: 'The board decided to ___ the price of the premium plan by 5 percent.', o: ['raise', 'rise', 'arise', 'risen'], a: 0,
        e: '空格後有受詞 the price，要用及物動詞 raise（調高）；decided to 後面接原形。\nrise、arise 是不及物，不能直接接 the price；risen 是過去分詞，不能接在 to 後面。\n中譯：董事會決定把高級方案的價格調高 5%。' },
      { q: 'The team will ___ the budget proposal at Monday\'s meeting.', o: ['discuss about', 'discuss', 'discuss on', 'discussion'], a: 1,
        e: 'discuss 是及物動詞，後面直接接受詞 the budget proposal。\ndiscuss about、discuss on 多加了介系詞，是常見錯誤；discussion 是名詞，will 後面要接原形動詞。\n中譯：團隊會在週一的會議上討論預算提案。' },
      { q: 'Our flight ___ Tokyo two hours behind schedule.', o: ['got', 'arrived', 'came', 'reached'], a: 3,
        e: 'reach 是及物動詞，可以直接接地點 Tokyo。\narrived 要寫 arrived in Tokyo；got 要寫 got to；came 要寫 came to，都少了介系詞。\n中譯：我們的班機比預定晚了兩小時抵達東京。' },
      { q: 'Please ___ the signed contracts on my desk before you leave.', o: ['lie', 'lying', 'lay', 'lain'], a: 2,
        e: '空格後有受詞 the signed contracts，要用及物的 lay（放置）；Please 開頭的祈使句用原形。\nlie 是不及物（躺），不能接受詞；lying、lain 不是原形，不能放在 Please 後面。\n中譯：離開前請把簽好的合約放在我桌上。' },
      { q: 'The old files have ___ in the storage room for years.', o: ['laid', 'lain', 'lay', 'lied'], a: 1,
        e: '空格後沒有受詞，直接接 in the storage room，要用不及物的 lie（放著、位於）；have 後面接過去分詞 lain。\nlaid 是及物 lay 的過去分詞，後面要有受詞；lay 是 lie 的過去式，不能接在 have 後面；lied 是「說謊」的過去式。\n中譯：那些舊檔案已經在倉庫裡放了好幾年。' },
      { q: 'The committee ___ Ms. Chen the new project manager.', o: ['appointed', 'was appointed', 'appointing', 'appointment'], a: 0,
        e: '這是第 ⑤ 型 S＋V＋O＋C：appoint＋人＋職位，主動語態，用 appointed。\nwas appointed 是被動，後面就不該再有 Ms. Chen 當受詞；appointing 單獨不能當主要動詞；appointment 是名詞。\n中譯：委員會任命陳小姐為新的專案經理。' },
      { q: 'The new software made the process much ___.', o: ['simply', 'simplicity', 'simplifying', 'simpler'], a: 3,
        e: 'make＋受詞＋補語，補語要用形容詞；前面有 much 修飾，所以要用比較級 simpler。\nsimply 是副詞，不能當補語；simplicity 是名詞，much simplicity 放在這裡不通；simplifying 不能當受詞補語。\n中譯：新軟體讓流程簡單多了。' },
      { q: 'Mr. Park ___ the clients a detailed estimate yesterday.', o: ['was sent', 'sending', 'sent', 'to send'], a: 2,
        e: '第 ④ 型 S＋V＋O＋O：send＋人（the clients）＋東西（a detailed estimate），有 yesterday 用過去式 sent。\nwas sent 是被動，後面不會有兩個受詞；sending、to send 都不能當句子的主要動詞。\n中譯：朴先生昨天寄給客戶一份詳細的估價單。' },
      { q: 'All visitors must ___ the reception desk upon arrival.', o: ['arrive', 'reach to', 'approach to', 'report to'], a: 3,
        e: 'report 是不及物，要接 to 才能接地點：report to the reception desk（到櫃台報到）。\narrive 後面要加 at；reach 和 approach 是及物，後面不加 to。\n中譯：所有訪客抵達時都必須到接待櫃台報到。' },
    ],
  },
  {
    id: 's2',
    lv: 2,
    title: '不定詞 to V',
    learn: '知道哪些動詞接 to V，會用 to V 表目的',
    sections: [
      {
        h: '不定詞是什麼、多益怎麼考',
        md: `**不定詞**就是「to＋原形動詞」，例如 to open、to finish。它的感覺是「**還沒發生、要去做**」，所以常放在「想要、計畫、決定」這類動詞後面。

多益最常考的三種：
- ① 某個動詞後面要接 to V 還是 V-ing？
- ② 表示「為了…」的 to V / in order to V
- ③ 固定句型：be able to、be likely to、too...to、enough to

⚠️ to 後面一定是**原形**：to open，不是 to opened、to opening（注意：look forward to 那種 to 是介系詞，下一章會講）。`,
        ex: [
          ['The company has decided to open a new branch.', '公司已經決定開一家新分店。'],
          ['We need to finish the report by Friday.', '我們需要在週五前完成報告。'],
        ],
      },
      {
        h: '後面接 to V 的動詞',
        md: `這些動詞都帶有「打算、希望、未來」的感覺，後面接 to V：

| 類型 | 動詞 |
|---|---|
| 想要、希望 | want、hope、wish、would like、expect |
| 計畫、決定 | plan、decide、intend、aim、choose |
| 同意、拒絕 | agree、refuse、promise、offer |
| 努力、設法 | try、attempt、manage、strive、fail |

另外一種是「動詞＋人＋to V」，叫別人去做：ask、expect、encourage、remind、require、allow、invite＋**人**＋to V。

🧠 記法：「想、要、計畫、決定、答應」＝還沒做 → to V。`,
        ex: [
          ['Ms. Lin agreed to lead the training session.', '林小姐同意主持訓練課程。'],
          ['We hope to complete the project by the end of the month.', '我們希望在月底前完成專案。'],
          ['Management expects sales to increase by 10 percent.', '管理階層預期銷售額成長 10%。'],
          ['The manager reminded us to submit our timesheets.', '經理提醒我們交工時表。'],
        ],
      },
      {
        h: 'to V 表目的、固定句型',
        md: `### 表示「為了…」
句子已經完整了，後面再加 to V 或 in order to V，表示目的。in order to 比較正式，意思一樣。否定是 in order **not** to V。

### 常考固定句型
| 句型 | 意思 | 例子 |
|---|---|---|
| be able to V | 能夠 | be able to attend |
| be likely to V | 很可能 | is likely to arrive late |
| be about to V | 即將 | is about to begin |
| be eager to V | 渴望 | is eager to learn |
| too＋形容詞＋to V | 太…而不能 | too long to review |
| 形容詞＋enough＋to V | 夠…可以 | experienced enough to handle |

⚠️ 常錯：enough 放在**形容詞後面**（experienced enough），不是 enough experienced。
⚠️ 常錯：in order to 後面一定接原形，不能接 V-ing。`,
        ex: [
          ['Please call the front desk in order to confirm your reservation.', '請打電話給櫃台以確認您的訂房。'],
          ['The shipment is likely to arrive late because of the storm.', '因為暴風雨，貨物很可能會晚到。'],
          ['The report was too long to review in one meeting.', '這份報告太長，一次會議看不完。'],
          ['The intern is experienced enough to handle client calls.', '這位實習生經驗夠，可以處理客戶電話。'],
        ],
      },
      {
        h: "常見錯誤與解題示範",
        md: `### 題目：The company has decided ___ a new branch.
① 空格前面是 decide，屬於「決定、計畫」類動詞。
② 這類動詞後面接 to V → 選 to open。

### 題目：The intern is experienced ___ to handle calls.
① 空格在形容詞**後面**、to V **前面**。
② 「形容詞＋enough＋to V」→ 選 enough。too 要放在形容詞前面，所以不可能。

⚠️ 常錯整理：
- want 後面不接 V-ing：want going ✗ → want to go ✓
- would like 後面也接 to V：would like to order ✓
- 「叫某人做」要有 to：ask him to call ✓（ask him call ✗）
- 但 make、let、have 例外，接原形：let me know ✓、make him wait ✓

🧠 多益看到 so as to 也一樣是「為了」，跟 in order to 同義，後面接原形。`,
        ex: [
          ["The manager asked him to call the client back.", "經理請他回電給客戶。"],
          ["Please let me know your schedule.", "請讓我知道你的行程。"],
          ["We left early so as to avoid the traffic.", "我們提早出發以避開車潮。"],
        ],
      },
    ],
    tips: [
      'decide / plan / hope / agree / expect 後面 → to V',
      'in order ___ → 填 to＋原形',
      'be able / likely / about ___ → to＋原形',
      'too＋形容詞＋to V；形容詞＋enough＋to V',
    ],
    practice: [
      { q: 'The company has decided ___ a new branch in Kaohsiung.', o: ['opening', 'to open', 'open', 'opened'], a: 1,
        e: 'decide 後面接不定詞 to V，表示決定要去做的事。\nopening 是動名詞，decide 不接 V-ing；open、opened 不能直接接在 decided 後面。\n中譯：公司已經決定在高雄開一家新分店。' },
      { q: 'Ms. Lin agreed ___ the training session next week.', o: ['leading', 'lead', 'to lead', 'led'], a: 2,
        e: 'agree 後面接 to V：agree to lead（同意主持）。\nleading、lead、led 都不能直接接在 agreed 後面當受詞。\n中譯：林小姐同意主持下週的訓練課程。' },
      { q: 'We hope ___ the project by the end of the month.', o: ['to complete', 'completing', 'complete', 'completed'], a: 0,
        e: 'hope 後面接 to V，表示希望未來做到的事。\nhope 不接 V-ing；complete、completed 不能直接接在 hope 後面。\n中譯：我們希望在月底前完成這個專案。' },
      { q: 'The shipment is likely ___ late because of the storm.', o: ['arriving', 'to arrive', 'arrive', 'arrived'], a: 1,
        e: '固定句型 be likely to V（很可能會…），所以填 to arrive。\narriving、arrive、arrived 都不能接在 is likely 後面。\n中譯：因為暴風雨，這批貨很可能會晚到。' },
      { q: 'Please call the front desk in order ___ your reservation.', o: ['confirm', 'confirming', 'to confirm', 'confirmed'], a: 2,
        e: 'in order to V 表示目的「為了…」，in order 後面一定接 to＋原形。\nconfirm 少了 to；confirming、confirmed 形式都不對。\n中譯：請打電話給櫃台以確認您的訂房。' },
      { q: 'The report was too long ___ in one meeting.', o: ['reviewing', 'review', 'reviewed', 'to review'], a: 3,
        e: '句型 too＋形容詞＋to V（太…而無法…），所以填 to review。\nreviewing、review、reviewed 都不能接在 too long 後面形成這個句型。\n中譯：這份報告太長了，無法在一次會議中看完。' },
      { q: 'The new intern is experienced ___ to handle client calls alone.', o: ['enough', 'too', 'so', 'very'], a: 0,
        e: '句型「形容詞＋enough＋to V」（夠…可以…），enough 放在形容詞 experienced 後面。\ntoo 要放在形容詞前面而且意思是「太…而不能」；so、very 也都要放在形容詞前面，而且不能接 to handle。\n中譯：新來的實習生經驗夠，可以獨自處理客戶電話。' },
      { q: 'Will you be able ___ the meeting tomorrow?', o: ['to attend', 'attend', 'attending', 'attended'], a: 0,
        e: '固定句型 be able to V（能夠），所以填 to attend。\nattend 少了 to；attending、attended 不能接在 be able 後面。\n中譯：你明天能出席會議嗎？' },
      { q: 'Management expects sales ___ by 10 percent this year.', o: ['increasing', 'to increase', 'increase', 'increased'], a: 1,
        e: 'expect＋受詞＋to V（預期某事會…），受詞是 sales，後面接 to increase。\nincreasing、increase、increased 都不能用在 expect＋受詞 的句型。\n中譯：管理階層預期今年銷售額會成長 10%。' },
      { q: 'Mr. Wu plans ___ his presentation before the client arrives.', o: ['rehearse', 'rehearsing', 'rehearsed', 'to rehearse'], a: 3,
        e: 'plan 後面接 to V，表示計畫要做的事。\nrehearse 少了 to；plan 不接 V-ing；rehearsed 不能接在 plans 後面。\n中譯：吳先生打算在客戶到之前先排練他的簡報。' },
    ],
  },
  {
    id: 's3',
    lv: 2,
    title: '動名詞 V-ing',
    learn: '分辨後面接 V-ing 的動詞，搞懂 to 是介系詞的陷阱',
    sections: [
      {
        h: '動名詞是什麼',
        md: `**動名詞**就是動詞加 -ing，把「動作」變成「一件事」來用，所以它可以當主詞、當受詞、放在介系詞後面。

跟上一章的 to V 比較：
| | 感覺 | 例子 |
|---|---|---|
| to V | 還沒做、打算要做 | I plan **to visit** the factory. |
| V-ing | 這件事本身、已經在做或做過 | I enjoy **visiting** factories. |

多益最常考：① 哪些動詞後面只能接 V-ing ② 介系詞後面要用 V-ing ③ look forward to 這類「to 是介系詞」的陷阱。`,
        ex: [
          ['Reading financial reports takes a lot of time.', '看財報很花時間。（V-ing 當主詞）'],
          ['I enjoy working with international clients.', '我喜歡跟國際客戶合作。'],
        ],
      },
      {
        h: '後面只能接 V-ing 的動詞',
        md: `| 意思 | 動詞 |
|---|---|
| 喜歡、享受 | enjoy |
| 避免、延後 | avoid、postpone、delay、put off |
| 考慮、建議 | consider、suggest、recommend |
| 完成、停止、繼續 | finish、quit、keep |
| 介意、否認 | mind、deny、risk |

🧠 記法口訣：「享受（enjoy）考慮（consider）完（finish）就避免（avoid）延後（postpone），建議（suggest）別介意（mind）」。

⚠️ suggest 後面不能接 to V：suggest **to postpone** ✗、suggest **postponing** ✓（或 suggest that we postpone）。`,
        ex: [
          ['Would you consider extending the deadline?', '你會考慮延長截止日嗎？'],
          ['The manager suggested postponing the meeting until Friday.', '經理建議把會議延到週五。'],
          ['The client avoided making any commitments.', '客戶避免做出任何承諾。'],
        ],
      },
      {
        h: '介系詞後面接 V-ing，含 to 陷阱',
        md: `規則很單純：**介系詞（in、on、at、for、of、about、by、without、before、after…）後面，動詞一律改成 V-ing。**

- before **signing** the contract
- thank you for **coming**
- by **using** the new system

最大陷阱是下面這些片語，裡面的 to 是**介系詞**不是不定詞，所以後面接 V-ing：

| 片語 | 意思 |
|---|---|
| look forward to V-ing | 期待 |
| be committed to V-ing | 致力於 |
| be used to / get used to V-ing | 習慣於 |
| be dedicated / devoted to V-ing | 投入於 |
| object to V-ing | 反對 |
| when it comes to V-ing | 說到… |

⚠️ 分清楚：be used to **working**（習慣工作）vs used to **work**（以前常工作）。`,
        ex: [
          ['We look forward to seeing you at the conference.', '我們期待在研討會上見到您。'],
          ['Our company is committed to providing excellent service.', '本公司致力於提供優質服務。'],
          ['Most staff members have gotten used to working from home.', '大部分員工已經習慣在家工作。'],
          ['Please read the terms carefully before signing the contract.', '簽約前請仔細閱讀條款。'],
        ],
      },
      {
        h: 'to V 或 V-ing 意思不同',
        md: `| 動詞 | ＋to V（還沒做） | ＋V-ing（已經做／正在做） |
|---|---|---|
| stop | 停下來**去做**另一件事 | 停止**正在做**的事 |
| remember | 記得**要去**做 | 記得**做過** |
| forget | 忘記**要去**做 | 忘記**做過** |
| try | 努力試著做 | 試試看做（當作方法） |

🧠 記法：to V 指向「未來」，V-ing 指向「過去或正在」。

⚠️ 解題技巧：看句子裡的時間線索。有「when you leave（等一下離開時）」→ 還沒做 → to V；有「last year」→ 已經做過 → V-ing。`,
        ex: [
          ['Please remember to turn off the lights when you leave.', '離開時請記得關燈。'],
          ['I remember meeting him at the trade show last year.', '我記得去年在商展見過他。'],
          ['The technician stopped to take a short break.', '技術人員停下來休息一下。'],
          ['The company stopped producing the old model.', '公司停產舊機型了。'],
        ],
      },
      {
        h: "解題示範：先問 to 是哪一種",
        md: `看到空格前面是 to，先停下來問：**這個 to 是不定詞，還是介系詞？**

### 測試方法
把空格換成一個名詞試試看。如果放名詞也通，這個 to 就是**介系詞**，後面要接 V-ing。

- look forward to **the meeting** ✓（名詞放得進去）→ look forward to **meeting** you
- be committed to **quality** ✓ → be committed to **providing** quality
- decide to **the meeting** ✗（名詞放不進去）→ 是不定詞 → decide to **open**

### 主詞位置
句子開頭要放「一件事」當主詞時，用 V-ing：**Reviewing** the contract takes time. 也可以寫成 To review...，但多益選項裡通常 V-ing 才是答案。

⚠️ 常錯：suggest、recommend 後面接 to V 是中式英文。要寫 suggest **doing** 或 suggest that＋主詞＋原形動詞。`,
        ex: [
          ["Reviewing the contract carefully takes time.", "仔細審查合約很花時間。"],
          ["I recommend booking the hotel early.", "我建議早點訂飯店。"],
          ["She is dedicated to improving customer satisfaction.", "她致力於提升顧客滿意度。"],
        ],
      },
    ],
    tips: [
      'enjoy / avoid / consider / suggest / finish / postpone → V-ing',
      '介系詞後面 → V-ing',
      'look forward to / be committed to / be used to → V-ing',
      'remember / forget / stop：未來用 to V，過去用 V-ing',
    ],
    practice: [
      { q: 'Would you consider ___ the deadline by one week?', o: ['extend', 'to extend', 'extending', 'extended'], a: 2,
        e: 'consider 後面接動名詞 V-ing，所以填 extending。\nconsider 不接原形或 to V；extended 不能當 consider 的受詞。\n中譯：你會考慮把截止日延長一週嗎？' },
      { q: 'We look forward to ___ you at the conference.', o: ['see', 'seeing', 'seen', 'be seeing'], a: 1,
        e: 'look forward to 的 to 是介系詞，後面接 V-ing：seeing。\nsee、be seeing 是把 to 誤當成不定詞；seen 是過去分詞，不能接在介系詞後面。\n中譯：我們期待在研討會上見到您。' },
      { q: 'The manager suggested ___ the meeting until Friday.', o: ['postponing', 'to postpone', 'postpone', 'postponed'], a: 0,
        e: 'suggest 後面接 V-ing（或 that 子句），所以填 postponing。\nsuggest 不接 to V；postpone、postponed 不能直接接在 suggested 後面。\n中譯：經理建議把會議延到週五。' },
      { q: 'Before ___ the contract, please read all the terms carefully.', o: ['sign', 'signed', 'to sign', 'signing'], a: 3,
        e: 'before 在這裡是介系詞，後面接 V-ing：before signing。\nsign、to sign 不能放在介系詞後面；signed 的意思是被動，不符合這裡「你去簽」的主動語意。\n中譯：簽約之前，請仔細閱讀所有條款。' },
      { q: 'Our company is committed to ___ excellent customer service.', o: ['provide', 'providing', 'provided', 'be provided'], a: 1,
        e: 'be committed to 的 to 是介系詞，後面接 V-ing：providing。\nprovide、be provided 是把 to 誤當不定詞；provided 不能接在介系詞後面當受詞。\n中譯：本公司致力於提供卓越的客戶服務。' },
      { q: 'Please remember ___ off the lights when you leave the office.', o: ['turning', 'turn', 'to turn', 'turned'], a: 2,
        e: '「when you leave」表示還沒發生的事，remember to V＝記得要去做，所以填 to turn。\nremember turning 是「記得做過」，跟未來的時間不合；turn、turned 不能直接接在 remember 後面。\n中譯：離開辦公室時請記得關燈。' },
      { q: 'After working for six hours straight, the technician stopped ___ a short break.', o: ['taking', 'take', 'to take', 'taken'], a: 2,
        e: '連續工作六小時後「停下來去休息」，是 stop to V（停下手邊的事去做另一件事）。\nstopped taking 意思是「不再休息」，跟語意相反；take、taken 不能接在 stopped 後面。\n中譯：連續工作六小時後，技術人員停下來稍作休息。' },
      { q: 'Most of our staff members have gotten used to ___ from home.', o: ['work', 'working', 'worked', 'be working'], a: 1,
        e: 'get used to（習慣於）的 to 是介系詞，後面接 V-ing：working。\nwork、be working 是把 to 誤當不定詞；worked 不能放在介系詞後面。\n中譯：我們大部分員工已經習慣在家工作了。' },
      { q: 'The client avoided ___ any commitments during the negotiation.', o: ['make', 'to make', 'made', 'making'], a: 3,
        e: 'avoid 後面接 V-ing，所以填 making。\navoid 不接原形或 to V；made 不能當 avoided 的受詞。\n中譯：客戶在談判期間避免做出任何承諾。' },
      { q: 'I will never forget ___ our biggest client in Paris last year.', o: ['meeting', 'to meet', 'meet', 'met'], a: 0,
        e: '有 last year，是過去發生的事，forget V-ing＝忘記做過某事，所以填 meeting。\nforget to meet 是「忘記要去見」，跟 last year 矛盾；meet、met 不能接在 forget 後面。\n中譯：我永遠不會忘記去年在巴黎和我們最大客戶見面的事。' },
    ],
  },
  {
    id: 's4',
    lv: 2,
    title: '分詞形容詞 -ing／-ed',
    learn: '判斷用 -ing 還是 -ed，會把分詞放在名詞前後',
    sections: [
      {
        h: '分詞是什麼、為什麼常考',
        md: `**分詞**就是動詞變成 -ing 或 -ed（過去分詞）的樣子，拿來當形容詞用。多益 Part 5 幾乎每份考卷都有：exciting 還是 excited？attaching 還是 attached？

判斷只看一件事：**被修飾的名詞，跟這個動作是什麼關係？**

| 形式 | 關係 | 感覺 | 例子 |
|---|---|---|---|
| V-ing（現在分詞） | 主動 | 名詞「去做」這件事、讓人… | a **motivating** speech（激勵人的演講） |
| V-ed（過去分詞） | 被動 | 名詞「被」做、感到… | a **qualified** technician（被認證合格的技術員） |`,
        ex: [
          ['The CEO gave a motivating speech.', '執行長發表了一場激勵人心的演講。'],
          ['We need a qualified technician to fix the server.', '我們需要一位合格的技術人員來修伺服器。'],
        ],
      },
      {
        h: '情緒動詞：-ing 讓人…、-ed 感到…',
        md: `英文的情緒動詞（excite、interest、disappoint、satisfy、confuse、surprise、bore、tire）原本的意思是「**讓別人**有某種感覺」。所以：

| -ing：東西「讓人」… | -ed：人「感到」… |
|---|---|
| The news is **exciting**. 消息令人興奮 | The staff are **excited**. 員工感到興奮 |
| The results are **disappointing**. 結果令人失望 | The manager is **disappointed**. 經理很失望 |
| The instructions are **confusing**. 說明令人困惑 | Customers are **confused**. 顧客很困惑 |

🧠 記法：**人**感覺 → -ed；**事物**造成感覺 → -ing。
⚠️ 例外提醒：人也可以用 -ing，表示「這個人讓別人有這種感覺」，例如 He is a boring speaker（他是個講話很無聊的人）。還是回到「誰讓誰有感覺」去判斷。`,
        ex: [
          ['The results of the survey were very disappointing.', '調查結果非常令人失望。'],
          ['The staff were excited to hear about the bonus.', '員工聽到獎金的消息都很興奮。'],
          ['All interested applicants should send a résumé.', '所有有興趣的應徵者都應寄履歷。'],
        ],
      },
      {
        h: '分詞放在名詞前面',
        md: `一個字的分詞通常放在名詞**前面**，跟一般形容詞一樣。

| 常考 -ed＋名詞 | 常考 -ing＋名詞 |
|---|---|
| attached file 附加檔案 | leading company 領導廠商 |
| qualified candidate 合格人選 | existing customers 現有客戶 |
| experienced staff 有經驗的員工 | remaining items 剩下的品項 |
| limited time 有限的時間 | upcoming event 即將到來的活動 |
| quoted price 報價 | growing demand 成長中的需求 |
| revised schedule 修訂後的時程 | rising costs 上漲的成本 |

🧠 判斷：價格是「被報」→ quoted；需求是「自己在成長」→ growing。`,
        ex: [
          ['The quoted price includes breakfast.', '報價包含早餐。'],
          ['Please check the revised schedule.', '請查看修訂後的時程表。'],
          ['Rising costs have reduced our profits.', '上漲的成本讓我們的利潤減少了。'],
        ],
      },
      {
        h: '分詞片語放在名詞後面',
        md: `分詞後面還帶著其他字（變成片語）時，要放在名詞**後面**。其實它就是關係子句省略了「who/which＋be」：

- the documents **(which are) attached** to this email → the documents attached to this email
- the man **(who is) standing** next to the desk → the man standing next to the desk
- customers **(who wish)** to return items → customers **wishing** to return items

判斷方法跟前面一樣：名詞自己做 → V-ing；名詞被做 → V-ed。

⚠️ 常錯：名詞後面已經有主要動詞時，空格就不能再放一個動詞（stands、are manufactured），只能放分詞。`,
        ex: [
          ['Please review the documents attached to this email.', '請查看這封信附加的文件。'],
          ['The man standing next to the reception desk is our CEO.', '站在接待櫃台旁的男士是我們的執行長。'],
          ['The products manufactured in this factory are shipped worldwide.', '這間工廠生產的產品銷往全世界。'],
          ['Customers wishing to return items must present a receipt.', '想退貨的顧客必須出示收據。'],
        ],
      },
      {
        h: "解題示範與常錯整理",
        md: `### 題目：Please review the documents ___ to this email.
① 空格前面是名詞 documents，句子已經有動詞 review → 空格不能再放動詞，只能放分詞。
② 文件是「被」附加 → 被動 → attached。

### 題目：The staff were ___ to hear the news.
① 主詞 staff 是人。
② 人「感到」興奮 → excited。

⚠️ 常錯整理：
- 有經驗的員工是 experienced staff，不是 experiencing staff
- 附加檔案是 attached file，不是 attaching file
- 現有客戶是 existing customers（客戶自己存在，主動）
- 剩下的時間是 remaining time（時間自己剩下，主動）
- 讓人滿意的結果 satisfying results；感到滿意的顧客 satisfied customers

🧠 不確定時，把它還原成句子：the file **is attached**（被動）→ attached；customers **exist**（主動）→ existing。`,
        ex: [
          ["Existing customers will receive a 10 percent discount.", "現有客戶可享九折優惠。"],
          ["We received many satisfied comments from customers.", "我們收到許多顧客的滿意回饋。"],
          ["Please use the remaining time to ask questions.", "請利用剩下的時間發問。"],
        ],
      },
    ],
    tips: [
      '人感到 → -ed；事物讓人 → -ing',
      '名詞被做 → -ed（attached、quoted）；名詞自己做 → -ing',
      '名詞＋___＋片語，句子已有動詞 → 填分詞',
    ],
    practice: [
      { q: 'The results of the survey were very ___.', o: ['disappointing', 'disappointed', 'disappoint', 'disappointment'], a: 0,
        e: '主詞是 results（結果），是「讓人失望」的事物，用 -ing：disappointing。\ndisappointed 是人「感到失望」；disappoint 是動詞；disappointment 是名詞，不能被 very 修飾。\n中譯：調查結果非常令人失望。' },
      { q: 'The staff were ___ to hear about the year-end bonus.', o: ['excitement', 'exciting', 'excite', 'excited'], a: 3,
        e: '主詞是 staff（員工），是人「感到興奮」，用 -ed：excited。\nexciting 是「令人興奮的」，用來形容事物；excite 是動詞；excitement 是名詞，不能放在 were 後面接 to hear。\n中譯：員工聽到年終獎金的消息都很興奮。' },
      { q: 'Please review the documents ___ to this email.', o: ['attaching', 'attach', 'attached', 'attaches'], a: 2,
        e: '文件是「被附加」在信裡，被動關係用過去分詞 attached（＝which are attached）。\nattaching 是主動，文件不會自己去附加；attach、attaches 是動詞，句子已經有動詞 review 了。\n中譯：請查看這封電子郵件所附的文件。' },
      { q: 'The man ___ next to the reception desk is our new CEO.', o: ['standing', 'stands', 'stood', 'is standing'], a: 0,
        e: '男士是自己「站著」，主動用現在分詞 standing，修飾 the man（＝who is standing）。\n句子的主要動詞是 is，所以 stands、is standing 不能再當動詞；stood 放這裡也會多出一個動詞。\n中譯：站在接待櫃台旁的那位男士是我們的新執行長。' },
      { q: 'All ___ applicants must submit two letters of recommendation.', o: ['interesting', 'interested', 'interest', 'interests'], a: 1,
        e: 'applicants（應徵者）是人，「感到有興趣」用 -ed：interested applicants。\ninteresting applicants 是「有趣的應徵者」，意思不對；interest、interests 是名詞或動詞，不能這樣修飾 applicants。\n中譯：所有有興趣的應徵者都必須繳交兩封推薦信。' },
      { q: 'The ___ price includes breakfast and airport transfer.', o: ['quoting', 'quotes', 'to quote', 'quoted'], a: 3,
        e: '價格是「被報出來的」，被動用過去分詞 quoted：the quoted price（報價）。\nquoting 是主動，價格不會自己去報價；quotes 是動詞或複數名詞；to quote 不能放在 the 和名詞中間。\n中譯：報價包含早餐和機場接送。' },
      { q: 'The products ___ in this factory are shipped to over 30 countries.', o: ['manufacturing', 'manufactured', 'manufacture', 'are manufactured'], a: 1,
        e: '產品是「被製造」，用過去分詞 manufactured 修飾 products（＝which are manufactured）。\nmanufacturing 是主動，產品不會自己製造東西；句子主要動詞是 are shipped，所以不能再放 manufacture、are manufactured。\n中譯：這間工廠製造的產品運往 30 多個國家。' },
      { q: 'Customers ___ to return items must present a receipt.', o: ['wished', 'wish', 'wishing', 'are wishing'], a: 2,
        e: '顧客自己「想要」退貨，主動用現在分詞 wishing（＝who wish）。\nwished 是被動或過去式，放這裡不通；主要動詞是 must present，所以 wish、are wishing 不能再當動詞。\n中譯：想退貨的顧客必須出示收據。' },
      { q: 'The CEO gave a ___ speech at the annual meeting.', o: ['motivated', 'motivates', 'motivate', 'motivating'], a: 3,
        e: '演講是「激勵別人的」，主動用 -ing：motivating speech。\nmotivated 是「受到激勵的」，用來形容人；motivates、motivate 是動詞，不能放在 a 和名詞中間。\n中譯：執行長在年會上發表了一場激勵人心的演講。' },
      { q: 'We need a ___ technician to fix the server.', o: ['qualified', 'qualifying', 'qualify', 'qualification'], a: 0,
        e: '技術人員是「被認定合格」的，用 qualified（合格的、有資格的）。\nqualifying 是「用來取得資格的」（例如 qualifying exam），不是形容人；qualify 是動詞；qualification 是名詞，意思不通。\n中譯：我們需要一位合格的技術人員來修理伺服器。' },
    ],
  },
  {
    id: 's5',
    lv: 2,
    title: '連接詞',
    learn: '依前後句的邏輯選對連接詞，搞定成對連接詞',
    sections: [
      {
        h: '連接詞是什麼、多益怎麼考',
        md: `**連接詞**是把兩個字、兩個片語或兩個句子接起來的字。多益考連接詞時，空格前後通常都是完整句子，你要做的事就是：**看懂前後兩句的邏輯關係**（因果？轉折？條件？時間？），再選對應的字。

連接詞分三種：
- ① **對等連接詞**：兩邊地位一樣（and、but、or、so）
- ② **從屬連接詞**：帶出一個「附屬的」子句，說明原因、條件、時間（because、if、when…）
- ③ **相關連接詞**：兩個字成對出現（both...and、either...or…）

**子句**＝有主詞＋動詞的一小段句子。`,
      },
      {
        h: '對等與從屬連接詞',
        md: `| 邏輯 | 對等連接詞 | 從屬連接詞 |
|---|---|---|
| 加上 | and | |
| 轉折、相反 | but、yet | although、even though、while |
| 選擇 | or | |
| 結果 | so | |
| 原因 | | because、since、as |
| 條件 | | if、unless（除非）、once（一旦）、as long as |
| 時間 | | when、while、before、after、until、as soon as（一…就） |

- 對等連接詞放在兩句**中間**，前面常加逗號：..., so we missed the flight.
- 從屬連接詞帶出的子句可以放前面或後面：**Although** it was expensive, ... / ... **if** her manager approves.

⚠️ unless＝if not，後面不要再加 not。
⚠️ 時間、條件子句（if、when、once、as soon as）用**現在式**表示未來：as soon as you **finish**，不是 will finish。`,
        ex: [
          ['Ms. Ho will attend the seminar if her manager approves the budget.', '如果經理核准預算，何小姐會參加研討會。'],
          ['You will not receive a refund unless you return the item within 30 days.', '除非在 30 天內退回商品，否則不會退款。'],
          ['Please send me the file as soon as you finish editing it.', '一編輯完就請把檔案寄給我。'],
          ['The flight was delayed, so we missed our connection.', '班機延誤了，所以我們錯過了轉機。'],
        ],
      },
      {
        h: '相關連接詞：成對出現',
        md: `| 句型 | 意思 | 動詞跟誰一致 |
|---|---|---|
| both A and B | A 和 B 都 | 複數 |
| either A or B | 不是 A 就是 B | 跟 B |
| neither A nor B | A 和 B 都不 | 跟 B |
| not only A but (also) B | 不只 A 也 B | 跟 B |

解題就是「**配對**」：看到 both 找 and、看到 either 找 or、看到 neither 找 nor、看到 not only 找 but also。

⚠️ 常錯：neither 配 or、either 配 nor、both 配 or，全部都錯。
⚠️ not only A **but also** B，不是 and also。`,
        ex: [
          ['Both the marketing team and the sales team will join the workshop.', '行銷團隊和業務團隊都會參加工作坊。'],
          ['Either Mr. Lee or Ms. Wang will present the results.', '不是李先生就是王小姐會報告結果。'],
          ['Neither the manager nor her assistant was available.', '經理和她的助理都沒空。'],
          ['The new laptop is not only light but also very powerful.', '新筆電不只輕，效能也很強。'],
        ],
      },
      {
        h: "解題示範：先抓邏輯",
        md: `連接詞題四個選項文法都對，差別只在**意思**，所以一定要讀懂前後兩句。

### 題目：You will not receive a refund ___ you return the item within 30 days.
① 前半句：不會退款。後半句：30 天內退貨。
② 兩句關係：要 30 天內退才會退款 → 「除非」→ unless。
③ 用 if 代進去檢查：「如果 30 天內退貨就不退款」→ 不合理，刪掉。

### 常考的邏輯對照
| 前句 | 後句 | 關係 | 用 |
|---|---|---|---|
| 班機延誤 | 錯過轉機 | 結果 | so |
| 銷售增加 | 利潤下降 | 相反 | but / although |
| 你寫完 | 寄給我 | 一…就 | as soon as / once |
| 經理核准 | 我會去 | 條件 | if / once |

⚠️ because 和 so 不能同時出現在一句：Because it rained, so we stayed ✗。中文說「因為…所以…」，英文只能挑一個。同樣 although 和 but 也不能同時用。`,
        ex: [
          ["Once the contract is signed, we will begin production.", "合約一簽好，我們就開始生產。"],
          ["Because it rained, we stayed inside.", "因為下雨，我們待在室內。"],
        ],
      },
    ],
    tips: [
      '先判斷前後句邏輯：因果、轉折、條件、時間',
      '「不…就不…」→ unless；「一…就…」→ as soon as',
      'both–and、either–or、neither–nor、not only–but also',
    ],
    practice: [
      { q: 'Ms. Ho will attend the seminar ___ her manager approves the travel budget.', o: ['if', 'but', 'so', 'or'], a: 0,
        e: '後半句是參加的「條件」：經理核准預算才去，用 if。\nbut 表轉折、so 表結果、or 表選擇，都不符合「條件」的邏輯。\n中譯：如果經理核准差旅預算，何小姐就會參加研討會。' },
      { q: '___ the hotel was expensive, most attendees chose to stay there because of its location.', o: ['Because', 'Although', 'Unless', 'So'], a: 1,
        e: '「飯店很貴」跟「大家還是選擇住那裡」是相反的轉折關係，用 Although（雖然）。\nBecause 會變成「因為貴所以住」，不合邏輯；Unless 是「除非」；So 不能放在句首帶出這種子句。\n中譯：雖然那家飯店很貴，大多數與會者還是因為地點而選擇住那裡。' },
      { q: 'You will not receive a refund ___ you return the item within 30 days.', o: ['if', 'because', 'unless', 'although'], a: 2,
        e: '「不會退款，除非在 30 天內退回」，用 unless（除非、如果不）。\nif 會變成「如果退回就不退款」，不合理；because、although 的邏輯也不對。\n中譯：除非您在 30 天內退回商品，否則將無法退款。' },
      { q: 'Please send me the file ___ you finish editing it.', o: ['as soon as', 'unless', 'although', 'so'], a: 0,
        e: '「一編輯完就寄給我」，時間緊接著，用 as soon as（一…就…）。\nunless（除非）、although（雖然）、so（所以）都不符合語意。\n中譯：你一編輯完就請把檔案寄給我。' },
      { q: 'Both the marketing team ___ the sales team will join the workshop.', o: ['or', 'nor', 'and', 'but also'], a: 2,
        e: '前面有 Both，固定搭配 both A and B。\nor 配 either、nor 配 neither、but also 配 not only。\n中譯：行銷團隊和業務團隊都會參加工作坊。' },
      { q: 'Either Mr. Lee ___ Ms. Wang will present the quarterly results.', o: ['and', 'nor', 'or', 'but'], a: 2,
        e: '前面有 Either，固定搭配 either A or B（不是 A 就是 B）。\nand 配 both、nor 配 neither、but 不跟 either 搭配。\n中譯：不是李先生就是王小姐會報告季度業績。' },
      { q: 'The new laptop is not only light ___ very powerful.', o: ['and also', 'but also', 'or', 'nor'], a: 1,
        e: '前面有 not only，固定搭配 not only A but also B。\nand also 是常見錯誤搭配；or、nor 都不能跟 not only 配。\n中譯：新筆電不只很輕，效能也非常強。' },
      { q: 'Neither the manager ___ her assistant was available to answer the call.', o: ['or', 'and', 'but', 'nor'], a: 3,
        e: '前面有 Neither，固定搭配 neither A nor B（兩者都不）。\nor 配 either、and 配 both、but 不跟 neither 配。\n中譯：經理和她的助理都沒空接電話。' },
      { q: 'The flight was delayed, ___ we missed our connection in Hong Kong.', o: ['so', 'but', 'or', 'because'], a: 0,
        e: '班機延誤 → 結果錯過轉機，是因果關係，結果前面用 so。\nbut 表轉折；or 表選擇；because 會變成「因為錯過轉機所以班機延誤」，因果顛倒。\n中譯：班機延誤了，所以我們在香港錯過了轉機。' },
      { q: 'Our sales increased last year, ___ our profits fell because of higher costs.', o: ['so', 'or', 'and', 'but'], a: 3,
        e: '銷售增加、利潤卻下降，前後相反，用 but 表轉折。\nso 表結果，但銷售增加不會「導致」利潤下降；or 表選擇；and 無法表現相反的語氣。\n中譯：我們去年銷售額增加了，但利潤因成本上升而下降。' },
    ],
  },
  {
    id: 's6',
    lv: 2,
    title: '連接詞 vs 介系詞',
    learn: '看空格後面是子句還是名詞，選連接詞或介系詞',
    sections: [
      {
        h: '一樣意思，兩種寫法',
        md: `多益超愛考這種題目：四個選項**意思都差不多**（because、because of、although、despite），差別只在文法。這時候不要看意思，要看**空格後面接什麼**：

| 空格後面 | 要選 |
|---|---|
| 子句（主詞＋動詞）：the rain **was** heavy | **連接詞** |
| 名詞或 V-ing：the heavy rain / signing the contract | **介系詞** |

🧠 解題步驟：① 找空格後面到逗號之間有沒有動詞 ② 有動詞 → 連接詞；沒有 → 介系詞 ③ 再用邏輯（因果、轉折）挑一個。`,
        ex: [
          ['The event was canceled because it rained heavily.', '活動因為下大雨取消了。（because＋子句）'],
          ['The event was canceled because of the heavy rain.', '活動因為大雨取消了。（because of＋名詞）'],
        ],
      },
      {
        h: '常考對照表',
        md: `| 意思 | 連接詞（＋子句） | 介系詞（＋名詞／V-ing） |
|---|---|---|
| 因為 | because、since、as | because of、due to、owing to |
| 雖然 | although、even though、though | despite、in spite of |
| 在…期間 | while | during |
| 在…之前 | before | before、prior to |
| 如果、萬一 | if、in case | in case of |
| 直到 | until | until |

- before、after、until 兩種身分都有，後面接子句或名詞都可以。
- prior to 只能當介系詞：prior to **the meeting**、prior to **entering**。

⚠️ 常錯：despite **of** ✗。despite 後面直接接名詞；in spite **of** 才要 of。
⚠️ 常錯：during **I was** waiting ✗ → **while** I was waiting。`,
        ex: [
          ['Despite the high price, the new model sold out within a week.', '儘管價格很高，新機型一週內就賣光了。'],
          ['Although sales were lower than expected, the company made a profit.', '雖然銷售額低於預期，公司仍有獲利。'],
          ['Please do not use your phone during the presentation.', '簡報期間請不要使用手機。'],
          ['Ms. Chang checked her email while she was waiting for her flight.', '張小姐等班機時查看了電子郵件。'],
        ],
      },
      {
        h: '小陷阱：V-ing 和省略的句子',
        md: `① 介系詞後面可以接 V-ing，所以「before **entering** the lab」「prior to **entering** the lab」都對，因為 entering the lab 是動名詞片語，不是子句。

② while、when、although 後面有時會省略主詞和 be 動詞：while **(I was)** waiting、although **(it was)** expensive。看到 while＋V-ing 不要以為是介系詞，它還是連接詞的省略寫法。

③ in case of＋名詞（萬一發生…），常出現在公告：In case of fire, use the stairs.

⚠️ 解題時先數動詞：空格後面「到逗號或句尾」之間，有沒有跟主詞搭配的動詞（was、were、is、are、過去式）。`,
        ex: [
          ['Visitors must sign in before entering the laboratory.', '訪客進入實驗室前必須登記。'],
          ['In case of a fire, use the stairs instead of the elevator.', '萬一發生火災，請走樓梯，不要搭電梯。'],
          ['The store will remain closed until the renovation is complete.', '在整修完成前，店面會持續關閉。'],
        ],
      },
      {
        h: "常錯整理",
        md: `| 錯誤寫法 | 正確寫法 | 原因 |
|---|---|---|
| despite of the rain | despite the rain | despite 不加 of |
| because the rain | because of the rain | because 後面要子句 |
| during I was waiting | while I was waiting | during 後面要名詞 |
| although the delay | despite the delay | although 後面要子句 |
| due to it rained | because it rained | due to 後面要名詞 |

🧠 再提醒一次三秒法：
- ① 用手指遮住選項
- ② 看空格後面到逗號之間，有沒有「主詞＋動詞」
- ③ 有 → 連接詞組（because、although、while、if）；沒有 → 介系詞組（because of、despite、during、in case of）
- ④ 最後才看意思，從剩下的兩個選項裡挑

⚠️ 小心「名詞後面跟著關係子句」的長名詞片語，例如 despite the problems **that we faced**。雖然看到 we faced，但它是修飾 problems 的關係子句，整體還是名詞片語，所以用介系詞 despite。`,
        ex: [
          ["Despite the problems that we faced, we finished on time.", "儘管遇到一些問題，我們還是準時完成了。"],
          ["Due to the strike, all flights were canceled.", "由於罷工，所有班機都取消了。"],
        ],
      },
    ],
    tips: [
      '空格後有主詞＋動詞 → 連接詞；只有名詞 → 介系詞',
      'because of / despite / in spite of / during / prior to＋名詞',
      'despite 不加 of；in spite of 要加 of',
    ],
    practice: [
      { q: 'The outdoor event was canceled ___ the heavy rain.', o: ['because', 'because of', 'although', 'since'], a: 1,
        e: '空格後面 the heavy rain 是名詞片語，沒有動詞，要用介系詞 because of。\nbecause、since 是連接詞，後面要接子句；although 是連接詞，而且意思是「雖然」。\n中譯：戶外活動因為大雨而取消了。' },
      { q: '___ the high price, the new model sold out within a week.', o: ['Although', 'Even though', 'Despite', 'Because'], a: 2,
        e: '空格後面 the high price 是名詞片語，要用介系詞；語意是「儘管價格高還是賣光」，用 Despite。\nAlthough、Even though、Because 都是連接詞，後面要接子句，而且 Because 的邏輯也不對。\n中譯：儘管價格很高，新機型一週內就賣光了。' },
      { q: 'Please do not use your phone ___ the presentation.', o: ['while', 'when', 'as', 'during'], a: 3,
        e: '空格後面 the presentation 是名詞，表示「在…期間」要用介系詞 during。\nwhile、when 是連接詞，後面要接子句；as 當連接詞接子句，當介系詞意思是「作為」，不符語意。\n中譯：簡報期間請不要使用手機。' },
      { q: '___ the sales figures were lower than expected, the company still made a profit.', o: ['Despite', 'In spite of', 'Although', 'Due to'], a: 2,
        e: '空格後面有主詞 the sales figures＋動詞 were，是子句，要用連接詞；前後是轉折，用 Although。\nDespite、In spite of、Due to 都是介系詞，後面只能接名詞。\n中譯：雖然銷售數字低於預期，公司還是有獲利。' },
      { q: 'Visitors must sign in at the front desk ___ entering the laboratory.', o: ['before', 'prior', 'ago', 'until'], a: 0,
        e: 'before 可以當介系詞，後面接 V-ing：before entering（進入之前）。\nprior 要寫成 prior to；ago 只能放在時間長度後面（two days ago）；until 是「直到」，語意不通。\n中譯：訪客進入實驗室前，必須先在櫃台登記。' },
      { q: 'Please submit your expense report ___ the end of the month.', o: ['before that', 'by the time', 'prior to', 'until'], a: 2,
        e: '空格後面 the end of the month 是名詞，prior to（在…之前）是介系詞，可以直接接名詞。\nbefore that 多了 that；by the time 是連接詞，後面要接子句；until 表示動作持續到某時，submit 是一次性的動作，不能搭 until。\n中譯：請在月底前繳交你的費用報告。' },
      { q: '___ a fire, use the stairs instead of the elevator.', o: ['If', 'In case of', 'Unless', 'Because'], a: 1,
        e: '空格後面 a fire 是名詞，要用介系詞片語 In case of（萬一發生…）。\nIf、Unless、Because 都是連接詞，後面要接子句。\n中譯：萬一發生火災，請走樓梯，不要搭電梯。' },
      { q: 'Ms. Chang checked her email ___ she was waiting for her flight.', o: ['during', 'despite', 'because of', 'while'], a: 3,
        e: '空格後面 she was waiting 有主詞和動詞，是子句，要用連接詞 while（當…的時候）。\nduring、despite、because of 都是介系詞，後面不能接子句。\n中譯：張小姐在等班機的時候查看了電子郵件。' },
      { q: 'The project was finished on time ___ several unexpected problems.', o: ['although', 'even though', 'because', 'in spite of'], a: 3,
        e: '空格後面 several unexpected problems 是名詞片語，要用介系詞；語意是「儘管有問題仍準時完成」，用 in spite of。\nalthough、even though、because 都是連接詞，後面要接子句。\n中譯：儘管遇到幾個意外的問題，專案還是準時完成了。' },
      { q: 'The store will remain closed ___ the renovation is complete.', o: ['until', 'during', 'despite', 'because of'], a: 0,
        e: '空格後面 the renovation is complete 是子句，要用連接詞；「持續關閉直到整修完成」用 until。\nduring、despite、because of 是介系詞，後面不能接子句。\n中譯：在整修完成之前，店面會持續關閉。' },
    ],
  },
  {
    id: 's7',
    lv: 2,
    title: '關係代名詞',
    learn: '看先行詞和空格缺什麼，選對關係代名詞',
    sections: [
      {
        h: '關係代名詞在做什麼',
        md: `**關係代名詞**用來把兩句話合成一句，讓後面那句變成「形容詞」去說明前面的名詞。被說明的那個名詞叫**先行詞**。

- The candidate accepted the offer. ＋ We interviewed **him** yesterday.
- → The candidate **whom** we interviewed yesterday accepted the offer.

多益考法：給你一個先行詞，再看空格後面缺什麼，選對關係代名詞。解題兩步驟：
- ① 先行詞是**人**還是**物**？
- ② 空格後面缺**主詞**、缺**受詞**，還是後面接的是一個**名詞**（表示「誰的」）？`,
        ex: [
          ['The candidate whom we interviewed yesterday has accepted the offer.', '我們昨天面試的那位應徵者已經接受錄取了。'],
          ['The report that was submitted last Friday contains several errors.', '上週五交的報告有幾個錯誤。'],
        ],
      },
      {
        h: '選擇總表',
        md: `| 先行詞 | 缺主詞 | 缺受詞 | 所有格（…的） |
|---|---|---|---|
| 人 | who / that | whom / who / that | whose＋名詞 |
| 物 | which / that | which / that | whose＋名詞 |

- **who**：後面直接接動詞（缺主詞）。the employee **who** has worked here...
- **whom**：後面接「主詞＋動詞」（缺受詞）。the candidate **whom** we interviewed...
- **whose**：後面一定接**名詞**，表示「誰的」。employees **whose** cars are parked...
- **which**：先行詞是物，用法和 who 一樣。

🧠 whose 判斷法：空格後面是「名詞＋動詞」，而且名詞屬於先行詞 → whose。`,
        ex: [
          ['Employees whose cars are parked in Lot B should move them.', '車子停在 B 區的員工應該把車移走。'],
          ['We need a machine which can print 100 pages per minute.', '我們需要一台每分鐘能印 100 頁的機器。'],
          ['Ms. Ito, who has worked here for 20 years, will retire.', '伊藤小姐在這裡工作了 20 年，即將退休。'],
        ],
      },
      {
        h: '逗號後面不能用 that、介系詞＋which/whom',
        md: `### 逗號後面不用 that
先行詞後面加了逗號，表示只是「補充說明」（非限定），這時候**只能用 who / which，不能用 that**。

- The Tokyo office, **which** opened in 2020, ... ✓
- The Tokyo office, **that** opened in 2020, ... ✗

### 介系詞＋which / whom
介系詞可以搬到關係代名詞前面，這時候**只能用 which（物）或 whom（人）**，不能用 that 或 who。

- the room **in which** the training will be held
- the consultant **to whom** you spoke

⚠️ in which 也可以換成 **where**（表地點），但不能寫 in where。看到空格後面是完整句子、先行詞是地點 → where 或 in which。`,
        ex: [
          ['The Tokyo office, which opened in 2020, now has 50 employees.', '東京辦公室於 2020 年開設，現在有 50 名員工。'],
          ['This is the room in which the training will be held.', '這就是訓練要舉辦的房間。'],
          ['The consultant to whom you spoke has sent a proposal.', '你談過話的那位顧問已經寄來提案了。'],
          ['The hotel where we stayed was close to the venue.', '我們住的飯店離會場很近。'],
        ],
      },
      {
        h: 'what：自己就包含先行詞',
        md: `**what** ＝ the thing(s) that（…的東西／事情）。它自己已經包含先行詞，所以**前面不能再有名詞**。

- **What** the customers want most is faster delivery.（顧客最想要的是更快的配送）
- I can't believe **what** he said.

| 前面有先行詞名詞 | 前面沒有名詞 |
|---|---|
| that / which | what |

⚠️ 常錯：the thing **what** you need ✗ → the thing **that** you need ✓。`,
        ex: [
          ['What the customers want most is faster delivery.', '顧客最想要的是更快的配送。'],
          ['This is exactly what we need for the project.', '這正是我們專案需要的東西。'],
        ],
      },
      {
        h: "解題示範：兩步驟",
        md: `### 題目：Employees ___ cars are parked in Lot B should move them.
① 先行詞 Employees 是人。
② 空格後面接名詞 cars，然後才是動詞 are parked → 「員工的車」→ whose。

### 題目：The candidate ___ we interviewed has accepted the offer.
① 先行詞是人。
② 空格後面是 we interviewed（主詞＋動詞），interview 後面少了受詞 → 缺受詞 → whom。

### 快速檢查表
| 空格後面接… | 答案方向 |
|---|---|
| 動詞（has、can、was） | who / which / that |
| 主詞＋動詞，後面缺受詞 | whom / which / that |
| 名詞＋動詞 | whose |
| 完整句子，先行詞是地點 | where / in which |

⚠️ 常錯：關係子句裡不能再把受詞寫一次：the report which I wrote **it** ✗。關係代名詞已經代替了那個名詞。`,
        ex: [
          ["The report which I wrote last week was approved.", "我上週寫的報告通過了。"],
          ["The supplier whose prices are the lowest won the contract.", "價格最低的供應商拿到了合約。"],
        ],
      },
    ],
    tips: [
      '空格後接名詞＋動詞，表「誰的」→ whose',
      '逗號後面不用 that；介系詞後面只用 which / whom',
      '前面沒有名詞、意思是「…的東西」→ what',
      '缺受詞的人 → whom；缺主詞的人 → who',
    ],
    practice: [
      { q: 'The candidate ___ we interviewed yesterday has accepted the offer.', o: ['which', 'whose', 'whom', 'what'], a: 2,
        e: '先行詞 candidate 是人，空格後面 we interviewed 少了受詞（面試了誰），要用受格 whom。\nwhich 用於物；whose 後面要接名詞；what 前面不能有先行詞。\n中譯：我們昨天面試的那位應徵者已經接受錄取了。' },
      { q: 'Employees ___ cars are parked in Lot B should move them by noon.', o: ['who', 'whose', 'which', 'whom'], a: 1,
        e: '空格後面接名詞 cars，表示「員工的車」，所有格要用 whose。\nwho、whom 後面不能直接接名詞再接動詞；which 用於物。\n中譯：車子停在 B 區的員工應在中午前把車移走。' },
      { q: 'The Tokyo office, ___ opened in 2020, now has 50 employees.', o: ['which', 'that', 'who', 'what'], a: 0,
        e: '先行詞是物（office），而且前面有逗號，只能用 which。\nthat 不能放在逗號後面；who 用於人；what 前面不能有先行詞。\n中譯：東京辦公室於 2020 年開設，現在有 50 名員工。' },
      { q: 'This is the conference room in ___ the training will be held.', o: ['which', 'that', 'where', 'what'], a: 0,
        e: '介系詞 in 後面的關係代名詞，物要用 which：in which。\n介系詞後面不能接 that；where 本身已含 in 的意思，不能寫 in where；what 前面不能有先行詞。\n中譯：這就是訓練將要舉辦的會議室。' },
      { q: 'The consultant to ___ you spoke last week has sent a proposal.', o: ['who', 'that', 'whom', 'which'], a: 2,
        e: '先行詞 consultant 是人，前面有介系詞 to，要用受格 whom：to whom。\n介系詞後面不用 who 或 that；which 用於物。\n中譯：你上週談過話的那位顧問已經寄來提案了。' },
      { q: '___ the customers want most is faster delivery.', o: ['What', 'That', 'Which', 'Who'], a: 0,
        e: '前面沒有先行詞，空格要當「…的東西」，用 What（＝the thing that）。整個 What the customers want most 當主詞。\nThat、Which 需要先行詞；Who 指人，而且 want 後面缺的是東西。\n中譯：顧客最想要的是更快的配送。' },
      { q: 'We need a machine ___ can print 100 pages per minute.', o: ['who', 'whom', 'whose', 'which'], a: 3,
        e: '先行詞 machine 是物，空格後面直接接動詞 can print，缺主詞，用 which。\nwho、whom 用於人；whose 後面要接名詞。\n中譯：我們需要一台每分鐘可以印 100 頁的機器。' },
      { q: 'Ms. Ito, ___ has worked here for 20 years, will retire next month.', o: ['that', 'who', 'whom', 'which'], a: 1,
        e: '先行詞 Ms. Ito 是人，前面有逗號，後面直接接動詞 has worked（缺主詞），用 who。\nthat 不能放在逗號後；whom 是受格，不能當主詞；which 用於物。\n中譯：伊藤小姐在這裡工作了 20 年，下個月將退休。' },
      { q: 'The report ___ was submitted last Friday contains several errors.', o: ['who', 'what', 'that', 'whose'], a: 2,
        e: '先行詞 report 是物，空格後面接動詞 was submitted（缺主詞），沒有逗號，可用 that。\nwho 用於人；what 前面不能有先行詞；whose 後面要接名詞。\n中譯：上週五提交的那份報告有幾個錯誤。' },
      { q: 'The hotel ___ we stayed during the trade show was close to the venue.', o: ['which', 'what', 'whom', 'where'], a: 3,
        e: '先行詞 hotel 是地點，空格後面 we stayed 是完整句子（stay 不及物，不缺受詞），要用 where（＝at which）。\nwhich 單獨用要寫成 at which；what 前面不能有先行詞；whom 用於人。\n中譯：我們在商展期間住的飯店離會場很近。' },
    ],
  },
  {
    id: 's8',
    lv: 2,
    title: '名詞子句',
    learn: '會用 that/whether/疑問詞帶出子句',
    sections: [
      {
        h: '名詞子句是什麼',
        md: `**名詞子句**＝一整個句子拿來當「名詞」用，可以放在主詞、受詞的位置。例如「我不知道**他在哪裡**」，「他在哪裡」這整句就是 know 的受詞。

帶出名詞子句的字有三種：

| 開頭 | 用途 | 例子 |
|---|---|---|
| that | 陳述一件確定的事（「…這件事」） | He said **that** the office will close early. |
| whether / if | 「是否…」 | I'm not sure **whether** it will arrive. |
| 疑問詞 who/what/where/when/why/how | 「誰／什麼／哪裡…」 | I don't know **where** he is. |

🧠 判斷：確定的事實 → that；不確定、是或否 → whether/if；問人事時地物 → 疑問詞。`,
        ex: [
          ['The manager announced that the office will close early on Friday.', '經理宣布辦公室週五會提早關門。'],
          ['I\'m not sure whether the shipment will arrive on time.', '我不確定貨會不會準時到。'],
          ['Nobody knows why the CEO decided to resign.', '沒人知道執行長為什麼決定辭職。'],
        ],
      },
      {
        h: '間接問句：語序要變回直述句',
        md: `問句放進另一個句子裡，就變成**間接問句**，這時候**不再用問句的語序**，要改回「主詞＋動詞」。

| 直接問句 | 間接問句 |
|---|---|
| Where **is the meeting room**? | Could you tell me where **the meeting room is**? |
| How much **does the hotel charge**? | Can you tell me how much **the hotel charges**? |
| When **will he arrive**? | I don't know when **he will arrive**. |

- 助動詞 do / does / did 要拿掉，動詞改回該有的形式（charges、arrived）。
- 句尾的問號看「外面的句子」：Could you tell me...? 還是問句；I don't know... 是直述句，用句點。

⚠️ 多益最常見陷阱：選項裡放「where is the meeting room」這種問句語序，看起來很順，但是錯的。`,
        ex: [
          ['Could you tell me where the meeting room is?', '可以告訴我會議室在哪裡嗎？'],
          ['Can you tell me how much the hotel charges per night?', '可以告訴我這家飯店一晚多少錢嗎？'],
          ['I don\'t remember where I put the client\'s file.', '我不記得把客戶的檔案放在哪裡了。'],
        ],
      },
      {
        h: 'whether 和 if 的差別',
        md: `兩個都是「是否」，大部分當受詞的時候可以互換，但下面這些位置**只能用 whether**：

| 位置 | 例子 |
|---|---|
| 句首當主詞 | **Whether** the merger will be approved is uncertain. |
| 後面接 to V | We are discussing **whether** to hire a consultant. |
| 後面接 or not 緊接著 | **whether or not** you agree |
| 介系詞後面 | It depends **on whether** ... |

if 常見的用法：let me know **if** ...、ask **if** ...、wonder **if** ...

⚠️ that 後面接「確定的事」，不能表達「是否」；而且 that 帶的名詞子句裡不能缺東西（不缺主詞、受詞）。如果子句裡少了一個名詞，就要用 what。`,
        ex: [
          ['Whether the merger will be approved is still uncertain.', '合併案能否通過仍不確定。'],
          ['We are still discussing whether to hire an outside consultant.', '我們還在討論是否要聘請外部顧問。'],
          ['Please let me know if you need any help.', '如果需要任何幫忙請告訴我。'],
          ['The survey showed that most customers prefer online payment.', '調查顯示大部分顧客偏好線上付款。'],
        ],
      },
      {
        h: "解題示範與常錯",
        md: `### 題目：Could you tell me where ___?
① 前面 where 是疑問詞，整句是「告訴我…在哪裡」→ 間接問句。
② 間接問句要用「主詞＋動詞」→ the meeting room is。

### 如何分辨 that、what、whether
- 子句完整，表示確定事實 → **that**（He said that the plan was approved.）
- 子句完整，表示「是否」→ **whether / if**
- 子句缺一個名詞（缺主詞或受詞）→ **what**（I understand what you need.）

⚠️ 常錯整理：
- I don't know what **is his name** ✗ → what **his name is** ✓
- Do you know when **does the store open** ✗ → when **the store opens** ✓
- That 開頭的主詞子句很少見，多益比較常寫成 It is clear that...，例如 It is clear that the plan will work.

🧠 口訣：「問句放進句子裡，要把倒裝拉直。」`,
        ex: [
          ["Do you know when the store opens?", "你知道這家店幾點開嗎？"],
          ["I understand what you need.", "我了解你需要什麼。"],
          ["It is clear that the plan will work.", "很明顯這個計畫會成功。"],
        ],
      },
    ],
    tips: [
      '間接問句 → 疑問詞＋主詞＋動詞（不倒裝、不用 do）',
      '句首當主詞、接 to V、接 or not → whether',
      '確定的事實 → that；子句缺名詞 → what',
    ],
    practice: [
      { q: 'I\'m not sure ___ the shipment will arrive on time.', o: ['whether', 'what', 'which', 'who'], a: 0,
        e: '「不確定貨會不會準時到」，是「是否」的意思，用 whether。\n後面子句 the shipment will arrive on time 完整不缺名詞，所以不能用 what、which、who。\n中譯：我不確定這批貨會不會準時到。' },
      { q: 'Could you tell me where ___?', o: ['is the meeting room', 'the meeting room is', 'does the meeting room', 'the meeting room'], a: 1,
        e: '間接問句要用直述句語序「主詞＋動詞」：where the meeting room is。\nis the meeting room 是直接問句的倒裝語序；does the meeting room 用錯助動詞；the meeting room 少了動詞。\n中譯：可以告訴我會議室在哪裡嗎？' },
      { q: 'The manager announced ___ the office will close early on Friday.', o: ['what', 'that', 'which', 'who'], a: 1,
        e: '宣布的是一件確定的事，後面子句完整，用 that 帶出名詞子句。\nwhat 要求子句缺一個名詞；which 需要先行詞；who 也要求子句缺一個名詞（人），但這個子句是完整的。\n中譯：經理宣布辦公室週五會提早關門。' },
      { q: '___ the merger will be approved is still uncertain.', o: ['If', 'Which', 'What', 'Whether'], a: 3,
        e: '名詞子句放在句首當主詞，表示「是否」，只能用 Whether。\nIf 不能帶主詞位置的名詞子句；後面子句完整，不能用 Which、What。\n中譯：合併案是否會獲得批准仍不確定。' },
      { q: 'Please let me know ___ you need any help with the presentation.', o: ['if', 'what', 'who', 'which'], a: 0,
        e: 'let me know if...（如果…請告訴我／告訴我是否…），後面子句完整，用 if。\n子句 you need any help 不缺名詞，所以 what、who、which 都不對。\n中譯：準備簡報如果需要任何幫忙，請讓我知道。' },
      { q: 'Nobody knows ___ the CEO decided to resign.', o: ['what', 'which', 'why', 'whom'], a: 2,
        e: '後面子句 the CEO decided to resign 完整不缺名詞，問的是「原因」，用 why。\nwhat、which、whom 都要求子句裡缺一個名詞，但這個子句不缺。\n中譯：沒有人知道執行長為什麼決定辭職。' },
      { q: 'I don\'t remember ___ I put the client\'s file.', o: ['what', 'that', 'where', 'which'], a: 2,
        e: 'put the client\'s file 後面缺的是「地點」，用 where（把檔案放在哪裡）。\nwhat、which 要缺名詞，但 put 的受詞 the client\'s file 已經有了；that 帶的是確定的事實，跟「不記得」的語意不合。\n中譯：我不記得把客戶的檔案放在哪裡了。' },
      { q: 'Can you tell me how much ___?', o: ['does the hotel charge', 'charges the hotel', 'is the hotel charging', 'the hotel charges'], a: 3,
        e: '間接問句用直述句語序，拿掉 does，動詞改回 charges：how much the hotel charges。\ndoes the hotel charge 和 is the hotel charging 是問句倒裝；charges the hotel 主詞動詞順序顛倒。\n中譯：可以告訴我這家飯店收費多少嗎？' },
      { q: 'The survey showed ___ most customers prefer online payment.', o: ['who', 'what', 'which', 'that'], a: 3,
        e: '調查「顯示」的是一個事實，後面子句完整，用 that 帶出名詞子句。\nwho、what、which 都要子句缺一個名詞，但 most customers prefer online payment 不缺。\n中譯：調查顯示大部分顧客偏好線上付款。' },
      { q: 'We are still discussing ___ to hire an outside consultant.', o: ['if', 'whether', 'that', 'what'], a: 1,
        e: '「是否」後面直接接 to V，只能用 whether：whether to hire。\nif 不能接 to V；that 不能接 to V；what to hire 意思變成「要雇用什麼」，但後面已經有受詞 an outside consultant。\n中譯：我們還在討論是否要聘請外部顧問。' },
    ],
  },
  {
    id: 's9',
    lv: 2,
    title: '比較級與最高級',
    learn: '會用比較級、最高級、as...as，選對修飾比較級的副詞',
    sections: [
      {
        h: '比較級、最高級怎麼變',
        md: `多益每份考卷幾乎都有比較題，線索通常很明顯：看到 **than** → 比較級；看到 **the ... of/in/ever** → 最高級；看到 **as ... as** → 原級。

| 字的長短 | 比較級 | 最高級 |
|---|---|---|
| 短字（一個音節） | high → higher | the highest |
| 子音＋y 結尾 | easy → easier | the easiest |
| 長字（兩個音節以上） | efficient → more efficient | the most efficient |
| 不規則 | good → better、bad → worse | the best、the worst |
| 不規則 | many/much → more | the most |

⚠️ 不能重複：more higher ✗、most largest ✗。已經加了 -er/-est，就不要再加 more/most。`,
        ex: [
          ['This year\'s sales were higher than last year\'s.', '今年的銷售額比去年高。'],
          ['This is the largest project our company has ever undertaken.', '這是我們公司做過最大的專案。'],
          ['Ms. Lin is the most experienced engineer on the team.', '林小姐是團隊裡最有經驗的工程師。'],
        ],
      },
      {
        h: 'as...as 原級比較',
        md: `**as＋原級＋as** 表示「跟…一樣」。中間一定是**原級**（沒有 -er、more）。

| 句型 | 意思 |
|---|---|
| as large as | 跟…一樣大 |
| not as / so detailed as | 沒有…那麼詳細 |
| twice as large as | 是…的兩倍大 |
| as soon as possible | 盡快 |

⚠️ 倍數放在 as 前面：twice as large as ✓、as twice large as ✗。

### 最高級的線索
- the＋最高級＋**of / among** 一群東西：of the three candidates
- the＋最高級＋**in** 某範圍：in the company
- the＋最高級＋名詞＋**(that) ... ever**：the best ... we have ever had

⚠️ 兩者比較用比較級（the better of the two），三者以上用最高級。`,
        ex: [
          ['The second proposal is not as detailed as the first one.', '第二份提案沒有第一份那麼詳細。'],
          ['The new office is twice as large as the old one.', '新辦公室是舊的兩倍大。'],
          ['Of the three candidates, Mr. Chen is the most qualified.', '三位應徵者中，陳先生最符合資格。'],
        ],
      },
      {
        h: '修飾比較級：much、far、even，不能用 very',
        md: `想說「**…得多**」「**甚至更…**」，要用特定副詞放在比較級前面：

| 可以修飾比較級 ✓ | 不能修飾比較級 ✗ |
|---|---|
| much、far、even、still | very |
| considerably、significantly、substantially | so、too |
| a lot、slightly、a little | many（只修飾複數名詞） |

- much **more efficient**、far **better**、even **lower**、considerably **faster**
- very 只能修飾原級：very efficient ✓、very more efficient ✗

🧠 記法：比較級前面的空格 → 先刪掉 very、so、too，剩下的通常就是答案。`,
        ex: [
          ['The new model is much more efficient than the old one.', '新機型比舊機型有效率得多。'],
          ['Online orders have grown considerably faster than in-store sales.', '線上訂單的成長比店面銷售快很多。'],
          ['Shipping costs were even lower than we had expected.', '運費甚至比我們預期的還低。'],
        ],
      },
      {
        h: 'the＋比較級, the＋比較級',
        md: `「**越…就越…**」的句型：**The＋比較級＋主詞＋動詞, the＋比較級＋主詞＋動詞**。

- **The earlier** you book, **the cheaper** the tickets will be.（越早訂，票越便宜）
- **The more** you practice, **the better** you will become.

⚠️ 兩邊都要有 the，而且都要用比較級，不能用最高級：The earliest you book ✗。`,
        ex: [
          ['The earlier you book, the cheaper the tickets will be.', '越早訂票，票價就越便宜。'],
          ['The more customers we have, the more staff we need.', '客人越多，我們需要的員工就越多。'],
        ],
      },
      {
        h: "常錯整理",
        md: `| 錯誤 | 正確 | 說明 |
|---|---|---|
| more higher | higher | 不重複比較 |
| very more efficient | much more efficient | very 不修飾比較級 |
| as more detailed as | as detailed as | as...as 中間用原級 |
| the more qualified of the three | the most qualified of the three | 三者以上用最高級 |
| more good | better | 不規則變化 |

🧠 多益比較題解題順序：
- ① 找 than → 比較級
- ② 找 as ... as → 原級
- ③ 找 the ... of / in / ever → 最高級
- ④ 空格在比較級前面 → much、far、even、considerably

⚠️ less 也是比較級：less expensive than（比較不貴），最高級 the least expensive。看到 than 前面是 less ___，空格填原級形容詞。`,
        ex: [
          ["This model is less expensive than the previous one.", "這個型號比上一代便宜。"],
          ["It is the least expensive option on the list.", "這是清單上最便宜的選項。"],
        ],
      },
    ],
    tips: [
      '看到 than → 比較級；看到 the ... of / in / ever → 最高級',
      'as ___ as → 原級',
      '比較級前面用 much / far / even / considerably，不用 very',
      'The＋比較級 ..., the＋比較級 ...（越…越…）',
    ],
    practice: [
      { q: 'This year\'s sales were ___ than last year\'s.', o: ['high', 'higher', 'highest', 'more high'], a: 1,
        e: '後面有 than，要用比較級；high 是短字，比較級是 higher。\nhigh 是原級；highest 是最高級；more high 是錯誤寫法，短字直接加 -er。\n中譯：今年的銷售額比去年高。' },
      { q: 'The new model is ___ more efficient than the old one.', o: ['very', 'so', 'many', 'much'], a: 3,
        e: '修飾比較級 more efficient 要用 much（…得多）。\nvery、so 不能修飾比較級；many 只修飾複數名詞。\n中譯：新機型比舊機型有效率得多。' },
      { q: 'Ms. Lin is the ___ experienced engineer on the team.', o: ['more', 'most', 'much', 'many'], a: 1,
        e: '前面有 the，後面有 on the team（在團隊範圍內），是最高級：the most experienced。\nmore 是比較級，要搭配 than；much、many 不能這樣修飾形容詞 experienced。\n中譯：林小姐是團隊裡最有經驗的工程師。' },
      { q: 'The second proposal is not as ___ as the first one.', o: ['detailed', 'more detailed', 'most detailed', 'detail'], a: 0,
        e: 'as...as 中間要用形容詞原級：as detailed as。\nmore detailed、most detailed 不能放在 as...as 中間；detail 是名詞或動詞。\n中譯：第二份提案沒有第一份那麼詳細。' },
      { q: '___ you book, the cheaper the tickets will be.', o: ['Earlier', 'The earliest', 'The earlier', 'More early'], a: 2,
        e: '後半句是 the cheaper，用「The＋比較級, the＋比較級」（越…越…）句型，前面也要 The earlier。\nEarlier 少了 the；The earliest 是最高級；More early 是錯誤形式。\n中譯：越早訂票，票價就越便宜。' },
      { q: 'This is the ___ project our company has ever undertaken.', o: ['large', 'larger', 'largest', 'most large'], a: 2,
        e: '前面有 the，後面有 has ever undertaken（有史以來），是最高級：the largest。\nlarge 是原級；larger 是比較級，沒有 than；most large 是錯誤形式。\n中譯：這是我們公司有史以來承接過最大的專案。' },
      { q: 'Online orders have grown ___ faster than in-store sales.', o: ['considerably', 'very', 'too', 'more'], a: 0,
        e: '修飾比較級 faster 可以用 considerably（相當地、…得多）。\nvery、too 不能修飾比較級；more faster 重複比較，是錯的。\n中譯：線上訂單的成長比店面銷售快得多。' },
      { q: 'Of the three candidates, Mr. Chen is the ___ qualified.', o: ['more', 'most', 'much', 'better'], a: 1,
        e: 'Of the three candidates 是三者之中比較，要用最高級 the most qualified。\nmore、better 是比較級，用在兩者之間；much 不能放在 the 後面修飾 qualified。\n中譯：三位應徵者之中，陳先生最符合資格。' },
      { q: 'The new office is twice as ___ as the old one.', o: ['large', 'larger', 'largest', 'largely'], a: 0,
        e: '倍數句型 twice as＋原級＋as，中間用原級 large。\nlarger、largest 不能放在 as...as 中間；largely 是副詞，這裡要形容詞當補語。\n中譯：新辦公室是舊辦公室的兩倍大。' },
      { q: 'Shipping costs this quarter were ___ lower than we had expected.', o: ['very', 'so', 'such', 'even'], a: 3,
        e: '修飾比較級 lower 要用 even（甚至更…）。\nvery、so 不能修飾比較級；such 後面接名詞，不能修飾形容詞。\n中譯：這一季的運費甚至比我們預期的還要低。' },
    ],
  },
];
