import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Divider>;

export default meta;

type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <Stack sx={{ width: 320 }}>
      <Typography variant="bodyMedium">Above</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant="bodyMedium">Below</Typography>
    </Stack>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <Divider sx={{ width: 360 }}>
      <Typography variant="labelSmall" color="text.secondary">
        OR
      </Typography>
    </Divider>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ height: 48 }}>
      <Typography variant="bodyMedium">Left</Typography>
      <Divider orientation="vertical" flexItem />
      <Typography variant="bodyMedium">Right</Typography>
    </Stack>
  ),
};
