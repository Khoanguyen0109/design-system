import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function PopoverDemo() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);
  return (
    <>
      <Button variant="outlined" onClick={(e) => setAnchor(e.currentTarget)}>
        Open popover
      </Button>
      <Popover
        open={open}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{
          paper: {
            elevation: 1,
            sx: { p: 2, maxWidth: 280 },
          },
        }}
      >
        <Typography variant="bodySmall">
          Contextual content anchored to the trigger. Use for lightweight info — not full dialogs.
        </Typography>
      </Popover>
    </>
  );
}

const meta = {
  title: 'Components/Popover',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box sx={{ pt: 2 }}>
      <PopoverDemo />
    </Box>
  ),
};
