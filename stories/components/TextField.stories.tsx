import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

const meta = {
  title: 'Components/Text Field',
  component: TextField,
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Helper text',
    size: 'medium',
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <Stack sx={{ width: 360, p: 2 }}>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {};

export const ErrorState: Story = {
  args: {
    error: true,
    helperText: 'Error message',
    defaultValue: 'Invalid',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'Read only',
  },
};

export const WithStartIcon: Story = {
  render: () => (
    <TextField
      fullWidth
      label="Search"
      placeholder="Search"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
    />
  ),
};
