"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";

export type Locale = "en" | "he";
export type Theme = "dark" | "light";

// ─── Full translation object ──────────────────────────────────────────────────
const T = {
  en: {
    locale: "en" as Locale,
    dir: "ltr" as "ltr" | "rtl",

    nav: {
      learn: "Learn",
      curriculum: "Curriculum",
      topics: "Topics",
      siteName: "Sophia",
    },

    home: {
      badge: "Jewish · Greek · Modern · and all world philosophy",
      headline1: "The examined life,",
      headline2: "beautifully guided.",
      sub: "Sophia is a philosophy curriculum that lets you learn deeply and teach clearly — across Jewish, Greek, modern, and world traditions, at every level from first encounter to seminar.",
      ctaLearn: "Start Learning",
      ctaCurriculum: "See Curriculum",
      statsTopics: "Topics",
      statsLevels: "Levels each",
      statsTraditions: "Traditions",
      statsDual: "Dual mode",
      learnModeTitle: "Learn Mode",
      learnModeDesc: "Read the narrative lesson, explore key concepts, absorb primary texts, and reflect on discussion prompts — all at your own pace.",
      teachModeTitle: "Teach Mode",
      teachModeDesc: "Switch any lesson into a full teaching blueprint — opening hook, lecture outline, text encounter, discussion activities, cross-tradition bridges, and exit ticket.",
      traditionsHeading: "Three Central Traditions",
      traditionsSubtext: "Plus Islamic, Eastern, African, Continental, Analytic, and more — not as separate tracks but in continuous dialogue.",
      connectionLabel: "Curriculum Connection",
      featuredHeading: "Featured Topics",
      featuredSubtext: "Each available at Beginner, Intermediate, and Advanced levels",
      featuredViewAll: "View all",
      footerQuote: '"Accept the truth from wherever it comes." — Maimonides',
      footerSub: "Sophia — Philosophy Curriculum · Built to learn and teach",
    },

    traditions: {
      jewish: {
        name: "Jewish Philosophy",
        range: "Biblical — Present",
        description: "From Philo of Alexandria to Maimonides, Spinoza, Buber, Levinas — a tradition rooted in sacred text and relentless commentary.",
      },
      greek: {
        name: "Greek Philosophy",
        range: "Pre-Socratic — Neoplatonism",
        description: "From Heraclitus' fire to Plato's Forms and Aristotle's systematic reason — the founding vocabulary of Western thought.",
      },
      modern: {
        name: "Modern & Contemporary",
        range: "17th century — Present",
        description: "Descartes' radical doubt, Kant's Copernican revolution, existentialism, analytic philosophy, and beyond.",
      },
    },

    catalog: {
      heading: "Course Catalog",
      subtext: "topics · 3 levels each · all traditions",
      searchPlaceholder: "Search topics, domains, descriptions…",
      filterLevel: "Level:",
      filterTradition: "Tradition:",
      filterDomain: "Domain:",
      all: "All",
      allTraditions: "All traditions",
      allDomains: "All domains",
      showing: "Showing",
      of: "of",
      topicsLabel: "topics",
      noResults: "No topics found",
      noResultsSub: "Try adjusting your filters or search term",
    },

    topics: {
      heading: "Topic Browser",
      subtext: "Browse all philosophy topics by domain — with guiding questions",
      guidingQuestions: "Guiding Questions",
    },

    curriculum: {
      heading: "Unified Curriculum",
      subtext: "How Jewish, Greek, and modern philosophy speak to each other — across all",
      topicsLabel: "topics",
      bridgesHeading: "Cross-Tradition Bridges",
      bridgesSub: "These are the structural connections that run through the entire curriculum. Each bridge is explored in depth in the relevant lessons.",
      domainsHeading: "Topics by Domain",
      domainsSub: "Click any topic to start at the Beginner level.",
      styleHeading: "Content Style Guide",
      styleSub: "Principles and conventions for writing and extending lessons.",
      levelGuidelinesHeading: "Level Guidelines",
      viewpointHeading: "Viewpoint Policy",
    },

    lesson: {
      learnBanner: "You are in Learn Mode — read, reflect, and explore.",
      teachBanner: "You are in Teach Mode — a complete blueprint to guide others through this lesson.",
      learn: "Learn",
      teach: "Teach",
      min: "min",
      classMin: "min class",
      learningGoals: "Learning Goals",
      keyConcepts: "Key Concepts",
      clickToExpand: "— click to expand",
      theLesson: "The Lesson",
      discussion: "Discussion Prompts",
      readings: "Recommended Readings",
      blueprint: "Teaching Blueprint — ",
      sessionFlow: "Session Flow",
      goalTrack: "Lesson Goals — Track Progress",
      openingHook: "Opening Hook",
      promptLabel: "Prompt to deliver:",
      textEncounter: "Text Encounter — Close Reading",
      readingQs: "Reading questions:",
      discussionActs: "Discussion Activities",
      crossBridge: "Cross-Tradition Bridge",
      closingSynth: "Closing Synthesis",
      exitTicket: "Exit Ticket:",
      readingsAssign: "Readings to Assign",
      pair: "👥 Pair",
      smallGroup: "👥 Small group",
      fullClass: "🗣 Full class",
      breadcrumbPhilosophy: "Philosophy",
      levelSwitcher: "Level:",
      backCatalog: "Catalog",
      comingSoonTitle: "Coming Soon",
      comingSoonText: "This lesson is being written. The full content for",
      comingSoonLevel: "at the",
      comingSoonLevel2: "level will be available soon.",
      tryLevel: "Try the",
      tryLevelSuffix: "version",
      backLabel: "Back to catalog",
      totalTime: "minutes total",
      activities: "discussion activities",
      segments: "lecture segments",
      // Interactive elements
      traditionMap: "Traditions at a Glance",
      traditionMapSub: "— how each tradition contributes to this lesson",
      crossBridgeLearn: "Cross-Tradition Connection",
      noConceptsForTrad: "No concepts for this tradition in this lesson.",
      prevLesson: "Previous",
      nextLesson: "Next",
      backToTop: "Back to top",
      lessonOf: "of",
      flashcardsBtn: "Flashcards",
      printBtn: "Print",
      translating: "Translating lesson…",
      translatingNote: "Saved — won't load again",
      flashcardBack: "Back to lesson",
      flashcardTap: "tap or press Space to flip",
      flashcardFlip: "Flip",
      flashcardHint: "← → navigate · Space flip",
      flashcardLoading: "Loading cards…",
      flashcardEmpty: "No flashcards found",
    },

    continueLearn: "Continue Learning",
    lessonsRead_one: "lesson read",
    lessonsRead_other: "lessons read",

    levels: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },

    tradLabels: {
      jewish: "Jewish",
      greek: "Greek",
      modern: "Modern",
      analytic: "Analytic",
      continental: "Continental",
      eastern: "Eastern",
      islamic: "Islamic",
      african: "African",
      other: "Other",
    },

    domains: {
      "Epistemology": "Epistemology",
      "Metaphysics / Theology": "Metaphysics / Theology",
      "Ethics": "Ethics",
      "Political Philosophy": "Political Philosophy",
      "Philosophy of Mind / Existentialism": "Philosophy of Mind / Existentialism",
      "Philosophy of Language": "Philosophy of Language",
      "Metaphysics": "Metaphysics",
      "Metaphysics / Ethics": "Metaphysics / Ethics",
      "Philosophy of Religion / Ethics": "Philosophy of Religion / Ethics",
      "Political Philosophy / Ethics": "Political Philosophy / Ethics",
      "Aesthetics": "Aesthetics",
      "Metaphysics / Existentialism": "Metaphysics / Existentialism",
    } as Record<string, string>,
  },

  he: {
    locale: "he" as Locale,
    dir: "rtl" as "ltr" | "rtl",

    nav: {
      learn: "לימוד",
      curriculum: "תכנית לימודים",
      topics: "נושאים",
      siteName: "סופיה",
    },

    home: {
      badge: "יהודי · יווני · מודרני · ופילוסופיה עולמית",
      headline1: "החיים הנחקרים —",
      headline2: "הדרכה מאירה ועמוקה.",
      sub: "סופיה היא תכנית לימוד פילוסופיה המאפשרת ללמוד לעומק ולהורות בבהירות — ממסורות יהודיות, יווניות, מודרניות ועולמיות, בכל הרמות מהפגישה הראשונה ועד לסמינר מחקרי.",
      ctaLearn: "פתח בלימוד",
      ctaCurriculum: "צפה בתכנית",
      statsTopics: "נושאים",
      statsLevels: "רמות לנושא",
      statsTraditions: "מסורות",
      statsDual: "שתי צורות שימוש",
      learnModeTitle: "מצב לימוד",
      learnModeDesc: "קרא את השיעור הנרטיבי, חקור מושגים מרכזיים, הכר טקסטים ראשוניים, ושקול שאלות לדיון — לפי קצב אישי.",
      teachModeTitle: "מצב הוראה",
      teachModeDesc: "הפוך כל שיעור לתכנית הוראה שלמה — פתיחה, מתווה הרצאה, מפגש עם הטקסט, פעילויות דיון, גשרים בין מסורות, ומטלת יציאה.",
      traditionsHeading: "שלוש מסורות מרכזיות",
      traditionsSubtext: "בנוסף לפילוסופיה אסלאמית, מזרחית, אפריקנית, קונטיננטלית, אנליטית ועוד — לא כמסלולים נפרדים אלא בדיאלוג מתמיד.",
      connectionLabel: "חיבור תכנייתי",
      featuredHeading: "נושאים נבחרים",
      featuredSubtext: "כל אחד זמין ברמת מתחיל, בינוני ומתקדם",
      featuredViewAll: "כל הנושאים",
      footerQuote: '"קבל את האמת ממי שאמרהּ" — הרמב״ם',
      footerSub: "סופיה — תכנית לימוד פילוסופיה · נבנה ללימוד ולהוראה",
    },

    traditions: {
      jewish: {
        name: "פילוסופיה יהודית",
        range: "מקראי — ימינו",
        description: "מפילון האלכסנדרוני ועד הרמב\"ם, שפינוזה, בובר, לוינס — מסורת שמקורה בטקסט הקדוש ובפרשנות בלתי פוסקת.",
      },
      greek: {
        name: "פילוסופיה יוונית",
        range: "פרה-סוקרטים — ניאו-אפלטוניזם",
        description: "מאש הרקליטוס ועד לצורות האפלטוניות ולשיטתיות של אריסטו — אוצר המילים המכונן של המחשבה המערבית.",
      },
      modern: {
        name: "מודרנית ועכשווית",
        range: "המאה השבע-עשרה — ימינו",
        description: "הספק הרדיקלי של דקארט, המהפכה הקופרניקאית של קאנט, אקזיסטנציאליזם, פילוסופיה אנליטית ועוד.",
      },
    },

    catalog: {
      heading: "קטלוג קורסים",
      subtext: "נושאים · 3 רמות לכל נושא · כל המסורות",
      searchPlaceholder: "חפש נושאים, תחומים, תיאורים…",
      filterLevel: "רמה:",
      filterTradition: "מסורת:",
      filterDomain: "תחום:",
      all: "הכל",
      allTraditions: "כל המסורות",
      allDomains: "כל התחומים",
      showing: "מציג",
      of: "מתוך",
      topicsLabel: "נושאים",
      noResults: "לא נמצאו נושאים",
      noResultsSub: "נסה לשנות את הסינון או מונח החיפוש",
    },

    topics: {
      heading: "דפדפן נושאים",
      subtext: "עיין בכל נושאי הפילוסופיה לפי תחום — עם שאלות מנחות",
      guidingQuestions: "שאלות מנחות",
    },

    curriculum: {
      heading: "תכנית לימודים מאוחדת",
      subtext: "כיצד הפילוסופיה היהודית, היוונית והמודרנית מדברות זו עם זו — בכל",
      topicsLabel: "הנושאים",
      bridgesHeading: "גשרים בין מסורות",
      bridgesSub: "אלו הם הקשרים המבניים העוברים בכל התכנית. כל גשר נחקר לעומק בשיעורים הרלוונטיים.",
      domainsHeading: "נושאים לפי תחום",
      domainsSub: "לחץ על כל נושא להתחיל ברמת מתחיל.",
      styleHeading: "מדריך סגנון תוכן",
      styleSub: "עקרונות וכללים לכתיבה והרחבה של שיעורים.",
      levelGuidelinesHeading: "הנחיות לפי רמה",
      viewpointHeading: "מדיניות נקודות מבט",
    },

    lesson: {
      learnBanner: "אתה במצב לימוד — קרא, חשוב, חקור.",
      teachBanner: "אתה במצב הוראה — תכנית שלמה להנחיית אחרים בשיעור זה.",
      learn: "לימוד",
      teach: "הוראה",
      min: "דקות",
      classMin: "דקות שיעור",
      learningGoals: "מטרות הלימוד",
      keyConcepts: "מושגים מרכזיים",
      clickToExpand: "— לחץ להרחבה",
      theLesson: "השיעור",
      discussion: "שאלות לדיון",
      readings: "קריאה מומלצת",
      blueprint: "תכנית שיעור — ",
      sessionFlow: "מהלך השיעור",
      goalTrack: "מטרות השיעור — מעקב התקדמות",
      openingHook: "פתיחה",
      promptLabel: "שאלה להצגה:",
      textEncounter: "מפגש עם הטקסט — קריאה צמודה",
      readingQs: "שאלות על הטקסט:",
      discussionActs: "פעילויות דיון",
      crossBridge: "גשר בין מסורות",
      closingSynth: "סיכום",
      exitTicket: "מטלת יציאה:",
      readingsAssign: "קריאות להטלה",
      pair: "👥 זוגות",
      smallGroup: "👥 קבוצות קטנות",
      fullClass: "🗣 כיתה מלאה",
      breadcrumbPhilosophy: "פילוסופיה",
      levelSwitcher: "רמה:",
      backCatalog: "קטלוג",
      comingSoonTitle: "בקרוב",
      comingSoonText: "שיעור זה נמצא בכתיבה. התוכן המלא עבור",
      comingSoonLevel: "ברמת",
      comingSoonLevel2: "יהיה זמין בקרוב.",
      tryLevel: "נסה את גרסת",
      tryLevelSuffix: "",
      backLabel: "חזרה לקטלוג",
      totalTime: "דקות סה\"כ",
      activities: "פעילויות דיון",
      segments: "חלקי הרצאה",
      // Interactive elements
      traditionMap: "מסורות במבט אחד",
      traditionMapSub: "— כיצד כל מסורת תורמת לשיעור זה",
      crossBridgeLearn: "חיבור בין מסורות",
      noConceptsForTrad: "אין מושגים למסורת זו בשיעור.",
      prevLesson: "הקודם",
      nextLesson: "הבא",
      backToTop: "חזרה לראש",
      lessonOf: "מתוך",
      flashcardsBtn: "כרטיסיות",
      printBtn: "הדפסה",
      translating: "מתרגם את השיעור…",
      translatingNote: "נשמר — לא יידרש שוב",
      flashcardBack: "חזרה לשיעור",
      flashcardTap: "לחץ או הקש Space להפיכה",
      flashcardFlip: "הפוך",
      flashcardHint: "← → ניווט · Space הפוך",
      flashcardLoading: "טוען כרטיסיות…",
      flashcardEmpty: "לא נמצאו כרטיסיות",
    },

    continueLearn: "המשך לימוד",
    lessonsRead_one: "שיעור נלמד",
    lessonsRead_other: "שיעורים נלמדו",

    levels: {
      beginner: "מתחיל",
      intermediate: "בינוני",
      advanced: "מתקדם",
    },

    tradLabels: {
      jewish: "יהודי",
      greek: "יווני",
      modern: "מודרני",
      analytic: "אנליטי",
      continental: "קונטיננטלי",
      eastern: "מזרחי",
      islamic: "אסלאמי",
      african: "אפריקני",
      other: "אחר",
    },

    domains: {
      "Epistemology": "תורת הידיעה",
      "Metaphysics / Theology": "מטאפיזיקה / תיאולוגיה",
      "Ethics": "אתיקה",
      "Political Philosophy": "פילוסופיה פוליטית",
      "Philosophy of Mind / Existentialism": "פילוסופיה של הנפש / אקזיסטנציאליזם",
      "Philosophy of Language": "פילוסופיה של השפה",
      "Metaphysics": "מטאפיזיקה",
      "Metaphysics / Ethics": "מטאפיזיקה / אתיקה",
      "Philosophy of Religion / Ethics": "פילוסופיה של הדת / אתיקה",
      "Political Philosophy / Ethics": "פילוסופיה פוליטית / אתיקה",
      "Aesthetics": "אסתטיקה",
      "Metaphysics / Existentialism": "מטאפיזיקה / אקזיסטנציאליזם",
    } as Record<string, string>,
  },
};

