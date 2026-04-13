import type { Meta, StoryObj } from '@storybook/react'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListSubheader from '@mui/material/ListSubheader'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import InboxIcon from '@mui/icons-material/Inbox'
import DraftsIcon from '@mui/icons-material/Drafts'
import SendIcon from '@mui/icons-material/Send'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import WorkIcon from '@mui/icons-material/Work'
import BeachAccessIcon from '@mui/icons-material/BeachAccess'

const meta: Meta<typeof List> = {
  title: 'Data Display/List',
  component: List,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof List>

export const Basic: Story = {
  render: () => (
    <Paper sx={{ maxWidth: 360 }}>
      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon><InboxIcon /></ListItemIcon>
            <ListItemText primary="Inbox" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon><DraftsIcon /></ListItemIcon>
            <ListItemText primary="Drafts" />
          </ListItemButton>
        </ListItem>
        <Divider />
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon><SendIcon /></ListItemIcon>
            <ListItemText primary="Sent" secondary="Last sent 3 days ago" />
          </ListItemButton>
        </ListItem>
      </List>
    </Paper>
  ),
}

export const WithAvatar: Story = {
  render: () => (
    <Paper sx={{ maxWidth: 360 }}>
      <List>
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'primary.main' }}><WorkIcon /></Avatar>
          </ListItemAvatar>
          <ListItemText primary="Work" secondary="Jan 7, 2024" />
        </ListItem>
        <Divider variant="inset" component="li" />
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: 'secondary.main' }}><BeachAccessIcon /></Avatar>
          </ListItemAvatar>
          <ListItemText primary="Vacation" secondary="Jul 20, 2024" />
        </ListItem>
      </List>
    </Paper>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Paper sx={{ maxWidth: 360 }}>
      <List>
        {['Item One', 'Item Two', 'Item Three'].map((text) => (
          <ListItem
            key={text}
            secondaryAction={
              <>
                <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                <IconButton size="small" color="error"><DeleteIcon fontSize="small" /></IconButton>
              </>
            }
          >
            <ListItemText primary={text} secondary="Secondary text" />
          </ListItem>
        ))}
      </List>
    </Paper>
  ),
}

export const WithSubheader: Story = {
  render: () => (
    <Paper sx={{ maxWidth: 360 }}>
      <List subheader={<ListSubheader>Recent</ListSubheader>}>
        <ListItem disablePadding>
          <ListItemButton><ListItemText primary="Email" /></ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton><ListItemText primary="Notifications" /></ListItemButton>
        </ListItem>
      </List>
      <List subheader={<ListSubheader>Archived</ListSubheader>}>
        <ListItem disablePadding>
          <ListItemButton><ListItemText primary="Old emails" /></ListItemButton>
        </ListItem>
      </List>
    </Paper>
  ),
}
