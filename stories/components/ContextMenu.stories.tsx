import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import type { MouseEvent } from 'react';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

function ContextMenuDemo() {
  const [ctx, setCtx] = useState<{ mouseX: number; mouseY: number } | null>(null);

  const handleContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    setCtx(ctx === null ? { mouseX: event.clientX - 2, mouseY: event.clientY - 4 } : null);
  };

  const handleClose = () => setCtx(null);

  return (
    <>
      <Box
        onContextMenu={handleContextMenu}
        sx={{
          width: 320,
          py: 6,
          px: 2,
          border: '1px dashed',
          borderColor: 'divider',
          borderRadius: 1,
          textAlign: 'center',
          bgcolor: 'action.hover',
        }}
      >
        <Typography variant="bodyMedium">Right-click here</Typography>
      </Box>
      <Menu
        open={ctx !== null}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={ctx !== null ? { top: ctx.mouseY, left: ctx.mouseX } : undefined}
      >
        <MenuItem onClick={handleClose}>Cut</MenuItem>
        <MenuItem onClick={handleClose}>Copy</MenuItem>
        <MenuItem onClick={handleClose}>Paste</MenuItem>
      </Menu>
    </>
  );
}

const meta = {
  title: 'Components/Context Menu',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <ContextMenuDemo />,
};
