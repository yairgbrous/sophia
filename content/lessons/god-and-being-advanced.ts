import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "god-and-being-advanced",
  topicSlug: "god-and-being",
  level: "advanced",
  title: "Being, Nothingness, and the Ground of Existence",
  subtitle: "Heidegger, Levinas, and the God beyond metaphysics",
  traditions: ["continental", "jewish", "modern", "analytic"],
  estimatedMinutes: 90,

  learningGoals: [
    "Distinguish Heidegger's 'Being' (Sein) from beings (Seiende) and explain the onto-theological constitution of metaphysics.",
    "Analyze Levinas's critique that Western theology turns God into a philosophical object.",
    "Reconstruct the debate between classical theism and open theism on divine immutability and foreknowledge.",
    "Evaluate Wittgenstein's claim that religious language is grammatically sui generis.",
    "Engage with process theology as a philosophical alternative to classical omnipotence.",
  ],

  keyConcepts: [
    {
      term: "Ontological Difference",
      tradition: "continental",
      definition:
        "Heidegger's distinction between Being (Sein) — the ground and condition of all existence — and beings (Seiende) — the entities that actually exist. Western metaphysics and theology have confused the two, treating God as the supreme being rather than as Being itself.",
      sourceText: "Martin Heidegger, Being and Time (1927); 'The Onto-Theological Constitution of Metaphysics' (1957)",
    },
    {
      term: "Onto-theology",
      tradition: "continental",
      definition:
        "Heidegger's term for the error in Western metaphysics of grounding all beings in a supreme being (God) and explaining Being as if it were just another entity. This turns God into a philosophical function — the ultimate cause — and forecloses the authentic experience of the sacred.",
    },
    {
      term: "Illeity (Illéité)",
      tradition: "continental",
      definition:
        "Levinas's term for the trace of God in the face of the Other — a 'thirdness' that is neither subject nor object, neither I nor You, but the irreducible call that comes from beyond Being. God for Levinas is not a being to be theorized but a trace to be encountered in ethical obligation.",
      sourceText: "Emmanuel Levinas, Otherwise Than Being (1974); Totality and Infinity (1961)",
    },
    {
      term: "Divine Simplicity",
      tradition: "modern",
      definition:
        "The classical theist doctrine (Aquinas, Maimonides) that God has no parts, no composition — God's existence, essence, knowledge, power, and goodness are all identical. This entails that God cannot change, cannot gain or lose properties, and cannot suffer. Critics find this incompatible with a God who responds, grieves, or is affected by creation.",
    },
    {
      term: "Open Theism",
      tradition: "modern",
      definition:
        "The view (Clark Pinnock, Gregory Boyd) that God genuinely does not know the future free actions of creatures — not because God is ignorant but because future free actions do not yet exist to be known. God is fully present to the present, responsive and affected, but not in control of what free creatures will do.",
    },
    {
      term: "Panentheism",
      tradition: "modern",
      definition:
        "The view (Alfred North Whitehead, process theology) that the world is *in* God but God is more than the world. God is not static perfection but a dynamic process — the universe is God's body, and God is genuinely affected by what happens in it. Distinguished from pantheism (which identifies God and world) and from classical theism (which separates them).",
      sourceText: "Alfred North Whitehead, Process and Reality (1929)",
    },
  ],

  narrative: `
## The God Beyond Metaphysics

By the mid-20th century, two movements had converged to challenge the entire framework in which the question "Does God exist?" had been asked.

The first came from within philosophy: **Heidegger's** critique that Western metaphysics had never really asked the question of Being — it had asked about beings, and placed God at the top of the hierarchy of beings. This was not theology; it was sophisticated idolatry.

The second came from within Jewish thought: **Levinas's** insistence that if God is encountered at all, it is not through contemplation of a supreme being but through the irreducible demand of the Other's face — ethics as first philosophy.

Together, they proposed that the God of philosophical argumentation — omnipotent, omniscient, the Unmoved Mover, the Necessary Being — might be a projection, an idol built from the materials of Greek metaphysics.

---

## Heidegger: Being Is Not a Being

In *Being and Time* (1927) and the later essay *The Onto-Theological Constitution of Metaphysics* (1957), Heidegger argued that Western philosophy has committed a fundamental error: it has never asked the question of **Being** (Sein) but only about **beings** (Seiende).

Beings are things that exist: tables, people, quarks, God. Being is the condition of possibility for anything existing at all — the "is" in "it is." These are not the same question.

Western theology took over this error and amplified it. By placing God at the top of the hierarchy of beings — as the first cause, the most real entity, the ground of all other grounds — theology gave philosophy its ultimate explanation. But Heidegger calls this **onto-theology**: a system where "God" functions as a philosophical hinge, not as an object of genuine religious experience.

> *"The god-less thinking which must abandon the god of philosophy, god as causa sui, is thus perhaps closer to the divine God. Here this means only: god-less thinking is more open to Him than onto-theo-logic would like to admit."*
> — Heidegger, Identity and Difference (1957)

The implication is radical: authentic religious experience may be more possible *after* the death of the philosophers' God.

---

## Levinas: God in the Face of the Other

Emmanuel Levinas (1906–1995) survived the Holocaust — his wife and daughter hidden in a French monastery, his parents and brothers killed by the Nazis. He read Heidegger closely and was both influenced and horrified: Heidegger had been a member of the Nazi party, and Levinas thought the problem ran deep into his philosophy.

Levinas's alternative: God is not encountered through ontology (the study of Being) but through **ethics** — specifically, through the face of the other person.

The *face* (le visage) for Levinas is not a physical feature. It is the moment when another person presents themselves to me in their vulnerability and nakedness — "do not kill me" — and thereby *commands* me. This command comes from before I can choose to accept or reject it. It is the *trace* of the infinite, the mark of God, in the finite.

What is God, then? Not a being, not Being, but **illeity** (from the French *il* — "he" or "it") — an irreducible third-person trace that comes from beyond the encounter. God is not an object of experience but the condition of ethical responsibility.

> *"The best way of encountering God is to go where God is absent — in the suffering face of the other."*
> — Levinas, paraphrased from various sources

This entirely reorients the question. Instead of: *Can we prove God exists?* Levinas asks: *Can we respond to the demand the Other places on us?* Theology becomes ethics.

---

## The Classical Theism Debate: Immutability and Foreknowledge

Within more analytic frameworks, a sharp debate has arisen about two classical divine attributes: **immutability** (God cannot change) and **simple foreknowledge** (God knows all future events).

**The classical view** (Aquinas, Maimonides): God is outside time, knowing all events in an eternal present. God does not *foreknow* the future the way a psychic does — God knows all of history simultaneously, as we know a completed painting. God is therefore changeless and impassible (incapable of suffering or being affected by the world).

**The open theist challenge** (Pinnock, Boyd): If God genuinely knows all future free choices, those choices are fixed — which contradicts real freedom. Moreover, classical immutability and impassibility make God incapable of genuine relationship: a God who cannot be moved, cannot grieve, cannot be surprised, is more like a logical principle than a personal God.

Open theism responds: God has *self-limited* divine foreknowledge of free choices, so as to make space for genuine human freedom and genuine relationship. This is not a deficiency but a kind of divine *kenosis* (emptying) — God choosing not to control in order to genuinely love.

**The process theology version** (Whitehead, Hartshorne): God is genuinely affected by the world — God *suffers with* creation. The world is in some sense God's body; God is the great Receiver of all experience. This is not weakness but the highest form of sensitivity and love.

---

## Wittgenstein: Religious Language as Grammar

A very different approach comes from the later Wittgenstein. He proposed that religious language is not making metaphysical claims at all — it is expressing a *form of life*, a way of orienting oneself to the world.

When someone says "God exists," they are not offering a hypothesis that could in principle be verified or falsified. They are expressing a commitment, a way of seeing, a practice.

> *"If the question arises as to the existence of a god or God, it plays an entirely different role to that of the existence of any person or object I ever heard of."*
> — Wittgenstein, Lectures on Religious Belief (1938)

This is called **fideism** in one of its forms — the view that religious faith is not a matter of evidence and argument but of a different kind of commitment altogether.

The strength: it removes the problem of evil as a logical problem, since religious language isn't making truth-apt claims in the way philosophy assumes. The weakness: it seems to abandon the believer's own claim that "God exists" is *true* in the way "the sun exists" is true.

---

## A Convergence Across Traditions

What is striking is that these critiques converge across otherwise very different traditions:

- **Heidegger** (phenomenology): The God of metaphysics is an idol.
- **Levinas** (Jewish phenomenology): God is encountered in ethics, not ontology.
- **Open theism** (evangelical Protestant): A God who genuinely relates must be genuinely changeable.
- **Process theology** (Whiteheadian): A God who genuinely loves must genuinely suffer.
- **Wittgenstein** (analytic): Religious language operates in its own grammar.

All five challenge the God of classical theism — but from different directions, for different reasons, with different implications. The question is not whether classical theism survives these challenges, but whether the kind of God left after them can still be worshipped, prayed to, and covenanted with.
`,

  discussionPrompts: [
    "Heidegger says the God of onto-theology is an idol — a philosophical function, not a living God. If he is right, what should we do with the classical arguments for God's existence?",
    "Levinas locates God in the ethical demand of the Other's face. Can this account support traditional religious practice — prayer, commandments, ritual? Or does it dissolve religion into ethics?",
    "Open theism says God genuinely does not know future free choices. Is a God who does not know the future worthy of worship? Is a God who does know the future compatible with real freedom?",
    "Process theology says God suffers with creation — God is genuinely affected by the Holocaust. Does a God who suffers but cannot prevent suffering offer any comfort? Or does it compound the tragedy?",
    "Wittgenstein says religious language is grammatically different from empirical claims — it cannot be refuted by evidence. If that's true, is religion exempt from criticism? Is that a strength or a problem?",
  ],

  readings: [
    {
      author: "Martin Heidegger",
      title: "The Onto-Theological Constitution of Metaphysics (1957)",
      excerpt: "In Identity and Difference, tr. Joan Stambaugh. The key essay on how theology and philosophy co-constitute each other's errors.",
      note: "Focus on the distinction between the 'causa sui God' and the possibility of a 'divine God.' What is Heidegger gesturing toward?",
      tradition: "continental",
      difficulty: "advanced",
    },
    {
      author: "Emmanuel Levinas",
      title: "Totality and Infinity, Preface and Section III.B",
      excerpt: "On the face of the Other as the trace of the infinite.",
      note: "Levinas is demanding. Focus on what he means by 'the face' and why it is not simply a physical feature.",
      tradition: "jewish",
      difficulty: "advanced",
    },
    {
      author: "Clark Pinnock et al.",
      title: "The Openness of God, Chapter 1",
      excerpt: "1994. The programmatic statement of open theism.",
      note: "Identify the specific divine attributes open theism modifies and the biblical passages it cites.",
      tradition: "modern",
      difficulty: "advanced",
    },
    {
      author: "Alfred North Whitehead",
      title: "Process and Reality, Part V Chapter 2 ('God and the World')",
      excerpt: "1929. Whitehead's account of God as the great Companion who suffers with creation.",
      note: "Compare Whitehead's 'consequent nature of God' — the God who receives and cherishes all experience — with Levinas's God as trace. Are they compatible?",
      tradition: "modern",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,

    openingHook: {
      description: "Ask students to draw God — not an image, but a concept map of divine attributes.",
      prompt:
        "Give students 3 minutes to write every word they associate with 'God.' Then analyze the results: most will produce classical attributes (all-powerful, all-knowing, eternal, good). Ask: 'Where did these words come from? Are they from your tradition's scriptures, or from Greek metaphysics?' This sets up Heidegger's critique.",
      durationMinutes: 10,
    },

    lectureOutline: [
      {
        heading: "Heidegger's critique of onto-theology",
        points: [
          "The difference between Being and beings — why it matters.",
          "Onto-theology: God as the supreme being who grounds all other beings.",
          "Why Heidegger thinks this is idolatry in philosophical dress.",
          "The 'god-less thinking' that may be more open to the divine.",
        ],
        durationMinutes: 20,
      },
      {
        heading: "Levinas: ethics as first philosophy",
        points: [
          "The face of the Other as site of infinite obligation.",
          "Illeity — God as trace rather than presence.",
          "Why Levinas thinks Heidegger's ontology is ultimately violent.",
          "Implications for theology: God encountered in ethical demand, not in contemplation.",
        ],
        durationMinutes: 18,
      },
      {
        heading: "Open theism and process theology",
        points: [
          "Classical immutability and its problems for relationship.",
          "Open theism's self-limited God — kenotic foreknowledge.",
          "Process theology — God as genuinely affected, the great Companion.",
          "What is gained and lost with each revision of classical theism.",
        ],
        durationMinutes: 15,
      },
      {
        heading: "Wittgenstein on religious grammar",
        points: [
          "Religious language as form of life, not empirical hypothesis.",
          "What it means for religious claims to be neither verifiable nor falsifiable.",
          "The fideist option and its critics.",
        ],
        durationMinutes: 12,
      },
    ],

    textEncounter: {
      description: "Heidegger's onto-theology passage alongside Levinas's face passage.",
      passage:
        "HEIDEGGER ('The Onto-Theological Constitution'): 'This is the causa sui. So the name for the god of philosophy is correct. But whether this god can be prayed to, whether sacrifice can be made to it, whether one can kneel before it, make music and dance before it — all this is impossible for the god of philosophy.' LEVINAS (Totality and Infinity): 'The face opens the primordial discourse whose first word is obligation … [It] does not engage me in a game of mirrors but fixes me … from beyond. This beyond is the very infinity of [God].'",
      source: "Heidegger, Identity and Difference (1957); Levinas, Totality and Infinity (1961)",
      readingQuestions: [
        "What specifically about the causa sui God does Heidegger say cannot be prayed to or danced before? What attributes would a 'pray-able' God need?",
        "Levinas says the face 'fixes me from beyond.' What does he mean? Is this a religious experience, an ethical experience, or both?",
        "Both Heidegger and Levinas are critiquing the same target — the God of metaphysics. Do their alternatives point to the same thing, or different things?",
        "Could a God described by Heidegger or Levinas be the God of Torah? Of prayer? Of covenant?",
      ],
      durationMinutes: 15,
    },

    discussionPrompts: [
      {
        prompt:
          "Full class: If Heidegger is right that the causa sui cannot be prayed to — does that mean classical theism produces an unworshippable God? Or is there something wrong with Heidegger's standard?",
        type: "full-class",
        depthLevel: "advanced",
      },
      {
        prompt:
          "Small groups: Compare process theology's suffering God with the Jewish concept of Shekhinah (divine presence in exile). Are they making the same claim about divine vulnerability? What are the differences?",
        type: "small-group",
        depthLevel: "advanced",
      },
    ],

    crossTraditionBridge: {
      description: "Connect post-metaphysical theology across Jewish and continental traditions.",
      connections: [
        {
          from: "Levinas's God as trace (illeity)",
          to: "Kabbalistic tzimtzum (divine contraction)",
          link: "Both require a God who withdraws from ontological presence to make room for genuine otherness. Levinas's God is never fully present; the Lurianic God has contracted to create space for the world.",
        },
        {
          from: "Whitehead's consequent nature of God",
          to: "The concept of Shekhinah in exile",
          link: "Both describe a God who is genuinely affected by and present to human history — not as a detached eternal observer but as a companion in suffering.",
        },
      ],
      durationMinutes: 8,
    },

    closingSynthesis: {
      description: "Return to the attribute list from the opening. Cross out what Heidegger, Levinas, and open theism would remove.",
      exitTicket:
        "What attributes does the God of classical theism have that the God of Levinas lacks? Is anything lost that matters for religious life?",
      durationMinutes: 5,
    },
  },
};

export default lesson;
