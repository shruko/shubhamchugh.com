export interface IntentCase {
  name: string;
  domain: string;
  url: string;
  type: string;
  icon: 'message' | 'book';
  query: string;
  intent: string;
  page: string;
  benefit: string;
  goal: string;
  measure: string;
  caveat: string;
  teach: { type: string; query: string; need: string; page: string; status: string };
}

export interface FlowStage {
  title: string;
  subtitle: string;
  detail: string;
  body: string;
  takeaway: string;
  icon: 'search' | 'scan' | 'database' | 'results' | 'target' | 'file';
}

export type ExerciseFieldKey = 'page' | 'visitor' | 'query' | 'need' | 'improvement';

export interface LessonExercise {
  storageKey: string;
  title: string;
  summaryTitle?: string;
  fields: { key: ExerciseFieldKey; label: string; shortLabel: string; hint: string; placeholder: string }[];
  example: {
    page: [string, string];
    visitor: string;
    situation: string;
    queries: string[];
    needs: string[];
    improvement: [string, string];
  };
}
