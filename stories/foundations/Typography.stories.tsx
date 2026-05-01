import type { Meta, StoryObj } from '@storybook/react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof Typography>;

const variants = [
  'displayLarge',
  'displaySmall',
  'headlineMedium',
  'titleLarge',
  'titleMedium',
  'bodyMedium',
  'bodySmall',
  'labelMedium',
  'labelSmall',
] as const;

export const Scale: Story = {
  render: () => (
    <Stack spacing={3} sx={{ p: 3, maxWidth: 720 }}>
      {variants.map((variant) => (
        <div key={variant}>
          <Typography variant="bodySmall" color="text.secondary" sx={{ mb: 0.5 }}>
            {variant}
          </Typography>
          <Typography variant={variant}>
            The quick brown fox jumps over the lazy dog
          </Typography>
        </div>
      ))}
      <div>
        <Typography variant="bodySmall" color="text.secondary" sx={{ mb: 0.5 }}>
          button (via theme.typography.button)
        </Typography>
        <Typography sx={{ typography: 'button' }}>Primary action</Typography>
      </div>
    </Stack>
  ),
};
