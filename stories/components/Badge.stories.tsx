import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof Badge>;

export const DotAndCount: Story = {
  render: () => (
    <Stack direction="row" spacing={4} alignItems="center">
      <Badge color="primary" variant="dot">
        <MailIcon />
      </Badge>
      <Badge badgeContent={4} color="primary">
        <MailIcon />
      </Badge>
      <Badge badgeContent={99} color="error">
        <MailIcon />
      </Badge>
      <Badge badgeContent={100} color="secondary">
        <MailIcon />
      </Badge>
    </Stack>
  ),
};
