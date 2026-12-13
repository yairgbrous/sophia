import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "language-and-meaning-beginner",
  topicSlug: "language-and-meaning",
  level: "beginner",
  title: "What Does Language Do?",
  subtitle: "Words, worlds, and the Hebrew concept of lashon",
  traditions: ["jewish", "greek", "analytic"],
  estimatedMinutes: 50,

  learningGoals: [
    "Understand the Greek concept of Logos and its philosophical significance.",
    "Explain why Jewish tradition treats the letters of Torah as metaphysically significant.",
    "Distinguish descriptive, performative, and world-creating uses of language.",
    "Identify the main philosophical theories of meaning.",
  ],

  keyConcepts: [
    {
      term: "Logos (Λόγος)",
      tradition: "greek",
      definition: "Greek for 'word,' 'reason,' 'account,' or 'structure.' For Heraclitus, the Logos is the rational structure underlying all things. For Plato and the Stoics, it is divine reason. For Philo of Alexandria, it bridges Greek and Jewish thought as the divine intermediary.",
      sourceText: "Heraclitus, Fragment 1; John 1:1",
    },
    {
      term: "Lashon (לָשׁוֹן)",
      tradition: "jewish",
      definition: "Hebrew for 'tongue/language.' Jewish tradition treats language as fundamentally creative: God created the world through speech (Genesis 1 — 'And God said…'). Human language shares in this creative power. The prohibition on lashon ha-ra (harmful speech) reflects the view that words have real, lasting effects.",
    },
    {
      term: "Speech Act Theory",
      tradition: "analytic",
      definition: "J.L. Austin's (1962) observation that language is not merely descriptive. 'Performative' utterances *do* things: 'I promise,' 'I declare you married,' 'I apologize' do not describe a state of affairs but create one.",
      sourceText: "J.L. Austin, How to Do Things with Words (1962)",
    },
    {
      term: "Meaning as Use (Wittgenstein)",
      tradition: "analytic",
      definition: "Wittgenstein's later view: the meaning of a word is not some mental object it refers to but how the word is used in a practice. 'The meaning of a word is its use in the language.' Language is embedded in forms of life.",
      sourceText: "Ludwig Wittgenstein, Philosophical Investigations §43",
    },
  ],

  narrative: `
## Does Language Shape the World — or Describe It?

There are two extreme answers to this question, and the truth is somewhere in between.

**Extreme 1 — Language describes reality**: Words are labels we attach to things that already exist. The word "tree" refers to trees; trees would exist whether or not we had the word.

**Extreme 2 — Language creates reality**: Things only exist for us because we have words for them. Without the word "time," we couldn't experience duration at all.

Neither extreme is right. But exploring the tension between them reveals something profound about how language, thought, and reality are related.

---

## The Greek Logos: Word as Reason

The Greek word *logos* is impossible to translate with a single English word. It means: word, speech, account, reason, ratio, structure.

Heraclitus (6th century BCE) opened his work: "Although this Logos is forever, humans prove unable to understand it." The Logos here is the rational structure of reality — the deep pattern that makes the world intelligible.

For the Stoics, the Logos was the divine principle pervading all things — reason made cosmic. For Philo of Alexandria (a Jewish philosopher writing in Greek, contemporary with Jesus), the Logos became the divine intermediary between the infinite God and the finite world — a bridge between Greek and Jewish thought.

The opening of the Gospel of John echoes this: "In the beginning was the Logos, and the Logos was with God, and the Logos was God."

The Greek tradition thus raises the question: is language just human convention, or is there a rational structure to reality that language can, at its best, reflect?

---

## Hebrew: God Speaks the World Into Being

Genesis 1 is a linguistic creation account. God does not physically form the world — God **speaks** it:

"And God said, 'Let there be light' — and there was light."

Ten times in Genesis 1, the phrase "And God said" appears. The world is created through divine speech. Language is not a system invented to describe a pre-existing world — language is the medium through which the world comes into being.

Jewish tradition takes this seriously. The Hebrew letters are not arbitrary symbols — they are metaphysical building blocks. The Kabbalistic tradition of Sefer Yetzirah (Book of Formation) teaches that God created the world through the 22 Hebrew letters.

This generates a distinctive ethical stance toward language. Words have weight. Speaking ill of another person — *lashon ha-ra* (evil tongue) — is not just rude; it damages the fabric of reality by misrepresenting what God has created. The Chofetz Chaim (Rabbi Israel Meir Kagan, 1838–1933) wrote an entire code of laws governing speech, treating harmful speech as one of the gravest transgressions.

---

## Austin: Words That Do Things

J.L. Austin (1911–1960) changed how philosophers think about language with a simple observation: **not all language is description**.

When I say "I promise to be there," I am not describing a promise — I am *making* one. When a judge says "I sentence you to five years," the sentence exists because those words were spoken in that context. These are **performative utterances**: they do not describe a state of affairs but create one.

Austin's insight: a huge amount of language is performative — commands, promises, apologies, declarations, greetings, warnings. The philosophical tradition had focused almost entirely on descriptive (or "constative") uses of language and missed this.

This has an interesting resonance with Jewish prayer: a blessing (*bracha*) is not primarily an expression of gratitude — it is a performative act that acknowledges and in some sense constitutes the sacred quality of an object or moment.

---

## Wittgenstein: Meaning Is Use

The later Wittgenstein had a simple-sounding but profound claim: **the meaning of a word is its use in the language**.

Don't ask "what does this word refer to?" Ask: "how is this word used? In what contexts? By whom? For what purposes?"

This seems deflationary — it makes meaning sound like a social habit. But Wittgenstein's point is deeper: **language is not a private inner process but a public practice**. I cannot give a word meaning privately — meaning only exists within shared practices (language games) embedded in forms of life.

This challenges both extreme views: language neither merely describes a pre-given world nor creates one ex nihilo. Language *structures* our engagement with the world — but only within practices we share with others.

---

## A Question to Carry

Does the language you speak shape what you can experience? Do speakers of Hebrew, with its gendered nouns and its dense etymological connections, experience the world differently from speakers of English? This is the **Sapir-Whorf hypothesis** — linguistic relativity. The evidence is mixed, but the question is profound.

And deeper still: if God created the world through speech, and human language participates in that creative power — what are we doing when we speak? Creating, describing, or both?
`,

  discussionPrompts: [
    "If God created the world through speech (Genesis 1), does that make language more important than objects? Can words create reality?",
    "Austin says 'I promise' does not describe a promise but makes one. Can you think of other performative utterances? What makes them work?",
    "Wittgenstein says meaning is use. If a word is used differently in different communities, does it have different meanings? Or is there a 'real' meaning underneath the uses?",
    "The Jewish prohibition on lashon ha-ra (harmful speech) treats words as genuinely damaging. Do you agree that speech can damage in a way that is not just about hurt feelings?",
    "The Greek Logos is the rational structure of reality. The Hebrew Creator speaks the world into being. Are these the same idea in different clothes — or genuinely different views about language?",
  ],

  readings: [
    {
      author: "Genesis",
      title: "Genesis 1:1–2:3 (Creation through Speech)",
      excerpt: "The first creation account — pay attention to the structure of 'And God said' and what it implies about language.",
      note: "Count how many times 'And God said' appears. What is the structural relationship between speech and creation?",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "J.L. Austin",
      title: "How to Do Things with Words, Lectures 1–2",
      excerpt: "1962. The discovery of performative utterances.",
      note: "Before reading, write three sentences that 'do' something rather than describe something. After reading, check whether Austin would classify them as performatives.",
      tradition: "analytic",
      difficulty: "beginner",
    },
    {
      author: "Ludwig Wittgenstein",
      title: "Philosophical Investigations §§1–43",
      excerpt: "1953. The language games and meaning-as-use sections.",
      note: "Wittgenstein writes in short numbered paragraphs — read them slowly. The shopping example (§1) sets up the whole argument.",
      tradition: "analytic",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: 'If you had to live for one year without using the word \"I,\" what would change?'",
      prompt: "Discuss briefly — then point out that some languages have many different first-person pronouns for different social contexts (Japanese), and others have almost none. Use this to open the question: does language shape who we are?",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "The Greek Logos: word as cosmic structure", points: ["Heraclitus: Logos as the rational pattern of reality.", "Plato and the Stoics.", "Philo's bridge between Greek and Jewish thought."], durationMinutes: 15 },
      { heading: "Hebrew lashon: language as creation and ethics", points: ["Genesis 1: creation through speech.", "The Kabbalistic letters.", "Lashon ha-ra: speech as moral act."], durationMinutes: 15 },
      { heading: "Austin and Wittgenstein", points: ["Performative utterances.", "Meaning as use.", "Language games and forms of life."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Genesis 1 on God's creative speech vs. Austin on performative utterances.",
      passage: "GENESIS 1:3: 'And God said, Let there be light — and there was light.' AUSTIN (1962): 'I do not "describe" or "report" or "state" or "explain" something when I say "I promise." I make a promise … [Performatives] are not true or false but happy or unhappy.'",
      source: "Genesis 1; Austin, How to Do Things with Words",
      readingQuestions: ["Does Austin's theory of performatives make divine creative speech seem less mysterious — or more?", "If 'I promise' creates an obligation, what does 'Let there be light' create?", "What would it mean for a human being to have speech that is creative in the way divine speech is creative?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: construct a list of ten performative utterances from your own life. Classify each by what it creates (obligation, permission, fact, relationship).", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: Does the language you speak shape what you think? Can you think in a language you don't speak?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Greek Logos and Jewish divine speech.",
      connections: [
        { from: "Heraclitean Logos (rational structure of reality)", to: "God's speech in Genesis 1", link: "Philo of Alexandria explicitly identified the Logos with the first creation of God — the blueprint through which the world was made. This synthesis shaped both Christian theology and Jewish philosophy for centuries." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to opening — what would change without the word 'I'?",
      exitTicket: "In one sentence: 'Language is primarily ___' (descriptive / performative / creative / a form of life — or your own answer).",
      durationMinutes: 5,
    },
  },
};

export default lesson;
