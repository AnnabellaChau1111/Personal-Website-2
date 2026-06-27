// === THEME TOGGLE ===
function toggleTheme() {
  var body = document.body;
  var themeToggle = document.getElementById("themeToggle");
  var icon = themeToggle.querySelector("i");

  body.classList.toggle("light-theme");

  if (body.classList.contains("light-theme")) {
    icon.className = "fas fa-moon";
    localStorage.setItem("theme", "light");
  } else {
    icon.className = "fas fa-sun";
    localStorage.setItem("theme", "dark");
  }
}

// Load saved theme
document.addEventListener("DOMContentLoaded", function () {
  var savedTheme = localStorage.getItem("theme");
  var themeToggle = document.getElementById("themeToggle");
  var icon = themeToggle.querySelector("i");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    icon.className = "fas fa-moon";
  } else {
    icon.className = "fas fa-sun";
  }
});

// === HAMBURGER MENU ===
var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// === PAGE NAVIGATION ===
var navLinksAll = document.querySelectorAll(".nav-links a");
var pages = {
  about: document.getElementById("page-about"),
  certificates: document.getElementById("page-certificates"),
  works: document.getElementById("page-works"),
  findme: document.getElementById("page-findme")
};

navLinksAll.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    var page = link.dataset.page;
    navLinksAll.forEach(function (l) {
      l.classList.remove("active");
    });
    link.classList.add("active");
    Object.values(pages).forEach(function (p) {
      p.classList.remove("active");
    });
    if (pages[page]) pages[page].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// === CONTACT FORM ===
function sendEmail(event) {
  event.preventDefault();

  var name = document.getElementById("findInputName").value;
  var email = document.getElementById("findInputEmail").value;
  var message = document.getElementById("findInputMsg").value;
  var feedback = document.getElementById("formFeedback");

  var subject = "Message from " + name;
  var body =
    "Name: " + name + "%0AEmail: " + email + "%0A%0AMessage:%0A" + message;
  var mailtoLink =
    "mailto:fynnannabella1111@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    body;

  try {
    window.location.href = mailtoLink;
    feedback.textContent = "📧 Opening your email client...";
    feedback.style.color = "#00f0ff";
  } catch (error) {
    navigator.clipboard
      .writeText("fynnannabella1111@gmail.com")
      .then(function () {
        feedback.textContent =
          "📋 Email address copied to clipboard! Please send your message to fynnannabella1111@gmail.com";
        feedback.style.color = "#00f0ff";
      })
      .catch(function () {
        feedback.textContent =
          "📧 Please send your message to: fynnannabella1111@gmail.com";
        feedback.style.color = "#ff6b6b";
      });
  }

  setTimeout(function () {
    if (
      !feedback.textContent.includes("copied") &&
      !feedback.textContent.includes("Please send")
    ) {
      feedback.textContent =
        "✅ If your email client opened, please send the message!";
      feedback.style.color = "#00f0ff";
    }
  }, 2000);

  setTimeout(function () {
    feedback.textContent = "";
  }, 8000);
}

