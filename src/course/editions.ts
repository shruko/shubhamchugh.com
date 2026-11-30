import { lessons, type LessonConfig } from './data/lessons';

interface CourseEdition {
  year: string;
  title: string;
  description: string;
  lessons: LessonConfig[];
}

// Add published editions in reverse chronological order and retain earlier entries.
export const editions: CourseEdition[] = [
  {
    year: '2027',
    title: 'SEO Course 2027',
    description: 'Learn Google Search fundamentals, read search intent and turn keyword research into a plan for one page. Follow the lessons with interactive diagrams and free exercises.',
    lessons,
  },
];

export function getLessonPages() {
  return editions.flatMap(edition => edition.lessons.map((lesson, index) => ({
    params: { edition: edition.year, slug: lesson.slug },
    props: { edition, lesson, nextLesson: edition.lessons[index + 1] as LessonConfig | undefined },
  })));
}
