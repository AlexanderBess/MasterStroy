export interface Advantage {
  title: string;
  description: string;
  icon: 'team' | 'shield' | 'ruler' | 'document';
}

export const advantages: Advantage[] = [
  {
    title: 'Своя бригада',
    description: 'Работаем без субподряда — все мастера в штате, с проверенной квалификацией и опытом от 5 лет.',
    icon: 'team',
  },
  {
    title: 'Гарантия 1 год',
    description: 'Даём официальную гарантию на все виды работ и устраняем недочёты за свой счёт.',
    icon: 'shield',
  },
  {
    title: 'Бесплатный замер',
    description: 'Выезжаем на объект и составляем точную смету до начала работ — без доплат по ходу дела.',
    icon: 'ruler',
  },
  {
    title: 'Работаем по договору',
    description: 'Фиксируем сроки, стоимость и объём работ в договоре — прозрачно и без рисков для заказчика.',
    icon: 'document',
  },
];
