const translations = {
  zh: {
    navAbout: "關於",
    navMilestones: "事蹟",
    navContact: "聯絡",
    heroKicker: "虛構人物電子名片",
    heroName: "Mira Chen",
    heroLine: "把靈感變成會呼吸的互動作品。",
    heroIntro: "台北出生的創意工程師，熱愛攝影、城市漫遊、生成藝術與咖啡。她擅長把冷靜的產品思維，包進帶有溫度的視覺敘事。",
    heroCta: "開始合作",
    heroSecond: "認識 Mira",
    ticker1: "互動設計",
    ticker2: "生成藝術",
    ticker3: "城市攝影",
    ticker4: "咖啡地圖",
    ticker5: "產品策略",
    ticker6: "前端動畫",
    aboutEyebrow: "關於我",
    aboutTitle: "白天研究使用者，夜晚拍下城市的發光縫隙。",
    profileTitle: "人物設定",
    profileText: "Mira 是一位虛構的體驗設計師兼前端創作者。她曾在新創、獨立品牌與文化展覽團隊之間穿梭，習慣用訪談找問題，用原型做決策，再用動畫讓介面更像一場被精心安排的對話。",
    interestTitle: "興趣",
    interest1: "週末用底片相機拍巷弄招牌",
    interest2: "收集世界各地的獨立咖啡豆",
    interest3: "用 JavaScript 做聲音視覺化",
    infoTitle: "基本資料",
    infoLocation: "地點",
    infoLocationValue: "台北 / 東京短居",
    infoRole: "職稱",
    infoRoleValue: "Creative Technologist",
    infoStatus: "狀態",
    infoStatusValue: "開放 2026 Q3 合作",
    metricProjects: "件概念專案",
    metricExhibits: "場展覽互動",
    metricYears: "年跨域經驗",
    metricCoffee: "杯手沖筆記",
    milestoneEyebrow: "關於我 - 事蹟",
    milestoneTitle: "一些聽起來很像真的虛構里程碑。",
    m1Title: "策劃「城市訊號實驗室」",
    m1Text: "把街道聲音轉換成即時光影，展期三週吸引 12,000 名觀眾互動。",
    m2Title: "設計 AI 策展工具 Nebula Board",
    m2Text: "協助小型團隊在 48 小時內整理研究素材、生成展示路徑與視覺提案。",
    m3Title: "獲選新銳互動設計 30 人",
    m3Text: "以「微互動如何建立信任感」系列作品獲得虛構設計年鑑收錄。",
    m4Title: "建立個人攝影資料庫",
    m4Text: "整理 6,400 張城市紋理照片，做為品牌視覺、網頁背景與生成模型參考。",
    galleryEyebrow: "視覺片段",
    galleryTitle: "她的世界由玻璃、光、文字和很多不安分的動態組成。",
    gallery1: "城市幾何採樣",
    gallery2: "夜間資料漫遊",
    gallery3: "生成介面草稿",
    contactEyebrow: "聯絡我",
    contactTitle: "有網站、展覽、品牌互動或奇怪但迷人的想法嗎？",
    contactText: "寄封信給 Mira，或在社群軟體上丟一段靈感。她通常會在一杯冰美式的時間內回覆。"
  },
  en: {
    navAbout: "About",
    navMilestones: "Milestones",
    navContact: "Contact",
    heroKicker: "Fictional Digital Card",
    heroName: "Mira Chen",
    heroLine: "She turns sparks into breathing interactive work.",
    heroIntro: "A Taipei-born creative technologist who loves photography, city walks, generative art, and coffee. She wraps precise product thinking in warm visual storytelling.",
    heroCta: "Start a Project",
    heroSecond: "Meet Mira",
    ticker1: "Interaction Design",
    ticker2: "Generative Art",
    ticker3: "Urban Photography",
    ticker4: "Coffee Maps",
    ticker5: "Product Strategy",
    ticker6: "Front-End Motion",
    aboutEyebrow: "About",
    aboutTitle: "By day she studies people. By night she photographs the city glowing through the cracks.",
    profileTitle: "Character Profile",
    profileText: "Mira is a fictional experience designer and front-end creator. She has moved through startups, independent brands, and cultural exhibition teams, using interviews to find problems, prototypes to make decisions, and motion to make interfaces feel like carefully staged conversations.",
    interestTitle: "Interests",
    interest1: "Shooting alley signs with a 35mm film camera",
    interest2: "Collecting independent coffee beans from everywhere",
    interest3: "Building audio visualizers with JavaScript",
    infoTitle: "Details",
    infoLocation: "Location",
    infoLocationValue: "Taipei / Tokyo stays",
    infoRole: "Role",
    infoRoleValue: "Creative Technologist",
    infoStatus: "Status",
    infoStatusValue: "Open for 2026 Q3 projects",
    metricProjects: "concept projects",
    metricExhibits: "exhibition interactives",
    metricYears: "years across disciplines",
    metricCoffee: "pour-over notes",
    milestoneEyebrow: "Milestones",
    milestoneTitle: "Fictional milestones that sound almost suspiciously real.",
    m1Title: "Curated City Signal Lab",
    m1Text: "Converted street audio into live light fields, drawing 12,000 visitors across a three-week run.",
    m2Title: "Designed Nebula Board",
    m2Text: "Helped small teams organize research, generate exhibition paths, and draft visual proposals in 48 hours.",
    m3Title: "Named Emerging Interaction Designer",
    m3Text: "Featured in a fictional design annual for a series on how micro-interactions build trust.",
    m4Title: "Built a Personal Photo Archive",
    m4Text: "Organized 6,400 city texture photos for brand systems, web backgrounds, and generative model references.",
    galleryEyebrow: "Visual Fragments",
    galleryTitle: "Her world is built from glass, light, text, and a frankly restless amount of motion.",
    gallery1: "Urban geometry samples",
    gallery2: "Night data walks",
    gallery3: "Generative interface drafts",
    contactEyebrow: "Contact",
    contactTitle: "Have a site, exhibition, brand interaction, or beautifully strange idea?",
    contactText: "Send Mira an email or drop a spark through social media. She usually replies within one iced Americano."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const glow = document.querySelector(".cursor-glow");
const counters = document.querySelectorAll("[data-count]");
let currentLang = localStorage.getItem("profile-lang") || "zh";
let currentTheme = localStorage.getItem("profile-theme") || "light";
let countersPlayed = false;

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("profile-theme", theme);
  themeToggle.setAttribute("aria-label", theme === "dark" ? "切換為淺色主題" : "切換為深色主題");
}

function setLanguage(lang, animated = true) {
  currentLang = lang;
  root.lang = lang === "zh" ? "zh-Hant" : "en";
  localStorage.setItem("profile-lang", lang);

  const update = () => {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = translations[lang][node.dataset.i18n];
    });
    langToggle.textContent = lang === "zh" ? "EN" : "繁中";
    document.title = lang === "zh" ? "Mira Chen | 個人電子名片" : "Mira Chen | Digital Business Card";
  };

  if (!animated || !window.gsap) {
    update();
    return;
  }

  gsap.to("[data-i18n]", {
    opacity: 0,
    y: -10,
    filter: "blur(6px)",
    duration: 0.18,
    stagger: 0.006,
    onComplete: () => {
      update();
      gsap.to("[data-i18n]", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.34,
        stagger: 0.008,
        ease: "power3.out"
      });
    }
  });
}

