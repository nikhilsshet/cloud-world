import React, { useState } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import AppBarHeader from "../dashboard/AppBarHeader";
import Sidebar from "../dashboard/Sidebar";
import Typography from "@mui/material/Typography";

const drawerWidth = 240;

const UserDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBarHeader handleDrawerToggle={handleDrawerToggle} />

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        <Typography variant="h4">Welcome to Cloud World 🌤️</Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          This is your user dashboard. From here you can access your profile,
          bookings, and settings.
        </Typography>
      </Box>
    </Box>
  );
};

export default UserDashboard;
