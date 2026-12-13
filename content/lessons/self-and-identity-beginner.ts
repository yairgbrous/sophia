import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "self-and-identity-beginner",
  topicSlug: "self-and-identity",
  level: "beginner",
  title: "Who Am I?",
  subtitle: "Socrates, the Jewish soul, and the examined life",
  traditions: ["greek", "jewish", "modern", "eastern"],
  estimatedMinutes: 55,

  learningGoals: [
    "Understand Socrates' injunction to 'know thyself' and what it demands.",
    "Distinguish the Jewish concept of neshamah from the Greek concept of psyche.",
    "Identify the main philosophical theories of personal identity over time.",
    "Explain the Buddhist doctrine of no-self and what it challenges.",
    "Apply at least one framework of self-understanding to your own life.",
  ],

  keyConcepts: [
    {
      term: "Psyche (ψυχή)",
      tradition: "greek",
      definition: "Greek for soul or self — the animating principle of a living being. For Plato, the psyche is immortal and belongs to the realm of Forms. For Aristotle, the psyche is the form of the living body and does not survive its death.",
      sourceText: "Plato, Phaedo; Aristotle, De Anima",
    },
    {
      term: "Neshamah (נְשָׁמָה)",
      tradition: "jewish",
      definition: "The highest level of the Jewish soul — breath of God breathed into Adam (Genesis 2:7). The neshamah is the divine spark within the human person, the capacity for connection with God and moral reasoning. Distinguished from nefesh (animating life-force) and ruach (spirit/emotion).",
      sourceText: "Genesis 2:7; Zohar on the three levels of soul",
    },
    {
      term: "Personal Identity",
      tradition: "analytic",
      definition: "The philosophical question of what makes you the same person over time. Candidates: psychological continuity (memory and personality), physical continuity (the body), narrative identity (the story you tell about yourself), or the soul.",
    },
    {
      term: "Anatta (No-Self)",
      tradition: "eastern",
      definition: "Buddhist doctrine that there is no fixed, permanent, independent self. What we call 'I' is a constantly changing bundle of physical and mental processes — form, sensation, perception, mental formations, consciousness. The clinging to a fixed self is the root cause of suffering.",
      sourceText: "Buddha, Anattalakkhana Sutta",
    },
    {
      term: "Authenticity",
      tradition: "continental",
      definition: "The existentialist ideal of living in accordance with one's own values and choices rather than simply conforming to social expectations. Associated with Sartre ('existence precedes essence'), Heidegger (Being-toward-death as individualizing), and Kierkegaard (the leap to genuine selfhood).",
    },
  ],

  narrative: `
## The Oldest Philosophical Command

Carved into the temple of Apollo at Delphi — the most sacred site in ancient Greece — was a simple command:

**γνῶθι σεαυτόν** — *gnōthi seauton* — **Know thyself.**

Socrates (470–399 BCE) took this as the central task of philosophy. His method: conversation. He would engage anyone who claimed to have knowledge — generals, poets, politicians — and through careful questioning reveal that they did not understand what they claimed to know. Including, most importantly, themselves.

The Socratic conviction: the unexamined life is not worth living. But this begs the question: what exactly am I examining when I try to know myself?

---

## Three Ancient Accounts of the Self

### 1. Plato's Tripartite Soul

Plato divides the psyche into three parts:
- **Reason** (logos) — the highest part, capable of knowing the Forms
- **Spirit** (thumos) — the passionate part, source of ambition, honor, indignation
- **Appetite** (epithumia) — the desiring part, source of hunger, thirst, lust

The just soul is one where reason rules spirit and appetite. The unjust soul is one dominated by appetite or misdirected spirit. For Plato, knowing yourself means knowing which part is in charge — and working to bring reason to its rightful place.

### 2. Aristotle's Functional Self

Aristotle rejected Plato's separation of soul and body. The psyche is the *form* of the body — not a separate substance imprisoned in matter but the organizing principle that makes a body alive.

For Aristotle, to know yourself is to know your function as a human being: the unique capacity for rational activity. Self-knowledge, in this sense, is not introspection but understanding what kind of being you are and what excellence looks like for that kind of being.

### 3. The Jewish Neshamah

In Genesis 2:7, God forms Adam from dust and breathes the *nishmat hayim* (breath of life) into his nostrils — and Adam becomes a living being. The neshamah is this divine breath: not a creation of God but a part of God, now inhabiting a human form.

This has remarkable implications. To know yourself is to know that you carry a divine spark. This spark is:
- The source of moral consciousness (the voice of conscience is the neshamah speaking)
- Capable of connection with God through prayer, Torah study, and moral action
- Never fully extinguished, even in the worst human beings

The Jewish tradition distinguishes three levels of soul:
1. **Nefesh** — the animating life-force, shared with animals
2. **Ruach** — the emotional and moral spirit
3. **Neshamah** — the highest divine spark, the seat of wisdom and connection with God

---

## Personal Identity: What Makes You You?

Philosophers have asked: what makes you the *same person* across time? You share almost no atoms with the person who bore your name as an infant. Your beliefs, values, and personality have changed. What is the thread of continuity?

Three main answers:

**Physical continuity**: You are the same body (even if the atoms change). This seems necessary but perhaps not sufficient — if your brain were transplanted into another body, would you be the same person?

**Psychological continuity**: The philosopher John Locke (1689) argued that personal identity is constituted by memory. You are the same person as your five-year-old self because there is a chain of memories connecting you. Critics: memories are fragmentary and sometimes false.

**Narrative identity**: Paul Ricoeur and others propose that the self is fundamentally a story — the story I tell about who I am, integrating past, present, and projected future. This is not a fixed thing but an ongoing interpretation.

---

## Buddhism: The Self Is a Fiction

The Buddhist tradition offers the most radical challenge: **there is no self**.

The Buddha taught *anatta* (no-self): what we call "I" is a constantly changing bundle of processes — physical sensations, feelings, perceptions, mental formations, and consciousness. There is no unchanging essence underlying these processes; "self" is a convenient label for a stream of experience.

This is not nihilism. The practical point: our suffering comes from **clinging** to a fixed self — trying to protect and perpetuate something that isn't there. Liberation (*nirvana*) is the release from this clinging, not through self-destruction but through seeing clearly that the fixed self was never there to begin with.

---

## Sartre: Condemned to Freedom

Jean-Paul Sartre (1905–1980) approached the self from a modern existentialist angle. His famous claim: **"Existence precedes essence."**

For objects — a knife, a table — essence (what they are, their purpose) precedes existence. The craftsman designs the knife before making it. But humans have no prior essence: we exist first, then define ourselves through choices. There is no "human nature" that determines what we must be.

This is simultaneously liberating and terrifying. We are radically free — we cannot not choose. Even refusing to choose is a choice. And we are **radically responsible**: we cannot blame nature, God, or upbringing for who we are. "Bad faith" (mauvaise foi) is the dishonest flight from this freedom — pretending we are determined, that we had no choice.

> *"We are condemned to be free."* — Sartre, Being and Nothingness

---

## Who Are You?

Each of these traditions answers the question differently:

| Tradition | The Self Is… | Knowing Yourself Means… |
|---|---|---|
| Plato | Tripartite soul — reason, spirit, appetite | Bringing reason to rule |
| Aristotle | Form of the body — rational animal | Understanding your function and excelling at it |
| Jewish | Divine spark (neshamah) in a human body | Connecting with that divine dimension |
| Buddhist | No fixed self — a stream of processes | Releasing the clinging to a fiction |
| Sartre | Radical freedom — no fixed nature | Owning your choices without excuses |

None of these answers is obviously wrong. And they are not fully incompatible — they may be describing different dimensions of a single complex reality.
`,

  discussionPrompts: [
    "Socrates says the unexamined life is not worth living. Do you agree? Are there ways of living fully that don't involve philosophical self-examination?",
    "The Jewish tradition says you carry a divine spark (neshamah). Does this change how you think about your own moral potential? About how you treat other people?",
    "Locke says personal identity is constituted by memory. If someone develops severe amnesia, are they a different person? What does your answer reveal about what you think identity requires?",
    "Buddhism says the fixed self is a fiction. If that's true, is there any self to be responsible for actions? Or does responsibility require a fixed self?",
    "Sartre says we are condemned to be free — there is no fixed human nature. Does this feel like liberation or burden to you? Can you give an example from your own life?",
  ],

  readings: [
    {
      author: "Plato",
      title: "Apology 29d–30c (Socrates' Defense)",
      excerpt: "Socrates explains why the examined life is the only one worth living — and why he will not stop examining it even on pain of death.",
      note: "Notice the specific way Socrates frames the unexamined life: not as bad but as 'not worth living.' What is he claiming?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Talmud Bavli",
      title: "Sanhedrin 37a — 'Whoever saves a single life...'",
      excerpt: "The passage on each person as a whole world — connected to the neshamah's infinite value.",
      note: "The passage concludes: 'Therefore each person is obligated to say: the world was created for my sake.' What does this require of a person?",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "Jean-Paul Sartre",
      title: "Existentialism Is a Humanism (1945)",
      excerpt: "The clearest exposition of 'existence precedes essence' and what it demands of us.",
      note: "Sartre was giving a public lecture to defend existentialism against critics. What objections does he anticipate?",
      tradition: "modern",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask students to write three answers to 'Who am I?' in 60 seconds.",
      prompt: "Collect responses on the board: roles (student, daughter), traits (curious, anxious), values (honest, loyal), body, soul. Ask: Which of these would survive if everything else changed? Which is most essential? Use this to introduce the philosophical problem of personal identity.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Socrates and the examined life", points: ["The command 'know thyself' and what it demands.", "The elenchus: discovering what you don't know.", "Why philosophy for Socrates is a practice, not a theory."], durationMinutes: 12 },
      { heading: "Three ancient soul theories", points: ["Plato's tripartite psyche.", "Aristotle's functional self — form of the body.", "The Jewish neshamah: divine spark, three levels."], durationMinutes: 15 },
      { heading: "Personal identity over time", points: ["Physical, psychological (Locke), and narrative accounts.", "The ship of Theseus problem.", "Buddhist no-self: the most radical challenge."], durationMinutes: 13 },
      { heading: "Sartre: radical freedom and bad faith", points: ["Existence precedes essence.", "Bad faith: denying your freedom.", "The burden and freedom of self-creation."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Socrates on the examined life vs. the Talmud on each person as a whole world.",
      passage: "SOCRATES (Apology 38a): 'The unexamined life is not worth living for a human being.' TALMUD (Sanhedrin 37a): 'Therefore Adam was created alone … to teach you that whoever destroys a single soul, Scripture accounts it as if he had destroyed an entire world; and whoever saves a single soul, Scripture accounts it as if he had saved an entire world.'",
      source: "Plato, Apology; Talmud Bavli, Sanhedrin 37a",
      readingQuestions: ["Socrates values the examined soul. The Talmud values the soul's infinite worth. Are these the same kind of value?", "What does it mean practically to treat every person as 'a whole world'?", "Can you combine both: treating yourself as a whole world worth examining, and treating others the same?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person answers 'Who are you?' — then the partner asks 'Yes, but who are you *really*?' How deep does the question go?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: If the Buddhist no-self is correct — no fixed self — does moral responsibility still make sense? Can we hold people accountable?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Socratic self-examination and the Jewish tradition of cheshbon ha-nefesh.",
      connections: [
        { from: "Socratic elenchus (self-examination through dialogue)", to: "Cheshbon ha-nefesh (accounting of the soul)", link: "Both are structured practices of self-examination, not abstract theories. The Musar movement's cheshbon ha-nefesh involves regular, honest audit of one's character — similar to Socratic dialogue turned inward." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to the opening 'Who am I?' exercise.",
      exitTicket: "Which framework — Plato, Aristotle, Jewish neshamah, Buddhist no-self, or Sartre — best captures your sense of what you are? In one sentence, say why.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
