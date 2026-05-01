import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const meta = {
  title: 'Components/Data Value',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

/** Read-only values — monospace for IDs / codes per many design systems. */
export const Examples: Story = {
  render: () => (
    <Stack spacing={2} sx={{ minWidth: 320 }}>
      <Box>
        <Typography variant="labelSmall" color="text.secondary" display="block">
          Run ID
        </Typography>
        <Typography variant="bodyMedium" sx={{ fontFamily: 'ui-monospace, monospace' }}>
          run_8f3c21a9e4
        </Typography>
      </Box>
      <Box>
        <Typography variant="labelSmall" color="text.secondary" display="block">
          Duration
        </Typography>
        <Typography variant="bodyMedium">12m 04s</Typography>
      </Box>
      <Box>
        <Typography variant="labelSmall" color="text.secondary" display="block">
          Metadata
        </Typography>
        <Typography variant="bodySmall" color="text.secondary">
          2026-03-25 14:02 UTC
        </Typography>
      </Box>
    </Stack>
  ),
};
