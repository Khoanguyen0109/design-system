import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

const meta = {
  title: 'Components/Tag',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

/** Spec: semantic vs categorical coloring — map via `color` / custom `sx`. */
export const InteractiveTags: Story = {
  render: () => (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      <Chip size="small" label="STATUS · ACTIVE" color="success" variant="filled" />
      <Chip
          size="small"
          label="ENV · STAGING"
          sx={(theme) => ({
            bgcolor: theme.palette.neutral.b96,
            color: theme.palette.text.secondary,
          })}
        />
      <Chip size="small" label="Truncated label…" onDelete={() => {}} />
    </Stack>
  ),
};
