import type { Meta, StoryObj } from '@storybook/react';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  args: {
    count: 10,
    page: 1,
    color: 'primary',
    showFirstButton: true,
    showLastButton: true,
  },
};

export const Rounded: Story = {
  args: {
    count: 24,
    variant: 'outlined',
    shape: 'rounded',
    siblingCount: 1,
    boundaryCount: 1,
  },
};

export const Sizes: Story = {
  render: () => (
    <Stack spacing={2} alignItems="center">
      <Pagination count={8} size="small" />
      <Pagination count={8} />
      <Pagination count={8} size="large" />
    </Stack>
  ),
};
