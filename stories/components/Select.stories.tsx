import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';

function ControlledSelect() {
  const [value, setValue] = useState('two');
  return (
    <FormControl fullWidth sx={{ minWidth: 280 }}>
      <InputLabel id="select-label">Environment</InputLabel>
      <Select
        labelId="select-label"
        label="Environment"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <MenuItem value="one">Staging</MenuItem>
        <MenuItem value="two">Production</MenuItem>
        <MenuItem value="three">Development</MenuItem>
      </Select>
    </FormControl>
  );
}

const meta = {
  title: 'Components/Selection (Select)',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Stack sx={{ width: 320, p: 2 }}>
      <ControlledSelect />
    </Stack>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <Stack sx={{ width: 320, p: 2 }}>
      <FormControl fullWidth error>
        <InputLabel id="sel-err">Environment</InputLabel>
        <Select labelId="sel-err" label="Environment" value="">
          <MenuItem value="a">Staging</MenuItem>
          <MenuItem value="b">Production</MenuItem>
        </Select>
        <FormHelperText>Selection is required</FormHelperText>
      </FormControl>
    </Stack>
  ),
};
