const roles = [
  {
    label: "素材策略负责人",
    kicker: "Priority Role 01",
    summary:
      "更强调选题判断、素材结构、脚本测试、平台语境和跑量逻辑，适合需要有人把内容判断和结果一起盯住的团队。",
    points: [
      "0 基础转投放后，快速搭出素材策略和测试方法。",
      "首月打出 5 条原创跑量素材，单条消耗 3w+。",
      "能把复盘沉淀成下一轮素材迭代依据。"
    ]
  },
  {
    label: "AIGC 商业化运营",
    kicker: "Priority Role 02",
    summary:
      "不是堆工具，而是把 AI 接进真实工作流里，从脚本、图像、视频到数字人测试，都围绕业务目标来落地。",
    points: [
      "数字人素材进入季度 Top50 视频，数量从 8 条提升到 17 条。",
      "数字人素材实际消耗占比从 12.3% 提升到 46.7%。",
      "长期关注 Agent、本地部署与协同方式。"
    ]
  },
  {
    label: "效果营销统筹",
    kicker: "Priority Role 03",
    summary:
      "适合更偏结果导向的岗位，需要把供应商、预算、内容、投放节奏和业务复盘一起统筹推进。",
    points: [
      "季度自主生产视频累计跑量消耗达 90.5w。",
      "采买视频支出环比下降 13.0%，跑量能力提升 29.7%。",
      "能同时兼顾品牌表达和转化效率。"
    ]
  }
];

const metrics = [
  {
    title: "季度自主生产视频累计跑量消耗",
    value: "90.5w",
    note: "内容生产不是停在成片，而是实打实进入业务结果。"
  },
  {
    title: "数字人素材实际消耗占比",
    value: "46.7%",
    note: "不是跟风试用 AI，而是把它推进到规模化投放。"
  },
  {
    title: "跑量能力提升",
    value: "29.7%",
    note: "在预算更紧时，依然保持效率提升。"
  },
  {
    title: "品牌账号粉丝增长",
    value: "1.7w -> 6.9w",
    note: "从内容搭建到调性控制，再到发布节奏都做出了势能。"
  }
];

const career = [
  {
    time: "2024.07 - 2025.10",
    title: "百度 | 市场营销 - 采买组",
    intro: "素材策略 / 投放协同 / AI 客服语料运营优化",
    bullets: [
      "从 0 到 1 搭建短视频素材投放策略，负责素材筛选、测试、采买协同与结果复盘。",
      "首月打出 5 条原创跑量素材，单条消耗 3w+。",
      "持续喂养 AI 客服语料并关注风控，帮助业务侧运营优化。"
    ]
  },
  {
    time: "2023.10 - 2024.06",
    title: "百度 | 市场营销 - 内容组",
    intro: "品牌账号矩阵 / 视频制作 / 内容节奏控制",
    bullets: [
      "负责抖音、快手、百家号等品牌官方账号矩阵的内容搭建与视频制作。",
      "独立完成选题、拍摄、剪辑、包装与发布。",
      "抖音账号粉丝由 1.7w 增长至 6.9w。"
    ]
  },
  {
    time: "2023.03 - 2023.06",
    title: "黑龙江省麦穗文化传媒有限公司",
    intro: "政企项目视频全流程 / 客户交付",
    bullets: [
      "独立负责宣传片、品牌视频、快闪等多类型视频项目。",
      "服务中石油、国家电网等政企客户，负责策划、拍摄、包装与交付。"
    ]
  },
  {
    time: "2021.05 - 2023.03",
    title: "大庆日报社",
    intro: "采访 / 直播 / 新闻视频后期",
    bullets: [
      "参与直播、采访和文化活动策划，更新多平台内容。",
      "承担综合新闻板块视频后期，积累现场判断和表达节奏。"
    ]
  }
];

const sbtiStats = [
  { label: "洞察敏锐度", value: 98 },
  { label: "AI 协同率", value: 90 },
  { label: "内容落地力", value: 95 },
  { label: "解决问题", value: 99 }
];

const theatreTickets = [
  { title: "《如梦之梦》", note: "舞美绝了，转场像呼吸一样自然。" },
  { title: "《恋爱的犀牛》", note: "情绪浓度很高，台词像刀子一样准。" },
  { title: "《革命之路》", note: "人物关系好看，场面调度让我一直盯着看。" }
];

