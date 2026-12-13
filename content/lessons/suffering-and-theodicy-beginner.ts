import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "suffering-and-theodicy-beginner",
  topicSlug: "suffering-and-theodicy",
  level: "beginner",
  title: "Why Do the Innocent Suffer?",
  subtitle: "Job, Greek tragedy, and the honesty of protest",
  traditions: ["jewish", "greek", "modern"],
  estimatedMinutes: 52,

  learningGoals: [
    "Understand what theodicy is and why the problem is philosophically and religiously pressing.",
    "Engage with the Book of Job as a philosophical dialogue about unjust suffering.",
    "Understand how Greek tragedy approaches suffering differently from theodicy.",
    "Distinguish false consolation from honest protest.",
  ],

  keyConcepts: [
    {
      term: "Theodicy",
      tradition: "modern",
      definition: "From the Greek theos (God) and dike (justice): the attempt to justify God's ways in the face of evil and suffering. First systematized by Leibniz (1710). The question: how can a good, all-powerful God permit innocent suffering?",
      sourceText: "Leibniz, Theodicy (1710)",
    },
    {
      term: "Job's Complaint",
      tradition: "jewish",
      definition: "The Book of Job's central drama: a righteous man is stripped of everything — family, wealth, health — not as punishment but as a test. Job refuses to accept false explanations. His protest is vindicated by God: 'You have not spoken of me what is right, as my servant Job has' (42:7) — spoken to Job's comforters.",
      sourceText: "Job 1–3, 38–40, 42",
    },
    {
      term: "Catharsis (Κάθαρσις)",
      tradition: "greek",
      definition: "Aristotle's concept: tragedy produces catharsis — a 'purging' or 'clarification' of emotion. By witnessing suffering on stage, the audience is moved to pity and fear in a way that is ultimately clarifying rather than simply painful. Greek tragedy processes suffering aesthetically.",
      sourceText: "Aristotle, Poetics Chapter 6",
    },
    {
      term: "Absurd",
      tradition: "modern",
      definition: "Albert Camus's concept: the confrontation between human beings' need for meaning and the universe's silence. The absurd does not resolve — it must be confronted honestly, without false consolation, through revolt, freedom, and passion.",
      sourceText: "Albert Camus, The Myth of Sisyphus (1942)",
    },
  ],

  narrative: `
## The Question No One Can Avoid

A child is diagnosed with leukemia. An earthquake buries a village. A genocide kills millions. These are not philosophical thought experiments — they are facts of human history.

And they raise the oldest, hardest question in religious and philosophical thought: **if there is a God who is good and powerful, why does this happen?**

This is the problem of **theodicy** — from the Greek *theos* (God) and *dike* (justice). Can God's ways be justified? And more importantly: should we try to justify them?

---

## Job: The Protest That Was Right

The Book of Job is one of the most philosophically daring texts in world literature. Its premise is shocking: God allows the accuser (ha-satan) to test Job — a genuinely righteous man — by stripping him of everything. His children die. His wealth is destroyed. He is afflicted with painful sores.

His friends — Eliphaz, Bildad, and Zophar — visit him. They offer theodicy: *you must have sinned*, they say. *Suffering is punishment. God is just. Therefore you deserved this.*

Job rejects this violently. He knows he is innocent. And he refuses to offer false comfort or false confession to protect the system:

> *"Far be it from me to say you are right; until I die, I will not put away my integrity."* — Job 27:5

Job demands a direct hearing from God. He wants not an explanation but an encounter.

What happens at the end is astounding: God appears in the whirlwind and delivers not an explanation but an overwhelming display of divine power and mystery. The speech does not explain Job's suffering — it widens the frame until Job's question looks small.

And then — crucially — God says to Job's comforters: **"You have not spoken of me what is right, as my servant Job has."**

The friends who defended God's justice are rebuked. Job, who protested, is vindicated. The honest protest, it turns out, is more pleasing to God than the dishonest defense.

> *"The seal of the Holy One is truth."* — The theodicy that matters is the honest one.

---

## Greek Tragedy: Suffering Without Resolution

The Greek approach to suffering is different. Greek tragedy does not explain why the innocent suffer — it **stages** that suffering and allows the audience to feel it.

In *Oedipus Rex*, Oedipus kills his father and marries his mother — through no fault of his own. The horror is not punishment for wickedness; it is the structure of fate colliding with human will.

Aristotle, analyzing tragedy, introduced the concept of **catharsis**: the experience of watching tragedy produces in the audience a *purging* (or *clarification*) of pity and fear. We feel these emotions intensely — and emerge somehow purified or clarified.

This is not consolation. It does not explain why suffering occurs. It says: suffering is real, it is part of human life, and confronting it honestly — through art — is itself valuable.

---

## Camus: The Absurd and the Honest Response

Albert Camus (1913–1960) lived through war, occupation, and plague — and wrote about suffering with unflinching honesty.

His central concept: the **absurd**. The human desire for meaning, clarity, and purpose collides with the universe's silence and indifference. This collision cannot be resolved — only confronted.

Camus rejected two dishonest responses:
1. **Philosophical suicide**: pretending the absurd can be resolved through religion or metaphysics — hoping that suffering has a divine purpose
2. **Physical suicide**: concluding that life is not worth living

The honest response: **revolt**. Live fully, honestly, in the face of an absurd universe. Neither explain suffering away nor surrender to it.

> *"One must imagine Sisyphus happy."* — Camus, The Myth of Sisyphus

Sisyphus, condemned to roll his boulder up a hill forever, only to have it roll back down — Camus says we should imagine him happy. Not because his situation is good but because he refuses to be crushed by it.

---

## What Job and Camus Share

Job's protest and Camus's revolt are very different philosophically. Job protests *to* God — he still believes in a God to address. Camus protests into a silent universe.

But they share something crucial: **the refusal to accept dishonest consolation**.

Job's friends' theodicy was false — they protected a theoretical picture of divine justice at the expense of truth. Camus rejected any metaphysical hope that papers over the actual horror of suffering.

Both insist: the honest response to suffering is to look at it squarely, not to explain it away.

---

## A Beginning, Not An End

Theodicy has not been solved. The problem of suffering is not resolved by any philosophical or theological framework. What this lesson has tried to do is show:

1. The question is legitimate — it cannot be dismissed
2. False consolation is worse than honest confusion
3. Different traditions process suffering differently — and each has something to teach

The question you should carry: *What do you owe to your own confusion and protest about suffering? Is there a way of facing it honestly — without either false hope or despair?*
`,

  discussionPrompts: [
    "God says Job's comforters 'did not speak right' about God — but Job, who protested, was right. What does this say about whether protest is compatible with faith?",
    "Greek tragedy doesn't explain suffering — it stages it. Can art do something for suffering that philosophy and theology cannot?",
    "Camus says we must imagine Sisyphus happy. Is this consoling or insulting? Can you genuinely be happy while pushing a boulder up a hill forever?",
    "Job's friends gave theodicy (attempted justifications of God). Have you ever heard theodicy that felt true? What made it convincing — or unconvincing?",
    "What is the difference between 'honest confusion' about suffering and 'despair'? Is there a way to live with the question without resolving it?",
  ],

  readings: [
    {
      author: "Job",
      title: "Book of Job Chapters 1–3 and 38–42",
      excerpt: "The opening setup, Job's first lament, God's whirlwind speech, and the ending.",
      note: "Pay attention to what God actually says in the whirlwind. It's not a theodicy. What is it?",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "Albert Camus",
      title: "The Myth of Sisyphus, Introduction and Chapter 1",
      excerpt: "1942. 'There is but one truly serious philosophical problem, and that is suicide.'",
      note: "Camus's opening is as provocative as it gets. Work out exactly what he means — and whether you agree.",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Aristotle",
      title: "Poetics, Chapter 6",
      excerpt: "On catharsis and the structure of tragedy.",
      note: "Aristotle is brief here. Focus on the question: what exactly does catharsis do for the audience?",
      tradition: "greek",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: 'Have you ever been given an explanation for suffering that felt deeply wrong?'",
      prompt: "Collect responses. Use them to establish: not all explanations are equally good, and some explanations can be morally worse than honest confusion. This sets up Job's response to his comforters.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "What is theodicy and why it matters", points: ["Definition and history.", "Why theodicy is both a philosophical problem and a human need.", "The danger of false theodicy."], durationMinutes: 12 },
      { heading: "Job: protest as righteousness", points: ["The setup and Job's friends' theodicy.", "Job's refusal of false comfort.", "God's verdict: Job's comforters were wrong."], durationMinutes: 15 },
      { heading: "Greek tragedy and catharsis", points: ["Oedipus Rex as a case study.", "Aristotle on catharsis.", "What tragedy does that theodicy doesn't."], durationMinutes: 15 },
      { heading: "Camus: revolt against absurdity", points: ["The absurd and its three responses.", "Revolt as the honest stance.", "Sisyphus happy."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Job's protest vs. Camus on revolt.",
      passage: "JOB (27:5): 'Far be it from me to say you are right; until I die, I will not put away my integrity.' CAMUS (Myth of Sisyphus): 'One must imagine Sisyphus happy … The struggle itself toward the heights is enough to fill a man's heart. One must imagine Sisyphus happy.'",
      source: "Job 27:5; Camus, The Myth of Sisyphus",
      readingQuestions: ["Both Job and Sisyphus refuse to be crushed. What is different about their situations?", "Job protests to a God he still addresses. Camus protests into silence. Does this difference matter?", "Both refuse false consolation. Is that a sufficient response to suffering — or does it require something more?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person describes one experience of suffering or injustice. Did you receive a 'Job's comforter' response — an explanation that felt false?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: God vindicates Job for his protest. What does this imply for the relationship between faith and protest? Can you complain to God and still have faith?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Job's protest and Camus's revolt as parallel stances toward suffering.",
      connections: [
        { from: "Job's honest protest to God", to: "Camus's revolt against absurdity", link: "Both are responses to suffering that refuse dishonest consolation. The difference: Job's protest is relational (addressed to God, still within covenant); Camus's revolt is solitary (addressed to no one, in a godless universe). Whether this difference makes Job's protest more or less hopeful is a central question of post-Holocaust theology." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to opening — the false explanation.",
      exitTicket: "In one sentence: 'The difference between Job's friends (theodicy) and Job's response is ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
