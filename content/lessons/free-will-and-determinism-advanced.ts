import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "free-will-and-determinism-advanced",
  topicSlug: "free-will-and-determinism",
  level: "advanced",
  title: "Quantum Indeterminacy, Divine Foreknowledge, and the Illusion of Control",
  subtitle: "Hard incompatibilism, manipulation arguments, and Jewish free will theology",
  traditions: ["analytic", "jewish", "modern"],
  estimatedMinutes: 90,

  learningGoals: [
    "Reconstruct Derk Pereboom's hard incompatibilism and his 'four-case manipulation argument.'",
    "Evaluate whether quantum indeterminacy rescues libertarian free will.",
    "Analyze the theological problem of divine providence vs. human free will in Jewish sources.",
    "Engage with Kant's two-standpoint solution to the freedom/determinism conflict.",
    "Assess whether moral responsibility can survive without free will.",
  ],

  keyConcepts: [
    {
      term: "Hard Incompatibilism",
      tradition: "analytic",
      definition: "Derk Pereboom's position: free will is incompatible with both determinism and randomness; neither a deterministic world nor a world with quantum indeterminacy gives us the kind of freedom moral responsibility requires. We should revise our moral practices accordingly.",
      sourceText: "Derk Pereboom, Living Without Free Will (2001)",
    },
    {
      term: "Manipulation Argument",
      tradition: "analytic",
      definition: "Pereboom's four-case argument: if a person's behavior is manipulated by external agents to produce a specific action, we do not hold them responsible. But there is no principled moral difference between manipulation and normal causal determination. Therefore, determined agents are not responsible.",
      sourceText: "Pereboom, Living Without Free Will, Chapter 4",
    },
    {
      term: "Two Standpoints (Kant)",
      tradition: "modern",
      definition: "Kant's solution: from the standpoint of nature (phenomenal world), all events including actions are causally determined. From the standpoint of practical reason (noumenal world), we must regard ourselves as free — as rational agents who could have done otherwise. Both standpoints are legitimate; neither cancels the other.",
      sourceText: "Kant, Critique of Pure Reason A530–558/B558–586; Groundwork Section III",
    },
    {
      term: "Yidiat Elohim vs. Bechirah (יְדִיעַת אֱלֹהִים וּבְחִירָה)",
      tradition: "jewish",
      definition: "The classical Jewish formulation of the tension: 'God's knowledge and free choice — how are they reconciled?' (Rambam). The tension is not logical contradiction but mystery at the boundary of human understanding.",
      sourceText: "Maimonides, Hilchot Teshuvah 5:5; Gersonides, Wars of the Lord; Ibn Daud, Exalted Faith",
    },
    {
      term: "Sourcehood Incompatibilism",
      tradition: "analytic",
      definition: "The view that free will requires being the ultimate source of one's actions — not just acting from one's character, but that character itself not being determined by factors outside one's control. This is stronger than reasons-responsiveness or hierarchical accounts; it requires that the buck stop with the agent.",
    },
  ],

  narrative: `
## The Hardest Version of the Problem

Most philosophical discussions of free will end with compatibilism: freedom is compatible with determinism because what matters is not ultimate origination but the right kind of causal process. Act from your own values and reasoning, without coercion — that's enough for freedom and responsibility.

Derk Pereboom is not satisfied. His manipulation argument is designed to show that compatibilism is not enough — and that the conclusion we should draw is that no one is ultimately morally responsible for anything.

---

## Pereboom's Manipulation Argument

Consider four cases, gradually reducing the manipulation:

**Case 1**: Neuroscientists directly stimulate a subject's brain, causing him to deliberate and act in a specific way. He is unaware. We do not hold him responsible.

**Case 2**: The subject was designed from childhood by scientists who installed the values and reasoning patterns that led to the action. No direct stimulation — just character formation. We do not hold him responsible.

**Case 3**: The subject was raised in a community whose values and practices were designed by social engineers to produce exactly this kind of person. We do not hold him responsible (or if we do, the intuition is shakier).

**Case 4**: Normal causal determinism. The subject acts from values and reasoning patterns caused by genetics and environment, which were caused by prior states, tracing back to events before his birth.

Pereboom's argument: there is no morally relevant difference between cases 1 and 4. If we don't hold the subject responsible in cases 1–3, we should not hold them responsible in case 4.

This is **sourcehood incompatibilism**: what matters for responsibility is being the ultimate source of your action — and in a determined world, nothing is ever an ultimate source.

---

## Quantum Indeterminacy: Does It Help?

One response: quantum mechanics shows that the universe is not deterministic. Some events have no sufficient prior cause — they are genuinely random (or at least not classically determined). Does this rescue free will?

The problem: **randomness is not freedom**. If my choice is partly determined by a quantum-random event in my neurons, that makes the choice *random*, not *mine*. Random actions are not free actions; they are just unpredictable ones.

The libertarian who appeals to quantum indeterminacy needs not mere randomness but **agent causation**: the agent causes the action in a way that is neither determined by prior events nor random. This is the most coherent libertarian position — but also the most philosophically demanding. What exactly is "agent causation," and how does it work?

Roderick Chisholm (1964) argued: sometimes events are caused by substances (persons), not by prior events. This is a genuinely distinct kind of causation. Critics find it mysterious to the point of being explanatory empty.

---

## Kant: Two Standpoints

Kant proposed a different resolution: **two standpoints**, neither canceling the other.

From the **theoretical standpoint** (the standpoint of science and explanation), every event in the natural world is causally determined. This is a necessary condition of scientific inquiry: we look for causes, and we always find them (or we do not stop looking).

From the **practical standpoint** (the standpoint of deliberation and action), I cannot regard my own future actions as already fixed. When I deliberate, I must treat my choice as open — I am deciding which way things will go. This practical necessity is not a theoretical claim but a pragmatic requirement of agency.

Kant's insight: **the theoretical and practical standpoints are not in conflict — they apply to different contexts**. When I explain why someone acted, I appeal to causes. When I deliberate about what to do, I regard myself as free. Both are legitimate and neither cancels the other.

This is philosophically elegant but raises a question: if both standpoints are legitimate, which one captures reality? Kant's answer is Kantian: the "noumenal" self — the self as pure practical reason — is not an object in the natural world and cannot be described by physics.

---

## Jewish Sources on the Foreknowledge Problem

Maimonides states the problem plainly and admits it resists resolution: "The resolution of this contradiction is what I do not know, and it is impossible to know it, as long as this is so."

But medieval Jewish philosophers tried various solutions:

**Gersonides** (Levi ben Gershom, 14th c.) took the radical step of *limiting divine foreknowledge*: God knows all possible futures but not which one free creatures will choose. This is similar to contemporary open theism — it preserves freedom by limiting God's omniscience.

**Crescas** (Hasdai Crescas, 14th–15th c.) went the other direction: free will is compatible with divine foreknowledge because "compulsion" and "determination" are different. God's knowing what you will do does not compel you to do it, any more than my knowing the sun will rise compels it to rise.

**Isaac ibn Daud** (12th c.) anticipated the two-standpoints move: from God's perspective, the future is known; from the human perspective, choices are genuinely open. These are not contradictory — they are different perspectives on the same reality.

---

## Living Without Free Will

Pereboom's proposal: if we cannot be ultimately responsible, we should revise our moral practices. Not abandon them, but reframe them:

- Replace retributive punishment with rehabilitative intervention (not "you deserve this" but "you need to change")
- Retain reactive attitudes (we cannot help but resent, blame, and be grateful) but understand them as natural responses, not accurate moral assessments
- Emphasize forward-looking moral practices: how to change behavior, prevent harm, improve conditions

This is surprisingly close to some strands of Jewish thought. The halakhic focus is *l'chatchila* (what to do from here on) rather than primarily backward-looking retribution. Teshuvah is a forward-looking transformation, not primarily a backward-looking atonement.

---

## The Question That Remains

The hardest question is not "is free will compatible with determinism?" but "can moral responsibility survive without libertarian free will?"

Pereboom says yes — in a revised form. Kant says yes — in a two-standpoints form. The Jewish tradition says yes — grounded in divine command and covenant rather than metaphysical freedom.

What none of these fully answers: if we cannot be the ultimate sources of our actions, is the entire structure of praise, blame, punishment, and reward — which underlies both civil law and religious accountability — built on a philosophical foundation that does not hold?
`,

  discussionPrompts: [
    "Does Pereboom's manipulation argument actually show that normal causal determination is like manipulation? What would he need to claim to close the gap between cases 1 and 4?",
    "If quantum indeterminacy only introduces randomness, not freedom, what would genuine agent causation have to be? Is it coherent?",
    "Kant says the practical standpoint requires treating yourself as free, even if theoretically determined. Can you actually deliberate while simultaneously believing you are determined?",
    "Gersonides limits God's foreknowledge to protect free will. Is a God who does not know future free choices still the God of the Hebrew Bible — or has he created a significantly different deity?",
    "Pereboom says we should shift from retributive to rehabilitative punishment. Does this require accepting hard incompatibilism — or is it independently justified?",
  ],

  readings: [
    {
      author: "Derk Pereboom",
      title: "Living Without Free Will, Chapter 4",
      excerpt: "2001. The four-case manipulation argument and hard incompatibilism.",
      note: "Walk through each of Pereboom's four cases. Where exactly does your intuition change — and why?",
      tradition: "analytic",
      difficulty: "advanced",
    },
    {
      author: "Immanuel Kant",
      title: "Critique of Pure Reason A530–558/B558–586 (Third Antinomy)",
      excerpt: "The conflict between natural causality and freedom, and Kant's resolution via the two standpoints.",
      note: "The antinomy structure is key: Kant presents both the thesis (freedom exists) and antithesis (everything is causally determined) as provable. How does he escape?",
      tradition: "modern",
      difficulty: "advanced",
    },
    {
      author: "Maimonides",
      title: "Hilchot Teshuvah 5:5",
      excerpt: "The classic Jewish statement that the foreknowledge problem resists resolution.",
      note: "Maimonides admits he does not know the answer. What is philosophically significant about a thinker of his confidence admitting ignorance here?",
      tradition: "jewish",
      difficulty: "advanced",
    },
    {
      author: "Gersonides (Levi ben Gershom)",
      title: "Wars of the Lord, Book 3 Chapters 1–6",
      excerpt: "14th c. The argument that God does not foreknow future free choices.",
      note: "Gersonides' solution is radical within Jewish thought. What makes it radical, and why didn't most Jewish philosophers follow him?",
      tradition: "jewish",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,
    openingHook: {
      description: "Present Pereboom's Case 1 (direct brain manipulation) without the other cases.",
      prompt: "Ask: 'Is the brain-manipulated person responsible?' Nearly all will say no. Then present Cases 2, 3, 4 sequentially. Ask at each step: 'Still not responsible?' Track where intuitions shift. Use this to introduce the manipulation argument and its challenge to compatibilism.",
      durationMinutes: 12,
    },
    lectureOutline: [
      { heading: "Pereboom's hard incompatibilism", points: ["The four-case manipulation argument.", "No principled difference between manipulation and normal determination.", "Hard incompatibilism: moral responsibility requires ultimate sourcehood, which nothing has."], durationMinutes: 20 },
      { heading: "Quantum mechanics: randomness is not freedom", points: ["Quantum indeterminacy and the libertarian hope.", "The problem: randomness ≠ agency.", "Agent causation: coherent or mysterious?"], durationMinutes: 15 },
      { heading: "Kant's two standpoints", points: ["Theoretical vs. practical standpoint.", "Why deliberation requires treating yourself as free.", "The noumenal self — elegant but costly."], durationMinutes: 15 },
      { heading: "Jewish sources: foreknowledge and freedom", points: ["Maimonides' honest admission of mystery.", "Gersonides' radical limitation of divine knowledge.", "Ibn Daud's two-standpoints anticipation."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Pereboom on manipulation vs. Maimonides on the limits of human understanding.",
      passage: "PEREBOOM (2001): 'From the fact that [the agent] has been designed with these psychological features, together with the assumption of determinism, it follows that he had to act as he did. I believe that [he] is not morally responsible for his action.' MAIMONIDES (Hilchot Teshuvah 5:5): 'Know that the resolution of this contradiction is beyond the power of human wisdom … Just as God cannot create another being like Himself, so He cannot know the essence of His knowledge, [and therefore] the solution lies beyond the capacity of a created being.'",
      source: "Pereboom, Living Without Free Will (2001); Maimonides, Hilchot Teshuvah 5:5",
      readingQuestions: ["Pereboom reaches a negative conclusion (no ultimate responsibility) through philosophical analysis. Maimonides reaches a suspension of judgment through theological humility. Are these the same intellectual move?", "Should we act as if free will exists even if we cannot prove it? Who is making this argument — and is it sound?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "Full class: If Pereboom is right, should we abolish retributive punishment? What would the criminal justice system look like in a world that accepted hard incompatibilism?", type: "full-class", depthLevel: "advanced" },
      { prompt: "Small groups: Compare Kant's two standpoints with Gersonides' limitation of divine foreknowledge. Both try to preserve practical freedom while accommodating determinism/omniscience. Which strategy is more successful?", type: "small-group", depthLevel: "advanced" },
    ],
    crossTraditionBridge: {
      description: "Pereboom's rehabilitative ethics and Jewish teshuvah.",
      connections: [
        { from: "Pereboom's forward-looking moral practices (rehabilitation over retribution)", to: "Jewish teshuvah (return/transformation, not primarily punishment)", link: "Both prioritize future change over backward-looking desert. The halakhic system is primarily concerned with what happens next — the person who makes genuine teshuvah is treated as if the sin never happened. This is philosophically forward-looking, consistent with Pereboom's post-free-will ethics." },
      ],
      durationMinutes: 8,
    },
    closingSynthesis: {
      description: "Return to the manipulation cases. Has anyone's intuition changed?",
      exitTicket: "In one sentence: 'The hardest case against moral responsibility is ___, and the best response to it is ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
