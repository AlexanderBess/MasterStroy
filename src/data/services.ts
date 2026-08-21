export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'bolt' | 'droplet' | 'flame-shield' | 'paint-roller';
}

export const services: Service[] = [
  {
    id: 'electrical',
    title: 'Электромонтаж',
    description:
      'Прокладка и замена проводки, щитовое оборудование, розетки и освещение любой сложности с допуском СРО.',
    icon: 'bolt',
  },
  {
    id: 'plumbing',
    title: 'Сантехника',
    description:
      'Монтаж систем водоснабжения и отопления, установка сантехники, устранение протечек и засоров.',
    icon: 'droplet',
  },
  {
    id: 'fire-safety',
    title: 'Пожарная безопасность',
    description:
      'Проектирование и монтаж систем пожарной сигнализации и оповещения под ключ, сдача в надзорные органы.',
    icon: 'flame-shield',
  },
  {
    id: 'finishing',
    title: 'Отделочные работы',
    description:
      'Черновая и чистовая отделка квартир, офисов и коммерческих помещений — от штукатурки до финишного декора.',
    icon: 'paint-roller',
  },
];
