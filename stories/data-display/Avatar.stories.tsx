import type { Meta, StoryObj } from '@storybook/react'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import PersonIcon from '@mui/icons-material/Person'
import FolderIcon from '@mui/icons-material/Folder'

const meta: Meta<typeof Avatar> = {
  title: 'Data Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['circular', 'rounded', 'square'] },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Variants: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar>H</Avatar>
      <Avatar variant="rounded">H</Avatar>
      <Avatar variant="square">H</Avatar>
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>S</Avatar>
      <Avatar>M</Avatar>
      <Avatar sx={{ width: 56, height: 56 }}>L</Avatar>
      <Avatar sx={{ width: 72, height: 72, fontSize: '1.5rem' }}>XL</Avatar>
    </Stack>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar><PersonIcon /></Avatar>
      <Avatar variant="rounded"><FolderIcon /></Avatar>
      <Avatar sx={{ bgcolor: 'secondary.main' }}><PersonIcon /></Avatar>
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ bgcolor: 'primary.main' }}>P</Avatar>
      <Avatar sx={{ bgcolor: 'secondary.main' }}>S</Avatar>
      <Avatar sx={{ bgcolor: 'success.main' }}>G</Avatar>
      <Avatar sx={{ bgcolor: 'error.main' }}>E</Avatar>
      <Avatar sx={{ bgcolor: 'warning.main' }}>W</Avatar>
      <Avatar sx={{ bgcolor: 'info.main' }}>I</Avatar>
    </Stack>
  ),
}

export const Group: Story = {
  render: () => (
    <Stack spacing={2}>
      <AvatarGroup max={4}>
        <Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>
        <Avatar sx={{ bgcolor: 'secondary.main' }}>B</Avatar>
        <Avatar sx={{ bgcolor: 'success.main' }}>C</Avatar>
        <Avatar sx={{ bgcolor: 'error.main' }}>D</Avatar>
        <Avatar sx={{ bgcolor: 'warning.main' }}>E</Avatar>
        <Avatar sx={{ bgcolor: 'info.main' }}>F</Avatar>
      </AvatarGroup>
      <AvatarGroup max={4} total={24}>
        <Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>
        <Avatar sx={{ bgcolor: 'secondary.main' }}>B</Avatar>
        <Avatar sx={{ bgcolor: 'success.main' }}>C</Avatar>
      </AvatarGroup>
    </Stack>
  ),
}

export const WithChip: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Chip avatar={<Avatar>M</Avatar>} label="Avatar Chip" />
      <Chip avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>} label="Colored" color="primary" />
      <Chip avatar={<Avatar><PersonIcon /></Avatar>} label="With Icon" />
    </Stack>
  ),
}
