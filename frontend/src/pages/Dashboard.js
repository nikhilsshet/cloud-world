import React from "react";
import { Typography, Button, Box } from "@mui/material";

function Dashboard() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <Box sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4">Welcome to Cloud World 🌍</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Your Token: {token ? token.substring(0, 25) + "..." : "No token found"}
      </Typography>
      <Button variant="outlined" sx={{ mt: 3 }} onClick={handleLogout}>
        Logout
      </Button>
    </Box>
  );
}

export default Dashboard;
