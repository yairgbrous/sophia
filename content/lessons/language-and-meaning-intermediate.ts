import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "language-and-meaning-intermediate",
  topicSlug: "language-and-meaning",
  level: "intermediate",
  title: "Reference, Truth, and the Limits of Language",
  subtitle: "Frege, Russell, and the problem of meaningful nonsense",
  traditions: ["analytic", "jewish", "modern"],
  estimatedMinutes: 68,

  learningGoals: [
    "Distinguish Frege's sense (Sinn) and reference (Bedeutung) and explain the puzzle of identity statements.",
    "Explain Russell's theory of descriptions and how it dissolves paradoxes of non-existence.",
    "Analyze Wittgenstein's picture theory and his later rejection of it.",
    "Engage with the Jewish tradition of Talmudic interpretation as a theory of textual meaning.",
    "Assess what, if anything, is 'outside' language.",
  ],

  keyConcepts: [
    {
      term: "Sense and Reference (Sinn/Bedeutung)",
      tradition: "analytic",
      definition: "Frege's (1892) distinction: the reference (Bedeutung) of a term is what it picks out in the world; the sense (Sinn) is the mode of presentation — how it picks it out. 'The Morning Star' and 'The Evening Star' have the same reference (Venus) but different senses. This explains why 'The Morning Star is the Evening Star' is informative, while 'Venus is Venus' is not.",
      sourceText: "Gottlob Frege, 'On Sense and Reference' (1892)",
    },
    {
      term: "Theory of Descriptions (Russell)",
      tradition: "analytic",
      definition: "Bertrand Russell's (1905) analysis: definite descriptions ('the King of France') are not names but quantified expressions. 'The present King of France is bald' means: 'There exists one and only one present King of France, and he is bald.' Since there is no King of France, the sentence is false — not meaningless.",
      sourceText: "Bertrand Russell, 'On Denoting' (1905)",
    },
    {
      term: "Picture Theory of Language",
      tradition: "analytic",
      definition: "Wittgenstein's (1921) early view: a proposition is a logical picture of a possible fact. Language and reality share logical form. What can be shown (the structure of propositions) cannot be said — 'whereof one cannot speak, thereof one must be silent.'",
      sourceText: "Ludwig Wittgenstein, Tractatus Logico-Philosophicus (1921)",
    },
    {
      term: "Midrash (מִדְרָשׁ)",
      tradition: "jewish",
      definition: "Rabbinic interpretive practice: active, creative reading of Torah that generates new meanings through close attention to the text's words, letters, and structure. The Talmudic hermeneutic holds that the Torah's text is inexhaustible — every word, even every letter, has multiple legitimate meanings.",
    },
    {
      term: "Underdetermination",
      tradition: "analytic",
      definition: "W.V.O. Quine's (1960) argument that translation is radically indeterminate: no fact about linguistic behavior fixes a unique translation between languages. What a word means is never uniquely determined by the evidence.",
      sourceText: "W.V.O. Quine, Word and Object (1960)",
    },
  ],

  narrative: `
## The Puzzle of Meaning

Consider this sentence: "The Morning Star is the Evening Star."

This discovery — made by ancient astronomers — was genuinely informative. It told us something we didn't know. And yet both "Morning Star" and "Evening Star" refer to the same thing: the planet Venus.

If meaning is just reference, this sentence should be as trivial as "Venus is Venus." But it isn't.

Gottlob Frege noticed this puzzle in 1892 and introduced a distinction that became foundational for analytic philosophy.

---

## Frege: Sense and Reference

Frege distinguished two aspects of a name or expression:

**Reference** (*Bedeutung*): the object the expression picks out in the world. "The Morning Star" and "The Evening Star" have the same reference — Venus.

**Sense** (*Sinn*): the *mode of presentation* — how the expression picks out its reference. "The Morning Star" means something like "the star-like object visible in the east at dawn." "The Evening Star" means "the star-like object visible in the west at dusk." These are different modes of presentation of the same object.

The sense of an expression determines its reference — but different senses can determine the same reference. This explains why "The Morning Star is the Evening Star" is informative: it tells us that two different modes of presentation pick out the same object.

The puzzle of meaning is a puzzle about sense: what determines the sense of an expression? And what happens when an expression has sense but no reference — like "the present King of France"?

---

## Russell: Solving the King of France

Bertrand Russell's (1872–1970) "On Denoting" (1905) is called by many philosophers the greatest paper in analytic philosophy.

The problem: "The present King of France is bald." France is a republic; there is no King of France. Is this sentence true, false, or meaningless?

Frege said: it has sense but no reference — it is neither true nor false (truth-value gap). Russell disagreed and offered a logical analysis:

The sentence really says: *There exists exactly one present King of France, and that individual is bald.*

Since there is no King of France, the existential claim is false — and so the whole sentence is false. No truth-value gap needed. The description "the King of France" is not a genuine name but a *disguised description* that can be analyzed away.

This technique — analyzing away apparent reference failures — became a cornerstone of analytic philosophy. Many philosophical puzzles (the problem of non-existence, the problem of propositional attitudes) can be dissolved by Russell's method.

---

## Wittgenstein's Early View: Language as Picture

In the *Tractatus Logico-Philosophicus* (1921), Wittgenstein proposed a theory of how language relates to reality.

A proposition is a **logical picture** of a possible fact. Just as a picture can represent a battle by having its elements correspond to the battle's elements, a proposition represents a fact by having its logical structure correspond to the structure of a possible fact.

The limits of language are the limits of the world: "The limits of my language mean the limits of my world."

And the most important things — ethics, aesthetics, the meaning of life, the existence of God — cannot be said in this language. They *show* themselves but cannot be stated. Hence the famous concluding remark: "Whereof one cannot speak, thereof one must be silent."

---

## Rabbinic Hermeneutics: Inexhaustible Text

The Jewish tradition takes a strikingly different approach to language and meaning.

The Talmud does not operate on the assumption that a text has a single correct meaning to be recovered by logical analysis. Instead, it practices *midrash* — an active, creative reading that generates multiple meanings from a single text, often through close attention to seemingly incidental features: a repeated word, an unusual spelling, a verse out of context.

The underlying assumption: **the Torah's meaning is inexhaustible**. Not because the text is vague, but because it is infinitely rich — authored by an infinite mind, responsive to every human situation.

The Talmudic principle: "These and these are the words of the living God" (*elu v'elu divrei Elohim chayim*) — both Beit Shammai and Beit Hillel, whose legal opinions conflict, speak truth. Disagreement is not failure but richness.

This is philosophically radical. It is not relativism (not all interpretations are equal; some are ruled out by the text). But it is anti-univocal: **there is no single correct interpretation**. The text has depth that no single reading exhausts.

---

## Quine: The Indeterminacy of Translation

W.V.O. Quine (1908–2000) challenged the entire project of a theory of meaning from outside:

Imagine a linguist encountering an entirely unknown language. A rabbit runs by; the native speaker says "Gavagai." The linguist translates: "rabbit."

But is this right? "Gavagai" might mean: "rabbit," "undetached rabbit parts," "rabbit-stage," "rabbithood instantiated here." All of these are consistent with every possible behavioral evidence. There is no fact of the matter about which is the correct translation.

Quine's argument is not just about exotic cases. It applies to meaning within our own language. What a word means is never uniquely determined by behavior — it is always underdetermined by the evidence.

This is a profound challenge to any theory of meaning that seeks to anchor words to things. Perhaps language is a web of mutual definition — not a set of labels for pre-given objects.

---

## The Silence Problem

The *Tractatus* says: about ethics, aesthetics, and God, one must be silent.

Maimonides says: about God's essence, one can only speak negatively.

Both suggest that the most important things exceed the grasp of ordinary language. But the Jewish tradition, through midrash, also insists that the Torah — which speaks of God, ethics, creation — is inexhaustibly rich and demands endless interpretation.

Is the inexhaustible text a way of filling the silence with sanctioned language? Or is midrash itself a form of silence — an acknowledgment that the text always says more than any single reading captures?
`,

  discussionPrompts: [
    "Frege's sense/reference distinction: Can you think of two different expressions that have the same reference but different senses in everyday life? In religion?",
    "Russell's King of France: Does his analysis feel like a philosophical solution — or a clever trick that evades the real puzzle? What was the real puzzle?",
    "Wittgenstein says about ethics and God, one must be silent. But he wrote the *Tractatus*, which is full of statements about these topics. Is this self-defeating?",
    "The Talmud says 'both are the words of the living God' about contradictory opinions. Is this a philosophical position about truth — or a social policy about coexistence?",
    "Quine says translation is radically indeterminate. If that's true, can we ever be confident we understand a text from another culture — or another century?",
  ],

  readings: [
    {
      author: "Gottlob Frege",
      title: "'On Sense and Reference' (1892)",
      excerpt: "In Translations from the Philosophical Writings of Gottlob Frege, tr. Geach and Black.",
      note: "The puzzle of identity statements is in the first two pages. Work through it carefully before reading Frege's solution.",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Bertrand Russell",
      title: "'On Denoting' (1905)",
      excerpt: "Mind 14:56. The theory of descriptions.",
      note: "'On Denoting' begins with one of the most quoted opening sentences in philosophy. Identify the three puzzles Russell wants to solve — then assess whether his theory actually solves them.",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Ludwig Wittgenstein",
      title: "Tractatus Logico-Philosophicus §§4.001–4.026 and §7",
      excerpt: "1921. The picture theory and the final proposition.",
      note: "Read these sections only — they contain the core theory and the famous conclusion. What does Wittgenstein mean by 'show' vs. 'say'?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Talmud Bavli",
      title: "Eruvin 13b — 'Elu v'elu' (These and these are words of the living God)",
      excerpt: "The passage on why both Beit Shammai and Beit Hillel speak truth despite disagreeing.",
      note: "Compare the Talmudic approach to disagreement with Russell's approach: Russell wants to dissolve apparent contradictions; the Talmud embraces them. What does each assume about truth?",
      tradition: "jewish",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,
    openingHook: {
      description: "Ask: 'Superman is Clark Kent. Is that trivially true or genuinely informative?'",
      prompt: "Take responses. Some will say 'trivially true' (they're the same person), some 'informative' (Lois Lane doesn't know). Use this to introduce Frege's sense/reference distinction: why identity statements can be both true and informative.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Frege: sense and reference", points: ["The puzzle of informative identity.", "Sinn vs. Bedeutung.", "What determines the sense of an expression?"], durationMinutes: 18 },
      { heading: "Russell: descriptions and existence", points: ["The King of France puzzle.", "Descriptions as quantified expressions.", "How to analyze away apparent reference failures."], durationMinutes: 15 },
      { heading: "Wittgenstein: picture theory and silence", points: ["Language as logical picture.", "Show vs. say.", "The limits of language as limits of the world."], durationMinutes: 15 },
      { heading: "Rabbinic midrash and Quine's indeterminacy", points: ["Midrash as productive interpretation.", "Elu v'elu: both are words of the living God.", "Quine: translation is underdetermined."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Wittgenstein's silence vs. the Talmud's inexhaustible text.",
      passage: "WITTGENSTEIN (Tractatus 7): 'Wovon man nicht sprechen kann, darüber muß man schweigen.' ('Whereof one cannot speak, thereof one must be silent.') TALMUD (Eruvin 13b): 'For three years Beit Shammai and Beit Hillel disputed … A heavenly voice went forth and declared: Both are the words of the living God, but the halakha follows Beit Hillel.'",
      source: "Wittgenstein, Tractatus (1921); Talmud Bavli, Eruvin 13b",
      readingQuestions: ["Wittgenstein calls for silence on what cannot be said. The Talmud embraces multiple contradictory truths. Are these responses to the same problem?", "What would Wittgenstein say about midrash — productive interpretation of ambiguous sacred texts?", "What would the Talmudic tradition say about Wittgenstein's claim that ethics cannot be stated?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "In pairs: construct three definite descriptions that might have no referent (like 'the present King of France'). Apply Russell's analysis to each. Does the analysis feel right?", type: "pair", depthLevel: "intermediate" },
      { prompt: "Full class: Quine says translation is radically indeterminate. Does this mean we can never really understand a text from another culture — including the Torah or Plato?", type: "full-class", depthLevel: "intermediate" },
    ],
    crossTraditionBridge: {
      description: "Silence and inexhaustibility as responses to the limits of language.",
      connections: [
        { from: "Wittgenstein's mystical silence (Tractatus 7)", to: "Maimonides' negative theology", link: "Both reach a point of principled silence: about what is deepest (God, ethics, the mystical), language fails. Maimonides' via negativa is the systematic application of this insight to theology: we can say what God is not, not what God is." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to Superman/Clark Kent.",
      exitTicket: "Using Frege's distinction: what is the sense of 'Superman'? What is the sense of 'Clark Kent'? Why are they different if they have the same reference?",
      durationMinutes: 5,
    },
  },
};

export default lesson;
