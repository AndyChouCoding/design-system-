import type { Meta, StoryObj } from '@storybook/react'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ShareIcon from '@mui/icons-material/Share'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import BookmarkIcon from '@mui/icons-material/Bookmark'

const meta: Meta<typeof Card> = {
  title: 'Surfaces/Card',
  component: Card,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Card>

export const Basic: Story = {
  render: () => (
    <Card sx={{ maxWidth: 345 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>Basic Card</Typography>
        <Typography variant="body2" color="text.secondary">
          A simple card with some content. Cards contain content and actions about a single subject.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  ),
}

export const WithMedia: Story = {
  render: () => (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 160, bgcolor: 'primary.light' }}
        title="Placeholder"
      />
      <CardContent>
        <Typography variant="h6" gutterBottom>Card with Image</Typography>
        <Typography variant="body2" color="text.secondary">
          Lizards are a widespread group of squamate reptiles with over 6,000 species.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  ),
}

export const WithHeader: Story = {
  render: () => (
    <Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>}
        action={<IconButton><MoreVertIcon /></IconButton>}
        title="Alice Johnson"
        subheader="April 13, 2024"
      />
      <CardMedia sx={{ height: 140, bgcolor: 'secondary.light' }} />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          This impressive paella is a perfect party dish and a fun meal to cook together with your guests.
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton><FavoriteIcon /></IconButton>
        <IconButton><ShareIcon /></IconButton>
        <IconButton sx={{ ml: 'auto' }}><BookmarkIcon /></IconButton>
      </CardActions>
    </Card>
  ),
}

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" sx={{ maxWidth: 345 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>Outlined Card</Typography>
        <Typography variant="body2" color="text.secondary">
          This card uses the outlined variant, with a border instead of elevation.
        </Typography>
      </CardContent>
    </Card>
  ),
}

export const HorizontalCard: Story = {
  render: () => (
    <Card sx={{ display: 'flex', maxWidth: 500 }}>
      <CardMedia sx={{ width: 120, bgcolor: 'info.light' }} />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6">Horizontal Card</Typography>
        <Typography variant="body2" color="text.secondary">
          Cards can be laid out horizontally to display more compact information.
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          <Chip label="Design" size="small" />
          <Chip label="System" size="small" />
        </Stack>
      </CardContent>
    </Card>
  ),
}
