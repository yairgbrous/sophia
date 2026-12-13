import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "ethics-and-the-good-life-advanced",
  topicSlug: "ethics-and-the-good-life",
  level: "advanced",
  title: "Care Ethics, Moral Luck, and the Limits of Impartiality",
  subtitle: "What impartial ethics misses about the moral life",
  traditions: ["modern", "analytic", "jewish", "continental"],
  estimatedMinutes: 85,

  learningGoals: [
    "Reconstruct Bernard Williams's critique of utilitarianism through the Jim and the Indians case.",
    "Explain moral luck and why it challenges standard accounts of moral responsibility.",
    "Analyze Carol Gilligan's care ethics as a feminist critique of Kohlberg's moral psychology.",
    "Engage with Emmanuel Levinas on infinite responsibility and why it resists systematization.",
    "Evaluate whether partiality (special obligations to friends, family, community) is morally defensible.",
  ],

  keyConcepts: [
    {
      term: "Integrity (Williams)",
      tradition: "analytic",
      definition:
        "Bernard Williams's concept: each person has 'ground projects' — commitments and relationships that constitute their identity. Utilitarianism's demand for impartial optimization can require actions that violate a person's integrity — their deepest commitments. This is a critique of impartiality as a moral ideal.",
      sourceText: "Bernard Williams, 'A Critique of Utilitarianism,' in Utilitarianism: For and Against (1973)",
    },
    {
      term: "Moral Luck",
      tradition: "analytic",
      definition:
        "Thomas Nagel's (1979) observation that how morally we are judged depends significantly on factors outside our control — resultant luck (did your drunk driving kill someone?), circumstantial luck (were you in Nazi Germany?), constitutive luck (were you born with a cruel temperament?). This challenges the Kantian assumption that moral worth depends only on the will.",
      sourceText: "Thomas Nagel, 'Moral Luck,' Proceedings of the Aristotelian Society (1979)",
    },
    {
      term: "Care Ethics",
      tradition: "modern",
      definition:
        "Carol Gilligan's (1982) alternative to Kohlberg's justice-based moral psychology: women (and many men) reason from care and relationship, not from abstract principles of justice. Care ethics centers on responding to particular persons in their particularity, not on applying universal rules.",
      sourceText: "Carol Gilligan, In a Different Voice (1982)",
    },
    {
      term: "Partiality",
      tradition: "analytic",
      definition:
        "The view that we have special moral obligations to those near us — family, friends, community — that override or supplement universal obligations. Challenges impartial theories (Kantian, utilitarian) which give equal weight to all persons regardless of relationship.",
    },
    {
      term: "Infinite Responsibility (Levinas)",
      tradition: "continental",
      definition:
        "Levinas's claim that my responsibility for the Other is not proportional, not limited by what I can do, and not cancelable. 'The more I assume my responsibility, the more I am responsible.' This exceeds any calculable ethical system.",
      sourceText: "Levinas, Otherwise Than Being (1974)",
    },
  ],

  narrative: `
## The Case Against Impartiality

Modern moral philosophy has tended to regard **impartiality** as a core virtue: the morally right action is the one that would be chosen from a point of view that gives equal weight to everyone's interests.

Kant's categorical imperative requires that I act on principles I could universalize — which means treating my situation as interchangeable with anyone else's. Utilitarianism requires that I maximize total well-being, counting everyone equally, including strangers.

But a cluster of late 20th-century philosophers argued that impartiality, taken too far, misunderstands what morality is about and distorts what a genuinely good life looks like.

---

## Williams: Integrity and the Jim Case

Bernard Williams constructed a scenario:

> Jim is a botanist who stumbles upon a captain in a South American village about to execute twenty villagers as a reprisal for guerrilla activity. The captain offers Jim a deal: if Jim kills one of the prisoners himself, the captain will release the other nineteen as a special honor to Jim's visit. If Jim refuses, all twenty die.

The utilitarian calculation seems simple: killing one saves nineteen — Jim should do it.

Williams objects. The utilitarian demand treats Jim's moral integrity — his identity as someone who does not kill innocent people — as simply another variable in the calculation, to be traded off against outcomes. But this misses something crucial: **I am not just the manager of outcomes in the world. I am the author of my own actions.** When I am required to kill an innocent person, something happens to *me* — not just to the numbers.

This is not squeamishness. It is what Williams calls the **integrity objection**: moral theories that require perfect impartial optimization can demand that agents act against their deepest commitments. When ethics demands this, it has gone wrong — it has ceased to be a theory of *how to live well* and become a theory of how to be a calculating machine.

---

## Moral Luck

Thomas Nagel's essay on moral luck (1979) exposed a tension in our standard moral thinking.

We commonly hold that people are only morally responsible for what they control. The drunk driver who makes it home safely is not *worse* than the drunk driver who kills a pedestrian — by luck, one encountered no one on the road. If moral responsibility tracks control, their blame should be equal.

And yet we don't respond that way. We judge the driver who killed someone more harshly. We punish them more severely. We feel their guilt differently.

Nagel identified four types of moral luck:
1. **Resultant luck**: what happens as a result of your actions (the drunk driving case)
2. **Circumstantial luck**: the situations you find yourself in (being in Nazi Germany vs. a stable democracy)
3. **Constitutive luck**: the person you are — temperament, capacities, desires
4. **Causal luck**: how those constitute actions caused by prior events

If Kant is right that moral worth depends only on the will, moral luck should be irrelevant. But it isn't. This threatens our entire picture of moral responsibility.

One Jewish response: the tradition distinguishes *b'diavad* (after the fact) and *l'chatchila* (before the fact) reasoning. The Talmud takes into account that people have different circumstances, different temptations — it is not purely Kantian in its indifference to situation.

---

## Care Ethics: Gilligan's Challenge

In 1982, Carol Gilligan published *In a Different Voice*, challenging the dominant moral psychology of her mentor Lawrence Kohlberg.

Kohlberg had found that moral development culminated in Stage 6: abstract universal principles of justice. This was implicitly presented as the apex of moral maturity. But Gilligan observed that women consistently scored lower on Kohlberg's scale — not because they were morally underdeveloped, but because they were reasoning in a different framework: **care**.

Care ethics focuses on:
- Responding to particular persons in their particularity, not applying universal rules
- Maintaining relationships and responsibilities, not maximizing utility
- Context-sensitivity over principle-consistency
- The moral importance of vulnerability and dependency

Gilligan argued that Kohlberg's model of moral development was not universal — it was gendered. The highest stages of moral reasoning in his framework assume an autonomous, independent subject reasoning from principle. This describes a particular (and culturally specific) moral psychology, not the universal structure of human moral development.

---

## Partiality: Can I Love My Daughter More?

If I have $1,000 and can either buy my daughter ballet lessons or save a child from malaria in sub-Saharan Africa (through Against Malaria Foundation), what should I do?

Peter Singer's utilitarian answer: the malaria prevention is a far greater benefit per dollar. I should donate.

The partialist response: I have *special obligations* to my daughter that override impartial utilitarian calculation. It is not just permissible to put my daughter first — it is morally required. Special relationships generate special obligations.

Williams again: a husband who, confronted with the choice between saving his wife and saving a stranger drowning at equal distance, stops to calculate which to save has had "one thought too many." The special obligation to his wife should not require justification — it is built into what it is to be a husband.

The question for the Jewish tradition: how does the specific obligation to love the ger (stranger) — present over 36 times in Torah, more than any other commandment — relate to special obligations to family and community? The tradition seems to insist on both: the deep bonds of communal obligation and the expansive obligation to the stranger. This is not a contradiction but a tension to be navigated.

---

## Levinas: Responsibility That Cannot Be Totalized

Levinas's ethics transcends all these debates by denying that ethics can be systematized at all.

My responsibility for the Other is **infinite** — it cannot be calculated, reduced, or traded off against anything. When the Other's face looks at me, I am already responsible: not because of a principle I have adopted, not because of consequences I have calculated, but because the face itself is a command.

> *"The more I assume my responsibility, the more I am responsible."*
> — Levinas, Otherwise Than Being

This seems paradoxical and perhaps fanatical. What about *my* interests? What about justice for *other* Others?

Levinas has a response: **the third party** (le tiers). Once I recognize that there are others besides the one face before me, justice enters — comparison, calculation, law. Politics and justice emerge from the impossibility of infinite one-on-one obligation in a world of many Others.

But the infinite responsibility *precedes* justice — it is its condition and its constant corrective. Any system of justice that forgets the infinite claim of the Other's face has hardened into ideology.

---

## A Convergence

Williams, Nagel, Gilligan, and Levinas are not saying the same thing. But they converge on a critique: mainstream moral philosophy has prioritized **abstraction** (universal principles, impartial calculation) over **particularity** (this person, this relationship, this context, this history).

The moral life is not primarily a problem in optimization. It is a practice of response — to particular others, in particular situations, with the particular character we have built over a lifetime.
`,

  discussionPrompts: [
    "In the Jim case, should Jim kill the one prisoner? What is the strongest argument that he should? That he shouldn't? Which consideration ultimately wins, and why?",
    "If moral luck is real — if circumstantial luck (being in Nazi Germany) affects moral responsibility — does that mean we should be more or less quick to judge historical perpetrators of atrocities?",
    "Care ethics prioritizes particular relationships over universal principles. Is care ethics scalable? How do we decide what to do when the people we care about conflict with each other, or with strangers?",
    "Williams says a husband who calculates whether to save his wife has 'one thought too many.' But is there no space for reflection at all? What if the stranger is a cancer researcher who will save millions?",
    "Levinas says my responsibility for the Other is infinite. If that is true, can I ever justifiably prioritize my own flourishing? Is there a coherent concept of self-care in Levinasian ethics?",
  ],

  readings: [
    {
      author: "Bernard Williams",
      title: "'A Critique of Utilitarianism' (1973), Sections 3–5",
      excerpt: "In Utilitarianism: For and Against (with J.J.C. Smart). The Jim and George cases and the integrity objection.",
      note: "Reconstruct exactly what 'integrity' means for Williams and why it cannot be simply another variable in the utilitarian calculation.",
      tradition: "analytic",
      difficulty: "advanced",
    },
    {
      author: "Thomas Nagel",
      title: "'Moral Luck' (1979)",
      excerpt: "Proceedings of the Aristotelian Society, Supplementary Vol. 50.",
      note: "Nagel presents both sides — the demand for control-based responsibility and the actual practice of luck-sensitive judgment — without resolving them. Why does he leave the tension open?",
      tradition: "analytic",
      difficulty: "advanced",
    },
    {
      author: "Carol Gilligan",
      title: "In a Different Voice, Chapter 2",
      excerpt: "1982. 'Images of Relationship': the two moral orientations — justice and care.",
      note: "Gilligan's methodology is controversial. Identify her evidence and assess whether it supports her conclusions about gendered moral reasoning.",
      tradition: "modern",
      difficulty: "advanced",
    },
    {
      author: "Emmanuel Levinas",
      title: "Otherwise Than Being, Chapter 4 ('Substitution')",
      excerpt: "1974. The most difficult but most important chapter: on infinite substitution for the Other.",
      note: "Levinas's style is intentionally non-systematic. Try to identify the core argument despite the style. What does 'substitution' mean?",
      tradition: "jewish",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,

    openingHook: {
      description: "The Jim case — present without attribution. Take a vote.",
      prompt:
        "Tell the Jim story without mentioning Williams. Take a vote: who would shoot the one prisoner? Who would refuse? Ask those who refuse to explain why. Record their reasons. Then reveal: the utilitarian answer is to shoot. What is wrong with that answer? This launches the Williams discussion.",
      durationMinutes: 12,
    },

    lectureOutline: [
      {
        heading: "Williams's integrity objection to utilitarianism",
        points: [
          "The Jim case and the George case.",
          "The concept of ground projects: what constitutes identity.",
          "Why impartial optimization violates integrity.",
          "Is this a limitation of utilitarianism or a feature of all impartial theories?",
        ],
        durationMinutes: 18,
      },
      {
        heading: "Moral luck: Nagel's challenge",
        points: [
          "Four types of moral luck.",
          "The control principle: responsibility tracks what we control.",
          "Why we don't actually apply the control principle consistently.",
          "What this implies for punishment, forgiveness, and moral judgment.",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Care ethics: Gilligan's alternative",
        points: [
          "Kohlberg's justice model and its limitations.",
          "Care ethics: particularity over principle.",
          "Feminist critique of the autonomous-individual assumption in mainstream ethics.",
          "Neo-Aristotelian responses: care as a virtue?",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Levinas: infinite responsibility and the third party",
        points: [
          "Why Levinas refuses to systematize ethics.",
          "Infinite responsibility as the foundation of all ethical systems.",
          "The third party and the emergence of justice.",
          "The Jewish resonance: lev's reading of na'aseh v'nishma.",
        ],
        durationMinutes: 15,
      },
    ],

    textEncounter: {
      description: "Williams on integrity vs. Levinas on infinite responsibility.",
      passage:
        "WILLIAMS (1973): 'It is absurd to demand of such a man … that he should just step aside from his own project and decision and acknowledge the decision which utilitarian calculation requires. It is to alienate him in a real sense from his actions and the source of his action in his own convictions.' LEVINAS (OTB, 1974): 'I am responsible for the Other without waiting for reciprocity, were I to die for it. Reciprocity is his affair … The I always has one responsibility more than all the others.'",
      source: "Williams, 'A Critique of Utilitarianism' (1973); Levinas, Otherwise Than Being (1974)",
      readingQuestions: [
        "Williams says I have the right not to have my identity subsumed by impartial calculation. Levinas says my responsibility to the Other is infinite. Can both be right?",
        "Williams protects the self from ethical demands. Levinas gives the self over to them. Is there a third option between self-protection and self-dissolution?",
        "How would each thinker respond to the Jim case? Would they agree on what Jim should do?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "Full class: If moral luck is real, should we revise our practices of punishment and blame? Or does the fact that we can't help responding to moral luck tell us something important about the nature of ethics?",
        type: "full-class",
        depthLevel: "advanced",
      },
      {
        prompt:
          "Small groups: Can care ethics be a complete moral theory — not just a corrective to principle-based ethics? What cases would it handle well? What cases would it handle poorly?",
        type: "small-group",
        depthLevel: "advanced",
      },
    ],

    crossTraditionBridge: {
      description: "Connect care ethics with Jewish ethics of hesed (loving-kindness).",
      connections: [
        {
          from: "Gilligan's care ethics",
          to: "Jewish hesed (loving-kindness)",
          link: "Both center ethical life on responsive, particular care for others rather than on abstract principle. Hesed in Proverbs and the prophets is the disposition to respond to need with attentiveness — not because rules require it, but because the relationship demands it.",
        },
        {
          from: "Williams's integrity",
          to: "Jewish concept of kovod ha-briot (human dignity)",
          link: "Both protect the person from being dissolved into an instrument of others' good. Kovod ha-briot in halakhic reasoning can override rabbinic prohibitions — suggesting that personal integrity is treated as a genuine value within the Jewish legal system.",
        },
      ],
      durationMinutes: 8,
    },

    closingSynthesis: {
      description: "Return to the Jim vote. Has anyone changed their mind?",
      exitTicket:
        "In two sentences: 'Williams and Levinas are both critiquing impartiality, but they reach opposite conclusions about the self. Williams ___. Levinas ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
