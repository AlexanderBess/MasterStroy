export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

// TODO: заменить заглушки /images/portfolio/*.svg на реальные фотографии объектов (jpg/webp)
export const portfolio: PortfolioItem[] = [
  { id: 'p1', title: 'Электромонтаж в новостройке', category: 'Электромонтаж', image: '/images/portfolio/electrical.svg' },
  { id: 'p2', title: 'Замена стояков в квартире', category: 'Сантехника', image: '/images/portfolio/plumbing.svg' },
  { id: 'p3', title: 'Пожарная сигнализация в офисе', category: 'Пожарная безопасность', image: '/images/portfolio/fire-safety.svg' },
  { id: 'p4', title: 'Чистовая отделка гостиной', category: 'Отделка', image: '/images/portfolio/finishing.svg' },
  { id: 'p5', title: 'Ремонт ванной комнаты под ключ', category: 'Сантехника + отделка', image: '/images/portfolio/bathroom.svg' },
  { id: 'p6', title: 'Отделка коммерческого помещения', category: 'Отделка', image: '/images/portfolio/commercial.svg' },
];
