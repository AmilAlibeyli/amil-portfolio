const menuToggle = document.querySelector("#menu-toggle");
const navbar = document.querySelector("#navbar");

// Menyunu açıb-bağlamaq
menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Menyu linkinə basdıqda menyunu bağlamaq
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});



// =========================
// EMAILJS CONTACT FORM
// =========================

// EmailJS başladılması
emailjs.init({
    publicKey: "KY8pxu4HJw4oBtwcb",
});

// Contact form
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const templateParams = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        subject: document.querySelector("#subject").value,
        message: document.querySelector("#message").value,
    };

    emailjs.send(
        "AmilAli1998",
        "template_bh5x29f",
        templateParams
    )
        .then(function () {
            contactForm.reset();

            document.querySelector("#success-modal")
                .classList.add("active");
            contactForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS Error:", error);
            alert("Message could not be sent. Please try again.");
        })
        .finally(function () {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        });
});


// SUCCESS MODAL CLOSE

const successModal = document.querySelector("#success-modal");
const closeModal = document.querySelector("#close-modal");

closeModal.addEventListener("click", () => {
    successModal.classList.remove("active");
});

// Modal xaricinə kliklədikdə bağlamaq
successModal.addEventListener("click", (event) => {
    if (event.target === successModal) {
        successModal.classList.remove("active");
    }
});



// =========================
// LANGUAGE SWITCHER
// =========================


