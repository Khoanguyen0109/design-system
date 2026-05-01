import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

const meta = {
  title: 'Components/Skeleton Loading',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const TextLines: Story = {
  render: () => (
    <Stack spacing={1} sx={{ width: 320 }}>
      <Skeleton variant="text" width="60%" />
      <Skeleton variant="text" />
      <Skeleton variant="text" />
      <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 1 }} />
    </Stack>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <Box sx={{ width: 360, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={40} />
        <Skeleton variant="text" />
        <Skeleton variant="text" width="80%" />
        <Stack direction="row" spacing={1}>
          <Skeleton variant="circular" width={40} height={40} />
          <Stack sx={{ flex: 1 }}>
            <Skeleton variant="text" />
            <Skeleton variant="text" width="70%" />
          </Stack>
        </Stack>
      </Stack>
    </Box>
  ),
};
