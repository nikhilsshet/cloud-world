import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <Drawer variant="permanent" anchor="left">
    <List>
      <ListItem button component={Link} to="/dashboard">
        <ListItemText primary="Dashboard" />
      </ListItem>
      <ListItem button component={Link} to="/users">
        <ListItemText primary="Users" />
      </ListItem>
      <ListItem button component={Link} to="/products">
        <ListItemText primary="Products" />
      </ListItem>
      <ListItem button component={Link} to="/orders">
        <ListItemText primary="Orders" />
      </ListItem>
      <ListItem button component={Link} to="/payments">
        <ListItemText primary="Payments" />
      </ListItem>
    </List>
  </Drawer>
);

export default Sidebar;
