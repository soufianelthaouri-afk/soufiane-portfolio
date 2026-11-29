
const translations = {
    en: {
        home: "Home",
        about: "About",
        services: "Services",
        portfolio: "Portfolio",
        contact: "Contact",

        heroSubtitle: "VIDEO EDITOR & ADVERTISING DESIGNER",
        heroTitle: "Bringing Brands To Life Through Video.",
        heroDescription: "I create powerful video edits and creative advertisements that make brands stand out and connect with their audience.",
        viewWork: "View My Work",
        contactMe: "Contact Me",

        servicesTitle: "My Services",
        projectsTitle: "My Portfolio",
        contactTitle: "Let's Work Together"
    },

    es: {
        home: "Inicio",
        about: "Sobre mí",
        services: "Servicios",
        portfolio: "Portafolio",
        contact: "Contacto",

        heroSubtitle: "EDITOR DE VÍDEO Y DISEÑADOR PUBLICITARIO",
        heroTitle: "Dando vida a las marcas a través del vídeo.",
        heroDescription: "Creo vídeos impactantes y anuncios creativos que hacen destacar a las marcas y conectar con su público.",
        viewWork: "Ver mis trabajos",
        contactMe: "Contáctame",

        servicesTitle: "Mis servicios",
        projectsTitle: "Mi portafolio",
        contactTitle: "Trabajemos juntos"
    },

    ar: {
        home: "الرئيسية",
        about: "من أنا",
        services: "خدماتي",
        portfolio: "أعمالي",
        contact: "اتصل بي",

        heroSubtitle: "مونتير فيديوهات ومصمم إعلانات",
        heroTitle: "نمنح العلامات التجارية الحياة من خلال الفيديو.",
        heroDescription: "أصمم فيديوهات إبداعية وإعلانات احترافية تساعد العلامات التجارية على التميز والتواصل مع جمهورها.",
        viewWork: "شاهد أعمالي",
        contactMe: "تواصل معي",

        servicesTitle: "خدماتي",
        projectsTitle: "معرض أعمالي",
        contactTitle: "لنعمل معاً"
    }
};


// LANGUAGE SWITCHER

function changeLanguage(language) {
    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (selectedLanguage[key]) {
            element.textContent = selectedLanguage[key];
        }
    });
}


// CONNECT LANGUAGE SELECT

const languageSwitcher = document.getElementById("languageSwitcher");

if (languageSwitcher) {
    languageSwitcher.addEventListener("change", function () {
        changeLanguage(this.value);
    });
}


// REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
});


// DEFAULT LANGUAGE

changeLanguage("en");
