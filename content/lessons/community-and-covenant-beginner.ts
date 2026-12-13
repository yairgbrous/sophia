import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "community-and-covenant-beginner",
  topicSlug: "community-and-covenant",
  level: "beginner",
  title: "What Binds Us Together?",
  subtitle: "The polis, the covenant, and the social contract",
  traditions: ["greek", "jewish", "modern"],
  estimatedMinutes: 52,

  learningGoals: [
    "Understand Aristotle's claim that humans are political animals.",
    "Distinguish covenant from contract as models of social belonging.",
    "Understand the basic structure of social contract theory.",
    "Apply these frameworks to a contemporary community you belong to.",
  ],

  keyConcepts: [
    {
      term: "Political Animal (Zōon Politikon)",
      tradition: "greek",
      definition: "Aristotle's claim: humans are by nature political animals — beings who can only achieve full flourishing within a polis (city-state). Someone who lives outside the polis is either a beast or a god. Political community is not a convenience but a natural necessity.",
      sourceText: "Aristotle, Politics I.2, 1253a2",
    },
    {
      term: "Brit (בְּרִית)",
      tradition: "jewish",
      definition: "Covenant — the founding structure of the relationship between God and Israel, and by extension the model for Jewish communal life. Unlike a contract, a brit is not based on mutual benefit between pre-existing parties but constitutes the parties as who they are. The covenant at Sinai created the Jewish people.",
    },
    {
      term: "Social Contract",
      tradition: "modern",
      definition: "The (usually hypothetical) agreement among individuals to form a civil society and government. Hobbes: without it, life is 'solitary, poor, nasty, brutish, and short.' Locke: government must respect natural rights. Rousseau: legitimate government is the expression of the general will.",
    },
    {
      term: "Polis (Πόλις)",
      tradition: "greek",
      definition: "The Greek city-state — not just a city but a political and moral community. The polis is the natural setting for human flourishing; its laws and customs shape human character. Outside the polis, the full range of human virtues cannot be exercised.",
    },
  ],

  narrative: `
## The Question Underneath Politics

Before asking *how* society should be organized, there is a prior question: **why are we in society at all?**

Is society a necessary evil — a constraint on individual freedom that we reluctantly accept? Or is it constitutive of human flourishing — something without which we cannot be fully human?

Your answer to this question determines your entire political philosophy.

---

## Aristotle: We Are Political Animals

Aristotle (384–322 BCE) gives one of history's most famous answers: humans are *zōon politikon* — political animals. By nature, we are built for community.

His argument: language is the key. Animals have voices to signal pleasure and pain. But humans have *logos* — language that allows us to discuss what is just and unjust, good and bad, beneficial and harmful. This capacity for political discussion is what makes humans distinctively human — and it only flourishes in a political community.

> *"It is evident that the polis is a creation of nature, and that man is by nature a political animal."*
> — Aristotle, Politics I.2

For Aristotle, the person who lives outside political community is not a rugged individualist — they are defective. The hermit, the exile, the solitary person is missing something essential. Full human flourishing requires the full range of civic and social virtues, which can only be exercised in community.

---

## The Jewish Covenant: Constitutive Community

The Jewish tradition offers a model that goes even further than Aristotle. The covenant (*brit*) at Sinai did not describe a community that already existed — it *created* the Jewish people.

Before Sinai, there were Israelites — descendants of Abraham, Isaac, and Jacob, who had been slaves in Egypt. After Sinai, there was Am Yisrael — the People of Israel — constituted by their acceptance of the Torah and God's covenant.

The brit is different from a contract in several crucial ways:

**A contract** is:
- Between pre-existing parties
- Based on mutual benefit
- Revocable by consent
- Binding only on those who agreed

**A brit (covenant)** is:
- Constitutive of the parties (you become who you are through it)
- Based on commitment and love, not just interest
- Binding across generations (Deuteronomy 29:14: "both those who are standing here with us today before the Lord our God and those who are not here with us today")
- Obligatory even for those who did not personally consent

This model of community — covenantal rather than contractual — has shaped Jewish life for three millennia. It is also a distinctive philosophical model: **community is prior to the individual**, in the sense that individual Jewish identity is constituted by membership in the covenantal community.

---

## Social Contract Theory: Community as Agreement

Modern political philosophy offers a third model: **social contract theory**.

Thomas Hobbes (1588–1679): In the "state of nature" (without government), life is a war of all against all — "solitary, poor, nasty, brutish, and short." Rational people agree to give up some freedom to a sovereign who provides security.

John Locke (1632–1704): The social contract is not absolute. People have natural rights (life, liberty, property). Government must protect these rights; if it doesn't, people have the right to revolt.

Jean-Jacques Rousseau (1712–1778): The social contract should express the "general will" — what citizens would will if they were thinking of the common good, not their private interest.

What all three share: community is based on **agreement** — the consent of the governed. This generates a very different model from Aristotle (community as natural) and the Jewish brit (community as constitutive): community as constructed, artificial, and dependent on ongoing consent.

---

## Three Models Compared

| Model | Key Thinker | Community is… | Individual is… |
|---|---|---|---|
| Polis | Aristotle | Natural home of human flourishing | Incomplete outside community |
| Brit (Covenant) | Sinai | Constitutive of identity | Made who they are by the covenant |
| Social Contract | Hobbes/Locke/Rousseau | Rational agreement for mutual benefit | Prior to and independent of community |

Each model answers the question "why are we in society?" differently — and each has implications for what we owe each other, what government is for, and when we can justifiably leave.
`,

  discussionPrompts: [
    "Aristotle says the person who can live outside the polis is 'either a beast or a god.' Do you agree? Can someone flourish entirely alone?",
    "The Sinai covenant binds future generations who did not consent. Is this defensible — or is it a kind of tyranny over those not yet born?",
    "Hobbes says without government, life is 'nasty, brutish, and short.' Is he right? Or does human nature tend toward cooperation, not war?",
    "Rousseau's 'general will': can a government ever know what citizens would will for the common good? Who decides?",
    "What community do you most deeply belong to? Is it because of contract (you chose it), covenant (you were born into it), or something else?",
  ],

  readings: [
    {
      author: "Aristotle",
      title: "Politics, Book I Chapter 2",
      excerpt: "1252a1–1253b40. On the natural origins of the polis and humans as political animals.",
      note: "Notice how Aristotle moves from households to villages to city-states. Is this a historical claim, a logical claim, or a normative one?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Thomas Hobbes",
      title: "Leviathan, Chapter 13",
      excerpt: "1651. 'Of the Natural Condition of Mankind as Concerning Their Felicity and Misery.'",
      note: "Hobbes's state of nature is a thought experiment. What is it supposed to show about why we need government?",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Jonathan Sacks",
      title: "The Politics of Hope, Chapter 7",
      excerpt: "1997. On covenant as a model of political belonging.",
      note: "Sacks explicitly contrasts covenant with contract. What does each model assume about human nature?",
      tradition: "jewish",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: 'If you could design society from scratch, would you base it on a contract — or a covenant?'",
      prompt: "Take responses. Ask: 'What's the difference?' If students don't know, say: 'That's what this lesson is about.' Use the contrast to organize the entire lecture.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Aristotle: the polis as natural community", points: ["Zōon politikon: humans by nature political.", "Language as the key to politics.", "What is lost outside the polis."], durationMinutes: 15 },
      { heading: "The Jewish brit: covenant vs. contract", points: ["The Sinai event as constitutive.", "Five differences between brit and contract.", "Binding future generations."], durationMinutes: 15 },
      { heading: "Social contract theory", points: ["Hobbes: state of nature and sovereign.", "Locke: natural rights and consent.", "Rousseau: general will."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Aristotle on political animals vs. Deuteronomy on binding future generations.",
      passage: "ARISTOTLE (Politics 1253a2): 'Man is by nature a political animal … One who is unable to live in society, or who has no need because he is sufficient for himself, must be either a beast or a god.' DEUTERONOMY (29:14): 'I am making this covenant … not only with you who are standing here with us today before the Lord our God but also with those who are not here with us today.'",
      source: "Aristotle, Politics I.2; Deuteronomy 29:14",
      readingQuestions: ["Aristotle grounds community in human nature. Deuteronomy grounds it in divine covenant. Can both be true?", "Aristotle says those who don't need community are gods or beasts. Would he see the Sinaitic covenant as an enhancement of natural political life — or as something different?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person names one community they belong to. Classify it: is it more like a polis (natural belonging), a covenant (constitutive identity), or a contract (voluntary agreement)?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: Does the social contract theory respect human dignity — or does it reduce persons to calculating self-interested individuals?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Aristotle's polis and the Jewish kehillah (community).",
      connections: [
        { from: "Aristotle's polis as the natural locus of human flourishing", to: "Jewish kehillah (community) as the natural locus of Jewish life", link: "Both see community not as a limitation on the individual but as the medium through which full human (or Jewish) life is possible. The kehillah has its own structures of governance, charity, justice, and education — it is a political community in Aristotle's sense, embedded in covenantal relationship." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to 'contract or covenant?'",
      exitTicket: "In one sentence: 'The most important difference between a contract and a covenant is ___.''",
      durationMinutes: 5,
    },
  },
};

export default lesson;
