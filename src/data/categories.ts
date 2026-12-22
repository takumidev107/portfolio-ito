import { getCategoryWorks } from './registry';

export interface WorkCategory {
  id: string;
  name: string;
  mark: string;
  english: string;
  color: string;
  count?: number;
  href: string;
}

const categoryDefinitions: Omit<WorkCategory, 'count' | 'href'>[] = [
  { id: 'web-site', name: 'サイト制作', mark: '築', english: 'WEB SITE', color: '#42b9fb' },
  { id: 'corporate', name: 'コーポレート', mark: '企', english: 'CORPORATE', color: '#7fb2ff' },
  { id: 'recruit', name: '採用サイト', mark: '募', english: 'RECRUIT', color: '#ff7a5c' },
  { id: 'beauty', name: 'コスメLP', mark: '粧', english: 'BEAUTY LP', color: '#ff9fc0' },
  { id: 'food', name: '食品・D2C', mark: '味', english: 'FOOD LP', color: '#ffbf5e' },
  { id: 'salon', name: 'サロン・美容', mark: '艶', english: 'SALON', color: '#c79bff' },
  { id: 'restaurant', name: '飲食店', mark: '膳', english: 'RESTAURANT', color: '#ff6b7f' },
  { id: 'clinic', name: '医療・士業', mark: '医', english: 'CLINIC', color: '#6fe0b8' },
  { id: 'housing', name: '住まい・建設', mark: '住', english: 'HOUSING', color: '#d9a679' },
  { id: 'school', name: '教育・施設', mark: '学', english: 'SCHOOL', color: '#7fdcff' },
  { id: 'graphic', name: 'デザイン', mark: '彩', english: 'GRAPHIC', color: '#c79bff' },
];

export const workCategories: WorkCategory[] = categoryDefinitions.map(category => ({
  ...category,
  href: `/works/?category=${category.id}`,
  count: getCategoryWorks(category.id).length,
}));
