import type { Meta, StoryObj } from '@storybook/react'
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'

const meta: Meta<typeof Autocomplete> = {
  title: 'Inputs/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Autocomplete>

const fruits = ['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry', 'Fig', 'Grape', 'Honeydew']
const countries = [
  { label: 'Taiwan', code: 'TW' },
  { label: 'Japan', code: 'JP' },
  { label: 'Korea', code: 'KR' },
  { label: 'USA', code: 'US' },
  { label: 'UK', code: 'GB' },
]

export const Default: Story = {
  render: () => (
    <Autocomplete
      options={fruits}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Fruit" size="small" />}
    />
  ),
}

export const WithObjects: Story = {
  render: () => (
    <Autocomplete
      options={countries}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Country" size="small" />}
    />
  ),
}

export const Multiple: Story = {
  render: () => (
    <Autocomplete
      multiple
      options={fruits}
      defaultValue={['Apple', 'Banana']}
      sx={{ width: 400 }}
      renderInput={(params) => <TextField {...params} label="Fruits" size="small" />}
    />
  ),
}

export const FreeSolo: Story = {
  render: () => (
    <Autocomplete
      freeSolo
      options={fruits}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Free Solo" size="small" />}
    />
  ),
}

export const Disabled: Story = {
  render: () => (
    <Autocomplete
      disabled
      options={fruits}
      defaultValue="Apple"
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Disabled" size="small" />}
    />
  ),
}

export const Grouped: Story = {
  render: () => {
    const options = [
      { label: 'Apple', category: 'Fruit' },
      { label: 'Banana', category: 'Fruit' },
      { label: 'Carrot', category: 'Vegetable' },
      { label: 'Daikon', category: 'Vegetable' },
      { label: 'Elderflower', category: 'Herb' },
    ]
    return (
      <Autocomplete
        options={options.sort((a, b) => a.category.localeCompare(b.category))}
        groupBy={(option) => option.category}
        getOptionLabel={(option) => option.label}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Grouped" size="small" />}
      />
    )
  },
}
