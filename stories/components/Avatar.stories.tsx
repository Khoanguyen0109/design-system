import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof Avatar>;

export const ImagesAndInitials: Story = {
  render: () => (
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar alt="User" src="https://i.pravatar.cc/56?img=12" />
      <Avatar sx={{ bgcolor: 'primary.main' }}>AB</Avatar>
      <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>S</Avatar>
    </Stack>
  ),
};

export const Group: Story = {
  render: () => (
    <AvatarGroup max={3}>
      <Avatar alt="A" src="https://i.pravatar.cc/40?img=1" />
      <Avatar alt="B" src="https://i.pravatar.cc/40?img=2" />
      <Avatar alt="C" src="https://i.pravatar.cc/40?img=3" />
      <Avatar alt="D" src="https://i.pravatar.cc/40?img=4" />
    </AvatarGroup>
  ),
};
