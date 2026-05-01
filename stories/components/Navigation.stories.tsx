import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { tokens } from '../../src/theme';

const DRAWER_WIDTH_EXPANDED = 220;
const DRAWER_WIDTH_COLLAPSED = 56;

const navItems = [
  { label: 'Home', icon: <HomeOutlinedIcon /> },
  { label: 'Plans', icon: <AssignmentOutlinedIcon /> },
  { label: 'Reports', icon: <BarChartOutlinedIcon /> },
  { label: 'Admin', icon: <SettingsOutlinedIcon /> },
];

function NavBarDemo({ expanded }: { expanded: boolean }) {
  const [active, setActive] = useState(0);
  const width = expanded ? DRAWER_WIDTH_EXPANDED : DRAWER_WIDTH_COLLAPSED;

  return (
    <Drawer
      variant="permanent"
      sx={{
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          bgcolor: tokens.colors.navBg,
          color: tokens.colors.textLight600,
          border: 'none',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', py: 1 }}>
        <Box sx={{ px: expanded ? 2 : 1, py: 1, height: 40 }} />
        <List sx={{ flex: 1, px: 0 }}>
          {navItems.map((item, i) => {
            const selected = i === active;
            return (
              <Tooltip key={item.label} title={expanded ? '' : item.label} placement="right" disableHoverListener={expanded}>
                <ListItemButton
                  onClick={() => setActive(i)}
                  selected={selected}
                  sx={{
                    minHeight: 40,
                    justifyContent: expanded ? 'flex-start' : 'center',
                    px: expanded ? 2 : 1,
                    borderRadius: `${tokens.radius.ml}px`,
                    mx: 1,
                    '&.Mui-selected': {
                      bgcolor: tokens.colors.primary500,
                      color: tokens.colors.textLight900,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: expanded ? 40 : 0,
                      color: 'inherit',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {expanded ? (
                    <ListItemText primary={item.label} primaryTypographyProps={{ variant: 'bodySmall' }} />
                  ) : null}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
}

const meta = {
  title: 'Components/Navigation',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Expanded: Story = {
  render: () => (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <NavBarDemo expanded />
      <Box sx={{ p: 3, flex: 1, bgcolor: 'background.default' }}>
        Content area
      </Box>
    </Box>
  ),
};

export const Collapsed: Story = {
  render: () => (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <NavBarDemo expanded={false} />
      <Box sx={{ p: 3, flex: 1, bgcolor: 'background.default' }}>
        Content area
      </Box>
    </Box>
  ),
};
