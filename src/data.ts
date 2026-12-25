export type Tag = 'history' | 'food' | 'mystic' | 'nature' | 'art'
export type Tab = 'map' | 'route' | 'safe' | 'guide' | 'serv'
export type Lang = 'uk' | 'en'
export type SceneName =
  | 'castle' | 'townhall' | 'canyon' | 'oldtown' | 'cafe' | 'artvillage' | 'painted'
  | 'bakota' | 'monastery' | 'mountain' | 'pottery' | 'manor' | 'quest'

export interface Point { x: number; y: number }
export interface Place extends Point {
  id: number; name: string; short: string; tags: Tag[]; minutes: number; cost: number
  scene: SceneName; about: string; partner?: boolean
}

export const TAGS: Record<Tag, string> = {
  history: 'Історія', food: 'Гастро', mystic: 'Містика', nature: 'Природа', art: 'Мистецтво',
}

export const PLACES: Place[] = [
  { id: 1, name: 'Старий замок', short: 'Старий замок', x: 75, y: 80, tags: ['history', 'art'], minutes: 60, cost: 150, scene: 'castle', about: 'Візитівка міста, одна з найвідоміших фортифікаційних споруд України.' },
  { id: 2, name: 'Ратуша', short: 'Ратуша', x: 40, y: 50, tags: ['history', 'art'], minutes: 30, cost: 0, scene: 'townhall', about: 'Колишній адміністративний центр міста на історичному ринку.' },
  { id: 3, name: 'Смотрицький каньйон', short: 'Каньйон', x: 85, y: 40, tags: ['nature', 'history'], minutes: 45, cost: 0, scene: 'canyon', about: 'Каньйон річки Смотрич огинає старе місто: краєвиди та сплав.' },
  { id: 4, name: 'Старе місто', short: 'Старе місто', x: 35, y: 85, tags: ['history', 'art'], minutes: 60, cost: 0, scene: 'oldtown', about: 'Історична частина на скелястому півострові з понад сотнею пам’яток.' },
  { id: 5, name: 'Кав’ярня в Старому місті', short: 'Кав’ярня', x: 110, y: 100, tags: ['food'], minutes: 30, cost: 120, scene: 'cafe', about: 'Приклад місцевого партнера платформи.', partner: true },
  { id: 6, name: 'Гораївка, арт-село', short: 'Гораївка', x: 200, y: 150, tags: ['art', 'history'], minutes: 45, cost: 0, scene: 'artvillage', about: 'Арт-село, звідки починається піший маршрут до Бакотської затоки.' },
  { id: 7, name: 'Грушка, мальоване село', short: 'Грушка', x: 225, y: 175, tags: ['art'], minutes: 30, cost: 0, scene: 'painted', about: 'Мальована Грушка на маршруті від Гораївки.' },
  { id: 8, name: 'Бакотський оглядовий майданчик', short: 'Бакота', x: 255, y: 195, tags: ['nature', 'history'], minutes: 40, cost: 0, scene: 'bakota', about: 'Вид на каньйон Дністра та Бакотську затоку.' },
  { id: 9, name: 'Скельний монастир у Бакоті', short: 'Монастир', x: 278, y: 170, tags: ['history', 'mystic'], minutes: 50, cost: 0, scene: 'monastery', about: 'Печерний монастир у скелях над затокою.' },
  { id: 10, name: 'Гора Теремець', short: 'Теремець', x: 245, y: 120, tags: ['nature'], minutes: 60, cost: 0, scene: 'mountain', about: 'Кінцева точка маршруту в НПП «Подільські Товтри».' },
  { id: 11, name: 'Кав’ярня в Гораївці', short: 'Кав’ярня', x: 170, y: 185, tags: ['food'], minutes: 30, cost: 120, scene: 'cafe', about: 'Приклад місцевого партнера в громаді.', partner: true },
]

export const SHELTERS = [
  { name: 'Громадський заклад', x: 95, y: 120 },
  { name: 'Школа', x: 165, y: 150 },
  { name: 'Підвал', x: 215, y: 205 },
]

export const START: Point = { x: 60, y: 115 }
export const HORAIVKA: Point = { x: 185, y: 160 }

