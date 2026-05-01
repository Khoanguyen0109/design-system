import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Stack from '@mui/material/Stack';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs, { Dayjs } from 'dayjs';

function PickerDemo() {
  const [value, setValue] = useState<Dayjs | null>(dayjs().hour(14).minute(30));
  return (
    <Stack spacing={2} sx={{ minWidth: 280 }}>
      <TimePicker label="Time" value={value} onChange={(v) => setValue(v)} slotProps={{ textField: { fullWidth: true } }} />
    </Stack>
  );
}

const meta = {
  title: 'Components/Time Picker',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <PickerDemo />,
};
