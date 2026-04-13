import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import Paper from '@mui/material/Paper'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

const meta: Meta<typeof Stack> = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['row', 'column', 'row-reverse', 'column-reverse'] },
    spacing: { control: 'number' },
    alignItems: { control: 'select', options: ['flex-start', 'center', 'flex-end', 'stretch'] },
    justifyContent: { control: 'select', options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'] },
  },
}

export default meta
type Story = StoryObj<typeof Stack>

const Box = ({ children }: { children: React.ReactNode }) => (
  <Paper sx={{ p: 2, bgcolor: 'primary.light', color: 'white', textAlign: 'center', minWidth: 60 }}>
    <Typography variant="body2">{children}</Typography>
  </Paper>
)

export const Vertical: Story = {
  render: () => (
    <Stack spacing={2}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
}

export const WithDivider: Story = {
  render: () => (
    <Stack divider={<Divider orientation="horizontal" flexItem />} spacing={2}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
}

export const Responsive: Story = {
  render: () => (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2, md: 4 }}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
}
