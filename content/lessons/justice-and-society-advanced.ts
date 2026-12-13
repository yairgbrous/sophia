import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "justice-and-society-advanced",
  topicSlug: "justice-and-society",
  level: "advanced",
  title: "Recognition, Domination, and Global Justice",
  subtitle: "Honneth, Fraser, and justice beyond the nation-state",
  traditions: ["modern", "continental", "jewish", "analytic"],
  estimatedMinutes: 90,

  learningGoals: [
    "Distinguish redistribution and recognition as two axes of justice (Fraser).",
    "Reconstruct Axel Honneth's theory of recognition and its three spheres.",
    "Evaluate whether global justice is coherent and what it would require.",
    "Analyze the tension between national self-determination and cosmopolitan justice.",
    "Engage with the Jewish tradition's concept of tikun olam as a framework for global repair.",
  ],

  keyConcepts: [
    {
      term: "Recognition (Anerkennung)",
      tradition: "continental",
      definition: "Hegel's concept, developed by Honneth (1992): human identity requires recognition by others. Three spheres: love (family/friends — recognizing particular worth), law (rights — recognizing equal standing), solidarity (community esteem — recognizing social contribution). Injustice is fundamentally misrecognition.",
      sourceText: "Axel Honneth, The Struggle for Recognition (1992)",
    },
    {
      term: "Redistribution vs. Recognition",
      tradition: "modern",
      definition: "Nancy Fraser's (1995) framework: justice has two irreducible dimensions. Economic justice requires redistribution of resources. Cultural justice requires recognition of group identities. These can conflict: some recognition claims reinforce group boundaries that perpetuate economic disadvantage.",
      sourceText: "Nancy Fraser, 'From Redistribution to Recognition?' New Left Review (1995)",
    },
    {
      term: "Cosmopolitanism",
      tradition: "modern",
      definition: "The view that all human beings have equal moral worth regardless of nationality, and that justice applies globally. Associated with Kant's 'perpetual peace' and contemporary thinkers like Peter Singer and Thomas Pogge. Implies that wealthy nations have strong obligations to the global poor.",
    },
    {
      term: "Tikun Olam (תִּקּוּן עוֹלָם)",
      tradition: "jewish",
      definition: "Literally 'repair of the world' — a kabbalistic concept describing the cosmic task of gathering scattered divine sparks. In contemporary usage, it denotes the obligation to pursue social justice and repair broken social structures. Controversial: some argue contemporary tikun olam has drifted from its theological roots.",
      sourceText: "Lurianic Kabbalah; Isaac Luria; contemporary: Jonathan Sacks, Michael Lerner",
    },
    {
      term: "Structural Injustice (Young)",
      tradition: "modern",
      definition: "Iris Marion Young's (1990) concept: injustice is not primarily the act of bad individuals but the product of structural social processes — patterns of behavior, norms, and institutional rules — that systematically disadvantage some groups regardless of anyone's intent.",
      sourceText: "Iris Marion Young, Justice and the Politics of Difference (1990)",
    },
  ],

  narrative: `
## Beyond Distribution: Recognition and Identity

For most of the 20th century, theories of justice focused on the distribution of goods: wealth, income, rights, opportunities. Rawls' difference principle, utilitarian welfare maximization, Nozick's entitlement theory — all were primarily concerned with who gets what.

In the 1990s, a different question forced itself onto the agenda: What about justice for groups whose problem is not primarily lack of resources but **misrecognition** — having their identity denied, denigrated, or rendered invisible?

---

## Honneth: The Grammar of Recognition

Axel Honneth, following Hegel, argues that **human identity requires recognition**. We become who we are through relationships of mutual recognition — being seen and affirmed by others.

He identifies three spheres:

1. **Love** (family, friendship): intimate recognition of my particular self — my needs, my vulnerability, my uniqueness. Without this, the foundation of self-confidence is not built.

2. **Law** (rights): recognition as an equal bearer of rights. The legal sphere treats me as one person among others, with equal standing. Without legal recognition, self-respect is undermined.

3. **Solidarity** (community esteem): recognition of my particular contribution to the shared social world — my skills, my identity, what I distinctively bring. Without this, self-esteem cannot develop.

**Injustice is misrecognition**: abuse (denying care), rights violations (denying legal standing), denigration (denying social esteem). Social struggles — for civil rights, gender equality, LGBTQ+ recognition — are fundamentally struggles for recognition in one or more of these spheres.

---

## Fraser: Redistribution and Recognition as Irreducible

Nancy Fraser argues that Honneth's recognition-based framework risks neglecting economic injustice. Some groups face *both* redistribution failures (they are economically disadvantaged) *and* recognition failures (their identity is denigrated). And sometimes these are in tension.

Take sexual minorities: they primarily need recognition (legal rights, social acceptance), not redistribution. Take economic classes: they primarily need redistribution, and class-based recognition can actually reinforce division rather than dissolve it.

Fraser's framework is "perspectival dualism": redistribution and recognition are *analytically irreducible* — neither is derived from the other, and both are necessary for a complete account of justice.

She adds a third dimension: **representation** — having an equal voice in the processes by which justice is determined. This is the participation dimension: even if people receive fair distribution and recognition, if they are systematically excluded from political decision-making, something is missing.

---

## Structural Injustice: Young's Five Faces of Oppression

Iris Marion Young challenges the "distributive paradigm" from a different direction. We tend to think of injustice as a maldistribution of things (wealth, jobs, rights). But many injustices are *structural* — produced not by any individual's bad intent but by the normal, unremarkable operation of social institutions.

Young's five faces of oppression:
1. **Exploitation**: systematic transfer of labor value from one group to another
2. **Marginalization**: exclusion from the mainstream of social life
3. **Powerlessness**: lack of authority and autonomy in one's social roles
4. **Cultural imperialism**: the universal imposition of one group's culture and norms
5. **Violence**: systematic, socially condoned violence against members of a group

These cannot be remedied by redistribution alone. They require structural transformation — changing the rules, norms, and institutional arrangements that produce them.

---

## Global Justice: Cosmopolitanism and Its Critics

Both redistribution and recognition frameworks were originally developed for domestic justice. Can they be extended globally?

**Cosmopolitanism** says yes: since all persons have equal moral worth, justice does not stop at national borders. The global poor — 700 million living on less than $1.90/day — have claims on the global rich. These claims are not merely charitable but *obligatory*.

Thomas Pogge (2002) argues that the wealthy countries are *actively harming* the global poor — through trade rules, agricultural subsidies, support for corrupt regimes — and therefore bear obligations of justice (not just charity) to remedy that harm.

**Nationalists and communitarians** respond: justice is fundamentally a relationship between people who share a common life — a territory, institutions, history. The stateless global poor do not stand in this relationship with citizens of wealthy countries. We may have *humanitarian* obligations to the distant poor, but justice applies within political communities.

The Jewish tradition cuts across both: **tikun olam** — repair of the world — is an obligation with no principled limit at national borders. The vision of the Hebrew prophets is explicitly universal: the messianic age is one of global peace and justice. But the mechanism of tikun olam runs through particular communities acting out of their particular obligations, not through abstract global institutions.

---

## A Persistent Question

Is global justice possible without global political institutions capable of enforcing it? And is the creation of such institutions desirable — or would it replicate, at global scale, the same tendencies toward domination that motivate the critique of injustice in the first place?

This is not a theoretical problem. It is the central problem of international relations — and no tradition has fully resolved it.
`,

  discussionPrompts: [
    "Fraser distinguishes redistribution and recognition as irreducible. Can you think of a social movement that is primarily about recognition (not money)? One about redistribution (not identity)? Do these movements ever conflict?",
    "Young says structural injustice can occur without any individual acting unjustly. Does this mean no individual is responsible? Or does it require a different kind of responsibility?",
    "Pogge says wealthy countries actively harm the global poor through trade rules and agricultural subsidies. Does this change your sense of obligation? Is being complicit in harm different from merely failing to help?",
    "Tikun olam is sometimes criticized for being politically co-opted — reduced to progressive politics without theological content. Is there a way to recover its original meaning while preserving its political force?",
    "Honneth says justice requires recognition in three spheres. Can a liberal state guarantee recognition — or is recognition necessarily beyond the state's reach?",
  ],

  readings: [
    {
      author: "Axel Honneth",
      title: "The Struggle for Recognition, Chapter 5",
      excerpt: "1992. The three spheres of recognition and their corresponding moral injuries.",
      note: "Honneth's framework draws on Hegel and Mead. Focus on the concept of 'moral injury' — what exactly is harmed when recognition is denied?",
      tradition: "continental",
      difficulty: "advanced",
    },
    {
      author: "Nancy Fraser",
      title: "'From Redistribution to Recognition? Dilemmas of Justice in a \"Postsocialist\" Age' (1995)",
      excerpt: "New Left Review 212, pp. 68–93.",
      note: "Fraser's argument is clearest in her typology of collectivities. Work through each type and test whether her framework covers it.",
      tradition: "modern",
      difficulty: "advanced",
    },
    {
      author: "Iris Marion Young",
      title: "Justice and the Politics of Difference, Chapter 2",
      excerpt: "1990. The five faces of oppression.",
      note: "Young's five faces are analytically distinct. Identify which face(s) apply to a specific group in your society and assess whether redistribution alone would address them.",
      tradition: "modern",
      difficulty: "advanced",
    },
    {
      author: "Jonathan Sacks",
      title: "To Heal a Fractured World, Chapter 1",
      excerpt: "2005. On tikun olam as an obligation rooted in Jewish covenant theology.",
      note: "Sacks explicitly engages with both universalist and particularist strands. Where does his tikun olam stand relative to Fraser's redistribution/recognition framework?",
      tradition: "jewish",
      difficulty: "advanced",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 90,
    openingHook: {
      description: "Ask: What is the worst injustice in the world today? Collect answers.",
      prompt: "List the responses: poverty, racism, gender discrimination, colonial legacy, climate change. Then ask: 'Are these all the same kind of injustice — or different kinds?' Use this to introduce the redistribution/recognition/representation triad.",
      durationMinutes: 10,
    },
    lectureOutline: [
      { heading: "Honneth's theory of recognition", points: ["Three spheres: love, law, solidarity.", "Misrecognition as the core of injustice.", "Social struggles as recognition struggles."], durationMinutes: 20 },
      { heading: "Fraser: redistribution and recognition", points: ["Why recognition is irreducible to redistribution.", "The dilemma: some recognition claims reinforce group boundaries.", "Adding representation: the participation dimension."], durationMinutes: 18 },
      { heading: "Young: structural injustice", points: ["The distributive paradigm and its limits.", "Five faces of oppression.", "Structural transformation vs. individual blame."], durationMinutes: 15 },
      { heading: "Global justice and tikun olam", points: ["Cosmopolitanism vs. nationalism.", "Pogge: active harm vs. mere failure to help.", "Tikun olam: particular obligations with universal horizon."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Fraser vs. Honneth on the primacy of recognition.",
      passage: "FRASER (1995): 'I think it is a mistake to collapse [redistribution and recognition] into a single all-encompassing order … The two dimensions of justice are analytically irreducible.' HONNETH (2003 response): 'The various struggles for recognition … represent the common thread running through all social emancipatory movements, regardless of whether they seek primarily material or symbolic improvements.'",
      source: "Fraser, 'From Redistribution to Recognition' (1995); Honneth, Redistribution or Recognition? (2003)",
      readingQuestions: ["Fraser thinks recognition and redistribution are irreducible; Honneth thinks recognition is primary. What evidence would settle this debate?", "Can you construct a case where treating an economic injustice as a recognition problem makes things worse?", "Does the Jewish tradition side with Fraser, Honneth, or neither?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "Full class: Is global justice achievable without global political institutions? Or would global institutions reproduce the same injustices at a larger scale?", type: "full-class", depthLevel: "advanced" },
      { prompt: "Small groups: Apply Young's five faces of oppression to a contemporary group. Which faces apply? Does the analysis suggest redistribution, recognition, structural transformation — or all three?", type: "small-group", depthLevel: "advanced" },
    ],
    crossTraditionBridge: {
      description: "Connect tikun olam with cosmopolitan justice.",
      connections: [
        { from: "Lurianic tikun olam", to: "Kantian cosmopolitanism", link: "Both project justice outward to a universal horizon — repairing scattered sparks, treating all persons as ends. But tikun olam runs through particular communal action; Kantian cosmopolitanism runs through universal rational principles. The tension is between particularity and universality in the structure of obligation itself." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to the opening list of injustices.",
      exitTicket: "For the injustice you named at the start, identify: is it primarily redistribution, recognition, representation, structural, or some combination? What would genuine repair look like?",
      durationMinutes: 5,
    },
  },
};

export default lesson;
