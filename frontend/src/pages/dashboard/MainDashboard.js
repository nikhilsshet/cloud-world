import React, { useState } from "react";
import { Box, Toolbar, Typography } from "@mui/material";
import AppBarHeader from "./AppBarHeader";
import Sidebar from "./Sidebar";

const drawerWidth = 240;
const collapsedWidth = 70;

const MainDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleCollapseToggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBarHeader
        handleDrawerToggle={handleDrawerToggle}
        handleCollapseToggle={handleCollapseToggle}
      />

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        collapsed={collapsed}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: {
            sm: `calc(100% - ${collapsed ? collapsedWidth : drawerWidth}px)`,
          },
          marginLeft: {
            sm: `${collapsed ? collapsedWidth : drawerWidth}px`,
          },
          backgroundColor: "#fafafa",
          minHeight: "100vh",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar />
        <Typography variant="h4" gutterBottom>
          Welcome to Cloud World 🌍
        </Typography>
        <Typography variant="body1">
          Select a service from the sidebar to get started.
        </Typography>
      </Box>
    </Box>
  );
};

export default MainDashboard;
