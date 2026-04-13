import type { Meta, StoryObj } from '@storybook/react'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Avatar from '@mui/material/Avatar'
import FaceIcon from '@mui/icons-material/Face'
import DoneIcon from '@mui/icons-material/Done'

const meta: Meta<typeof Chip> = {
  title: 'Data Display/Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['filled', 'outlined'] },
    color: { control: 'select', options: ['default', 'primary', 'secondary', 'success', 'error', 'warning', 'info'] },
    size: { control: 'select', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
    clickable: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Chip>

export const Playground: Story = {
  args: { label: 'Chip', color: 'primary' },
}

export const Variants: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <Chip label="Filled" color="primary" />
      <Chip label="Outlined" color="primary" variant="outlined" />
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {(['default','primary','secondary','success','error','warning','info'] as const).map(c => (
          <Chip key={c} label={c} color={c} />
        ))}
      </Stack>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {(['default','primary','secondary','success','error','warning','info'] as const).map(c => (
          <Chip key={c} label={c} color={c} variant="outlined" />
        ))}
      </Stack>
    </Stack>
  ),
}

export const WithAvatar: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <Chip avatar={<Avatar>M</Avatar>} label="With Avatar" />
      <Chip avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>} label="Colored" color="primary" />
    </Stack>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <Chip icon={<FaceIcon />} label="With Icon" />
      <Chip icon={<FaceIcon />} label="Primary" color="primary" />
      <Chip deleteIcon={<DoneIcon />} label="Custom Delete" onDelete={() => {}} color="success" />
    </Stack>
  ),
}

export const Deletable: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <Chip label="Default" onDelete={() => {}} />
      <Chip label="Primary" color="primary" onDelete={() => {}} />
      <Chip label="Outlined" variant="outlined" onDelete={() => {}} />
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={1} alignItems="center">
      <Chip label="Small" size="small" color="primary" />
      <Chip label="Medium" size="medium" color="primary" />
    </Stack>
  ),
}
