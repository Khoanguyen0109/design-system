import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { tokens } from '../../src/theme';

const meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

function Swatch({
  name,
  hex,
}: {
  name: string;
  hex: string;
}) {
  return (
    <Box sx={{ minWidth: 140 }}>
      <Box
        sx={{
          height: 72,
          borderRadius: 1,
          bgcolor: hex,
          border: '1px solid',
          borderColor: 'divider',
          mb: 1,
        }}
      />
      <Typography variant="labelSmall" color="text.secondary" component="div">
        {name}
      </Typography>
      <Typography variant="bodySmall" component="div" sx={{ fontFamily: 'monospace' }}>
        {hex}
      </Typography>
    </Box>
  );
}

export const Palette: Story = {
  render: () => {
    const entries = Object.entries(tokens.colors).filter(
      ([k]) => k !== 'focusRing'
    ) as [string, string][];
    return (
      <Box sx={{ p: 3, display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {entries.map(([name, hex]) => (
          <Swatch key={name} name={name} hex={hex} />
        ))}
      </Box>
    );
  },
};
