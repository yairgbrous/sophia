import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "justice-and-society-intermediate",
  topicSlug: "justice-and-society",
  level: "intermediate",
  title: "Liberty, Equality, and Community",
  subtitle: "Liberalism, communitarianism, and the limits of rights",
  traditions: ["modern", "jewish", "analytic"],
  estimatedMinutes: 70,

  learningGoals: [
    "Distinguish negative and positive liberty and explain why the distinction matters politically.",
    "Reconstruct the communitarian critique of liberal individualism.",
    "Explain the concept of distributive justice and the main competing theories.",
    "Engage with the Jewish concept of community as a model of non-liberal political belonging.",
    "Evaluate whether rights-based liberalism can account for the value of community.",
  ],

  keyConcepts: [
    {
      term: "Negative Liberty",
      tradition: "modern",
      definition: "Freedom from external interference or coercion. Associated with Isaiah Berlin (1958): I am free to the extent that no one stops me from doing what I want to do. The classic liberal conception: the state's job is to leave people alone.",
      sourceText: "Isaiah Berlin, 'Two Concepts of Liberty' (1958)",
    },
    {
      term: "Positive Liberty",
      tradition: "modern",
      definition: "Freedom as self-mastery or effective capacity — the ability to actually do what I want. Someone who is not coerced but lacks education, resources, or opportunity is not genuinely free in this sense. Positive liberty justifies welfare states and redistribution.",
      sourceText: "Isaiah Berlin, 'Two Concepts of Liberty'; T.H. Green, Lectures on the Principles of Political Obligation",
    },
    {
      term: "Communitarian Critique",
      tradition: "modern",
      definition: "Alasdair MacIntyre, Michael Sandel, and Charles Taylor argue that liberal individualism assumes an 'unencumbered self' — an individual prior to and independent of community. This is a fiction. We are constituted by our communities, traditions, and practices; identity is not chosen but inherited.",
      sourceText: "Michael Sandel, Liberalism and the Limits of Justice (1982); MacIntyre, After Virtue (1981)",
    },
    {
      term: "Brit (בְּרִית)",
      tradition: "jewish",
      definition: "Covenant — the founding structure of Jewish communal life. Unlike a contract (a voluntary agreement between pre-existing individuals for mutual benefit), a brit is an obligation that constitutes the parties to it. The covenant at Sinai is binding on all generations.",
      sourceText: "Exodus 19–24; Deuteronomy 29:14",
    },
    {
      term: "Capabilities Approach",
      tradition: "modern",
      definition: "Martha Nussbaum and Amartya Sen's alternative to both Rawlsian justice and libertarianism: justice requires that every person have access to a threshold set of central human capabilities (practical reason, affiliation, play, health, etc.). Development means expanding capabilities, not just income.",
      sourceText: "Nussbaum, Creating Capabilities (2011); Sen, Development as Freedom (1999)",
    },
  ],

  narrative: `
## The Two Great Visions of Political Justice

Since the 17th century, Western political philosophy has been dominated by one framework: **liberalism**. Not liberalism in the American sense (Democrats vs. Republicans) but liberalism in the philosophical sense: the view that the primary political value is individual liberty, that the state exists to protect individual rights, and that government should be neutral between competing visions of the good life.

This framework — elaborated by Locke, Kant, Mill, and in the 20th century by Rawls — has produced the dominant institutions of modern democracy: constitutional rights, free markets, religious pluralism, the welfare state.

But in the 1980s a powerful critique emerged from within philosophy itself.

---

## Berlin's Two Concepts of Liberty

Isaiah Berlin (1909–1997) — himself a liberal and a Jew — made a distinction that clarified what was at stake.

**Negative liberty** means freedom from interference. I am free when no one stops me from doing what I want to do. This is the core liberal intuition: the state should not coerce me, should not tell me how to live, should not compel me to worship, work, or associate in particular ways.

**Positive liberty** means effective self-mastery — the capacity to actually live a fully human life. Someone who is not coerced but is starving, illiterate, or addicted is not genuinely free. The positive libertarian says: freedom requires not just absence of interference but presence of genuine options.

The difference is enormous politically:
- Negative liberty → minimal state, low taxes, leave people alone
- Positive liberty → welfare state, education, healthcare as rights, redistribution

Berlin worried about positive liberty: historically, it has been used to justify paternalism and even tyranny ("we are liberating you from your false consciousness"). But he acknowledged that negative liberty alone produced a freedom only the wealthy could enjoy.

---

## The Communitarian Challenge

In the early 1980s, Michael Sandel published *Liberalism and the Limits of Justice*, launching what became known as the **communitarian critique** of Rawls.

Sandel's target: Rawls assumes that behind the veil of ignorance, the choosing self has no particular values, no particular identity, no particular community. This "unencumbered self" is prior to its ends and can choose them freely.

Sandel argues this is false and dangerous: **we are not prior to our communities**. My identity is constituted by my membership in a family, a tradition, a community, a history. I did not choose these — they shaped who I am before I could choose. Justice must take this into account.

This is not just a theoretical point. It has practical implications:
- If I am constituted by my community, then destroying a community (through forced assimilation, for example) is not simply inconvenient — it is an attack on identity itself.
- If the self is embedded in tradition, then some goods are essentially communal and cannot be captured by individual rights.

Alasdair MacIntyre pushed further: **modern ethics has lost its bearings** because it has abandoned the idea of a tradition-embedded community with shared practices and a shared account of human flourishing. The result is the fragmentary, incoherent moral discourse we see today — people talking past each other because they share no common framework.

---

## The Jewish Alternative: Covenant Over Contract

The Jewish political tradition offers a model that neither liberal individualism nor communitarianism quite captures: **brit** (covenant).

The covenant at Sinai is not a voluntary contract between pre-existing individuals. It is a constitutive act — it creates the Jewish people. The parties to the covenant are not simply the Israelites standing at Sinai but, famously, "those who are standing here today … and those who are not here with us today" (Deuteronomy 29:14) — all future generations.

This is philosophically striking: **the covenant is binding on those who did not consent to it**. This seems to violate the liberal principle that obligations require voluntary consent.

But the Torah's logic runs the other way: the covenant is not less binding because it is non-voluntary — it is *more* binding, because it constitutes identity rather than merely regulating pre-existing identity. I am who I am *because* of the covenant; the question "do I consent?" comes after the question "who am I?", not before.

---

## The Capabilities Approach: A Third Way

Martha Nussbaum and Amartya Sen proposed a framework that tries to preserve the universalism of liberalism while taking seriously the importance of concrete human flourishing.

The **capabilities approach** asks: what are the central human capabilities — the things people need to live fully human lives? These include:
- Practical reason: forming a conception of the good and engaging in critical reflection
- Affiliation: being able to live with others, to have social bonds
- Bodily health and bodily integrity
- Play and emotional life
- Control over one's political and material environment

Justice requires that every person have access to a *threshold* level of each capability. This is more concrete than Rawls' abstract principles — it asks what actual people can actually do and be.

Nussbaum argues this approach can be applied cross-culturally: different cultures may achieve capabilities in different ways, but the capabilities themselves are recognizable across traditions as central to human dignity.

---

## The Tensions That Remain

Three unresolved tensions:

1. **Community vs. Exit**: If I am constituted by my community, can I leave it? Can a liberal society protect both community integrity and individual exit rights?

2. **Universal rights vs. particular traditions**: Human rights claims are universal. But traditions are particular. When do universal rights override traditional practices? When does respecting tradition require tolerating practices that violate rights?

3. **Consent vs. inheritance**: Democratic legitimacy rests on consent. But we are born into communities, languages, constitutions, and moral frameworks we did not choose. How much of our political obligation rests on a fiction of consent?

The Jewish tradition navigates these tensions differently from both liberal and communitarian politics — and may offer resources that neither tradition, standing alone, can provide.
`,

  discussionPrompts: [
    "Berlin worries that positive liberty can be used to justify paternalism. Can you construct a case where 'freeing' someone from their own choices (addiction, false consciousness) is genuinely liberating? Can you construct one where it is oppressive?",
    "Sandel says the liberal self is 'unencumbered' — prior to its community. Is this a description of real people, an ideal, or a fiction? Does your own sense of identity support or challenge Sandel?",
    "The Sinai covenant binds all future generations who did not consent. Is this defensible? Or is any non-consensual obligation a form of tyranny — however well-intentioned?",
    "Nussbaum's capabilities approach is cross-cultural. But who decides what the core capabilities are? Is the list itself a culturally-specific one dressed up as universal?",
    "Can liberalism accommodate the value of community — or does taking community seriously require abandoning some of liberalism's core commitments?",
  ],

  readings: [
    {
      author: "Isaiah Berlin",
      title: "'Two Concepts of Liberty' (1958)",
      excerpt: "In Four Essays on Liberty. The foundational text for the negative/positive distinction.",
      note: "Berlin is a beautiful writer. Focus on his worry that positive liberty can become totalitarian — does he overstate the danger?",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Michael Sandel",
      title: "Liberalism and the Limits of Justice, Chapter 1",
      excerpt: "1982. The communitarian critique of Rawls's 'unencumbered self.'",
      note: "Sandel argues that the self is 'encumbered' by its community. Is this a critique of Rawls's theory — or of human nature?",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Martha Nussbaum",
      title: "Creating Capabilities, Chapter 2",
      excerpt: "2011. The central human capabilities and what they entail for justice.",
      note: "Compare Nussbaum's list with the rights enumerated in your country's constitution. What is included in one but not the other?",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Jonathan Sacks",
      title: "The Politics of Hope, Chapter 7 ('Covenant and Community')",
      excerpt: "1997. On the Jewish political tradition of covenant as an alternative to contract.",
      note: "Sacks argues that covenant creates a kind of belonging that neither liberal rights nor communitarian tradition alone can capture. Is he right?",
      tradition: "jewish",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,
    openingHook: {
      description: "The trolley problem — political version.",
      prompt: "Should a government redistribute wealth from the rich to the poor — even if the rich did nothing wrong? Take a vote. Use the disagreement to introduce the liberalism/communitarianism debate: does justice require only non-interference (negative liberty) or active provision (positive liberty)?",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Berlin's two concepts of liberty", points: ["Negative liberty: freedom from interference.", "Positive liberty: effective capacity.", "Political implications and historical dangers of each."], durationMinutes: 15 },
      { heading: "The communitarian critique", points: ["Sandel's 'unencumbered self' and why it's a fiction.", "MacIntyre: moral discourse without tradition is incoherent.", "What is lost when communities are dissolved."], durationMinutes: 15 },
      { heading: "The Jewish covenant model", points: ["Brit vs. contract: constitutive vs. regulative obligation.", "Deuteronomy 29:14 — binding future generations.", "Political implications: community as prior to individual.", "Protection of the stranger as a communal obligation."], durationMinutes: 15 },
      { heading: "Nussbaum's capabilities approach", points: ["The list of central capabilities.", "Threshold rather than maximum.", "Cross-cultural application."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Berlin on negative liberty vs. Sandel on the unencumbered self.",
      passage: "BERLIN (1958): 'I am normally said to be free to the degree to which no man or body of men interferes with my activity. Political liberty in this sense is simply the area within which a man can act unobstructed by others.' SANDEL (1982): 'What is denied to the unencumbered self is the possibility of membership in any community bound by moral ties antecedent to choice; he cannot belong to any community where the self itself could be at stake.'",
      source: "Berlin, 'Two Concepts of Liberty' (1958); Sandel, Liberalism and the Limits of Justice (1982)",
      readingQuestions: ["Berlin describes freedom as 'area within which a man can act unobstructed.' Sandel says this requires an 'unencumbered self.' Does it?", "What does Sandel mean by 'the self itself could be at stake'? Can you give an example?", "Can Berlin's negative liberty account for the value of community membership?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "Small groups: design a society that is both liberal (protects individual rights) and communitarian (takes community seriously). What is the hardest trade-off?", type: "small-group", depthLevel: "intermediate" },
      { prompt: "Full class: Does the Jewish covenant model offer a genuine alternative to liberalism — or is it only workable for small, religiously homogeneous communities?", type: "full-class", depthLevel: "intermediate" },
    ],
    crossTraditionBridge: {
      description: "Aristotle and Sandel on community as constitutive of selfhood.",
      connections: [
        { from: "Aristotle's political animal", to: "Sandel's encumbered self", link: "Both reject the liberal premise of a pre-social individual who chooses community as an instrument. For Aristotle, humans are political animals who cannot flourish outside community; for Sandel, identity itself is communally constituted." },
        { from: "Jewish brit (covenant)", to: "Rousseau's social contract", link: "Both describe a founding agreement that constitutes a political community. But the brit is non-voluntary and transgenerational; Rousseau's contract requires ongoing consent. The difference reveals what each tradition thinks politics is for." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the opening redistribution question.",
      exitTicket: "In one sentence, state which theory of justice (Rawls, Berlin, Sandel, Nussbaum, Jewish covenant) you find most compelling, and name its most serious limitation.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
