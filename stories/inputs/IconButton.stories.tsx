import type { Meta, StoryObj } from '@storybook/react'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ShareIcon from '@mui/icons-material/Share'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import AddIcon from '@mui/icons-material/Add'

const meta: Meta<typeof IconButton> = {
  title: 'Inputs/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['default', 'primary', 'secondary', 'success', 'error', 'warning', 'info'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof IconButton>

export const Playground: Story = {
  args: { color: 'primary', children: <EditIcon /> },
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <IconButton><DeleteIcon /></IconButton>
      <IconButton color="primary"><EditIcon /></IconButton>
      <IconButton color="secondary"><FavoriteIcon /></IconButton>
      <IconButton color="success"><AddIcon /></IconButton>
      <IconButton color="error"><DeleteIcon /></IconButton>
      <IconButton color="warning"><ShareIcon /></IconButton>
      <IconButton color="info"><MoreVertIcon /></IconButton>
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={1} alignItems="center">
      <IconButton color="primary" size="small"><DeleteIcon fontSize="small" /></IconButton>
      <IconButton color="primary" size="medium"><DeleteIcon /></IconButton>
      <IconButton color="primary" size="large"><DeleteIcon fontSize="large" /></IconButton>
    </Stack>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <IconButton disabled><DeleteIcon /></IconButton>
      <IconButton disabled color="primary"><EditIcon /></IconButton>
    </Stack>
  ),
}
