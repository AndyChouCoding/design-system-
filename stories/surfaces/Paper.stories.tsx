import type { Meta, StoryObj } from '@storybook/react'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

const meta: Meta<typeof Paper> = {
  title: 'Surfaces/Paper',
  component: Paper,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['elevation', 'outlined'] },
    elevation: { control: 'number', min: 0, max: 24 },
  },
}

export default meta
type Story = StoryObj<typeof Paper>

export const Elevations: Story = {
  render: () => (
    <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
      {[0, 1, 2, 3, 4, 6, 8, 12, 16, 24].map((e) => (
        <Paper key={e} elevation={e} sx={{ p: 2, width: 80, textAlign: 'center' }}>
          <Typography variant="caption">elev={e}</Typography>
        </Paper>
      ))}
    </Stack>
  ),
}

export const Variants: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Paper elevation={2} sx={{ p: 3, width: 200 }}>
        <Typography variant="subtitle2" gutterBottom>Elevation</Typography>
        <Typography variant="body2" color="text.secondary">Uses box-shadow for depth</Typography>
      </Paper>
      <Paper variant="outlined" sx={{ p: 3, width: 200 }}>
        <Typography variant="subtitle2" gutterBottom>Outlined</Typography>
        <Typography variant="body2" color="text.secondary">Uses border instead of shadow</Typography>
      </Paper>
    </Stack>
  ),
}

export const Shapes: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Paper sx={{ p: 3, borderRadius: 0, width: 120, textAlign: 'center' }}>
        <Typography variant="body2">Square</Typography>
      </Paper>
      <Paper sx={{ p: 3, borderRadius: 1, width: 120, textAlign: 'center' }}>
        <Typography variant="body2">Rounded sm</Typography>
      </Paper>
      <Paper sx={{ p: 3, borderRadius: 3, width: 120, textAlign: 'center' }}>
        <Typography variant="body2">Rounded lg</Typography>
      </Paper>
      <Paper sx={{ p: 3, borderRadius: '50px', width: 120, textAlign: 'center' }}>
        <Typography variant="body2">Pill</Typography>
      </Paper>
    </Stack>
  ),
}
