import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { GUIDES, HORAIVKA, SERVICES, START, type Kind, type Lang, type Point, type Tab, type Tag } from './data'
import { buildRoute, clock, plural, type Route } from './logic'
import { track } from './audio'

export interface State {
  tab: Tab; me: Point; offline: boolean; premium: boolean; alert: boolean; points: number; sync: string
  selected: number | null; nav: number | null; shelters: boolean
  visited: Record<number, true>; ratings: Record<number, number>
  time: number; budget: number; interests: Tag[]; route: Route | null; routeId: number; saved: boolean
  guide: number; lang: Lang; playing: boolean; progress: number
  filter: Kind | 'all'; orders: Record<string, 'done' | 'queued'>
  bookings: number; commission: number; views: number
  premiumOpen: boolean; panelOpen: boolean
  toast: { id: number; text: string } | null; step: number | null
}

const now = () => { const d = new Date(); return clock(d.getHours() * 60 + d.getMinutes()) }

const initial = (): State => ({
  tab: 'map', me: START, offline: false, premium: false, alert: false, points: 120, sync: now(),
  selected: null, nav: null, shelters: false, visited: {}, ratings: {},
  time: 240, budget: 400, interests: ['history', 'art'], route: null, routeId: 0, saved: false,
  guide: 0, lang: 'uk', playing: false, progress: 0,
  filter: 'all', orders: {}, bookings: 0, commission: 0, views: 0,
  premiumOpen: false, panelOpen: false, toast: null, step: null,
})

const say = (s: State, text: string): State => ({ ...s, toast: { id: (s.toast?.id ?? 0) + 1, text } })

const complete = (s: State, id: string): State => {
  const service = SERVICES.find(x => x.id === id)!
  return {
    ...s, orders: { ...s.orders, [id]: 'done' }, bookings: s.bookings + 1,
    commission: s.commission + Math.round(service.sum * 0.08), points: s.points + 20,
  }
}

const book = (s: State, id: string): State => {
  if (s.orders[id]) return s
  if (s.offline) return say({ ...s, orders: { ...s.orders, [id]: 'queued' } }, 'Немає мережі. Запит збережено, надішлемо пізніше')
  return say(complete(s, id), `${SERVICES.find(x => x.id === id)!.name}: готово, +20 балів`)
}

const build = (s: State): State => {
  const route = buildRoute(s)
  return { ...s, route, routeId: s.routeId + 1, saved: false, views: s.views + route.stops.length }
}

const setOffline = (s: State, offline: boolean): State => {
  if (offline) return { ...s, offline }
  const queued = Object.keys(s.orders).filter(id => s.orders[id] === 'queued')
  const next = queued.reduce(complete, { ...s, offline, sync: now() })
  return queued.length ? say(next, `Мережа є: надіслано ${plural(queued.length, 'запит', 'запити', 'запитів')}`) : next
}

export const SCENARIO: { text: string; run: (s: State) => State }[] = [
  { text: 'Старт у Кам’янці-Подільському. Карта району вже на пристрої', run: s => ({ ...s, selected: 1, nav: 1 }) },
  { text: 'Безкоштовний план: маршрут до 3 зупинок', run: s => build({ ...s, tab: 'route', interests: ['history', 'art', 'nature', 'food'], time: 420, budget: 300 }) },
  { text: 'Premium: до 6 зупинок, маршрут збережено офлайн', run: s => ({ ...build({ ...s, premium: true }), saved: true }) },
  { text: 'Аудіогід про Старий замок українською та англійською', run: s => ({ ...s, tab: 'guide', guide: 0, progress: 0 }) },
  { text: 'Гораївка, зв’язку немає: усе працює з кешу', run: s => ({ ...s, me: HORAIVKA, route: null, offline: true, tab: 'map', selected: 6, nav: 6 }) },
  { text: 'Маршрут Гораївка — Бакота будується без мережі', run: s => build({ ...s, tab: 'route', interests: ['nature', 'history', 'art', 'mystic'], time: 420, budget: 300 }) },
  { text: 'Аудіогід про Бакоту', run: s => ({ ...s, tab: 'guide', guide: 1, progress: 0 }) },
  { text: 'Тривога: застосунок веде до найближчого укриття', run: s => ({ ...s, tab: 'safe', alert: true }) },
  { text: 'Мережа з’явилась. Бронюємо локальні сервіси', run: s => ({ ...setOffline(s, false), alert: false, tab: 'serv', filter: 'all' }) },
  { text: 'Столик у кав’ярні-партнері заброньовано', run: s => book({ ...s, filter: 'pl' }, 'cafe') },
  { text: 'Запис на майстер-клас у малій громаді', run: s => book({ ...s, filter: 'cm' }, 'pottery') },
  { text: 'Бали, комісію й покази в кабінеті партнера оновлено', run: s => s },
]
const STEP_MS = 4000

