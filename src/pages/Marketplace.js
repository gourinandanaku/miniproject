import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

const products = [
  {
    name: "Fresh Tomato",
    price: "₹40/kg",
    img: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924",
  },
  {
    name: "Organic Carrot",
    price: "₹50/kg",
    img: "https://images.unsplash.com/photo-1582515073490-dc0b5b1c8f9b",
  },
  {
    name: "Potato",
    price: "₹30/kg",
    img: "https://images.unsplash.com/photo-1589927986089-35812388d1f4",
  },
];

export default function Marketplace() {
  return (
    <Grid container spacing={3} p={4}>
      {products.map((item, i) => (
        <Grid item xs={12} md={4} key={i}>
          <Card sx={{ borderRadius: 3 }}>
            <CardMedia
              component="img"
              height="200"
              image={item.img}
            />
            <CardContent>
              <Typography variant="h6">{item.name}</Typography>
              <Typography>{item.price}</Typography>
              <Button variant="contained" sx={{ mt: 1 }}>
                Buy Now
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
