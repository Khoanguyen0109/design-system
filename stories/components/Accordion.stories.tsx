import type { Meta, StoryObj } from '@storybook/react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const meta = {
  title: 'Components/Accordion',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="titleMedium">Section title</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="bodyMedium">
            Supporting body copy for this accordion panel.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="titleMedium">Second section</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="bodyMedium">More content.</Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  ),
};
