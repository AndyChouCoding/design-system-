import type { Meta, StoryObj } from '@storybook/react'
import Tooltip from '@mui/material/Tooltip'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import InfoIcon from '@mui/icons-material/Info'

const meta: Meta<typeof Tooltip> = {
  title: 'Data Display/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: ['top','top-start','top-end','bottom','bottom-start','bottom-end','left','right'],
    },
    arrow: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Playground: Story = {
  args: { title: 'This is a tooltip', children: <Button variant="contained">Hover Me</Button> },
}

export const Placements: Story = {
  render: () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 6 }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Tooltip title="top-start" placement="top-start"><Button variant="outlined" size="small">top-start</Button></Tooltip>
        <Tooltip title="top" placement="top"><Button variant="outlined" size="small">top</Button></Tooltip>
        <Tooltip title="top-end" placement="top-end"><Button variant="outlined" size="small">top-end</Button></Tooltip>
      </Box>
      <Box sx={{ display: 'flex', gap: 16 }}>
        <Tooltip title="left" placement="left"><Button variant="outlined" size="small">left</Button></Tooltip>
        <Tooltip title="right" placement="right"><Button variant="outlined" size="small">right</Button></Tooltip>
      </Box>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Tooltip title="bottom-start" placement="bottom-start"><Button variant="outlined" size="small">bottom-start</Button></Tooltip>
        <Tooltip title="bottom" placement="bottom"><Button variant="outlined" size="small">bottom</Button></Tooltip>
        <Tooltip title="bottom-end" placement="bottom-end"><Button variant="outlined" size="small">bottom-end</Button></Tooltip>
      </Box>
    </Box>
  ),
}

export const WithArrow: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <Tooltip title="With arrow" arrow><Button variant="contained">Arrow</Button></Tooltip>
      <Tooltip title="No arrow"><Button variant="outlined">No Arrow</Button></Tooltip>
    </Box>
  ),
}

export const OnIcon: Story = {
  render: () => (
    <Tooltip title="More information about this field">
      <IconButton size="small" color="info">
        <InfoIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  ),
}
