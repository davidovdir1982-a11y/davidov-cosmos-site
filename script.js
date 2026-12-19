const translations = {
  en: {
    navVision:"Mission",navPrograms:"Programs",navRoadmap:"Roadmap",navContact:"Contact",
    eyebrow:"INDEPENDENT AEROSPACE INITIATIVE",heroTitle:"FROM ZERO-G<br>TO <em>ORBIT.</em>",
    heroSub:"Exploring new possibilities of flight — from brief moments of weightlessness to the technologies of future space systems.",
    explore:"Explore our focus",missionLink:"Our mission",heroCaption:"THE FIRST STEP — BEYOND THE ORDINARY",scroll:"SCROLL TO EXPLORE",
    indexVision:"MISSION",visionEyebrow:"LOOK BEYOND THE HORIZON",visionTitle:"Great distances<br>begin with a <em>first step.</em>",
    visionBody:"DAVIDOV COSMOS is an emerging aerospace initiative. We are shaping a program for flights in microgravity and exploring the prospects of future aerospace systems.",
    principle:"Bold thinking.<br>Engineering precision.",indexPrograms:"PROGRAMS",programEyebrow:"TWO HORIZONS",
    programTitle:"From the atmosphere<br>to <em>space.</em>",concept:"PROJECT CONCEPT",zeroGTitle:"Flights in<br>weightlessness",
    zeroGBody:"The planned focus is to organize dedicated flights aboard an Il-76 aircraft to create brief periods of weightlessness. The format, safety framework and operational parameters will be defined during program development.",
    zeroGMeta:"IL-76 / PLANNED PROGRAM",longterm:"LONG-TERM VISION",spaceplaneTitle:"Aerospace<br>systems",
    spaceplaneBody:"The long-term ambition is to research and develop a spaceplane concept capable of participating in payload delivery to orbit. This is a forward-looking direction requiring a dedicated engineering, scientific and investment program.",
    spaceplaneMeta:"R&D / LONG-TERM GOAL",quote:"The future is not something we wait for.<br><em>It is something we design.</em>",
    indexRoadmap:"ROADMAP",roadEyebrow:"A PHASED APPROACH",roadTitle:"Ambition requires<br><em>discipline.</em>",
    step1Title:"Program definition",step1Body:"Developing the microgravity flight concept, partnerships, safety requirements and operating model.",step1Tag:"CURRENT PHASE",
    step2Title:"Preparation and execution",step2Body:"Technical and operational preparation, subject to the required approvals and reviews.",step2Tag:"PLANNED",
    step3Title:"Spaceplane research",step3Body:"Assessing technologies, architecture and feasibility for a future orbital mission system.",step3Tag:"LONG-TERM",
    contactTitle:"Let's shape the<br><em>future of flight.</em>",contactBody:"We welcome conversations with partners, engineers, researchers and future project participants.",
    contactButton:"Contact the team",emailNote:"Add a working email address to this button before publishing.",backTop:"BACK TO TOP ↑"
  },
  ru: {
    navVision:"Миссия",navPrograms:"Программы",navRoadmap:"Путь",navContact:"Контакты",
    eyebrow:"НЕЗАВИСИМЫЙ АЭРОКОСМИЧЕСКИЙ ПРОЕКТ",heroTitle:"ОТ НЕВЕСОМОСТИ<br>К <em>ОРБИТЕ.</em>",
    heroSub:"Исследуем новые возможности полёта — от кратких моментов невесомости до технологий будущих космических систем.",
    explore:"Изучить направление",missionLink:"Наша миссия",heroCaption:"ПЕРВЫЙ ШАГ — ВЫШЕ ПРИВЫЧНОГО",scroll:"ЛИСТАЙТЕ ВНИЗ",
    indexVision:"МИССИЯ",visionEyebrow:"СМОТРЕТЬ ДАЛЬШЕ ГОРИЗОНТА",visionTitle:"Большие расстояния<br>начинаются с <em>первого шага.</em>",
    visionBody:"DAVIDOV COSMOS — развивающийся аэрокосмический проект. Мы формируем программу полётов в условиях кратковременной невесомости и исследуем перспективы создания воздушно-космических систем.",
    principle:"Смелость мысли.<br>Точность инженерии.",indexPrograms:"ПРОГРАММЫ",programEyebrow:"ДВА ГОРИЗОНТА",
    programTitle:"От атмосферы<br>к <em>космосу.</em>",concept:"КОНЦЕПЦИЯ ПРОЕКТА",zeroGTitle:"Полёты<br>в невесомости",
    zeroGBody:"Планируемое направление — организация специальных полётов на самолёте Ил‑76 для создания кратковременных периодов невесомости. Формат, безопасность и операционные параметры будут определены в рамках подготовки программы.",
    zeroGMeta:"ИЛ‑76 / ПЛАНИРУЕМАЯ ПРОГРАММА",longterm:"ДОЛГОСРОЧНОЕ ВИДЕНИЕ",spaceplaneTitle:"Воздушно-космические<br>системы",
    spaceplaneBody:"Долгосрочная цель проекта — исследование и разработка концепции космоплана, способного участвовать в выводе полезной нагрузки на орбиту. Это перспективное направление, требующее отдельной инженерной, научной и инвестиционной программы.",
    spaceplaneMeta:"R&D / ДОЛГОСРОЧНАЯ ЦЕЛЬ",quote:"Будущее не ждут.<br><em>Его проектируют.</em>",
    indexRoadmap:"ПУТЬ",roadEyebrow:"ПОЭТАПНОЕ РАЗВИТИЕ",roadTitle:"Амбиция требует<br><em>последовательности.</em>",
    step1Title:"Формирование программы",step1Body:"Проработка концепции полётов в невесомости, партнёрств, требований к безопасности и операционной модели.",step1Tag:"ТЕКУЩИЙ ЭТАП",
    step2Title:"Подготовка и реализация",step2Body:"Техническая и организационная подготовка программы после необходимых согласований и проверок.",step2Tag:"ПЛАН",
    step3Title:"Исследование космоплана",step3Body:"Оценка технологий, архитектуры и реализуемости будущей системы для орбитальных миссий.",step3Tag:"ДОЛГОСРОЧНО",
    contactTitle:"Давайте создавать<br><em>будущее полёта.</em>",contactBody:"Открыты к диалогу с партнёрами, инженерами, исследователями и будущими участниками проекта.",
    contactButton:"Связаться с командой",emailNote:"Перед публикацией добавьте рабочий адрес электронной почты в эту кнопку.",backTop:"НАВЕРХ ↑"
  }
};
let language = "ru";
const toggle = document.getElementById("langToggle");
toggle.addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[language][key]) el.innerHTML = translations[language][key];
  });
  toggle.textContent = language === "ru" ? "EN" : "RU";
});