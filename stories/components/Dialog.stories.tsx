import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';

function DialogDemo({ maxWidth }: { maxWidth: 'xs' | 'sm' | 'md' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth={maxWidth} fullWidth>
        <DialogTitle>
          <Typography variant="titleLarge">Dialog title</Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="bodyMedium">
            Body copy explaining the task or decision. Follow design-system capitalization for titles.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button variant="contained" onClick={() => setOpen(false)}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Components/Dialog',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Small: Story = {
  render: () => <DialogDemo maxWidth="xs" />,
};

export const Medium: Story = {
  render: () => <DialogDemo maxWidth="sm" />,
};
