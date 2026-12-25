import '@fontsource-variable/geologica/wght.css'
import '@fontsource-variable/onest/wght.css'
import './index.css'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme'
import { StoreProvider } from './store'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme} defaultMode="light">
    <CssBaseline />
    <StoreProvider><App /></StoreProvider>
  </ThemeProvider>,
)
