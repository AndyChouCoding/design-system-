import type { Meta, StoryObj } from '@storybook/react'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionActions from '@mui/material/AccordionActions'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import InfoIcon from '@mui/icons-material/Info'

const meta: Meta<typeof Accordion> = {
  title: 'Surfaces/Accordion',
  component: Accordion,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Accordion>

const items = [
  { title: 'What is a Design System?', content: 'A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications.' },
  { title: 'Why use MUI?', content: 'MUI provides a comprehensive suite of UI tools built on Material Design principles, with excellent TypeScript support and extensive customization options.' },
  { title: 'How does Storybook help?', content: 'Storybook is an open source tool for building UI components in isolation. It makes it easy to visualize different states of your components.' },
]

export const Default: Story = {
  render: () => (
    <Stack>
      {items.map(({ title, content }, i) => (
        <Accordion key={i} defaultExpanded={i === 0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography fontWeight={600}>{title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">{content}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Accordion defaultExpanded>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography fontWeight={600}>Accordion with Actions</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography variant="body2" color="text.secondary">
          This accordion panel includes action buttons at the bottom.
        </Typography>
      </AccordionDetails>
      <AccordionActions>
        <Button size="small">Cancel</Button>
        <Button size="small" variant="contained">Agree</Button>
      </AccordionActions>
    </Accordion>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Stack>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Enabled Panel</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">Enabled content here.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Disabled Panel</Typography>
        </AccordionSummary>
      </Accordion>
    </Stack>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Accordion defaultExpanded>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Stack direction="row" spacing={1} alignItems="center">
          <InfoIcon color="info" fontSize="small" />
          <Typography fontWeight={600}>Info Panel</Typography>
        </Stack>
      </AccordionSummary>
      <AccordionDetails>
        <Typography variant="body2" color="text.secondary">
          Accordion with an icon in the summary section.
        </Typography>
      </AccordionDetails>
    </Accordion>
  ),
}
