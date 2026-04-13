import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'

const meta: Meta<typeof Dialog> = {
  title: 'Feedback/Dialog',
  component: Dialog,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Dialog>

export const Confirm: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="contained" onClick={() => setOpen(true)}>Open Confirm Dialog</Button>
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Delete Item?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this item? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)} color="error" variant="contained">Delete</Button>
          </DialogActions>
        </Dialog>
      </>
    )
  },
}

export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outlined" onClick={() => setOpen(true)}>Open Form Dialog</Button>
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>
            Edit Profile
            <IconButton onClick={() => setOpen(false)} sx={{ position: 'absolute', right: 8, top: 8 }}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField label="Name" size="small" fullWidth defaultValue="Alice" />
              <TextField label="Email" size="small" fullWidth defaultValue="alice@example.com" />
              <TextField label="Bio" size="small" fullWidth multiline rows={3} />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => setOpen(false)}>Save</Button>
          </DialogActions>
        </Dialog>
      </>
    )
  },
}

export const Sizes: Story = {
  render: () => {
    const [size, setSize] = useState<'xs'|'sm'|'md'|'lg'|'xl'|false>(false)
    const sizes = ['xs','sm','md','lg','xl'] as const
    return (
      <>
        <Stack direction="row" spacing={1}>
          {sizes.map(s => (
            <Button key={s} variant="outlined" size="small" onClick={() => setSize(s)}>{s}</Button>
          ))}
        </Stack>
        <Dialog open={!!size} maxWidth={size} fullWidth onClose={() => setSize(false)}>
          <DialogTitle>Dialog maxWidth="{size}"</DialogTitle>
          <DialogContent>
            <DialogContentText>
              This dialog demonstrates maxWidth="{size}".
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSize(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </>
    )
  },
}
