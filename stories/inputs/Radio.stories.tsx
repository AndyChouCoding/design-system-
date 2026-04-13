import type { Meta, StoryObj } from '@storybook/react'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import Stack from '@mui/material/Stack'

const meta: Meta<typeof RadioGroup> = {
  title: 'Inputs/Radio',
  component: RadioGroup,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof RadioGroup>

export const Default: Story = {
  render: () => (
    <FormControl>
      <FormLabel>Gender</FormLabel>
      <RadioGroup defaultValue="female">
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
        <FormControlLabel value="disabled" control={<Radio disabled />} label="Disabled" />
      </RadioGroup>
    </FormControl>
  ),
}

export const Row: Story = {
  render: () => (
    <FormControl>
      <FormLabel>Horizontal Layout</FormLabel>
      <RadioGroup row defaultValue="a">
        <FormControlLabel value="a" control={<Radio />} label="Option A" />
        <FormControlLabel value="b" control={<Radio />} label="Option B" />
        <FormControlLabel value="c" control={<Radio />} label="Option C" />
      </RadioGroup>
    </FormControl>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <Radio defaultChecked color="primary" />
      <Radio defaultChecked color="secondary" />
      <Radio defaultChecked color="success" />
      <Radio defaultChecked color="error" />
      <Radio defaultChecked color="warning" />
      <Radio defaultChecked color="info" />
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={1} alignItems="center">
      <Radio defaultChecked size="small" />
      <Radio defaultChecked size="medium" />
    </Stack>
  ),
}
