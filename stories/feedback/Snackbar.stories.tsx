import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'

const meta: Meta<typeof Snackbar> = {
  title: 'Feedback/Snackbar',
  component: Snackbar,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Snackbar>

export const Basic: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="contained" onClick={() => setOpen(true)}>Open Snackbar</Button>
        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}
          message="This is a basic snackbar"
          action={
            <IconButton size="small" color="inherit" onClick={() => setOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          }
        />
      </>
    )
  },
}

export const WithAlert: Story = {
  render: () => {
    const [severity, setSeverity] = useState<'success'|'error'|'warning'|'info'|null>(null)
    return (
      <>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" color="success" onClick={() => setSeverity('success')}>Success</Button>
          <Button variant="contained" color="error" onClick={() => setSeverity('error')}>Error</Button>
          <Button variant="contained" color="warning" onClick={() => setSeverity('warning')}>Warning</Button>
          <Button variant="contained" color="info" onClick={() => setSeverity('info')}>Info</Button>
        </Stack>
        <Snackbar open={!!severity} autoHideDuration={3000} onClose={() => setSeverity(null)}>
          <Alert severity={severity ?? 'info'} onClose={() => setSeverity(null)} sx={{ width: '100%' }}>
            This is a {severity} message!
          </Alert>
        </Snackbar>
      </>
    )
  },
}

export const Positions: Story = {
  render: () => {
    const [anchor, setAnchor] = useState<{vertical:'top'|'bottom', horizontal:'left'|'center'|'right'}|null>(null)
    const positions = [
      { vertical: 'top', horizontal: 'left' },
      { vertical: 'top', horizontal: 'center' },
      { vertical: 'top', horizontal: 'right' },
      { vertical: 'bottom', horizontal: 'left' },
      { vertical: 'bottom', horizontal: 'center' },
      { vertical: 'bottom', horizontal: 'right' },
    ] as const
    return (
      <>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {positions.map(p => (
            <Button key={`${p.vertical}-${p.horizontal}`} variant="outlined" size="small" onClick={() => setAnchor(p)}>
              {p.vertical}-{p.horizontal}
            </Button>
          ))}
        </Stack>
        <Snackbar
          open={!!anchor}
          autoHideDuration={2000}
          onClose={() => setAnchor(null)}
          message={anchor ? `${anchor.vertical}-${anchor.horizontal}` : ''}
          anchorOrigin={anchor ?? { vertical: 'bottom', horizontal: 'center' }}
        />
      </>
    )
  },
}
