import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "justice-and-society-beginner",
  topicSlug: "justice-and-society",
  level: "beginner",
  title: "What Is Justice?",
  subtitle: "From Plato's Republic to Torah law to Rawls' veil",
  traditions: ["greek", "jewish", "modern"],
  estimatedMinutes: 55,

  learningGoals: [
    "Understand Plato's definition of justice as each part doing its proper work.",
    "Explain what tzedek means in the Jewish tradition and how it differs from Western justice.",
    "Understand Rawls' thought experiment of the veil of ignorance.",
    "Identify the difference between procedural and substantive justice.",
    "Apply at least one theory of justice to a real social problem.",
  ],

  keyConcepts: [
    {
      term: "Dikaiosyne (Δικαιοσύνη)",
      tradition: "greek",
      definition: "The Greek word for justice, the central concern of Plato's Republic. Plato argues that justice in the city mirrors justice in the soul: both require each part doing what it is best fitted to do, in harmonious hierarchy.",
      sourceText: "Plato, Republic Book IV, 433a–434c",
    },
    {
      term: "Tzedek (צֶדֶק)",
      tradition: "jewish",
      definition: "Hebrew for justice/righteousness, related to tzedakah (charity). Significantly, tzedek cannot be separated from tzedakah — justice is not just giving everyone what they are owed, but caring actively for the poor and vulnerable. The root conveys both legal fairness and moral rightness.",
      sourceText: "Deuteronomy 16:20 — 'Tzedek tzedek tirdof' (Justice, justice shall you pursue)",
    },
    {
      term: "Veil of Ignorance",
      tradition: "modern",
      definition: "John Rawls's (1971) thought experiment: imagine choosing the basic structure of society without knowing what position you'll occupy in it — rich or poor, majority or minority, talented or disabled. Rawls argues that behind this 'veil of ignorance,' rational people would choose fair principles.",
      sourceText: "John Rawls, A Theory of Justice (1971), §3",
    },
    {
      term: "Difference Principle",
      tradition: "modern",
      definition: "Rawls's principle that social and economic inequalities are only just if they benefit the least well-off members of society. Even large inequalities can be acceptable — but only if they improve the position of the worst-off.",
    },
    {
      term: "Procedural vs. Substantive Justice",
      tradition: "analytic",
      definition: "Procedural justice: a fair outcome is whatever results from a fair process (fair trial = just verdict, regardless of content). Substantive justice: some outcomes are intrinsically just or unjust, regardless of the process that produced them.",
    },
  ],

  narrative: `
## A Question That Shaped Civilization

Is it better to be just or to merely *appear* just? Plato wrote an entire book — the *Republic* — to answer this question. He opened it with a provocative challenge from the character Thrasymachus: justice is nothing but the advantage of the stronger. The powerful define justice for the weak.

That answer has echoed through history: might makes right, the law serves the ruling class, justice is a fiction covering power.

Plato spent 400 pages refuting it.

---

## Plato: Justice as Harmony

Plato's answer is unexpected. Justice is not primarily a property of *laws* or *societies* — it is a property of *souls*.

He argues by analogy. A just city has three classes, each doing what it does best: rulers (wisdom), warriors (courage), producers (self-discipline). Justice is **harmony** — each class performing its function without overstepping.

The same applies to the soul: reason should rule, spirit (thumos) should enforce reason's decisions, and appetite should be governed. Justice in the soul is reason ruling over desire and emotion.

> *"Justice is doing one's own work and not meddling with what belongs to others."*
> — Plato, Republic 433b

This is a hierarchical vision: justice is not equality but each thing in its proper place. Critics have noted that Plato's vision was used to justify aristocracy and assigned roles based on nature — a vision that could easily slide into oppression.

---

## The Jewish Vision: Tzedek and Tzedakah

The Hebrew Bible's concept of justice is startlingly different. The root *tzdk* runs through both *tzedek* (justice) and *tzedakah* (righteousness/charity). This is not accidental — in the Jewish tradition, **justice cannot be separated from care for the vulnerable**.

The Torah commands:
- "Justice, justice you shall pursue" (Deuteronomy 16:20)
- "Do not stand idly by the blood of your neighbor" (Leviticus 19:16)
- Leave the corner of the field (*pe'ah*) for the poor and the stranger
- The Jubilee year — every 50 years, debts are canceled and land returns to original owners

What makes the Jewish vision distinctive is its **structural concern** for those who cannot advocate for themselves: the orphan, the widow, the stranger. The prophets (Amos, Isaiah, Micah) return again and again to the indictment that Israel has abandoned this structural care: "You have sold the righteous for silver and the needy for a pair of sandals" (Amos 2:6).

> *"He has told you, O mortal, what is good; and what does the Lord require of you but to do justice (mishpat), and to love kindness (hesed), and to walk humbly with your God?"*
> — Micah 6:8

Justice here is not merely procedural. It requires active orientation toward the vulnerable.

---

## Rawls: Justice Behind the Veil

John Rawls (1921–2002) proposed a thought experiment that became one of the most influential arguments in 20th-century political philosophy.

Imagine you are designing the rules of society from behind a **veil of ignorance**. You don't know:
- What social class you'll be born into
- What your race, gender, or religion will be
- What your natural talents or disabilities will be
- What generation you'll be born in

What rules would you choose?

Rawls argued that rational people behind the veil would choose two principles:
1. **Equal basic liberties** for everyone (freedom of speech, religion, etc.)
2. Social and economic inequalities are permissible only if they benefit the **least advantaged** members of society (the **difference principle**)

The veil of ignorance is a tool for **impartiality** — if you don't know where you'll end up, you have no reason to tilt the rules in your favor.

---

## The Comparison

| Tradition | Core Concept | What Justice Requires |
|---|---|---|
| Plato | Harmony (each in its place) | Each part doing its proper function |
| Jewish | Tzedek / Tzedakah | Active care for the vulnerable, structural redress |
| Rawls | Veil of ignorance | Rules that protect the worst-off |

What is striking: Rawls and the Jewish tradition converge on **structural concern for the disadvantaged**, though by very different routes. Plato emphasizes harmony and hierarchy; the Jewish and Rawlsian traditions emphasize protection of the vulnerable.

---

## A Challenge

Here is a real case: a country has a system where the top 1% owns 40% of the wealth. Is this just?

- Plato: depends on whether that wealth represents the right people (philosophers/rulers) exercising their proper function.
- Torah: depends on whether the system cares for the orphan, widow, and stranger — if the poor go hungry, it is not just.
- Rawls: depends on whether the inequality benefits the least well-off — if the wealth creates jobs and opportunities, perhaps; if it concentrates at the expense of the worst-off, no.

Notice that none of these is "whatever the current law says." Justice is a standard *by which* laws are judged.
`,

  discussionPrompts: [
    "Plato says justice is each part doing its proper work. If that's right, is a society just if everyone 'stays in their lane'? What's wrong (if anything) with that vision?",
    "The Torah commands 'Justice, justice you shall pursue' — the word is repeated twice. Why repeat it? What might the repetition emphasize?",
    "If you were behind Rawls' veil of ignorance, what rules would you actually choose? Would everyone behind the veil choose the same rules?",
    "Is it possible to have procedural justice (fair process) without substantive justice (fair outcome)? Give an example.",
    "Micah says what God requires is 'to do justice, love kindness, and walk humbly.' Is that a political program, a personal ethics, or both?",
  ],

  readings: [
    {
      author: "Plato",
      title: "Republic Book IV, 427e–435c",
      excerpt: "The discovery of justice in the city and the soul.",
      note: "Notice the analogy Plato is drawing: city:soul. What does it gain — and what does it risk — to define political justice through individual psychology?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "John Rawls",
      title: "A Theory of Justice §§3–4 (The Veil of Ignorance)",
      excerpt: "1971. The original position and the two principles of justice.",
      note: "The veil of ignorance is a thought experiment, not a description of reality. What work does the unreality do?",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Amos",
      title: "Book of Amos 2:6–7, 5:21–24",
      excerpt: "The prophet's indictment of economic injustice and hollow ritual.",
      note: "Amos is searing. What is his central accusation against the people of Israel?",
      tradition: "jewish",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: Is it ever just to break the law?",
      prompt: "Give examples: Rosa Parks refusing to give up her seat. Tax evasion. Stealing bread to feed starving children. Where does justice lie? This sets up the distinction between legal and moral justice.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Plato's Republic: justice as harmony", points: ["The challenge of Thrasymachus.", "The three-class city and the tripartite soul.", "Justice as each part performing its function."], durationMinutes: 15 },
      { heading: "Jewish tzedek: justice as care", points: ["Tzedek and tzedakah as inseparable.", "Biblical commands: pe'ah, Jubilee, protection of the stranger.", "The prophets on structural injustice."], durationMinutes: 15 },
      { heading: "Rawls: justice from behind the veil", points: ["The original position and veil of ignorance.", "The two principles.", "The difference principle — why protect the worst-off?"], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Plato on justice as harmony vs. Micah on justice as action.",
      passage: "PLATO (Republic 433b): 'Justice is doing one's own work and not meddling with what belongs to others.' MICAH (6:8): 'He has told you, O mortal, what is good; and what does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?'",
      source: "Plato, Republic; Micah 6:8",
      readingQuestions: ["Plato's justice is about harmony and proper role. Micah's is about action and orientation. Can they be reconciled?", "Which vision of justice is more demanding? Which is more achievable?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: design a just society behind the veil of ignorance. What three rules would you choose first?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: Rawls protects the worst-off. The Torah protects the widow, orphan, and stranger. Are these the same people? Same concern?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Rawls and Torah on the least advantaged.",
      connections: [{ from: "Rawls' difference principle", to: "Torah's care for the ger (stranger) and anav (poor)", link: "Both insist that the justice of a social order is tested by how it treats those with least power — though Rawls derives this from rational self-interest behind the veil, while Torah grounds it in covenantal obligation." }],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to the opening — is it just to break the law?",
      exitTicket: "Using one of today's frameworks, give a one-sentence answer to: 'Is it just to break an unjust law?'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
