import type { Meta, StoryObj } from '@storybook/react'
import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const meta = {
  title: 'Feedback/Progress',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const Circular: Story = {
  render: () => (
    <Stack direction="row" spacing={4} alignItems="center">
      <CircularProgress />
      <CircularProgress color="secondary" />
      <CircularProgress color="success" />
      <CircularProgress color="error" />
      <CircularProgress size={24} />
      <CircularProgress size={64} />
    </Stack>
  ),
}

export const CircularDeterminate: Story = {
  render: () => (
    <Stack direction="row" spacing={3} alignItems="center">
      {[25, 50, 75, 100].map((v) => (
        <Box key={v} sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress variant="determinate" value={v} />
          <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="caption" color="text.secondary">{`${v}%`}</Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  ),
}

export const Linear: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: '100%' }}>
      <LinearProgress />
      <LinearProgress color="secondary" />
      <LinearProgress color="success" />
      <LinearProgress color="error" />
    </Stack>
  ),
}

export const LinearDeterminate: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: '100%' }}>
      {[25, 50, 75, 100].map((v) => (
        <Box key={v}>
          <Typography variant="body2" color="text.secondary" gutterBottom>{v}%</Typography>
          <LinearProgress variant="determinate" value={v} color="primary" />
        </Box>
      ))}
    </Stack>
  ),
}

export const LinearVariants: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: '100%' }}>
      <Box><Typography variant="caption">Indeterminate</Typography><LinearProgress /></Box>
      <Box><Typography variant="caption">Buffer</Typography><LinearProgress variant="buffer" value={60} valueBuffer={80} /></Box>
      <Box><Typography variant="caption">Query</Typography><LinearProgress variant="query" /></Box>
    </Stack>
  ),
}
