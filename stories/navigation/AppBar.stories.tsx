import type { Meta, StoryObj } from '@storybook/react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Badge from '@mui/material/Badge'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsIcon from '@mui/icons-material/Notifications'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import SearchIcon from '@mui/icons-material/Search'

const meta: Meta<typeof AppBar> = {
  title: 'Navigation/AppBar',
  component: AppBar,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['default', 'primary', 'secondary', 'transparent', 'inherit'] },
    position: { control: 'select', options: ['fixed', 'absolute', 'sticky', 'static', 'relative'] },
    elevation: { control: 'number' },
  },
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj<typeof AppBar>

export const Basic: Story = {
  render: () => (
    <AppBar position="static">
      <Toolbar>
        <IconButton color="inherit" edge="start" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          My App
        </Typography>
        <Button color="inherit">Login</Button>
      </Toolbar>
    </AppBar>
  ),
}

export const WithActions: Story = {
  render: () => (
    <AppBar position="static">
      <Toolbar>
        <IconButton color="inherit" edge="start" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Design System
        </Typography>
        <IconButton color="inherit">
          <SearchIcon />
        </IconButton>
        <IconButton color="inherit">
          <Badge badgeContent={4} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <IconButton color="inherit" edge="end">
          <AccountCircleIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  ),
}

export const Colors: Story = {
  render: () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {(['primary', 'secondary', 'default'] as const).map((color) => (
        <AppBar key={color} position="static" color={color}>
          <Toolbar>
            <Typography variant="h6">AppBar — {color}</Typography>
          </Toolbar>
        </AppBar>
      ))}
    </Box>
  ),
}
