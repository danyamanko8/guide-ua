import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#0B6B62', dark: '#084F49', light: '#D5ECE7', contrastText: '#fff' },
        secondary: { main: '#B4541A', light: '#FBE7D8', contrastText: '#fff' },
        error: { main: '#B3261E', light: '#FBE3E0' },
        background: { default: '#E6EDEA', paper: '#FFFFFF' },
        text: { primary: '#12211E', secondary: '#53645F' },
        divider: '#DCE5E2',
      },
    },
    dark: {
      palette: {
        primary: { main: '#6AD3C3', dark: '#9BE5DA', light: '#17403A', contrastText: '#06201C' },
        secondary: { main: '#F0A470', light: '#46291A', contrastText: '#2A1407' },
        error: { main: '#FF9A90', light: '#4D201C', contrastText: '#3A0A06' },
        background: { default: '#0A1210', paper: '#131E1B' },
        text: { primary: '#E4EFEB', secondary: '#9DB1AB' },
        divider: '#25342F',
      },
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Onest Variable", system-ui, sans-serif',
    h1: { fontFamily: '"Geologica Variable", sans-serif', fontWeight: 650, fontSize: '2.35rem', lineHeight: 1.08, letterSpacing: '-0.025em' },
    h5: { fontFamily: '"Geologica Variable", sans-serif', fontWeight: 620, fontSize: '1.3rem', lineHeight: 1.2, letterSpacing: '-0.015em' },
    h6: { fontFamily: '"Geologica Variable", sans-serif', fontWeight: 600, fontSize: '1.02rem', lineHeight: 1.25, letterSpacing: '-0.01em' },
    subtitle2: { fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.35 },
    body1: { fontSize: '0.95rem', lineHeight: 1.5 },
    body2: { fontSize: '0.86rem', lineHeight: 1.45 },
    caption: { fontSize: '0.77rem', lineHeight: 1.4 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 12, whiteSpace: 'nowrap' }, sizeLarge: { padding: '11px 20px', fontSize: '0.95rem' } },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 550 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiBottomNavigationAction: { styleOverrides: { root: { minWidth: 0, padding: '6px 2px' }, label: { fontSize: '0.72rem', fontWeight: 550, '&.Mui-selected': { fontSize: '0.72rem' } } } },
  },
})
