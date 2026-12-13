import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "free-will-and-determinism-beginner",
  topicSlug: "free-will-and-determinism",
  level: "beginner",
  title: "Are We Free?",
  subtitle: "Stoics, Rambam, and the puzzle of choice",
  traditions: ["greek", "jewish", "modern"],
  estimatedMinutes: 52,

  learningGoals: [
    "Define free will and determinism and explain the tension between them.",
    "Understand the Stoic concept of fate and how it allows for human agency.",
    "Explain Maimonides' account of free will as a cornerstone of Torah.",
    "Identify compatibilism and incompatibilism as positions in the debate.",
  ],

  keyConcepts: [
    {
      term: "Determinism",
      tradition: "modern",
      definition: "The view that every event, including every human action, is causally necessitated by prior events plus the laws of nature. If determinism is true, the future is fixed — given the state of the universe at any moment, only one future is possible.",
    },
    {
      term: "Libertarian Free Will",
      tradition: "analytic",
      definition: "The view that genuine free will requires that the agent could have done otherwise — not just in a hypothetical sense, but actually. This requires either indeterminism or agent causation: some actions flow from the agent in a way not fully explained by prior causes.",
    },
    {
      term: "Compatibilism",
      tradition: "analytic",
      definition: "The view that free will and determinism are compatible. What matters for free will is not the absence of causal determination but the right kind of cause: acting from one's own desires, values, and reasoning — not from coercion or compulsion. Associated with Hume, Kant (partially), and contemporary philosophers like Harry Frankfurt.",
    },
    {
      term: "Bechirah Chofshit (בְּחִירָה חָפְשִׁית)",
      tradition: "jewish",
      definition: "Free choice — a cornerstone of Maimonides' ethics. Maimonides states explicitly: 'Free will is granted to every human being … There is no coercion or external pressure upon a person. Rather, on his own, using the mind that God gave him, each person can choose.'",
      sourceText: "Maimonides, Mishneh Torah, Hilchot Teshuvah 5:1",
    },
    {
      term: "Amor Fati",
      tradition: "greek",
      definition: "Stoic concept: 'love of fate.' The Stoics believed everything happens according to Logos (cosmic reason/fate). The free person does not resist fate but *chooses* to accept it — not because they have no choice but because they align their will with necessity. Freedom is inner assent, not external control.",
    },
  ],

  narrative: `
## Did You Choose to Read This?

You are reading these words right now. Did you choose to? You probably feel like you did — you decided to study philosophy, you opened this lesson, your eyes are moving across the page by your will.

But here is the puzzle: before you chose to read this, your brain was in a certain state, shaped by everything that happened to you before — your upbringing, your mood, the coffee you had (or didn't), the neurons firing in patterns determined by everything prior to this moment.

If those brain states determined your choice — did you really choose?

This is the problem of free will. And it has been argued about for over 2,500 years.

---

## The Stoic Solution: Inner Freedom

The ancient Stoics — Epictetus (50–135 CE), Marcus Aurelius, Zeno — lived in a world shaped by fate. Everything that happens is determined by the Logos: the rational structure of the cosmos.

Does this mean humans are not free? The Stoics said: it depends what you mean by free.

Their key distinction: **what is "up to us" and what is "not up to us."**

**Not up to us**: our bodies, our reputation, wealth, other people's opinions, illness, death, most external events.

**Up to us**: our judgments, desires, aversions, the way we respond to events.

> *"Men are disturbed not by the things which happen, but by the opinions about the things; for example, death is nothing terrible … but the opinion about death, that it is terrible, is the terrible thing."*
> — Epictetus, Enchiridion 5

You cannot control whether you get sick — but you can control how you respond to sickness. You cannot control whether you die — but you can control whether you die with dignity. This inner space of response is genuine freedom, even in a determined world.

This is an early form of **compatibilism**: freedom and determinism can coexist, because freedom is not about being uncaused but about the *right kind* of cause — your own rational response.

---

## Maimonides: Free Will as the Foundation of Torah

Maimonides (1138–1204) made free will a philosophical cornerstone — not because it was philosophically obvious but because without it, the entire structure of Torah collapses.

If humans are not free, punishment and reward are unjust. If you cannot help sinning, why should you be held responsible? If teshuvah (repentance) is impossible because your choices are determined, what is the point of the system of commandments?

Maimonides wrote:

> *"Free will is granted to every human being. If one desires to turn toward the good path and be righteous, the ability to do so is in his hands. If one wishes to turn to the evil path and be wicked, the ability to do so is also in his hands … This is a great principle and a pillar of the Torah and the commandments."*
> — Mishneh Torah, Hilchot Teshuvah 5:1–3

But Maimonides also believed in divine foreknowledge: God knows in advance what you will choose. How can you be genuinely free if God already knows your choice?

His answer: "God's knowledge is not like human knowledge." God's knowing something does not cause it, just as my knowing the sun will rise tomorrow does not cause the sun to rise. God's knowledge is of a different kind than ours — it doesn't constrain the known.

This is philosophically unsatisfying (what exactly is divine knowledge?), but it reflects Maimonides' commitment to both: genuine human freedom and genuine divine omniscience.

---

## Spinoza: Everything Is Determined

Benedict de Spinoza (1632–1677) took determinism to its logical conclusion. Everything that happens is a necessary consequence of God's nature. There is no alternative. Human beings feel free, but this is an illusion of ignorance — we don't know the causes that determine our actions.

> *"Men believe themselves to be free, simply because they are conscious of their actions, and unconscious of the causes whereby those actions are determined."*
> — Spinoza, Ethics Appendix to Part I

Does this mean ethics is impossible? Spinoza says no: understanding that our actions are determined should not lead to resignation but to clear-eyed engagement. The person who understands their own nature — who acts from genuine self-understanding — is freer in the only sense that matters: they act from their own deepest nature rather than from confused passions.

---

## Why This Matters

The free will debate is not just academic. It has immediate practical implications:

**Criminal justice**: If actions are determined, can punishment be justified? Or should we replace punishment with rehabilitation?

**Moral responsibility**: If a person's character was shaped by trauma and poverty they did not choose, are they fully responsible for the crimes they commit?

**Religion**: If we are not free, can we sin? Can we be held accountable by God?

**Self-improvement**: If you are not free, is self-improvement possible? Or is "improving yourself" just what a certain kind of determined system does?

None of these questions has an easy answer. But the framework you bring to them — determinism, libertarianism, compatibilism — shapes how you think about justice, responsibility, and what it means to be human.
`,

  discussionPrompts: [
    "The Stoics say we are always free in the 'inner space' of our response. Can you think of a situation so extreme that even this inner freedom seems constrained? What does that tell us about the limits of Stoic freedom?",
    "Maimonides says free will is a pillar of Torah. If neuroscience proved free will is an illusion, what would happen to the entire system of commandments, reward, and punishment?",
    "Spinoza says we feel free but are actually determined. Does knowing you're determined change how you feel about your choices? Should it?",
    "Compatibilism says freedom = acting from your own desires and values, not from coercion. But what if your desires were shaped by forces outside your control? Are you still free?",
    "Think of a choice you made recently. Was it determined by prior causes? Could you have done otherwise? How do you know?",
  ],

  readings: [
    {
      author: "Epictetus",
      title: "Enchiridion (The Manual), §§1–5",
      excerpt: "The core Stoic distinction: what is up to us and what is not.",
      note: "This is a short, powerful text. Apply the distinction to five things you care about: which are up to you?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Maimonides",
      title: "Mishneh Torah, Hilchot Teshuvah (Laws of Repentance) 5:1–4",
      excerpt: "The classic Jewish statement of free will.",
      note: "Notice how Maimonides grounds free will in the structure of Torah itself. What would be lost if he abandoned it?",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "Spinoza",
      title: "Ethics, Part I Appendix (excerpt)",
      excerpt: "On the illusion of freedom and the nature of determined action.",
      note: "Spinoza is provocative and dense. Focus on his claim that freedom is an illusion of ignorance. Is this claim self-refuting (did Spinoza 'freely' come to this conclusion)?",
      tradition: "modern",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: 'Raise your hand if you have free will.' Then: 'Now *don't* raise your hand — just to prove you can.'",
      prompt: "After the brief demonstration, ask: 'What just happened? Did you choose not to raise your hand, or were you determined to respond to my instruction?' Use this to show that the experience of choice doesn't settle whether the choice is determined.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "The problem: determinism vs. free will", points: ["What determinism means.", "What libertarian free will requires.", "Why they seem to conflict."], durationMinutes: 15 },
      { heading: "Stoic freedom: the inner space", points: ["What is up to us / not up to us.", "Freedom as rational assent.", "Amor fati — love of fate."], durationMinutes: 15 },
      { heading: "Maimonides: free will as Torah's pillar", points: ["Why free will is ethically and theologically necessary.", "The foreknowledge problem.", "Maimonides' response."], durationMinutes: 13 },
      { heading: "Compatibilism", points: ["Hume and Frankfurt: freedom = acting from one's own character.", "What compatibilism gains and loses."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Epictetus on what is up to us vs. Maimonides on free will as Torah's foundation.",
      passage: "EPICTETUS (Enchiridion 1): 'Of existing things, some are in our power, and others are not in our power. In our power are: opinion, motivation, desire, aversion … things not in our power are: body, estate, reputation, positions of authority.' MAIMONIDES (Hilchot Teshuvah 5:1): 'Free will is granted to every human being … [He] can, by his own volition, choose the good path and be righteous, or the evil path and be wicked.'",
      source: "Epictetus, Enchiridion; Maimonides, Hilchot Teshuvah",
      readingQuestions: ["Epictetus locates freedom in the inner response; Maimonides locates it in the choice itself. Is this the same freedom or a different one?", "Both allow for genuine human freedom within a determined cosmos. What is the mechanism in each case?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: apply the Stoic distinction (up to us / not up to us) to your current life. What is genuinely in your power? What are you treating as yours to control that isn't?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: If Spinoza is right that free will is an illusion, should we abolish punishment? Or does compatibilism allow punishment even without ultimate free will?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Stoic amor fati and Jewish bitachon (trust).",
      connections: [
        { from: "Stoic amor fati (love what is necessary)", to: "Jewish bitachon (trusting God's providence)", link: "Both counsel accepting what cannot be changed, while insisting on moral agency in what can. The difference: Stoic acceptance is rational resignation to cosmic necessity; bitachon is relational trust in a God who has committed to care for creation." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to the hand-raising exercise.",
      exitTicket: "In one sentence: 'When I chose not to raise my hand, I was (free / determined / both / neither) because ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
