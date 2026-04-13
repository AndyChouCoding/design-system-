import type { Meta, StoryObj } from '@storybook/react'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

const meta: Meta<typeof Grid> = {
  title: 'Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Grid>

const Item = ({ children }: { children: React.ReactNode }) => (
  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
    <Typography variant="body2">{children}</Typography>
  </Paper>
)

export const BasicGrid: Story = {
  render: () => (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={8}><Item>size=8</Item></Grid>
        <Grid size={4}><Item>size=4</Item></Grid>
        <Grid size={4}><Item>size=4</Item></Grid>
        <Grid size={8}><Item>size=8</Item></Grid>
      </Grid>
    </Box>
  ),
}

export const TwelveColumns: Story = {
  render: () => (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {[12, 6, 6, 4, 4, 4, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2].map((size, i) => (
          <Grid key={i} size={size as 1|2|3|4|5|6|7|8|9|10|11|12}>
            <Item>size={size}</Item>
          </Grid>
        ))}
      </Grid>
    </Box>
  ),
}

export const Responsive: Story = {
  render: () => (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={{ xs: 1, md: 2 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Item>xs=12 sm=6 md=4</Item></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Item>xs=12 sm=6 md=4</Item></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Item>xs=12 sm=6 md=4</Item></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Item>xs=12 sm=6 md=4</Item></Grid>
      </Grid>
    </Box>
  ),
}

export const Spacing: Story = {
  render: () => (
    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
      {[1, 2, 4, 8].map((spacing) => (
        <Box key={spacing}>
          <Typography variant="caption" sx={{ mb: 1, display: 'block' }}>spacing={spacing}</Typography>
          <Grid container spacing={spacing}>
            <Grid size={4}><Item>A</Item></Grid>
            <Grid size={4}><Item>B</Item></Grid>
            <Grid size={4}><Item>C</Item></Grid>
          </Grid>
        </Box>
      ))}
    </Box>
  ),
}
