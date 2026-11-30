export const coursePath = '/seo-course';
export const coursePlayerPath = coursePath + '/play';

export function lessonReadingPath(slug: string) {
  return coursePath + '#lesson-' + slug;
}

export function playerPath(slug: string, mode: 'practice' | 'teach', scene?: number) {
  const params = new URLSearchParams({ lesson: slug, mode });
  if (scene !== undefined) params.set('scene', String(scene));
  return coursePlayerPath + '?' + params;
}