const keywords = [
  "0基础转投放",
  "内容策略",
  "降本增效",
  "投放复盘",
  "爆款素材",
  "品牌营销",
  "内容营销广告",
  "百宝箱",
  "素材测试",
  "结果导向",
  "媒体人",
  "品牌账号矩阵",
  "视频全流程",
  "AI数字人"
];

const aiTools = [
  { name: "Gemini", status: "live", text: "用于文字整理、信息收束与结构梳理。" },
  { name: "DeepSeek", status: "live", text: "高频辅助推演，适合快速拆解问题。" },
  { name: "即梦", status: "live", text: "用于图像与视频素材生成，提升出图效率。" },
  { name: "豆包", status: "live", text: "承担日常轻量协作与内容辅助。" },
  { name: "Seedance 2.0", status: "learn", text: "持续学习中，用于图像动态探索。" },
  { name: "Nano Banana", status: "live", text: "用于快速补足图像与视频素材需求。" },
  { name: "数字人工作流", status: "live", text: "已做全链路测试，不只是概念观察。" },
  { name: "Codex", status: "live", text: "用于页面迭代、代码协作与工作流自动化。", type: "agent" },
  { name: "OpenClaw", status: "learn", text: "持续观察中的 Agent 方向，用于复杂任务执行编排。", type: "agent" },
  { name: "Hermes", status: "learn", text: "关注多智能体协同与消息路由场景。", type: "agent" },
  { name: "Agent 编排", status: "live", text: "把工具、脚本、素材与复盘动作串成一条执行链路。", type: "agent" }
];

const initialNotes = [
  {
    title: "百宝箱，救我于水火！",
    text: "很多零散信息到她手里，最后都能拼成可执行方案。",
    x: "7%",
    y: "8%",
    cls: "note-green",
    rotate: "-4deg",
    shape: "shape-strip",
    size: "size-wide",
    pattern: "pattern-grid",
    clip: "clip-tape"
  },
  {
    title: "AI 用得很顺手",
    text: "不是嘴上会说，而是真的知道工具该放进哪个环节。",
    x: "46%",
    y: "10%",
    cls: "note-cream",
    rotate: "3deg",
    shape: "shape-round",
    pattern: "pattern-dot"
  },
  {
    title: "做事稳，还能抬头看方向",
    text: "既能下场，也能站在业务视角看整体节奏。",
    x: "14%",
    y: "44%",
    cls: "note-pink",
    rotate: "5deg",
    shape: "shape-star",
    pattern: "pattern-lined",
    clip: "clip-paperclip"
  },
  {
    title: "内容气质和结果都顾得到",
    text: "尤其在素材测试和投放复盘上，明显感觉她不只是顾画面。",
    x: "52%",
    y: "55%",
    cls: "note-mint",
    rotate: "-5deg",
    shape: "shape-b",
    size: "size-wide",
    pattern: "pattern-grid"
  }
];

const polaroids = [
  {
    note: "午后光线太好看了",
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80"
  },
  {
    note: "这个角落很像电影定格",
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=700&q=80"
  },
  {
    note: "我会为这种绿色停下来",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"
  }
];

const keywordLayout = [
  { x: 6, y: 12, size: 0.84, weight: 520, color: "rgba(23,52,35,0.8)", rotate: "-2deg", opacity: 0.88 },
  { x: 16, y: 18, size: 1.18, weight: 640, color: "var(--green-3)", rotate: "-3deg", opacity: 0.9 },
  { x: 23, y: 9, size: 1.02, weight: 620, color: "var(--green-2)", rotate: "-2deg", opacity: 0.84 },
  { x: 25, y: 32, size: 0.94, weight: 500, color: "rgba(23,52,35,0.74)", rotate: "-1deg", opacity: 0.74 },
  { x: 35, y: 27, size: 1.7, weight: 560, color: "rgba(23,52,35,0.84)", rotate: "-4deg", opacity: 0.9 },
  { x: 43, y: 49, size: 2.94, weight: 700, color: "var(--green-2)", rotate: "0deg", opacity: 0.94 },
  { x: 58, y: 31, size: 1.7, weight: 560, color: "rgba(23,52,35,0.82)", rotate: "-3deg", opacity: 0.9 },
  { x: 54, y: 63, size: 0.84, weight: 500, color: "rgba(23,52,35,0.48)", rotate: "0deg", opacity: 0.58 },
  { x: 63, y: 15, size: 1.22, weight: 620, color: "rgba(23,52,35,0.78)", rotate: "1deg", opacity: 0.88 },
  { x: 70, y: 22, size: 2.02, weight: 700, color: "var(--ink)", rotate: "-2deg", opacity: 0.92 },
  { x: 77, y: 38, size: 1.8, weight: 580, color: "var(--green-2)", rotate: "-2deg", opacity: 0.86 },
  { x: 83, y: 49, size: 2.68, weight: 640, color: "rgba(122,166,57,0.9)", rotate: "-4deg", opacity: 0.82 },
  { x: 88, y: 29, size: 2.2, weight: 680, color: "rgba(23,52,35,0.76)", rotate: "-1deg", opacity: 0.88 },
  { x: 92, y: 10, size: 0.88, weight: 520, color: "rgba(255,255,255,0.46)", rotate: "0deg", opacity: 0.62 }
];

