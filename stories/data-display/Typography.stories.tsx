import type { Meta, StoryObj } from '@storybook/react'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'

const meta: Meta<typeof Typography> = {
  title: 'Data Display/Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['h1','h2','h3','h4','h5','h6','subtitle1','subtitle2','body1','body2','button','caption','overline'],
    },
    color: { control: 'select', options: ['primary', 'secondary', 'text.primary', 'text.secondary', 'error', 'warning.main', 'success.main'] },
    align: { control: 'select', options: ['left', 'center', 'right', 'justify'] },
    gutterBottom: { control: 'boolean' },
    noWrap: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Playground: Story = {
  args: { children: 'Typography Text', variant: 'body1' },
}

export const AllVariants: Story = {
  render: () => (
    <Stack spacing={1}>
      <Typography variant="h1">h1 — Heading 1</Typography>
      <Divider />
      <Typography variant="h2">h2 — Heading 2</Typography>
      <Typography variant="h3">h3 — Heading 3</Typography>
      <Typography variant="h4">h4 — Heading 4</Typography>
      <Typography variant="h5">h5 — Heading 5</Typography>
      <Typography variant="h6">h6 — Heading 6</Typography>
      <Divider />
      <Typography variant="subtitle1">subtitle1 — Subtitle 1</Typography>
      <Typography variant="subtitle2">subtitle2 — Subtitle 2</Typography>
      <Divider />
      <Typography variant="body1">body1 — The quick brown fox jumps over the lazy dog.</Typography>
      <Typography variant="body2">body2 — The quick brown fox jumps over the lazy dog.</Typography>
      <Divider />
      <Typography variant="button">BUTTON TEXT</Typography>
      <Typography variant="caption">caption — Small caption text</Typography>
      <Typography variant="overline">overline — Overline text</Typography>
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack spacing={1}>
      <Typography color="primary">primary color</Typography>
      <Typography color="secondary">secondary color</Typography>
      <Typography color="text.primary">text.primary</Typography>
      <Typography color="text.secondary">text.secondary</Typography>
      <Typography color="error">error color</Typography>
      <Typography color="warning.main">warning color</Typography>
      <Typography color="success.main">success color</Typography>
    </Stack>
  ),
}

export const Align: Story = {
  render: () => (
    <Stack spacing={1}>
      <Typography align="left">Left aligned text</Typography>
      <Typography align="center">Center aligned text</Typography>
      <Typography align="right">Right aligned text</Typography>
      <Typography align="justify">Justified text — The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.</Typography>
    </Stack>
  ),
}
