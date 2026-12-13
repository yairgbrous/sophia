import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "truth-and-knowledge-intermediate",
  topicSlug: "truth-and-knowledge",
  level: "intermediate",
  title: "Knowledge, Justification, and the Gettier Problem",
  subtitle: "When true belief is not enough",
  traditions: ["analytic", "jewish", "greek"],
  estimatedMinutes: 65,

  learningGoals: [
    "Reconstruct Plato's tripartite definition of knowledge and explain why it seemed compelling.",
    "Explain Gettier's counterexamples and why they undermined a 2,000-year consensus.",
    "Distinguish reliabilist, virtue-epistemological, and contextualist responses to Gettier.",
    "Compare Maimonides' account of prophetic knowledge with analytic epistemology's account of ordinary knowledge.",
    "Identify what is at stake practically in debates about justified belief.",
  ],

  keyConcepts: [
    {
      term: "Justified True Belief (JTB)",
      tradition: "analytic",
      definition:
        "The classical definition of knowledge, tracing to Plato's Meno and Theaetetus: S knows P if and only if (1) P is true, (2) S believes P, and (3) S's belief is justified. Seemingly airtight for two millennia.",
      sourceText: "Plato, Meno 97a–98b; Theaetetus 201c–210a",
    },
    {
      term: "Gettier Case",
      tradition: "analytic",
      definition:
        "A scenario constructed by Edmund Gettier (1963) in which a belief satisfies all three JTB conditions but seems clearly not to count as knowledge. The classic case: Smith believes 'the man who will get the job has ten coins in his pocket' — justified, true — but only because an unseen coincidence makes it accidentally true.",
      sourceText: "Edmund Gettier, 'Is Justified True Belief Knowledge?' Analysis 23 (1963)",
    },
    {
      term: "Reliabilism",
      tradition: "analytic",
      definition:
        "Alvin Goldman's response to Gettier: a belief is knowledge if it was produced by a *reliable* cognitive process — one that tends to generate true beliefs. Reliabilism is externalist: the knower need not be aware of the process's reliability.",
      sourceText: "Alvin Goldman, 'What Is Justified Belief?' (1979)",
    },
    {
      term: "Virtue Epistemology",
      tradition: "analytic",
      definition:
        "Knowledge requires not just a reliable process but an *intellectual virtue* — a stable character trait like open-mindedness, thoroughness, or intellectual humility. Associated with Linda Zagzebski and Ernest Sosa. Has deep resonances with Aristotle's account of theoretical wisdom (sophia).",
    },
    {
      term: "Nevuah (נְבוּאָה)",
      tradition: "jewish",
      definition:
        "The Hebrew term for prophecy, treated by Maimonides as the highest form of intellectual apprehension — a conjunction of the human Active Intellect with the divine overflow. For Maimonides, prophetic knowledge is not supernatural interruption but the perfection of rational and imaginative faculties.",
      sourceText: "Maimonides, Guide for the Perplexed II.32–48",
    },
    {
      term: "Epistemic Contextualism",
      tradition: "analytic",
      definition:
        "The view that 'know' is context-sensitive: how much justification is required depends on what is at stake. A doctor diagnosing a patient needs stronger justification than a friend giving directions. Keith DeRose and David Lewis are key proponents.",
    },
  ],

  narrative: `
## The Problem That Took 2,000 Years to Find

For more than two millennia, Plato's definition looked unassailable: knowledge is **justified true belief**. It seemed to cover everything. Mere belief can be wrong. True belief by luck is not knowledge. Add justification — good reasons — and you have all three conditions for genuine knowledge.

Then, in 1963, a philosopher named Edmund Gettier published a three-page paper that destroyed the consensus.

---

## Gettier's Attack

Gettier constructed simple scenarios — now called *Gettier cases* — that satisfy all three JTB conditions and yet intuitively do not qualify as knowledge.

**The Classic Case:**

Smith applies for a job. He has very good reason to believe: (a) Jones will get the job, and (b) Jones has ten coins in his pocket — Jones showed him. So Smith justifiably believes: *The man who will get the job has ten coins in his pocket.*

Now suppose: Smith *actually* gets the job, not Jones. And it turns out Smith also has ten coins in his pocket — he just didn't know it.

Smith's belief is **true** (the man who gets the job has ten coins — himself). It is **justified** (he had good evidence about Jones). He genuinely **believed** it. But it seems like a fluke — and surely flukes don't count as knowledge.

The lesson: **justification does not rule out accidental truth**. And accidental truth is not knowledge.

---

## Responses: Fixing JTB

### 1. The No-Defeater Approach
Add a fourth condition: knowledge requires that there be no *defeater* — no fact in the world that, if S knew it, would undermine S's justification. Smith's belief has a defeater (the fact that Jones won't get the job). Clean in theory; generates an endless regress in practice.

### 2. Reliabilism (Goldman, 1979)
Knowledge is belief produced by a *reliable cognitive process*. Perception in good light is reliable; guessing is not; wishful thinking is not. This is **externalist**: S doesn't need to know *why* her process is reliable — she just needs to actually use a good one.

Strength: explains why scientific methods yield knowledge even when scientists can't fully articulate their epistemology. Weakness: what counts as "reliable enough"? And reliable processes can still produce accidentally true beliefs in Gettier-like situations.

### 3. Virtue Epistemology (Sosa, Zagzebski)
Knowledge requires that S's true belief be a **manifestation of intellectual virtue** — a stable, well-exercised capacity for getting things right. Linda Zagzebski: a Gettier case is always one where the success (the truth) is *disconnected* from the agent's virtue. If I arrive at a true belief by luck rather than by skill, that's not knowledge, however justified I was.

This resonates deeply with **Aristotle's** account of *sophia* (theoretical wisdom): the wise person doesn't just get answers right — they get them right *because* of deep understanding.

---

## A Jewish Counterpoint: Prophetic Knowledge

Maimonides in the *Guide for the Perplexed* offers a radically different framework for the highest kind of knowledge: **nevuah** (prophecy).

For Maimonides, prophetic knowledge is not a miraculous gift that bypasses rational faculties. It is their *perfection*. The prophet is someone who has:
1. Perfected the intellect through philosophical study
2. Perfected the imagination to receive and transmit insight
3. Received an overflow (*shefa*) from the Active Intellect

What is striking from an epistemological standpoint: Maimonides' prophet cannot be "accidentally right." The truthfulness of prophecy is *constitutive* of the prophet's character — it's not a fluke. This is structurally similar to virtue epistemology: the prophetic knower knows because of who they are, not despite who they are.

> *"Know that the true prophets undoubtedly had great speculative knowledge — they had already acquired and perfected all the human virtues."*
> — Maimonides, Guide II.36

---

## What Is Really at Stake

The Gettier problem might look like a philosopher's puzzle. But the stakes are real:

- **Legal epistemology**: Do eyewitnesses *know* what they saw? If their belief is true but produced by an unreliable process (poor lighting, stress, cross-racial identification), does that count?
- **Testimony**: Do you *know* that WWII happened? You weren't there. Your belief is true and justified — but how?
- **Religious knowledge**: Can someone *know* God exists? What would the right cognitive process be?

These are not abstract. They determine how we treat memory, testimony, tradition — and how we evaluate claims across traditions that disagree.

---

## The Persistent Question

Here is what no theory has fully solved: **What is the difference between getting it right and genuinely knowing?**

Reliabilism says: the right process. Virtue epistemology says: the right character. The Jewish tradition adds: the right orientation of the whole person.

What do *you* think is missing when someone is accidentally right?
`,

  discussionPrompts: [
    "Design your own Gettier case — a scenario where someone has a justified true belief but clearly doesn't 'know.' What does your case reveal about what knowledge requires?",
    "Goldman's reliabilism says a belief is knowledge if it was produced by a reliable process. But what if you don't know whether your cognitive processes are reliable? Can you have knowledge under uncertainty about your own faculties?",
    "Zagzebski argues knowledge requires intellectual virtue — good epistemic character. Can someone with bad character (dishonest, prejudiced, closed-minded) ever produce genuine knowledge? Or only accidentally true beliefs?",
    "Maimonides says prophetic knowledge is the perfection of rational and imaginative faculties. Does this make prophecy continuous with or discontinuous from ordinary philosophical knowledge? What does the answer imply for how we treat religious claims?",
    "Epistemic contextualism says knowledge-standards vary with context. Does this make 'knowledge' a less important concept — or does it accurately describe how we actually use the word?",
  ],

  readings: [
    {
      author: "Edmund Gettier",
      title: "Is Justified True Belief Knowledge?",
      excerpt: "Analysis 23:6 (1963), pp. 121–123. One of the most cited papers in analytic philosophy — read the whole thing. It is three pages.",
      note: "After reading, try to construct your own Gettier case using a situation from your own life.",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Plato",
      title: "Theaetetus 201c–210a (The Jury Passage)",
      excerpt: "The dialogue where Socrates examines and ultimately rejects the definition of knowledge as justified true belief — 2,300 years before Gettier.",
      note: "Notice that Socrates himself is uneasy with JTB. What alternative does he gesture toward at the end?",
      tradition: "greek",
      difficulty: "intermediate",
    },
    {
      author: "Alvin Goldman",
      title: "What Is Justified Belief? (1979)",
      excerpt: "In Justification and Knowledge, ed. G. Pappas. The founding document of reliabilism.",
      note: "Focus on sections I–III. Identify what Goldman thinks was missing from JTB and how reliabilism fills the gap.",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Maimonides",
      title: "Guide for the Perplexed II.36",
      excerpt: "On the nature of prophecy as the perfection of human intellectual and imaginative faculties.",
      note: "Compare Maimonides' prophetic knower with Goldman's reliable-process knower. What is similar? What is irreducibly different?",
      tradition: "jewish",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 75,

    openingHook: {
      description: "Present the classic Smith-Jones Gettier case without naming it. Ask students if Smith 'knows.'",
      prompt:
        "Tell the story: Smith justifiably believes Jones will get the job and has ten coins. As it turns out, Smith gets the job and also has ten coins. Ask: Does Smith know that the person who gets the job has ten coins? Take a show of hands — most will say no. Then ask: Why not? He believed it. It's true. He had good reasons. What's missing? Don't answer yet — record their responses on the board.",
      durationMinutes: 10,
    },

    lectureOutline: [
      {
        heading: "The classical JTB definition and why it dominated",
        points: [
          "Plato's Meno: knowledge vs. true belief — the difference between a knowledgeable guide and a lucky guess.",
          "The three conditions and why each seems necessary.",
          "Why this analysis satisfied philosophers from Plato through Russell.",
        ],
        durationMinutes: 10,
      },
      {
        heading: "Gettier's 1963 paper and its consequences",
        points: [
          "Three pages, two examples, a 2,000-year consensus overturned.",
          "The structure of every Gettier case: justified, true, but accidentally so.",
          "The philosophical community's immediate and lasting response.",
        ],
        durationMinutes: 10,
      },
      {
        heading: "Responses: reliabilism and virtue epistemology",
        points: [
          "No-defeater condition: add a fourth requirement (and its problems).",
          "Goldman's reliabilism: shift focus from justification to reliable processes.",
          "Virtue epistemology: Sosa and Zagzebski — knowledge requires the success to be *because of* your competence.",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Maimonides on prophetic knowledge as a comparandum",
        points: [
          "Prophecy as intellectual and imaginative perfection — not supernatural interruption.",
          "The prophet can't be accidentally right — this is structurally important.",
          "Compare with virtue epistemology's insistence that knowledge flows from character.",
        ],
        durationMinutes: 10,
      },
    ],

    textEncounter: {
      description: "Close reading of Gettier's first case alongside the Theaetetus jury passage.",
      passage:
        "GETTIER (1963): 'Smith has strong evidence for the following conjunctive proposition: (d) Jones is the man who will get the job, and Jones has ten coins in his pocket … [but] Smith himself, not Jones, will get the job. And … Smith also has ten coins in his pocket, but was unaware of this.' PLATO, Theaetetus 201c: 'Suppose a jury is rightly persuaded of some matter that only an eyewitness could know. They have been persuaded — have they knowledge or only belief?' [Socrates concludes: they have only belief — the right belief, but belief, not knowledge.]",
      source: "Gettier (1963); Plato, Theaetetus 201c",
      readingQuestions: [
        "In the Gettier case, why does the accidental character of the truth matter?",
        "In Plato's jury case, why does the jury have belief rather than knowledge, even if their verdict is correct?",
        "What do both cases suggest is missing from the justified-true-belief definition?",
        "If you were on trial, would you want your fate decided by a reliably-reasoning jury or by jurors who independently know the truth? Is that a real distinction?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "In pairs: construct your own Gettier case using a real-life situation — a medical diagnosis, a navigation error, a court case. Share with the class.",
        type: "pair",
        depthLevel: "intermediate",
      },
      {
        prompt:
          "Full class: Goldman says knowledge requires a reliable process. But almost all our processes are reliable in some situations and unreliable in others. Does 'reliabilism' solve anything, or just push the problem back?",
        type: "full-class",
        depthLevel: "intermediate",
      },
      {
        prompt:
          "Small groups: Compare the virtue epistemologist's claim (knowledge flows from character) with Maimonides' account of prophecy as character-perfection. Are they making the same point? If so, is that a vindication of Maimonides or a naturalization of prophecy?",
        type: "small-group",
        depthLevel: "intermediate",
      },
    ],

    crossTraditionBridge: {
      description: "Connect analytic epistemology's virtue turn with Aristotelian and Jewish accounts of intellectual character.",
      connections: [
        {
          from: "Zagzebski's virtue epistemology",
          to: "Aristotle's sophia (theoretical wisdom)",
          link: "Both require that truth-getting flow from a stable character trait, not from luck or external reliability. Zagzebski explicitly draws on Aristotle.",
        },
        {
          from: "Goldman's reliabilism (externalism)",
          to: "Maimonides' Active Intellect overflow",
          link: "Both describe a knowledge-producing mechanism that the knower need not fully understand or be aware of — the reliability is in the process, not the agent's self-knowledge.",
        },
      ],
      durationMinutes: 5,
    },

    closingSynthesis: {
      description: "Return to the opening hands vote — has anyone changed their mind?",
      exitTicket:
        "In one sentence: 'The Gettier problem shows that knowledge requires ___, which JTB fails to capture.' Use your own words — not reliabilism, virtue, or any technical term.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
