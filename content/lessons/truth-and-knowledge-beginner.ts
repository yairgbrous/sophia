import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "truth-and-knowledge-beginner",
  topicSlug: "truth-and-knowledge",
  level: "beginner",
  title: "What Is Truth?",
  subtitle: "Three traditions ask the oldest question",
  traditions: ["greek", "jewish", "modern"],
  estimatedMinutes: 50,

  // ─── LEARN MODE ──────────────────────────────────────────────────────────
  learningGoals: [
    "Understand at least three distinct ways philosophers have defined truth.",
    "Identify where Greek and Jewish approaches to truth overlap and where they diverge.",
    "Apply the correspondence, coherence, and pragmatic theories to a real-life example.",
    "Ask one genuinely puzzling question about truth that you did not have before this lesson.",
  ],

  keyConcepts: [
    {
      term: "Aletheia",
      tradition: "greek",
      definition:
        "The Greek word usually translated as 'truth,' but literally meaning 'un-hiddenness' (a- = not, lēthē = concealment). For Plato and Heidegger, truth is not a property of sentences but of reality revealing itself.",
      sourceText: "Plato, Republic 508d–509b",
    },
    {
      term: "Emet (אֱמֶת)",
      tradition: "jewish",
      definition:
        "The Hebrew word for truth, composed of the first (aleph), middle (mem), and last (tav) letters of the Hebrew alphabet — a Talmudic symbol that emet spans all of reality. It carries moral weight: emet implies faithfulness and reliability, not just factual accuracy.",
      sourceText: "Talmud Bavli, Shabbat 55a",
    },
    {
      term: "Correspondence Theory",
      tradition: "greek",
      definition:
        "A statement is true if and only if it corresponds to a fact in the world. Aristotle's formulation: 'To say of what is that it is, and of what is not that it is not, is true.' The most intuitive theory of truth.",
      sourceText: "Aristotle, Metaphysics 1011b27",
    },
    {
      term: "Coherence Theory",
      tradition: "modern",
      definition:
        "A belief is true if it coheres (fits together consistently) with a system of other beliefs. Associated with rationalist philosophers like Leibniz and later idealists. Used especially in mathematics and theology.",
    },
    {
      term: "Pragmatic Theory",
      tradition: "modern",
      definition:
        "A belief is true if it works — if acting on it produces results. Associated with William James and John Dewey. 'True ideas are those that we can assimilate, validate, corroborate, and verify.' (James, 1907)",
      sourceText: "William James, Pragmatism (1907), Lecture VI",
    },
    {
      term: "Justified True Belief",
      tradition: "analytic",
      definition:
        "Plato's classic definition of knowledge: you know P if (1) P is true, (2) you believe P, and (3) you are justified in believing P. Edmund Gettier showed in 1963 that this is not quite enough — the story is not over.",
      sourceText: "Plato, Meno 97a–98b; Edmund Gettier, 'Is Justified True Belief Knowledge?' (1963)",
    },
  ],

  narrative: `
## The Question Underneath All Questions

Before we can know *anything* — history, science, ethics, even math — we need to know what it means to *know*. And knowing requires truth. If a statement isn't true, it doesn't count as knowledge, just belief or luck.

That makes truth one of the deepest questions in philosophy. And it turns out that "what is truth?" is not as obvious as it sounds.

---

## Three Answers from Three Worlds

### 1. The Greek World: Truth as Uncovering

For the fifth-century BCE philosopher **Socrates**, truth was something hidden, waiting to be uncovered through careful questioning. He claimed to know nothing — but through the method we now call the *elenchus* (cross-examination), he helped people discover the hidden assumptions in their own beliefs.

His student **Plato** pushed this further. He believed that the world we see with our eyes is not fully real — it is a world of *appearances*. Behind appearances lie the *Forms*, perfect and eternal patterns. The Form of Truth, the Form of Beauty, the Form of Justice — these are what truly *are*. The philosopher's job is to turn away from the shadow-world and toward the light of these eternal realities.

Plato's most famous image: the **Allegory of the Cave**. Prisoners are chained in a cave, watching shadows on a wall. They think the shadows are real. The philosopher breaks free, turns around, and sees the fire — and eventually leaves the cave altogether and sees the sun (the Form of the Good). Truth is what you see when you're out of the cave.

> *"Isn't it inevitable that someone returning from the sun would find his eyes filled with darkness when he entered the cave again?"* — Plato, Republic 516e

**Aristotle** had a more down-to-earth approach. He agreed that truth matters, but he thought the world of appearances was not so contemptible. For Aristotle, the *correspondence theory* captures it: **a statement is true if it matches the way the world actually is**. "Snow is white" is true because snow is, in fact, white.

The Greek word *aletheia* (ἀλήθεια) is sometimes translated as "truth" but literally means **un-hiddenness** — truth as reality revealing itself, as opposed to being concealed (lēthē, the river of forgetting in the underworld). The 20th-century philosopher Martin Heidegger returned to this etymology and argued that truth is fundamentally about *disclosure* — the world opening itself to us.

---

### 2. The Jewish World: Truth as Faithfulness

The Hebrew word for truth — **emet** (אֱמֶת) — is built from the three letters that span the entire Hebrew alphabet: *aleph* (first), *mem* (middle), and *tav* (last). The Talmud reads this symbolically: **truth encompasses everything** (Shabbat 55a).

But emet is not just about matching facts. It carries the weight of *faithfulness* and *reliability*. When a person is called an *ish emet* — a true person — it means they can be trusted. Their words align with their intentions, their promises hold.

This is different from the Greek focus on propositions matching the world. Jewish truth is *relational* and *ethical*: a truth that doesn't lead to right action is somehow incomplete. The Talmud says: "The seal of the Holy One is emet" — and it understands this to mean that reality itself is structured around trustworthiness and moral coherence.

**Maimonides** (Rabbi Moshe ben Maimon, 1138–1204) brought the Greek and Jewish traditions into dialogue. Writing in Arabic in his great philosophical work *Guide for the Perplexed*, he argued that philosophical truth and Torah truth cannot ultimately contradict each other — because God is the source of both reason and revelation. Where they appear to conflict, we must look more carefully at both.

> *"Accept the truth from wherever it comes."* — Maimonides, Introduction to Shemoneh Perakim

This principle — *kabeil ha-emet mi-mi she-amra* — became foundational: **the source of a truth does not diminish its truth**. A Greek philosopher can be right. A Muslim scholar can be right. Truth is truth.

---

### 3. The Modern World: Three Competing Theories

Modern philosophers (roughly from the 17th century onward) tried to systematize truth into *theories*:

**Correspondence Theory** (Aristotle → Locke → Russell): A statement is true when it *corresponds* to reality. This is intuitive and useful in everyday life and science. But it raises hard questions: How does a *sentence* (a string of words) match a *fact* (a chunk of the world)? What is a fact, exactly?

**Coherence Theory** (Leibniz → Hegel → Neurath): A belief is true when it *coheres* with other beliefs in a consistent system. This is especially used in mathematics and logical systems — a theorem is true because it follows consistently from axioms. The problem: a perfectly coherent system of beliefs might still be completely wrong about the world (e.g., an internally consistent fantasy novel).

**Pragmatic Theory** (William James → John Dewey → Richard Rorty): A belief is true if it *works* — if believing it helps you navigate and act in the world. James wrote: "True ideas are those that we can assimilate, validate, corroborate and verify."

> *"The true is the name of whatever proves itself to be good in the way of belief."* — William James, Pragmatism (1907)

---

## Where Do the Traditions Meet?

All three traditions share a conviction: **truth is not arbitrary**. They differ on what makes something true, but they agree that there is a difference between getting things right and getting them wrong. Even the most relativist-sounding positions (like pragmatism) are not saying "anything goes" — they are proposing a *criterion* for distinguishing better from worse beliefs.

The Jewish and Greek traditions also share a deep conviction that **the pursuit of truth is a moral act** — not merely an intellectual one. Plato links the Form of the Good with the Form of the True. The Talmud links *emet* with the divine seal. Truth isn't just a property of sentences — it is something we are called to live by.

---

## A Challenge to Sit With

Here is a question that none of these theories fully resolves:

**Is a statement true because it corresponds to reality — or does reality only become reality through true statements?**

Plato leaned toward the second (Forms are more real than the physical world). The Hebrew tradition leans toward the first (God created the world and it has its own integrity). Pragmatism sidesteps the question entirely.

You don't need to answer this now. But carry it with you as you read the rest of this course.
`,

  discussionPrompts: [
    "If a belief is completely coherent and consistent, but it turns out to be false, what went wrong?",
    "Maimonides says 'accept the truth from wherever it comes.' Can you think of a case where this is easy? A case where it is difficult?",
    "Plato's prisoners in the cave are comfortable with their shadows. What would it take for someone to want to leave the cave?",
    "If truth requires faithfulness (the Hebrew sense of emet), what would it mean to live a 'truthful' life? Is that different from being an honest person?",
    "William James says true beliefs are ones that 'work.' Can you think of a belief that works for you but might still be false? Does that bother you?",
  ],

  readings: [
    {
      author: "Plato",
      title: "The Allegory of the Cave",
      excerpt:
        "Republic, Book VII, 514a–517a. This is the original text. Read it slowly — Plato wrote as a dramatist as well as a philosopher.",
      note: "Focus on what 'turning around' means — it is not just a metaphor for learning but for the entire philosophical life.",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Aristotle",
      title: "Metaphysics, Book IV, Chapter 7",
      excerpt: "1011b25–28: 'To say of what is that it is not, or of what is not that it is, is false, while to say of what is that it is, and of what is not that it is not, is true.'",
      note: "One of the most quoted sentences in the history of philosophy. It seems obvious — that is part of its power and its problem.",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "William James",
      title: "Pragmatism, Lecture VI: 'Pragmatism's Conception of Truth'",
      excerpt: "1907. The key passage begins: 'True ideas are those that we can assimilate, validate, corroborate and verify. False ideas are those that we cannot.'",
      note: "James was deliberately provocative. Try to identify exactly what claim irritates you most — that is usually the most interesting place to start.",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Talmud Bavli",
      title: "Shabbat 55a — 'The Seal of the Holy One is Emet'",
      excerpt: "Brief passage on emet as God's seal, with Rashi's commentary.",
      note: "Notice how the Talmud does theology through linguistic analysis — the letters of emet are doing philosophical work.",
      tradition: "jewish",
      difficulty: "beginner",
    },
  ],

  // ─── TEACH MODE ──────────────────────────────────────────────────────────
  teachingBlueprint: {
    classTimeMinutes: 75,

    openingHook: {
      description:
        "Start without any introduction. Walk in and write a single sentence on the board that is false but useful — e.g., 'The sun rises.' Ask: Is this true?",
      prompt:
        "Write on the board: 'The sun rises every morning.' Ask students: Is this statement true? After initial responses, reveal that the sun does not actually rise — the Earth rotates. Now ask: Does that make 'sunrise' a lie? A useful fiction? A poetic truth? What does the disagreement tell us about truth itself?",
      durationMinutes: 10,
    },

    lectureOutline: [
      {
        heading: "Why truth matters before anything else",
        points: [
          "Every field of knowledge assumes truth — science, history, law, ethics.",
          "If we don't know what 'true' means, we don't know what any of those fields are doing.",
          "Philosophy of truth is not academic throat-clearing — it determines whether religion and science can coexist, whether courts can be just, whether democracy makes sense.",
        ],
        durationMinutes: 8,
      },
      {
        heading: "The Greek lineage: from Socrates to Aristotle",
        points: [
          "Socrates: truth is hidden; it must be uncovered through honest questioning.",
          "Plato: aletheia = un-hiddenness; the cave allegory; Forms as more real than appearances.",
          "Aristotle: correspondence theory — say of what is that it is.",
          "Ask: which of these three do students find most compelling, and why?",
        ],
        durationMinutes: 15,
      },
      {
        heading: "The Hebrew term emet — truth as faithfulness",
        points: [
          "The letters aleph-mem-tav: spanning the whole alphabet.",
          "Emet is not just factual but relational — a 'true person' is a trustworthy one.",
          "The Talmudic seal: God's signature on reality.",
          "Maimonides' synthesis: Greek reason and Torah revelation cannot ultimately conflict.",
          "Ask: What is the difference between 'this statement is true' and 'this person is true'?",
        ],
        durationMinutes: 12,
      },
      {
        heading: "Three modern theories",
        points: [
          "Correspondence: matches facts (most intuitive; works for science and everyday life).",
          "Coherence: fits the system (useful in math and theology; dangerous if disconnected from the world).",
          "Pragmatic: works in practice (James; democratic and anti-elitist; but can a comforting falsehood 'work'?).",
          "Briefly: Gettier problem — even justified true belief can fail to be knowledge.",
        ],
        durationMinutes: 12,
      },
    ],

    textEncounter: {
      description:
        "Close reading of Plato's Cave and the Hebrew concept of emet side by side.",
      passage:
        "PASSAGE A (Plato, Republic 517a–b): 'The last thing to be seen and hardly seen is the idea of good, and when seen it must be inferred to be the cause of all things right and beautiful … and the author of all truth and reason in the visible world.'  PASSAGE B (Talmud Bavli, Shabbat 55a): 'The seal of the Holy One, blessed be He, is emet (truth).' [Rav Hanina] 'Why is [the word] emet made up of aleph, mem, and tav? Because aleph is the first letter of the alphabet, mem is the middle, and tav is the last. This teaches that the Holy One encompasses the beginning, middle, and end of the world.'",
      source: "Plato, Republic 517a–b; Talmud Bavli, Shabbat 55a",
      readingQuestions: [
        "In Passage A, what does Plato say truth causes? What does that tell us about how he understands truth?",
        "In Passage B, what does the structure of the word emet tell the rabbis about the nature of truth?",
        "Both passages link truth to something ultimate. What is that ultimate thing in each passage? Are they the same thing?",
        "If you could only teach one of these passages to a twelve-year-old, which would you choose? Why?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "In pairs: each person gives one example of a belief that is true but not useful, and one that is useful but false. Then discuss: should we care about truth beyond its usefulness?",
        type: "pair",
        depthLevel: "beginner",
      },
      {
        prompt:
          "In small groups: Maimonides says 'accept the truth from wherever it comes.' Does that mean every tradition is equally reliable? What would Maimonides say about accepting truth from a tradition that contradicts his own?",
        type: "small-group",
        depthLevel: "beginner",
      },
      {
        prompt:
          "Full class: The prisoners in the cave are comfortable. The philosopher who returns disturbs them. Is it ethical to disturb people's comfortable false beliefs? What if those beliefs help them cope with suffering?",
        type: "full-class",
        depthLevel: "beginner",
      },
    ],

    crossTraditionBridge: {
      description:
        "Bring the three traditions into explicit dialogue around a single question.",
      connections: [
        {
          from: "Platonic aletheia (un-hiddenness)",
          to: "Heideggerian disclosure (20th century)",
          link: "Heidegger explicitly recovered Plato's etymological insight in Being and Time (1927), arguing that truth as disclosure is more fundamental than truth as correct statements.",
        },
        {
          from: "Talmudic emet (spanning the alphabet)",
          to: "Kabbalistic concept of hidden and revealed Torah",
          link: "The same logic — that truth encompasses everything — reappears in Kabbalistic cosmology, where the Torah existed before creation and contains reality's blueprint.",
        },
        {
          from: "James's pragmatism ('truth is what works')",
          to: "Halakhic (Jewish legal) reasoning",
          link: "Some scholars (e.g., Yeshayahu Leibowitz) argue that halakha operates pragmatically — the question is not what the Torah 'really means' in the abstract but what practice it demands here and now.",
        },
      ],
      durationMinutes: 8,
    },

    closingSynthesis: {
      description:
        "Return to the opening — 'The sun rises' — and ask how students would now frame the question.",
      exitTicket:
        "Write one sentence: 'The most important thing I am still unsure about after this lesson is ___.' Collect and use the responses to open the next session.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
