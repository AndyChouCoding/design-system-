import type { Meta, StoryObj } from '@storybook/react'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'
import InputAdornment from '@mui/material/InputAdornment'
import SearchIcon from '@mui/icons-material/Search'
import EmailIcon from '@mui/icons-material/Email'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import IconButton from '@mui/material/IconButton'

const meta: Meta<typeof TextField> = {
  title: 'Inputs/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['outlined', 'filled', 'standard'] },
    size: { control: 'select', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    multiline: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof TextField>

export const Playground: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    variant: 'outlined',
    size: 'small',
  },
}

export const Variants: Story = {
  render: () => (
    <Stack spacing={3}>
      <TextField label="Outlined" variant="outlined" size="small" />
      <TextField label="Filled" variant="filled" size="small" />
      <TextField label="Standard" variant="standard" size="small" />
    </Stack>
  ),
}

export const States: Story = {
  render: () => (
    <Stack spacing={3}>
      <TextField label="Default" size="small" />
      <TextField label="With Value" size="small" defaultValue="Hello World" />
      <TextField label="Disabled" size="small" disabled defaultValue="Disabled" />
      <TextField label="Read Only" size="small" defaultValue="Read Only" InputProps={{ readOnly: true }} />
      <TextField label="Error" size="small" error helperText="This field has an error" />
      <TextField label="Helper Text" size="small" helperText="Some helpful hint" />
    </Stack>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Stack spacing={3}>
      <TextField
        label="Search"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        label="Email"
        size="small"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <EmailIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        label="Password"
        type="password"
        size="small"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton size="small">
                <Visibility fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Stack>
  ),
}

export const Multiline: Story = {
  render: () => (
    <Stack spacing={3}>
      <TextField label="Multiline" multiline rows={4} size="small" fullWidth />
      <TextField label="Multiline Auto" multiline maxRows={4} size="small" fullWidth placeholder="Auto grows..." />
    </Stack>
  ),
}
