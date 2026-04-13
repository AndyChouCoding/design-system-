import type { Meta, StoryObj } from '@storybook/react'
import Rating from '@mui/material/Rating'
import Stack from '@mui/material/Stack'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import { styled } from '@mui/material/styles'

const meta: Meta<typeof Rating> = {
  title: 'Inputs/Rating',
  component: Rating,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    precision: { control: 'select', options: [0.5, 1] },
  },
}

export default meta
type Story = StoryObj<typeof Rating>

export const Playground: Story = {
  args: { defaultValue: 3 },
}

export const Sizes: Story = {
  render: () => (
    <Stack spacing={1}>
      <Rating defaultValue={3} size="small" />
      <Rating defaultValue={3} size="medium" />
      <Rating defaultValue={3} size="large" />
    </Stack>
  ),
}

export const HalfRating: Story = {
  render: () => (
    <Stack spacing={1}>
      <Rating defaultValue={2.5} precision={0.5} />
      <Rating defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
  ),
}

const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': { color: '#ff6d75' },
  '& .MuiRating-iconHover': { color: '#ff3d47' },
})

export const CustomIcons: Story = {
  render: () => (
    <StyledRating
      defaultValue={3}
      icon={<FavoriteIcon fontSize="inherit" />}
      emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
    />
  ),
}

export const ReadOnly: Story = {
  render: () => <Rating value={3.5} precision={0.5} readOnly />,
}

export const Disabled: Story = {
  render: () => <Rating value={3} disabled />,
}
