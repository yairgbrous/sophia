import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "free-will-and-determinism-intermediate",
  topicSlug: "free-will-and-determinism",
  level: "intermediate",
  title: "Neuroscience, Moral Responsibility, and the Will",
  subtitle: "What brain science does — and doesn't — tell us about freedom",
  traditions: ["analytic", "jewish", "modern"],
  estimatedMinutes: 70,

  learningGoals: [
    "Understand Libet's experiments and what they suggest about conscious will.",
    "Distinguish Frankfurt's hierarchical account of free will from simple desire-satisfaction.",
    "Reconstruct the reactive attitudes argument (Strawson) for why free will talk cannot be revised away.",
    "Engage with halakhic responsa that grapple with diminished responsibility.",
    "Assess whether neuroscience refutes free will or simply describes its neural correlates.",
  ],

  keyConcepts: [
    {
      term: "Readiness Potential (Bereitschaftspotential)",
      tradition: "analytic",
      definition: "Benjamin Libet's (1983) experiments: brain activity predicting voluntary movement begins 500ms before the subject's conscious awareness of the intention to move. This was widely interpreted as showing that 'conscious will' follows rather than initiates action — the decision is made unconsciously before we know it.",
      sourceText: "Benjamin Libet et al., 'Time of Conscious Intention to Act in Relation to Onset of Cerebral Activity,' Brain (1983)",
    },
    {
      term: "Second-Order Volitions",
      tradition: "analytic",
      definition: "Harry Frankfurt's (1971) hierarchical account of will: having free will means your *second-order* desires align with your first-order actions. An addict who wants to want to be free of addiction but cannot resist the drug lacks free will not because they're determined but because their will is structurally split.",
      sourceText: "Harry Frankfurt, 'Freedom of the Will and the Concept of a Person' (1971)",
    },
    {
      term: "Reactive Attitudes",
      tradition: "analytic",
      definition: "P.F. Strawson's (1962) argument: our practices of moral praise, blame, resentment, and gratitude are expressions of an interpersonal stance that cannot simply be revised by learning that actions are determined. These 'reactive attitudes' are constitutive of human relationships — determinism cannot touch them.",
      sourceText: "P.F. Strawson, 'Freedom and Resentment' (1962)",
    },
    {
      term: "Ones and Mutar (אוֹנֶס וּמֻתָּר)",
      tradition: "jewish",
      definition: "The halakhic principle that one who acts under coercion (ones) is exempt from legal liability. The rabbis extended this to cases of psychological compulsion: a person with an uncontrollable compulsion may be treated as acting under ones. This is an ancient form of diminished responsibility doctrine.",
      sourceText: "Talmud Bavli, Nedarim 27a; various responsa literature",
    },
    {
      term: "Agent Causation",
      tradition: "analytic",
      definition: "The libertarian view (Roderick Chisholm, Timothy O'Connor) that free actions are caused by agents — not by prior events acting on the agent. The agent is a sui generis causal source. This is not randomness; it is a distinct kind of causation irreducible to event causation.",
    },
  ],

  narrative: `
## The Experiment That Shocked Everyone

In 1983, neuroscientist Benjamin Libet asked subjects to flex their wrist whenever they felt like it, while measuring both brain activity and the subject's report of when they first became aware of the intention to move.

The finding: **brain activity predicting the movement began about 500 milliseconds before the subject was aware of intending to move.**

The popular conclusion: free will is an illusion. Your brain "decides" before you know it. Conscious will is not the cause of action — it is an after-the-fact story the brain tells.

But is this conclusion warranted?

---

## What Libet's Experiments Actually Show

The neuroscientist's finding is real. The philosophical conclusion drawn from it is questionable.

First: Libet himself noted that subjects could "veto" the action after the readiness potential began — there is a 100–200ms window in which conscious will *could* override the tendency. Perhaps free will is not in the initiation but in the veto.

Second: the question "when did you first notice an intention?" is itself a philosophical puzzle. If intention is a neural process, there is no sharp line between "neural intention" and "conscious intention" — only an evolving process. Libet measured when subjects became aware of an intention, not when the intention began.

Third: the most fundamental point (Mele, 2014): **even if brain activity precedes conscious awareness, it does not follow that the action is not free**. Compatibilists would say: what matters is whether the action flows from the agent's own character and reasoning — not whether conscious awareness is milliseconds ahead of neural correlates.

Libet's experiments describe the *neural correlates* of action. They do not settle what freedom means.

---

## Frankfurt: Second-Order Volitions

Harry Frankfurt's (1971) hierarchical account is one of the most influential in analytic philosophy.

Consider the **wanton** — a person who acts on whatever desire is strongest, without reflection. The wanton is not unfree because she is determined; she is unfree because she has no stable self that evaluates her desires.

Compare the **unwilling addict** who wants to stop, hates their addiction, wishes they could be free — but cannot resist the drug. They have *second-order desires* (they want to not want the drug) that conflict with their first-order desires (the craving). This split is what makes them unfree — not mere determinism.

**Free will**, on Frankfurt's account, is structural: **your will is free when your second-order desires are satisfied — when the desires you act on are the ones you *endorse***.

This is a profound account: it locates freedom not in some metaphysical special causation but in the coherent self-governance of a hierarchically organized will.

The objection: who governs the second-order desires? A third-order desire? This threatens a regress. Frankfurt's response: at some point, the agent identifies with their desires without further reflection — the regress stops in wholehearted self-identification.

---

## Strawson: Reactive Attitudes Cannot Be Revised

P.F. Strawson (1962) approached free will from an entirely different angle: **human practices**.

Suppose determinism is true. Should we therefore abandon our practices of praise, blame, gratitude, resentment, and love — since everyone is merely doing what they were caused to do?

Strawson's answer: **these reactive attitudes are not based on a theory of freedom** — they are expressions of an interpersonal stance that is constitutive of what it is to be in relationship with other persons. To abandon them would not be rational revision; it would be a retreat from human connection altogether.

When I blame you for hurting me, I am not making a metaphysical claim about uncaused causation. I am expressing my natural, appropriate response to what you did *to me*. This response can be modified in specific cases (you were coerced, you were ill, you didn't know) — but the general framework cannot be abandoned without ceasing to be in human relationships.

The implication: even if determinism is true, **the practice of holding each other responsible is not a mistake**. It is a human necessity.

---

## Jewish Law on Diminished Responsibility

The halakhic tradition developed a sophisticated doctrine of diminished responsibility long before modern psychiatry.

The principle of *ones* (coercion) holds that if a person acts under overwhelming external compulsion, they bear no legal liability. The rabbis extended this to cases of psychological compulsion — an uncontrollable impulse can in some circumstances be treated as *ones*.

The concept of *shoteh* (one who is mentally incompetent) further limits responsibility: a *shoteh* who causes harm is not held liable — responsibility requires a certain level of cognitive and volitional functioning.

Contemporary halakhic responsa have grappled with addiction, compulsive behavior, and psychiatric disorders: how much does diminished agency reduce religious responsibility? The answers are nuanced — but the framework consistently preserves both the ideal of full free agency (the basis of the entire mitzvah system) and the recognition that real people's agency is impaired in ways that require legal and moral accommodation.

---

## The Persistent Question

Libet says the brain decides before we know it. Frankfurt says freedom is structural, not metaphysical. Strawson says freedom-talk cannot be revised away. Halakha accommodates impaired agency while insisting on the ideal of full freedom.

These are not competing answers to the same question — they are answers to different questions. The question is which question you are asking.
`,

  discussionPrompts: [
    "Libet says brain activity precedes awareness of intention. Does this prove free will is an illusion — or does it only show that neural processes underlie mental ones (which we already knew)?",
    "Frankfurt's hierarchical account: think of a time when your first-order desire conflicted with your second-order desire. Were you free in that moment?",
    "Strawson says reactive attitudes (resentment, gratitude, love) cannot be revised by learning about determinism. Do you agree? Could you stop feeling resentment toward someone who hurt you if you became convinced they 'couldn't help it'?",
    "The halakhic tradition on ones (coercion): where is the line between psychological compulsion that diminishes responsibility and an ordinary bad choice? Who gets to draw it?",
    "Agent causation says free actions are caused by agents, not prior events. Is this coherent — or is an 'agent' just a shorthand for a complicated causal system?",
  ],

  readings: [
    {
      author: "Benjamin Libet",
      title: "'Unconscious Cerebral Initiative and the Role of Conscious Will in Voluntary Action' (1985)",
      excerpt: "Behavioral and Brain Sciences 8:4. Libet's own philosophical interpretation of his findings.",
      note: "Libet himself did not conclude that free will is an illusion. What position does he actually defend?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Harry Frankfurt",
      title: "'Freedom of the Will and the Concept of a Person' (1971)",
      excerpt: "Journal of Philosophy 68:1. The hierarchical account.",
      note: "Frankfurt distinguishes persons from mere 'wantons.' What makes a person different from a wanton? Is this a distinction you find compelling?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "P.F. Strawson",
      title: "'Freedom and Resentment' (1962)",
      excerpt: "Proceedings of the British Academy 48. The reactive attitudes argument.",
      note: "Strawson's argument is not about metaphysics but about human practice. What does it mean that his argument is 'pragmatic' rather than metaphysical?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,
    openingHook: {
      description: "Describe Libet's experiment and ask for reactions.",
      prompt: "Walk through the setup and findings. Ask: 'Does this prove free will is an illusion?' Take a show of hands. Use the disagreement to introduce the complexity: what exactly would it mean for free will to be an illusion?",
      durationMinutes: 10,
    },
    lectureOutline: [
      { heading: "Libet and the neuroscience of will", points: ["The readiness potential experiment.", "What Libet found and what he concluded.", "Three philosophical objections."], durationMinutes: 15 },
      { heading: "Frankfurt: hierarchical free will", points: ["First vs. second-order desires.", "The wanton and the unwilling addict.", "Free will as structural self-governance."], durationMinutes: 15 },
      { heading: "Strawson: reactive attitudes", points: ["The objective and participant stances.", "Why determinism can't touch reactive attitudes.", "Specific exemptions vs. general excusing."], durationMinutes: 15 },
      { heading: "Halakhic diminished responsibility", points: ["Ones (coercion) and its extensions.", "Shoteh and psychiatric disability.", "Contemporary responsa on compulsion."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Libet on the unconscious initiation vs. Frankfurt on second-order volitions.",
      passage: "LIBET (1985): 'The brain ... 'decides' to initiate or, at least, to prepare to initiate the act before there is any reportable subjective awareness that such a decision has taken place ... The role of conscious free will would be, then, not to initiate a voluntary act, but rather to control whether the act takes place.' FRANKFURT (1971): 'The person who is not free … is a person whose will is not his own … It is in securing the conformity of his will to his second-order volitions … that a person exercises freedom of the will.'",
      source: "Libet (1985); Frankfurt, 'Freedom of the Will' (1971)",
      readingQuestions: ["Libet allows for conscious veto. Frankfurt allows for structured self-governance. Do these together give us enough freedom for moral responsibility?", "What would Frankfurt say about Libet's experiments? Does the neural precedence of action challenge Frankfurt's account?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "In pairs: construct one case where someone should clearly be excused from moral responsibility (Strawson's objective stance) and one where they should not. Where is the line?", type: "pair", depthLevel: "intermediate" },
      { prompt: "Full class: If the halakhic tradition can accommodate diminished responsibility within a free-will framework, does that show that halakha is philosophically sophisticated — or that it has a convenient escape hatch?", type: "full-class", depthLevel: "intermediate" },
    ],
    crossTraditionBridge: {
      description: "Frankfurt's structured will and Musar's character ethics.",
      connections: [
        { from: "Frankfurt's second-order volitions (the will one endorses)", to: "Musar's cultivation of middot (character traits)", link: "Both locate freedom not in some metaphysical special causation but in the alignment of one's will with one's endorsed values. Musar's practices create second-order volitions — habits of self-reflection that align first-order actions with what one actually wants to be." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the Libet vote.",
      exitTicket: "In one sentence: 'Libet's experiments (do / do not) refute free will because ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
