import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import CloseRounded from '@mui/icons-material/CloseRounded'
import { About, Business, Controls, Intro, ThemeButton } from './components/DemoPanels'
import { PhoneApp } from './components/PhoneApp'
import { useStore } from './store'

export function App() {
  const { s, patch } = useStore()
  const framed = useMediaQuery('(min-width: 760px)', { noSsr: true })
  const wide = useMediaQuery('(min-width: 1140px)', { noSsr: true })

  if (!framed) {
    const close = () => patch({ panelOpen: false })
    return (
      <Box sx={{ height: '100dvh' }}>
        <PhoneApp framed={false} />
        <Drawer anchor="bottom" open={s.panelOpen} onClose={close} slotProps={{ paper: { 'aria-label': 'Панель демо', sx: { borderRadius: '24px 24px 0 0', maxHeight: '88dvh', p: 2.5, pb: 4 } } }}>
          <Stack direction="row" sx={{ alignItems: 'center', mb: 2 }}><Typography variant="h5" component="h2" sx={{ flex: 1 }}>Панель демо</Typography><ThemeButton /><IconButton aria-label="Закрити панель" onClick={close}><CloseRounded /></IconButton></Stack>
          <Stack spacing={3} divider={<Divider />}><Controls onRun={close} /><Business /><About /></Stack>
        </Drawer>
      </Box>
    )
  }

  const phone = (
    <Box sx={{ position: 'sticky', top: 24, width: 400, height: 'min(840px, calc(100vh - 48px))', minHeight: 600, flexShrink: 0, borderRadius: '46px', bgcolor: '#0C1513', p: '9px', boxShadow: '0 30px 60px -24px rgba(8,40,35,.45)' }}>
      <Box sx={{ height: '100%', borderRadius: '37px', overflow: 'hidden', isolation: 'isolate' }}><PhoneApp framed /></Box>
    </Box>
  )

  return wide ? (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: 'minmax(260px, 320px) 400px minmax(280px, 330px)', justifyContent: 'center', alignItems: 'start', columnGap: 'clamp(40px, 6vw, 96px)', px: 4, py: 3 }}>
      <Stack spacing={4} sx={{ pt: 3 }}><Intro /><Controls /><About /></Stack>
      {phone}
      <Box sx={{ pt: 4 }}><Business /></Box>
    </Box>
  ) : (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 5, px: 3, py: 3 }}>
      <Stack spacing={4} sx={{ pt: 2, flex: 1, maxWidth: 330, minWidth: 0 }}><Intro /><Controls /><Business /><About /></Stack>
      {phone}
    </Box>
  )
}