let activeRole = 0;
let portraitDefault = "";

const progressBar = document.querySelector(".progress-bar");
const themeToggle = document.querySelector("#theme-toggle");
const roleChipsRoot = document.querySelector("#role-chips");
const roleCardRoot = document.querySelector("#role-card");
const metricGridRoot = document.querySelector("#metric-grid");
const careerGridRoot = document.querySelector("#career-grid");
const keywordWallRoot = document.querySelector("#keyword-wall");
const ticketStackRoot = document.querySelector("#ticket-stack");
const toolchainRoot = document.querySelector("#toolchain-dashboard");
const sbtiListRoot = document.querySelector("#sbti-list");
const polaroidStage = document.querySelector("#polaroid-stage");
const corkboardRoot = document.querySelector("#corkboard");
const planeForm = document.querySelector("#plane-form");
const planeInput = document.querySelector("#plane-input");
const planeLayer = document.querySelector("#plane-layer");
const radioToggle = document.querySelector("#radio-toggle");
const radioPlayer = document.querySelector("#radio-player");
const audioInput = document.querySelector("#audio-input");
const audioPlayer = document.querySelector("#audio-player");
const radioCard = document.querySelector(".radio-card");
const portraitImage = document.querySelector("#portrait-image");
const portraitInput = document.querySelector("#portrait-input");
const portraitReset = document.querySelector("#portrait-reset");
const portraitLabel = document.querySelector("#portrait-label");
const cursorAura = document.querySelector("#cursor-aura");
const ambientDots = document.querySelector("#ambient-dots");
const modal = document.querySelector("#preview-modal");
const modalBody = document.querySelector("#modal-body");
const modalClose = document.querySelector("#modal-close");

function createPortraitSvg() {
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700">
      <defs>
        <linearGradient id="bg" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="#f7ffe9" />
          <stop offset="100%" stop-color="#b8d84f" />
        </linearGradient>
      </defs>
      <rect width="700" height="700" rx="350" fill="url(#bg)" />
      <circle cx="350" cy="260" r="128" fill="#f4d7b8" />
      <path d="M230 250c0-88 54-146 120-146 68 0 120 58 120 146v42H230z" fill="#21422e" />
      <path d="M176 612c22-118 98-180 174-180s152 62 174 180" fill="#2e6b40" />
      <circle cx="302" cy="254" r="12" fill="#173423" />
      <circle cx="398" cy="254" r="12" fill="#173423" />
      <path d="M304 320c20 18 72 18 92 0" fill="none" stroke="#b87e70" stroke-width="8" stroke-linecap="round" />
    </svg>
  `)}`;
}

function renderRoleChips() {
  roleChipsRoot.innerHTML = roles
    .map(
      (role, index) => `
        <button class="role-chip ${index === activeRole ? "is-active" : ""}" type="button" data-role="${index}">
          ${role.label}
        </button>
      `
    )
    .join("");
}

function renderRoleCard() {
  const role = roles[activeRole];
  roleCardRoot.innerHTML = `
    <div class="role-main">
      <p>${role.kicker}</p>
      <h3>${role.label}</h3>
      <span>${role.summary}</span>
    </div>
    <div class="role-proof">
      <p>为什么是重点</p>
      <ul>
        ${role.points.map((point) => `<li>${point}</li>`).join("")}
      </ul>
    </div>
  `;
}

function bindRoleChips() {
  roleChipsRoot.addEventListener("click", (event) => {
    const button = event.target.closest(".role-chip");
    if (!button) return;
    activeRole = Number(button.dataset.role);
    renderRoleChips();
    renderRoleCard();
  });
}

