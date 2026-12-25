import AccountBalance from '@mui/icons-material/AccountBalanceRounded'
import Brush from '@mui/icons-material/BrushRounded'
import Castle from '@mui/icons-material/CastleRounded'
import Church from '@mui/icons-material/ChurchRounded'
import HolidayVillage from '@mui/icons-material/HolidayVillageRounded'
import Landscape from '@mui/icons-material/LandscapeRounded'
import LocalCafe from '@mui/icons-material/LocalCafeRounded'
import Palette from '@mui/icons-material/PaletteRounded'
import Terrain from '@mui/icons-material/TerrainRounded'
import Water from '@mui/icons-material/WaterRounded'
import type { SvgIconComponent } from '@mui/icons-material'
import type { SceneName } from '../data'

export const SCENE_ICON: Partial<Record<SceneName, SvgIconComponent>> = {
  castle: Castle, townhall: AccountBalance, canyon: Landscape, oldtown: HolidayVillage, cafe: LocalCafe,
  artvillage: Palette, painted: Brush, bakota: Water, monastery: Church, mountain: Terrain,
}

export const Logo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
    <rect width="40" height="40" rx="11" fill="#0B6B62" />
    <path d="M7 27c5 0 5-5 10-5s5 5 10 5 4-2 6-3v9H7z" fill="#7FD6C8" />
    <path d="M20 7l5.500 13L20 17.400 14.500 20z" fill="#fff" />
  </svg>
)
