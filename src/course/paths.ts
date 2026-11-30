export const coursePath = '/seo-course/';

export function editionPath(year: string) {
  return `${coursePath}${year}/`;
}

export function lessonPath(year: string, slug: string) {
  return `${editionPath(year)}lessons/${slug}/`;
}

export function playerPath(year: string, slug: string, mode: 'practice' | 'teach', scene?: number) {
  const params = new URLSearchParams({ mode });
  if (scene !== undefined) params.set('scene', String(scene));
  return `${lessonPath(year, slug)}play/?${params}`;
}
