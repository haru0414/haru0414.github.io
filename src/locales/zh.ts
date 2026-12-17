// 繁體中文翻譯字典。key 命名規則：「區塊.用途」。
// projects.* 以專案 id 當鍵，desc = 卡片短描述、full = 詳情頁長文。
const zh = {
  translation: {
    seo: {
      title: "Haru Li｜全端工程師作品集",
      description:
        "李哲瑋（Haru Li）— 全端工程師，以前端為核心專長，專注 React、Next.js 與 TypeScript，並實際參與 PHP / Laravel / SQL 後端開發，現帶領工程團隊。具備多項商業專案經驗，涵蓋電商平台、官網架構遷移、後台系統、金流整合與即時通訊。重視產品思維、系統設計與工程品質。",
      ogLocale: "zh_TW",
    },
    nav: {
      intro: "首頁",
      about: "關於",
      projects: "專案",
      career: "經歷",
      badges: "徽章",
      contact: "聯絡",
    },
    // 站台頁首。顯示文字是拉丁字碼，這裡的中文走 aria-label
    work: {
      intro:
        "商業專案與個人 Side Project 的完整索引。首頁只放了精選幾件，這裡是全部——可以依技術棧篩選，點進去看每一件的實作細節。",
      filterLabel: "技術",
      all: "全部",
      count: "{{n}} 件",
      view: "看細節",
      live: "線上瀏覽",
      side: "個人專案",
    },
    siteNav: {
      label: "站台導覽",
      work: "作品",
      lab: "效能實驗室",
      blog: "部落格",
      contact: "聊聊",
      current: "目前頁面",
      open: "開啟選單",
      close: "關閉選單",
    },
    footer: {
      explore: "探索",
      latest: "最新文章",
      contact: "聯絡",
      surf: "浪的七幕",
      resume: "履歷 PDF",
      email: "寄信給我",
      built: "本站以 React 19 + Vite 建置",
      rights: "© {{year}} Haru Li",
    },
    error: {
      tag: "ERROR 500",
      bubble: "呼……伺服器睡著了",
      catAlt: "睡著的飯糰",
      title: "伺服器打瞌睡了",
      desc: "頁面在載入時遇到問題，可能是網路不穩或版本剛更新。重新整理通常就會好；如果還是不行，先回首頁吧。",
      reload: "重新整理",
      home: "回首頁",
    },
    notFound: {
      tag: "ERROR 404",
      bubble: "喵…？這裡沒路了",
      title: "這頁好像走丟了",
      desc: "Onigiri 找遍了也沒找到這個頁面。牠的腳印停在這——要不要一起回首頁？",
      home: "帶我回首頁",
      back: "回上一頁",
    },
    menu: {
      dark: "夜讀版",
      light: "日讀版",
      top: "回到頂部",
      role: "常駐監工",
      lang: "English",
    },
    a11y: {
      cat: "飯糰",
      catSticker: "飯糰貼紙",
      meetCat: "認識飯糰",
      menuOpen: "開啟監工選單",
      mainNav: "主要導覽",
      skip: "跳至主內容",
      radar: "技能雷達圖：程式、設計、敘事、速度、邏輯、品味六項能力分布",
    },
    hero: {
      volume: "VOL. 1：全端工程師",
      openToWork: "OPEN TO WORK",
      quote: "「重視產品理解與工程品質，不只實作介面，更關注系統設計。」",
      scroll: "SCROLL",
    },
    egg: {
      unlocked: "HIDDEN CHARACTER UNLOCKED",
      desc: "常駐在我身邊的監工，負責審查所有程式碼品質。",
      close: "關閉",
    },
    contact: {
      subtitle:
        "對具備<hl>系統深度</hl>與<hl>產品思維</hl>的機會保持開放，歡迎洽談合作或職缺。",
    },
    about: {
      role: "全端工程師",
      bio: {
        intro:
          "以前端工程為核心專長，主要使用 React，熟悉 TypeScript、SCSS 與 Tailwind CSS，擅長將設計需求轉化為可維護的前端架構；同時實際參與 PHP / Laravel / SQL 後端開發，並帶領工程團隊統籌前後端與 App 專案。",
        strengthLabel: "核心優勢：",
        strengthValue: "架構重構能力 ✕ AI 輔助開發流程",
      },
    },
    career: {
      "0": {
        role: "學士｜電腦與通訊工程學系",
        company: "國立高雄科技大學",
        desc: "系上排名 20 / 112（前 17.86%）。擔任系學會美宣長，奠定前端開發與系統設計基礎，畢業前已實際參與專案開發。",
      },
      "1": {
        role: "前端實習生（大四實習）",
        company: "GLSoft",
        desc: "以 Angular + SCSS 為主，學習基本切版與 UI 實作，協助簡單功能修復，建立前端開發的實務基礎。",
      },
      "2": {
        role: "Frontend Engineer",
        company: "好日子科技",
        desc: "主導前端架構從 Astro+React 遷移至 Next.js 14 App Router，開發多步驟預約系統、TapPay 金流、LINE LIFF 登入、GA4 電商追蹤與 WebSocket 即時客服聊天室。",
      },
      "3": {
        role: "工程部 Leader｜全端開發",
        company: "好日子科技",
        desc: "帶領工程團隊，統籌前後端架構規劃與 App 專案控管，涵蓋需求釐清、技術方案評估、排程與交付品質把關。除前端外實際參與後端開發，技術棧涵蓋 PHP / Laravel / SQL，並負責正式環境維運、資安修補與權限治理。",
      },
    },
    perf: {
      intro:
        "可以自己操作的前端效能實作。數字是當場跑出來的，不是截圖——調參數就會變。之後會陸續增加。",
      navLabel: "實作項目導覽",
      readPost: "看這篇的來由與原理",
      memo: {
        title: "快取昂貴的運算",
        desc: "同一份運算（計算範圍內的質數個數），用開關切換走不走 useMemo 快取，再量同一次重新渲染的耗時。",
        hint: "先在 ON 的狀態按幾次，再切到 OFF 按幾次，兩條長條就會拉開。計時用 flushSync 逼 React 同步跑完渲染後在事件處理函式裡量——React 的 Profiler 在正式建置會被移除，量不到東西。",
        renderNo: "渲染次數",
        lastRender: "本次重新渲染",
        result: "質數個數",
        range: "運算範圍",
        rerender: "重新渲染並計時",
      },
      lazy: {
        title: "捲動時才載入",
        desc: "列表一次只載一批，捲到底才取下一批。列渲染元件也不在主 bundle 裡，Vite 把它切成獨立 chunk，第一次捲到才透過網路取得。",
        hint: "在框內往下捲，新資料會一批一批逐筆淡入。打開開發者工具的 Network 分頁再按重置重看一次，會看到那個 js 檔在第一次捲到底的瞬間才被請求，首頁載入時完全沒抓它。",
        scrollPrompt: "在框內往下捲載入更多",
        loading: "載入中…",
        end: "已載入全部 {{n}} 筆",
        count: "{{n}} / {{total}} 筆",
        reset: "重置再看一次",
        elapsed: "模組抵達耗時 {{ms}} ms",
      },
      virtual: {
        title: "只畫看得到的那幾筆",
        desc: "兩側資料完全一樣，都是 10,000 筆在記憶體裡。左邊全部畫進 DOM，右邊只畫可視範圍的約 20 筆，靠位移把它們對到正確位置。",
        hint: "跟 02 是相反的兩件事：02 是少載資料，這裡是少畫 DOM。按下左邊的按鈕會明顯卡一下，那就是瀏覽器在算 10,000 個節點的版面。",
        allTitle: "全部渲染",
        virtualTitle: "虛擬捲動",
        nodes: "DOM 節點數",
        firstPaint: "首次渲染",
        paintAll: "渲染 {{n}} 筆",
        allIdle: "尚未渲染（按下方按鈕，畫面會卡一下）",
        note: "節點數差 500 倍。真實專案裡這個差距會直接反映在捲動流暢度與記憶體用量上。",
      },
      worker: {
        title: "把重活搬離主執行緒",
        desc: "同一段質數運算，一邊跑在主執行緒、一邊跑在 Web Worker。運算量與結果完全相同，差別只在「跑在哪條執行緒上」。",
        hint: "盯著上面那個轉圈。按「主執行緒」它會整個凍住，按「Worker」它一路轉不停——那個停頓就是使用者感受到的當機。",
        watch: "盯著這個轉圈，然後按下方按鈕",
        busy: {
          main: "主執行緒計算中——轉圈停住了",
          worker: "Worker 計算中——轉圈照常",
        },
        run: { main: "在主執行緒算", worker: "在 Worker 算" },
        where: { main: "主執行緒", worker: "Web Worker" },
        workload: "工作量（質數搜尋範圍）",
        lastRun: "上次執行於",
        elapsed: "耗時",
        result: "質數個數",
      },
      lookup: {
        title: "在迴圈裡查表的代價",
        desc: "把每筆訂單對應到使用者名稱。差別在於「怎麼找人」：一種每次都從頭掃陣列，一種先建一張 id 對照表再直接取。兩種做法的結果會互相比對驗證，確保比的是同一件事。",
        hint: "在 map 裡呼叫 find 是列表渲染最常見的效能地雷——它看起來只是一行，實際是 n × m 次比對。資料量翻倍時 find 那側的成本是四倍成長，Map 那側只有兩倍。把資料量拉到 5,000 差距最明顯。",
        scanTitle: "示意：這筆訂單要找 user-{{id}}",
        scanFind: "從頭一格一格比對，已比 {{n}} 次",
        scanMap: "索引直接命中，1 次",
        findWhy:
          "users 是陣列，只能從頭一個一個比對到找著為止。每筆訂單都重來一次。",
        mapWhy:
          "先花一次把陣列整理成「id → 使用者」的對照表，之後給 id 就直接取出。像電話簿先按姓氏排好，查的時候直接翻到。",
        find: "map + find",
        map: "先建 Map 索引",
        size: "資料量",
        dataset: "{{n}} 筆訂單 × {{n}} 位使用者",
        ops: "比對次數 {{n}}",
        run: "執行比較",
        idle: "按下方按鈕開始",
        ratio: "find 慢了 {{n}} 倍",
      },
      rate: {
        title: "把事件次數降下來",
        desc: "輸入框每打一個字就算一次「要送出的請求」。三種策略處理同一串輸入，看實際會送出幾次。",
        hint: "快速連打一段字再停手。原始那條會跟你的按鍵數一樣多；防抖只在停手後送一次；節流則在打字期間穩定地送。搜尋建議適合防抖，捲動與拖曳適合節流。",
        placeholder: "快速連打一段字，然後停手",
        raw: "原始",
        debounced: "防抖",
        throttled: "節流",
        rawNote: "每次輸入都送，最浪費",
        debouncedNote: "停手 {{ms}}ms 後才送一次",
        throttledNote: "每 {{ms}}ms 最多送一次",
        reset: "歸零重來",
      },
      layout: {
        title: "讀寫順序決定成本",
        desc: "兩種模式做的事完全一樣：把每個方塊的 margin 改掉，也都讀了版面。差別只在讀寫的順序——一種寫完立刻讀，一種全部寫完才讀一次。",
        hint: "寫完就讀（如 offsetHeight、getBoundingClientRect）會逼瀏覽器當場把版面算完才能回答，在迴圈裡做就是每一輪都同步重排一次。一幀的預算約 16ms，超過就撐不住流暢。量測期間畫面會明顯凍住——那正是使用者感受到的當機。這個坑常出現在「遍歷元素、邊量邊改」的程式裡，改法是把讀和寫分開成兩批。",
        boxes: "{{n}} 個方塊同時更新",
        mode: { batched: "批次寫入", thrashing: "讀寫交錯" },
        start: "開始動畫",
        stop: "停止",
        perFrame: "ms／幀（版面計算）",
        warning:
          "切到「讀寫交錯」後整頁會明顯卡頓——那正是這個 demo 要讓你感受的東西，不是頁面壞了。停止鍵仍然有效，只是回應會慢半拍，多按一下就會停。想少卡一點可以先按停止再切換模式。",
      },
      image: {
        title: "同一張圖能差多少",
        desc: "這是 /surf 實際使用的素材，不是另外做的教學範例。同一張圖輸出成 AVIF 與 WebP、各兩種寬度，位元組是當場抓下來量的。",
        hint: "AVIF 通常比 WebP 再小三到四成；而手機只需要 768 寬那檔，硬塞 1920 給它就是白花好幾倍流量。srcset 的作用就是讓瀏覽器自己挑對的那一檔。",
        alt: "衝浪者破水而出的照片，用於比較圖片格式",
        note: "點左側名稱可切換預覽。實務上不必手動選——sizes 與 srcset 寫對，瀏覽器會依螢幕寬度與像素密度自己決定。",
      },
      memoChild: {
        title: "只重畫真的變了的那一筆",
        desc: "一份任務列表，點任一列就重跑該任務、更新它的耗時。右側數字是每一列被渲染過幾次，由 effect 實際計數寫入。",
        hint: "兩個開關都開時點幾列：只有你點的那列會閃、數字會加，其餘全停在 1。把任一個開關關掉再點，整份列表每一列都跟著重畫——明明只有一筆資料變了。useCallback 關掉時尤其容易忽略：函式每次都是新參考，memo 比對後判定 props 變了，就整個失效。",
        idle: "點任一列即可重跑該任務",
        changed: "剛重跑了 {{name}}",
        onlyOne: "只有 1 列重畫",
        allRows: "{{n}} 列全部重畫",
        colTask: "任務",
        colRenders: "渲染次數",
        rerunHint: "點擊重跑這個任務",
        reset: "重設",
      },
      suspense: {
        title: "等待資料抵達",
        desc: "資料未就緒時元件會 throw 一個 promise，React 接住後顯示骨架畫面，等 promise 完成再重試渲染。這是 Suspense 的底層契約。",
        hint: "拉動延遲再重播，骨架畫面停留的時間就會跟著變。這一頁本身也用了預先渲染，首屏 HTML 在建置時就產生好了。",
        idle: "尚未開始請求",
        latency: "模擬網路延遲",
        waiting: "等待中，模擬延遲 {{ms}} ms",
        start: "開始請求",
        replay: "重新播放",
      },
    },
    blog: {
      intro:
        "開發過程中的紀錄：踩過的坑、量測的結果，以及那些教科書寫得對、但實際做起來沒那麼簡單的事。",
      read: "READ",
      minutes: "約 {{n}} 分鐘",
      backToList: "回到文章列表",
      pager: "文章切換：上一篇 / 下一篇",
      authorBio:
        "全端工程師，寫這裡主要是為了整理自己踩過的坑。內容偏向實作細節與量測結果。",
      viewPortfolio: "看作品集",
      count: "{{n}} 篇",
      featured: "最新一篇",
      footerNote:
        "這裡的文章都寫在自家 repo 的 markdown 檔裡，發文就是新增一個檔案。",
      searchPlaceholder: "搜尋標題、摘要或標籤",
      empty: "沒有符合「{{q}}」的主題。",
      pagination: "分頁",
      boardTitle: "部落格",
      boardDesc: "標籤「{{tag}}」底下的主題。",
      navSite: "站台導覽",
      navBreadcrumb: "所在位置",
      home: "首頁",
      boards: "看板",
      allBoards: "全部主題",
      colLength: "字數",
      colDate: "發表",
      chars: "字",
      listNote:
        "共 {{n}} 篇。留言功能未開放，有想聊的可以從作品集的聯絡方式找我。",
      floor: "主樓",
      postCount: "發表 {{n}} 篇",
      tags: "標籤",
      recent: "最新文章",
      toc: "本篇目錄",
      clearFilter: "清除",
      filtered: "標籤「{{tag}}」共 {{n}} 篇",
      prev: "上一篇",
      next: "下一篇",
    },
    lab: {
      intro:
        "商業案之外的東西：一頁式捲動敘事，以及平常只有走錯路或出錯才看得到的兩個畫面。",
      enter: "ENTER →",
      back: "返回作品集",
      blog: {
        title: "部落格",
        desc: "踩過的坑與量測結果，寫下來給未來的自己。",
      },
      perf: {
        title: "效能實驗室",
        desc: "{{n}} 個可以自己操作的前端效能實作，數字當場量出來。",
      },
      surf: {
        title: "浪的七幕",
        desc: "GSAP ScrollTrigger 七幕捲動敘事，桌機另接 Lenis 平滑捲動。",
      },
      notFound: {
        title: "迷路的飯糰",
        desc: "404 頁。做成一格漫畫分鏡，貓的腳印停在這裡。",
      },
      error: {
        title: "打瞌睡的伺服器",
        desc: "500 頁。與 404 同一視覺家族，飯糰睡著了。",
      },
    },
    detail: {
      openNewTab: "在新分頁開啟",
      hintScreenshot: "以上為網站實際截圖，可點擊按鈕前往完整網站",
      hintEmbed: "網站安全政策不允許嵌入預覽，可點擊按鈕前往完整網站",
      pager: "專案切換：上一篇 / 下一篇",
    },
    // 各頁的 SEO 文案。集中在這裡，prerender（entry-server）與 client 換頁
    // （SeoMeta）共用同一份，不必兩邊各維護一份中文字串
    badges: {
      intro:
        "修過的課程與平台徽章，共 {{n}} 張。下面是與工程實作最相關的幾張，點擊可到發證單位的官方頁面查證。",
      viewAll: "看全部 {{n}} 張 →",
    },
    certs: {
      intro: "修過的課程與平台徽章，共 {{n}} 張。每一張都能點進發證單位的官方頁面查證。",
      count: "{{n}} 張",
      issuer: {
        "claude-academy": "Claude Academy",
      },
      group: {
        core: "CLAUDE 基礎",
        dev: "開發與整合",
        fluency: "AI FLUENCY",
      },
    },
    pageSeo: {
      home: {
        title: "Haru Li｜Full-Stack Engineer Portfolio",
        description:
          "李哲瑋 Haru Li — 全端工程師，以前端為核心專長，專注 React、Next.js、TypeScript，並實際參與 PHP / Laravel / SQL 後端開發，現帶領工程團隊。具備多項商業專案經驗，涵蓋電商平台、官方網站架構遷移、後台系統、金流整合與即時通訊。重視產品思維、系統設計與工程品質。",
      },
      work: {
        title: "WORK｜專案作品集 Haru Li",
        description:
          "電商平台、官網架構遷移、後台系統、金流整合、即時通訊與一支 React Native 旅遊 App——商業專案與個人 Side Project 的完整索引，可依技術棧篩選。",
      },
      lab: {
        title: "PERF LAB｜可操作的前端效能實作 Haru Li",
        description:
          "useMemo 快取、捲動延遲載入、Suspense 等待資料——三個可以自己操作的前端效能實作，數字當場量出來。",
      },
      certs: {
        title: "BADGES｜課程與平台徽章 Haru Li",
        description:
          "Claude Academy 20 張課程完成徽章：Claude Code、Claude API、Model Context Protocol、Amazon Bedrock 與 Vertex AI 整合，以及 AI Fluency 系列。每張皆可連到發證單位的官方頁面查證。",
      },
      surf: {
        title: "SURF｜GSAP 捲動敘事實驗 Haru Li",
        description:
          "以 GSAP ScrollTrigger 編排的單頁捲動敘事：七幕分鏡走完一次出海，桌機另接 Lenis 平滑捲動。攝影素材採 Unsplash 免費授權。",
      },
      blog: {
        title: "BLOG｜部落格 Haru Li",
        description:
          "前端開發過程中的紀錄：踩過的坑、量測的結果、以及那些「教科書寫得對但實際上沒那麼簡單」的事。",
      },
      e500: {
        title: "500 伺服器打瞌睡了｜Haru Li",
        description:
          "500 錯誤頁的畫面設計，與 404 迷路貓為同一視覺家族。此頁開放瀏覽以便檢視設計。",
      },
      board: {
        title: "{{tag}}｜部落格 Haru Li",
        description: "標籤「{{tag}}」底下的文章。",
      },
      suffix: "｜Haru Li",
    },
    projects: {
      labels: {
        problem: "問題",
        approach: "做法",
        result: "結果",
      },
      "01": {
        desc: "Vue 3 + Quasar + TypeScript 電商平台，完整響應式設計、Pinia 狀態管理、Axios API 封裝、reCAPTCHA、SSR + SEO",
        problem: "與另一名前端工程師協作，要在同一套前端裡撐起商品瀏覽、購物車流程、會員中心（訂單 / 收藏 / 個人資料）、經銷商查詢、FAQ 與聯絡表單等多個模組，且商品內容需要能被搜尋引擎收錄。",
        approach: "以 Vue 3 Composition API + Quasar Framework + TypeScript 建構，整合 Pinia 狀態管理與 Vue Router 路由規劃。完整 RWD 設計支援手機、平板與桌機，API 層以 Axios 封裝，表單接 reCAPTCHA 防機器人。渲染採 SSR 架構，讓商品頁在第一次回應就帶著內容抵達。",
        result: "支援主流瀏覽器，並通過 W3C 驗證。",
      },
      "02": {
        desc: "Next.js 14 App Router 架構遷移，多步驟驗屋預約、TapPay 金流、LINE LIFF 登入、GA4 電商事件追蹤",
        problem: "官網原本是 Astro + React 的混合架構，兩套渲染方式並存讓 SSR / SSG 的邊界難以維護。同時要新增多步驟驗屋預約與線上付款流程。",
        approach: "主導前端架構遷移，重構為 Next.js 14 App Router 並統一 SSR / SSG 渲染策略。與後端協作開發多步驟驗屋預約系統（Step 1–5），涵蓋報價試算、日期選擇、聯絡資訊填寫至確認下單的完整流程。串接 TapPay 金流 SDK 實作信用卡線上付款，整合 LINE LIFF 實作 LINE 登入，並配置 GA4 電商事件追蹤（add_to_cart、begin_checkout、purchase）。",
        result: "架構遷移完成，渲染策略收斂為單一套。部署於 GCP + Docker，並以 Nginx 配置靜態資源快取。之後升級至 Next.js 15 + React 19，並自建預約漏斗追蹤（自訂埋點事件＋ Sankey 圖），分析每個預約步驟的流失。",
      },
      "03": {
        desc: "React + MUI 後台系統，WebSocket 即時客服聊天室，LINE 貼圖渲染、排班、訂單、會員管理模組",
        problem: "接手既有的後台管理系統，需要在不中斷營運的前提下維護多個業務核心模組。其中客服聊天室必須即時收發訊息，並處理 LINE 送來的各種事件型別。",
        approach: "以 React / Next.js / TypeScript / MUI 接手並維護。客服聊天室用 WebSocket 實現即時訊息推播，支援 LINE 貼圖渲染、快速回覆範本與多媒體檔案上傳，並處理多種 webhook 事件分發。另維護排班系統、訂單管理、商家後台、會員管理與折扣活動等多個業務核心頁面。近期加入 FB / IG / LINE 多平台 AI 客服與關鍵字自動回覆，提示詞可在後台調整；LINE 重送的事件以 messageId 去重，並行請求造成的重複聊天室以鎖加 UNIQUE 索引從根本擋下。",
        result: "支撐千萬級年營業額新創公司的日常營運。",
      },
      "04": {
        desc: "醫美診所管理系統，React Hook Form + Zod 多步驟表單、TanStack Query、帳號權限管理、罐頭訊息模組",
        problem: "醫美診所的預約與會診記錄流程欄位多、步驟長，不合法的輸入必須在送出前就攔下來；診所人員也需要能快速回覆的訊息範本。",
        approach: "負責三個核心功能模組的前端設計與實作。預約 / 會診記錄流程以 React Hook Form + Zod 實作多步驟表單驗證，搭配 TanStack Query 處理非同步資料流。帳號管理模組建立帳號新增、編輯與權限設定的完整操作介面，實作 CRUD 並整合 API。罐頭訊息管理則開發可複用訊息範本的管理功能，對應診所人員快速回覆的場景。",
      },
      "05": {
        desc: "React 19 + Vite 能源 / 環境監控 SPA，自適應縮放（1280px 至 4K），即時節點流量追蹤、品牌設計系統",
        problem: "能源 / 環境監控介面要同時在 1280px 的筆電與 4K 大螢幕上都能用。兩份系統的資料重點還不一樣：一份要細看不同地區的分布，另一份要追蹤各節點的即時流量。",
        approach: "依設計稿建構前端介面，涵蓋即時儀表板、歷史資料查詢與多設備對比分析等模組。以 React 19 + Vite 建構 SPA，實作自適應縮放系統（1280px 至 4K）以支援多種螢幕解析度。設計 RESTful API 服務層統一管理認證 Token 與錯誤攔截，並以 Tailwind CSS 建立品牌設計系統維持 UI 一致性。",
      },
      "06": {
        desc: "平板最佳化餐飲 POS 系統，WebSocket 即時訂單更新、條碼掃描、多元支付辨識，高頻操作場景設計",
        problem: "餐飲 POS 的操作頻率高、容錯低，訂單狀態必須在裝置之間即時同步，慢一步就會出餐錯誤。",
        approach: "以 React + Tailwind CSS 建構平板最佳化的操作介面，透過 WebSocket 實作訂單與狀態的即時更新。整合條碼掃描，支援多元支付辨識與結帳流程。以高頻操作場景為前提，設計可擴充且易維護的前端架構。",
      },
      "07": {
        desc: "療養院官方網站，從零規劃前端架構，Astro + React、Swiper 輪播、RWD、GA4 埋碼追蹤",
        problem: "療養院官網要從零開始，沒有既有的前端架構、元件系統或樣式規範可以沿用，同時得兼顧 SEO 與互動性。",
        approach: "獨立負責前端開發，從零規劃整體架構，包含頁面路由設計、元件系統建立與全域樣式規範制定。以 Astro + React 建構靜態網站，兼顧 SEO 與互動性需求。實作完整 RWD 響應式版型，整合 Swiper 實作輪播互動元件，協作對接後端資料並完成 GA4 埋碼追蹤設定。",
      },
      "08": {
        desc: "企業官方網站，著重整體網站設計與頁面 UI 實作，並完成基本 SEO 欄位檢查與優化",
        problem: "企業官網需要從整體視覺設計到前端實作一併處理，且不依賴任何前端框架。",
        approach: "負責網站設計與前端頁面 UI 實作，聚焦於版面視覺、互動細節與切版品質，依設計需求完成各頁面排版與響應式呈現。同時進行基本 SEO 欄位檢查與優化，包含 title、meta description、Open Graph、語意化標籤與圖片 alt。",
      },
      "09": {
        desc: "個人 Side Project：React Native + Expo 旅遊記錄 App，Offline-First 架構、Supabase 雲端後端，完整走過 EAS Build 到 TestFlight 上架",
        problem: "旅行時最想記錄的那一刻，往往正好沒有網路。這是個人 Side Project，目標是把 iOS 上架流程完整走過一遍，並在實際旅遊時真的拿來用。",
        approach: "以 AI 工具輔助開發，從設計、前端到資料庫全由自己一手包辦，獨立完成 UI/UX 設計（Neo-Brutalism ✕ 昭和復古風格）。技術棧為 React Native 0.83.2 + Expo SDK 55 + TypeScript，狀態管理用 Zustand，後端採 Supabase（PostgreSQL + Auth + Storage），本地資料庫用 Expo SQLite。設計 Offline-First 架構，以本地 SQLite 搭配同步佇列與自動重試機制，確保沒有網路時仍能正常記錄。整合 Google OAuth / Apple Sign In、Expo Push Notifications、Sentry 錯誤追蹤與 Google Directions API，功能面實作邀請碼共編行程、多照片拼貼分享卡片、互動式世界地圖與 Haptic 觸覺回饋。",
        result: "完整走過 EAS Build、Provisioning Profile 與 TestFlight 內測發佈等 iOS 上架流程，並在實際旅遊中使用。",
        shots: {
          "0": {
            label: "登入頁",
            desc: "支援 Google 登入與 Apple Sign In，兩者都走 Supabase Auth。",
          },
          "1": {
            label: "世界地圖",
            desc: "首頁以插針記錄造訪過的城市與國家收集進度；有行程正在進行時，整頁會自動切換成當下的旅程行程表。",
          },
          "2": {
            label: "打卡記錄",
            desc: "照片壓縮後上傳 Supabase Storage，串接 Google 景點 API 快速帶入地點資訊，離線時先寫進本地 SQLite 排隊等同步。",
          },
          "3": {
            label: "行程計畫",
            desc: "依規劃中 / 進行中 / 已完成顯示不同狀態與出發倒數，可用邀請碼邀請同行者共編行程。",
          },
          "4": {
            label: "個人檔案",
            desc: "個人資料更新、洲別收集進度、同步狀態、登出與 App 說明。",
          },
        },
      },
      "10": {
        desc: "驗屋現場用的 React Native / Expo App，Offline-First 架構：畫面優先讀本地 SQLite 與離線圖包，網路只負責背景推送與增量同步",
        problem: "驗屋作業發生在剛完工的建案裡，地下室與樓梯間常常沒有訊號。一個案件動輒數百個檢測項目與照片，靠即時連線儲存，一斷線就整筆遺失。",
        approach: "與另一名前端工程師協作。採 Offline-First 架構，所有畫面優先讀本地 SQLite 與離線圖包，網路只負責背景推送與增量同步。設計待送操作與待送照片兩條佇列，以 AppState 喚醒、10 分鐘定期輪詢與下拉重整三種觸發推送，網路失敗指數退避至最長 30 分鐘；儲存改為批次送出（停止操作 60 秒觸發，累積 10 筆操作或 3 張照片提前送），降低反覆喚醒行動網路的耗電與發熱。以未上傳項目清單作為拉取的保險絲，避免 server 舊值覆蓋本地尚未同步的編輯。案件明細走版本化同步，離線圖包支援增量下載、取消與孤兒回收。報告以 react-native-pdf 產出，錯誤與行為追蹤接 Firebase Crashlytics / Analytics。現場繪圖工具支援多邊形空間，手機上可單指拖曳畫面、用放大鏡對準牆角、長按牆面加門窗。",
        result: "2025 年 7 月起持續開發至今，版本迭代至 2.4.5，經 EAS Build 發佈 iOS 與 Android，並導入 EAS Update 以 OTA 即時推送修正。",
      },
      "11": {
        desc: "K-pop 追星地圖 App：活動探索、地圖找地點、行程規劃與數位票券收藏，Expo SDK 57 + Expo Router + NativeWind",
        problem: "追星的資訊散落在各個社群平台——生日應援辦在哪、快閃店開到幾號、周邊在哪個點領取，每次都要重新翻一輪。",
        approach: "團隊專案，我負責前端開發；另一位前端夥伴負責 flow chart、UI/UX 與 design system，後端由團隊其他成員負責。以 Expo SDK 57 + Expo Router 檔案式路由建構，樣式採 NativeWind，動畫用 Reanimated。地圖以 react-native-maps 實作城市／區域切換與六類地點標記篩選（場館、應援活動、應援物領取點、快閃店、周邊販售點、打卡景點）。活動、地點與票券共用單一 Context 全域狀態，避免跨頁資料不同步。功能面完成活動探索、行程倒數與今日行程、收藏與到訪記錄，以及可新增／編輯／刪除的數位票券收藏。測試以 Jest + React Native Testing Library 覆蓋。",
        result: "2026 年 7 月啟動，持續開發中。",
        shots: {
          "0": {
            label: "活動探索",
            desc: "首頁輪播主打活動，下方以熱門／近期兩個分頁列出活動，可直接收藏或加入行程。",
          },
          "1": {
            label: "活動詳情",
            desc: "場次時間、場館地址與售票資訊集中在同一張卡，並帶出該活動的相關地點（場館、應援站、打卡牆）。",
          },
          "2": {
            label: "我的行程",
            desc: "已加入的活動以倒數卡呈現，月曆標出有行程的日期，下方接當日的時間軸。",
          },
          "3": {
            label: "數位票券",
            desc: "以票根樣式收藏看過的場次，上方統計即將到來、今年場次與票券總數，票券可新增、編輯與刪除。",
          },
          "4": {
            label: "個人檔案",
            desc: "收藏與到訪的統計、票券入口、幫助中心與系統設定。",
          },
        },
      },
      "12": {
        desc: "追星地圖 App 的管理後台：管理員帳號與細粒度權限、活動與地點管理、應援申請審核、法務文件版本控管",
        problem: "App 端的活動、地點、票券與應援申請都需要有人維護，且後台的資料模型必須與 App 完全一致，否則兩邊會各長出一套格式。",
        approach: "同一個團隊的管理後台，後台前端由我主導開發，後端由團隊其他成員負責。以開源 Shadcn admin 模板為基礎，重寫認證與權限層，實作帳密登入、8 小時 session、受保護路由，以及管理員帳號、角色與細粒度權限。與 App 共用活動、地點、票券、應援申請等核心型別，不另建一套格式。與後端以 OpenAPI 先定契約再各自實作，管理端點統一走 /admin/* 與 JWT Bearer，每個 operation 標註所需權限交由後端強制授權，前端的路由與按鈕隱藏只負責使用體驗。法務文件採草稿／發布版本分離，避免未完成的文字直接被 App 讀到。測試以 Vitest browser mode 執行。",
        result: "後台基礎層與法務文件管理頁已可操作，其餘 14 條管理路由的欄位與 API 骨架已就位，依後端完成順序逐頁實作中。",
      },
      "13": {
        desc: "個人 Side Project：Pokémon GO 玩家交換媒合平台，Next.js + Fastify + PostgreSQL 全端 Monorepo，從 Have / Want 清單、雙向媒合一路串到交換邀請、完成確認與評價",
        problem: "Pokémon GO 的交換要雙方剛好都有對方想要的那一隻，還得約得到時間地點。玩家只能在群組和社團裡反覆洗版喊換，訊息很快就被沖掉，也無從判斷對方是否可靠。",
        approach: "以 AI Agent 協作開發，我擔任 Tech Lead，負責產品定義、分階段規劃與架構決策，每個階段驗收通過才進下一步。以 Turborepo Monorepo 拆成 Next.js 16 玩家端、Vite + React 19 管理後台與 Fastify API，三端共用 Zod schema 與型別，資料層為 PostgreSQL 17 + Prisma，登入走 Clerk，後台另以 Organization 權限控管。寶可夢圖鑑資料從開源資料集匯入 staging，經正規化、人工審核與預覽才發佈，每次變更都留下 revision 紀錄。媒合採可解釋的規則比對：依種類、型態、異色、特殊條件與交換地區比對雙方的 Have / Want，並逐條列出符合的理由；附近交換先以 bounding box 縮小範圍，再在 SQL 內用 Haversine 計算距離，精確座標從不離開伺服器。交換邀請以 partial unique index 擋下重複提案，接受時在同一筆交易裡鎖定雙方的寶可夢；完成與放棄都需要雙方確認，並用 Serializable 交易處理同時送出的併發。評價採雙盲機制，貢獻點數由事件紀錄推導而非存成可變欄位；好友代碼只在雙方接受後才揭露，所有 API 回應都經過隱私欄位過濾。",
        result: "2026 年 9 月啟動，已完成 Have / Want、媒合、附近交換、交換邀請與通知、完成確認、評價與交換協調，API、玩家端與管理後台共 290 個測試（含 PostgreSQL 整合測試）全數通過，持續開發中。",
      },
      "14": {
        desc: "驗屋報告 3D 檢視：把驗屋師畫的多邊形平面圖轉成可旋轉的 3D 模型，缺失依 AI 判斷的嚴重度上色，還能照真實檢查順序重播驗屋過程",
        problem: "一份驗屋報告動輒上百條缺失、數百張照片，屋主看 PDF 很難對上「這條缺失在家裡哪個位置」。報告與照片的產生也越來越慢：透天、大坪數的案件同步打包照片會超過 nginx 逾時。",
        approach: "前端以 Three.js 把平面圖的多邊形空間拉成牆面，門窗依驗屋師繪製時存下的實際寬度與編號定位，標成「沒有牆」的交界就不長牆；每個空間帶出正常、不適用與尚未檢驗的項目，缺失依 AI 報告判斷的程度上色並附修繕建議。示範模式照每個項目的實際檢查時間重播驗屋過程。後端（Laravel + Swoole）把新舊兩版繪圖資料收斂成同一套空間轉換，讓 PDF、網頁報告、3D 與 App 讀到一致的形狀與名稱；報告 PDF 改為分段產生、兩個子程序並行；照片打包與 DWG 轉檔改丟 Swoole Task 在背景執行並回傳進度，照片先寫暫存檔再壓縮，不再整包放在記憶體裡。",
        result: "2026 年 11 月上線，LINE 驗屋進度通知直接連到 3D 版；報告照片可依檢測結果與空間一鍵打包下載。",
      },
      "15": {
        desc: "正式環境維運與資安：PHP 8.4、Node 22、Laravel 12、Next.js 15 全面升級，multi-arch Docker image、CI 部署修正、資料庫備份不鎖表、匯出稽核紀錄與主機監控告警",
        problem: "公司沒有專職維運，正式機、CI、資料庫備份與權限都由開發團隊兼顧。一次相依套件盤點掃出多個已知漏洞；CI 偶爾把舊的打包結果部署上線；資料庫備份時會鎖表，讓後台在備份時段卡住；人員異動後也缺一份清楚的權限盤點。",
        approach: "盤點四個 repo 的相依套件，一次升級 PHP 8.4、Node 22、Laravel 12 與 Next.js 15 並修完已知漏洞。開發用 Docker image 改以 buildx 同時產出 amd64 / arm64，讓 Windows 與 Apple Silicon 的同事共用同一份環境。CI 改以 artifacts、needs 與 resource_group 串接，避免並行的管線把舊打包覆蓋上線。資料庫備份改用 --single-transaction 不再鎖表；收斂 GCP 防火牆的來源 IP、定期輪替金鑰與第三方憑證，並整理權限與機密的交接文件。後台匯出一律寫入稽核紀錄，以資料庫 trigger 禁止修改與刪除；主機的 CPU、記憶體與每顆硬碟用量接上 Slack 告警。另外處理多起並行造成的資料問題，例如行事曆同步重複建立事件、照片檔名撞名互相覆蓋，都從鎖與唯一鍵的層級解決，而不是逐一補資料。",
        result: "升級與修補皆已上正式環境；匯出稽核與主機告警持續運作中。",
      },
    },
  },
};

export default zh;
