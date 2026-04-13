import type { Meta, StoryObj } from '@storybook/react'
import Pagination from '@mui/material/Pagination'
import Stack from '@mui/material/Stack'

const meta: Meta<typeof Pagination> = {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  argTypes: {
    count: { control: 'number' },
    color: { control: 'select', options: ['standard', 'primary', 'secondary'] },
    variant: { control: 'select', options: ['text', 'outlined'] },
    shape: { control: 'select', options: ['circular', 'rounded'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Pagination>

export const Playground: Story = {
  args: { count: 10, color: 'primary' },
}

export const Variants: Story = {
  render: () => (
    <Stack spacing={2}>
      <Pagination count={10} variant="text" color="primary" />
      <Pagination count={10} variant="outlined" color="primary" />
      <Pagination count={10} variant="outlined" shape="rounded" color="primary" />
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack spacing={2}>
      <Pagination count={10} color="primary" />
      <Pagination count={10} color="secondary" />
      <Pagination count={10} variant="outlined" color="primary" />
      <Pagination count={10} variant="outlined" color="secondary" />
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack spacing={2}>
      <Pagination count={10} size="small" color="primary" />
      <Pagination count={10} size="medium" color="primary" />
      <Pagination count={10} size="large" color="primary" />
    </Stack>
  ),
}

export const Disabled: Story = {
  render: () => <Pagination count={10} disabled color="primary" />,
}
