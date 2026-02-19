import React from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Login() {
  return (
    <Box
      sx={{
        height: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500595046743-cd271d694d30')",
        backgroundSize: "cover",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper sx={{ p: 4, width: 300, borderRadius: 3 }}>
        <Typography variant="h5" textAlign="center" mb={2}>
          Smart Farm Login
        </Typography>

        <TextField label="Email" fullWidth margin="normal" />
        <TextField label="Password" type="password" fullWidth margin="normal" />

        <Button fullWidth variant="contained" sx={{ mt: 2 }}>
          Login
        </Button>
      </Paper>
    </Box>
  );
}
