import { useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Link from '@mui/material/Link'
import Slider from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckRounded from '@mui/icons-material/CheckRounded'
import DownloadDoneRounded from '@mui/icons-material/DownloadDoneRounded'
import DownloadRounded from '@mui/icons-material/DownloadRounded'
import RouteRounded from '@mui/icons-material/RouteRounded'
import { PLACES, TAGS, type Tag } from '../data'
import { clock, dist, hours, money, plural } from '../logic'
import { useStore } from '../store'
import { MapView } from '../components/MapView'
import { Scene } from '../components/Scene'

let shownRoute = 0

export function RouteScreen() {
  const { s, patch, build, toast } = useStore()
  const result = useRef<HTMLDivElement>(null)
  const r = s.route

  useEffect(() => {
    if (s.routeId === shownRoute || !result.current) return
    shownRoute = s.routeId
    result.current.closest('[data-scroll]')?.scrollTo({ top: result.current.offsetTop - 8, behavior: 'smooth' })
  }, [s.routeId])

  const around = PLACES.filter(p => dist(s.me, p) <= 5000)
  const fit = around.filter(p => p.tags.some(t => s.interests.includes(t)))

  const toggle = (t: Tag) => patch({ interests: s.interests.includes(t) ? s.interests.filter(x => x !== t) : [...s.interests, t] })

  return (
    <Box sx={{ pb: 3 }}>
      <Box component="section" sx={{ px: 2.5, pt: 2.5, pb: 2.5 }}>
        <Typography variant="h5" component="h2" sx={{ mb: 2 }}>Скільки маєте часу?</Typography>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Typography id="time-l" variant="body2" color="textSecondary">Прогулянка</Typography>
          <Typography variant="h6" component="span">{hours(s.time)}</Typography>
        </Stack>
        <Slider aria-labelledby="time-l" min={60} max={480} step={30} value={s.time} valueLabelDisplay="off" getAriaValueText={hours} onChange={(_, v) => patch({ time: v as number })} />
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mt: 0.5 }}>
          <Typography id="bud-l" variant="body2" color="textSecondary">Бюджет на входи й каву</Typography>
          <Typography variant="h6" component="span">{s.budget ? `до ${money(s.budget)}` : 'безкоштовно'}</Typography>
        </Stack>
        <Slider aria-labelledby="bud-l" min={0} max={1000} step={50} value={s.budget} getAriaValueText={money} onChange={(_, v) => patch({ budget: v as number })} />
        <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5, mb: 1 }}>Що цікаво</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.25 }}>
          {(Object.keys(TAGS) as Tag[]).map(t => {
            const on = s.interests.includes(t)
            return <Chip key={t} label={TAGS[t]} aria-pressed={on} onClick={() => toggle(t)} icon={on ? <CheckRounded /> : undefined} color={on ? 'primary' : 'default'} variant={on ? 'filled' : 'outlined'} />
          })}
        </Box>
        <Button fullWidth size="large" variant="contained" startIcon={<RouteRounded />} disabled={!s.interests.length} onClick={build}>Скласти маршрут</Button>
        {!s.interests.length && <Typography variant="caption" color="textSecondary" component="p" sx={{ mt: 1, textAlign: 'center' }}>Оберіть хоча б один інтерес</Typography>}
      </Box>

      {!r && (
        <Box sx={{ mx: 2.5, position: 'relative', height: 236, borderRadius: '18px', overflow: 'hidden' }}>
          <MapView me={s.me} only={fit.map(p => p.id)} focus={{ key: `around${s.me.x}`, points: [s.me, ...around] }} padding={{ top: 58, bottom: 30, side: 40 }} />
          <Typography variant="subtitle2" aria-live="polite" sx={{ position: 'absolute', top: 10, left: 10, bgcolor: 'background.paper', borderRadius: '10px', px: 1.25, py: 0.5 }}>{fit.length ? `${plural(fit.length, 'місце', 'місця', 'місць')} поруч до ваших інтересів` : 'Поки нічого не обрано'}</Typography>
        </Box>
      )}
      <Box ref={result}>
        {r && !r.stops.length && (
          <Box sx={{ mx: 2.5, p: 2, borderRadius: '16px', bgcolor: 'secondary.light' }}>
            <Typography variant="subtitle2">У ці рамки нічого не вкладається</Typography>
            <Typography variant="body2">Додайте часу чи бюджету або оберіть більше інтересів.</Typography>
          </Box>
        )}
        {r && !!r.stops.length && <>
          <Box sx={{ position: 'relative', height: 220 }}>
            <MapView me={s.me} order={r.stops.map(x => x.place.id)} only={r.stops.map(x => x.place.id)} line={[s.me, ...r.stops.map(x => x.place)]} padding={{ top: 34, bottom: 44, side: 52 }}
              focus={{ key: `route${s.routeId}`, points: [s.me, ...r.stops.map(x => x.place)] }} />
          </Box>
          <Box sx={{ px: 2.5, pt: 2 }}>
            <Typography variant="h5" component="h2">{plural(r.stops.length, 'зупинка', 'зупинки', 'зупинок')}, {hours(r.total)}</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>Старт о 10:00 · {r.cost ? `${money(r.cost)} на входи` : 'усі зупинки безкоштовні'}</Typography>
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {r.stops.map((x, i) => (
                <Box component="li" key={x.place.id} sx={{ display: 'grid', gridTemplateColumns: '46px 1fr 64px', columnGap: 1.25, position: 'relative', pb: i < r.stops.length - 1 ? 2.25 : 1 }}>
                  <Typography variant="subtitle2" sx={{ fontVariantNumeric: 'tabular-nums', color: 'primary.main' }}>{clock(x.at)}</Typography>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2">{x.place.name}</Typography>
                    <Typography variant="body2" color="textSecondary">{hours(x.walk)} пішки, огляд {hours(x.place.minutes)}{x.place.cost ? `, ${money(x.place.cost)}` : ''}</Typography>
                    {x.place.partner && <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 600 }}>Партнер платформи</Typography>}
                  </Box>
                  <Box sx={{ width: 64, height: 48, borderRadius: '10px', overflow: 'hidden' }}><Scene name={x.place.scene} /></Box>
                </Box>
              ))}
            </Box>
            <Button fullWidth variant="outlined" sx={{ mt: 1 }} disabled={s.saved} startIcon={s.saved ? <DownloadDoneRounded /> : <DownloadRounded />} onClick={() => { patch({ saved: true }); toast('Маршрут збережено на пристрої') }}>{s.saved ? 'Збережено на пристрої' : 'Зберегти офлайн'}</Button>
            {r.cut && !s.premium && (
              <Typography variant="body2" sx={{ mt: 1.75 }}>
                Безкоштовний план вміщує 3 зупинки. <Link component="button" variant="body2" sx={{ fontWeight: 600, verticalAlign: 'baseline' }} onClick={() => patch({ premiumOpen: true })}>З Premium буде до 6</Link>
              </Typography>
            )}
          </Box>
        </>}
      </Box>
    </Box>
  )
}
