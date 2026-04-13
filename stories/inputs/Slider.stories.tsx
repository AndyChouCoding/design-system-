import type { Meta, StoryObj } from '@storybook/react'
import Slider from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import VolumeDown from '@mui/icons-material/VolumeDown'
import VolumeUp from '@mui/icons-material/VolumeUp'

const meta: Meta<typeof Slider> = {
  title: 'Inputs/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
  },
}

export default meta
type Story = StoryObj<typeof Slider>

export const Playground: Story = {
  args: { defaultValue: 30 },
  decorators: [(Story) => <Box sx={{ width: 300, p: 2 }}><Story /></Box>],
}

export const Variants: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 300, p: 2 }}>
      <div>
        <Typography gutterBottom>Continuous</Typography>
        <Slider defaultValue={30} />
      </div>
      <div>
        <Typography gutterBottom>Discrete (step=10)</Typography>
        <Slider defaultValue={30} step={10} marks />
      </div>
      <div>
        <Typography gutterBottom>Range</Typography>
        <Slider defaultValue={[20, 70]} />
      </div>
      <div>
        <Typography gutterBottom>Disabled</Typography>
        <Slider defaultValue={30} disabled />
      </div>
    </Stack>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Stack spacing={2} direction="row" alignItems="center" sx={{ width: 300, p: 2 }}>
      <VolumeDown />
      <Slider defaultValue={30} />
      <VolumeUp />
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: 300, p: 2 }}>
      <Slider size="small" defaultValue={30} />
      <Slider size="medium" defaultValue={50} />
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: 300, p: 2 }}>
      <Slider defaultValue={40} color="primary" />
      <Slider defaultValue={60} color="secondary" />
    </Stack>
  ),
}
