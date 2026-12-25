import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import ShieldRounded from '@mui/icons-material/ShieldRounded'
import { dist, hours, metres, walk } from '../logic'
import { SHELTERS } from '../data'
import { useStore } from '../store'
import { MapView } from '../components/MapView'

export function SafetyScreen() {
  const { s, patch } = useStore()
  const near = SHELTERS.map(h => ({ ...h, m: dist(s.me, h) })).sort((a, b) => a.m - b.m)
  const first = near[0]

  return (
    <Box sx={{ pb: 3 }}>
      <Box role="status" sx={{ px: 2.5, py: 2.25, bgcolor: s.alert ? 'error.main' : 'primary.light', color: s.alert ? 'error.contrastText' : 'text.primary', transition: 'background-color .3s' }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          {s.alert ? <CampaignRounded sx={{ fontSize: 32 }} /> : <ShieldRounded color="primary" sx={{ fontSize: 32 }} />}
          <Box>
            <Typography variant="h5" component="h2">{s.alert ? 'Повітряна тривога (демо)' : 'Тривоги в районі немає'}</Typography>
            <Typography variant="body2" sx={{ mt: 0.25 }}>{s.alert ? `${first.name}, ${metres(first.m)}. Ідіть за пунктиром на карті.` : s.offline ? `Дані з кешу, оновлено о ${s.sync}` : `Дані онлайн, оновлено о ${s.sync}`}</Typography>
          </Box>
        </Stack>
      </Box>
      <Box sx={{ position: 'relative', height: 270 }}>
        <MapView me={s.me} shelters only={[]} alertLine={s.alert ? [s.me, first] : undefined}
          padding={s.alert ? { top: 60, bottom: 60, side: 90 } : { top: 36, bottom: 36, side: 40 }}
          focus={s.alert ? { key: `alert${s.me.x}`, points: [s.me, first] } : { key: `all${s.me.x}`, points: [s.me, ...SHELTERS] }} />
      </Box>
      <Box sx={{ px: 2.5, pt: 2 }}>
        <Typography variant="h6" component="h3">Укриття поруч</Typography>
        {near.map((h, i) => (
          <Stack key={h.name} direction="row" sx={{ alignItems: 'center', py: 1.25, borderBottom: 1, borderColor: 'divider' }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle2">{h.name}</Typography>
              {i === 0 && <Typography variant="caption" sx={{ color: s.alert ? 'error.main' : 'primary.main', fontWeight: 600 }}>Найближче</Typography>}
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="subtitle2">{metres(h.m)}</Typography>
              <Typography variant="caption" color="textSecondary">{hours(walk(h.m))} пішки</Typography>
            </Box>
          </Stack>
        ))}
        <Button fullWidth variant={s.alert ? 'contained' : 'outlined'} color="error" sx={{ mt: 2 }} onClick={() => patch({ alert: !s.alert })}>{s.alert ? 'Завершити навчальну тривогу' : 'Показати, що буде під час тривоги'}</Button>
        <Typography variant="caption" color="textSecondary" component="p" sx={{ mt: 1.25 }}>Укриття й тривога тут навчальні. Під час справжньої тривоги користуйтеся офіційними джерелами.</Typography>
      </Box>
    </Box>
  )
}
