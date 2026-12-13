import type { Lesson } from "@/lib/types";

const lesson: Lesson = {
  id: "community-and-covenant-intermediate",
  topicSlug: "community-and-covenant",
  level: "intermediate",
  title: "Liberalism, Communitarianism, and the Self",
  subtitle: "Rawls, Sandel, and the debate over what precedes community",
  traditions: ["modern", "jewish", "analytic"],
  estimatedMinutes: 68,

  learningGoals: [
    "Understand Rawls's original position and veil of ignorance as a theory of justice.",
    "Reconstruct Sandel's communitarian critique of the unencumbered self.",
    "Analyze the concept of obligations of solidarity versus obligations of justice.",
    "Engage with Jewish communal obligation (kahal) as an alternative framework.",
    "Assess whether liberal neutrality is achievable or desirable.",
  ],

  keyConcepts: [
    {
      term: "Veil of Ignorance",
      tradition: "analytic",
      definition: "Rawls's thought experiment: imagine choosing principles of justice without knowing your place in society — your class, race, talents, or conception of the good. Behind this veil, rational people would choose principles that protect the worst-off (the difference principle) and guarantee equal basic liberties.",
      sourceText: "Rawls, A Theory of Justice (1971)",
    },
    {
      term: "Unencumbered Self",
      tradition: "modern",
      definition: "Sandel's characterization of the Rawlsian subject: a self prior to and independent of its ends, capable of choosing its values and community affiliations freely. Sandel argues this is both metaphysically false (we cannot choose the traditions that constitute us) and politically impoverished.",
      sourceText: "Michael Sandel, Liberalism and the Limits of Justice (1982)",
    },
    {
      term: "Situated Self",
      tradition: "modern",
      definition: "The communitarian counterproposal (MacIntyre, Sandel, Taylor): persons are constituted by their communities, histories, and traditions. Identity is not chosen but inherited. We cannot ask 'what do I want?' without first asking 'who am I?' — and that question is answered by the traditions we inhabit.",
    },
    {
      term: "Kahal (קָהָל)",
      tradition: "jewish",
      definition: "The Jewish community as a legal and moral entity. The kahal had taxing authority, judicial power, and responsibilities for communal welfare (charity, education, ransoming captives). Membership generated specific obligations not based on consent but on birth and belonging. A model of thick community obligation.",
    },
    {
      term: "Obligations of Solidarity",
      tradition: "modern",
      definition: "Obligations that arise from membership in particular communities — family, nation, religious community — as distinct from universal obligations of justice that apply to all persons. Sandel argues liberal theory systematically undervalues these particular obligations.",
    },
  ],

  narrative: `
## The Rawlsian Project

John Rawls (1921–2002) proposed the most influential liberal theory of justice of the twentieth century. His central question: what principles of justice would rational people choose if they did not know their own social position?

The **veil of ignorance** is a thought experiment: strip away all knowledge of your particular circumstances — your wealth, talents, gender, race, religious commitments, and conception of the good life. What principles of justice would you choose?

Rawls's answer: two principles.

**First principle**: Each person should have equal basic liberties (freedom of speech, conscience, the right to vote).

**Second principle** (the difference principle): Social and economic inequalities are only justified if they benefit the worst-off members of society.

The philosophical move: by choosing behind the veil of ignorance, we ensure principles are fair — no one can rig the rules to favor their own position.

---

## The Liberal Self

Underlying Rawls's theory is a particular conception of the person. The liberal subject can step back from any particular commitment and ask whether it is worth affirming. Identity is prior to its ends — I choose my values, my community, my way of life.

This is what Sandel calls the **unencumbered self**: a self that stands behind its commitments, capable of radical revision.

The political implication: a just state must remain neutral among competing conceptions of the good. It should not favor any particular community, religion, or way of life — only provide the fair framework within which people pursue their own visions.

---

## The Communitarian Critique

Michael Sandel (*Liberalism and the Limits of Justice*, 1982) challenges both the metaphysics and the politics of the unencumbered self.

**The metaphysical objection**: We cannot actually separate who we are from the communities we belong to. I am not a detached chooser who happens to be Jewish, American, a philosopher — these identities partly constitute who I am. If I were asked to choose principles without knowing my community, I would not be a thinner version of myself. I would not be myself at all.

**The political objection**: Even if we could abstract ourselves from community, we should not want to. The relationships of family, friendship, religious community, and civic life generate special obligations that cannot be captured by universal principles of justice. I owe more to my children than to strangers — not because of a contract but because of a constitutive relationship.

Sandel's conclusion: **the politics of rights cannot capture everything that matters morally**. A purely procedural liberalism — neutral among all conceptions of the good — impoverishes public discourse by banning the very language (virtue, community, moral purpose) through which we can reason about what is best.

---

## Jewish Community as a Communitarian Model

The traditional Jewish kahal illustrates the communitarian model in historical practice. The kahal was not a voluntary association. You did not choose to be Jewish, and Jewish communal obligations were not premised on consent.

The kahal had obligations to its members (and members to it) in several domains:

- **Tzedakah (charity)**: Mandatory redistributive giving, organized communally. Not optional — a legal obligation grounded in the Torah's conception of the poor as having a claim, not merely a need.
- **Pidyon shvuyim (ransoming captives)**: The community was obligated to redeem Jewish captives, even at significant cost — a solidarity obligation that overrode individual property rights.
- **Education**: The community maintained schools; Torah education was a communal rather than merely a private good.

This is a thick community with thick obligations — obligations not chosen but inherited, not contractual but covenantal.

The contrast with liberal theory is sharp: **liberal justice is about what we owe strangers; covenantal community is about what we owe each other**.

---

## Can Liberalism Accommodate Community?

Contemporary liberal theorists have responded to the communitarian challenge. Rawls himself, in *Political Liberalism* (1993), revised his account: rather than presenting liberal principles as a comprehensive doctrine, he now presents them as a framework for political cooperation among citizens with different comprehensive doctrines.

Will Kymlicka has argued that liberalism can accommodate cultural communities — indeed, that membership in a cultural community is a precondition of meaningful liberal choice. If I can only choose meaningfully from within a cultural framework, then protecting that framework is itself a liberal concern.

The debate continues: Can a liberal theory take community seriously without collapsing into majoritarianism? Can a communitarian theory take individual rights seriously without becoming repressive?

---

## The Practical Stakes

This is not merely academic. The liberal-communitarian debate underlies real political conflicts:

- **Affirmative action**: Is race-consciousness in admissions compatible with liberal neutrality?
- **Religious exemptions**: Should communities be allowed to follow their own norms even when they conflict with neutral liberal law?
- **Immigration**: Do citizens have special obligations to fellow-citizens that override universal humanitarian obligations?

Sandel's answer to all these: yes, community matters, and a theory of justice that cannot say so is incomplete. Rawlsians respond: community matters, but it cannot override the basic demands of justice that protect every person as such.
`,

  discussionPrompts: [
    "Rawls says we should choose principles behind a veil of ignorance. But Sandel says there is no self behind the veil — only an abstraction. Who is right?",
    "Can you think of obligations you have that arise from community membership rather than consent or contract? Are these genuine moral obligations?",
    "The Jewish kahal imposed obligations of charity and ransoming captives. Is mandatory communal solidarity compatible with individual freedom?",
    "Kymlicka says protecting cultural communities is itself a liberal concern. Does this fully answer the communitarian challenge — or does it domesticate it?",
    "Sandel worries that liberal neutrality impoverishes public discourse. Should governments take positions on moral questions — or stay neutral?",
  ],

  readings: [
    {
      author: "John Rawls",
      title: "A Theory of Justice, Chapter 3 (The Original Position)",
      excerpt: "1971. The veil of ignorance, the original position, and the two principles of justice.",
      note: "Work through the veil of ignorance carefully. What exactly is excluded from behind it — and why?",
      tradition: "analytic",
      difficulty: "intermediate",
    },
    {
      author: "Michael Sandel",
      title: "Liberalism and the Limits of Justice, Chapter 1",
      excerpt: "1982. The deontological subject and the communitarian critique.",
      note: "Sandel is reconstructing Rawls's implicit metaphysics. Is he being fair to Rawls — or is he attacking a straw man?",
      tradition: "modern",
      difficulty: "intermediate",
    },
    {
      author: "Michael Walzer",
      title: "Spheres of Justice, Chapter 2",
      excerpt: "1983. Membership and the communitarian account of distributive justice.",
      note: "Walzer argues that justice is always internal to a community's shared understandings. Is this a strength or a weakness of his theory?",
      tradition: "modern",
      difficulty: "intermediate",
    },
  ],

  teachingBlueprint: {
    classTimeMinutes: 80,
    openingHook: {
      description: "Ask: 'Do you owe more to your family than to strangers? Why?'",
      prompt: "Collect responses. Push students who say yes: 'Is that just sentiment — or a genuine moral obligation? Where does it come from?' Use this to introduce the distinction between obligations of solidarity (community-based) and obligations of justice (universal). The whole lesson is about whether justice can capture solidarity.",
      durationMinutes: 8,
    },
    lectureOutline: [
      { heading: "Rawls: the original position and the veil of ignorance", points: ["The thought experiment and its purpose.", "Two principles of justice.", "What kind of self can step behind the veil."], durationMinutes: 18 },
      { heading: "Sandel's communitarian critique", points: ["The unencumbered self: Rawls's implicit metaphysics.", "The metaphysical objection: identity is constituted, not chosen.", "The political objection: solidarity obligations exceed justice."], durationMinutes: 18 },
      { heading: "Jewish community as an alternative model", points: ["The kahal: community as legal entity.", "Tzedakah and pidyon shvuyim: solidarity as obligation.", "Covenantal vs. contractual community."], durationMinutes: 15 },
    ],
    textEncounter: {
      description: "Rawls on the veil of ignorance vs. Sandel on the situated self.",
      passage: "RAWLS (A Theory of Justice §24): 'No one knows his place in society, his class position or social status, nor does anyone know his fortune in the distribution of natural assets and abilities, his intelligence, strength, and the like … The principles of justice are chosen behind a veil of ignorance.' SANDEL (Liberalism and the Limits of Justice, Ch. 1): 'What the deontological ethics requires, but cannot provide, is some way of distinguishing the bounds of the self … For a subject of this kind, community would describe an attribute and not a constituent of the subject's identity.'",
      source: "Rawls, A Theory of Justice (1971); Sandel, Liberalism and the Limits of Justice (1982)",
      readingQuestions: ["What exactly is Sandel saying Rawls's self cannot do? Is community an attribute or a constituent of your identity?", "Could Rawls respond that the veil of ignorance is just a device of representation — not a claim about the metaphysics of the self?", "If Sandel is right, can we ever be impartial — or only less partial?"],
      durationMinutes: 15,
    },
    discussionPrompts: [
      { prompt: "In pairs: apply Rawls and Sandel to a specific policy question (affirmative action, immigration, religious exemptions). Which framework gives better guidance?", type: "pair", depthLevel: "intermediate" },
      { prompt: "Full class: Does the existence of thick Jewish community obligations (like pidyon shvuyim) prove Sandel's point — or could Rawls accommodate these?", type: "full-class", depthLevel: "intermediate" },
    ],
    crossTraditionBridge: {
      description: "Rawls's difference principle and the Jewish obligation of tzedakah.",
      connections: [
        { from: "Rawls's difference principle (inequalities must benefit the worst-off)", to: "Jewish tzedakah (mandatory redistribution; the poor have a claim, not merely a need)", link: "Both require attention to the worst-off members of the community. But tzedakah is grounded in covenant and divine command; the difference principle is grounded in rational self-interest behind the veil of ignorance. The same distributional result via completely different moral foundations — which matters for how we justify these obligations and to whom they apply." },
      ],
      durationMinutes: 7,
    },
    closingSynthesis: {
      description: "Return to 'do you owe more to family than strangers?'",
      exitTicket: "In one sentence: 'Rawls and Sandel disagree most fundamentally about ___.''",
      durationMinutes: 7,
    },
  },
};

export default lesson;
