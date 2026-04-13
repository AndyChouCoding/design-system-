import type { Meta, StoryObj } from '@storybook/react'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import StepContent from '@mui/material/StepContent'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'

const meta: Meta<typeof Stepper> = {
  title: 'Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Stepper>

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad']

export const Horizontal: Story = {
  render: () => (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={1}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  ),
}

export const HorizontalAlternative: Story = {
  render: () => (
    <Stepper activeStep={1} alternativeLabel>
      {steps.map((label) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Stepper activeStep={1} orientation="vertical">
      {steps.map((label, index) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
          <StepContent>
            <Typography variant="body2">
              Step {index + 1} content goes here.
            </Typography>
          </StepContent>
        </Step>
      ))}
    </Stepper>
  ),
}

export const Completed: Story = {
  render: () => (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={3}>
        {steps.map((label) => (
          <Step key={label} completed>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography>All steps completed!</Typography>
      </Paper>
    </Box>
  ),
}

export const Error: Story = {
  render: () => (
    <Stepper activeStep={1}>
      {steps.map((label, index) => (
        <Step key={label}>
          <StepLabel error={index === 1} optional={index === 1 ? <Typography variant="caption" color="error">Alert message</Typography> : undefined}>
            {label}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  ),
}
