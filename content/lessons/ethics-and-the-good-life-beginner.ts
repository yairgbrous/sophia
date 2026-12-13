import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "ethics-and-the-good-life-beginner",
  topicSlug: "ethics-and-the-good-life",
  level: "beginner",
  title: "How Should We Live?",
  subtitle: "Aristotle, Musar, and the question of character",
  traditions: ["greek", "jewish", "modern", "african"],
  estimatedMinutes: 55,

  learningGoals: [
    "Define eudaimonia and explain why Aristotle thinks it is the highest human good.",
    "Identify the difference between virtue ethics, deontology, and consequentialism.",
    "Understand the Musar movement's approach to ethical character development.",
    "Connect Ubuntu philosophy's relational ethics with and distinguish it from Greek virtue.",
    "Apply at least one ethical framework to a real moral dilemma.",
  ],

  keyConcepts: [
    {
      term: "Eudaimonia (εὐδαιμονία)",
      tradition: "greek",
      definition:
        "Usually translated 'happiness' or 'flourishing,' but literally 'good spirit.' For Aristotle, eudaimonia is not a feeling but an activity — living and acting in accordance with virtue (arete). It is the highest human good, the goal toward which all other goals point.",
      sourceText: "Aristotle, Nicomachean Ethics I.7, 1098a16",
    },
    {
      term: "Arete (ἀρετή)",
      tradition: "greek",
      definition:
        "Virtue or excellence — the characteristic excellence of a thing. For Aristotle, human virtue is the characteristic excellence of a human being: reasoning and acting well over a lifetime. Virtues are habits acquired through practice, not innate qualities.",
    },
    {
      term: "Middot (מִדּוֹת)",
      tradition: "jewish",
      definition:
        "Hebrew for 'character traits' or 'measures.' The Musar tradition focuses on cultivating positive middot — humility, patience, honesty, generosity — as the central task of Jewish ethical and spiritual life. Musar teaches that ethical transformation requires sustained self-examination.",
      sourceText: "Rabbi Israel Salanter (1810–1883), founder of the Musar movement",
    },
    {
      term: "Categorical Imperative",
      tradition: "modern",
      definition:
        "Immanuel Kant's (1785) supreme principle of morality: 'Act only according to that maxim by which you can at the same time will that it should become a universal law.' Ethics is about duty and rational principle, not about consequences or character.",
      sourceText: "Kant, Groundwork for the Metaphysics of Morals (1785)",
    },
    {
      term: "Ubuntu",
      tradition: "african",
      definition:
        "A Nguni Bantu concept meaning 'I am because we are' or 'a person is a person through other persons.' Ubuntu grounds ethics in communal relationship rather than individual virtue or duty. Personhood is not prior to community — it is constituted by it.",
    },
    {
      term: "Consequentialism",
      tradition: "modern",
      definition:
        "The view that the moral worth of an action is determined entirely by its consequences. The most famous version is utilitarianism (Bentham, Mill): the right action is the one that maximizes overall well-being.",
    },
  ],

  narrative: `
## The Question You Can't Avoid

You are going to live some way. You have no choice about that. The question is only: *how?*

That is the question ethics asks. Not "what are the rules?" — but "what kind of person should I be, and what kind of life is worth living?"

Different traditions have given radically different answers. Let's meet them.

---

## Aristotle: The Life of Flourishing

Aristotle (384–322 BCE) was Plato's student, Alexander the Great's teacher, and one of the most systematic thinkers in history. His *Nicomachean Ethics* opens with an observation that seems obvious: **everything we do, we do for some reason**.

We eat to satisfy hunger. We study to get knowledge. We get knowledge to understand the world. We understand the world to — what? Everything points toward something further. Is there a final point, something we want *for its own sake*, not as a means to something else?

Aristotle says yes: **eudaimonia**. We do everything for the sake of flourishing. And the remarkable thing is: not because we were told to, but because that is what we *are*. A good knife cuts well. A good eye sees well. A good human being lives well — in accordance with what is distinctly human: **reason and virtue**.

### What is a virtue?

A virtue (*arete*) is a stable disposition to act, feel, and reason well. Not just doing the right thing occasionally — but having a character shaped by good habits so that you naturally tend toward what is good.

The virtue of courage, for example, is not fearlessness. It is **the right response to fear** — not too much (recklessness), not too little (cowardice), but the appropriate response in the appropriate circumstances.

Aristotle calls this the **doctrine of the mean**: virtue is a mean between two vices, one of excess and one of deficiency. For generosity: the vices are miserliness (too little) and profligacy (too much). For confidence: the vices are cowardice and recklessness.

> *"We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts."*
> — Aristotle, Nicomachean Ethics II.1, 1103b1

Virtue is not a theory — it is a **habit**. You become courageous by doing courageous things. You become honest by telling the truth when it costs you something.

---

## The Jewish Tradition: Musar and Middot

In 19th-century Lithuania, Rabbi Israel Salanter started a movement that would transform Jewish ethical thinking. The **Musar movement** was not primarily concerned with knowing the rules of Torah. It was concerned with *becoming* a person who naturally acts with integrity, generosity, and humility.

The central concept is **middot** — character traits. The Musar teachers identified specific traits to cultivate (humility, patience, equanimity, truth) and specific traits to uproot (pride, anger, envy). They developed specific practices: meditation on ethical texts, self-examination journals, repeated reflection on one's failures.

What is philosophically interesting about Musar is its emphasis on the **unconscious** sources of ethical failure. Rabbi Salanter read Kant and found him impressive — but incomplete. Kant thought that knowing the right principle was enough. Salanter disagreed: we can know perfectly well what is right and still fail to act on it, because our emotional patterns and habits pull us elsewhere. Ethical transformation requires not just intellectual insight but **psychological work**.

> *"One must not think that the perfection of Torah and Wisdom is sufficient without the perfection of character — it is the foundation of all Torah."*
> — Rabbi Yisrael Salanter

This is remarkably similar to Aristotle: both insist that ethical development is a matter of **character**, not just knowledge of principles.

---

## Kant: Duty Over Character

Immanuel Kant (1724–1804) disagreed with both. For Kant, what makes an action morally good is not its consequences, not the character it expresses, but whether it is done **from duty**.

His test: Can I universalize this action? If I want to lie to get out of trouble, can I will that *everyone* lie to get out of trouble? Obviously not — if everyone lied whenever it suited them, the institution of promise-keeping would collapse. So lying is wrong, not because it has bad consequences (sometimes it doesn't), but because it cannot be universalized.

This is the **categorical imperative**: act only on principles you could will to be universal laws.

The strength of Kant's view: it treats every person as an end in themselves, never merely as a means. It captures the intuition that some things are just *wrong*, regardless of consequences.

The weakness: sometimes the consequences matter enormously. If lying to a murderer at the door saves an innocent life, is it really wrong?

---

## Ubuntu: I Am Because We Are

Western ethics — Greek, Kantian, utilitarian — tends to start with the **individual** and ask how individuals should relate to each other. The African philosophical tradition of **Ubuntu** starts differently.

Ubuntu says: personhood is not prior to community. You do not first exist as an individual and then join a society. You become a person *through* your relationships. Your language, your values, your sense of self — all of this is constituted by the web of relationships you inhabit.

This has ethical implications: I cannot flourish at the expense of my community. My good is not separate from my neighbor's good. The question "how should I live?" cannot be answered in isolation from "how should we live together?"

> *"Umuntu ngumuntu ngabantu"* (Zulu) — a person is a person through other persons.

---

## Which Framework Is Right?

Here's a helpful comparison:

| Framework | Key Question | Moral Unit | Key Thinker |
|---|---|---|---|
| Virtue Ethics | What kind of person should I be? | Character | Aristotle, Musar |
| Deontology | What is my duty? | The act | Kant |
| Consequentialism | What outcome does this produce? | Consequences | Mill, Bentham |
| Ubuntu | How do we flourish together? | Community | African tradition |

Most real moral situations require all four perspectives. The question is which framework to weight most heavily — and in what circumstances.
`,

  discussionPrompts: [
    "Aristotle says virtue is a habit, not a feeling. Can you think of a time when you did the right thing even though you didn't feel like it? Did it feel virtuous — or just dutiful?",
    "Musar teaches that knowing what is right is not enough — we also need to transform our emotional habits. Do you agree? Can you think of a case where you knew the right thing but your habits pulled you elsewhere?",
    "Kant says lying is always wrong because it cannot be universalized. Can you construct a case where lying seems clearly morally required? Does that refute Kant, or does Kant have an answer?",
    "Ubuntu says 'I am because we are' — personhood is constituted by community. Does this mean there is no self apart from society? What does it mean for individual rights?",
    "Which ethical framework — virtue, duty, consequences, community — do you find most compelling for everyday decisions? For extreme moral dilemmas?",
  ],

  readings: [
    {
      author: "Aristotle",
      title: "Nicomachean Ethics, Book I ch. 7 and Book II ch. 1",
      excerpt: "I.7: on eudaimonia as the highest good. II.1: on how virtues are acquired through habit.",
      note: "Pay attention to the function argument: how does Aristotle move from 'this is the function of a human being' to 'this is what a good human being does'?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Rabbi Israel Salanter",
      title: "Iggeret HaMusar (The Musar Letter, 1858)",
      excerpt: "The founding document of the Musar movement. Available in English translation.",
      note: "Notice how Salanter uses emotional and psychological categories alongside halachic ones — this is unusual in 19th-century rabbinic writing.",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "Immanuel Kant",
      title: "Groundwork for the Metaphysics of Morals, Section 1",
      excerpt: "1785. 'Nothing in the world — indeed, nothing even beyond the world — can possibly be conceived which could be called good without qualification except a good will.'",
      note: "Kant opens with the 'good will.' Before reading further, write what you think he means — then compare with his actual argument.",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Desmond Tutu",
      title: "No Future Without Forgiveness, Chapter 2",
      excerpt: "2000. Ubuntu in the context of post-apartheid South Africa and the Truth and Reconciliation Commission.",
      note: "How does the ubuntu concept shape Tutu's approach to justice and forgiveness?",
      tradition: "african",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 75,

    openingHook: {
      description: "The trolley problem — the classic moral dilemma.",
      prompt:
        "Present the trolley problem: a runaway trolley is heading toward five people. You can pull a lever to divert it to a sidetrack where it will kill one person. Do you pull the lever? Then: a large man is on a bridge above the trolley. You can push him off — his body will stop the trolley, saving five but killing one. Same outcome — do you pull the lever? Most people say yes to the first and no to the second. Why? This intuition gap sets up the difference between consequentialism (same outcome = same choice) and deontology/virtue ethics.",
      durationMinutes: 10,
    },

    lectureOutline: [
      {
        heading: "Aristotle on eudaimonia and virtue",
        points: [
          "The function argument: what is the distinctive function of a human being?",
          "Eudaimonia as activity, not state.",
          "The doctrine of the mean: virtue between two vices.",
          "Why virtue requires practice, not just knowledge.",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Musar: character transformation as the core of Jewish ethics",
        points: [
          "Rabbi Salanter's critique of pure intellectualism in ethics.",
          "Middot as the target of ethical development.",
          "The role of unconscious habits in moral failure.",
          "Musar practices: journaling, meditation, slow repetition of ethical texts.",
        ],
        durationMinutes: 12,
      },
      {
        heading: "Kant's deontology: duty and the categorical imperative",
        points: [
          "The good will as the only unconditional good.",
          "Acting from duty vs. acting in accordance with duty.",
          "The universalizability test.",
          "Treating persons as ends, never merely as means.",
        ],
        durationMinutes: 12,
      },
      {
        heading: "Ubuntu: community as the ground of ethics",
        points: [
          "The relational constitution of personhood.",
          "Ethical implications: my flourishing is bound up with yours.",
          "Ubuntu and the Truth and Reconciliation Commission.",
        ],
        durationMinutes: 8,
      },
    ],

    textEncounter: {
      description: "Aristotle on virtue as habit vs. Kant on the good will.",
      passage:
        "ARISTOTLE (NE II.1, 1103a33): 'The virtues we get by first exercising them, as also happens in the case of the arts. For the things we have to learn before we can do them, we learn by doing them … by doing just acts we come to be just, by doing self-controlled acts we come to be self-controlled.' KANT (Groundwork, Section 1): 'Nothing in the world … can possibly be conceived which could be called good without qualification except a good will … A good will is not good because of what it performs or effects … it is good in itself.'",
      source: "Aristotle, Nicomachean Ethics II.1; Kant, Groundwork (1785)",
      readingQuestions: [
        "Aristotle says we become just by doing just acts. Kant says what matters is the will, not the act. Can both be right?",
        "If Aristotle is right, can someone with bad character ever do something genuinely morally good?",
        "If Kant is right, does the actual outcome of our actions matter morally?",
        "Which framework is more demanding? Which is more realistic?",
      ],
      durationMinutes: 13,
    },

    discussionPrompts: [
      {
        prompt:
          "In pairs: each person describes a moral decision they made in the last month. Analyze: was the decision driven by virtue, duty, consequences, or community? Or a mix?",
        type: "pair",
        depthLevel: "beginner",
      },
      {
        prompt:
          "Full class: Musar teaches that emotional habits are as important as moral knowledge. Do you agree? Can you teach someone to be generous, or only to know what generosity requires?",
        type: "full-class",
        depthLevel: "beginner",
      },
    ],

    crossTraditionBridge: {
      description: "Show how Aristotle's virtue and Musar middot share deep structural similarities.",
      connections: [
        {
          from: "Aristotle's doctrine of the mean",
          to: "Musar's middot cultivation",
          link: "Both identify virtue as a disposition, both see it as acquired through practice, and both are concerned with the habitual tendencies of the whole person — not just the rational will.",
        },
        {
          from: "Ubuntu's relational personhood",
          to: "Jewish covenant community (brit)",
          link: "Both ground ethical identity in communal belonging — in Ubuntu, personhood itself is constituted communally; in Jewish covenant theology, the individual is embedded in a transgenerational moral community.",
        },
      ],
      durationMinutes: 5,
    },

    closingSynthesis: {
      description: "Return to the trolley problem. Apply each framework.",
      exitTicket:
        "Name the ethical framework you found most compelling today and one limitation of that framework that you could not dismiss.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
