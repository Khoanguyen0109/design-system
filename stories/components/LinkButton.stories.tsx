import type { Meta, StoryObj } from '@storybook/react';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

const meta = {
  title: 'Components/Link Button',
  component: Link,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof Link>;

export const Default: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Link component="button" variant="body2" onClick={() => {}} underline="always">
        Primary link
      </Link>
      <Link component="button" variant="body2" href="#" underline="hover">
        Visited style (hover)
      </Link>
      <Link component="button" variant="body2" disabled sx={{ pointerEvents: 'none', opacity: 0.5 }}>
        Disabled
      </Link>
    </Stack>
  ),
};
