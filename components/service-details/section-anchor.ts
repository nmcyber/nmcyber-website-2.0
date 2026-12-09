export const faqTitle = 'Frequently asked questions';

export function sectionId(title: string) {
  return title.toLowerCase().replaceAll(' ', '-');
}
