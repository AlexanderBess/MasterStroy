// Общие данные компании — контакты, соцсети, метаинформация.
// TODO: заменить на реальные контакты перед публикацией.
export const site = {
  name: 'МастерСтрой',
  founder: 'Александр Балыкин',
  city: 'Новосибирск',
  experienceYears: 20,
  phone: '+7 999 999-99-99',
  phoneHref: 'tel:+79999999999',
  email: 'info@masterstroy.ru',
  vk: 'https://vk.com/masterstroy',
  whatsapp: 'https://wa.me/79999999999',
  whatsappDisplay: '+7 999 999-99-99',
  address: 'г. Новосибирск',
  description:
    'Строительная компания «МастерСтрой» — электромонтаж, сантехника, пожарная безопасность и отделочные работы в Новосибирске. 20 лет опыта, гарантия на все виды работ.',
} as const;

export const navLinks = [
  { href: '#services', label: 'Услуги' },
  { href: '#portfolio', label: 'Портфолио' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
] as const;
