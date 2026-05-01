import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

const meta = {
  title: 'Components/Text Area',
  component: TextField,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <Stack sx={{ width: 400, p: 2 }}>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter text',
    multiline: true,
    minRows: 4,
    fullWidth: true,
  },
};

export const ErrorState: Story = {
  args: {
    label: 'Description',
    multiline: true,
    minRows: 3,
    fullWidth: true,
    error: true,
    helperText: 'Must be at least 10 characters',
    defaultValue: 'Hi',
  },
};
