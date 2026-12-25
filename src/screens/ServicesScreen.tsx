import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckRounded from '@mui/icons-material/CheckRounded'
import ScheduleSendRounded from '@mui/icons-material/ScheduleSendRounded'
import { SERVICES, type Kind, type Service } from '../data'
import { money, plural } from '../logic'
import { useStore } from '../store'
import { Scene } from '../components/Scene'

const GROUPS: { kind: Kind; chip: string; title: string; note?: string }[] = [
  { kind: 'ev', chip: 'Події', title: 'Події та квести' },
  { kind: 'pl', chip: 'Заклади', title: 'Де поїсти й переночувати' },
  { kind: 'cm', chip: 'Громади', title: 'У малих громадах', note: 'Заняття й прогулянки проводять місцеві майстри та гіди.' },
]

export function ServicesScreen() {
  const { s, patch, book } = useStore()
  const queued = Object.values(s.orders).filter(x => x === 'queued').length

  const cta = (x: Service) => {
    const state = s.orders[x.id]
    return state === 'done' ? <Button size="small" disabled startIcon={<CheckRounded />}>{x.done}</Button>
      : state === 'queued' ? <Button size="small" disabled startIcon={<ScheduleSendRounded />}>У черзі</Button>
        : <Button size="small" variant="contained" onClick={() => book(x.id)}>{x.cta}</Button>
  }
  const partner = <Typography variant="caption" component="span" sx={{ color: 'secondary.main', fontWeight: 600 }}>Партнер, вище в рекомендаціях</Typography>

  return (
    <Box sx={{ pb: 3 }}>
      <Stack direction="row" spacing={0.75} sx={{ px: 2.5, py: 1.5, position: 'sticky', top: 0, zIndex: 2, bgcolor: 'background.paper' }}>
        <Chip label="Усе" onClick={() => patch({ filter: 'all' })} aria-pressed={s.filter === 'all'} color={s.filter === 'all' ? 'primary' : 'default'} variant={s.filter === 'all' ? 'filled' : 'outlined'} />
        {GROUPS.map(g => <Chip key={g.kind} label={g.chip} aria-pressed={s.filter === g.kind} onClick={() => patch({ filter: g.kind })} color={s.filter === g.kind ? 'primary' : 'default'} variant={s.filter === g.kind ? 'filled' : 'outlined'} />)}
      </Stack>
      {!!queued && <Typography variant="body2" sx={{ mx: 2.5, mb: 1.5, p: 1.5, borderRadius: '12px', bgcolor: 'secondary.light' }}>{plural(queued, 'запит чекає', 'запити чекають', 'запитів чекають')} на мережу. Надішлемо, щойно з’явиться зв’язок.</Typography>}
      {GROUPS.filter(g => s.filter === 'all' || s.filter === g.kind).map(g => {
        const [lead, ...rest] = SERVICES.filter(x => x.kind === g.kind)
        return (
          <Box component="section" key={g.kind} sx={{ px: 2.5, mb: 3 }}>
            <Typography variant="h5" component="h2" sx={{ mt: 0.5 }}>{g.title}</Typography>
            {g.note && <Typography variant="body2" color="textSecondary">{g.note}</Typography>}
            <Box sx={{ mt: 1.25 }}>
              <Box sx={{ height: 148, borderRadius: '16px', overflow: 'hidden' }}><Scene name={lead.scene} /></Box>
              <Typography variant="h6" component="h3" sx={{ mt: 1.25 }}>{lead.name}</Typography>
              <Typography variant="body2" color="textSecondary">{lead.note}</Typography>
              {lead.partner && partner}
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mt: 0.75 }}>
                <Typography variant="h6" component="span">{money(lead.sum)}</Typography>{cta(lead)}
              </Stack>
            </Box>
            {rest.map(x => (
              <Box key={x.id} sx={{ display: 'flex', gap: 1.5, pt: 1.75, mt: 1.75, borderTop: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 84, height: 84, borderRadius: '14px', overflow: 'hidden', flexShrink: 0 }}><Scene name={x.scene} /></Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="subtitle2" component="h3">{x.name}</Typography>
                  <Typography variant="body2" color="textSecondary">{x.note}</Typography>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mt: 0.75 }}>
                    <Typography variant="subtitle2">{money(x.sum)}</Typography>{cta(x)}
                  </Stack>
                </Box>
              </Box>
            ))}
          </Box>
        )
      })}
    </Box>
  )
}
