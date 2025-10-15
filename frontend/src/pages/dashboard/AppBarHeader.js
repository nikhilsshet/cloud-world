import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const AppBarHeader = ({ handleDrawerToggle, handleCollapseToggle }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: "#1976d2",
        transition: "all 0.3s ease",
      }}
    >
      <Toolbar>
        {/* Mobile menu button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        {/* Desktop collapse toggle */}
        <IconButton
          color="inherit"
          onClick={handleCollapseToggle}
          sx={{ mr: 2, display: { xs: "none", sm: "inline-flex" } }}
        >
          <ChevronLeftIcon />
        </IconButton>

        <Typography variant="h6" noWrap component="div">
          Cloud World Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default AppBarHeader;
