import type { Topic, CurriculumNode, StyleGuide } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// TOPIC CATALOG — 12 core topics, every one available at all three levels.
// Add new topics by appending to this array; nothing else changes.
// ─────────────────────────────────────────────────────────────────────────────
export const TOPICS: Topic[] = [
  {
    slug: "truth-and-knowledge",
    title: "Truth & Knowledge",
    domain: "Epistemology",
    shortDescription:
      "What does it mean to know something? How do different traditions define truth — and why does it matter?",
    traditions: ["greek", "jewish", "modern", "analytic"],
    guidingQuestions: [
      { question: "Can we ever be certain of anything?", tradition: "greek" },
      { question: "Is truth something we discover or something we construct?", tradition: "modern" },
      { question: "What is the relationship between Torah study and truth?", tradition: "jewish" },
      { question: "What makes a belief justified rather than merely lucky?", tradition: "analytic" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["language-and-meaning", "god-and-being", "self-and-identity"],
    he: {
      title: "אמת וידע",
      shortDescription: "מה פירושו לדעת דבר מה? כיצד מגדירות מסורות שונות את האמת — ומדוע זה חשוב?",
      guidingQuestions: [
        { question: "האם אפשר להיות בטוח לחלוטין בדבר כלשהו?", tradition: "greek" },
        { question: "האם האמת היא דבר שאנו מגלים, או שאנו יוצרים?", tradition: "modern" },
        { question: "מה הקשר בין לימוד תורה לאמת?", tradition: "jewish" },
        { question: "מה הופך אמונה לידע מוצדק ולא לאמת מקרית?", tradition: "analytic" },
      ],
    },
  },
  {
    slug: "god-and-being",
    title: "God & Being",
    domain: "Metaphysics / Theology",
    shortDescription:
      "Does God exist, and what can we say about the nature of ultimate reality? From Aristotle to Maimonides to Kant.",
    traditions: ["greek", "jewish", "modern", "islamic"],
    guidingQuestions: [
      { question: "What did Aristotle mean by the 'Unmoved Mover'?", tradition: "greek" },
      { question: "Why does Maimonides say we can only describe God by what God is not?", tradition: "jewish" },
      { question: "If God is beyond human knowledge, can religious language be meaningful?", tradition: "modern" },
      { question: "Is Spinoza's God the God of religion or of reason?", tradition: "modern" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["truth-and-knowledge", "time-and-eternity", "language-and-meaning"],
    he: {
      title: "אלוהים והוויה",
      shortDescription: "האם אלוהים קיים, ומה אפשר לומר על טבע המציאות האולטימטיבית? מאריסטו ועד הרמב״ם וקאנט.",
      guidingQuestions: [
        { question: "מה כוונת אריסטו ב׳מניע הראשון שאינו מונע׳?", tradition: "greek" },
        { question: "מדוע אמר הרמב״ם שאפשר לתאר את אלוהים רק בשלילה?", tradition: "jewish" },
        { question: "אם אלוהים מעבר להשגה אנושית, האם שפה דתית יכולה להיות בעלת משמעות?", tradition: "modern" },
        { question: "האם אלוהיו של שפינוזה הוא אלוהי הדת או אלוהי התבונה?", tradition: "modern" },
      ],
    },
  },
  {
    slug: "ethics-and-the-good-life",
    title: "Ethics & The Good Life",
    domain: "Ethics",
    shortDescription:
      "How should we live? Virtue, duty, happiness, commandments — different traditions give radically different answers.",
    traditions: ["greek", "jewish", "modern", "african", "eastern"],
    guidingQuestions: [
      { question: "What is Aristotle's eudaimonia and can we achieve it today?", tradition: "greek" },
      { question: "How does the Musar tradition understand character development?", tradition: "jewish" },
      { question: "Is morality about consequences, duties, or who we are?", tradition: "modern" },
      { question: "What can Ubuntu philosophy teach Western ethics about community?", tradition: "african" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["justice-and-society", "self-and-identity", "community-and-covenant"],
    he: {
      title: "אתיקה וחיים טובים",
      shortDescription: "כיצד ראוי לחיות? מידות, חובה, אושר, מצוות — מסורות שונות מציעות תשובות שונות לחלוטין.",
      guidingQuestions: [
        { question: "מה היא האודמוניה של אריסטו, והאם ניתן להשיגה כיום?", tradition: "greek" },
        { question: "כיצד מבינה תנועת המוסר את פיתוח האופי?", tradition: "jewish" },
        { question: "האם המוסר עוסק בתוצאות, בחובות, או במי שאנחנו?", tradition: "modern" },
        { question: "מה יכולה פילוסופיית האובונטו ללמד את האתיקה המערבית על קהילה?", tradition: "african" },
      ],
    },
  },
  {
    slug: "justice-and-society",
    title: "Justice & Society",
    domain: "Political Philosophy",
    shortDescription:
      "What makes a society just? From Plato's Republic to Torah law to Rawls' veil of ignorance.",
    traditions: ["greek", "jewish", "modern", "other"],
    guidingQuestions: [
      { question: "Is Plato right that justice is harmony — each part doing its proper work?", tradition: "greek" },
      { question: "What does tzedek (justice/righteousness) demand that Western law misses?", tradition: "jewish" },
      { question: "Would you choose your society's rules from behind a veil of ignorance?", tradition: "modern" },
      { question: "Can a just society exist without redistribution?", tradition: "other" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["ethics-and-the-good-life", "community-and-covenant", "free-will-and-determinism"],
    he: {
      title: "צדק וחברה",
      shortDescription: "מה הופך חברה לצודקת? ממדינת אפלטון ועד דיני התורה וצעיף הבערות של רולס.",
      guidingQuestions: [
        { question: "האם צדק הוא הרמוניה — כל חלק ממלא את תפקידו הראוי?", tradition: "greek" },
        { question: "מה דורש הצֶדק (במובן הדתי-מוסרי) שהחוק המערבי מחמיץ?", tradition: "jewish" },
        { question: "האם תבחר את חוקי חברתך מאחורי צעיף הבערות?", tradition: "modern" },
        { question: "האם חברה צודקת יכולה להתקיים ללא חלוקה מחדש של עושר?", tradition: "other" },
      ],
    },
  },
  {
    slug: "self-and-identity",
    title: "Self & Identity",
    domain: "Philosophy of Mind / Existentialism",
    shortDescription:
      "Who am I? The Socratic examined life, the Jewish neshamah, Sartrean freedom, and Buddhist no-self.",
    traditions: ["greek", "jewish", "modern", "eastern", "continental"],
    guidingQuestions: [
      { question: "What did Socrates mean: 'Know thyself'?", tradition: "greek" },
      { question: "If the soul is a divine spark, what does that mean for how we live?", tradition: "jewish" },
      { question: "Can we be authentic in a world shaped by others' expectations?", tradition: "continental" },
      { question: "If there is no fixed self, who is responsible for our actions?", tradition: "eastern" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["ethics-and-the-good-life", "free-will-and-determinism", "death-and-afterlife"],
    he: {
      title: "עצמי וזהות",
      shortDescription: "מי אני? החיים הנחקרים של סוקרטס, הנשמה היהודית, החופש הסרטריאני, ואין-עצמי בבודהיזם.",
      guidingQuestions: [
        { question: "מה כוונת סוקרטס: ׳דע את עצמך׳?", tradition: "greek" },
        { question: "אם הנשמה היא ניצוץ אלוהי, מה משמעות הדבר לאופן שבו אנו חיים?", tradition: "jewish" },
        { question: "האם ניתן להיות אותנטי בעולם המעוצב על ידי ציפיות אחרים?", tradition: "continental" },
        { question: "אם אין עצמי קבוע, מי אחראי למעשינו?", tradition: "eastern" },
      ],
    },
  },
  {
    slug: "language-and-meaning",
    title: "Language & Meaning",
    domain: "Philosophy of Language",
    shortDescription:
      "Does language shape reality or describe it? From the Hebrew concept of lashon to Wittgenstein's language games.",
    traditions: ["jewish", "greek", "analytic", "continental"],
    guidingQuestions: [
      { question: "Is language a prison that limits thought, or a tool that expands it?", tradition: "analytic" },
      { question: "Why does Jewish tradition treat the letters of the Torah as metaphysically significant?", tradition: "jewish" },
      { question: "What is the Logos — word, reason, or the structure of reality?", tradition: "greek" },
      { question: "Can deconstruction reveal hidden assumptions in a text?", tradition: "continental" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["truth-and-knowledge", "god-and-being", "self-and-identity"],
    he: {
      title: "שפה ומשמעות",
      shortDescription: "האם השפה מעצבת את המציאות או מתארת אותה? מהמושג העברי של לשון ועד משחקי השפה של ויטגנשטיין.",
      guidingQuestions: [
        { question: "האם השפה היא כלא המגביל את המחשבה, או כלי המרחיב אותה?", tradition: "analytic" },
        { question: "מדוע מייחסת המסורת היהודית משמעות מטאפיזית לאותיות התורה?", tradition: "jewish" },
        { question: "מהו הלוגוס — מילה, תבונה, או מבנה המציאות?", tradition: "greek" },
        { question: "האם הדקונסטרוקציה יכולה לחשוף הנחות סמויות בטקסט?", tradition: "continental" },
      ],
    },
  },
  {
    slug: "time-and-eternity",
    title: "Time & Eternity",
    domain: "Metaphysics",
    shortDescription:
      "Is time real? Does eternity mean endless time or the absence of time? Heraclitus, the Jewish olam, Augustine, Heidegger.",
    traditions: ["greek", "jewish", "modern", "continental"],
    guidingQuestions: [
      { question: "Can you step into the same river twice?", tradition: "greek" },
      { question: "What is the relationship between Shabbat and eternity?", tradition: "jewish" },
      { question: "Is time a feature of mind or of the world?", tradition: "modern" },
      { question: "How does knowing we will die change how we should live?", tradition: "continental" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["god-and-being", "death-and-afterlife", "self-and-identity"],
    he: {
      title: "זמן ונצח",
      shortDescription: "האם הזמן אמיתי? האם נצח פירושו זמן אין-סופי או היעדר זמן? הרקליטוס, העולם היהודי, אוגוסטינוס, היידגר.",
      guidingQuestions: [
        { question: "האם אפשר לרדת לאותו הנהר פעמיים?", tradition: "greek" },
        { question: "מה הקשר בין השבת לנצחיות?", tradition: "jewish" },
        { question: "האם הזמן מאפיין של התודעה או של העולם?", tradition: "modern" },
        { question: "כיצד משנה הידיעה שנמות את אופן חיינו?", tradition: "continental" },
      ],
    },
  },
  {
    slug: "free-will-and-determinism",
    title: "Free Will & Determinism",
    domain: "Metaphysics / Ethics",
    shortDescription:
      "Are we free? Stoic fate, Jewish free will as a cornerstone of Torah, Spinoza's determinism, contemporary neuroscience.",
    traditions: ["greek", "jewish", "modern", "analytic"],
    guidingQuestions: [
      { question: "If everything is determined by prior causes, can anyone be blameworthy?", tradition: "analytic" },
      { question: "How does the Rambam reconcile God's foreknowledge with human free will?", tradition: "jewish" },
      { question: "Can freedom and determinism both be true at once?", tradition: "modern" },
      { question: "What would it mean if neuroscience proved free will is an illusion?", tradition: "other" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["ethics-and-the-good-life", "self-and-identity", "justice-and-society"],
    he: {
      title: "חופש רצון ודטרמיניזם",
      shortDescription: "האם אנחנו חופשיים? גורל הסטואים, חופש הרצון היהודי כיסוד התורה, הדטרמיניזם של שפינוזה, ונוירולוגיה עכשווית.",
      guidingQuestions: [
        { question: "אם הכל נקבע מראש על ידי גורמים קודמים, האם ניתן להאשים מישהו?", tradition: "analytic" },
        { question: "כיצד פייס הרמב״ם בין ידיעת האל לחופש הרצון האנושי?", tradition: "jewish" },
        { question: "האם חופש ודטרמיניזם יכולים להיות נכונים בו-זמנית?", tradition: "modern" },
        { question: "מה משמעות הדבר אם נוירולוגיה תוכיח שחופש הרצון הוא אשליה?", tradition: "other" },
      ],
    },
  },
  {
    slug: "suffering-and-theodicy",
    title: "Suffering & Theodicy",
    domain: "Philosophy of Religion / Ethics",
    shortDescription:
      "Why do the innocent suffer? Job, Greek tragedy, Camus' absurd, and post-Holocaust theology.",
    traditions: ["jewish", "greek", "modern", "other"],
    guidingQuestions: [
      { question: "What is Job's accusation against God — and is he right?", tradition: "jewish" },
      { question: "Does Greek tragedy offer a kind of wisdom about suffering?", tradition: "greek" },
      { question: "After Auschwitz, can we still speak of God?", tradition: "jewish" },
      { question: "Is Camus right that the only honest response to absurdity is revolt?", tradition: "modern" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["god-and-being", "ethics-and-the-good-life", "death-and-afterlife"],
    he: {
      title: "סבל ותיאודיציה",
      shortDescription: "מדוע הצדיקים סובלים? איוב, הטרגדיה היוונית, האבסורד של קאמי, ותיאולוגיה שלאחר השואה.",
      guidingQuestions: [
        { question: "מה טענתו של איוב כנגד האל — והאם הוא צודק?", tradition: "jewish" },
        { question: "האם הטרגדיה היוונית מציעה סוג של חכמה על הסבל?", tradition: "greek" },
        { question: "לאחר אושוויץ, האם עוד ניתן לדבר על אלוהים?", tradition: "jewish" },
        { question: "האם קאמי צודק כי המרד הוא התגובה היחידה הישרה לאבסורד?", tradition: "modern" },
      ],
    },
  },
  {
    slug: "community-and-covenant",
    title: "Community & Covenant",
    domain: "Political Philosophy / Ethics",
    shortDescription:
      "What binds us together? The Greek polis, the Jewish brit, social contract theory, and communitarian critique.",
    traditions: ["greek", "jewish", "modern", "other"],
    guidingQuestions: [
      { question: "Is Aristotle right that humans are political animals who can only flourish in community?", tradition: "greek" },
      { question: "What is a covenant, and how is it different from a contract?", tradition: "jewish" },
      { question: "Did Hobbes, Locke, or Rousseau get the social contract right?", tradition: "modern" },
      { question: "Can liberal individualism account for the value of community?", tradition: "other" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["justice-and-society", "ethics-and-the-good-life", "self-and-identity"],
    he: {
      title: "קהילה וברית",
      shortDescription: "מה מאחד אותנו? הפוליס היווני, הברית היהודית, תיאוריית החוזה החברתי, והביקורת הקהילתנית.",
      guidingQuestions: [
        { question: "האם אריסטו צודק שבני האדם הם חיות פוליטיות שאינן יכולות לשגשג מחוץ לקהילה?", tradition: "greek" },
        { question: "מהי ברית, וכיצד היא שונה מחוזה?", tradition: "jewish" },
        { question: "מי מהם צדק בעניין החוזה החברתי — הובס, לוק, או רוסו?", tradition: "modern" },
        { question: "האם האינדיווידואליזם הליברלי יכול להסביר את ערך הקהילה?", tradition: "other" },
      ],
    },
  },
  {
    slug: "beauty-and-aesthetics",
    title: "Beauty & Aesthetics",
    domain: "Aesthetics",
    shortDescription:
      "What is beauty? Is it in the eye of the beholder, or in the object itself? Plato's Forms, Kabbalah, and Kant's sublime.",
    traditions: ["greek", "jewish", "modern", "other"],
    guidingQuestions: [
      { question: "Is the beautiful the same as the good?", tradition: "greek" },
      { question: "How does Kabbalistic thought understand beauty (noy) as a divine quality?", tradition: "jewish" },
      { question: "What is the difference between the beautiful and the sublime?", tradition: "modern" },
      { question: "Can art that disturbs us also be beautiful?", tradition: "other" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["god-and-being", "ethics-and-the-good-life", "language-and-meaning"],
    he: {
      title: "יופי ואסתטיקה",
      shortDescription: "מהו יופי? האם הוא נמצא בעיני המתבונן, או בעצם הדבר? צורות אפלטון, קבלה, והנשגב של קאנט.",
      guidingQuestions: [
        { question: "האם היפה זהה לטוב?", tradition: "greek" },
        { question: "כיצד מבינה הקבלה את היופי (נוי) כתכונה אלוהית?", tradition: "jewish" },
        { question: "מה ההבדל בין היפה לנשגב?", tradition: "modern" },
        { question: "האם אמנות שמפריעה לנו יכולה להיות גם יפה?", tradition: "other" },
      ],
    },
  },
  {
    slug: "death-and-afterlife",
    title: "Death & Afterlife",
    domain: "Metaphysics / Existentialism",
    shortDescription:
      "What happens when we die — and does the answer change how we live? Socrates, olam ha-ba, Epicurus, Heidegger.",
    traditions: ["greek", "jewish", "modern", "continental", "eastern"],
    guidingQuestions: [
      { question: "Socrates says death is either dreamless sleep or reunion with the great minds — why isn't that frightening?", tradition: "greek" },
      { question: "What does Jewish tradition actually teach about the afterlife, and why is there no single answer?", tradition: "jewish" },
      { question: "If Epicurus is right that death is nothing to us, does that relieve or disappoint you?", tradition: "greek" },
      { question: "How does Heidegger's concept of Being-toward-death transform authentic living?", tradition: "continental" },
    ],
    levels: ["beginner", "intermediate", "advanced"],
    connectionSlugs: ["self-and-identity", "time-and-eternity", "suffering-and-theodicy"],
    he: {
      title: "מוות ועולם הבא",
      shortDescription: "מה קורה כשאנחנו מתים — והאם התשובה משנה את אופן חיינו? סוקרטס, עולם הבא, אפיקורוס, היידגר.",
      guidingQuestions: [
        { question: "סוקרטס אומר שהמוות הוא שינה עמוקה או מפגש עם גדולי הרוח — מדוע זה לא מפחיד?", tradition: "greek" },
        { question: "מה המסורת היהודית באמת מלמדת על העולם הבא, ומדוע אין תשובה אחת?", tradition: "jewish" },
        { question: "אם אפיקורוס צודק שהמוות אינו עניין לנו — האם זה מנחם או מאכזב?", tradition: "greek" },
        { question: "כיצד משנה מושג ההיות-לקראת-המוות של היידגר את החיים האותנטיים?", tradition: "continental" },
      ],
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CURRICULUM MAP — prerequisite / unlock graph
// ─────────────────────────────────────────────────────────────────────────────
export const CURRICULUM_NODES: CurriculumNode[] = [
  { topicSlug: "truth-and-knowledge", level: "beginner", prerequisites: [], unlocks: ["god-and-being", "language-and-meaning"] },
  { topicSlug: "truth-and-knowledge", level: "intermediate", prerequisites: ["truth-and-knowledge-beginner"], unlocks: ["self-and-identity"] },
  { topicSlug: "truth-and-knowledge", level: "advanced", prerequisites: ["truth-and-knowledge-intermediate"], unlocks: [] },
  { topicSlug: "god-and-being", level: "beginner", prerequisites: [], unlocks: ["suffering-and-theodicy", "time-and-eternity"] },
  { topicSlug: "ethics-and-the-good-life", level: "beginner", prerequisites: [], unlocks: ["justice-and-society", "community-and-covenant"] },
  { topicSlug: "self-and-identity", level: "beginner", prerequisites: [], unlocks: ["free-will-and-determinism", "death-and-afterlife"] },
  { topicSlug: "language-and-meaning", level: "beginner", prerequisites: ["truth-and-knowledge-beginner"], unlocks: [] },
  { topicSlug: "justice-and-society", level: "beginner", prerequisites: ["ethics-and-the-good-life-beginner"], unlocks: ["community-and-covenant"] },
  { topicSlug: "free-will-and-determinism", level: "beginner", prerequisites: [], unlocks: [] },
  { topicSlug: "suffering-and-theodicy", level: "beginner", prerequisites: ["god-and-being-beginner"], unlocks: [] },
  { topicSlug: "community-and-covenant", level: "beginner", prerequisites: ["ethics-and-the-good-life-beginner"], unlocks: [] },
  { topicSlug: "time-and-eternity", level: "beginner", prerequisites: [], unlocks: ["death-and-afterlife"] },
  { topicSlug: "beauty-and-aesthetics", level: "beginner", prerequisites: [], unlocks: [] },
  { topicSlug: "death-and-afterlife", level: "beginner", prerequisites: ["self-and-identity-beginner"], unlocks: [] },
];

// ─────────────────────────────────────────────────────────────────────────────
// UNIFIED TRADITION CONNECTIONS
// These show cross-tradition bridges for the curriculum map page.
// ─────────────────────────────────────────────────────────────────────────────
export const TRADITION_CONNECTIONS = [
  {
    from: "Plato's Form of the Good",
    to: "Maimonides' God as pure intellect",
    topics: ["god-and-being", "truth-and-knowledge"],
    insight: "Both identify ultimate reality with reason itself, not with a personal being who intervenes.",
    he: {
      from: "צורת הטוב של אפלטון",
      to: "אלוהים כשכל טהור אצל הרמב״ם",
      insight: "שניהם מזהים את המציאות האולטימטיבית עם התבונה עצמה, לא עם ישות אישית המתערבת בעולם.",
    },
  },
  {
    from: "Aristotle's eudaimonia",
    to: "Musar's middot (character traits)",
    topics: ["ethics-and-the-good-life"],
    insight: "Both traditions ground ethics in character formation rather than rule-following.",
    he: {
      from: "האוּדַמוֹנִיָּה של אריסטו",
      to: "מידות המוסר היהודי",
      insight: "שתי המסורות מבססות את האתיקה על עיצוב האופי ולא על קיום חוקים.",
    },
  },
  {
    from: "Heraclitean Logos",
    to: "Philo's Divine Word / Kabbalistic Sefirot",
    topics: ["language-and-meaning", "god-and-being"],
    insight: "The Greek logos was consciously reinterpreted in Hellenistic Jewish thought as the first divine emanation.",
    he: {
      from: "הלוגוס ההרקליטי",
      to: "המילה האלוהית של פילון / ספירות הקבלה",
      insight: "הלוגוס היווני פורש מחדש במחשבה היהודית ההלניסטית כאצילות האלוהית הראשונה.",
    },
  },
  {
    from: "Socratic elenchus (cross-examination)",
    to: "Talmudic machloket l'shem shamayim (argument for heaven's sake)",
    topics: ["truth-and-knowledge", "community-and-covenant"],
    insight: "Both traditions treat productive disagreement as the primary vehicle for approaching truth.",
    he: {
      from: "האֶלֶנְכוֹס הסוקרטי (חקירה מוצלבת)",
      to: "מחלוקת לשם שמיים (בתלמוד)",
      insight: "שתי המסורות רואות בוויכוח פורה את הדרך המרכזית להתקרב לאמת.",
    },
  },
  {
    from: "Aristotle's polis",
    to: "Jewish brit (covenant)",
    topics: ["community-and-covenant", "justice-and-society"],
    insight: "Both see political belonging not as optional but as constitutive of full humanity.",
    he: {
      from: "הפוֹלִיס של אריסטו",
      to: "הברית היהודית",
      insight: "שניהם רואים בשייכות פוליטית-קהילתית לא אפשרות אלא תנאי הכרחי לאנושיות מלאה.",
    },
  },
  {
    from: "Stoic amor fati (love of fate)",
    to: "Jewish bitachon (trust in God)",
    topics: ["free-will-and-determinism"],
    insight: "Both counsel acceptance of what cannot be changed while insisting on moral agency in what can.",
    he: {
      from: "אמוֹר פָאטִי הסטואי (אהבת הגורל)",
      to: "בִּטָּחוֹן יהודי",
      insight: "שניהם ממליצים לקבל את מה שאי-אפשר לשנות, תוך עמידה על אחריות מוסרית במה שניתן.",
    },
  },
  {
    from: "Plato's Phaedo on the soul's immortality",
    to: "Olam Ha-Ba and the resurrection debates",
    topics: ["death-and-afterlife", "self-and-identity"],
    insight: "Greek and Jewish thought converge on survival of the soul but diverge sharply on what that survival means.",
    he: {
      from: "פָּאִידוֹן של אפלטון על אלמוות הנפש",
      to: "עולם הבא ודיוני התחייה",
      insight: "המחשבה היוונית והיהודית מתכנסות על שרידת הנשמה אך נחלקות על פשרה.",
    },
  },
  {
    from: "Kant's categorical imperative",
    to: "The Golden Rule (Hillel's formulation)",
    topics: ["ethics-and-the-good-life", "community-and-covenant"],
    insight: "Hillel's negative formulation ('Do not do to others…') and Kant's universalizability test reach similar territory through radically different methods.",
    he: {
      from: "הציווי הקטגורי של קאנט",
      to: "כלל הזהב (נוסח הלל)",
      insight: "נוסחו השלילי של הלל ('מה ששנוא עליך…') ומבחן ההכללה של קאנט מגיעים לאותו תחום בדרכים שונות לחלוטין.",
    },
  },
  {
    from: "Sartrean radical freedom",
    to: "Hasidic avodah (service through every act)",
    topics: ["self-and-identity", "ethics-and-the-good-life"],
    insight: "Both reject passive existence: for Sartre we are condemned to choose; for Hasidism, every moment is an opportunity for divine service.",
    he: {
      from: "חופש הרצון הרדיקלי של סארטר",
      to: "עבודת ה׳ החסידית (עבודה בכל מעשה)",
      insight: "שניהם דוחים קיום פסיבי: לסארטר אנו מחויבים לבחור; לחסידות, כל רגע הוא הזדמנות לעבודת ה׳.",
    },
  },
  {
    from: "Camus' absurd revolt",
    to: "Job's refusal to offer false comfort",
    topics: ["suffering-and-theodicy"],
    insight: "Job and Camus share the refusal to accept dishonest consolation — both insist on the legitimacy of protest.",
    he: {
      from: "מרד האבסורד של קאמי",
      to: "סירובו של איוב לנחמה כוזבת",
      insight: "איוב וקאמי חולקים את הסירוב לנחמה בלתי-כנה — שניהם עומדים על לגיטימיות המחאה.",
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT STYLE GUIDE
// ─────────────────────────────────────────────────────────────────────────────
export const STYLE_GUIDE: StyleGuide = {
  principles: [
    {
      title: "Fidelity before accessibility",
      description:
        "Never simplify a thinker's view to the point of distortion. It is better to say 'this is complex' than to give a misleading summary. Beginners deserve honest philosophy, not philosophy-shaped content.",
    },
    {
      title: "Questions over conclusions",
      description:
        "Lead with the question, not the answer. The lesson should feel like an invitation into an ongoing conversation, not a lecture that closes debate.",
    },
    {
      title: "Show the conversation, not just the content",
      description:
        "Whenever possible, present two thinkers in dialogue. Philosophy lives in disagreement. Show what Maimonides would say to Aristotle, or how Wittgenstein would respond to Plato.",
    },
    {
      title: "Respect original language",
      description:
        "Key terms in Greek (eudaimonia, logos, aletheia), Hebrew (emet, nefesh, tzedek, brit), Arabic (kalam), or German (Dasein, Weltanschauung) should be introduced with their original form and explained without being replaced by an inadequate English word.",
    },
    {
      title: "Traditions are not monoliths",
      description:
        "Never write 'Judaism teaches…' or 'Greek philosophy holds…' as if there is a single voice. Name the specific thinker, school, period, or text.",
    },
    {
      title: "Disagreement is honorable",
      description:
        "When presenting a view you or the student might disagree with, treat it with full steel-man care. The goal is comprehension before evaluation.",
    },
  ],
  terminologyRules: [
    {
      rule: "Introduce non-English terms with pronunciation and literal meaning on first use.",
      example: "Eudaimonia (yoo-dye-MOH-nee-ah) — literally 'good spirit' but usually translated as 'flourishing' or 'happiness'.",
    },
    {
      rule: "Avoid 'ancient' as a pejorative; use 'early' or the specific period.",
      example: "Write 'fifth-century BCE Athens' not 'ancient Greeks'.",
    },
    {
      rule: "Cite primary sources by title, section, and standard reference where possible.",
      example: "Aristotle, Nicomachean Ethics I.7, 1098a16.",
    },
    {
      rule: "Use 'thinker' or 'philosopher' rather than gendered or vague terms.",
      example: "Write 'Simone de Beauvoir argues…' not 'the female philosopher argues…'",
    },
    {
      rule: "When a concept has competing translations, give the range.",
      example: "Tzedek is translated as 'justice,' 'righteousness,' and 'charity' — the ambiguity is philosophically significant.",
    },
  ],
  viewpointPolicy:
    "This curriculum presents philosophical positions fairly and rigorously. Where a position has been subject to serious critique (e.g., Aristotle on natural slavery, some traditional gender categories), the critique is part of the lesson. No tradition is exempt from internal or external criticism. At the same time, no tradition is dismissed. The teacher's job is to hold both fidelity to the thinker and honesty about consequences.",
  levelGuidelines: {
    beginner:
      "Use concrete examples and thought experiments first. Introduce technical vocabulary sparingly — no more than 5 new terms per lesson. Readings should be short (under 500 words) and in translation. Discussion prompts should be answerable from lived experience before being pushed to abstraction.",
    intermediate:
      "Assign primary texts in full (200–1000 words). Students can handle multiple positions in tension. Introduce scholarly secondary sources as brief summaries. Discussion should require students to construct and defend an argument, not just share a reaction.",
    advanced:
      "Assign full primary texts and at least one scholarly article. Expect students to identify internal tensions in the primary text. Discussion should involve rigorous argumentative exchange. Essays and position papers are appropriate assessments.",
  },
};

// Helper: get topic by slug
export function getTopicBySlug(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

// Helper: get topics by tradition
export function getTopicsByTradition(tradition: string): Topic[] {
  return TOPICS.filter((t) => t.traditions.includes(tradition as never));
}

// Helper: get topics by domain
export function getTopicsByDomain(domain: string): Topic[] {
  return TOPICS.filter((t) => t.domain === domain);
}

// Helper: get prev/next lesson in curriculum sequence
// Order: for each topic (in TOPICS order), beginner → intermediate → advanced
const LEVEL_ORDER = ["beginner", "intermediate", "advanced"] as const;
type LessonRef = { slug: string; level: "beginner" | "intermediate" | "advanced"; title: string };

function buildSequence(): LessonRef[] {
  const seq: LessonRef[] = [];
  for (const topic of TOPICS) {
    for (const lv of LEVEL_ORDER) {
      if (topic.levels.includes(lv)) {
        seq.push({ slug: topic.slug, level: lv, title: topic.title });
      }
    }
  }
  return seq;
}

export function getAdjacentLessons(slug: string, level: string): {
  prev: LessonRef | null;
  next: LessonRef | null;
} {
  const seq = buildSequence();
  const idx = seq.findIndex((l) => l.slug === slug && l.level === level);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? seq[idx - 1] : null,
    next: idx < seq.length - 1 ? seq[idx + 1] : null,
  };
}
