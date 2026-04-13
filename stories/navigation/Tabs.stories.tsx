import type { Meta, StoryObj } from '@storybook/react'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import HomeIcon from '@mui/icons-material/Home'
import PersonIcon from '@mui/icons-material/Person'
import SettingsIcon from '@mui/icons-material/Settings'
import FavoriteIcon from '@mui/icons-material/Favorite'

const meta: Meta<typeof Tabs> = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    textColor: { control: 'select', options: ['primary', 'secondary', 'inherit'] },
    indicatorColor: { control: 'select', options: ['primary', 'secondary'] },
    variant: { control: 'select', options: ['standard', 'fullWidth', 'scrollable'] },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
  },
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {
  render: () => (
    <Paper sx={{ p: 2 }}>
      <Tabs defaultValue={0} value={0}>
        <Tab label="Home" />
        <Tab label="Profile" />
        <Tab label="Settings" />
      </Tabs>
    </Paper>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Paper sx={{ p: 2 }}>
      <Tabs value={0}>
        <Tab icon={<HomeIcon />} label="Home" iconPosition="start" />
        <Tab icon={<PersonIcon />} label="Profile" iconPosition="start" />
        <Tab icon={<SettingsIcon />} label="Settings" iconPosition="start" />
        <Tab icon={<FavoriteIcon />} label="Favorites" iconPosition="start" />
      </Tabs>
    </Paper>
  ),
}

export const IconOnly: Story = {
  render: () => (
    <Paper sx={{ p: 2 }}>
      <Tabs value={1}>
        <Tab icon={<HomeIcon />} />
        <Tab icon={<PersonIcon />} />
        <Tab icon={<SettingsIcon />} />
        <Tab icon={<FavoriteIcon />} />
      </Tabs>
    </Paper>
  ),
}

export const FullWidth: Story = {
  render: () => (
    <Paper>
      <Tabs value={0} variant="fullWidth">
        <Tab label="Home" />
        <Tab label="Profile" />
        <Tab label="Settings" />
      </Tabs>
    </Paper>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Box sx={{ display: 'flex', height: 200 }}>
      <Tabs orientation="vertical" value={0} sx={{ borderRight: 1, borderColor: 'divider' }}>
        <Tab label="Home" />
        <Tab label="Profile" />
        <Tab label="Settings" />
      </Tabs>
      <Box sx={{ p: 2, flexGrow: 1 }}>Tab Panel Content</Box>
    </Box>
  ),
}
