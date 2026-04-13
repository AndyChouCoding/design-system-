import type { Meta, StoryObj } from '@storybook/react'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'

const meta: Meta<typeof Skeleton> = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['text', 'circular', 'rectangular', 'rounded'] },
    animation: { control: 'select', options: ['pulse', 'wave', false] },
  },
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Variants: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 300 }}>
      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={300} height={80} />
      <Skeleton variant="rounded" width={300} height={80} />
    </Stack>
  ),
}

export const TextBlock: Story = {
  render: () => (
    <Box sx={{ width: 300 }}>
      <Skeleton />
      <Skeleton animation="wave" />
      <Skeleton animation={false} />
    </Box>
  ),
}

export const CardLoading: Story = {
  render: () => (
    <Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={<Skeleton variant="circular" width={40} height={40} />}
        title={<Skeleton variant="text" sx={{ width: '80%' }} />}
        subheader={<Skeleton variant="text" sx={{ width: '60%' }} />}
      />
      <Skeleton variant="rectangular" height={194} />
      <CardContent>
        <Skeleton variant="text" />
        <Skeleton variant="text" />
        <Skeleton variant="text" sx={{ width: '60%' }} />
      </CardContent>
    </Card>
  ),
}

export const Animation: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 300 }}>
      <Typography variant="caption">Pulse (default)</Typography>
      <Skeleton variant="rectangular" height={60} animation="pulse" />
      <Typography variant="caption">Wave</Typography>
      <Skeleton variant="rectangular" height={60} animation="wave" />
      <Typography variant="caption">No animation</Typography>
      <Skeleton variant="rectangular" height={60} animation={false} />
    </Stack>
  ),
}
