import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Fab from '@mui/material/Fab'
import IconButton from '@mui/material/IconButton'
import Slider from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import EqualizerRounded from '@mui/icons-material/EqualizerRounded'
import LockRounded from '@mui/icons-material/LockRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import SkipNextRounded from '@mui/icons-material/SkipNextRounded'
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded'
import { track } from '../audio'
import { GUIDES, type Lang } from '../data'
import { useStore } from '../store'
import { Scene } from '../components/Scene'

const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

export function GuideScreen() {
  const { s, play, pause, seek, setGuide, setLang } = useStore()
  const g = GUIDES[s.guide], { duration, marks } = track(s.guide, s.lang)
  const t = s.progress * duration
  const sentences = g[s.lang].match(/[^.]+\.\s*/g)!
  const current = s.progress > 0 ? marks.findLastIndex(m => m <= t + .05) : -1

  return (
    <Box sx={{ pb: 3 }}>
      <Box sx={{ position: 'relative', height: 216 }}>
        <Scene name={g.scene} label={g.name} />
        <ToggleButtonGroup exclusive size="small" aria-label="Мова аудіогіда" value={s.lang} onChange={(_, v: Lang | null) => v && setLang(v)}
          sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'background.paper', borderRadius: '10px', '& .MuiToggleButton-root': { border: 0, px: 1.4, py: 0.5, fontWeight: 650, fontSize: 13, borderRadius: '10px !important', textTransform: 'none' }, '& .MuiToggleButton-root.Mui-selected': { bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.dark' } } }}>
          <ToggleButton value="uk">Укр</ToggleButton><ToggleButton value="en">Eng</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box sx={{ px: 2.5, pt: 2 }}>
        <Typography variant="h5" component="h2">{g.name}</Typography>
        <Slider size="small" aria-label="Позиція" min={0} max={1} step={0.001} value={s.progress} getAriaValueText={v => mmss(v * duration)} onChange={(_, v) => seek(v as number)} sx={{ mt: 1, display: 'block' }} />
        <Stack direction="row" sx={{ justifyContent: 'space-between', color: 'text.secondary', mt: -0.5, fontVariantNumeric: 'tabular-nums' }}>
          <Typography variant="caption">{mmss(t)}</Typography><Typography variant="caption">{mmss(duration)}</Typography>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center', alignItems: 'center', mt: -0.5 }}>
          <IconButton aria-label="Попередній" disabled={s.guide === 0} onClick={() => setGuide(s.guide - 1)}><SkipPreviousRounded /></IconButton>
          <Fab color="primary" aria-label={s.playing ? 'Пауза' : 'Слухати'} onClick={s.playing ? pause : play} sx={{ boxShadow: 0 }}>{s.playing ? <PauseRounded sx={{ fontSize: 30 }} /> : <PlayArrowRounded sx={{ fontSize: 32 }} />}</Fab>
          <IconButton aria-label="Наступний" disabled={s.guide === GUIDES.length - 1} onClick={() => setGuide(s.guide + 1)}><SkipNextRounded /></IconButton>
        </Stack>
        <Typography lang={s.lang} sx={{ mt: 2 }}>
          {sentences.map((x, i) => <Box component="span" key={i} sx={{ transition: 'color .25s', color: current < 0 || i === current ? 'text.primary' : 'text.secondary', opacity: current < 0 || i === current ? 1 : .7 }}>{x}</Box>)}
        </Typography>
        <Typography variant="h6" component="h3" sx={{ mt: 3, mb: 0.5 }}>Усі записи</Typography>
        {GUIDES.map((x, i) => {
          const locked = x.premium && !s.premium, on = i === s.guide
          return (
            <ButtonBase key={x.name} onClick={() => setGuide(i)} aria-current={on} sx={{ width: '100%', display: 'flex', gap: 1.5, py: 1, textAlign: 'left', borderBottom: 1, borderColor: 'divider' }}>
              <Box sx={{ width: 56, height: 44, borderRadius: '10px', overflow: 'hidden', flexShrink: 0 }}><Scene name={x.scene} /></Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" color={on ? 'primary' : 'textPrimary'}>{x.name}</Typography>
                <Typography variant="caption" color="textSecondary">{mmss(track(i, s.lang).duration)}{x.premium ? ' · лише в Premium' : ''}</Typography>
              </Box>
              {locked ? <LockRounded fontSize="small" sx={{ color: 'text.secondary' }} /> : on && s.playing ? <EqualizerRounded fontSize="small" color="primary" /> : null}
            </ButtonBase>
          )
        })}
      </Box>
    </Box>
  )
}
