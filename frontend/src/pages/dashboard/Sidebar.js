import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import TrainOutlinedIcon from "@mui/icons-material/TrainOutlined";
import FlightIcon from "@mui/icons-material/Flight";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import MovieIcon from "@mui/icons-material/Movie";
import HotelIcon from "@mui/icons-material/Hotel";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PaymentIcon from "@mui/icons-material/Payment";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;
const collapsedWidth = 70;

const Sidebar = ({ mobileOpen, handleDrawerToggle, collapsed }) => {
  const navigate = useNavigate();

  const menuItems = [
    { text: "User Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Bus Booking", icon: <DirectionsBusIcon />, path: "/bus" },
    { text: "Train Booking", icon: <TrainOutlinedIcon />, path: "/train" },
    { text: "Flights", icon: <FlightIcon />, path: "/flights" },
    { text: "Vehicles", icon: <DirectionsCarIcon />, path: "/vehicles" },
    { text: "Movies", icon: <MovieIcon />, path: "/movies" },
    { text: "Rooms/Hotels", icon: <HotelIcon />, path: "/rooms" },
    { text: "Food", icon: <FastfoodIcon />, path: "/food" },
    { text: "Grocery", icon: <ShoppingCartIcon />, path: "/grocery" },
    { text: "Payments", icon: <PaymentIcon />, path: "/payments" },
  ];

  const drawerContent = (
    <Box>
      <Toolbar />
      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            onClick={() => {
              navigate(item.path);
              handleDrawerToggle(); // close on mobile
            }}
            sx={{
              "&:hover": { backgroundColor: "#e0e0e0" },
              justifyContent: collapsed ? "center" : "flex-start",
              px: collapsed ? 1 : 2,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: collapsed ? 0 : 2,
                justifyContent: "center",
              }}
            >
              {item.icon}
            </ListItemIcon>
            {!collapsed && <ListItemText primary={item.text} />}
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Temporary Drawer for mobile */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Collapsible Drawer for desktop */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            width: collapsed ? collapsedWidth : drawerWidth,
            transition: "width 0.3s ease",
            overflowX: "hidden",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
