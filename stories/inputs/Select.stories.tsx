import type { Meta, StoryObj } from '@storybook/react'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import FormHelperText from '@mui/material/FormHelperText'
import Stack from '@mui/material/Stack'

const meta: Meta<typeof Select> = {
  title: 'Inputs/Select',
  component: Select,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Select>

const options = ['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry']

export const Default: Story = {
  render: () => (
    <FormControl size="small" sx={{ minWidth: 200 }}>
      <InputLabel>Fruit</InputLabel>
      <Select label="Fruit" defaultValue="Apple">
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>{opt}</MenuItem>
        ))}
      </Select>
    </FormControl>
  ),
}

export const Variants: Story = {
  render: () => (
    <Stack spacing={3}>
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Outlined</InputLabel>
        <Select label="Outlined" defaultValue="Apple" variant="outlined">
          {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 200 }} variant="filled">
        <InputLabel>Filled</InputLabel>
        <Select label="Filled" defaultValue="Apple" variant="filled">
          {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 200 }} variant="standard">
        <InputLabel>Standard</InputLabel>
        <Select label="Standard" defaultValue="Apple" variant="standard">
          {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
        </Select>
      </FormControl>
    </Stack>
  ),
}

export const WithHelperText: Story = {
  render: () => (
    <FormControl size="small" sx={{ minWidth: 200 }} error>
      <InputLabel>Fruit</InputLabel>
      <Select label="Fruit" defaultValue="">
        {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
      </Select>
      <FormHelperText>Please select a fruit</FormHelperText>
    </FormControl>
  ),
}

export const Disabled: Story = {
  render: () => (
    <FormControl size="small" sx={{ minWidth: 200 }} disabled>
      <InputLabel>Fruit</InputLabel>
      <Select label="Fruit" defaultValue="Apple">
        {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
      </Select>
    </FormControl>
  ),
}

export const Multiple: Story = {
  render: () => (
    <FormControl size="small" sx={{ minWidth: 200 }}>
      <InputLabel>Fruits</InputLabel>
      <Select label="Fruits" multiple defaultValue={['Apple', 'Banana']}>
        {options.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
      </Select>
    </FormControl>
  ),
}
