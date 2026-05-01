import type { Meta, StoryObj } from '@storybook/react';
import type { DragEvent } from 'react';
import { useCallback, useId, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { tokens } from '../../src/theme';

function UploadDemo() {
  const inputId = useId();
  const [file, setFile] = useState<string | null>(null);
  const onDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    setFile(f ? f.name : null);
  }, []);
  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  return (
    <Box sx={{ width: 400 }}>
      <Box
        component="label"
        htmlFor={inputId}
        onDrop={onDrop}
        onDragOver={onDragOver}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
          py: 4,
          px: 2,
          borderRadius: `${tokens.radius.ml}px`,
          border: `2px dashed ${tokens.colors.stroke600}`,
          bgcolor: tokens.colors.blueB98,
          cursor: 'pointer',
        }}
      >
        <CloudUploadIcon color="primary" />
        <Typography variant="bodyMedium">Drag files here</Typography>
        <Typography variant="bodySmall" color="text.secondary">
          or
        </Typography>
        <Button component="span" variant="outlined" size="small">
          Browse
        </Button>
        <Typography variant="labelSmall" component="span" sx={{ mt: 1 }}>
          PDF, PNG up to 10MB
        </Typography>
        <input id={inputId} type="file" hidden />
      </Box>
      {file ? (
        <Typography variant="bodySmall" sx={{ mt: 2 }}>
          Selected: {file}
        </Typography>
      ) : null}
    </Box>
  );
}

const meta = {
  title: 'Components/Upload Document',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Dropzone: Story = {
  render: () => <UploadDemo />,
};
