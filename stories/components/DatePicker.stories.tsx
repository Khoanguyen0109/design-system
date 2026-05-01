import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Stack from '@mui/material/Stack';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';

function PickerDemo() {
  const [value, setValue] = useState<Dayjs | null>(dayjs());
  return (
    <Stack spacing={2} sx={{ minWidth: 280 }}>
      <DatePicker label="Date" value={value} onChange={(v) => setValue(v)} slotProps={{ textField: { fullWidth: true } }} />
    </Stack>
  );
}

const meta = {
  title: 'Components/Date Picker',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <PickerDemo />,
};
