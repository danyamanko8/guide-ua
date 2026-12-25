import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Rating from '@mui/material/Rating'
import Slide from '@mui/material/Slide'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckRounded from '@mui/icons-material/CheckRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import DirectionsWalkRounded from '@mui/icons-material/DirectionsWalkRounded'
import DownloadDoneRounded from '@mui/icons-material/DownloadDoneRounded'
import ShieldRounded from '@mui/icons-material/ShieldRounded'
import { PLACES, TAGS } from '../data'
import { dist, hours, metres, money, walk } from '../logic'
import { useStore } from '../store'
import { MapView, type Focus } from '../components/MapView'
import { Scene } from '../components/Scene'

type Area = 'city' | 'bakota'
const AREAS: Record<Area, number[]> = { city: [1, 2, 3, 4, 5], bakota: [6, 7, 8, 9, 10, 11] }

export function MapScreen() {
  const { s, patch, checkIn, rate, toast } = useStore()
  const [area, setArea] = useState<Area>(s.me.x > 150 ? 'bakota' : 'city')
  const place = PLACES.find(p => p.id === s.selected)
  const target = PLACES.find(p => p.id === s.nav)

  const focus: Focus = target ? { key: `nav${target.id}-${s.me.x}`, points: [s.me, target] }
    : place ? { key: `sel${place.id}`, points: [place], keepZoom: true }
      : { key: `area-${area}`, points: PLACES.filter(p => AREAS[area].includes(p.id)) }

  const pickArea = (a: Area) => { setArea(a); patch({ selected: null, nav: null }) }
  const metresTo = place ? dist(s.me, place) : 0
  const go = () => { patch({ nav: place!.id }); toast(`Шлях прокладено${s.offline ? ' без мережі' : ''}: ${hours(walk(metresTo))} пішки`) }

  return (
    <Box sx={{ position: 'relative', height: '100%' }}>
      <MapView interactive me={s.me} focus={focus} line={target ? [s.me, target] : undefined} selected={s.selected} shelters={s.shelters}
        onPick={id => patch({ selected: id, nav: s.nav === id ? id : null })}
        padding={{ top: 96, bottom: place ? 300 : 90, side: 48 }} controls={!place} />

      <Stack direction="row" spacing={0.75} sx={{ position: 'absolute', top: 12, left: 12, right: 12, zIndex: 4, overflowX: 'auto', scrollbarWidth: 'none', pb: 0.5 }}>
        {([['city', 'Кам’янець'], ['bakota', 'Гораївка — Бакота']] as const).map(([a, label]) => {
          const on = !place && area === a
          return <Chip key={a} label={label} onClick={() => pickArea(a)} color={on ? 'primary' : 'default'} sx={{ boxShadow: 1, ...(!on && { bgcolor: 'background.paper', '&:hover': { bgcolor: 'primary.light' } }) }} />
        })}
        <Chip icon={<ShieldRounded />} label="Укриття" aria-pressed={s.shelters} onClick={() => patch({ shelters: !s.shelters })} color={s.shelters ? 'error' : 'default'} sx={{ boxShadow: 1, ...(!s.shelters && { bgcolor: 'background.paper', '&:hover': { bgcolor: 'primary.light' } }) }} />
      </Stack>

      {!place && (
        <Paper elevation={2} sx={{ position: 'absolute', left: 12, right: 12, bottom: 12, zIndex: 4, px: 1.75, py: 1.25, borderRadius: '16px', display: 'flex', gap: 1.25, alignItems: 'center' }}>
          <DownloadDoneRounded color="primary" />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2">Карта вже на пристрої, 42 МБ</Typography>
            <Typography variant="caption" color="textSecondary">Торкніться позначки, щоб побачити деталі</Typography>
          </Box>
        </Paper>
      )}

      <Slide in={!!place} direction="up" mountOnEnter unmountOnExit key={place?.id}>
        <Paper elevation={4} sx={{ position: 'absolute', left: 12, right: 12, bottom: 12, zIndex: 5, borderRadius: '20px', overflow: 'hidden' }}>
          {place && <>
            <Box sx={{ display: 'flex' }}>
              <Box sx={{ width: 112, flexShrink: 0 }}><Scene name={place.scene} label={place.name} /></Box>
              <Box sx={{ p: 1.5, pr: 5, minWidth: 0, minHeight: 132 }}>
                <Typography variant="h6" component="h2">{place.name}</Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>{place.about}</Typography>
                <Typography variant="caption" component="p" sx={{ m: 0, mt: 0.75, color: place.partner ? 'secondary.main' : 'primary.main', fontWeight: 600 }}>
                  {place.partner ? 'Мітка партнера · ' : ''}{place.tags.map(t => TAGS[t]).join(', ')}
                </Typography>
              </Box>
              <IconButton size="small" aria-label="Закрити" onClick={() => patch({ selected: null, nav: null })} sx={{ position: 'absolute', top: 8, right: 8 }}><CloseRounded fontSize="small" /></IconButton>
            </Box>
            <Stack direction="row" sx={{ borderTop: 1, borderBottom: 1, borderColor: 'divider', '& > *': { flex: 1, py: 0.9, textAlign: 'center' }, '& > * + *': { borderLeft: 1, borderColor: 'divider' } }}>
              <Box><Typography variant="subtitle2">{hours(place.minutes)}</Typography><Typography variant="caption" color="textSecondary">огляд</Typography></Box>
              <Box><Typography variant="subtitle2">{place.cost ? money(place.cost) : 'Безкоштовно'}</Typography><Typography variant="caption" color="textSecondary">вхід</Typography></Box>
              <Box><Typography variant="subtitle2">{metres(metresTo)}</Typography><Typography variant="caption" color="textSecondary">{hours(walk(metresTo))} пішки</Typography></Box>
            </Stack>
            {s.visited[place.id] && (
              <Stack direction="row" sx={{ px: 1.5, pt: 1.25, alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}><CheckRounded fontSize="small" color="primary" />Відвідано</Typography>
                <Rating aria-label="Ваша оцінка" value={s.ratings[place.id] ?? null} onChange={(_, v) => v && rate(place.id, v)} />
              </Stack>
            )}
            <Stack direction="row" spacing={1} sx={{ p: 1.5 }}>
              <Button fullWidth variant="contained" startIcon={<DirectionsWalkRounded />} disabled={s.nav === place.id} onClick={go}>{s.nav === place.id ? 'Шлях на карті' : 'Прокласти шлях'}</Button>
              {!s.visited[place.id] && <Button fullWidth variant="outlined" onClick={() => checkIn(place.id)}>Я тут, +10 балів</Button>}
            </Stack>
          </>}
        </Paper>
      </Slide>
    </Box>
  )
}
