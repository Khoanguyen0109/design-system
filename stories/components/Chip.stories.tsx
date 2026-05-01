import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import FaceIcon from '@mui/icons-material/Face';

const meta = {
  title: 'Components/Chip',
  component: Chip,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof Chip>;

export const Variants: Story = {
  render: () => (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      <Chip label="Default" />
      <Chip label="Primary" color="primary" />
      <Chip label="Outlined" variant="outlined" />
      <Chip icon={<FaceIcon />} label="With icon" />
      <Chip label="Clickable" onClick={() => {}} />
      <Chip label="Deletable" onDelete={() => {}} />
    </Stack>
  ),
};
