import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

function Navbar() {
  return (
    <AppBar position="sticky" sx={{ background: "#1b5e20" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          🌱 Smart Farm
        </Typography>

        <Button color="inherit">Home</Button>
        <Button color="inherit">Dashboard</Button>
        <Button color="inherit">Marketplace</Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