function animateCounters() {
  if (countersPlayed) return;
  countersPlayed = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const value = { n: 0 };

    gsap.to(value, {
      n: target,
      duration: 1.9,
      ease: "expo.out",
      onUpdate: () => {
        counter.textContent = Math.round(value.n);
      }
    });
  });
}

function initGsap() {
  if (!window.gsap) return;

  const hasScrollTrigger = Boolean(window.ScrollTrigger);

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.set(".reveal", { opacity: 0, y: 40, filter: "blur(14px)" });

  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(".topbar", { y: 0, opacity: 1, duration: 0.7 })
    .to(".hero .reveal", {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.1,
      stagger: 0.1
    }, "-=0.2")
    .fromTo(".hero-title span:first-child", { backgroundPosition: "0% 50%" }, {
      backgroundPosition: "100% 50%",
      duration: 2.7,
      ease: "sine.inOut"
    }, "-=0.9");

  document.querySelectorAll(".section .reveal, .numbers .reveal").forEach((element) => {
    const animation = {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power3.out"
    };

    if (hasScrollTrigger) {
      animation.scrollTrigger = {
        trigger: element,
        start: "top 84%"
      };
    }

    gsap.to(element, animation);
  });

  if (hasScrollTrigger) {
    ScrollTrigger.create({
      trigger: ".numbers",
      start: "top 80%",
      onEnter: animateCounters
    });
  } else {
    animateCounters();
  }

  gsap.to(".portrait-frame", {
    y: -24,
    rotateX: 3,
    rotateY: -4,
    duration: 3.4,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".halo-one", {
    scale: 1.12,
    rotate: 10,
    duration: 4.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".halo-two", {
    scale: 0.9,
    rotate: -16,
    duration: 5.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.utils.toArray(".orbit").forEach((orbit, index) => {
    gsap.to(orbit, {
      y: index % 2 ? 22 : -22,
      x: index === 2 ? 18 : -14,
      rotate: index % 2 ? 10 : -10,
      duration: 2.7 + index * 0.45,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });
  });

  if (hasScrollTrigger) {
    gsap.to(".gallery-card", {
      yPercent: -8,
      ease: "none",
      scrollTrigger: {
        trigger: ".gallery-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8
      }
    });
  }
}

function initPointerEffects() {
  window.addEventListener("pointermove", (event) => {
    if (window.gsap) {
      gsap.to(glow, { x: event.clientX, y: event.clientY, duration: 0.45, ease: "power3.out" });
    } else {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate(${x * 0.05}px, ${y * 0.08}px)`;
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "translate(0, 0)";
    });
  });
}

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(currentTheme);

  if (window.gsap) {
    gsap.fromTo("main", { opacity: 0.82, scale: 0.992 }, { opacity: 1, scale: 1, duration: 0.38, ease: "power2.out" });
  }
});

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "zh" ? "en" : "zh");
});

applyTheme(currentTheme);
setLanguage(currentLang, false);
window.addEventListener("load", () => {
  initGsap();
  initPointerEffects();
});
