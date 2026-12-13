import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "time-and-eternity-beginner",
  topicSlug: "time-and-eternity",
  level: "beginner",
  title: "What Is Time?",
  subtitle: "Heraclitus, Shabbat, and Augustine's restless mind",
  traditions: ["greek", "jewish", "modern", "continental"],
  estimatedMinutes: 50,

  learningGoals: [
    "Understand Heraclitus's claim about the river and what it means for change and identity.",
    "Explain Augustine's insight that time is a 'distension of the soul.'",
    "Connect the Jewish concept of Shabbat to philosophical ideas about eternity.",
    "Distinguish between cyclical, linear, and eternal conceptions of time.",
  ],

  keyConcepts: [
    {
      term: "Panta Rhei (Πάντα ῥεῖ)",
      tradition: "greek",
      definition: "Greek for 'everything flows' — attributed to Heraclitus (c. 500 BCE). Reality is not stable substance but constant flux. 'You cannot step into the same river twice, for new waters are always flowing in.'",
      sourceText: "Heraclitus, Fragments 12 and 91",
    },
    {
      term: "Distension of the Soul",
      tradition: "modern",
      definition: "Augustine's (354–430 CE) insight in the Confessions: time exists in the mind, not in the world. The past is memory, the future is anticipation, the present is attention. Time is a 'stretching' (distension) of the soul across memory, attention, and expectation.",
      sourceText: "Augustine, Confessions XI.26–28",
    },
    {
      term: "Olam (עוֹלָם)",
      tradition: "jewish",
      definition: "Hebrew for 'world' and 'eternity' — the same word. Suggests that eternity is not outside the world (as in Greek thought) but its deepest dimension. L'olam va'ed (forever and ever) — time and eternity are not opposed but nested.",
    },
    {
      term: "Shabbat as Eternity in Time",
      tradition: "jewish",
      definition: "The Jewish theologian Abraham Joshua Heschel argued that Shabbat is a 'palace in time' — not a day without work but a day that creates a different relationship to time altogether. Shabbat anticipates the messianic age: a foretaste of eternity within history.",
      sourceText: "Abraham Joshua Heschel, The Sabbath (1951)",
    },
  ],

  narrative: `
## The Most Obvious Mystery

Time is the most obvious thing in the world. Everything happens in time. You are reading this in time. You were born in time. You will die in time.

And yet: what exactly is time? Augustine famously wrote: "What then is time? If no one asks me, I know. If I wish to explain it to one who asks, I know not."

This is the paradox of time: it is utterly familiar and completely mysterious.

---

## Heraclitus: Everything Flows

Heraclitus of Ephesus (c. 535–475 BCE) offered what may be the first great philosophical theory of time: **everything flows** (*panta rhei*).

His most famous fragment: "You cannot step into the same river twice." Why? Because the second time you step in, the water is different — new water has flowed in, old water has flowed out. And *you* are different — your cells have changed, your thoughts have changed, a moment has passed.

For Heraclitus, the fundamental structure of reality is **flux** — not static being (as Parmenides claimed) but constant change. The river remains the river not despite the changing water but *through* it: identity is preserved through change, not by escaping it.

This raises a profound question: if everything flows — if the person you were a moment ago is already gone — what exactly persists? What makes the river still a river?

---

## Plato's Escape from Time

Plato was disturbed by Heraclitus's flux. If everything changes, how can anything be known? Knowledge requires something stable to hold onto.

His solution: the **Forms** exist outside time altogether. The Form of Beauty is eternally, unchangingly beautiful — not beautiful now and dull later, not beautiful from one angle and ugly from another. Perfect, permanent, timeless.

The physical world — in time, in flux — is only a dim reflection of the eternal Forms. Time itself, Plato says in the Timaeus, is "a moving image of eternity."

---

## Augustine: Time Exists in the Mind

Augustine (354–430 CE) approached time from a theological angle. His question: if God created the world, what was God doing *before* creation? This question assumes that "before" makes sense — that time existed before creation. But Augustine argues that time was created with the world. There was no "before."

More profoundly: Augustine asks what we mean when we say the past, present, and future. The past no longer exists; the future does not yet exist; the present is an instantaneous point with no duration. So where does time actually exist?

His answer: **in the mind**.

- The past exists as *memory*
- The future exists as *expectation*
- The present exists as *attention*

Time is not "out there" in the world — it is "in here," in the mind's capacity to extend itself across memory, attention, and anticipation. Time is a *distension* (stretching) of the soul.

> *"In you, O my mind, I measure time."*
> — Augustine, Confessions XI.27

---

## Jewish Time: Linear, Covenantal, and Sabbatical

Greek time tends to be **cyclical**: the cosmos goes through eternal cycles, returning to the same states. This is the "eternal return" — history does not go anywhere, it goes in circles.

Jewish time is fundamentally **linear**: creation has a beginning (B'reishit), history has a direction (toward redemption and the messianic age), and each moment is unique and unrepeatable. The Exodus happened once; we remember it every year — but we do not think it will simply recur.

This linear time is **covenantal**: it is not just passage but promise. Time moves toward a destination that God has committed to — the fulfillment of creation.

But within this linear time, Shabbat creates a different experience. Abraham Joshua Heschel calls Shabbat "a palace in time." On Shabbat, the relentless forward march of linear time is suspended. Not because nothing happens but because the relationship to time changes — from production and acquisition to presence and appreciation.

> *"The Sabbath is not an interlude but the climax of living."*
> — Heschel, The Sabbath

---

## Heidegger: Temporality as the Structure of Existence

Martin Heidegger (1889–1976) argued that time is not a container in which events occur — it is the fundamental structure of human existence.

We are always already thrown into a past we did not choose, projecting toward a future we cannot fully control, and acting in a present that is shot through with both. This is **temporality** (*Zeitlichkeit*): not clock time but the lived structure of existence.

What makes human existence unique: we are the beings for whom our own existence is a question. We are not just in time — we *have* time, we relate to it, we can run ahead to our death and find in that confrontation the basis for authentic existence.

---

## A Question to Carry

Ancient Greeks tended to think what is highest is *outside* time — eternal, unchanging, perfect. The Hebrew tradition tended to think the highest is *in* time — the covenant unfolds in history, God acts in events, the messianic age comes at the end of historical time.

Is eternity outside time (Plato) or within it (Heschel's Shabbat)? This may be the most important question about the relationship between the divine and the world.
`,

  discussionPrompts: [
    "Heraclitus says you cannot step into the same river twice. Can you think of something in your life that is both changing constantly and somehow 'the same'? What holds it together?",
    "Augustine says time exists in the mind, not the world. If that's true, what happens to time when you're dreamlessly asleep?",
    "Heschel says Shabbat is a 'palace in time.' Have you ever experienced a moment where your relationship to time felt fundamentally different — not rushing but simply present?",
    "Greek time is cyclical; Jewish time is linear. Does your own experience of time feel more circular (seasons, years) or linear (a story with a beginning and end)?",
    "Augustine says there is no 'before' creation because time was created with the world. Does this make sense? What would it mean for there to be no time?",
  ],

  readings: [
    {
      author: "Augustine",
      title: "Confessions, Book XI, Chapters 11–28",
      excerpt: "354–430 CE. Augustine's investigation of time and eternity.",
      note: "Augustine writes in a confessional, prayerful mode — unlike most philosophy. Notice how the form shapes the content.",
      tradition: "modern",
      difficulty: "beginner",
    },
    {
      author: "Abraham Joshua Heschel",
      title: "The Sabbath, Chapter 1",
      excerpt: "1951. Shabbat as a 'palace in time' — the architecture of holiness in time.",
      note: "Heschel is a poet as much as a philosopher. What is his main argument about why Shabbat matters?",
      tradition: "jewish",
      difficulty: "beginner",
    },
    {
      author: "Heraclitus",
      title: "Fragments 12, 49a, 91",
      excerpt: "The river fragments — the most famous expressions of panta rhei.",
      note: "Heraclitus is a difficult pre-Socratic — his fragments are aphorisms, not arguments. Sit with each fragment before moving to the next.",
      tradition: "greek",
      difficulty: "beginner",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 70,
    openingHook: {
      description: "Ask: 'Point to where yesterday is.'",
      prompt: "Students find this impossible. Ask: 'Where is the past? Where is the future? Where is the present?' Use this to open Augustine's insight that time is a feature of mind, not space.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Heraclitus and flux", points: ["The river fragments.", "Identity through change.", "What Plato's rejection of Heraclitus shows about the Greek attitude toward time."], durationMinutes: 15 },
      { heading: "Augustine: time in the soul", points: ["The puzzle of past, present, and future.", "Time as distension: memory, attention, expectation.", "No 'before' creation."], durationMinutes: 15 },
      { heading: "Jewish time: linear, covenantal, sabbatical", points: ["Linear vs. cyclical time.", "Heschel on Shabbat as a palace in time.", "The messianic horizon."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Augustine on time in the mind vs. Heschel on Shabbat as eternity in time.",
      passage: "AUGUSTINE (Confessions XI.26): 'But what is now plain and clear is, that neither things future nor things past are. Nor is it properly said, 'there are three times, past, present, and future'; but perchance it might be properly said, 'there are three times; a present of things past, a present of things present, and a present of things future.'' HESCHEL (The Sabbath): 'Technical civilization is man's conquest of space … Judaism is a religion of time aiming at the sanctification of time.'",
      source: "Augustine, Confessions XI; Heschel, The Sabbath",
      readingQuestions: ["Augustine locates time in the mind. Heschel locates holiness in time. Can both be right?", "What does it mean to 'sanctify time' (Heschel)? Can you sanctify something that exists only in the mind (Augustine)?"],
      durationMinutes: 12,
    },
    discussionPrompts: [
      { prompt: "In pairs: each person describes one experience of 'timelessness' — a moment when you lost track of time. What was happening? Was time absent, or just experienced differently?", type: "pair", depthLevel: "beginner" },
      { prompt: "Full class: Is Shabbat possible in a 24/7 digital world? What would genuine Shabbat require?", type: "full-class", depthLevel: "beginner" },
    ],
    crossTraditionBridge: {
      description: "Heraclitean flux and Jewish linear time.",
      connections: [
        { from: "Heraclitean flux (everything changes)", to: "Jewish awareness of historical uniqueness (each moment is unrepeatable)", link: "Both reject the cyclical view that history just repeats. For Heraclitus, the river's water is always new; for Jewish thought, each historical event is unique. But Heraclitus draws no meaning from this uniqueness; Jewish theology finds in it the basis of covenantal promise." },
      ],
      durationMinutes: 5,
    },
    closingSynthesis: {
      description: "Return to 'point to where yesterday is.'",
      exitTicket: "In one sentence: 'Time is primarily a property of ___ — not ___ — because ___.'",
      durationMinutes: 5,
    },
  },
};

export default lesson;
