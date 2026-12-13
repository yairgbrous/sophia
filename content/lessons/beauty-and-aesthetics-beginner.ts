import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "beauty-and-aesthetics-beginner",
  topicSlug: "beauty-and-aesthetics",
  level: "beginner",
  title: "What Makes Something Beautiful?",
  subtitle: "Plato, Kant, and the experience of the beautiful",
  traditions: ["greek", "modern", "jewish"],
  estimatedMinutes: 52,

  learningGoals: [
    "Understand what aesthetics is and why beauty is a philosophical problem.",
    "Distinguish subjective from objective accounts of beauty.",
    "Explain Kant's claim that aesthetic judgments are universally valid but not conceptually grounded.",
    "Engage with the Jewish concept of hiddur mitzvah as a philosophical aesthetics of sanctity.",
    "Reflect on what your own aesthetic experiences reveal about value.",
  ],

  keyConcepts: [
    {
      term: "Aesthetics",
      tradition: "modern",
      definition: "The branch of philosophy concerned with beauty, art, and aesthetic experience. From the Greek aisthesis (perception). Questions: Is beauty objective or subjective? What is the difference between art and craft? Can moral ugliness make something aesthetically worse?",
    },
    {
      term: "Beauty as Objective (Plato)",
      tradition: "greek",
      definition: "Plato's view: Beauty is a Form — an eternal, perfect, unchanging reality that beautiful things participate in. In the Symposium, Diotima describes the ascent from particular beautiful things → beautiful bodies → beautiful souls → beautiful practices → Beauty itself. The experience of beauty is ultimately an encounter with eternal truth.",
      sourceText: "Plato, Symposium 210a–211d",
    },
    {
      term: "Free Play of Faculties (Kant)",
      tradition: "modern",
      definition: "Kant's account of aesthetic judgment: when we experience something as beautiful, our imagination and understanding enter into a free, harmonious play that cannot be captured in any concept. This is why aesthetic judgment feels both personal (it is my experience) and universal (I expect everyone to agree).",
      sourceText: "Kant, Critique of Judgment §§9, 22",
    },
    {
      term: "Hiddur Mitzvah (הִדּוּר מִצְוָה)",
      tradition: "jewish",
      definition: "The beautification of a commandment — adding aesthetic quality beyond the minimum required. 'This is my God and I will beautify Him' (Exodus 15:2, interpreted by the rabbis): fulfill commandments with beautiful objects, careful performance, and aesthetic intentionality. Beauty is a form of worship.",
      sourceText: "Talmud Bavli, Shabbat 133b",
    },
    {
      term: "Sublime",
      tradition: "modern",
      definition: "The experience of something vast, overwhelming, or terrifying that also produces a sense of awe and expansion. Distinguished from the beautiful (which pleases) by its element of power and even fear. Kant: the sublime shows us our own moral greatness — our reason transcends what overwhelms the body.",
      sourceText: "Kant, Critique of Judgment §§23–29",
    },
  ],

  narrative: `
## The Question We Already Answer Every Day

You hear a piece of music and it moves you. You see a painting and are stopped in your tracks. You read a poem and feel something shift. You look at a building and find it ugly, or lovely, or awe-inspiring.

You are already doing aesthetics. The question is whether you can explain what you are doing.

---

## Is Beauty in the Eye of the Beholder?

The common answer: beauty is subjective. It's just a matter of personal taste. "One man's trash is another man's treasure."

But this common answer has a problem: when you call something beautiful, you don't say "I find this beautiful" in the same way you say "I find this salty." You say "this *is* beautiful" — and you expect other people to agree, or you think they are *wrong* if they don't.

Beauty judgments feel universal. They feel like they are tracking something real, not just reporting a private preference.

This creates the central problem of aesthetics: **beauty judgments feel both personal (they arise from my experience) and universal (I expect agreement)**.

---

## Plato: Beauty as Eternal Form

Plato thought beauty was objective — in fact, more real than beautiful things.

In the *Symposium*, the wise woman Diotima describes a "ladder of beauty": you start by loving a beautiful body. Then you realize that all beautiful bodies share something. So you ascend to loving beauty itself — the form that makes beautiful things beautiful.

The highest beauty is not any particular thing. It is eternal, unchanging, pure — existing "alone by itself with itself, always single in form." Beautiful things are beautiful because they participate in this form.

For Plato, the experience of beauty is ultimately a philosophical and even spiritual experience. The person who truly loves beauty is on the way to wisdom.

---

## Kant: The Free Play of Imagination

Immanuel Kant (1724–1804) gave the most sophisticated philosophical account of beauty in his *Critique of Judgment* (1790).

Kant's crucial insight: a judgment of taste (a beauty judgment) is **neither purely subjective nor purely objective**. It is not:
- A mere report of personal preference ("I like chocolate ice cream")
- An objective description that follows from concepts ("this triangle has three sides")

It is something in between: a judgment that arises from a **free play** between imagination and understanding. The beautiful object sets our imaginative and cognitive faculties into harmonious movement — not because we have recognized it as an instance of a type, but because it perfectly occasions this free activity.

This free play produces pleasure — and because it rests on our **shared cognitive faculties** (all humans imagine and understand), we can legitimately expect others to share our aesthetic pleasure. The judgment is universal — but universality claimed, not proven.

Hence Kant's odd formulation: beauty judgments are **subjective-universal** — they arise from individual experience but make a claim on everyone.

---

## The Sublime: When Beauty Overwhelms

Kant distinguishes beauty from the **sublime**. The beautiful is pleasing, proportionate, comfortable. The sublime is overwhelming — a vast mountain range, a storm at sea, the starry sky.

The sublime initially produces discomfort — a sense of smallness, inadequacy. But then it produces a different feeling: the recognition that our *reason* transcends any physical immensity. The ocean is vast; but I can think the entire ocean. My reason is greater than the ocean.

This is a strange move: the experience of the sublime is ultimately an experience of our own moral greatness. It reminds us that we are not just natural beings — we are rational, free beings who can stand over against the whole of nature.

---

## Hiddur Mitzvah: Beauty as Worship

The Jewish tradition adds another dimension: beauty as a form of worship.

The rabbis derive from Exodus 15:2 ("This is my God and I will beautify Him") a principle: **hiddur mitzvah** — the obligation to beautify commandments. You must have a Shabbat candle; you should have a beautiful one. You must have an etrog (citron) for Sukkot; you should seek a beautiful one. You must wear tzitzit; they should be as beautiful as possible.

This is a philosophical aesthetics embedded in religious law. It says:

1. Beauty is not incidental to religion — it is a form of service to God
2. Physical, sensory beauty has religious significance — it is not merely decoration
3. The standard of "beautiful" for religious objects is a genuine aesthetic standard, not just ritual adequacy

This creates an interesting contrast with Plato, who sometimes distrusted sensory beauty as a distraction from spiritual truth. Jewish hiddur mitzvah says: sensory beauty *is* a path to the divine, not an obstacle.

---

## What Your Aesthetic Experiences Reveal

The philosophical significance of beauty is not just theoretical. How you respond to art, music, nature, and design reveals your values and your vision of what matters.

When something is truly beautiful to you, it typically involves:
- **Recognition**: Something seems right, proper, fitting
- **Revelation**: You see something you hadn't seen before
- **Connection**: The beautiful thing seems to point beyond itself

Whether beauty is objective (Plato), universally valid but not conceptually grounded (Kant), or a form of sanctity (hiddur mitzvah) — in all three cases, it is not merely arbitrary. Something is at stake in aesthetic experience that goes beyond preference.
`,

  discussionPrompts: [
    "Kant says beauty judgments claim universal agreement but can't be proven. Have you ever argued about whether something is beautiful? What were you really arguing about?",
    "Plato says the most beautiful things are eternal, non-physical Forms. But we find beautiful things in the physical world. Is Plato's account too 'other-worldly'?",
    "Hiddur mitzvah says beauty is a form of worship. Can you think of examples from other traditions where beauty and the sacred are connected?",
    "The sublime produces discomfort before it produces awe. Can something terrifying be beautiful? Give an example.",
    "Is there such a thing as an objective standard of beauty — or is it always culturally specific?",
  ],

  readings: [
    {
      author: "Plato",
      title: "Symposium 210a–211d (Diotima's Ladder)",
      excerpt: "The ascent from particular beautiful things to Beauty itself.",
      note: "Diotima is describing a kind of philosophical initiation. What is the difference between someone who loves a beautiful body and someone who loves Beauty itself?",
      tradition: "greek",
      difficulty: "beginner",
    },
    {
      author: "Immanuel Kant",
      title: "Critique of Judgment §§1–9 (Analytic of the Beautiful)",
      excerpt: "1790. The four moments of the judgment of taste.",
      note: "Kant distinguishes four features of beauty judgments. Focus on the tension between 'subjective' and 'universal.'",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Talmud Bavli",
      title: "Shabbat 133b (Hiddur Mitzvah)",
      excerpt: "The derivation and application of the principle of beautifying commandments.",
      note: "What is the connection between beauty and religious obligation in this passage? Is beauty obligatory or supererogatory?",
      tradition: "jewish",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Show two images — one conventionally beautiful, one challenging or ugly — and ask which is 'more beautiful.'",
      prompt: "After students respond, ask: 'How do you know?' Push: 'Is that just your preference — or are you claiming everyone should agree with you?' Use the disagreement to introduce the central problem: beauty judgments feel both personal and universal.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "The problem: subjective-universal beauty", points: ["Why 'it's just taste' doesn't satisfy.", "Why 'it's purely objective' doesn't satisfy either.", "The gap that aesthetics tries to fill."], durationMinutes: 12 },
      { heading: "Plato: the ladder of beauty", points: ["Particular beautiful things → Beauty itself.", "What is gained (and lost) by ascending the ladder.", "Beauty as an encounter with eternal truth."], durationMinutes: 15 },
      { heading: "Kant: free play and aesthetic judgment", points: ["Neither preference nor concept.", "Imagination and understanding in harmonious play.", "The beautiful and the sublime distinguished."], durationMinutes: 15 },
      { heading: "Hiddur mitzvah: beauty as worship", points: ["The rabbinic derivation.", "What hiddur adds to minimum obligation.", "Beauty as a religious category."], durationMinutes: 10 },
    ],
    textEncounter: {
      description: "Plato on the ladder of beauty vs. Kant on aesthetic judgment.",
      passage: "PLATO (Symposium 211a): 'He will see [Beauty] as absolute, existing alone with itself, unique, eternal, and all other beautiful things as partaking of it … [not in] any form of knowledge or in any creature, or in earth, or in heaven, or in anything that is — but Beauty itself.' KANT (Critique of Judgment §6): 'The beautiful is that which pleases universally without a concept … the pleasure is universally communicable, though it is not based on any concept of the object.'",
      source: "Plato, Symposium (380 BCE); Kant, Critique of Judgment (1790)",
      readingQuestions: ["Both Plato and Kant say beauty has universal significance. But they ground this universality differently. What is the difference?", "Plato's Beauty is an eternal object. Kant's beauty is an experience. Which account captures your aesthetic experience better?", "Can both be right — or are they incompatible?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person describes something they find genuinely beautiful — natural, artistic, or everyday. What makes it beautiful to you?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: Does hiddur mitzvah imply that there are right and wrong ways to make beautiful religious objects? Is that aesthetic judgment — or just tradition?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Plato's Beauty as Form and the rabbinic concept of noi (beauty) as reflecting divine glory.",
      connections: [
        { from: "Plato's Form of Beauty — eternal, non-physical, encountered through philosophical ascent", to: "Hiddur mitzvah — physical, sensory, beautiful objects as a form of divine service", link: "Plato mistrusted sensory beauty as a distraction from eternal beauty. Jewish hiddur mitzvah locates the sacred precisely in physical beauty — the beautiful etrog, the beautiful menorah, the beautiful Torah scroll. The divergence reveals different assumptions about matter, spirit, and where the divine is encountered." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to the opening images — has anyone's view changed?",
      exitTicket: "In one sentence: 'When I say something is beautiful, I am claiming ___.''",
      durationMinutes: 5,
    },
  },
};

export default lesson;
