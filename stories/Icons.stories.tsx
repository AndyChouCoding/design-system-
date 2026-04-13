import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import Paper from '@mui/material/Paper'

// Common MUI Icons showcase
import HomeIcon from '@mui/icons-material/Home'
import PersonIcon from '@mui/icons-material/Person'
import SettingsIcon from '@mui/icons-material/Settings'
import SearchIcon from '@mui/icons-material/Search'
import NotificationsIcon from '@mui/icons-material/Notifications'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import CloseIcon from '@mui/icons-material/Close'
import CheckIcon from '@mui/icons-material/Check'
import SaveIcon from '@mui/icons-material/Save'
import ShareIcon from '@mui/icons-material/Share'
import FavoriteIcon from '@mui/icons-material/Favorite'
import StarIcon from '@mui/icons-material/Star'
import DownloadIcon from '@mui/icons-material/Download'
import UploadIcon from '@mui/icons-material/Upload'
import RefreshIcon from '@mui/icons-material/Refresh'
import FilterListIcon from '@mui/icons-material/FilterList'
import SortIcon from '@mui/icons-material/Sort'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardIcon from '@mui/icons-material/Dashboard'
import AnalyticsIcon from '@mui/icons-material/Analytics'
import FolderIcon from '@mui/icons-material/Folder'
import ImageIcon from '@mui/icons-material/Image'
import AttachFileIcon from '@mui/icons-material/AttachFile'
import LockIcon from '@mui/icons-material/Lock'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import InfoIcon from '@mui/icons-material/Info'
import WarningIcon from '@mui/icons-material/Warning'
import ErrorIcon from '@mui/icons-material/Error'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import HelpIcon from '@mui/icons-material/Help'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import LinkIcon from '@mui/icons-material/Link'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { SvgIconComponent } from '@mui/icons-material'

const meta = {
  title: 'Design System/Icons',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

interface IconItem { name: string; Icon: SvgIconComponent }

const iconGroups: { category: string; icons: IconItem[] }[] = [
  {
    category: 'Navigation & Layout',
    icons: [
      { name: 'Home', Icon: HomeIcon },
      { name: 'Dashboard', Icon: DashboardIcon },
      { name: 'Menu', Icon: MenuIcon },
      { name: 'ArrowBack', Icon: ArrowBackIcon },
      { name: 'ArrowForward', Icon: ArrowForwardIcon },
      { name: 'MoreVert', Icon: MoreVertIcon },
    ],
  },
  {
    category: 'Actions',
    icons: [
      { name: 'Add', Icon: AddIcon },
      { name: 'Edit', Icon: EditIcon },
      { name: 'Delete', Icon: DeleteIcon },
      { name: 'Save', Icon: SaveIcon },
      { name: 'Close', Icon: CloseIcon },
      { name: 'Check', Icon: CheckIcon },
      { name: 'Refresh', Icon: RefreshIcon },
      { name: 'Download', Icon: DownloadIcon },
      { name: 'Upload', Icon: UploadIcon },
      { name: 'Share', Icon: ShareIcon },
      { name: 'Search', Icon: SearchIcon },
      { name: 'FilterList', Icon: FilterListIcon },
      { name: 'Sort', Icon: SortIcon },
      { name: 'ContentCopy', Icon: ContentCopyIcon },
    ],
  },
  {
    category: 'Communication',
    icons: [
      { name: 'Email', Icon: EmailIcon },
      { name: 'Phone', Icon: PhoneIcon },
      { name: 'Notifications', Icon: NotificationsIcon },
      { name: 'Link', Icon: LinkIcon },
      { name: 'OpenInNew', Icon: OpenInNewIcon },
      { name: 'AttachFile', Icon: AttachFileIcon },
    ],
  },
  {
    category: 'User & Security',
    icons: [
      { name: 'Person', Icon: PersonIcon },
      { name: 'Settings', Icon: SettingsIcon },
      { name: 'Lock', Icon: LockIcon },
      { name: 'Visibility', Icon: VisibilityIcon },
      { name: 'VisibilityOff', Icon: VisibilityOffIcon },
    ],
  },
  {
    category: 'Status & Feedback',
    icons: [
      { name: 'Info', Icon: InfoIcon },
      { name: 'Warning', Icon: WarningIcon },
      { name: 'Error', Icon: ErrorIcon },
      { name: 'CheckCircle', Icon: CheckCircleIcon },
      { name: 'Help', Icon: HelpIcon },
      { name: 'Favorite', Icon: FavoriteIcon },
      { name: 'Star', Icon: StarIcon },
    ],
  },
  {
    category: 'Content',
    icons: [
      { name: 'Folder', Icon: FolderIcon },
      { name: 'Image', Icon: ImageIcon },
      { name: 'Analytics', Icon: AnalyticsIcon },
      { name: 'CalendarToday', Icon: CalendarTodayIcon },
      { name: 'AccessTime', Icon: AccessTimeIcon },
      { name: 'LocationOn', Icon: LocationOnIcon },
    ],
  },
]

const IconTile = ({ name, Icon }: IconItem) => (
  <Tooltip title={name} placement="top">
    <Paper variant="outlined" sx={{ p: 1.5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5, cursor: 'default', width: 80, '&:hover': { bgcolor: 'action.hover' } }}>
      <Icon />
      <Typography variant="caption" align="center" noWrap sx={{ width: '100%', fontSize: '0.6rem' }}>{name}</Typography>
    </Paper>
  </Tooltip>
)

export const AllIcons: Story = {
  render: () => (
    <Stack spacing={4}>
      {iconGroups.map(({ category, icons }) => (
        <Box key={category}>
          <Typography variant="h6" gutterBottom>{category}</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {icons.map((icon) => <IconTile key={icon.name} {...icon} />)}
          </Box>
        </Box>
      ))}
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={3} alignItems="center">
      {(['small', 'inherit', 'medium', 'large'] as const).map((size) => (
        <Stack key={size} alignItems="center" spacing={1}>
          <HomeIcon fontSize={size} color="primary" />
          <Typography variant="caption">{size}</Typography>
        </Stack>
      ))}
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      {(['primary','secondary','success','error','warning','info','disabled'] as const).map((color) => (
        <Stack key={color} alignItems="center" spacing={1}>
          <StarIcon color={color} />
          <Typography variant="caption">{color}</Typography>
        </Stack>
      ))}
    </Stack>
  ),
}
