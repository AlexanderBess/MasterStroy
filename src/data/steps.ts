export interface Step {
  number: string;
  title: string;
  description: string;
  icon: 'phone' | 'ruler' | 'check-circle';
}

export const steps: Step[] = [
  {
    number: '01',
    title: 'Заявка и консультация',
    description:
      'Оставляете заявку на сайте или звоните — обсуждаем задачу, отвечаем на вопросы и предлагаем решение.',
    icon: 'phone',
  },
  {
    number: '02',
    title: 'Замер и смета',
    description:
      'Бесплатно выезжаем на объект, делаем точный замер и составляем прозрачную смету без скрытых платежей.',
    icon: 'ruler',
  },
  {
    number: '03',
    title: 'Работа и сдача объекта',
    description:
      'Выполняем работы своей бригадой в срок, фиксируем результат в договоре и даём гарантию 1 год.',
    icon: 'check-circle',
  },
];