const translations = {
    az: {
        // Hero
        heroSubtitle: "Salam, mən",
        heroRole: "Frontend Developer",
        heroDescription: "Müasir, responsive və istifadəçi dostu veb-saytlar hazırlayıram.",
        heroProjects: "Layihələrim",
        heroContact: "Mənimlə əlaqə",

        // Navigation
        navHome: "Ana səhifə",
        navAbout: "Haqqımda",
        navSkills: "Bacarıqlar",
        navProjects: "Layihələr",
        navExperience: "Təcrübə",
        navContact: "Əlaqə",

        // About
        aboutSubtitle: "Məni daha yaxından tanı",
        aboutTitle: "Haqqımda",
        aboutHeading: "Mən Amil, Frontend Developerəm.",
        aboutText1: "Müasir, responsive və istifadəçi dostu veb-saytlar yaratmağa böyük marağım var. Yeni texnologiyalar öyrənmək və proqramlaşdırma bacarıqlarımı inkişaf etdirməkdən zövq alıram.",
        aboutText2: "Hazırda HTML, CSS və JavaScript üzərində çalışıram. Məqsədim peşəkar Frontend Developer olmaqdır.",
        aboutDetail1Title: "Hazırda öyrənirəm",
        aboutDetail1Text: "HTML, CSS, JavaScript",
        aboutDetail2Title: "İxtisaslaşma sahəm",
        aboutDetail2Text: "Frontend Development",
        aboutDetail3Title: "Gələcək hədəfim",
        aboutDetail3Text: "React və real layihələr",

        // Skills
        skillsSubtitle: "Biliklərim",
        skillsTitle: "Bacarıqlarım",
        skillHtml: "Semantik struktur və veb əlçatanlığı",
        skillMarkup: "İşarələmə dili",
        skillCss: "Responsive dizayn və Flexbox",
        skillStyling: "Stilləşdirmə",
        skillJs: "DOM manipulyasiyası və əsas məntiq",
        skillProgramming: "Proqramlaşdırma",
        skillGit: "Versiya nəzarəti və layihə idarəetməsi",
        skillVersion: "Versiya nəzarəti",

        // Projects
        projectsSubtitle: "Son işlərim",
        projectsTitle: "Layihələrim",
        projectMedical: "Tibbi xidmətləri və məlumatları təqdim edən müasir tibb mərkəzi veb-saytı.",
        projectBarber: "Xidmətləri nümayiş etdirən və peşəkar onlayn görünüş yaradan bərbərxana veb-saytı.",
        projectFitness: "İdman, məşq və sağlam həyat tərzinə yönəlmiş veb-sayt dizaynı.",
        liveDemo: "Canlı baxış →",

        // Experience
        experienceSubtitle: "İnkişaf yolum",
        experienceTitle: "Təcrübəm",
        experienceDate: "Şəxsi inkişaf",
        experienceRole: "Frontend Developer",
        experienceCompany: "Müstəqil öyrənmə və praktika",
        experienceDescription: "Müstəqil öyrənmə və praktiki veb-sayt layihələri vasitəsilə frontend bacarıqlarımı inkişaf etdirirəm. HTML5 və CSS3 istifadə edərək responsive interfeyslər hazırlayıram.",
        experienceTag: "Responsive dizayn",

        // Contact
        contactSubtitle: "Əlaqə saxla",
        contactTitle: "Mənimlə əlaqə",
        contactHeading: "Birlikdə işləyək",
        contactDescription: "Layihəniz var və ya əməkdaşlıq imkanlarını müzakirə etmək istəyirsiniz? Mənimlə əlaqə saxlamaqdan çəkinməyin.",
        emailLabel: "E-poçt",
        formName: "Adınız",
        formEmail: "E-poçtunuz",
        formSubject: "Mövzu",
        formMessage: "Mesaj",
        placeholderName: "Adınızı daxil edin",
        placeholderEmail: "E-poçtunuzu daxil edin",
        placeholderSubject: "Mövzunu daxil edin",
        placeholderMessage: "Mesajınızı yazın...",
        sendMessage: "Mesaj göndər",

        footerDescription: "Müasir və responsive veb təcrübələri yaradıram.",
        footerQuickLinks: "Sürətli keçidlər",
        footerFollow: "Məni izləyin",

        // Success Modal
        modalTitle: "Mesaj uğurla göndərildi!",
        modalDescription: "Mənimlə əlaqə saxladığınız üçün təşəkkür edirəm. Ən qısa zamanda sizə cavab verəcəyəm.",
        modalClose: "Bağla",
        downloadCV: "CV-ni yüklə (PDF)",
        phoneLabel: "Telefon",
        backToTop: "Yuxarı qayıt",
        changeTheme: "Mövzunu dəyiş",
        openMenu: "Naviqasiya menyusunu aç",
    },

    en: {
        // Hero
        heroSubtitle: "Hello, I'm",
        heroRole: "Frontend Developer",
        heroDescription: "I build modern, responsive and user-friendly websites.",
        heroProjects: "View Projects",
        heroContact: "Contact Me",

        // Navigation
        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navExperience: "Experience",
        navContact: "Contact",
        backToTop: "Back to top",
        changeTheme: "Change theme",
        openMenu: "Open navigation menu",



        // About
        aboutSubtitle: "Get To Know Me",
        aboutTitle: "About Me",
        aboutHeading: "I'm Amil, a Frontend Developer.",
        aboutText1: "I am passionate about creating modern, responsive and user-friendly websites. I enjoy learning new technologies and improving my development skills.",
        aboutText2: "Currently, I am focusing on HTML, CSS and JavaScript, with the goal of becoming a professional Frontend Developer.",
        aboutDetail1Title: "Currently Learning",
        aboutDetail1Text: "HTML, CSS, JavaScript",
        aboutDetail2Title: "My Focus",
        aboutDetail2Text: "Frontend Development",
        aboutDetail3Title: "Future Goal",
        aboutDetail3Text: "React & Real-World Projects",

        // Skills
        skillsSubtitle: "What I Know",
        skillsTitle: "My Skills",
        skillHtml: "Semantic Structure & Web Accessibility",
        skillMarkup: "Markup",
        skillCss: "Responsive Design & Flexbox",
        skillStyling: "Styling",
        skillJs: "DOM Manipulation & Basic Logic",
        skillProgramming: "Programming",
        skillGit: "Version Control & Project Management",
        skillVersion: "Version Control",

        // Projects
        projectsSubtitle: "My Recent Work",
        projectsTitle: "My Projects",
        projectMedical: "A modern website design for a medical center, presenting healthcare services and information.",
        projectBarber: "A stylish website for a barbershop, showcasing services and creating a professional online presence.",
        projectFitness: "A fitness-focused website design for sports, training and a healthy lifestyle.",
        liveDemo: "Live Demo →",

        // Experience
        experienceSubtitle: "My Journey",
        experienceTitle: "My Experience",
        experienceDate: "Personal Development",
        experienceRole: "Frontend Developer",
        experienceCompany: "Independent Learning & Practice",
        experienceDescription: "Developing frontend skills through independent learning and practical website projects. Building responsive interfaces using HTML5 and CSS3.",
        experienceTag: "Responsive Design",

        // Contact
        contactSubtitle: "Get In Touch",
        contactTitle: "Contact Me",
        contactHeading: "Let's Work Together",
        contactDescription: "Have a project in mind or want to discuss an opportunity? Feel free to contact me.",
        emailLabel: "Email",
        formName: "Your Name",
        formEmail: "Your Email",
        formSubject: "Subject",
        formMessage: "Message",
        placeholderName: "Enter your name",
        placeholderEmail: "Enter your email",
        placeholderSubject: "Enter subject",
        placeholderMessage: "Write your message...",
        sendMessage: "Send Message",

        // Footer
        footerDescription: "Building modern and responsive web experiences.",
        footerQuickLinks: "Quick Links",
        footerFollow: "Follow Me",

        // Success Modal
        modalTitle: "Message Sent Successfully!",
        modalDescription: "Thank you for contacting me. I will get back to you as soon as possible.",
        modalClose: "Close",
        downloadCV: "Download CV (PDF)",
        phoneLabel: "Phone",
    }


};