function renderMetrics() {
  metricGridRoot.innerHTML = metrics
    .map(
      (item) => `
        <article class="metric-item">
          <p>${item.title}</p>
          <strong>${item.value}</strong>
          <span>${item.note}</span>
        </article>
      `
    )
    .join("");
}

function renderCareer() {
  careerGridRoot.innerHTML = career
    .map(
      (item) => `
        <article class="career-card ${item.title.includes("百度") ? "is-baidu" : ""}">
          <p class="career-time">${item.time}</p>
          <div class="career-content">
            <h3>${item.title}</h3>
            <p>${item.intro}</p>
            <ul>
              ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
            </ul>
          </div>
        </article>
      `
    )
    .join("");
}

function renderKeywords() {
  keywordWallRoot.innerHTML = "";
  keywords.forEach((word, index) => {
    const config = keywordLayout[index] || keywordLayout[keywordLayout.length - 1];
    const item = document.createElement("span");
    item.className = "keyword";
    item.textContent = word;
    item.style.fontSize = `${config.size}rem`;
    item.style.fontWeight = `${config.weight}`;
    item.style.left = `${config.x}%`;
    item.style.top = `${config.y}%`;
    item.style.color = config.color;
    item.style.opacity = `${config.opacity}`;
    item.style.animationDuration = `${8 + (index % 4)}s`;
    item.style.animationDelay = `${index * 0.2}s`;
    item.style.setProperty("--rotate", config.rotate);
    keywordWallRoot.appendChild(item);
  });
}

