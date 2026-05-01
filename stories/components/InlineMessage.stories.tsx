import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

const meta = {
  title: 'Components/Inline Message',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 420 }}>
      <Alert severity="info">
        <AlertTitle>Info</AlertTitle>
        Supplementary context for this section.
      </Alert>
      <Alert severity="warning">Warning — review before continuing.</Alert>
      <Alert severity="error">Error — fix the highlighted fields.</Alert>
      <Alert severity="success">Success — your action completed.</Alert>
    </Stack>
  ),
};
