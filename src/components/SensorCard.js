import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

export default function SensorCard({ title, value }) {
  return (
    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 5 }}>
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="h4" color="green">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
