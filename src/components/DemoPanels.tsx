import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import { useColorScheme } from '@mui/material/styles'
import DarkModeRounded from '@mui/icons-material/DarkModeRounded'
import LightModeRounded from '@mui/icons-material/LightModeRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import StopRounded from '@mui/icons-material/StopRounded'
import { INFO, LEVELS } from '../data'
import { money } from '../logic'
import { SCENARIO, useStore } from '../store'
import { Logo } from './icons'

export function ThemeButton() {
  const { mode, setMode } = useColorScheme()
  const dark = mode === 'dark'
  return <IconButton aria-label={dark ? 'Світла тема' : 'Темна тема'} onClick={() => setMode(dark ? 'light' : 'dark')}>{dark ? <LightModeRounded /> : <DarkModeRounded />}</IconButton>
}

export function Intro() {
  return (
    <Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}><Logo size={44} /><ThemeButton /></Stack>
      <Typography variant="h1">Guide UA</Typography>
      <Typography sx={{ mt: 1.5, color: 'text.secondary', maxWidth: '36ch' }}>Мобільний гід маршрутом Кам’янець-Подільський — Бакота. Прокладає шлях, розповідає про місця й веде до укриття, навіть коли немає зв’язку.</Typography>
    </Box>
  )
}

export function Controls({ onRun }: { onRun?: () => void }) {
  const { s, patch, setOffline, runDemo, stopDemo } = useStore()
  const on = s.step !== null
  return (
    <Box>
      {on ? (
        <Box aria-live="polite">
          <LinearProgress variant="determinate" aria-label="Перебіг прикладу" value={((s.step! + 1) / SCENARIO.length) * 100} sx={{ height: 6, borderRadius: 3 }} />
          <Typography sx={{ mt: 1.25, mb: 1.5, minHeight: '3em', fontWeight: 550 }}>{SCENARIO[s.step!].text}</Typography>
          <Button size="large" variant="outlined" startIcon={<StopRounded />} onClick={stopDemo}>Зупинити</Button>
        </Box>
      ) : <Button size="large" variant="contained" startIcon={<PlayArrowRounded />} onClick={() => { runDemo(); onRun?.() }}>Показати приклад подорожі</Button>}
      <Stack sx={{ mt: 2.5 }}>
        <FormControlLabel control={<Switch checked={s.offline} onChange={(_, v) => setOffline(v)} />} label="Без мережі" />
        <FormControlLabel control={<Switch color="error" checked={s.alert} onChange={(_, v) => patch({ alert: v })} />} label="Повітряна тривога" />
      </Stack>
    </Box>
  )
}

export function About() {
  return (
    <Typography variant="body2" color="textSecondary">
      Хмельницький національний університет<br />Розробник: Несторишен Ігор<br />Дані в застосунку демонстраційні.
    </Typography>
  )
}

export function Business() {
  const { s } = useStore()
  const info = INFO[s.tab === 'serv' && s.filter === 'cm' ? 'community' : s.tab]
  return (
    <Stack spacing={3} divider={<Divider />}>
      <Box>
        <Typography variant="h5" component="h2" sx={{ mb: 1.75, minHeight: '2.4em' }}>{info.title}</Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { typography: 'caption', color: 'text.secondary' }, '& dd': { m: 0, mb: 1.25, typography: 'body2' }, '& dd:last-child': { mb: 0 } }}>
          <dt>Проблема</dt><dd>{info.problem}</dd><dt>Туристу</dt><dd>{info.tourist}</dd><dt>Підприємству та громаді</dt><dd>{info.business}</dd><dt>Дохід</dt><dd>{info.income}</dd>
        </Box>
      </Box>
      <Box>
        <Typography variant="h6" component="h2" sx={{ mb: 1.25 }}>Рівень архітектури</Typography>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, borderRadius: '14px', overflow: 'hidden', border: 1, borderColor: 'divider' }}>
          {LEVELS.map((l, i) => {
            const on = info.levels.includes(i)
            return <Box component="li" key={l} aria-current={on || undefined} sx={{ px: 1.75, py: 0.8, typography: 'body2', borderTop: i ? 1 : 0, borderColor: 'divider', bgcolor: on ? 'primary.main' : 'background.paper', color: on ? 'primary.contrastText' : 'text.secondary', fontWeight: on ? 600 : 400, transition: 'background-color .25s' }}>{l}</Box>
          })}
        </Box>
      </Box>
      <Box>
        <Typography variant="h6" component="h2" sx={{ mb: 0.75 }}>Кабінет партнера</Typography>
        {[['Замовлення', s.bookings], ['Комісія CPA, 8%', money(s.commission)], ['Покази в ШІ-маршрутах', s.views]].map(([k, v]) => (
          <Stack key={k} direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', py: 0.4 }}>
            <Typography variant="body2" color="textSecondary">{k}</Typography><Typography variant="h6" component="span" sx={{ fontVariantNumeric: 'tabular-nums' }}>{v}</Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  )
}
