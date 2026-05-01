import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof Switch>;

export const Sizes: Story = {
  render: () => (
    <Stack spacing={2} alignItems="flex-start">
      <FormControlLabel control={<Switch size="small" defaultChecked />} label="Small on" />
      <FormControlLabel control={<Switch size="small" />} label="Small off" />
      <FormControlLabel control={<Switch defaultChecked />} label="Medium on" />
      <FormControlLabel control={<Switch />} label="Medium off" />
      <FormControlLabel control={<Switch disabled />} label="Disabled" />
    </Stack>
  ),
};