function renderTickets() {
  ticketStackRoot.innerHTML = theatreTickets
    .map(
      (ticket) => `
        <article class="ticket" tabindex="0">
          <div class="ticket-inner">
            <div class="ticket-face">
              <strong>${ticket.title}</strong>
              <span>点击翻面</span>
            </div>
            <div class="ticket-face ticket-back">
              <strong>短评</strong>
              <span>${ticket.note}</span>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function bindTickets() {
  ticketStackRoot.addEventListener("click", (event) => {
    const ticket = event.target.closest(".ticket");
    if (!ticket) return;
    ticket.classList.toggle("is-flipped");
  });
}

function renderToolchain() {
  const cards = [...aiTools, ...aiTools];
  toolchainRoot.innerHTML = `
    <div class="toolchain-marquee">
      <div class="toolchain-track">
        ${cards
          .map(
            (tool, index) => `
              <article class="tool-item ${tool.type === "agent" ? "is-agent" : ""}" ${index >= aiTools.length ? 'aria-hidden="true"' : ""}>
                <span class="tool-status">
                  <i class="status-dot ${tool.status === "live" ? "status-live" : "status-learn"}"></i>
                  ${tool.status === "live" ? "已落地测试" : "持续学习中"}
                </span>
                <div class="tool-head">
                  <h3>${tool.name}</h3>
                  ${tool.type === "agent" ? '<em class="tool-badge">Agent</em>' : ""}
                </div>
                <p>${tool.text}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderSBTI() {
  sbtiListRoot.innerHTML = sbtiStats
    .map(
      (item) => `
        <div class="sbti-item">
          <div class="sbti-line">
            <strong>${item.label}</strong>
            <span>${item.value}%</span>
          </div>
          <div class="sbti-bar">
            <div class="sbti-fill" style="width:${item.value}%"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function renderPolaroids() {
  const positions = [
    { left: 22, top: 18, rotate: -9 },
    { left: 166, top: 120, rotate: 7 },
    { left: 312, top: 36, rotate: -4 }
  ];

  polaroidStage.innerHTML = "";
  polaroids.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "polaroid";
    card.style.left = `${positions[index].left}px`;
    card.style.top = `${positions[index].top}px`;
    card.style.transform = `rotate(${positions[index].rotate}deg)`;
    card.innerHTML = `
      <img src="${item.src}" alt="摄影作品" loading="lazy" />
      <div class="polaroid-note">${item.note}</div>
      <label class="polaroid-upload">
        换照片
        <input type="file" accept="image/*" />
      </label>
    `;
    polaroidStage.appendChild(card);
  });
}

function bindPolaroids() {
  const cards = [...document.querySelectorAll(".polaroid")];
  cards.forEach((card) => {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    card.addEventListener("pointerdown", (event) => {
      dragging = true;
      card.setPointerCapture(event.pointerId);
      const rect = card.getBoundingClientRect();
      const parentRect = polaroidStage.getBoundingClientRect();
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
      card.style.zIndex = Date.now().toString().slice(-6);

      const move = (moveEvent) => {
        if (!dragging) return;
        card.style.left = `${moveEvent.clientX - parentRect.left - offsetX}px`;
        card.style.top = `${moveEvent.clientY - parentRect.top - offsetY}px`;
      };

      const up = () => {
        dragging = false;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });

    const upload = card.querySelector("input[type='file']");
    const img = card.querySelector("img");
    upload.addEventListener("change", () => {
      if (!upload.files?.length) return;
      const url = URL.createObjectURL(upload.files[0]);
      img.src = url;
    });
  });
}

function getStickyVariant(length = 0) {
  const shortMessage = length <= 16;
  const shapes = shortMessage
    ? ["shape-a", "shape-b", "shape-round", "shape-strip", "shape-star"]
    : ["shape-a", "shape-b", "shape-c", "shape-d", "shape-strip"];
  const sizes = shortMessage ? ["", "size-wide", "size-tall"] : ["", "size-wide"];
  const patterns = ["", "pattern-grid", "pattern-lined", "pattern-dot"];
  const clips = ["clip-pin", "clip-tape", "clip-paperclip"];
  const colors = ["note-green", "note-cream", "note-pink", "note-mint", "note-lilac", "note-sky"];

  return {
    cls: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    size: sizes[Math.floor(Math.random() * sizes.length)],
    pattern: patterns[Math.floor(Math.random() * patterns.length)],
    clip: clips[Math.floor(Math.random() * clips.length)]
  };
}

function addStickyNote(note) {
  const variant = getStickyVariant((note.title?.length || 0) + (note.text?.length || 0));
  const item = document.createElement("article");
  item.className =
    `sticky-note ${note.cls || variant.cls} ${note.shape || variant.shape} ${note.size || variant.size} ${note.pattern || variant.pattern} ${note.clip || variant.clip}`.trim();
  item.style.left = note.x || `${20 + Math.random() * 50}%`;
  item.style.top = note.y || `${12 + Math.random() * 60}%`;
  item.style.transform = `rotate(${note.rotate || `${Math.round(Math.random() * 10 - 5)}deg`})`;
  item.style.setProperty("--pin-left", note.pinLeft || `${28 + Math.random() * 44}%`);
  item.innerHTML = `
    <strong>${note.title}</strong>
    <p>${note.text}</p>
  `;
  corkboardRoot.appendChild(item);
}

function renderCorkboard() {
  corkboardRoot.innerHTML = "";
  initialNotes.forEach((note) => addStickyNote(note));
  addStickyNote({
    title: "审美在线，细节也稳",
    text: "不是堆花样，而是知道哪里该克制、哪里该提气。",
    x: "69%",
    y: "24%",
    cls: "note-lilac",
    rotate: "4deg",
    shape: "shape-round",
    pattern: "pattern-lined",
    clip: "clip-tape"
  });
}

function launchPlane(message) {
  const plane = document.createElement("span");
  plane.className = "plane";
  planeLayer.appendChild(plane);

  plane.addEventListener(
    "animationend",
    () => {
      plane.remove();
      const variant = getStickyVariant(message.length);
      addStickyNote({
        title: "访客留言",
        text: message,
        cls: variant.cls,
        x: `${8 + Math.random() * 62}%`,
        y: `${12 + Math.random() * 60}%`,
        rotate: `${Math.round(Math.random() * 10 - 5)}deg`,
        pinLeft: `${28 + Math.random() * 44}%`,
        shape: variant.shape,
        size: variant.size,
        pattern: variant.pattern,
        clip: variant.clip
      });
    },
    { once: true }
  );
}

function bindPlaneForm() {
  planeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = planeInput.value.trim();
    if (!value) return;
    launchPlane(value);
    planeInput.value = "";
  });
}

function openModal(source, isVideo) {
  modalBody.innerHTML = "";
  const element = document.createElement(isVideo ? "video" : "img");
  if (isVideo) {
    element.controls = true;
    element.autoplay = true;
    element.src = source;
  } else {
    element.alt = "作品预览大图";
    element.src = source;
  }
  modalBody.appendChild(element);
  modal.showModal();
}

function bindMediaCards() {
  document.querySelectorAll("[data-media-card]").forEach((card) => {
    const input = card.querySelector(".media-input");
    const clearButton = card.querySelector(".clear-button");
    const stage = card.querySelector(".media-stage");
    const preview = card.querySelector(".media-preview");

    input.addEventListener("change", () => {
      if (!input.files?.length) return;
      const file = input.files[0];
      const url = URL.createObjectURL(file);

      if (card.dataset.source) {
        URL.revokeObjectURL(card.dataset.source);
      }

      if (preview.tagName === "VIDEO") {
        preview.src = url;
        preview.play().catch(() => {});
      } else {
        preview.src = url;
      }

      card.dataset.source = url;
      card.dataset.type = file.type.startsWith("video") ? "video" : "image";
      card.classList.add("has-media");
    });

    clearButton.addEventListener("click", () => {
      if (card.dataset.source) {
        URL.revokeObjectURL(card.dataset.source);
      }
      if (preview.tagName === "VIDEO") {
        preview.pause();
        preview.removeAttribute("src");
      } else {
        preview.removeAttribute("src");
      }
      input.value = "";
      delete card.dataset.source;
      delete card.dataset.type;
      card.classList.remove("has-media");
    });

    stage.addEventListener("click", () => {
      if (!card.dataset.source) return;
      openModal(card.dataset.source, card.dataset.type === "video");
    });
  });
}

function bindModal() {
  modalClose.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    const rect = modal.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) modal.close();
  });
}

