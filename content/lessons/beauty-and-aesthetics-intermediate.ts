import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "beauty-and-aesthetics-intermediate",
  topicSlug: "beauty-and-aesthetics",
  level: "intermediate",
  title: "Art, Representation, and Moral Imagination",
  subtitle: "Aristotle, Tolstoy, and what art does to us",
  traditions: ["greek", "modern", "jewish"],
  estimatedMinutes: 68,

  learningGoals: [
    "Understand Aristotle's theory of mimesis and catharsis in tragedy.",
    "Engage with Tolstoy's moral theory of art as emotional transmission.",
    "Analyze the relationship between aesthetic value and moral value.",
    "Examine the Jewish tradition's complex relationship to visual representation.",
    "Assess whether art's moral impact is relevant to its aesthetic quality.",
  ],

  keyConcepts: [
    {
      term: "Mimesis (Μίμησις)",
      tradition: "greek",
      definition: "Aristotle's concept: art is imitation — not copying reality but representing it in a way that reveals its essential structure. Tragedy imitates human action; not to describe what happened, but what could happen — revealing universal patterns of human experience. Mimesis is thus more philosophical than history.",
      sourceText: "Aristotle, Poetics Chapter 9",
    },
    {
      term: "Catharsis (Κάθαρσις)",
      tradition: "greek",
      definition: "The clarification or purging of pity and fear that Aristotle associates with tragedy. By experiencing these emotions safely (in response to fictional characters), the audience's emotional capacities are exercised and refined. Art is a form of emotional education.",
      sourceText: "Aristotle, Poetics Chapter 6",
    },
    {
      term: "Art as Emotional Infection (Tolstoy)",
      tradition: "modern",
      definition: "Leo Tolstoy's theory: good art successfully transmits the artist's feeling to the audience. The artist infects the audience with an emotion through the work. Great art transmits universal, morally elevating feelings; bad art transmits narrow, divisive, or coarsening ones.",
      sourceText: "Leo Tolstoy, What is Art? (1897)",
    },
    {
      term: "Aniconic Tradition",
      tradition: "jewish",
      definition: "The Jewish prohibition on creating images of God or idols (Second Commandment). This generated a distinctive aesthetic tradition: strong in textual and musical arts, cautious about visual representation. Some periods produced rich visual art (synagogue mosaics, manuscript illumination); others strictly avoided it.",
      sourceText: "Exodus 20:4; Deuteronomy 4:15–18",
    },
    {
      term: "Aesthetic Autonomism vs. Moralism",
      tradition: "modern",
      definition: "The debate about whether moral considerations are relevant to aesthetic evaluation. Autonomism: art should be judged purely on aesthetic grounds; moral content is irrelevant. Moralism: moral flaws in a work can be aesthetic flaws; morally good art has an aesthetic advantage. Neither position is settled.",
    },
  ],

  narrative: `
## What Does Art Do?

Plato famously expelled the poets from his ideal city. Art was imitation of imitation — twice removed from reality — and it stirred dangerous emotions rather than cultivating reason.

Aristotle disagreed. His *Poetics* is partly a defense of art — specifically tragedy — as cognitively and emotionally valuable.

The question at the heart of this lesson: **what does art actually do to us — and does it matter morally?**

---

## Aristotle: Mimesis and the Power of Imitation

Aristotle's key move is to rehabilitate mimesis (imitation). Plato thought imitation was epistemically suspect — it copied appearances, not reality. Aristotle argues that mimesis is not copying but representing universal patterns through particular cases.

Tragedy does not describe what Oedipus actually did. It shows what a person of a certain character, in certain circumstances, would do. The particular story reveals the universal — which is why Aristotle says poetry is "more philosophical and more important than history."

The specific pattern that tragedy reveals: **hamartia** (a tragic flaw or error) → reversal of fortune → recognition of what has happened → catharsis.

This is a theory of emotional education. Through watching tragedy:
- We exercise our capacities for pity (for the person who suffers) and fear (recognizing we could suffer similarly)
- We experience these emotions in a safe context (fictional characters)
- Our emotional responses are refined and calibrated

Catharsis is not suppression of emotion — it is the cultivation of appropriate emotional response.

---

## Tolstoy: Art as Moral Communication

Leo Tolstoy, in *What is Art?* (1897), was deeply suspicious of art for art's sake. He proposed a stark moral criterion: **good art transmits genuine feeling between human beings and thereby creates moral community**.

The process: the artist genuinely feels something → she encodes this in the work → the audience is "infected" by the same feeling → this creates a bond of shared experience.

The moral criterion: good art transmits feelings that bring people together — feelings of universal human dignity, compassion, and brotherhood. Bad art transmits feelings that divide people, cater to elite taste, or coarsen moral sensibility.

Tolstoy's remarkable conclusion: by his criterion, most of what is considered great art (including his own novels, he admitted!) fails. Beethoven's late quartets — too difficult, inaccessible to most people. Shakespeare — too concerned with "upper class" concerns. Only art accessible to all and genuinely morally elevating qualifies.

This is a radical position — and an uncomfortable one. It suggests the moral dimension of art is not incidental but constitutive of its aesthetic value.

---

## The Autonomism/Moralism Debate

Contemporary aesthetics has formalized this debate:

**Autonomism** (Clive Bell, Roger Fry, Oscar Wilde): Art should be evaluated on purely formal or aesthetic grounds. Its moral content is irrelevant to its aesthetic value. "All art is quite useless" (Wilde). What matters is **significant form** — the arrangement of colors, shapes, sounds, words — not what they represent.

**Moralism** (Plato, Tolstoy, Martha Nussbaum): Moral properties of a work can be aesthetic properties. A novel that encourages cruelty or diminishes humanity is aesthetically worse for it, not just morally worse. Art is a form of moral imagination — when it fails morally, it fails as art.

**Moderate moralism** (most contemporary aestheticians): Some moral flaws can constitute aesthetic flaws, but not all. The relationship is complex and case-by-case. Leni Riefenstahl's Nazi propaganda films are aesthetically accomplished and morally monstrous — this is a genuine tension, not resolvable by simple rules.

---

## The Jewish Aesthetic Tradition: Complexity of Image

The Second Commandment prohibits making graven images of God — or for use in worship. This produced a distinctive and philosophically interesting aesthetic tradition.

The prohibition is not absolute and its scope is debated. It generated:
- Rich textual traditions: midrash, Talmud, liturgical poetry (piyyut) — verbal art as the dominant form
- Strong musical traditions: synagogue chant, cantorial art, Hasidic niggunim (wordless melodies)
- Periods of visual art: the Dura-Europos synagogue (3rd century CE) has elaborate biblical frescoes; Passover Haggadahs are richly illuminated

The philosophical question: what does the aniconic tendency reveal about the relationship between image and the sacred?

One interpretation: images fix and limit; language opens. A word can carry infinite interpretation; an image pins meaning down. The Jewish preference for textual over visual art reflects a theology of the infinite God who cannot be fixed in form.

Another interpretation (Martin Buber): the prohibition is about idolatry — making something into an absolute object of devotion — not about all images. Jewish art is fully possible; it must only avoid presenting anything finite as God.

---

## Art and Moral Imagination

Martha Nussbaum (*Poetic Justice*, 1995) has argued that literary art cultivates essential moral capacities: the ability to inhabit other perspectives, to feel what others feel, to perceive the morally relevant features of a situation.

On this view, great literature does something moral philosophy cannot: it gives us practice in imaginative empathy. Reading *Anna Karenina* or *King Lear* expands our capacity to understand lives very different from our own.

This connects Aristotle (catharsis as emotional education) and Tolstoy (art as moral communication) to contemporary moral philosophy: the arts are not decoration or entertainment but a form of moral practice.
`,

  discussionPrompts: [
    "Aristotle says poetry is more philosophical than history because it shows universals through particulars. Can you think of a novel or film that taught you something universal about human nature?",
    "Tolstoy says most great art fails his moral test. Is he right that accessibility and moral elevation are the proper criteria for art? Or is he wrong about what art is for?",
    "Can you enjoy a work of art that you find morally problematic? Does that enjoyment say something about you?",
    "The Jewish aniconic tradition produced rich verbal and musical art. Does the prohibition on images impoverish or enrich a culture's aesthetic life?",
    "Nussbaum says literature builds moral imagination. Can film, music, or visual art do the same? Is narrative essential?",
  ],

  readings: [
    {
      author: "Aristotle",
      title: "Poetics, Chapters 6–9",
      excerpt: "On the definition of tragedy, catharsis, and poetry as more philosophical than history.",
      note: "Focus on what Aristotle means by 'imitation.' He's not saying art is deceptive copying — but what is he saying?",
      tradition: "greek",
      difficulty: "intermediate",
    },
    {
      author: "Leo Tolstoy",
      title: "What is Art?, Chapters 15–16",
      excerpt: "1897. Tolstoy's definition of art and his moral criterion.",
      note: "Tolstoy concludes that most of what is considered great art, including his own work, fails his criterion. Is he being consistent — or perversely self-flagellating?",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Martha Nussbaum",
      title: "Poetic Justice, Chapter 1",
      excerpt: "1995. Literature and the cultivation of moral imagination.",
      note: "Nussbaum uses literary examples extensively. Does her argument depend on literature being morally instructive — or could morally neutral art also expand imagination?",
      tradition: "modern",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,
    openingHook: {
      description: "Ask: 'Has a work of art ever changed how you see the world or other people?'",
      prompt: "Take a few responses. Then ask: 'Could a philosophy lecture do the same thing?' Use this to introduce the idea that art does something to us that argument cannot — and ask what that is.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Aristotle: mimesis and catharsis", points: ["Mimesis as representing universals through particulars.", "Hamartia, reversal, recognition — the tragic pattern.", "Catharsis as emotional education, not suppression."], durationMinutes: 18 },
      { heading: "Tolstoy: art as moral communication", points: ["The infection theory of art.", "The moral criterion: universal, uniting feelings.", "Why most great art fails Tolstoy's test."], durationMinutes: 15 },
      { heading: "Autonomism vs. moralism", points: ["Art for art's sake vs. art as moral practice.", "Can moral flaws be aesthetic flaws?", "The hard case: aesthetically accomplished, morally monstrous."], durationMinutes: 15 },
      { heading: "Jewish aesthetics: image, word, and the aniconic tradition", points: ["The Second Commandment and its scope.", "Verbal and musical art as primary forms.", "Buber on idolatry vs. art."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Aristotle on poetry as philosophical vs. Tolstoy on art as moral infection.",
      passage: "ARISTOTLE (Poetics IX): 'The function of the poet is not to describe what actually happened, but the kind of thing that might happen … Poetry, therefore, is more philosophical and more important than history; for poetry tends to give general truths while history gives particular facts.' TOLSTOY (What is Art? ch. 15): 'Art is a human activity consisting in this, that one man consciously, by means of certain external signs, hands on to others feelings he has lived through, and that other people are infected by these feelings and also experience them.'",
      source: "Aristotle, Poetics (c. 335 BCE); Tolstoy, What is Art? (1897)",
      readingQuestions: ["Aristotle says poetry reveals universal truths. Tolstoy says art transmits feelings. Are these compatible accounts — or in tension?", "Does either account explain why some art is better than other art — or only what art is?", "Which account better explains your most powerful aesthetic experiences?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person names a work of art they found both aesthetically powerful and morally troubling. How did you handle the tension?", type: "pair", depthLevel: "intermediate" },
      { prompt: "Full class: Nussbaum says literature builds moral imagination. But doesn't this make art subordinate to morality? Can't art have value beyond moral education?", type: "full-class", depthLevel: "intermediate" },
    ],
    crossTraditionBridge: {
      description: "Aristotle's catharsis and the Jewish concept of teshuvah through liturgical song.",
      connections: [
        { from: "Aristotle's catharsis — emotional clarification through art", to: "High Holiday liturgy (Kol Nidrei, Unetaneh Tokef) — emotional and spiritual transformation through sacred song", link: "Both suggest that aesthetic experience can produce profound emotional and moral transformation. Aristotle locates this in tragedy's formal structure. Jewish liturgy locates it in the affective power of sacred melody and poetry — the Kol Nidrei melody produces a kind of catharsis of the year's failures, preparing for teshuvah (return). Art as moral practice appears in both traditions." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the opening — can art change how you see the world in ways argument cannot?",
      exitTicket: "In one sentence: 'The most important difference between Aristotle's and Tolstoy's account of art is ___.''",
      durationMinutes: 5,
    },
  },
};

export default lesson;
