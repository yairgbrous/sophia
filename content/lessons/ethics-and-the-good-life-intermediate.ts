import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "ethics-and-the-good-life-intermediate",
  topicSlug: "ethics-and-the-good-life",
  level: "intermediate",
  title: "Moral Realism, Relativism, and the Source of Obligation",
  subtitle: "Are moral facts discovered or invented?",
  traditions: ["analytic", "jewish", "modern", "greek"],
  estimatedMinutes: 70,

  learningGoals: [
    "Distinguish moral realism, anti-realism, and relativism as positions in metaethics.",
    "Evaluate the Euthyphro dilemma and its implications for divine command theory.",
    "Analyze Hume's is-ought gap and what it implies for grounding ethics.",
    "Reconstruct Levinas's account of moral obligation as arising from the Other.",
    "Identify what is at stake in the debate about moral foundations for real ethical disagreements.",
  ],

  keyConcepts: [
    {
      term: "Moral Realism",
      tradition: "analytic",
      definition:
        "The view that moral facts exist independently of what anyone thinks or feels about them. 'Torturing children for fun is wrong' is true in the same way 'the Earth orbits the Sun' is true — not because we believe it, but because it is a fact about the world.",
    },
    {
      term: "Euthyphro Dilemma",
      tradition: "greek",
      definition:
        "Plato's challenge: Is something good because God commands it, or does God command it because it is good? If the former, morality is arbitrary (God could command torture). If the latter, there is a standard independent of God — which challenges divine authority. The dilemma applies to any attempt to ground morality in divine will.",
      sourceText: "Plato, Euthyphro 10a",
    },
    {
      term: "Is-Ought Gap (Hume's Guillotine)",
      tradition: "modern",
      definition:
        "David Hume's observation (1739) that arguments about what *is* (descriptive facts) cannot by themselves establish what *ought* to be (normative claims). Every ethical argument that moves from facts to values makes an illicit leap.",
      sourceText: "David Hume, A Treatise of Human Nature III.1.1 (1739)",
    },
    {
      term: "Divine Command Theory",
      tradition: "jewish",
      definition:
        "The view that moral obligations are constituted by God's commands. Something is obligatory because God has commanded it, wrong because God has forbidden it. Associated with Ockham, and in a nuanced form with the idea that God's will is the source of Torah's binding character.",
    },
    {
      term: "Error Theory",
      tradition: "analytic",
      definition:
        "J.L. Mackie's (1977) view that moral claims purport to be objective facts but all such claims are false — because there are no objective moral facts. We use moral language as if it describes a realm of objective values, but no such realm exists.",
      sourceText: "J.L. Mackie, Ethics: Inventing Right and Wrong (1977)",
    },
    {
      term: "Moral Particularism",
      tradition: "analytic",
      definition:
        "Jonathan Dancy's view that there are no universal moral principles — features that make an action wrong in one context can make it right in another. Moral reasoning is always context-sensitive. This challenges both Kant and rule-based ethics generally.",
    },
  ],

  narrative: `
## Before Ethics: Where Does Moral Obligation Come From?

Before asking "what should I do?", there is a deeper question: **why should I do anything at all?**

Moral philosophy typically takes for granted that there are genuine moral obligations — that it really is wrong to lie, to harm the innocent, to break promises. But *why* is it wrong? Where does the "wrong" come from?

This is the question of **metaethics** — not what is right, but what *makes* things right or wrong.

---

## The Euthyphro Dilemma: God and Morality

One natural answer: God commands it. Lying is wrong because God forbids it. This is **divine command theory**.

Plato challenged this in the dialogue *Euthyphro* with a question that has never been fully answered:

> *"Is something holy because the gods love it, or do the gods love it because it is holy?"*
> — Plato, Euthyphro 10a

Translated into moral terms: **Is something good because God commands it, or does God command it because it is good?**

If good = whatever God commands: then morality is arbitrary. God could have commanded cruelty, and cruelty would have been good. Moreover, it makes "God is good" trivially true — God is just doing what God commands, whatever that happens to be.

If God commands it because it is good: then there is a standard independent of God by which even God's commands are evaluated. God is not the source of morality — God is at best a reliable reporter of moral facts that exist independently.

**Jewish responses** to Euthyphro have been varied. Maimonides took something like the second horn: reason can in principle discover moral truths, and God's commands generally align with rational morality (the Torah is *also* accessible to reason, not only to revelation). Later thinkers like Ockham (in the Christian tradition) took the first horn: God's will is the source of morality.

The modern philosopher Robert Adams (1999) proposed a sophisticated third option: God's commands are not arbitrary because God's nature is necessarily and essentially good — God cannot command cruelty because cruelty is contrary to God's own nature. So morality is grounded in God's nature, not in God's arbitrary will.

---

## Hume's Guillotine: The Is-Ought Gap

David Hume noticed something in 1739 that has troubled ethicists ever since. In every moral argument he examined, there was a subtle jump: from statements about what *is* to conclusions about what *ought* to be.

Example: "Humans naturally cooperate in groups. Therefore we *ought* to cooperate."

The word "therefore" is doing illicit work. The fact that something is natural doesn't mean it is good. Cancer is natural. So is infanticide in some animal species. "Natural" does not imply "ought."

Hume's challenge: **no set of purely factual premises can logically entail a normative conclusion without a normative premise already smuggled in.**

This threatens every attempt to ground ethics in:
- Nature (evolutionary ethics)
- God's commands (you first need the premise "we ought to obey God")
- Reason (you first need the premise "we ought to do what reason requires")
- Consequences (you first need the premise "we ought to maximize well-being")

The Humean challenge is not that ethics is impossible but that every ethical theory needs an irreducible normative foundation — a starting point it cannot prove.

---

## Mackie's Error Theory

J.L. Mackie (1977) went the furthest: **all moral claims are false**. Not because we're morally ignorant, but because moral claims purport to describe objective moral facts (moral realism) — and no such facts exist.

When we say "slavery is wrong," we are speaking as if there is some external fact in the world — the wrongness of slavery — that our statement tracks. But Mackie argues there are no such "queer" entities as objective moral values. The feeling of objectivity is an illusion.

What are we doing when we make moral claims? According to **expressivism** (A.J. Ayer, later R.M. Hare): we are not describing facts but expressing attitudes and issuing prescriptions. "Slavery is wrong" means something like: "Boo to slavery!" or "Don't do it!"

The problem: expressivism makes moral disagreement look like merely different tastes. But moral disagreements feel different from taste disagreements. If you say chocolate is better than vanilla, I might find that strange but I won't say you're *wrong* in a deep sense. If you say slavery is permissible, I want to say you're *wrong* — not just that we have different preferences.

---

## Levinas: Obligation from the Other's Face

Levinas offers a radically different answer to Hume's challenge. The source of moral obligation is not in facts about nature, God's commands, or rational principles. It is in the **face of the Other**.

Before I can reason about morality, before I adopt any principles, the face of another person already makes a claim on me: "Do not kill me." This is not an inference from facts. It is an immediate, pre-theoretical encounter with an obligation I did not choose.

For Levinas, this prior vulnerability to obligation is what makes moral philosophy possible at all. The question is not "how do I derive 'ought' from 'is'?" — it is "how can I resist the demand that the Other's face already places on me before I begin to theorize?"

The Jewish dimension: Levinas explicitly grounds this in the Jewish notion of *responsibility for the Other* — a responsibility that is infinite, prior to freedom, and not chosen. The commandment "Love your neighbor" is not derived from a theory — it *is* the foundation.

---

## Why This Matters

These debates are not purely academic. They shape:

- **Law**: Are human rights real facts, or social conventions? If Mackie is right, the Universal Declaration of Human Rights is a powerful piece of propaganda — but not literally true.
- **Holocaust remembrance**: After Auschwitz, Levinas and others asked: how do we ground the absolute prohibition against genocide if there are no objective moral facts?
- **Interfaith dialogue**: If morality is grounded in God's commands and different traditions have different commands, is moral dialogue between traditions possible?

The question of moral foundations is not abstract. It determines whether "this is wrong" means something — or just means "I don't like this."
`,

  discussionPrompts: [
    "Which horn of the Euthyphro dilemma is worse: an arbitrary God whose commands define goodness, or a standard of goodness independent of God? Can Adams' response (God's nature is essentially good) escape both horns?",
    "Hume says you can't derive 'ought' from 'is.' Try to construct a moral argument without any normative premise. Can it be done? What does failure tell us?",
    "Mackie says all moral claims are false. If he is right, what does it mean to call the Holocaust a moral crime? Can we still condemn it without moral realism?",
    "Levinas grounds moral obligation in the Other's face — a pre-theoretical encounter. Is this more or less convincing than grounding it in God's commands, natural facts, or rational principles?",
    "Moral relativism says what is right is relative to culture. Can you think of a cultural practice that you believe is wrong regardless of cultural context? What does your certainty rest on?",
  ],

  readings: [
    {
      author: "Plato",
      title: "Euthyphro 7a–11b",
      excerpt: "The core exchange on whether the holy is holy because the gods love it.",
      note: "Notice that Socrates doesn't take either horn — he presses Euthyphro to define the 'holy' first. What does this tell us about the dilemma's framing?",
      tradition: "greek",
      difficulty: "intermediate",
    },
    {
      author: "David Hume",
      title: "A Treatise of Human Nature, Book III Part 1 Section 1",
      excerpt: "1739. The famous passage on the is-ought gap.",
      note: "This passage is only three paragraphs. Read it three times. The importance is out of proportion to its length.",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "J.L. Mackie",
      title: "Ethics: Inventing Right and Wrong, Chapter 1",
      excerpt: "1977. 'The Subjectivity of Values.'",
      note: "Identify Mackie's 'argument from relativity' and his 'argument from queerness.' Which is stronger?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Emmanuel Levinas",
      title: "Ethics and Infinity, Chapter 7 ('The Face')",
      excerpt: "Interview with Philippe Nemo (1982). The clearest statement of Levinas's ethics in accessible form.",
      note: "This is Levinas at his most accessible. Focus on what he means by the 'face' and why it generates infinite obligation.",
      tradition: "jewish",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,

    openingHook: {
      description: "Ask students: 'Is it wrong to torture a child for fun?'",
      prompt:
        "After the class says yes, ask: 'How do you know?' Accept all answers — it's natural, God says so, reason tells us, it causes harm. Write each answer on the board. Then say: 'Each of these answers is a metaethical position. By the end of today, you'll know their names — and their problems.'",
      durationMinutes: 8,
    },

    lectureOutline: [
      {
        heading: "What is metaethics? The question behind the questions.",
        points: [
          "First-order ethics: what should I do?",
          "Metaethics: what makes anything right or wrong? Are moral claims true or false?",
          "Three positions: realism (moral facts exist), anti-realism (they don't), relativism (they're culture-relative).",
        ],
        durationMinutes: 10,
      },
      {
        heading: "The Euthyphro dilemma",
        points: [
          "Divine command theory and both horns of the dilemma.",
          "Adams's sophisticated response: God's essential nature.",
          "Jewish responses: Maimonides on the rationality of Torah.",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Hume's is-ought gap and its implications",
        points: [
          "Every moral theory needs an irreducible normative foundation.",
          "What this implies for naturalistic ethics, religious ethics, rationalist ethics.",
          "The practical response: reflective equilibrium (Rawls).",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Mackie's error theory and the alternative: Levinas",
        points: [
          "Error theory: moral claims are systematically false.",
          "Expressivism: moral claims express attitudes, not facts.",
          "Levinas: obligation precedes theory — the face of the Other.",
        ],
        durationMinutes: 15,
      },
    ],

    textEncounter: {
      description: "Hume's is-ought passage and the Euthyphro dilemma back to back.",
      passage:
        "HUME (Treatise III.1.1): 'I have always remark'd, that the author proceeds for some time in the ordinary way of reasoning, and establishes the being of a God, or makes observations concerning human affairs; when of a sudden I am surpriz'd to find, that instead of the usual copulations of propositions, is, and is not, I meet with no proposition that is not connected with an ought, or an ought not.' PLATO (Euthyphro 10a): 'Is what is holy holy because the gods approve it, or do they approve it because it is holy?'",
      source: "Hume, Treatise (1739); Plato, Euthyphro",
      readingQuestions: [
        "Hume says there is a logical gap between descriptive and normative claims. Does the Euthyphro dilemma illustrate this gap? How?",
        "If you accept Hume's point, can you still maintain that moral claims are objectively true? What would moral realism have to say about Hume's challenge?",
        "Does Levinas's account of obligation-from-the-face avoid Hume's guillotine — or does it also require a normative premise?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "In pairs: construct the strongest argument for moral relativism. Then steelman the strongest response. Report back to the class.",
        type: "pair",
        depthLevel: "intermediate",
      },
      {
        prompt:
          "Full class: If Mackie's error theory is true, what practical difference does it make? Should it change how we act, legislate, or treat each other?",
        type: "full-class",
        depthLevel: "intermediate",
      },
    ],

    crossTraditionBridge: {
      description: "Connect Levinas's ethics-first approach with the Jewish tradition of Torah as prior to philosophy.",
      connections: [
        {
          from: "Levinas's pre-theoretical obligation",
          to: "Na'aseh v'nishma (we will do and we will hear)",
          link: "At Sinai, Israel says 'we will do' before 'we will hear' — obligation precedes comprehension. Levinas sees this as the paradigm of genuine ethical relation: the Other's claim on me comes before I can evaluate it.",
        },
      ],
      durationMinutes: 7,
    },

    closingSynthesis: {
      description: "Return to the opening. Have each student's answer mapped to a metaethical position.",
      exitTicket:
        "In one sentence: 'The strongest objection to my moral view is ___, and I ___deal with it by ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