const seoTranslations = {
    az: {
        title: "Amil Əlibəyli | Frontend Developer",
        description: "Amil Əlibəylinin şəxsi portfolio saytı. Müasir, responsive və istifadəçi dostu veb-saytlar hazırlayıram.",
        ogTitle: "Amil Əlibəyli | Frontend Developer",
        ogDescription: "Frontend Developer kimi hazırladığım layihələr və bacarıqlarımla tanış olun."
    },

    en: {
        title: "Amil Alibeyli | Frontend Developer",
        description: "Personal portfolio of Amil Alibeyli. I build modern, responsive and user-friendly websites.",
        ogTitle: "Amil Alibeyli | Frontend Developer",
        ogDescription: "Explore my projects and skills as a Frontend Developer."
    }
};


// =========================
// CHANGE LANGUAGE
// =========================

const langButtons = document.querySelectorAll(".lang-btn");


function changeLanguage(lang) {

    // Səhifədəki mətnləri dəyişmək
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");

        if (translations[lang] && translations[lang][key] !== undefined) {
            element.textContent = translations[lang][key];
        }
    });

    // Input və textarea placeholder-lərini dəyişmək
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[lang] && translations[lang][key] !== undefined) {
            element.placeholder = translations[lang][key];
        }
    });

    // ARIA label-ləri tərcümə etmək
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.getAttribute("data-i18n-aria-label");

        if (translations[lang] && translations[lang][key] !== undefined) {
            element.setAttribute("aria-label", translations[lang][key]);
        }
    });

    // Aktiv dil düyməsini dəyişmək
    langButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.getAttribute("data-lang") === lang
        );
    });

    // HTML dilini dəyişmək
    document.documentElement.lang = lang;

    // SEO məlumatlarını dəyişmək
    document.title = seoTranslations[lang].title;

    document.querySelector('meta[name="description"]')
        .setAttribute("content", seoTranslations[lang].description);

    document.querySelector('meta[property="og:title"]')
        .setAttribute("content", seoTranslations[lang].ogTitle);

    document.querySelector('meta[property="og:description"]')
        .setAttribute("content", seoTranslations[lang].ogDescription);

    document.querySelector('meta[name="twitter:title"]')
        .setAttribute("content", seoTranslations[lang].ogTitle);

    document.querySelector('meta[name="twitter:description"]')
        .setAttribute("content", seoTranslations[lang].ogDescription);

    // Seçilmiş dili yadda saxla
    localStorage.setItem("preferredLanguage", lang);
}


// Dil düymələrinə klik hadisəsi
langButtons.forEach((button) => {
    button.addEventListener("click", () => {
        changeLanguage(button.getAttribute("data-lang"));
    });
});

// Sayt ilk açıldıqda Azərbaycan dili aktiv olsun
const savedLanguage = localStorage.getItem("preferredLanguage") || "az";
changeLanguage(savedLanguage);


// =========================
// DARK / LIGHT MODE
// =========================

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector("span");

// Tema dəyişdirmə funksiyası
function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    themeIcon.textContent = theme === "dark" ? "☀" : "☾";

    localStorage.setItem("theme", theme);
}

// Yadda saxlanmış temanı əldə et
const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

// Düyməyə klik etdikdə temanı dəyiş
themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    setTheme(currentTheme === "dark" ? "light" : "dark");
});

// =========================
// SCROLL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".section-header, .about-content, .skills-content, .projects-content, .experience-content, .contact-content"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});



// Back To Top Button

const backToTop = document.querySelector("#back-to-top");

// Səhifə aşağı sürüşdürüldükdə düyməni göstər
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

// Düyməyə klik etdikdə yuxarı qayıt
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});