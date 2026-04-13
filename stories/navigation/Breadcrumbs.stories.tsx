import type { Meta, StoryObj } from '@storybook/react'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import HomeIcon from '@mui/icons-material/Home'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Breadcrumbs>

export const Default: Story = {
  render: () => (
    <Breadcrumbs>
      <Link underline="hover" color="inherit" href="#">Home</Link>
      <Link underline="hover" color="inherit" href="#">Category</Link>
      <Typography color="text.primary">Current Page</Typography>
    </Breadcrumbs>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Breadcrumbs>
      <Link underline="hover" color="inherit" href="#" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <HomeIcon fontSize="small" />Home
      </Link>
      <Link underline="hover" color="inherit" href="#">Products</Link>
      <Typography color="text.primary">Detail</Typography>
    </Breadcrumbs>
  ),
}

export const CustomSeparator: Story = {
  render: () => (
    <Stack spacing={2}>
      <Breadcrumbs separator="›">
        <Link underline="hover" color="inherit" href="#">Home</Link>
        <Link underline="hover" color="inherit" href="#">Products</Link>
        <Typography color="text.primary">Detail</Typography>
      </Breadcrumbs>
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
        <Link underline="hover" color="inherit" href="#">Home</Link>
        <Link underline="hover" color="inherit" href="#">Products</Link>
        <Typography color="text.primary">Detail</Typography>
      </Breadcrumbs>
    </Stack>
  ),
}

export const Collapsed: Story = {
  render: () => (
    <Breadcrumbs maxItems={2}>
      <Link underline="hover" color="inherit" href="#">Home</Link>
      <Link underline="hover" color="inherit" href="#">Level 1</Link>
      <Link underline="hover" color="inherit" href="#">Level 2</Link>
      <Link underline="hover" color="inherit" href="#">Level 3</Link>
      <Typography color="text.primary">Current</Typography>
    </Breadcrumbs>
  ),
}
