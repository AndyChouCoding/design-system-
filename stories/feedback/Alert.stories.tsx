import type { Meta, StoryObj } from '@storybook/react'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Stack from '@mui/material/Stack'

const meta: Meta<typeof Alert> = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    severity: { control: 'select', options: ['success', 'info', 'warning', 'error'] },
    variant: { control: 'select', options: ['standard', 'filled', 'outlined'] },
  },
}

export default meta
type Story = StoryObj<typeof Alert>

export const Playground: Story = {
  args: { severity: 'success', children: 'This is a success alert!' },
}

export const Severities: Story = {
  render: () => (
    <Stack spacing={2}>
      <Alert severity="success">This is a success alert — check it out!</Alert>
      <Alert severity="info">This is an info alert — check it out!</Alert>
      <Alert severity="warning">This is a warning alert — check it out!</Alert>
      <Alert severity="error">This is an error alert — check it out!</Alert>
    </Stack>
  ),
}

export const Variants: Story = {
  render: () => (
    <Stack spacing={2}>
      <Alert variant="standard" severity="success">Standard Success</Alert>
      <Alert variant="filled" severity="success">Filled Success</Alert>
      <Alert variant="outlined" severity="success">Outlined Success</Alert>
    </Stack>
  ),
}

export const WithTitle: Story = {
  render: () => (
    <Stack spacing={2}>
      <Alert severity="success">
        <AlertTitle>Success</AlertTitle>
        This is a success alert with a title.
      </Alert>
      <Alert severity="error">
        <AlertTitle>Error</AlertTitle>
        Something went wrong. Please try again later.
      </Alert>
    </Stack>
  ),
}

export const Closeable: Story = {
  render: () => (
    <Stack spacing={2}>
      <Alert severity="info" onClose={() => {}}>Closeable info alert</Alert>
      <Alert severity="warning" onClose={() => {}}>
        <AlertTitle>Warning</AlertTitle>
        Closeable warning with title.
      </Alert>
    </Stack>
  ),
}

export const Filled: Story = {
  render: () => (
    <Stack spacing={2}>
      {(['success','info','warning','error'] as const).map(s => (
        <Alert key={s} variant="filled" severity={s}>{s.toUpperCase()} filled alert</Alert>
      ))}
    </Stack>
  ),
}
