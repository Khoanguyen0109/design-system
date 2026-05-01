import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const meta = {
  title: 'Components/Tab',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

function Level1Tabs() {
  const [v, setV] = useState(0);
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', minWidth: 360 }}>
      <Tabs value={v} onChange={(_, n) => setV(n)} textColor="primary" indicatorColor="primary">
        <Tab label="SECTION A" sx={{ typography: 'labelSmall', fontWeight: 600 }} />
        <Tab label="SECTION B" sx={{ typography: 'labelSmall', fontWeight: 600 }} />
        <Tab label="SECTION C" sx={{ typography: 'labelSmall', fontWeight: 600 }} />
      </Tabs>
    </Box>
  );
}

function Level2Pills() {
  const [v, setV] = useState('all');
  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {(['all', 'active', 'archived'] as const).map((key) => (
        <Chip
          key={key}
          label={key}
          onClick={() => setV(key)}
          color={v === key ? 'primary' : 'default'}
          variant={v === key ? 'filled' : 'outlined'}
        />
      ))}
    </Stack>
  );
}

export const Level1Underline: Story = {
  render: () => <Level1Tabs />,
};

export const Level2Segments: Story = {
  render: () => <Level2Pills />,
};

export const Combined: Story = {
  render: () => (
    <Stack spacing={3} sx={{ minWidth: 400 }}>
      <Level1Tabs />
      <Level2Pills />
    </Stack>
  ),
};
