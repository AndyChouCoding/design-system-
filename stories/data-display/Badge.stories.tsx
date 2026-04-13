import type { Meta, StoryObj } from '@storybook/react'
import Badge from '@mui/material/Badge'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import MailIcon from '@mui/icons-material/Mail'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

const meta: Meta<typeof Badge> = {
  title: 'Data Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['default', 'primary', 'secondary', 'success', 'error', 'warning', 'info'] },
    variant: { control: 'select', options: ['standard', 'dot'] },
    badgeContent: { control: 'number' },
    max: { control: 'number' },
    invisible: { control: 'boolean' },
    showZero: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Playground: Story = {
  args: { badgeContent: 4, color: 'primary', children: <MailIcon /> },
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={3}>
      {(['primary','secondary','success','error','warning','info'] as const).map(c => (
        <Badge key={c} badgeContent={5} color={c}>
          <MailIcon />
        </Badge>
      ))}
    </Stack>
  ),
}

export const DotVariant: Story = {
  render: () => (
    <Stack direction="row" spacing={3}>
      <Badge variant="dot" color="primary"><MailIcon /></Badge>
      <Badge variant="dot" color="error"><NotificationsIcon /></Badge>
      <Badge variant="dot" color="success"><ShoppingCartIcon /></Badge>
    </Stack>
  ),
}

export const MaxValue: Story = {
  render: () => (
    <Stack direction="row" spacing={3}>
      <Badge badgeContent={99} color="primary"><MailIcon /></Badge>
      <Badge badgeContent={100} color="primary"><MailIcon /></Badge>
      <Badge badgeContent={1000} max={999} color="primary"><MailIcon /></Badge>
    </Stack>
  ),
}

export const Anchors: Story = {
  render: () => (
    <Stack direction="row" spacing={3}>
      <Badge badgeContent={4} color="primary" anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <MailIcon />
      </Badge>
      <Badge badgeContent={4} color="primary" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <MailIcon />
      </Badge>
      <Badge badgeContent={4} color="primary" anchorOrigin={{ vertical: 'top', horizontal: 'left' }}>
        <MailIcon />
      </Badge>
      <Badge badgeContent={4} color="primary" anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
        <MailIcon />
      </Badge>
    </Stack>
  ),
}
