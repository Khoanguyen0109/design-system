import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';

function RadioDemo() {
  const [v, setV] = useState('b');
  return (
    <FormControl>
      <FormLabel id="radio-group-label">Choose one</FormLabel>
      <RadioGroup aria-labelledby="radio-group-label" value={v} onChange={(e) => setV(e.target.value)}>
        <FormControlLabel value="a" control={<Radio />} label="Option A" />
        <FormControlLabel value="b" control={<Radio />} label="Option B" />
        <FormControlLabel value="c" control={<Radio />} label="Option C" disabled />
      </RadioGroup>
    </FormControl>
  );
}

const meta = {
  title: 'Components/Radio Button',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <RadioDemo />,
};
