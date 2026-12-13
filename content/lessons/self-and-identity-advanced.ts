import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "self-and-identity-advanced",
  topicSlug: "self-and-identity",
  level: "advanced",
  title: "Narrative Identity, Memory, and the Fragmented Self",
  subtitle: "Ricoeur, Schechtman, and the stories we tell about ourselves",
  traditions: ["continental", "analytic", "jewish", "modern"],
  estimatedMinutes: 85,

  learningGoals: [
    "Distinguish idem-identity and ipse-identity in Ricoeur's account of narrative selfhood.",
    "Evaluate Schechtman's narrative self-constitution view against Parfit's reductionism.",
    "Analyze the role of memory in personal identity and what happens when memory fails.",
    "Engage with the Jewish concept of zachor (memory as obligation) as a model of identity.",
    "Assess whether the narrative self can be authentic when constituted by others' stories.",
  ],

  keyConcepts: [
    {
      term: "Idem vs. Ipse (Ricoeur)",
      tradition: "continental",
      definition: "Paul Ricoeur distinguishes two senses of 'sameness': idem-identity (numerical sameness — it is the same object over time) and ipse-identity (self-constancy — the keeping of a promise, the maintenance of character). Personal identity is primarily ipse — not about being the same stuff, but about keeping faith with oneself.",
      sourceText: "Paul Ricoeur, Oneself as Another (1990), Ch. 5–6",
    },
    {
      term: "Narrative Self-Constitution",
      tradition: "analytic",
      definition: "Marya Schechtman's view: a person is constituted by a self-narrative — an ongoing story integrating past experiences, present action, and future projection into a coherent whole. Personal identity is not just about psychological connectedness but about the narrative form that structures experience.",
      sourceText: "Marya Schechtman, The Constitution of Selves (1996)",
    },
    {
      term: "Reductionism About Persons (Parfit)",
      tradition: "analytic",
      definition: "Derek Parfit's (1984) radical claim: personal identity is not what matters. What matters is psychological continuity — the overlapping chains of memory, belief, desire, and intention. There is no further fact about 'being the same person' beyond these chains. The self is not a deep metaphysical entity.",
      sourceText: "Derek Parfit, Reasons and Persons (1984), Part III",
    },
    {
      term: "Zachor (זָכוֹר)",
      tradition: "jewish",
      definition: "The Hebrew imperative to remember — one of the most repeated commands in Torah. Memory in the Jewish tradition is not merely psychological recollection but covenantal obligation: to remember the Exodus is to re-enter it, to make it present. Memory constitutes identity: 'We were slaves in Egypt' — not our ancestors, but we.",
      sourceText: "Deuteronomy 16:3; Yosef Hayim Yerushalmi, Zakhor (1982)",
    },
    {
      term: "Counter-Memory",
      tradition: "continental",
      definition: "Michel Foucault's concept: official histories marginalize or suppress alternative memories. Counter-memory reclaims suppressed histories — of women, colonial subjects, stigmatized groups — as resources for constructing alternative identities. Identity is always contested, never simply given.",
      sourceText: "Michel Foucault, 'Nietzsche, Genealogy, History' (1971)",
    },
  ],

  narrative: `
## The Self as Story

The most influential recent answer to the question of personal identity comes not from neuroscience or metaphysics but from **narrative theory**. The self, on this view, is not a thing to be discovered — it is a story to be told.

Paul Ricoeur (1913–2005) developed the most sophisticated version of this view. He argued that personal identity has two dimensions that are often confused.

**Idem-identity** (from the Latin for "same"): numerical sameness over time. The question: is this the same object as before? For persons, this might be settled by bodily continuity.

**Ipse-identity** (from the Latin for "self"): self-constancy. The question: is this person who they said they would be? A person who keeps their promises — who maintains commitments through time — has ipse-identity even if their idem-identity is questionable (severe memory loss, radical personality change).

Ricoeur argues that personal identity is primarily *ipse*. What makes you *you* across time is not the continuity of your atoms or even your memories, but the **narrative unity** of your life — the coherent story that integrates past action, present commitment, and future project.

---

## Schechtman: The Narrative Self-Constitution View

Marya Schechtman (1996) develops this into a theory of personal identity. Her claim: a person is constituted by a self-narrative that must meet four conditions:

1. **Articulation condition**: the narrative must be articulable — the person must be able (at least in principle) to tell their story.
2. **Reality constraint**: the narrative must be responsive to reality — it cannot simply be fantasy.
3. **Ownership condition**: the events in the narrative must be experienced as *mine*, not merely observed.
4. **Coherence condition**: the narrative must be minimally coherent — not random, but organized around recognizable themes and connections.

Schechtman distinguishes her view from mere "having memories." A person with fabricated memories (a *confabulator*) cannot constitute themselves through those false stories. The reality constraint matters.

---

## Parfit's Challenge: Why Personal Identity Doesn't Matter

Derek Parfit (1942–2017) challenged the entire framework with his famous fission cases.

Imagine that your brain hemispheres are separated and transplanted into two different bodies. Both survivors are psychologically continuous with you. Which one is *you*?

Parfit's answer: neither — or both — but the question is the wrong one to ask. What matters is **psychological continuity**, not personal identity. The concept of personal identity as a further fact — beyond psychological continuity — is empty.

This has enormous ethical and practical implications:
- If personal identity is not deep, what grounds future self-interest? Why care especially about your future self?
- If personal identity is not deep, punishment (treating a person as responsible for past acts of "their" self) becomes more difficult to justify.
- Parfit: once you accept reductionism about persons, the separateness-of-persons objection to utilitarianism loses force.

---

## Zachor: Memory as Covenantal Obligation

The Jewish tradition offers a strikingly different model of memory's role in identity.

The historian Yosef Hayim Yerushalmi (1982) showed that Jewish memory is not primarily historiographical — it is **liturgical and covenantal**. When the Passover Haggadah says "In every generation, each person is obligated to see themselves as if *they* came out of Egypt," it is not speaking metaphorically. Memory here is a form of **identification** — not recalling a past event but re-entering it.

This generates a distinctive model of identity. Jewish identity is not constituted by personal memory (I did not personally experience the Exodus) but by **covenantal memory** — the shared story of a people that each individual enters through practice and commitment.

This is different from both Ricoeur (individual narrative) and Parfit (psychological continuity). Jewish identity is supra-individual: I am who I am partly because of a story that began before my birth and continues beyond my death.

---

## Counter-Memory and the Contested Self

Foucault complicates the narrative view: who controls the narrative?

Official histories exclude. The stories told about women, colonized peoples, LGBTQ+ individuals, and others have often been written by others — by those with power. These stories may be internally coherent, responsive to some facts, and yet profoundly distorting.

Counter-memory is the practice of reclaiming suppressed histories — not to construct an "authentic" essential self that was always there, but to construct alternative identities that enable different forms of life and resistance.

This raises a deep question for narrative identity: **Can a narrative that was written by others constitute a genuine self?** Or does genuine self-constitution require authorial control over one's own story?

---

## The Convergence

These seemingly disparate positions converge on one insight: **personal identity is temporal through and through**. The self is not a point-instant but a movement through time — from an origin that was not chosen, through a present that is being shaped, toward a future that is not yet determined.

What differs:
- Ricoeur emphasizes *narrative coherence* as the medium of identity.
- Schechtman emphasizes *narrative self-constitution* as the mechanism.
- Parfit reduces identity to *psychological continuity* and argues the deep question dissolves.
- The Jewish tradition grounds identity in *covenantal memory* — a shared story that transcends individuals.
- Foucault insists identity is *politically contested* — always a site of power.

A complete account of selfhood would need to integrate all five.
`,

  discussionPrompts: [
    "Ricoeur distinguishes keeping-faith-with-oneself (ipse) from physical sameness (idem). Can you think of someone who has changed dramatically in idem-identity but maintained ipse-identity? The reverse?",
    "Parfit says personal identity is not what matters — psychological continuity is. Would you accept this for decisions about your future self? For punishment?",
    "The Passover Haggadah says 'we' came out of Egypt. Is this identity-constituting memory — or is it a convenient fiction? Can a fiction constitute identity?",
    "Foucault argues that official histories suppress counter-memories. If your identity has been shaped by stories others told about you, can you reclaim authorship — or is the narrative always already compromised?",
    "Schechtman's narrative self requires a coherent story. What happens to identity in conditions (severe depression, dementia, trauma) where coherent self-narrative is impossible?",
  ],

  readings: [
    {
      author: "Paul Ricoeur",
      title: "Oneself as Another, Chapter 5",
      excerpt: "1990. On personal identity as narrative identity — idem vs. ipse.",
      note: "Ricoeur's French is philosophically dense in translation. Focus on the distinction between the two senses of identity and what each requires.",
      tradition: "continental",
      difficulty: "advanced",
    },
    {
      author: "Derek Parfit",
      title: "Reasons and Persons, Chapter 15",
      excerpt: "1984. 'What We Believe Ourselves to Be.'",
      note: "Work carefully through the fission case. What exactly are the options — and why does Parfit think none of them is satisfactory as an account of personal identity?",
      tradition: "analytic",
      difficulty: "advanced",
    },
    {
      author: "Yosef Hayim Yerushalmi",
      title: "Zakhor: Jewish History and Jewish Memory, Chapter 1",
      excerpt: "1982. On the structure of Jewish memory as liturgical and covenantal.",
      note: "Yerushalmi distinguishes Jewish 'memory' (communal, liturgical) from 'history' (critical, dispassionate). What does this distinction imply for Jewish identity?",
      tradition: "jewish",
      difficulty: "advanced",
    },
    {
      author: "Marya Schechtman",
      title: "The Constitution of Selves, Chapter 4",
      excerpt: "1996. The narrative self-constitution view and its four conditions.",
      note: "Test Schechtman's four conditions against hard cases: confabulators, severe amnesia, adopted children who do not know their origins.",
      tradition: "analytic",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,
    openingHook: {
      description: "Ask students to write three sentences about who they will be in 20 years.",
      prompt: "Collect responses. Ask: 'Is that person you? What makes it you rather than someone else who resembles you?' Use this to introduce the problem of personal identity over time and the narrative approach.",
      durationMinutes: 10,
    },
    lectureOutline: [
      { heading: "Ricoeur's narrative identity", points: ["Idem vs. ipse — two senses of sameness.", "Narrative unity as the form of a life.", "Promise-keeping as the paradigm of ipse-identity."], durationMinutes: 18 },
      { heading: "Schechtman's narrative self-constitution", points: ["Four conditions: articulation, reality, ownership, coherence.", "Hard cases: confabulation, amnesia, identity theft.", "Narrative as more than memory."], durationMinutes: 15 },
      { heading: "Parfit: reductionism and what matters", points: ["The fission case.", "Why personal identity is not deep.", "Practical and ethical implications."], durationMinutes: 15 },
      { heading: "Jewish zachor and counter-memory", points: ["Yerushalmi on liturgical memory.", "The Haggadah: 'we' came out of Egypt.", "Foucault on counter-memory and power."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Ricoeur on ipse-identity vs. the Haggadah on 'we' came out of Egypt.",
      passage: "RICOEUR (Oneself as Another): 'The person who keeps a promise … in spite of everything, keeps faith … [this is ipse-identity which] implies a self whose identity is bound up with the keeping of its word.' HAGGADAH (Passover): 'In every generation, each person is obligated to see themselves as if they personally came out of Egypt.'",
      source: "Ricoeur, Oneself as Another (1990); Passover Haggadah",
      readingQuestions: ["Ricoeur's ipse-identity is about keeping promises. The Haggadah demands identification with an ancient event. Are these the same kind of identity-constituting act?", "Can you have a covenantal identity (Jewish, national, familial) while also having a Ricoeurian personal narrative? Do they conflict?", "Parfit would say neither is 'deep' metaphysically. Does that undermine their moral and practical force?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "Full class: If Parfit is right that identity is not deep, should this change how we think about punishment, responsibility, and caring for one's future self?", type: "full-class", depthLevel: "advanced" },
      { prompt: "Small groups: Apply Schechtman's four conditions to a person with severe amnesia who is rebuilding their life. Can they constitute a genuine self? What conditions are met or missing?", type: "small-group", depthLevel: "advanced" },
    ],
    crossTraditionBridge: {
      description: "Covenantal memory and narrative identity.",
      connections: [
        { from: "Ricoeur's narrative identity (personal story)", to: "Jewish covenantal memory (communal story)", link: "Ricoeur's narrative is primarily first-person: the story I tell about myself. Jewish covenantal identity is first-person-plural: the story we tell about ourselves across generations. The Jewish model challenges the individualist assumption of most Western identity theories." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the future self exercise.",
      exitTicket: "In one sentence, state whether the person you described is 'you' in the idem-sense, the ipse-sense, both, or neither — and why.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