function useStoreValue() {
  const [s, set] = useState(initial)
  const stateRef = useRef(s)
  stateRef.current = s
  const demo = useRef<ReturnType<typeof setTimeout>>(undefined)
  const audio = useRef<HTMLAudioElement>(undefined)

  const actions = useMemo(() => {
    const patch = (p: Partial<State>) => set(c => ({ ...c, ...p }))
    const player = () => {
      if (!audio.current) {
        const a = audio.current = new Audio()
        a.ontimeupdate = () => { if (!a.paused && a.duration) patch({ progress: a.currentTime / a.duration }) }
        a.onended = () => patch({ playing: false, progress: 0 })
        a.onerror = () => set(c => c.playing ? say({ ...c, playing: false }, 'Не вдалося відкрити аудіо') : c)
      }
      return audio.current
    }
    const pause = () => { audio.current?.pause(); patch({ playing: false }) }

    const play = () => {
      const { guide, lang, premium, progress } = stateRef.current
      if (GUIDES[guide].premium && !premium) return patch({ premiumOpen: true })
      const a = player(), { src, duration } = track(guide, lang)
      if (a.src !== src) a.src = src
      a.currentTime = progress * duration
      patch({ playing: true })
      a.play().catch((e: DOMException) => { if (e.name !== 'AbortError') patch({ playing: false }) })
    }

    const stopDemo = () => { clearTimeout(demo.current); patch({ step: null }) }
    const runDemo = () => {
      clearTimeout(demo.current)
      audio.current?.pause()
      set(c => ({ ...initial(), toast: c.toast }))
      const tick = (i: number) => {
        if (i >= SCENARIO.length) return patch({ step: null })
        set(c => ({ ...say(SCENARIO[i].run(c), SCENARIO[i].text), step: i }))
        demo.current = setTimeout(() => tick(i + 1), STEP_MS)
      }
      tick(0)
    }

    return {
      patch, play, pause, runDemo, stopDemo,
      toast: (text: string) => set(c => say(c, text)),
      setTab: (tab: Tab) => { pause(); patch({ tab, toast: null }) },
      setOffline: (v: boolean) => set(c => setOffline(c, v)),
      build: () => set(build),
      book: (id: string) => set(c => book(c, id)),
      checkIn: (id: number) => set(c => c.visited[id] ? c
        : say({ ...c, visited: { ...c.visited, [id]: true }, points: c.points + 10 }, '+10 балів лояльності')),
      rate: (id: number, n: number) => set(c => say({ ...c, ratings: { ...c.ratings, [id]: n } }, 'Дякуємо за відгук')),
      seek: (progress: number) => {
        if (audio.current?.duration) audio.current.currentTime = progress * audio.current.duration
        patch({ progress })
      },
      setLang: (lang: Lang) => { pause(); patch({ lang, progress: 0 }) },
      setGuide: (guide: number) => {
        pause()
        if (GUIDES[guide].premium && !stateRef.current.premium) patch({ premiumOpen: true })
        else patch({ guide, progress: 0 })
      },
      setPremium: (premium: boolean, text: string) => set(c => say({
        ...c, premium, premiumOpen: false, guide: !premium && GUIDES[c.guide].premium ? 0 : c.guide,
      }, text)),
    }
  }, [])

  useEffect(() => () => {
    clearTimeout(demo.current)
    audio.current?.pause()
  }, [])

  return { s, ...actions }
}

const Store = createContext<ReturnType<typeof useStoreValue> | null>(null)
export const StoreProvider = ({ children }: { children: ReactNode }) => <Store.Provider value={useStoreValue()}>{children}</Store.Provider>
export const useStore = () => useContext(Store)!
