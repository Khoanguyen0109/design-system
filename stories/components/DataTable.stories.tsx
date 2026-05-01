import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Name', flex: 1, minWidth: 140 },
  { field: 'status', headerName: 'Status', width: 120 },
  { field: 'updated', headerName: 'Updated', width: 160 },
];

const rows = [
  { id: 1, name: 'Alpha suite', status: 'Active', updated: '2026-03-20' },
  { id: 2, name: 'Beta suite', status: 'Draft', updated: '2026-03-18' },
  { id: 3, name: 'Gamma suite', status: 'Archived', updated: '2026-02-01' },
];

const meta = {
  title: 'Components/Data Table',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box sx={{ height: 360, width: '100%', p: 2, bgcolor: 'background.default' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10]}
        initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
      />
    </Box>
  ),
};
