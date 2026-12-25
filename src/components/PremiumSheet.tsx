import type { RefObject } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Typography from '@mui/material/Typography'
import { useStore } from '../store'

const ROWS = [['Маршрут', '3 зупинки', '6 зупинок'], ['Аудіогіди', '2 записи', 'Усі, з ексклюзивами'], ['Офлайн', 'Базовий', 'Повний доступ']]

export function PremiumSheet({ container }: { container: RefObject<HTMLDivElement | null> }) {
  const { s, patch, setPremium } = useStore()
  const cell = { py: 1.1, px: 1, textAlign: 'left', borderBottom: 1, borderColor: 'divider', fontSize: '0.84rem', lineHeight: 1.3 } as const
  return (
    <Drawer anchor="bottom" open={s.premiumOpen} onClose={() => patch({ premiumOpen: false })} container={() => container.current}
      sx={{ position: 'absolute' }}
      slotProps={{ root: { disableScrollLock: true }, backdrop: { sx: { position: 'absolute' } }, paper: { 'aria-label': 'Guide UA Premium', sx: { position: 'absolute', borderRadius: '24px 24px 0 0', p: 2.5, pb: 3 } } }}>
      <Typography variant="h5" component="h2">Guide UA Premium</Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5, mb: 1.5 }}>Карти, укриття й базові маршрути лишаються безкоштовними.</Typography>
      <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', mb: 2.5 }}>
        <thead><tr><Box component="td" sx={cell} /><Box component="th" sx={{ ...cell, fontWeight: 550, color: 'text.secondary' }}>Без підписки</Box><Box component="th" sx={{ ...cell, fontWeight: 650, color: 'primary.main' }}>Premium</Box></tr></thead>
        <tbody>{ROWS.map(([a, b, c]) => <tr key={a}><Box component="th" scope="row" sx={{ ...cell, pl: 0, fontWeight: 600 }}>{a}</Box><Box component="td" sx={{ ...cell, color: 'text.secondary' }}>{b}</Box><Box component="td" sx={cell}>{c}</Box></tr>)}</tbody>
      </Box>
      {s.premium
        ? <Button size="large" variant="outlined" onClick={() => setPremium(false, 'Premium вимкнено')}>Вимкнути Premium</Button>
        : <>
          <Button size="large" variant="contained" onClick={() => setPremium(true, 'Premium увімкнено')}>Спробувати в демо</Button>
          <Button size="large" sx={{ mt: 1 }} onClick={() => setPremium(true, 'Код готелю прийнято: Premium на 7 днів')}>Маю код від готелю</Button>
        </>}
    </Drawer>
  )
}
