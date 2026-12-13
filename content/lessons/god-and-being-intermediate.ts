import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "god-and-being-intermediate",
  topicSlug: "god-and-being",
  level: "intermediate",
  title: "Divine Attributes and the Problem of Evil",
  subtitle: "Can an all-powerful, all-knowing, all-good God permit suffering?",
  traditions: ["jewish", "greek", "modern", "islamic"],
  estimatedMinutes: 70,

  learningGoals: [
    "State the logical problem of evil precisely and identify its three premises.",
    "Distinguish the logical, evidential, and existential versions of the problem.",
    "Analyze the Free Will Defense and its limits.",
    "Engage with Jewish responses to theodicy including Maimonides, Lamentations, and post-Holocaust theology.",
    "Evaluate whether the problem of evil is a defeater for theism.",
  ],

  keyConcepts: [
    {
      term: "Omnipotence, Omniscience, Omnibenevolence",
      tradition: "modern",
      definition:
        "The 'three O's' of classical theism: God is all-powerful, all-knowing, and perfectly good. Taken together, they create the problem of evil: if God has all three, why does evil exist?",
    },
    {
      term: "Logical Problem of Evil",
      tradition: "analytic",
      definition:
        "J.L. Mackie's (1955) formulation: it is *logically impossible* for an omnipotent, omniscient, omnibenevolent God to coexist with any evil. If God exists, evil cannot — and yet it does. Therefore God does not exist.",
      sourceText: "J.L. Mackie, 'Evil and Omnipotence,' Mind 64 (1955)",
    },
    {
      term: "Free Will Defense",
      tradition: "modern",
      definition:
        "Alvin Plantinga's response: a world with genuinely free creatures capable of love and moral agency is more valuable than a world of moral robots. God cannot create free creatures and guarantee they always choose well — that is a logical contradiction. So God permits moral evil as the price of freedom.",
      sourceText: "Alvin Plantinga, God, Freedom, and Evil (1974)",
    },
    {
      term: "Natural Evil",
      tradition: "modern",
      definition:
        "Suffering caused not by human choice but by nature: earthquakes, disease, tsunamis. The Free Will Defense does not address natural evil — no human being chose the Lisbon earthquake. This is the hardest case for theodicy.",
    },
    {
      term: "Hester Panim (הֶסְתֵּר פָּנִים)",
      tradition: "jewish",
      definition:
        "Hebrew for 'the hiding of the face.' A theological concept drawn from Deuteronomy 31:17–18 and used extensively in Jewish thought to describe God's apparent absence during catastrophe. Not an explanation of suffering, but an acknowledgment of its incomprehensibility within the covenant.",
      sourceText: "Deuteronomy 31:17–18; Eliezer Berkovits, Faith After the Holocaust (1973)",
    },
    {
      term: "Tsimtsum (צִמְצוּם)",
      tradition: "jewish",
      definition:
        "Kabbalistic concept (Isaac Luria, 16th c.) that God 'contracted' or withdrew to create space for the world. This withdrawal (tsimtsum) created a void in which evil could arise — evil is not God's creation but the consequence of God making room for genuine otherness.",
      sourceText: "Lurianic Kabbalah; Gershom Scholem, Major Trends in Jewish Mysticism",
    },
  ],

  narrative: `
## The Sharpest Objection

Of all the arguments against theism, the **problem of evil** is the most viscerally powerful. It doesn't depend on abstract logic about possibility and necessity — it points to the world we actually live in.

Children are born with terminal illness. Earthquakes bury thousands. The innocent suffer while the wicked flourish. If there is an all-powerful God who is perfectly good, why?

The philosopher J.L. Mackie sharpened this into a logical argument in 1955. Let's examine it carefully.

---

## The Logical Problem

Mackie's argument:

1. God is omnipotent (can do anything logically possible).
2. God is omnibenevolent (is perfectly good and wills the elimination of all evil).
3. Evil exists.
4. Therefore God does not exist.

The argument rests on a hidden premise: if God is omnipotent and omnibenevolent, God could and would eliminate evil. Since evil persists, at least one of premises 1 or 2 must be false — or God does not exist.

This is a deductive argument. If the premises are true and the logic is valid, the conclusion follows necessarily.

---

## The Free Will Defense

Alvin Plantinga (1974) offered what has become the dominant philosophical response. The key insight: **genuine freedom is logically incompatible with guaranteed good behavior.**

If God creates beings that are genuinely free — capable of real love, real moral choice, real relationship — God cannot at the same time guarantee they always choose well. A being that is "free but guaranteed never to sin" is not genuinely free; it's a puppet.

So the choice is not between:
- (A) a world with God and no evil
- (B) a world with no God and some evil

But between:
- (A) a world of genuine moral agents who sometimes choose evil
- (B) a world of moral robots who always do the right thing

Plantinga argues that (A) is more valuable than (B). Therefore, God creating free beings and permitting moral evil is not a failure of goodness — it is the cost of creating something genuinely valuable.

**The objection Plantinga does not fully answer**: What about *natural* evil — disease, tsunamis, the suffering of animals over millions of years of evolution? No human free will caused the Lisbon earthquake of 1755 or childhood leukemia.

---

## The Evidential Problem

Even if Mackie's logical problem is answered, there is a second version: the **evidential problem of evil** (William Rowe, 1979).

This is weaker but perhaps more stubborn: even if the coexistence of God and evil is *logically possible*, the sheer *amount* and *distribution* of suffering — the gratuitousness of it, the suffering of the innocent, the horror of the Holocaust — makes the existence of a good God *unlikely*.

The evidential problem doesn't claim God cannot exist. It claims that evil is evidence *against* the existence of God, in the same way that finding no water on a planet is evidence against life — not proof of absence, but weighty evidence.

---

## Jewish Responses: Beyond Explanation

The Jewish tradition largely refuses the terms of the debate as framed by Western philosophy.

**The Talmudic tradition** offers the question itself as the proper response. When Moses asks to understand God's ways — specifically, why the righteous suffer — God's answer is not an explanation but a theophany: God shows Moses God's back (Exodus 33). The suffering of the innocent is a mystery, not a philosophical problem to be solved.

**Maimonides** offered a rationalist response: most evil is caused by human ignorance and moral failure, not by God. What we call "evil" is often the absence of good (a privation), not a positive force in the world. And much suffering that appears evil from a human perspective would look different from an infinite vantage point.

**Post-Holocaust theology** fractured these frameworks. The question after Auschwitz is not simply "why does evil exist?" but "where was God during the systematic murder of one and a half million children?"

- **Elie Wiesel** described a scene in *Night* where three Jewish prisoners were hanged, one of them a child who took forty-five minutes to die. Someone behind Wiesel whispered: "Where is God?" — and Wiesel heard a voice within him answer: "Here he is — hanging on these gallows." This is not atheism; it is a shattering of all prior theodicy.

- **Eliezer Berkovits** (1973) recovered the concept of *hester panim* — God's hiding of the face — as a theological category for the Holocaust: the God who gave humans genuine freedom must sometimes be absent precisely *because* of that freedom. The hiding of the face is not abandonment but the price of making human history real.

- **Hans Jonas** (1984) proposed the most radical response: in the Holocaust, God chose to be powerless — not because God had to be, but because God voluntarily *gave up* power to allow genuine human history. After Auschwitz, we cannot speak of an omnipotent God.

---

## Two Traditions, One Question

The philosophical tradition asks: *Is the existence of God logically compatible with evil?*

The Jewish tradition asks: *What do I say to God in the face of this?*

These are different questions. The first is about metaphysical coherence. The second is about relationship, covenant, and the honesty required by both.

What is striking is that both traditions, at their deepest, resist false comfort. Mackie refuses to paper over the logical problem. Job refuses to offer dishonest explanations. Wiesel refuses to pretend the camps didn't happen. The commitment to truth is shared — even as the frameworks diverge.
`,

  discussionPrompts: [
    "Does Plantinga's Free Will Defense work for moral evil? Does it work for natural evil? If it only works for moral evil, is that enough to answer the problem?",
    "Berkovits argues that God *must* hide the face to allow human freedom to be real. Does this make God's hiddenness during the Holocaust more or less troubling?",
    "Hans Jonas says God voluntarily gave up omnipotence to allow real human history. If God is not omnipotent, does this change whether you would pray to God, trust God, or follow God's commands?",
    "Is the evidential problem of evil persuasive? Does the sheer amount of suffering count as evidence against God's existence — or is evidence from suffering just an emotional reaction dressed up as argument?",
    "Maimonides says most evil is caused by human ignorance and moral failure. Is this a satisfying answer? Does it account for the suffering of infants, animals, and victims of natural disaster?",
  ],

  readings: [
    {
      author: "J.L. Mackie",
      title: "Evil and Omnipotence",
      excerpt: "Mind 64:254 (1955), pp. 200–212. The clearest statement of the logical problem of evil.",
      note: "Identify the hidden premise that connects the three Os to the nonexistence of God.",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Alvin Plantinga",
      title: "God, Freedom, and Evil, Part II",
      excerpt: "1974. The definitive statement of the Free Will Defense.",
      note: "Look carefully at the section on 'transworld depravity' — this is the most controversial and important part.",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Elie Wiesel",
      title: "Night, Chapter 4 (The Hanging Scene)",
      excerpt: "The scene of the hanging of the child and the question 'Where is God now?'",
      note: "This is not a philosophical argument — it is testimony. How should philosophical theodicy respond to testimony?",
      tradition: "jewish",
      difficulty: "intermediate",
    },
    {
      author: "Hans Jonas",
      title: "The Concept of God After Auschwitz (1984)",
      excerpt: "The essay proposing a God who chose powerlessness.",
      note: "Jonas was himself a Holocaust survivor. Does his biographical position give his argument more weight — or is that irrelevant to its philosophical validity?",
      tradition: "jewish",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,

    openingHook: {
      description: "Present a real case of natural evil — a historical disaster or disease — and ask students to explain it.",
      prompt:
        "Describe the 2004 Indian Ocean tsunami (230,000 dead, including thousands of children playing on beaches on Christmas morning). Ask: 'If you believe in God, how do you explain this?' Collect responses. Then say: 'Every response you've offered has a name in philosophy. By the end of this lesson, you'll know what it is — and its strongest objection.'",
      durationMinutes: 10,
    },

    lectureOutline: [
      {
        heading: "Mackie's logical problem: the precise argument",
        points: [
          "The three omni-properties and what they entail.",
          "The hidden premise: an omnipotent, omnibenevolent God would eliminate evil.",
          "Why Mackie concludes the coexistence of God and evil is logically impossible.",
        ],
        durationMinutes: 12,
      },
      {
        heading: "Plantinga's Free Will Defense",
        points: [
          "The value of genuine freedom: a world with free agents is more valuable than moral robots.",
          "Logical impossibility of guaranteed-free-and-always-good.",
          "The problem: natural evil remains unexplained.",
        ],
        durationMinutes: 12,
      },
      {
        heading: "The evidential problem: even if logically possible, is it probable?",
        points: [
          "Rowe's evidential argument: gratuitous evil as evidence against theism.",
          "The difference between logical and evidential arguments.",
          "Skeptical theism: perhaps we cannot assess what God would permit.",
        ],
        durationMinutes: 10,
      },
      {
        heading: "Jewish responses: from Maimonides to post-Holocaust theology",
        points: [
          "Maimonides: evil as privation and human failure.",
          "Hester panim: God's hiddenness as theological category.",
          "Wiesel: testimony as anti-theodicy.",
          "Jonas: a God who chose powerlessness.",
        ],
        durationMinutes: 15,
      },
    ],

    textEncounter: {
      description: "Mackie's argument set against Wiesel's testimony.",
      passage:
        "MACKIE (1955): 'If God is omnipotent, then God can prevent evil. If God is wholly good, then God wants to prevent evil … But the evil things exist: either the creator of the world had not perfect goodness, or did not have complete power, or both.' WIESEL (Night): 'Behind me, I heard the same man asking: Where is God now? And I heard a voice within me answer him: Where is He? Here He is — He is hanging here on these gallows.'",
      source: "Mackie, 'Evil and Omnipotence' (1955); Wiesel, Night (1960)",
      readingQuestions: [
        "Mackie's argument is abstract and logical. Wiesel's response is personal and visceral. Which mode of engagement with evil do you find more honest?",
        "Does Wiesel's answer imply that God died in the Holocaust, or that God suffered in the Holocaust? Does the difference matter?",
        "Can Mackie's argument be 'answered' by Wiesel — or are they asking different questions?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "In pairs: construct the strongest possible theodicy for a child dying of cancer. Then identify the weakest point in your own argument.",
        type: "pair",
        depthLevel: "intermediate",
      },
      {
        prompt:
          "Full class: Hans Jonas says God voluntarily gave up omnipotence. Does a non-omnipotent God solve the problem of evil? What does it cost theologically?",
        type: "full-class",
        depthLevel: "intermediate",
      },
    ],

    crossTraditionBridge: {
      description: "Connect the problem of evil across traditions.",
      connections: [
        {
          from: "Mackie's logical problem",
          to: "Job's protest",
          link: "Job anticipates the logical problem: he insists his suffering is undeserved and demands an account. God's answer (the whirlwind) is not a theodicy — it is a confrontation with divine infinity that transforms the question.",
        },
        {
          from: "Plantinga's Free Will Defense",
          to: "Maimonides on the origin of evil",
          link: "Both locate most evil in deficiency and human failing rather than in positive divine intention — though their frameworks are very different.",
        },
      ],
      durationMinutes: 6,
    },

    closingSynthesis: {
      description: "Return to the opening tsunami case. Have students classify their earlier responses.",
      exitTicket:
        "Name the theodicy you gave at the start of class. Now: is it stronger or weaker after today's lesson? In one sentence, say why.",
      durationMinutes: 5,
    },
  },
};

export default lesson;
