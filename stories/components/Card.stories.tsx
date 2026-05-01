import type { Meta, StoryObj } from '@storybook/react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof Card>;

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" sx={{ maxWidth: 360 }}>
      <CardContent>
        <Typography variant="titleMedium" gutterBottom>
          Card title
        </Typography>
        <Typography variant="bodyMedium" color="text.secondary">
          Secondary description text for this card.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Action</Button>
      </CardActions>
    </Card>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card elevation={1} sx={{ maxWidth: 360 }}>
      <CardContent>
        <Typography variant="titleMedium" gutterBottom>
          Elevated card
        </Typography>
        <Typography variant="bodyMedium">Uses theme elevation.</Typography>
      </CardContent>
    </Card>
  ),
};

export const SideBySide: Story = {
  render: () => (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <Card variant="outlined" sx={{ flex: 1, maxWidth: 320 }}>
        <CardContent>
          <Typography variant="titleMedium">Outlined</Typography>
        </CardContent>
      </Card>
      <Card elevation={1} sx={{ flex: 1, maxWidth: 320 }}>
        <CardContent>
          <Typography variant="titleMedium">Filled / elevated</Typography>
        </CardContent>
      </Card>
    </Stack>
  ),
};
