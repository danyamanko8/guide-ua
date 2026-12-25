import { useRef } from 'react'
import Alert from '@mui/material/Alert'
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CampaignRounded from '@mui/icons-material/CampaignRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import HeadphonesRounded from '@mui/icons-material/HeadphonesRounded'
import MapRounded from '@mui/icons-material/MapRounded'
import RouteRounded from '@mui/icons-material/RouteRounded'
import ShieldRounded from '@mui/icons-material/ShieldRounded'
import StarRounded from '@mui/icons-material/StarRounded'
import StorefrontRounded from '@mui/icons-material/StorefrontRounded'
import TuneRounded from '@mui/icons-material/TuneRounded'
import WifiOffRounded from '@mui/icons-material/WifiOffRounded'
import { SHELTERS, type Tab } from '../data'
import { dist, metres } from '../logic'
import { useStore } from '../store'
import { Logo } from './icons'
import { PremiumSheet } from './PremiumSheet'
import { MapScreen } from '../screens/MapScreen'
import { RouteScreen } from '../screens/RouteScreen'
import { SafetyScreen } from '../screens/SafetyScreen'
import { GuideScreen } from '../screens/GuideScreen'
import { ServicesScreen } from '../screens/ServicesScreen'

const TABS: [Tab, string, typeof MapRounded, () => React.JSX.Element][] = [
  ['map', 'Мапа', MapRounded, MapScreen], ['route', 'Маршрут', RouteRounded, RouteScreen], ['safe', 'Безпека', ShieldRounded, SafetyScreen],
  ['guide', 'Гід', HeadphonesRounded, GuideScreen], ['serv', 'Сервіси', StorefrontRounded, ServicesScreen],
]

export function PhoneApp({ framed }: { framed: boolean }) {
  const { s, patch, setTab } = useStore()
  const root = useRef<HTMLDivElement>(null)
  const Screen = TABS.find(t => t[0] === s.tab)![3]

  return (
    <Box ref={root} component="main" sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', bgcolor: 'background.paper', color: 'text.primary', pt: framed ? 0 : 'env(safe-area-inset-top)' }}>
      <Stack component="header" direction="row" spacing={0.75} sx={{ alignItems: 'center', px: 2, pt: framed ? 2 : 1.25, pb: 1.25, zIndex: 6 }}>
        <Logo size={30} />
        <Typography component="span" variant="h6" sx={{ flex: 1, pl: 0.5, whiteSpace: 'nowrap' }}>Guide UA</Typography>
        <Chip size="small" label="Premium" color={s.premium ? 'primary' : 'default'} variant={s.premium ? 'filled' : 'outlined'} onClick={() => patch({ premiumOpen: true })} />
        <Chip size="small" icon={<StarRounded />} label={s.points} aria-label={`${s.points} балів лояльності`} sx={{ bgcolor: 'secondary.light', '& .MuiChip-icon': { color: 'secondary.main' }, fontVariantNumeric: 'tabular-nums' }} />
        {!framed && <IconButton size="small" aria-label="Панель демо" onClick={() => patch({ panelOpen: true })}><TuneRounded /></IconButton>}
      </Stack>
      {s.offline && (
        <Stack direction="row" spacing={1} role="status" sx={{ px: 2, py: 0.75, alignItems: 'center', bgcolor: 'secondary.light' }}>
          <WifiOffRounded sx={{ fontSize: 17 }} /><Typography variant="caption" sx={{ fontWeight: 550 }}>Без мережі: усе потрібне вже на телефоні</Typography>
        </Stack>
      )}
      {s.alert && s.tab !== 'safe' && (
        <ButtonBase onClick={() => setTab('safe')} sx={{ px: 2, py: 1, gap: 1, justifyContent: 'flex-start', bgcolor: 'error.main', color: 'error.contrastText', textAlign: 'left' }}>
          <CampaignRounded /><Typography variant="subtitle2" sx={{ flex: 1 }}>Тривога (демо). Укриття за {metres(Math.min(...SHELTERS.map(h => dist(s.me, h))))}</Typography><ChevronRightRounded />
        </ButtonBase>
      )}
      <Box key={s.tab} data-scroll sx={{ flex: 1, minHeight: 0, position: 'relative', overflowY: s.tab === 'map' ? 'hidden' : 'auto', overflowX: 'hidden', scrollbarWidth: 'thin' }}><Screen /></Box>
      <BottomNavigation showLabels component="nav" value={s.tab} onChange={(_, v) => setTab(v)} sx={{ height: 'auto', minHeight: 60, flexShrink: 0, borderTop: 1, borderColor: 'divider', pb: framed ? 0.75 : 'env(safe-area-inset-bottom)' }}>
        {TABS.map(([v, label, Icon]) => <BottomNavigationAction key={v} value={v} label={label} icon={<Icon />} />)}
      </BottomNavigation>
      <Snackbar key={s.toast?.id} open={!!s.toast && !(framed && s.step !== null)} autoHideDuration={2800} onClose={(_, why) => why !== 'clickaway' && patch({ toast: null })} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        sx={{ position: 'absolute', top: `${66 + (s.offline ? 34 : 0) + (s.alert && s.tab !== 'safe' ? 42 : 0)}px !important`, left: '12px !important', right: '12px !important', transform: 'none !important', zIndex: 20, pointerEvents: 'none' }}>
        <Alert severity="success" variant="filled" icon={false} sx={{ width: '100%', borderRadius: '14px', bgcolor: 'text.primary', color: 'background.paper', fontWeight: 550, py: 0.25 }}>{s.toast?.text}</Alert>
      </Snackbar>
      <PremiumSheet container={root} />
    </Box>
  )
}
