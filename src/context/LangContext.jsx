import { useEffect, useRef, useState } from "react";
import { LangContext } from "./langContextObject";

const LANG_TRANSITION_MS = 320;
const LANG_SWAP_DELAY_MS = 140;

const translations = {
  en: {
    brand: "Abdulrahman",
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
    viewProjects: "View projects",
    letsTalk: "Let's talk",
    liveDemo: "Live demo",
    emailMe: "Email me",
    name: "Name",
    email: "Email",
    message: "Message",
    sendMessage: "Send message",
    hero: {
      eyebrow: "Frontend Developer",
      title: "Hi, I'm Abdulrahman Al-Qirshawi",
      subtitle: "I build clean, fast, bilingual web experiences.",
      description:
        "A frontend developer focused on React interfaces, product dashboards, polished landing pages, and practical tools that feel smooth from the first click.",
    },
    aboutSection: {
      title: "About",
      body:
        "I focus on building clean, scalable, and user-friendly web interfaces using modern frontend technologies. I enjoy turning ideas into responsive, high-performance digital experiences that are both functional and visually appealing.",
      highlights: ["React-first builds", "Clean, maintainable code", "Performance & accessibility focused"],
    },
    skillsSection: {
      title: "Skills",
      subtitle: "The toolkit I use to shape interactive, maintainable interfaces.",
    },
    projectsSection: {
      title: "Projects",
      subtitle: "Four deployed builds that show product thinking, layout craft, and real workflow coverage.",
    },
    contactSection: {
      title: "Contact",
      subtitle: "Have a project, collaboration, or role in mind? Send a message and I will get back to you.",
      formName: "Your name",
      formEmail: "Your email",
      formMessage: "Tell me about your idea",
    },
    footer: "Built with React, care, and a sharp eye for usable details.",
  },
  ar: {
    brand: "عبدالرحمن",
    home: "الرئيسية",
    about: "عني",
    skills: "المهارات",
    projects: "المشاريع",
    contact: "تواصل",
    viewProjects: "شاهد المشاريع",
    letsTalk: "تواصل معي",
    liveDemo: "المعاينة",
    emailMe: "راسلني",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    sendMessage: "إرسال الرسالة",
    hero: {
      eyebrow: "مطوّر واجهات أمامية",
      title: "مرحباً، أنا عبدالرحمن القرشاوي",
      subtitle: "أبني تجارب ويب نظيفة وسريعة وتدعم العربية والإنجليزية.",
      description:
        "مطوّر واجهات أمامية أركز على واجهات React، لوحات التحكم، صفحات الهبوط المصقولة، والأدوات العملية التي تبدو سلسة من أول نقرة.",
    },
    aboutSection: {
      title: "عني",
      body:
        "أركز على بناء واجهات مستخدم نظيفة وقابلة للتطوير باستخدام أحدث تقنيات الفرونت إند. أستمتع بتحويل الأفكار إلى تجارب رقمية سريعة ومتجاوبة تجمع بين الأداء العالي والتصميم الجذاب.",
      highlights: ["تطوير باستخدام React", "كود منظم وسهل الصيانة", "اهتمام بالأداء وتجربة المستخدم"],
    },
    skillsSection: {
      title: "المهارات",
      subtitle: "الأدوات التي أستخدمها لبناء واجهات تفاعلية سهلة الصيانة.",
    },
    projectsSection: {
      title: "المشاريع",
      subtitle: "أربعة مشاريع منشورة تعرض التفكير المنتج، جودة الواجهة، وتغطية سير العمل الحقيقي.",
    },
    contactSection: {
      title: "تواصل",
      subtitle: "لديك مشروع أو تعاون أو فرصة عمل؟ أرسل رسالة وسأرد عليك.",
      formName: "اسمك",
      formEmail: "بريدك الإلكتروني",
      formMessage: "اكتب تفاصيل فكرتك",
    },
    footer: "بُني باستخدام React واهتمام حقيقي بتفاصيل الاستخدام.",
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");
  const transitionTimeoutRef = useRef(null);
  const swapTimeoutRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    return () => {
      clearTimeout(transitionTimeoutRef.current);
      clearTimeout(swapTimeoutRef.current);
    };
  }, []);

  const toggleLang = () => {
    clearTimeout(transitionTimeoutRef.current);
    clearTimeout(swapTimeoutRef.current);

    document.documentElement.classList.add("lang-changing");

    swapTimeoutRef.current = setTimeout(() => {
      setLang((prev) => (prev === "en" ? "ar" : "en"));
    }, LANG_SWAP_DELAY_MS);

    transitionTimeoutRef.current = setTimeout(() => {
      document.documentElement.classList.remove("lang-changing");
    }, LANG_TRANSITION_MS);
  };

  return (
    <LangContext.Provider value={{ lang, toggleLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}
