import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Divider from '@mui/material/Divider'
import { useTheme } from '@mui/material/styles'
import { tokens } from '../src/theme'

const meta = {
  title: 'Design System/Theme',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

const ColorSwatch = ({ color, name, token }: { color: string; name: string; token: string }) => (
  <Box>
    <Box sx={{ width: 80, height: 60, bgcolor: color, borderRadius: 1, border: '1px solid', borderColor: 'divider', mb: 0.5 }} />
    <Typography variant="caption" display="block" fontWeight={600}>{name}</Typography>
    <Typography variant="caption" display="block" color="text.secondary" sx={{ fontSize: '0.65rem' }}>{token}</Typography>
  </Box>
)

export const Colors: Story = {
  render: () => {
    const theme = useTheme()
    return (
      <Stack spacing={4}>
        <Box>
          <Typography variant="h6" gutterBottom>Primary</Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <ColorSwatch color={theme.palette.primary.light} name="Light" token="primary.light" />
            <ColorSwatch color={theme.palette.primary.main} name="Main" token="primary.main" />
            <ColorSwatch color={theme.palette.primary.dark} name="Dark" token="primary.dark" />
          </Stack>
        </Box>
        <Box>
          <Typography variant="h6" gutterBottom>Secondary</Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <ColorSwatch color={theme.palette.secondary.light} name="Light" token="secondary.light" />
            <ColorSwatch color={theme.palette.secondary.main} name="Main" token="secondary.main" />
            <ColorSwatch color={theme.palette.secondary.dark} name="Dark" token="secondary.dark" />
          </Stack>
        </Box>
        <Box>
          <Typography variant="h6" gutterBottom>Semantic Colors</Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <ColorSwatch color={theme.palette.success.main} name="Success" token="success.main" />
            <ColorSwatch color={theme.palette.warning.main} name="Warning" token="warning.main" />
            <ColorSwatch color={theme.palette.error.main} name="Error" token="error.main" />
            <ColorSwatch color={theme.palette.info.main} name="Info" token="info.main" />
          </Stack>
        </Box>
        <Box>
          <Typography variant="h6" gutterBottom>Background & Text</Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <ColorSwatch color={theme.palette.background.default} name="BG Default" token="background.default" />
            <ColorSwatch color={theme.palette.background.paper} name="BG Paper" token="background.paper" />
            <ColorSwatch color={theme.palette.text.primary} name="Text Primary" token="text.primary" />
            <ColorSwatch color={theme.palette.text.secondary} name="Text Secondary" token="text.secondary" />
          </Stack>
        </Box>
      </Stack>
    )
  },
}

export const TypographyScale: Story = {
  render: () => (
    <Stack spacing={2}>
      {(['h1','h2','h3','h4','h5','h6','subtitle1','subtitle2','body1','body2','button','caption','overline'] as const).map((v) => (
        <Box key={v}>
          <Stack direction="row" alignItems="baseline" spacing={2}>
            <Typography variant="caption" color="text.secondary" sx={{ minWidth: 80 }}>{v}</Typography>
            <Typography variant={v}>{v} — The quick brown fox</Typography>
          </Stack>
          <Divider sx={{ mt: 1 }} />
        </Box>
      ))}
    </Stack>
  ),
}

export const Spacing: Story = {
  render: () => {
    const theme = useTheme()
    return (
      <Stack spacing={2}>
        {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
          <Stack key={n} direction="row" spacing={2} alignItems="center">
            <Typography variant="caption" sx={{ minWidth: 60 }} color="text.secondary">
              spacing({n}) = {theme.spacing(n)}
            </Typography>
            <Box sx={{ height: 20, width: theme.spacing(n), bgcolor: 'primary.main', borderRadius: 0.5 }} />
          </Stack>
        ))}
      </Stack>
    )
  },
}

export const BorderRadius: Story = {
  render: () => (
    <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
      {Object.entries(tokens.borderRadius).map(([name, value]) => (
        <Box key={name}>
          <Paper sx={{ width: 80, height: 80, borderRadius: `${value}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }} elevation={3}>
            <Typography variant="caption" align="center">{name}<br />{value}px</Typography>
          </Paper>
        </Box>
      ))}
    </Stack>
  ),
}
