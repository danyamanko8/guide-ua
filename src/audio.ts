import type { Lang } from './data'
import timing from './audio/timing.json'

const files = import.meta.glob<string>('./audio/*.mp3', { eager: true, query: '?url', import: 'default' })
const KEYS = ['castle', 'bakota', 'horaivka']

/** `marks` are the seconds at which each sentence of the text starts. */
export function track(guide: number, lang: Lang) {
  const key = `${KEYS[guide]}-${lang}` as keyof typeof timing
  return { src: new URL(files[`./audio/${key}.mp3`], document.baseURI).href, ...timing[key] }
}
