import React from 'react'
  import SensorCard from "../components/SensorCard";
import { Grid } from "@mui/material";
const Dashboard = () => {
  return (
    
  

<Grid container spacing={3} mt={2}>
  <Grid item xs={4}>
    <SensorCard title="Temperature" value="30°C" />
  </Grid>
  <Grid item xs={4}>
    <SensorCard title="Humidity" value="65%" />
  </Grid>
  <Grid item xs={4}>
    <SensorCard title="Soil Moisture" value="45%" />
  </Grid>
</Grid>
  )
}

export default Dashboard
