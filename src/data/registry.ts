import registeredWorks from 'virtual:site-registry';

export const works = registeredWorks;
export type RegisteredWork = typeof works[number];

// Editorial group membership is explicit and can overlap. The projects,
// labels, URLs, images and counts always come from the existing site registry.
const categoryMembers: Record<string, readonly string[]> = {
  corporate: ['aonagi', 'soratsuzuri', 'shinose', 'pharmachain', 'towami', 'kotobune', 'tokiwano', 'hvac', 'lighting-design', 'lighting-design-figma', 'family-funeral', 'family-funeral-figma'],
  recruit: ['driver-recruit', 'nursery-recruit', 'steel-recruit', 'insurance-recruit', 'insurance-recruit-figma'],
  beauty: ['acne-care', 'miranage'],
  food: ['yukishiro', 'hitoyo', 'tobei'],
  salon: ['mens-esthetic', 'esthetic-salon', 'pilates-studio', 'corsage', 'salons-up', 'fitstudion'],
  restaurant: ['hitoyo', 'steakhouse', 'cafe-mog', 'staffy', 'sushi-order-system'],
  clinic: ['hiwadai-eye', 'tsukishiro-dental', 'clover', 'kotobune', 'tokiwano', 'animal-hospital', 'clinic-reserve'],
  housing: ['yukino', 'real-estate', 'kaitai', 'hvac', 'lighting-design', 'lighting-design-figma', 'estate-cleanout', 'animaly', 'kalimba'],
  school: ['theoria', 'arcline', 'sonaebiyori', 'nursery-recruit', 'pet-hotel', 'bosai-association'],
};
const websiteTypes = new Set(['web_site', 'wordpress', 'wix', 'studio', 'shopify']);

export function getCategoryWorks(category: string | null | undefined): RegisteredWork[] {
  if (!category || category === 'all') return works;
  if (category === 'web-site') return works.filter(work => websiteTypes.has(work.type));
  if (category === 'graphic') return works.filter(work => work.type === 'figma');
  const ids = categoryMembers[category];
  return ids ? works.filter(work => ids.includes(work.id)) : [];
}
