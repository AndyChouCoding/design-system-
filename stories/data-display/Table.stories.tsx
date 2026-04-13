import type { Meta, StoryObj } from '@storybook/react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Avatar from '@mui/material/Avatar'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import TablePagination from '@mui/material/TablePagination'
import TableSortLabel from '@mui/material/TableSortLabel'

const meta: Meta<typeof Table> = {
  title: 'Data Display/Table',
  component: Table,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Table>

const rows = [
  { id: 1, name: 'Alice', role: 'Admin', status: 'Active', score: 95 },
  { id: 2, name: 'Bob', role: 'Editor', status: 'Inactive', score: 72 },
  { id: 3, name: 'Carol', role: 'Viewer', status: 'Active', score: 88 },
  { id: 4, name: 'Dave', role: 'Editor', status: 'Pending', score: 61 },
  { id: 5, name: 'Eve', role: 'Admin', status: 'Active', score: 99 },
]

const statusColor = (status: string) => {
  if (status === 'Active') return 'success'
  if (status === 'Inactive') return 'error'
  return 'warning'
}

export const Basic: Story = {
  render: () => (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell><strong>ID</strong></TableCell>
            <TableCell><strong>Name</strong></TableCell>
            <TableCell><strong>Role</strong></TableCell>
            <TableCell align="right"><strong>Score</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.role}</TableCell>
              <TableCell align="right">{row.score}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  ),
}

export const WithStatus: Story = {
  render: () => (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow sx={{ '& th': { fontWeight: 700 } }}>
            <TableCell>User</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
                    {row.name[0]}
                  </Avatar>
                  <Typography variant="body2">{row.name}</Typography>
                </Stack>
              </TableCell>
              <TableCell>
                <Chip label={row.role} size="small" variant="outlined" />
              </TableCell>
              <TableCell>
                <Chip
                  label={row.status}
                  size="small"
                  color={statusColor(row.status) as 'success' | 'error' | 'warning'}
                />
              </TableCell>
              <TableCell align="right">
                <Typography variant="body2" fontWeight={700}>{row.score}</Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  ),
}

export const WithPagination: Story = {
  render: () => (
    <Paper>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Role</strong></TableCell>
              <TableCell align="right"><strong>Score</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell align="right">{row.score}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={100}
        page={0}
        onPageChange={() => {}}
        rowsPerPage={5}
        onRowsPerPageChange={() => {}}
      />
    </Paper>
  ),
}
