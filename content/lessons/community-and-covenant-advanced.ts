import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "community-and-covenant-advanced",
  topicSlug: "community-and-covenant",
  level: "advanced",
  title: "Covenant, Obligation, and the Limits of Consent",
  subtitle: "Korsgaard, Derrida, and the aporia of political obligation",
  traditions: ["analytic", "continental", "jewish"],
  estimatedMinutes: 88,

  learningGoals: [
    "Reconstruct Christine Korsgaard's constitutivism about practical identity and obligation.",
    "Analyze Derrida's deconstruction of the law's foundation and the 'force of law.'",
    "Engage with the aporia of consent — the impossibility of consenting to the community that constitutes consent.",
    "Examine the Talmudic principle kol Yisrael arevim zeh la-zeh as a model of non-consensual mutual responsibility.",
    "Assess whether political obligation can be grounded without mythologizing origin.",
  ],

  keyConcepts: [
    {
      term: "Practical Identity (Korsgaard)",
      tradition: "analytic",
      definition: "Christine Korsgaard's account: the source of our obligations is our practical identity — the descriptions under which we find our lives worth living and ourselves worth being. We act to maintain integrity with who we are. Obligations arise from the practical identities we have — as a parent, a citizen, a Jew — when their demands require action.",
      sourceText: "Korsgaard, Sources of Normativity (1996)",
    },
    {
      term: "Force of Law",
      tradition: "continental",
      definition: "Derrida's analysis (1990): law has authority only through enforced application; justice is different from law — it is undeconstructible because it is the demand of the other that precedes all codification. The 'foundation' of law is a performative act of force that cannot itself be legal or illegal — it is the 'mystical foundation of authority.'",
      sourceText: "Derrida, 'Force of Law' (1990)",
    },
    {
      term: "Aporia of Consent",
      tradition: "continental",
      definition: "The paradox: consent requires a consenting subject, but the community that shapes the subject precedes the consent. I cannot consent to the language, values, and identity-constituting community I was born into — yet I cannot revoke them either. All political obligation grounded in consent faces this infinite regress.",
    },
    {
      term: "Kol Yisrael Arevim Zeh La-Zeh (כָּל יִשְׂרָאֵל עֲרֵבִים זֶה לָזֶה)",
      tradition: "jewish",
      definition: "All Israel are sureties for one another (Shevuot 39a). Each Jew bears responsibility for the sins and wellbeing of all other Jews — not through consent but through covenantal membership. 'Arev' (surety) is a legal term: you can be held liable for another's debt. The covenant creates mutual liability.",
      sourceText: "Talmud Bavli, Shevuot 39a",
    },
    {
      term: "Mythologized Foundation",
      tradition: "continental",
      definition: "Walter Benjamin's and Derrida's concept: every legal/political order rests on a founding act of violence that the order subsequently legitimizes by redescribing as lawful. The founding cannot itself be authorized by the law it founds. This is why origin stories (Sinai, Mayflower Compact, Constitution) take on mythological status.",
    },
  ],

  narrative: `
## The Obligation Problem

Political philosophy's deepest problem is not 'what should the state do?' but 'why should I obey at all?'

Consent theory says: because you have agreed. But when did I agree? Not to the constitution, which was written before I was born. Not to the social contract, which is a fiction. Even hypothetical consent — 'you would have agreed if...' — is a problematic substitute for actual consent.

Communitarian theory says: because you are constituted by this community. But this threatens to make membership morally coercive — you cannot exit what has made you who you are.

The advanced version of this problem: **the aporia of consent**. Any theory that grounds political obligation in consent faces an infinite regress. To consent, I need a stable, pre-political identity. But that identity was formed by a community whose authority I am trying to ground through consent. The ground cannot be both prior to and posterior to the community it grounds.

---

## Korsgaard: Constitutivism and Practical Identity

Christine Korsgaard's response in *Sources of Normativity* (1996) is a form of constitutivism. We do not need to ground obligations in natural facts, divine commands, or social contracts. The source of normativity is **the agent's practical identity** — the descriptions under which she constitutes herself as an agent.

You act to maintain the unity and integrity of your will. When a demand is addressed to your practical identity — as a parent, as a Jew, as a citizen — you face a genuine obligation, because refusing it would mean acting against who you are.

This is elegant but raises questions:

1. What if my practical identity is morally problematic? A committed Nazi has a practical identity — does it generate genuine obligations?
2. Can practical identity ground obligations to those who do not share it? Korsgaard's account seems to remain within the community that constitutes identity.

Korsgaard's answer: **practical identity requires reflective endorsement**. I do not simply enact whatever history gave me — I reflectively endorse the descriptions I act from. This introduces a critical moment: I can reject aspects of an inherited identity I cannot endorse under reflection.

---

## Derrida: The Mystical Foundation of Authority

Jacques Derrida's essay "Force of Law" (1990) deconstructs the opposition between force and justice.

Every law is enforced. Without enforcement — the capacity to compel — law has no authority. But force alone is not law; it is mere violence. The difference between law and violence is supposed to be justice — law has authority because it is just.

But what authorizes the founding of the legal order? Not a prior law — there was none before the founding. The founding act is both violent and law-giving; it is a performative act that creates the authority it claims to exercise. This is the **mystical foundation of authority**: the foundation of law is not itself lawful — it is a moment of pure force that retroactively constitutes itself as legal.

Derrida's implication: every political community rests on a foundation it cannot justify, only narrate and mythologize. The Sinai covenant, the American founding, the rabbinic reconstruction of Judaism after the Temple's destruction — all are acts of originary force that subsequent tradition legitimizes by calling them commands, covenants, or constitutions.

This does not make political obligation impossible. But it means: **we should not seek mythological grounds for community obligation**. The obligation is real; its foundation is not.

---

## Mutual Surety: The Talmudic Alternative

The Talmudic principle *kol Yisrael arevim zeh la-zeh* — all Israel are sureties for one another — offers a different structure of communal obligation that bypasses the consent problem.

The concept of *arev* (surety) is a legal category: when you are surety for another's debt, you can be compelled to pay if they default. The Talmud applies this structure to the entire Jewish people: each Jew is legally responsible for the religious and moral failures of all other Jews.

This obligation is:
- **Non-consensual**: Not premised on agreement or choice
- **Covenantal**: Grounded in the collective acceptance of Torah at Sinai
- **Mutual**: Not hierarchical — each is surety for each
- **Actionable**: It generates specific obligations (rebuke, correction, support)

The legal mechanism: Sinai was a collective acceptance. By becoming part of the covenantal community — through birth, conversion, or the intergenerational transmission of the covenant — I acquire the liabilities of community membership.

The philosophical structure: **community obligation is prior to consent because community is prior to self**. The community that makes consent possible also constitutes the obligations I carry.

---

## The Derrida-Talmud Encounter

This is philosophically unexpected: Derrida's deconstruction of the law's foundation and the Talmudic concept of communal surety converge on a similar insight.

Derrida: the foundation of law is an act of force that cannot be authorized by prior law. The authority of the founding is real but not derivable from prior norms.

Talmud: the obligation of mutual surety arises from the founding event of Sinai — an event that the community did not consent to in any prior sense but that constituted the community as such.

Both refuse the fantasy of a pre-political individual who chooses community. Both acknowledge that the origin of communal obligation is not consent but constitution.

The difference: Derrida draws skeptical conclusions about the authority of any founded order. The rabbinic tradition draws constructive conclusions: the covenantal founding is authoritative precisely because it is constitutive — it made us who we are.

---

## Can Political Obligation Be Grounded?

After Korsgaard, Derrida, and the Talmud, what remains?

Political obligation cannot be grounded in pure consent (the regress problem), pure force (mere violence), or pure community (liable to repression of minorities). What remains is something like a **reflective endorsement of constitutive membership**:

1. I find myself constituted by communities I did not choose.
2. I reflectively examine the demands these communities make on me.
3. I endorse or reject those demands through practical reason.
4. The demands I reflectively endorse generate genuine obligations.

This is neither Rawlsian consent nor simple communitarian conformity. It preserves the critical moment (reflection can reject unjust community demands) while taking seriously the constitutive moment (community precedes the reflecting subject).

Whether this is enough — whether it can sustain the full weight of political and covenantal obligation — is the question that remains after every theory of community.
`,

  discussionPrompts: [
    "Korsgaard says obligations arise from practical identity under reflective endorsement. But can I really revise an identity that constitutes me? Can a Jew reflectively endorse leaving the covenant?",
    "Derrida says every legal order rests on a founding act of force that cannot itself be lawful. Does this undermine all political obligation — or just mythologized versions of it?",
    "The Talmud makes all Jews sureties for each other without asking consent. Is this a coherent basis for communal obligation — or does it make community morally coercive?",
    "Korsgaard and the Talmud both ground obligation in something that precedes consent. Is their structure the same — or fundamentally different?",
    "Can political obligation survive the deconstruction of its foundation — or does it require some myth of origin to function?",
  ],

  readings: [
    {
      author: "Christine Korsgaard",
      title: "Sources of Normativity, Lecture 3",
      excerpt: "1996. Practical identity, the constitution of agency, and the sources of obligation.",
      note: "Focus on the regress problem Korsgaard sets up and her proposed solution. Where exactly does the normative buck stop?",
      tradition: "analytic",
      difficulty: "advanced",
    },
    {
      author: "Jacques Derrida",
      title: "'Force of Law,' Part I",
      excerpt: "1990. The force of law, the mystical foundation of authority, and the aporia of justice.",
      note: "Derrida's style is deliberately difficult. Focus on the specific distinction between law (droit) and justice — and why he calls the foundation 'mystical.'",
      tradition: "continental",
      difficulty: "advanced",
    },
    {
      author: "Talmud Bavli",
      title: "Shevuot 39a",
      excerpt: "The principle of mutual surety — kol Yisrael arevim zeh la-zeh.",
      note: "This is a short Talmudic passage but it generates extensive legal and philosophical commentary. What is the structure of the legal category 'arev'?",
      tradition: "jewish",
      difficulty: "advanced",
    },
    {
      author: "Seyla Benhabib",
      title: "The Rights of Others, Chapter 1",
      excerpt: "2004. Democratic iterations and the legitimacy of political obligation.",
      note: "Benhabib offers a post-deconstructive account of democratic legitimacy. Does she resolve the aporia — or just defer it?",
      tradition: "continental",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,
    openingHook: {
      description: "Ask: 'Did you consent to being an American/Israeli/member of your religion?'",
      prompt: "Take responses. Then: 'So why do you have obligations that come from that membership?' Use this to introduce the aporia of consent — you didn't consent to the community that made you who you are, but that community still generates real obligations. The lesson is about whether that's a problem.",
      durationMinutes: 10,
    },
    lectureOutline: [
      { heading: "The aporia of consent", points: ["Consent theory and its infinite regress.", "The community precedes the consenting subject.", "What would genuine consent to community membership require?"], durationMinutes: 18 },
      { heading: "Korsgaard: practical identity and reflective endorsement", points: ["The source of normativity in self-constitution.", "Practical identity generates obligations.", "The critical moment: reflective endorsement filters inherited identity."], durationMinutes: 18 },
      { heading: "Derrida: the mystical foundation of authority", points: ["Force vs. justice vs. law.", "The founding act cannot be authorized by prior law.", "What 'mystical' means — and why it matters."], durationMinutes: 18 },
      { heading: "Talmudic surety as covenantal obligation", points: ["Kol Yisrael arevim: the legal structure.", "Non-consensual but not arbitrary.", "The Derrida-Talmud convergence."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Derrida on the foundation of law vs. Talmud on mutual surety.",
      passage: "DERRIDA ('Force of Law'): 'The founding and grounding moment of law is a performative and therefore interpretive violence that in itself is neither just nor unjust and that no justice and no previous law with its founding anterior moment could guarantee or contradict or invalidate.' TALMUD (Shevuot 39a): 'All Israel are sureties for one another. Why are they? Because [all Israel] heard at Sinai [all as one]: Do not … and they accepted [the covenant] upon themselves.'",
      source: "Derrida, 'Force of Law' (1990); Talmud Bavli, Shevuot 39a",
      readingQuestions: ["Both texts accept that community obligation does not rest on prior authorization. What does each make of this fact?", "Derrida calls the foundation 'violence.' The Talmud calls it covenant acceptance. What is the difference?", "If both are right that origin cannot be authorized, can we still have genuine communal obligations — or only conventional ones?"],
      durationMinutes: 17,
    },
    discussionPrompts: [
      { prompt: "Full class: Korsgaard says obligations arise from practical identities we can reflectively endorse or reject. What would it mean to reflectively reject your national or religious identity — and what would remain?", type: "full-class", depthLevel: "advanced" },
      { prompt: "Small groups: Compare Derrida's mystical foundation with the rabbinic account of Sinai as a moment of covenantal founding that obligates all subsequent generations. Same structure or fundamentally different?", type: "small-group", depthLevel: "advanced" },
    ],
    crossTraditionBridge: {
      description: "Korsgaard's practical identity and the rabbinic concept of neshama (soul) as identity-constituting.",
      connections: [
        { from: "Korsgaard's practical identity — the description under which I find my life worth living", to: "Rabbinic neshama yeteirah (additional soul) on Shabbat — the soul as the basis of one's deepest identity and obligations", link: "Both locate the ground of obligation in something deeper than explicit commitment — a constitutive identity that precedes and enables explicit choice. For Korsgaard it is the unity of practical reason; for the rabbinic tradition it is the covenantal soul. Both resist the reduction of obligation to mere preference or contract." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the opening — why do non-consented community memberships generate obligations?",
      exitTicket: "In one sentence: 'The best answer I encountered to the aporia of consent is ___, and its weakness is ___.''",
      durationMinutes: 5,
    },
  },
};

export default lesson;