export type Translations = typeof T.en;

// ─── Context ──────────────────────────────────────────────────────────────────
interface AppCtx {
  locale: Locale;
  theme: Theme;
  t: Translations;
  setLocale: (l: Locale) => void;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const Ctx = createContext<AppCtx>({
  locale: "en",
  theme: "dark",
  t: T.en,
  setLocale: () => {},
  setTheme: () => {},
  toggleTheme: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<Theme>("dark");

  // Hydrate from localStorage
  useEffect(() => {
    const savedLocale = (localStorage.getItem("sophia_locale") as Locale) || "en";
    const savedTheme = (localStorage.getItem("sophia_theme") as Theme) || "dark";
    setLocaleState(savedLocale);
    setThemeState(savedTheme);
    applyToDOM(savedLocale, savedTheme);
  }, []);

  const applyToDOM = (l: Locale, th: Theme) => {
    const html = document.documentElement;
    html.dir = l === "he" ? "rtl" : "ltr";
    html.lang = l;
    html.setAttribute("data-theme", th);
  };

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("sophia_locale", l);
    applyToDOM(l, theme);
  }, [theme]);

  const setTheme = useCallback((th: Theme) => {
    setThemeState(th);
    localStorage.setItem("sophia_theme", th);
    applyToDOM(locale, th);
  }, [locale]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <Ctx.Provider value={{ locale, theme, t: T[locale], setLocale, setTheme, toggleTheme }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);
export const useT = () => useContext(Ctx).t;
