export type Level = "beginner" | "intermediate" | "advanced";

export type Tradition =
  | "jewish"
  | "greek"
  | "modern"
  | "analytic"
  | "continental"
  | "eastern"
  | "islamic"
  | "african"
  | "other";

export interface GuidingQuestion {
  question: string;
  tradition?: Tradition;
}

export interface Topic {
  slug: string;
  title: string;
  domain: string; // e.g. "Epistemology", "Ethics", "Metaphysics"
  shortDescription: string;
  traditions: Tradition[];
  guidingQuestions: GuidingQuestion[];
  levels: Level[];
  connectionSlugs: string[]; // other topic slugs this connects to
  // Optional Hebrew overrides — used when locale === "he"
  he?: {
    title?: string;
    shortDescription?: string;
    guidingQuestions?: GuidingQuestion[];
  };
}

export interface KeyConcept {
  term: string;
  tradition?: Tradition;
  definition: string;
  sourceText?: string; // e.g. "Plato, Republic 514a"
}

export interface ReadingItem {
  author: string;
  title: string;
  excerpt?: string; // paste-ready excerpt for class use
  note?: string; // e.g. "Focus on sections II–IV"
  tradition: Tradition;
  difficulty: Level;
}

export interface TeachingBlueprint {
  classTimeMinutes: number;
  openingHook: {
    description: string;
    prompt: string;
    durationMinutes: number;
  };
  lectureOutline: Array<{
    heading: string;
    points: string[];
    durationMinutes: number;
  }>;
  textEncounter: {
    description: string;
    passage: string; // verbatim or paraphrase
    source: string;
    readingQuestions: string[];
    durationMinutes: number;
  };
  discussionPrompts: Array<{
    prompt: string;
    type: "pair" | "small-group" | "full-class";
    depthLevel: Level;
  }>;
  crossTraditionBridge: {
    description: string;
    connections: Array<{ from: string; to: string; link: string }>;
    durationMinutes: number;
  };
  closingSynthesis: {
    description: string;
    exitTicket: string;
    durationMinutes: number;
  };
}

export interface Lesson {
  id: string;
  topicSlug: string;
  level: Level;
  title: string;
  subtitle: string;
  traditions: Tradition[];
  estimatedMinutes: number;

  // --- LEARN MODE ---
  learningGoals: string[];
  keyConcepts: KeyConcept[];
  narrative: string; // markdown body of the lesson
  discussionPrompts: string[];
  readings: ReadingItem[];

  // --- TEACH MODE ---
  teachingBlueprint: TeachingBlueprint;
}

export interface CurriculumNode {
  topicSlug: string;
  level: Level;
  prerequisites: string[]; // topic slugs
  unlocks: string[]; // topic slugs
}

export interface StyleGuide {
  principles: Array<{ title: string; description: string }>;
  terminologyRules: Array<{ rule: string; example: string }>;
  viewpointPolicy: string;
  levelGuidelines: Record<Level, string>;
}