// === LIGHTBOX ===
function openLightbox(imageUrl, caption) {
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxCaption = document.getElementById("lightboxCaption");

  lightboxImage.src = imageUrl;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  var lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

function openLightboxFromSlider() {
  if (currentImages.length > 0) {
    var currentImageUrl = currentImages[currentSlide];
    var certTitle = document.getElementById("modalTitle").textContent;
    openLightbox(
      currentImageUrl,
      "📄 " +
        certTitle +
        " - Image " +
        (currentSlide + 1) +
        "/" +
        currentImages.length
    );
  }
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

// === CERTIFICATE MODAL ===
var modal = document.getElementById("certModal");
var modalClose = document.getElementById("modalClose");
var modalTitle = document.getElementById("modalTitle");
var modalDate = document.getElementById("modalDate");
var modalDesc = document.getElementById("modalDesc");
var modalTags = document.getElementById("modalTags");
var sliderWrapper = document.getElementById("sliderWrapper");
var sliderDots = document.getElementById("sliderDots");
var sliderPrev = document.getElementById("sliderPrev");
var sliderNext = document.getElementById("sliderNext");

var currentSlide = 0;
var currentImages = [];

var certData = {
  vocational: {
    title: "7th Macao Vocational English Contest - Bronze Award",
    date: "June 2026",
    desc:
      '7th Macao Vocational English Contest - Student Group Bronze Award. Team "聖五英隊" created a video titled "澳門世遺尋寶" (Macau Heritage Treasure Hunt).',
    images: ["https://i.postimg.cc/W4NLLJpB/bronze.jpg"],
    tags: ["English", "Competition", "Bronze Award", "Video Production"],
    descZh:
      "第七屆澳門職業英語比賽 - 學生組銅獎。隊伍「聖五英隊」創作了名為「澳門世遺尋寶」的影片。",
    titleZh: "第七屆澳門職業英語比賽 - 銅獎"
  },
  excel: {
    title: "Microsoft Excel - Associate & Expert",
    date: "January & June 2026",
    desc:
      "Microsoft Office Specialist: Excel Associate and Expert certifications. Advanced proficiency in spreadsheets, formulas, pivot tables, data analysis, and business intelligence.",
    images: ["https://i.postimg.cc/TYbXr643/MOS.png"],
    tags: ["Excel", "Data Analysis", "Expert", "MOS Expert"],
    descZh:
      "Microsoft Office Specialist: Excel 助理和專家認證。精通試算表、公式、樞紐分析表、數據分析和商業智能。",
    titleZh: "Microsoft Excel - 助理及專家認證"
  },
  consular: {
    title: "Youth Consular Protection Ambassador",
    date: "April 2026",
    desc:
      "Training Pilot Programme for Youth Consular Protection Ambassadors. Completed training in consular services, citizen protection, diplomatic protocols, and emergency response.",
    images: [
      "https://i.postimg.cc/NMkGtwRT/cerf.jpg",
      "https://i.postimg.cc/ydy6Kz0n/video-third.jpg"
    ],
    tags: ["Consular", "Ambassador", "Training", "Commendation"],
    descZh:
      "青年領保宣傳大使培訓先導計劃。完成領事服務、公民保護、外交禮儀和應變培訓。",
    titleZh: "青年領保宣傳大使培訓先導計劃"
  },
  fiso: {
    title: "FISO English Category 7 - Silver Award",
    date: "November 2025",
    desc:
      "FISO English competition - Category 7. Silver Award for advanced English language skills.",
    images: ["https://i.postimg.cc/XJkNW099/FISO.jpg"],
    tags: ["English", "Competition", "Silver Award"],
    descZh: "FISO 英語比賽第七級 - 銀獎。展現高階英語能力。",
    titleZh: "FISO 英語第七級 - 銀獎"
  },
  bls: {
    title: "Basic Life Support Provider",
    date: "July 2025",
    desc:
      "BLS certification - CPR, AED usage, emergency response, and life-saving interventions.",
    images: ["https://i.postimg.cc/FRVFvQ03/BLS.jpg"],
    tags: ["First Aid", "CPR", "Emergency"],
    descZh: "基本生命支援提供者認證 - CPR、AED使用、緊急應變。",
    titleZh: "基本生命支援提供者"
  },
  coffee: {
    title: "ICBA Coffee Certification",
    date: "January 2025",
    desc:
      "International Coffee & Beverage Association certification in coffee brewing, espresso, latte art, and service standards.",
    images: ["https://i.postimg.cc/gJHcpP3y/IBCA-coffee.jpg"],
    tags: ["Coffee", "Barista", "Beverage"],
    descZh: "國際咖啡與飲料協會認證 - 咖啡沖泡、濃縮咖啡、拉花藝術。",
    titleZh: "ICBA 咖啡認證"
  },
  ncte: {
    title: "NCTE Level 4 - Good",
    date: "December 2024",
    desc:
      "New Concept Tests of English Level 4 - Result: Good. Strong English proficiency.",
    images: ["https://i.postimg.cc/267jYfnw/NCTE.jpg"],
    tags: ["English", "Language", "Proficiency"],
    descZh: "新概念英語測試第四級 - 成績良好。展現良好英語能力。",
    titleZh: "NCTE 第四級"
  },
  hangzhou: {
    title: "Hangzhou Training Program",
    date: "July 2024",
    desc:
      "Training in Hangzhou representing Macau. Two-week intensive program on professional skills, cultural exchange, and networking.",
    images: ["https://i.postimg.cc/V6WswcXq/hangzhou.jpg"],
    tags: ["Training", "Macau", "Hangzhou", "Networking"],
    descZh:
      "杭州培訓 - 代表澳門參加。兩週密集課程，提升專業技能、文化交流和社交網絡。",
    titleZh: "杭州培訓計劃"
  },
  ielts: {
    title: "IELTS - International English Language Testing System",
    date: "Target: 2026-2027",
    desc:
      "IELTS is an internationally recognized English proficiency test for education and career opportunities.",
    images: [],
    tags: ["English", "IELTS", "Planning", "Future"],
    descZh: "IELTS 國際英語測試 - 為升學和職業發展創造機會。",
    titleZh: "IELTS 國際英語測試"
  },
  coach: {
    title: "Swimming Coach Certification",
    date: "Target: 2026-2027",
    desc:
      "Swimming Coach certification to train and develop swimmers of all levels for teaching and coaching.",
    images: [],
    tags: ["Swimming", "Coach", "Teaching", "Planning"],
    descZh: "游泳教練認證 - 訓練各級游泳運動員，為成為體育老師做好準備。",
    titleZh: "游泳教練認證"
  },
  referee: {
    title: "Swimming Referee & Officiating Certification",
    date: "Target: 2026-2027",
    desc:
      "Swimming Referee certification to officiate competitions, ensuring fair play and proper event management.",
    images: [],
    tags: ["Swimming", "Referee", "Officiating", "Planning"],
    descZh: "游泳裁判認證 - 在各級游泳比賽中擔任裁判，確保公平競爭。",
    titleZh: "游泳裁判認證"
  }
};

function updateSlider(index) {
  var total = currentImages.length;
  if (total === 0) return;
  if (index < 0) index = total - 1;
  if (index >= total) index = 0;
  currentSlide = index;
  sliderWrapper.style.transform = "translateX(-" + currentSlide * 100 + "%)";
  document.querySelectorAll(".slider-dot").forEach(function (dot, i) {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function setupSlider(images) {
  var modalImage = document.querySelector(".modal-image");
  if (!images || images.length === 0) {
    modalImage.classList.add("no-image");
    modalImage.innerHTML =
      '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;width:100%;height:100%;"><div style="font-size:4rem;color:#ff6b6b;opacity:0.5;">📋</div><div style="color:#888;font-size:0.9rem;margin-top:0.5rem;">Planning Certificate<br><small style="color:#666;">Image coming soon</small></div></div>';
    currentImages = [];
    return;
  }
  modalImage.classList.remove("no-image");
  modalImage.innerHTML =
    '<div class="slider-container"><div class="slider-wrapper" id="sliderWrapper"></div><button class="slider-btn slider-prev" id="sliderPrev"><i class="fas fa-chevron-left"></i></button><button class="slider-btn slider-next" id="sliderNext"><i class="fas fa-chevron-right"></i></button><div class="slider-dots" id="sliderDots"></div><div class="slider-click-overlay" id="sliderClickOverlay" onclick="openLightboxFromSlider()"></div></div>';

  var newWrapper = document.getElementById("sliderWrapper");
  var newDots = document.getElementById("sliderDots");
  var newPrev = document.getElementById("sliderPrev");
  var newNext = document.getElementById("sliderNext");

  window.sliderWrapper = newWrapper;
  window.sliderDots = newDots;
  window.sliderPrev = newPrev;
  window.sliderNext = newNext;

  currentImages = images;
  currentSlide = 0;
  newWrapper.innerHTML = "";
  images.forEach(function (imgUrl) {
    var img = document.createElement("img");
    img.src = imgUrl;
    img.alt = "Certificate";
    img.loading = "lazy";
    newWrapper.appendChild(img);
  });
  newDots.innerHTML = "";
  images.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", function () {
      updateSlider(i);
    });
    newDots.appendChild(dot);
  });
  var hasMultiple = images.length > 1;
  newPrev.style.display = hasMultiple ? "flex" : "none";
  newNext.style.display = hasMultiple ? "flex" : "none";
  newDots.style.display = hasMultiple ? "flex" : "none";
  newPrev.addEventListener("click", function (e) {
    e.stopPropagation();
    updateSlider(currentSlide - 1);
  });
  newNext.addEventListener("click", function (e) {
    e.stopPropagation();
    updateSlider(currentSlide + 1);
  });
  updateSlider(0);
}

document.querySelectorAll(".cert-card.clickable").forEach(function (card) {
  card.addEventListener("click", function (e) {
    if (e.target.closest(".planning-badge")) return;
    var data = certData[this.dataset.cert];
    if (data) {
      var isZh = currentLang === "zh";
      modalTitle.textContent = isZh && data.titleZh ? data.titleZh : data.title;
      modalDate.innerHTML = '<i class="far fa-calendar-alt"></i> ' + data.date;
      modalDesc.textContent = isZh && data.descZh ? data.descZh : data.desc;
      modalTags.innerHTML = data.tags
        .map(function (tag) {
          return '<span class="tag">' + tag + "</span>";
        })
        .join("");
      setupSlider(data.images);
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });
});

modalClose.addEventListener("click", function () {
  modal.classList.remove("active");
  document.body.style.overflow = "";
});

modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// === LANGUAGE TOGGLE ===
var currentLang = "en";

var translations = {
  en: {
    navAbout: "About",
    navCerts: "Certs",
    navWorks: "My Works",
    navFindme: "Find Me",
    logoName: "CHAU I MAN",
    heroBadge: "✦ OPEN TO OPPORTUNITIES",
    heroName: "CHAU I MAN",
    heroSubtitle: "F5 Student · Athlete · Future PE Teacher · Video Editor",
    heroDesc:
      '"From the pool to the classroom — inspiring others through sports, education, and creativity."',
    statYears: "5+",
    statYearsLabel: "Years Swimming",
    statMedals: "30+",
    statMedalsLabel: "Medals Won",
    statGrad: "2027",
    statGradLabel: "Graduation",
    whoTitle: "Who I Am",
    whoText1:
      "I'm <strong>CHAU I MAN</strong>, an <strong>F5 student</strong> in the <strong>science class</strong> at <strong>St. Joseph Diocesan College (The Fifth School)</strong> in Macau, graduating in July 2027.",
    passionTitle1: "Athlete & Future PE Teacher",
    passionDesc1:
      "I'm deeply passionate about sports — swimming has been a central part of my life for over 5 years, earning me <strong>30+ medals</strong> in competitive events. My dream is to become a <strong>Physical Education teacher</strong>, where I can inspire younger generations to discover the joy of movement, teamwork, and a healthy lifestyle.",
    passionTitle2: "Self-Taught Video Editor",
    passionDesc2:
      "Beyond sports, I'm equally passionate about video editing. I started self-learning editing in <strong>primary school</strong>, and it's become a creative outlet where I bring stories to life through visuals. I'm proficient in <strong>Adobe Premiere Pro</strong> and <strong>Photoshop</strong>, skills I've developed through years of practice and curiosity.",
    whoText2:
      "I believe in <strong>continuous learning</strong> — whether it's mastering new software, improving my swimming technique, or exploring the wonders of science. My goal is to blend my love for sports, creativity, and education into a meaningful career that makes a positive impact.",
    tag1: "St. Joseph Diocesan",
    tag2: "Class of 2027",
    tag3: "Macau",
    tag4: "Future PE Teacher",
    tag5: "Science Student",
    tag6: "Video Editor",
    tag7: "F5 Student",
    eduTitle: "Education",
    eduSchool: "St. Joseph Diocesan College",
    eduMeta: "(The Fifth School) · Macau · F5 Science Class",
    eduDate: "Expected: July 2027",
    eduClass: "Science Class",
    extraTitle: "Extracurriculars",
    extra1: "Macau Swimming Team",
    extra1Date: "Jan 2018 – Dec 2025",
    extra1Desc: "Represented Macau in competitive swimming events",
    extra2: "School Handball Team",
    extra2Date: "Sep 2022 – Sep 2024",
    extra2Desc: "Team player, developed coordination and strategy",
    extra3: "iSchoolTV (Editor)",
    extra3Date: "Work Experience",
    extra3Desc: "Edited video content for school broadcasts",
    extra4: "School Prefect",
    extra4Date: "Student Responsibility",
    extra4Desc:
      "Recycled plastic bottles, promoted environmental protection awareness",
    skillsTitle: "Skills",
    skillCategory1: "Technical Skills",
    skillCategory2: "Athletic Skills",
    skillCategory3: "Soft Skills",
    skill1: "Microsoft Excel",
    skill1Pct: "100%",
    skill2: "Adobe Premiere Pro",
    skill2Pct: "80%",
    skill3: "Adobe Photoshop",
    skill3Pct: "75%",
    skill4: "Competitive Swimming",
    skill4Pct: "90%",
    skill5: "Video Storytelling",
    skill5Pct: "85%",
    skill6: "Communication Skills",
    skill6Pct: "85%",
    skill7: "Teamwork",
    skill7Pct: "90%",
    skill8: "Time Management",
    skill8Pct: "85%",
    skill9: "Handball",
    skill9Pct: "75%",
    langTitle: "Languages",
    lang1: "Cantonese",
    lang1Level: "Native",
    lang2: "Mandarin",
    lang2Level: "Fluent",
    lang3: "English",
    lang3Level: "Intermediate",
    hobbyTitle: "Hobbies",
    hobby1: "Swimming",
    hobby2: "Table Tennis",
    hobby3: "Gaming",
    hobby4: "Video Editing",
    lifeTitle: "Life Moments",
    lifeCap1: "🏊 Swimming Race",
    lifeCap2: "🤾 Handball",
    lifeCap3: "🏅 Family & Medals",
    lifeCap4: "🤝 Handball Team",
    certsTitle: "Certificates & Achievements",
    certsSub: "Click on any certificate to view details",
    certsSectionTitle: "My Certificates",
    cert1Title: "7th Macao Vocational English Contest",
    cert1Sub: "Student Group - Bronze Award",
    cert1Badge: "Verified",
    cert1Date: "June 2026",
    cert1Hint: "Click to view",
    cert2Title: "Microsoft Excel",
    cert2Sub: "Associate + Expert Certification",
    cert2Badge: "Verified",
    cert2Date: "2026",
    cert2Hint: "Click to view",
    cert3Title: "Youth Consular Protection Ambassador",
    cert3Sub: "Training Pilot Programme",
    cert3Badge: "Verified",
    cert3Date: "April 2026",
    cert3Hint: "Click to view",
    cert4Title: "FISO English Category 7",
    cert4Sub: "Silver Award",
    cert4Badge: "Verified",
    cert4Date: "November 2025",
    cert4Hint: "Click to view",
    cert5Title: "Basic Life Support Provider",
    cert5Sub: "BLS Certification",
    cert5Badge: "Verified",
    cert5Date: "July 2025",
    cert5Hint: "Click to view",
    cert6Title: "ICBA Coffee",
    cert6Sub: "International Coffee & Beverage Association",
    cert6Badge: "Verified",
    cert6Date: "January 2025",
    cert6Hint: "Click to view",
    cert7Title: "NCTE Level 4",
    cert7Sub: "New Concept Tests of English",
    cert7Badge: "Verified",
    cert7Date: "December 2024",
    cert7Hint: "Click to view",
    cert8Title: "Hangzhou Training Program",
    cert8Sub: "Representing Macau",
    cert8Badge: "Verified",
    cert8Date: "July 2024",
    cert8Hint: "Click to view",
    planTitle: "Planning Certificates",
    planSub: "Certificates I plan to achieve in the near future",
    planBadge1: "Planning",
    plan1Title: "IELTS",
    plan1Sub: "International English Language Testing System",
    plan1Badge2: "Planned",
    plan1Date: "Target: 2026-2027",
    plan1Hint: "Click to view",
    planBadge2: "Planning",
    plan2Title: "Swimming Coach",
    plan2Sub: "Swimming Coaching Certification",
    plan2Badge2: "Planned",
    plan2Date: "Target: 2026-2027",
    plan2Hint: "Click to view",
    planBadge3: "Planning",
    plan3Title: "Swimming Referee",
    plan3Sub: "Swimming Officiating & Referee Certification",
    plan3Badge2: "Planned",
    plan3Date: "Target: 2026-2027",
    plan3Hint: "Click to view",
    timelineTitle: "My Journey Timeline",
    tl1Date: "June 2026",
    tl1Title: "7th Macao Vocational English Contest",
    tl1Desc: "Student Group - Bronze Award.",
    tl1Tag: "June 2026",
    tl2Date: "June 2026",
    tl2Title: "Microsoft Excel Expert",
    tl2Desc:
      "MOS Excel Expert certification - Advanced spreadsheets, data analysis, and business intelligence.",
    tl2Tag: "June 2026",
    tl3Date: "April 2026",
    tl3Title: "Youth Consular Protection Ambassador",
    tl3Desc:
      "Training Pilot Programme + Promotional material works won commendation awards.",
    tl3Tag: "April 2026",
    tl4Date: "January 2026",
    tl4Title: "Microsoft Excel Associate",
    tl4Desc:
      "Certified in Microsoft Excel 2019 - Advanced spreadsheets, data analysis, and business tools.",
    tl4Tag: "January 2026",
    tl5Date: "November 2025",
    tl5Title: "FISO English Category 7",
    tl5Desc: "Silver Award in English competition.",
    tl5Tag: "November 2025",
    tl6Date: "July 2025",
    tl6Title: "Basic Life Support Provider",
    tl6Desc: "Certified in CPR, AED usage, and emergency response procedures.",
    tl6Tag: "July 2025",
    tl7Date: "January 2025",
    tl7Title: "ICBA Coffee Certification",
    tl7Desc: "International coffee and beverage service certification.",
    tl7Tag: "January 2025",
    tl8Date: "December 2024",
    tl8Title: "NCTE Level 4",
    tl8Desc: "New Concept Tests of English - Result: Good.",
    tl8Tag: "December 2024",
    tl9Date: "July 2024",
    tl9Title: "Hangzhou Training Program",
    tl9Desc:
      "Represented Macau in Hangzhou for two weeks. Enhanced skills and social network.",
    tl9Tag: "July 2024",
    medalsTitle: "My Medals",
    medal1Title: "🏊 Macau Age Group Swimming Competitions",
    medal1Desc:
      "🏅 <strong>24 Medals</strong> · 4 Gold · 15 Silver · 5 Bronze (2019-2026)",
    medal2Title: "🏆 Macau Swimming Championships",
    medal2Desc:
      "🏅 <strong>3 Medals</strong> · 2 Silver · 1 Bronze (2022-2024)",
    medal3Title: "🏫 Inter-school Swimming Competitions",
    medal3Desc:
      "🏅 <strong>11 Medals</strong> · 1 Gold · 6 Silver · 4 Bronze (2020-2026)",
    medal4Title: "🏅 Individual Overall Championships",
    medal4Desc:
      "🏅 <strong>2 Trophies</strong> · 2nd Runner-Up (June 2023) · 5th Place (June 2022)",
    worksTitle: "My Works",
    worksSub: "Click on any video to watch",
    work1Title: "🎬 iSchoolTV Videos",
    work1Desc:
      "School broadcast video production. Created engaging visual stories for the school community.",
    work1Tag1: "Video Editing",
    work1Tag2: "School Broadcast",
    work1Btn: "▶ Watch Video",
    work2Title: "🛂 Youth Consular Protection Ambassador",
    work2Desc:
      "Promotional video created for the Youth Consular Protection Ambassador Training Programme.",
    work2Tag1: "Video Production",
    work2Tag2: "Ambassador Programme",
    work2Btn: "▶ Watch Video",
    work3Title: "🏆 7th Macao Vocational English Contest",
    work3Desc:
      '"聖五英隊" - Bronze Award winning video: "澳門世遺尋寶" (Macau Heritage Treasure Hunt).',
    work3Tag1: "English",
    work3Tag2: "Bronze Award",
    work3Tag3: "Bronze Award",
    work3Btn: "▶ Watch Video",
    work4Title: "📜 History Project: 舊徑尋商蹤",
    work4Desc:
      "Macau heritage walking tour exploring the centuries-old commercial trails and trade history.",
    work4Tag1: "History",
    work4Tag2: "Macau Heritage",
    work4Btn: "▶ Watch Video",
    work5Title: "🛡️ Anti-bullying Project: 錯認",
    work5Desc:
      "Student video project addressing bullying awareness and prevention in schools.",
    work5Tag1: "Anti-bullying",
    work5Tag2: "Social Awareness",
    work5Btn: "▶ Watch Video",
    work6Title: "🌍 Freshwater Supply",
    work6Desc:
      "Geography project video exploring freshwater resources and environmental topics.",
    work6Tag1: "Geography",
    work6Tag2: "Environment",
    work6Btn: "▶ Watch Video",
    findTitle: "Find Me",
    findSub: "Let's connect — I'd love to hear from you",
    findEmail: "Email",
    findPhone: "Phone",
    findAddress: "Address",
    findAddressText: "澳門筷子基南街407號寶翠花園利星閣13樓H",
    findFormTitle: "Send a Message",
    findInputName: "Your Name",
    findInputEmail: "Your Email",
    findInputMsg: "Your Message",
    findSendBtn: "Send Message",
    socialInsta: "Instagram",
    socialWechat: "WeChat",
    socialWechatId: "ID: AnnabellaChau1111",
    socialDiscord: "Discord",
    socialDiscordId: "@sleepyfynn"
  },
  zh: {
    navAbout: "關於我",
    navCerts: "證書",
    navWorks: "我的作品",
    navFindme: "聯絡我",
    logoName: "周伊雯",
    heroBadge: "✦ 尋找機會",
    heroName: "周伊雯",
    heroSubtitle: "F5學生 · 運動員 · 未來體育老師 · 影片剪輯師",
    heroDesc: '"從泳池到教室 — 透過體育、教育和創意啟發他人。"',
    statYears: "5+",
    statYearsLabel: "游泳年資",
    statMedals: "30+",
    statMedalsLabel: "獎牌數",
    statGrad: "2027",
    statGradLabel: "畢業年份",
    whoTitle: "關於我",
    whoText1:
      "我是 <strong>周伊雯</strong>，一位就讀於 <strong>聖若瑟教區中學第五校</strong> <strong>F5理科班</strong> 的學生，將於2027年7月畢業。",
    passionTitle1: "運動員 & 未來體育老師",
    passionDesc1:
      "我對運動充滿熱情 — 游泳已成為我生活的重要部分超過5年，在比賽中贏得 <strong>30多面獎牌</strong>。我的夢想是成為一名 <strong>體育老師</strong>，啟發年輕一代發現運動、團隊合作和健康生活方式的樂趣。",
    passionTitle2: "自學影片剪輯師",
    passionDesc2:
      "除了運動，我對影片剪輯同樣充滿熱情。我在 <strong>小學</strong> 時開始自學剪輯，這已成為我透過視覺講述故事的創意出口。我熟練使用 <strong>Adobe Premiere Pro</strong> 和 <strong>Photoshop</strong>，這些技能是通過多年練習和好奇心發展而來的。",
    whoText2:
      "我相信 <strong>持續學習</strong> — 無論是掌握新軟體、提升游泳技術，還是探索科學的奧秘。我的目標是將我對運動、創意和教育的熱愛結合成一個有意義的職業，產生積極的影響。",
    tag1: "聖若瑟教區中學",
    tag2: "2027屆畢業生",
    tag3: "澳門",
    tag4: "未來體育老師",
    tag5: "理科班學生",
    tag6: "影片剪輯師",
    tag7: "F5學生",
    eduTitle: "教育",
    eduSchool: "聖若瑟教區中學第五校",
    eduMeta: "· 澳門 · F5理科班",
    eduDate: "預計畢業：2027年7月",
    eduClass: "理科班",
    extraTitle: "課外活動",
    extra1: "澳門游泳代表隊",
    extra1Date: "2018年1月 – 2025年12月",
    extra1Desc: "代表澳門參加競技游泳賽事",
    extra2: "學校手球隊",
    extra2Date: "2022年9月 – 2024年9月",
    extra2Desc: "團隊成員，培養協調與策略能力",
    extra3: "校園電視台 (剪輯師)",
    extra3Date: "工作經驗",
    extra3Desc: "編輯學校廣播的影片內容",
    extra4: "領袖生",
    extra4Date: "學生職責",
    extra4Desc: "回收膠樽，推廣環保意識",
    skillsTitle: "技能",
    skillCategory1: "技術技能",
    skillCategory2: "運動技能",
    skillCategory3: "軟技能",
    skill1: "Microsoft Excel",
    skill1Pct: "100%",
    skill2: "Adobe Premiere Pro",
    skill2Pct: "80%",
    skill3: "Adobe Photoshop",
    skill3Pct: "75%",
    skill4: "競技游泳",
    skill4Pct: "90%",
    skill5: "影片敘事",
    skill5Pct: "85%",
    skill6: "溝通能力",
    skill6Pct: "85%",
    skill7: "團隊合作",
    skill7Pct: "90%",
    skill8: "時間管理",
    skill8Pct: "85%",
    skill9: "手球",
    skill9Pct: "75%",
    langTitle: "語言",
    lang1: "粵語",
    lang1Level: "母語",
    lang2: "普通話",
    lang2Level: "流利",
    lang3: "英語",
    lang3Level: "中等",
    hobbyTitle: "興趣愛好",
    hobby1: "游泳",
    hobby2: "乒乓球",
    hobby3: "電玩",
    hobby4: "影片剪輯",
    lifeTitle: "生活時刻",
    lifeCap1: "🏊 游泳比賽",
    lifeCap2: "🤾 手球",
    lifeCap3: "🏅 家人與獎牌",
    lifeCap4: "🤝 手球隊",
    certsTitle: "證書與成就",
    certsSub: "點擊任何證書查看詳情",
    certsSectionTitle: "我的證書",
    cert1Title: "第七屆澳門職業英語比賽",
    cert1Sub: "學生組 - 銅獎",
    cert1Badge: "已認證",
    cert1Date: "2026年6月",
    cert1Hint: "點擊查看",
    cert2Title: "Microsoft Excel",
    cert2Sub: "助理 + 專家認證",
    cert2Badge: "已認證",
    cert2Date: "2026年",
    cert2Hint: "點擊查看",
    cert3Title: "青年領保宣傳大使培訓先導計劃",
    cert3Sub: "培訓先導計劃",
    cert3Badge: "已認證",
    cert3Date: "2026年4月",
    cert3Hint: "點擊查看",
    cert4Title: "FISO 英語第七級",
    cert4Sub: "銀獎",
    cert4Badge: "已認證",
    cert4Date: "2025年11月",
    cert4Hint: "點擊查看",
    cert5Title: "基本生命支援提供者",
    cert5Sub: "BLS 認證",
    cert5Badge: "已認證",
    cert5Date: "2025年7月",
    cert5Hint: "點擊查看",
    cert6Title: "ICBA 咖啡",
    cert6Sub: "國際咖啡與飲料協會",
    cert6Badge: "已認證",
    cert6Date: "2025年1月",
    cert6Hint: "點擊查看",
    cert7Title: "NCTE 第四級",
    cert7Sub: "新概念英語測試",
    cert7Badge: "已認證",
    cert7Date: "2024年12月",
    cert7Hint: "點擊查看",
    cert8Title: "杭州培訓計劃",
    cert8Sub: "代表澳門",
    cert8Badge: "已認證",
    cert8Date: "2024年7月",
    cert8Hint: "點擊查看",
    planTitle: "計劃考取的證書",
    planSub: "我計劃在不久的將來考取的證書",
    planBadge1: "計劃中",
    plan1Title: "IELTS",
    plan1Sub: "國際英語語言測試系統",
    plan1Badge2: "計劃中",
    plan1Date: "目標：2026-2027年",
    plan1Hint: "點擊查看",
    planBadge2: "計劃中",
    plan2Title: "游泳教練",
    plan2Sub: "游泳教練認證",
    plan2Badge2: "計劃中",
    plan2Date: "目標：2026-2027年",
    plan2Hint: "點擊查看",
    planBadge3: "計劃中",
    plan3Title: "游泳裁判",
    plan3Sub: "游泳裁判與賽事官員認證",
    plan3Badge2: "計劃中",
    plan3Date: "目標：2026-2027年",
    plan3Hint: "點擊查看",
    timelineTitle: "我的成長歷程",
    tl1Date: "2026年6月",
    tl1Title: "第七屆澳門職業英語比賽",
    tl1Desc: "學生組 - 銅獎",
    tl1Tag: "2026年6月",
    tl2Date: "2026年6月",
    tl2Title: "Microsoft Excel 專家",
    tl2Desc: "MOS Excel 專家認證 - 進階試算表、數據分析與商業智能",
    tl2Tag: "2026年6月",
    tl3Date: "2026年4月",
    tl3Title: "青年領保宣傳大使培訓先導計劃",
    tl3Desc: "青年領保宣傳大使培訓先導計劃 + 宣傳材料作品獲嘉許獎",
    tl3Tag: "2026年4月",
    tl4Date: "2026年1月",
    tl4Title: "Microsoft Excel 助理",
    tl4Desc: "Microsoft Excel 2019 認證 - 進階試算表、數據分析與商業工具",
    tl4Tag: "2026年1月",
    tl5Date: "2025年11月",
    tl5Title: "FISO 英語第七級",
    tl5Desc: "英語比賽銀獎",
    tl5Tag: "2025年11月",
    tl6Date: "2025年7月",
    tl6Title: "基本生命支援提供者",
    tl6Desc: "CPR、AED 使用及緊急應變程序認證",
    tl6Tag: "2025年7月",
    tl7Date: "2025年1月",
    tl7Title: "ICBA 咖啡認證",
    tl7Desc: "國際咖啡與飲料服務認證",
    tl7Tag: "2025年1月",
    tl8Date: "2024年12月",
    tl8Title: "NCTE 第四級",
    tl8Desc: "新概念英語測試 - 成績：良好",
    tl8Tag: "2024年12月",
    tl9Date: "2024年7月",
    tl9Title: "杭州培訓計劃",
    tl9Desc: "代表澳門前往杭州兩週。提升技能和拓展社交網絡",
    tl9Tag: "2024年7月",
    medalsTitle: "我的獎牌",
    medal1Title: "🏊 澳門分齡游泳比賽",
    medal1Desc: "🏅 <strong>24面獎牌</strong> · 4金 · 15銀 · 5銅 (2019-2026)",
    medal2Title: "🏆 澳門游泳錦標賽",
    medal2Desc: "🏅 <strong>3面獎牌</strong> · 2銀 · 1銅 (2022-2024)",
    medal3Title: "🏫 學界游泳比賽",
    medal3Desc: "🏅 <strong>11面獎牌</strong> · 1金 · 6銀 · 4銅 (2020-2026)",
    medal4Title: "🏅 個人全能錦標",
    medal4Desc:
      "🏅 <strong>2個獎盃</strong> · 亞軍 (2023年6月) · 第五名 (2022年6月)",
    worksTitle: "我的作品",
    worksSub: "點擊任何影片觀看",
    work1Title: "🎬 校園電視台影片",
    work1Desc: "學校廣播影片製作。為學校社群創作引人入勝的視覺故事。",
    work1Tag1: "影片剪輯",
    work1Tag2: "學校廣播",
    work1Btn: "▶ 觀看影片",
    work2Title: "🛂 青年領保宣傳大使培訓先導計劃",
    work2Desc: "為青年領保宣傳大使培訓先導計劃製作的宣傳影片。",
    work2Tag1: "影片製作",
    work2Tag2: "大使計劃",
    work2Btn: "▶ 觀看影片",
    work3Title: "🏆 第七屆澳門職業英語比賽",
    work3Desc: '"聖五英隊" - 銅獎得獎影片："澳門世遺尋寶"',
    work3Tag1: "英語",
    work3Tag2: "銅獎",
    work3Tag3: "銅獎",
    work3Btn: "▶ 觀看影片",
    work4Title: "📜 歷史專題：舊徑尋商蹤",
    work4Desc: "澳門 heritage 步行導賞，探索數百年商業古道和貿易歷史。",
    work4Tag1: "歷史",
    work4Tag2: "澳門文化遺產",
    work4Btn: "▶ 觀看影片",
    work5Title: "🛡️ 反欺凌專題：錯認",
    work5Desc: "學生影片專題，關注校園欺凌意識和預防。",
    work5Tag1: "反欺凌",
    work5Tag2: "社會意識",
    work5Btn: "▶ 觀看影片",
    work6Title: "🌍 淡水供應",
    work6Desc: "地理專題影片，探索淡水資源和環境相關主題。",
    work6Tag1: "地理",
    work6Tag2: "環境",
    work6Btn: "▶ 觀看影片",
    findTitle: "聯絡我",
    findSub: "讓我們聯繫 — 我很樂意聽到你的消息",
    findEmail: "電子郵件",
    findPhone: "電話",
    findAddress: "地址",
    findAddressText: "澳門筷子基南街407號寶翠花園利星閣13樓H",
    findFormTitle: "發送訊息",
    findInputName: "你的名字",
    findInputEmail: "你的電郵",
    findInputMsg: "你的訊息",
    findSendBtn: "發送訊息",
    socialInsta: "Instagram",
    socialWechat: "微信",
    socialWechatId: "ID: AnnabellaChau1111",
    socialDiscord: "Discord",
    socialDiscordId: "@sleepyfynn"
  }
};

function toggleLanguage() {
  var label = document.getElementById("langLabel");
  if (currentLang === "en") {
    currentLang = "zh";
    label.textContent = "中";
    localStorage.setItem("language", "zh");
  } else {
    currentLang = "en";
    label.textContent = "EN";
    localStorage.setItem("language", "en");
  }
  applyTranslations(currentLang);
}

function applyTranslations(lang) {
  var t = translations[lang];
  if (!t) return;

  document.querySelector(".nav-about").textContent = t.navAbout;
  document.querySelector(".nav-certs").textContent = t.navCerts;
  document.querySelector(".nav-works").textContent = t.navWorks;
  document.querySelector(".nav-findme").textContent = t.navFindme;
  document.getElementById("logoName").textContent = t.logoName;
  document.getElementById("heroBadge").textContent = t.heroBadge;
  document.getElementById("heroName").textContent = t.heroName;
  document.getElementById("heroSubtitle").textContent = t.heroSubtitle;
  document.getElementById("heroDesc").textContent = t.heroDesc;
  document.getElementById("statYears").textContent = t.statYears;
  document.getElementById("statYearsLabel").textContent = t.statYearsLabel;
  document.getElementById("statMedals").textContent = t.statMedals;
  document.getElementById("statMedalsLabel").textContent = t.statMedalsLabel;
  document.getElementById("statGrad").textContent = t.statGrad;
  document.getElementById("statGradLabel").textContent = t.statGradLabel;
  document.getElementById("whoTitle").textContent = t.whoTitle;
  document.getElementById("whoText1").innerHTML = t.whoText1;
  document.getElementById("passionTitle1").textContent = t.passionTitle1;
  document.getElementById("passionDesc1").innerHTML = t.passionDesc1;
  document.getElementById("passionTitle2").textContent = t.passionTitle2;
  document.getElementById("passionDesc2").innerHTML = t.passionDesc2;
  document.getElementById("whoText2").innerHTML = t.whoText2;
  document.getElementById("tag1").innerHTML =
    '<i class="fas fa-school"></i> ' + t.tag1;
  document.getElementById("tag2").innerHTML =
    '<i class="fas fa-calendar"></i> ' + t.tag2;
  document.getElementById("tag3").innerHTML =
    '<i class="fas fa-map-pin"></i> ' + t.tag3;
  document.getElementById("tag4").innerHTML =
    '<i class="fas fa-graduation-cap"></i> ' + t.tag4;
  document.getElementById("tag5").innerHTML =
    '<i class="fas fa-flask"></i> ' + t.tag5;
  document.getElementById("tag6").innerHTML =
    '<i class="fas fa-video"></i> ' + t.tag6;
  document.getElementById("tag7").innerHTML =
    '<i class="fas fa-user-graduate"></i> ' + t.tag7;
  document.getElementById("eduTitle").textContent = t.eduTitle;
  document.getElementById("eduSchool").textContent = t.eduSchool;
  document.getElementById("eduMeta").textContent = t.eduMeta;
  document.getElementById("eduDate").innerHTML =
    '<i class="far fa-calendar-alt"></i> ' + t.eduDate;
  document.getElementById("eduClass").innerHTML =
    '<i class="fas fa-flask"></i> ' + t.eduClass;
  document.getElementById("extraTitle").textContent = t.extraTitle;
  document.getElementById("extra1").textContent = t.extra1;
  document.getElementById("extra1Date").textContent = t.extra1Date;
  document.getElementById("extra1Desc").textContent = t.extra1Desc;
  document.getElementById("extra2").textContent = t.extra2;
  document.getElementById("extra2Date").textContent = t.extra2Date;
  document.getElementById("extra2Desc").textContent = t.extra2Desc;
  document.getElementById("extra3").textContent = t.extra3;
  document.getElementById("extra3Date").textContent = t.extra3Date;
  document.getElementById("extra3Desc").textContent = t.extra3Desc;
  document.getElementById("extra4").textContent = t.extra4;
  document.getElementById("extra4Date").textContent = t.extra4Date;
  document.getElementById("extra4Desc").textContent = t.extra4Desc;
  document.getElementById("skillsTitle").textContent = t.skillsTitle;
  document.getElementById("skillCategory1").textContent = t.skillCategory1;
  document.getElementById("skillCategory2").textContent = t.skillCategory2;
  document.getElementById("skillCategory3").textContent = t.skillCategory3;
  document.getElementById("skill1").textContent = t.skill1;
  document.getElementById("skill1Pct").textContent = t.skill1Pct;
  document.getElementById("skill2").textContent = t.skill2;
  document.getElementById("skill2Pct").textContent = t.skill2Pct;
  document.getElementById("skill3").textContent = t.skill3;
  document.getElementById("skill3Pct").textContent = t.skill3Pct;
  document.getElementById("skill4").textContent = t.skill4;
  document.getElementById("skill4Pct").textContent = t.skill4Pct;
  document.getElementById("skill5").textContent = t.skill5;
  document.getElementById("skill5Pct").textContent = t.skill5Pct;
  document.getElementById("skill6").textContent = t.skill6;
  document.getElementById("skill6Pct").textContent = t.skill6Pct;
  document.getElementById("skill7").textContent = t.skill7;
  document.getElementById("skill7Pct").textContent = t.skill7Pct;
  document.getElementById("skill8").textContent = t.skill8;
  document.getElementById("skill8Pct").textContent = t.skill8Pct;
  document.getElementById("skill9").textContent = t.skill9;
  document.getElementById("skill9Pct").textContent = t.skill9Pct;
  document.getElementById("langTitle").textContent = t.langTitle;
  document.getElementById("lang1").textContent = t.lang1;
  document.getElementById("lang1Level").textContent = t.lang1Level;
  document.getElementById("lang2").textContent = t.lang2;
  document.getElementById("lang2Level").textContent = t.lang2Level;
  document.getElementById("lang3").textContent = t.lang3;
  document.getElementById("lang3Level").textContent = t.lang3Level;
  document.getElementById("hobbyTitle").textContent = t.hobbyTitle;
  document.getElementById("hobby1").textContent = t.hobby1;
  document.getElementById("hobby2").textContent = t.hobby2;
  document.getElementById("hobby3").textContent = t.hobby3;
  document.getElementById("hobby4").textContent = t.hobby4;
  document.getElementById("lifeTitle").textContent = t.lifeTitle;
  document.getElementById("lifeCap1").textContent = t.lifeCap1;
  document.getElementById("lifeCap2").textContent = t.lifeCap2;
  document.getElementById("lifeCap3").textContent = t.lifeCap3;
  document.getElementById("lifeCap4").textContent = t.lifeCap4;
  document.getElementById("certsTitle").textContent = t.certsTitle;
  document.getElementById("certsSub").textContent = t.certsSub;
  document.getElementById("certsSectionTitle").textContent =
    t.certsSectionTitle;
  document.getElementById("cert1Title").textContent = t.cert1Title;
  document.getElementById("cert1Sub").textContent = t.cert1Sub;
  document.getElementById("cert1Badge").textContent = t.cert1Badge;
  document.getElementById("cert1Date").textContent = t.cert1Date;
  document.getElementById("cert1Hint").textContent = t.cert1Hint;
  document.getElementById("cert2Title").textContent = t.cert2Title;
  document.getElementById("cert2Sub").textContent = t.cert2Sub;
  document.getElementById("cert2Badge").textContent = t.cert2Badge;
  document.getElementById("cert2Date").textContent = t.cert2Date;
  document.getElementById("cert2Hint").textContent = t.cert2Hint;
  document.getElementById("cert3Title").textContent = t.cert3Title;
  document.getElementById("cert3Sub").textContent = t.cert3Sub;
  document.getElementById("cert3Badge").textContent = t.cert3Badge;
  document.getElementById("cert3Date").textContent = t.cert3Date;
  document.getElementById("cert3Hint").textContent = t.cert3Hint;
  document.getElementById("cert4Title").textContent = t.cert4Title;
  document.getElementById("cert4Sub").textContent = t.cert4Sub;
  document.getElementById("cert4Badge").textContent = t.cert4Badge;
  document.getElementById("cert4Date").textContent = t.cert4Date;
  document.getElementById("cert4Hint").textContent = t.cert4Hint;
  document.getElementById("cert5Title").textContent = t.cert5Title;
  document.getElementById("cert5Sub").textContent = t.cert5Sub;
  document.getElementById("cert5Badge").textContent = t.cert5Badge;
  document.getElementById("cert5Date").textContent = t.cert5Date;
  document.getElementById("cert5Hint").textContent = t.cert5Hint;
  document.getElementById("cert6Title").textContent = t.cert6Title;
  document.getElementById("cert6Sub").textContent = t.cert6Sub;
  document.getElementById("cert6Badge").textContent = t.cert6Badge;
  document.getElementById("cert6Date").textContent = t.cert6Date;
  document.getElementById("cert6Hint").textContent = t.cert6Hint;
  document.getElementById("cert7Title").textContent = t.cert7Title;
  document.getElementById("cert7Sub").textContent = t.cert7Sub;
  document.getElementById("cert7Badge").textContent = t.cert7Badge;
  document.getElementById("cert7Date").textContent = t.cert7Date;
  document.getElementById("cert7Hint").textContent = t.cert7Hint;
  document.getElementById("cert8Title").textContent = t.cert8Title;
  document.getElementById("cert8Sub").textContent = t.cert8Sub;
  document.getElementById("cert8Badge").textContent = t.cert8Badge;
  document.getElementById("cert8Date").textContent = t.cert8Date;
  document.getElementById("cert8Hint").textContent = t.cert8Hint;
  document.getElementById("planTitle").textContent = t.planTitle;
  document.getElementById("planSub").textContent = t.planSub;
  document.getElementById("planBadge1").textContent = t.planBadge1;
  document.getElementById("plan1Title").textContent = t.plan1Title;
  document.getElementById("plan1Sub").textContent = t.plan1Sub;
  document.getElementById("plan1Badge2").textContent = t.plan1Badge2;
  document.getElementById("plan1Date").textContent = t.plan1Date;
  document.getElementById("plan1Hint").textContent = t.plan1Hint;
  document.getElementById("planBadge2").textContent = t.planBadge2;
  document.getElementById("plan2Title").textContent = t.plan2Title;
  document.getElementById("plan2Sub").textContent = t.plan2Sub;
  document.getElementById("plan2Badge2").textContent = t.plan2Badge2;
  document.getElementById("plan2Date").textContent = t.plan2Date;
  document.getElementById("plan2Hint").textContent = t.plan2Hint;
  document.getElementById("planBadge3").textContent = t.planBadge3;
  document.getElementById("plan3Title").textContent = t.plan3Title;
  document.getElementById("plan3Sub").textContent = t.plan3Sub;
  document.getElementById("plan3Badge2").textContent = t.plan3Badge2;
  document.getElementById("plan3Date").textContent = t.plan3Date;
  document.getElementById("plan3Hint").textContent = t.plan3Hint;
  document.getElementById("timelineTitle").textContent = t.timelineTitle;
  document.getElementById("tl1Date").textContent = t.tl1Date;
  document.getElementById("tl1Title").textContent = t.tl1Title;
  document.getElementById("tl1Desc").textContent = t.tl1Desc;
  document.getElementById("tl1Tag").textContent = t.tl1Tag;
  document.getElementById("tl2Date").textContent = t.tl2Date;
  document.getElementById("tl2Title").textContent = t.tl2Title;
  document.getElementById("tl2Desc").textContent = t.tl2Desc;
  document.getElementById("tl2Tag").textContent = t.tl2Tag;
  document.getElementById("tl3Date").textContent = t.tl3Date;
  document.getElementById("tl3Title").textContent = t.tl3Title;
  document.getElementById("tl3Desc").textContent = t.tl3Desc;
  document.getElementById("tl3Tag").textContent = t.tl3Tag;
  document.getElementById("tl4Date").textContent = t.tl4Date;
  document.getElementById("tl4Title").textContent = t.tl4Title;
  document.getElementById("tl4Desc").textContent = t.tl4Desc;
  document.getElementById("tl4Tag").textContent = t.tl4Tag;
  document.getElementById("tl5Date").textContent = t.tl5Date;
  document.getElementById("tl5Title").textContent = t.tl5Title;
  document.getElementById("tl5Desc").textContent = t.tl5Desc;
  document.getElementById("tl5Tag").textContent = t.tl5Tag;
  document.getElementById("tl6Date").textContent = t.tl6Date;
  document.getElementById("tl6Title").textContent = t.tl6Title;
  document.getElementById("tl6Desc").textContent = t.tl6Desc;
  document.getElementById("tl6Tag").textContent = t.tl6Tag;
  document.getElementById("tl7Date").textContent = t.tl7Date;
  document.getElementById("tl7Title").textContent = t.tl7Title;
  document.getElementById("tl7Desc").textContent = t.tl7Desc;
  document.getElementById("tl7Tag").textContent = t.tl7Tag;
  document.getElementById("tl8Date").textContent = t.tl8Date;
  document.getElementById("tl8Title").textContent = t.tl8Title;
  document.getElementById("tl8Desc").textContent = t.tl8Desc;
  document.getElementById("tl8Tag").textContent = t.tl8Tag;
  document.getElementById("tl9Date").textContent = t.tl9Date;
  document.getElementById("tl9Title").textContent = t.tl9Title;
  document.getElementById("tl9Desc").textContent = t.tl9Desc;
  document.getElementById("tl9Tag").textContent = t.tl9Tag;
  document.getElementById("medalsTitle").textContent = t.medalsTitle;
  document.getElementById("medal1Title").textContent = t.medal1Title;
  document.getElementById("medal1Desc").innerHTML = t.medal1Desc;
  document.getElementById("medal2Title").textContent = t.medal2Title;
  document.getElementById("medal2Desc").innerHTML = t.medal2Desc;
  document.getElementById("medal3Title").textContent = t.medal3Title;
  document.getElementById("medal3Desc").innerHTML = t.medal3Desc;
  document.getElementById("medal4Title").textContent = t.medal4Title;
  document.getElementById("medal4Desc").innerHTML = t.medal4Desc;
  document.getElementById("worksTitle").textContent = t.worksTitle;
  document.getElementById("worksSub").textContent = t.worksSub;
  document.getElementById("work1Title").textContent = t.work1Title;
  document.getElementById("work1Desc").textContent = t.work1Desc;
  document.getElementById("work1Tag1").textContent = t.work1Tag1;
  document.getElementById("work1Tag2").textContent = t.work1Tag2;
  document.getElementById("work1Btn").textContent = t.work1Btn;
  document.getElementById("work2Title").textContent = t.work2Title;
  document.getElementById("work2Desc").textContent = t.work2Desc;
  document.getElementById("work2Tag1").textContent = t.work2Tag1;
  document.getElementById("work2Tag2").textContent = t.work2Tag2;
  document.getElementById("work2Btn").textContent = t.work2Btn;
  document.getElementById("work3Title").textContent = t.work3Title;
  document.getElementById("work3Desc").textContent = t.work3Desc;
  document.getElementById("work3Tag1").textContent = t.work3Tag1;
  document.getElementById("work3Tag2").textContent = t.work3Tag2;
  document.getElementById("work3Tag3").textContent = t.work3Tag3;
  document.getElementById("work3Btn").textContent = t.work3Btn;
  document.getElementById("work4Title").textContent = t.work4Title;
  document.getElementById("work4Desc").textContent = t.work4Desc;
  document.getElementById("work4Tag1").textContent = t.work4Tag1;
  document.getElementById("work4Tag2").textContent = t.work4Tag2;
  document.getElementById("work4Btn").textContent = t.work4Btn;
  document.getElementById("work5Title").textContent = t.work5Title;
  document.getElementById("work5Desc").textContent = t.work5Desc;
  document.getElementById("work5Tag1").textContent = t.work5Tag1;
  document.getElementById("work5Tag2").textContent = t.work5Tag2;
  document.getElementById("work5Btn").textContent = t.work5Btn;
  document.getElementById("work6Title").textContent = t.work6Title;
  document.getElementById("work6Desc").textContent = t.work6Desc;
  document.getElementById("work6Tag1").textContent = t.work6Tag1;
  document.getElementById("work6Tag2").textContent = t.work6Tag2;
  document.getElementById("work6Btn").textContent = t.work6Btn;
  document.getElementById("findTitle").textContent = t.findTitle;
  document.getElementById("findSub").textContent = t.findSub;
  document.getElementById("findEmail").textContent = t.findEmail;
  document.getElementById("findPhone").textContent = t.findPhone;
  document.getElementById("findAddress").textContent = t.findAddress;
  document.getElementById("findAddressText").textContent = t.findAddressText;
  document.getElementById("findFormTitle").textContent = t.findFormTitle;
  document.getElementById("findInputName").placeholder = t.findInputName;
  document.getElementById("findInputEmail").placeholder = t.findInputEmail;
  document.getElementById("findInputMsg").placeholder = t.findInputMsg;
  document.getElementById("findSendBtn").textContent = t.findSendBtn;
  document.getElementById("socialInsta").textContent = t.socialInsta;
  document.getElementById("socialWechat").textContent = t.socialWechat;
  document.getElementById("socialWechatId").textContent = t.socialWechatId;
  document.getElementById("socialDiscord").textContent = t.socialDiscord;
  document.getElementById("socialDiscordId").textContent = t.socialDiscordId;
}

document.addEventListener("DOMContentLoaded", function () {
  var savedLang = localStorage.getItem("language");
  var label = document.getElementById("langLabel");
  if (savedLang === "zh") {
    currentLang = "zh";
    label.textContent = "中";
    applyTranslations("zh");
  } else {
    currentLang = "en";
    label.textContent = "EN";
    applyTranslations("en");
  }
});