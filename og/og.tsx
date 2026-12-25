import '@fontsource-variable/geologica/wght.css'
import '@fontsource-variable/onest/wght.css'
import '../src/index.css'
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import Box from '@mui/material/Box'
import CssBaseline from '@mui/material/CssBaseline'
import Typography from '@mui/material/Typography'
import { ThemeProvider } from '@mui/material/styles'
import { PhoneApp } from '../src/components/PhoneApp'
import { Scene } from '../src/components/Scene'
import { StoreProvider, useStore } from '../src/store'
import { theme } from '../src/theme'

function Preview() {
  const { patch } = useStore()
  useEffect(() => patch({ selected: 1, nav: 1 }), [patch])
  return (
    <Box sx={{ position: 'relative', width: 1200, height: 630, overflow: 'hidden', bgcolor: '#0B6B62' }}>
      <Box sx={{ position: 'absolute', left: 640, right: 0, top: 0, bottom: 0 }}><Scene name="bakota" /></Box>
      <Box sx={{ position: 'absolute', left: 72, top: 0, bottom: 0, width: 540, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff' }}>
        <Typography component="h1" sx={{ fontFamily: 'Geologica Variable', fontWeight: 700, fontSize: 104, lineHeight: 1, letterSpacing: '-.03em' }}>Guide UA</Typography>
        <Typography sx={{ fontFamily: 'Onest Variable', fontWeight: 500, fontSize: 38, lineHeight: 1.28, mt: 3.5 }}>Мобільний гід Поділлям<br />від Кам’янця до Бакоти</Typography>
        <Typography sx={{ fontFamily: 'Onest Variable', fontSize: 27, lineHeight: 1.4, mt: 3, color: '#B9E4DB' }}>Карти без мережі, аудіогід, укриття</Typography>
      </Box>
      <Box sx={{ position: 'absolute', left: 722, top: 48, width: 396, height: 760, borderRadius: '46px', bgcolor: '#0C1513', p: '9px', boxShadow: '0 30px 60px -20px rgba(8,40,35,.55)' }}>
        <Box sx={{ height: '100%', borderRadius: '37px', overflow: 'hidden', isolation: 'isolate' }}><PhoneApp framed /></Box>
      </Box>
    </Box>
  )
}

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme} defaultMode="light"><CssBaseline /><StoreProvider><Preview /></StoreProvider></ThemeProvider>,
)