function renderPortrait() {
  portraitDefault = createPortraitSvg();
  portraitImage.src = portraitDefault;
}

function bindPortrait() {
  portraitReset.addEventListener("click", () => {
    portraitImage.src = portraitDefault;
    portraitLabel.textContent = "周琳茹";
  });

  portraitInput.addEventListener("change", () => {
    if (!portraitInput.files?.length) return;
    const url = URL.createObjectURL(portraitInput.files[0]);
    portraitImage.src = url;
    portraitLabel.textContent = "个人照片";
  });
}

function bindRadio() {
  radioToggle.addEventListener("click", () => {
    radioPlayer.classList.toggle("is-open");
    radioCard.classList.toggle("is-playing");
    radioToggle.textContent = radioPlayer.classList.contains("is-open") ? "收起电台" : "打开电台";
  });

  audioInput.addEventListener("change", () => {
    if (!audioInput.files?.length) return;
    const url = URL.createObjectURL(audioInput.files[0]);
    audioPlayer.src = url;
    audioPlayer.load();
  });
}

function bindThemeToggle() {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-dark");
  });
}

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function bindScrollSpy() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav a")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === target);
        });
      });
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function renderAmbientDots() {
  const dots = [
    { left: "14%", top: "22%", delay: "0s", duration: "5s" },
    { left: "26%", top: "74%", delay: "1s", duration: "6s" },
    { left: "38%", top: "34%", delay: "1.8s", duration: "4.8s" },
    { left: "58%", top: "18%", delay: "0.6s", duration: "5.6s" },
    { left: "72%", top: "46%", delay: "2.1s", duration: "6.2s" },
    { left: "84%", top: "26%", delay: "1.2s", duration: "5.2s" },
    { left: "66%", top: "84%", delay: "0.3s", duration: "6s" },
    { left: "18%", top: "88%", delay: "2.4s", duration: "5.8s" }
  ];

  ambientDots.innerHTML = dots
    .map(
      (dot) => `
        <span class="ambient-dot" style="left:${dot.left};top:${dot.top};animation-delay:${dot.delay};animation-duration:${dot.duration};"></span>
      `
    )
    .join("");
}

function bindPointerAura() {
  const setPointer = (x, y) => {
    document.documentElement.style.setProperty("--pointer-x", `${x}px`);
    document.documentElement.style.setProperty("--pointer-y", `${y}px`);
  };

  setPointer(window.innerWidth * 0.56, window.innerHeight * 0.24);

  window.addEventListener(
    "pointermove",
    (event) => {
      setPointer(event.clientX, event.clientY);
      cursorAura.classList.add("is-awake");
    },
    { passive: true }
  );

  window.addEventListener("blur", () => {
    cursorAura.classList.remove("is-awake");
  });
}

function init() {
  renderRoleChips();
  renderRoleCard();
  renderMetrics();
  renderCareer();
  renderKeywords();
  renderTickets();
  renderToolchain();
  renderSBTI();
  renderPolaroids();
  renderCorkboard();
  renderPortrait();
  renderAmbientDots();

  bindRoleChips();
  bindTickets();
  bindPolaroids();
  bindPlaneForm();
  bindMediaCards();
  bindModal();
  bindPortrait();
  bindRadio();
  bindThemeToggle();
  bindScrollSpy();
  bindPointerAura();
  revealOnScroll();
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
}

init();