export const GUIDES: { name: string; scene: SceneName; premium?: boolean; uk: string; en: string }[] = [
  { name: 'Старий замок', scene: 'castle', uk: 'Старий замок — візитівка Кам’янця-Подільського та одна з найвідоміших фортифікацій України. Історична частина міста лежить на скелястому півострові, який огинає каньйон Смотрича.', en: 'The Old Castle is the symbol of Kamianets-Podilskyi and one of the best-known fortifications in Ukraine. The historic town stands on a rocky peninsula encircled by the Smotrych canyon.' },
  { name: 'Бакота', scene: 'bakota', uk: 'Бакота — затоплене село, яке називають українською Атлантидою. У 1981 році його затопили під час будівництва Дністровського гідровузла. Нині тут затока та скелі над каньйоном.', en: 'Bakota is a flooded village often called the Ukrainian Atlantis. It was submerged in 1981 during construction of the Dniester hydro complex. Today it is a bay with cliffs above the canyon.' },
  { name: 'Гораївка', scene: 'artvillage', premium: true, uk: 'Гораївка — арт-село на Дністрі. Звідси починається піший маршрут уздовж річки до Бакотської затоки та оглядового майданчика.', en: 'Horaivka is an art village on the Dniester. A walking trail from here follows the river to Bakota Bay and the viewpoint.' },
]

export type Kind = 'ev' | 'pl' | 'cm'
export interface Service {
  id: string; kind: Kind; name: string; note: string; sum: number; approx?: boolean
  cta: string; done: string; scene: SceneName; partner?: boolean
}
export const SERVICES: Service[] = [
  { id: 'oldtown', kind: 'ev', name: 'Екскурсія Старим містом', note: 'Сьогодні, 11:00, з місцевим гідом', sum: 300, cta: 'Купити', done: 'Куплено', scene: 'oldtown' },
  { id: 'hike', kind: 'ev', name: 'Піша екскурсія Гораївка — Бакота', note: 'Завтра, 10:00, з місцевим гідом', sum: 300, cta: 'Купити', done: 'Куплено', scene: 'mountain' },
  { id: 'quest', kind: 'ev', name: 'Квест «Загублена Бакота»', note: 'Тематичний тур у застосунку', sum: 250, cta: 'Купити', done: 'Куплено', scene: 'quest' },
  { id: 'cafe', kind: 'pl', name: 'Кав’ярня в Гораївці', note: 'Столик на двох, середній чек', sum: 400, cta: 'Забронювати', done: 'Заброньовано', scene: 'cafe', partner: true },
  { id: 'manor', kind: 'pl', name: 'Садиба біля Дністра', note: 'Номер на одну ніч', sum: 1800, cta: 'Забронювати', done: 'Заброньовано', scene: 'manor' },
  { id: 'pottery', kind: 'cm', name: 'Майстер-клас гончара', note: 'Мала громада', sum: 400, cta: 'Записатися', done: 'Записано', scene: 'pottery' },
  { id: 'village', kind: 'cm', name: 'Арт-село Гораївка з місцевим гідом', note: 'Мала громада', sum: 350, cta: 'Записатися', done: 'Записано', scene: 'artvillage' },
]

export interface Info { title: string; problem: string; tourist: string; business: string; income: string; levels: number[] }
export const LEVELS = ['Клієнтський', 'Маркетингово-комунікаційний', 'Операційний', 'Аналітично-управлінський', 'Інтеграційний']
export const INFO: Record<Tab | 'community', Info> = {
  map: { title: 'Офлайн-карти й навігація', problem: 'Нестабільний зв’язок, залежність від мережі', tourist: 'Безперервний доступ до маршрутів', business: 'Доступність малих локацій поза зоною покриття', income: 'Premium-підписка, рекламні мітки на карті', levels: [0] },
  route: { title: 'Персоналізовані маршрути', problem: 'Уніфікованість пропозицій, витрати часу на планування', tourist: 'Маршрут за часом, бюджетом, інтересами', business: 'Просування локацій за релевантними запитами', income: 'Premium-підписка, пріоритет у ШІ-рекомендаціях', levels: [1] },
  safe: { title: 'Безпечні маршрути з актуальними даними', problem: 'Відсутність безпекового компонента в існуючих сервісах', tourist: 'Інформація для прийняття рішень у реальному часі', business: 'Довіра до дестинації', income: 'Базова функція, безкоштовна для всіх', levels: [3] },
  guide: { title: 'Аудіогіди українською та англійською', problem: 'Дефіцит україномовного контенту та гідів', tourist: 'Самостійне знайомство з об’єктом', business: 'Зростання цінності культурних об’єктів', income: 'Premium-підписка на ексклюзивні аудіогіди', levels: [2] },
  serv: { title: 'Інтеграція локальних сервісів і подій', problem: 'Розрізненість інформації про заклади, події, послуги', tourist: 'Єдина точка доступу до послуг', business: 'Канал збуту, видимість, комісійний дохід', income: 'Комісія CPA з бронювань, квести й тематичні тури', levels: [4] },
  community: { title: 'Підтримка малих громад і культурних об’єктів', problem: 'Обмежені маркетингові ресурси', tourist: 'Автентичні пропозиції', business: 'Інструмент цифрового просування', income: 'Комісія CPA з бронювань', levels: [4, 3] },
}
