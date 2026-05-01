import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';

const meta = {
  title: 'Components/Treeview',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box sx={{ minHeight: 200, minWidth: 280 }}>
      <SimpleTreeView defaultExpandedItems={['folder-1']}>
        <TreeItem itemId="folder-1" label="Project">
          <TreeItem itemId="file-1" label="suite.spec.ts" />
          <TreeItem itemId="file-2" label="config.json" />
        </TreeItem>
        <TreeItem itemId="folder-2" label="Archive">
          <TreeItem itemId="file-3" label="legacy.zip" />
        </TreeItem>
      </SimpleTreeView>
    </Box>
  ),
};
